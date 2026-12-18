import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabaseAdmin } from '@/lib/supabase-server';
import { SITE } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Kind = 'tire' | 'estimate' | 'contact';

// Field whitelist per form, with max lengths. Anything else is ignored.
const FIELDS: Record<Kind, Record<string, number>> = {
  tire: {
    mode: 10, year: 4, make: 40, model: 60, trim: 60, preference: 10,
    width: 3, ratio: 3, rim: 3, quantity: 2, condition: 10, comments: 1000,
  },
  estimate: {
    services: 400, other: 200, year: 4, make: 40, model: 60, tireSize: 30, quantity: 2,
    details: 2000, contactMethod: 10, visitDate: 10,
  },
  contact: { message: 2000 },
};

const LABELS: Record<string, string> = {
  mode: 'Search method', year: 'Year', make: 'Make', model: 'Model', trim: 'Trim', preference: 'Tire preference',
  width: 'Width', ratio: 'Aspect ratio', rim: 'Wheel diameter', quantity: 'Quantity', condition: 'New / Used',
  comments: 'Comments', services: 'Services', other: 'Other service', tireSize: 'Tire size', details: 'Details',
  contactMethod: 'Preferred contact', visitDate: 'Preferred visit date', message: 'Message',
};

const TITLES: Record<Kind, string> = {
  tire: 'Tire availability inquiry',
  estimate: 'Free estimate request',
  contact: 'Website message',
};

const MAX_FILE = 6 * 1024 * 1024;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

// Basic in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 6;
}

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function ref() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `TZ-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'rate' }, { status: 429 });

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  // Spam protection: hidden honeypot field + minimum time on page.
  const started = Number(fd.get('_t') || 0);
  if (clean(fd.get('company_website'), 200) || !started || Date.now() - started < 2500) {
    // Pretend success so bots don't retry.
    return NextResponse.json({ ok: true, ref: ref() });
  }

  const kind = clean(fd.get('kind'), 10) as Kind;
  if (!(kind in FIELDS)) return NextResponse.json({ ok: false, error: 'bad_kind' }, { status: 400 });

  const lang = clean(fd.get('lang'), 2) === 'es' ? 'es' : 'en';
  const name = clean(fd.get('name'), 100);
  const phone = clean(fd.get('phone'), 30);
  const email = clean(fd.get('email'), 160).toLowerCase();

  const errors: string[] = [];
  if (name.length < 2) errors.push('name');
  if (phone.replace(/\D/g, '').length < 10) errors.push('phone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('email');

  const data: Record<string, string> = {};
  for (const [k, max] of Object.entries(FIELDS[kind])) {
    const v = clean(fd.get(k), max);
    if (v) data[k] = v;
  }
  if (kind === 'estimate' && !data.services) errors.push('services');
  if (kind === 'contact' && (data.message || '').length < 2) errors.push('message');
  if (kind === 'tire') {
    const bySize = data.mode === 'size';
    if (bySize && !(data.width && data.ratio && data.rim)) errors.push('size');
    if (!bySize && !(data.year && data.make && data.model)) errors.push('vehicle');
  }
  if (data.year && !/^(19|20)\d{2}$/.test(data.year)) errors.push('year');
  if (data.visitDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.visitDate)) delete data.visitDate;

  let photo: File | null = null;
  const f = fd.get('photo');
  if (f && typeof f !== 'string' && f.size > 0) {
    if (kind !== 'estimate' || f.size > MAX_FILE || !(OK_TYPES.includes(f.type) || /\.(heic|heif)$/i.test(f.name))) errors.push('photo');
    else photo = f;
  }

  if (errors.length) return NextResponse.json({ ok: false, error: 'validation', fields: errors }, { status: 422 });

  if (kind === 'tire' && data.mode === 'size') data.size = `${data.width}/${data.ratio}R${data.rim}`;

  const reference = ref();
  let stored = false;
  let emailed = false;

  // 1) Save to Supabase (if configured)
  const sb = supabaseAdmin();
  let photoPath: string | null = null;
  const photoBuf = photo ? Buffer.from(await photo.arrayBuffer()) : null;
  if (sb) {
    try {
      if (photo && photoBuf) {
        const ext = (photo.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5);
        photoPath = `${reference}.${ext}`;
        const up = await sb.storage.from('inquiry-photos').upload(photoPath, photoBuf, { contentType: photo.type });
        if (up.error) photoPath = null;
      }
      const { error } = await sb.from('inquiries').insert({
        reference, kind, lang, name, phone, email, payload: data, photo_path: photoPath, status: 'new',
      });
      stored = !error;
      if (error) console.error('Supabase insert failed', error.message);
    } catch (e) {
      console.error('Supabase error', e);
    }
  }

  // 2) Email the shop (if Resend is configured)
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const rows = Object.entries(data)
        .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">${esc(LABELS[k] || k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join('');
      const html = `
        <div style="font-family:Arial,sans-serif;max-width:620px">
          <div style="background:#090909;color:#fff;padding:18px 22px;border-bottom:4px solid #22D41E">
            <strong style="font-size:18px">${TITLES[kind]}</strong><br/>
            <span style="color:#B8BDC5;font-size:13px">Ref ${reference} · via ${esc(SITE.url.replace(/^https?:\/\//, ''))} · ${lang === 'es' ? 'Spanish' : 'English'}</span>
          </div>
          <table style="font-size:14px;margin:16px 0;border-collapse:collapse">
            <tr><td style="padding:6px 12px 6px 0;color:#666">Name</td><td style="padding:6px 0"><strong>${esc(name)}</strong></td></tr>
            <tr><td style="padding:6px 12px 6px 0;color:#666">Phone</td><td style="padding:6px 0"><a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}">${esc(phone)}</a></td></tr>
            <tr><td style="padding:6px 12px 6px 0;color:#666">Email</td><td style="padding:6px 0"><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
            ${rows}
          </table>
          ${photo ? '<p style="font-size:13px;color:#666">Customer photo attached.</p>' : ''}
        </div>`;
      const res = await resend.emails.send({
        from: process.env.RESEND_FROM || 'Tire Zone 775 <onboarding@resend.dev>',
        to: [process.env.INQUIRY_TO_EMAIL || SITE.email],
        replyTo: email,
        subject: `${TITLES[kind]} · ${name} · ${reference}`,
        html,
        attachments: photo && photoBuf ? [{ filename: photo.name.slice(0, 80) || 'photo.jpg', content: photoBuf }] : undefined,
      });
      emailed = !res.error;
      if (res.error) console.error('Resend error', res.error);
    } catch (e) {
      console.error('Email error', e);
    }
  }

  if (!stored && !emailed) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }
  return NextResponse.json({ ok: true, ref: reference });
}
