'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { ClipboardList, ExternalLink, Image as ImageIcon, LogOut, Package, Pencil, RefreshCw, Save, Settings, Trash2, X } from 'lucide-react';
import { CATEGORY_IDS, SERVICE_IDS, dictionaries } from '@/lib/i18n';
import type { InquiryStatus, Product, SiteSettings } from '@/lib/types';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const en = dictionaries.en;

type Inquiry = {
  id: string; reference: string; kind: 'tire' | 'estimate' | 'contact'; lang: string; name: string; phone: string; email: string;
  payload: Record<string, string>; photo_path: string | null; status: InquiryStatus; notes: string | null; created_at: string;
};
const STATUSES: InquiryStatus[] = ['new', 'contacted', 'quoted', 'scheduled', 'closed'];
const KIND_LABEL = { tire: 'Tire inquiry', estimate: 'Estimate', contact: 'Message' };

let client: SupabaseClient | null = null;
function sb() {
  if (!URL_ || !KEY) return null;
  if (!client) client = createClient(URL_, KEY);
  return client;
}

export default function AdminApp() {
  const supa = sb();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<'inquiries' | 'inventory' | 'content'>('inquiries');

  useEffect(() => {
    if (!supa) return setReady(true);
    supa.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supa.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [supa]);

  useEffect(() => {
    if (!supa || !session) return setIsAdmin(null);
    supa.rpc('is_admin').then(({ data }) => setIsAdmin(Boolean(data)));
  }, [supa, session]);

  if (!supa) return <Setup />;
  if (!ready) return <Shell><p className="text-silver">Loading…</p></Shell>;
  if (!session) return <Login supa={supa} />;
  if (isAdmin === false)
    return (
      <Shell>
        <div className="card mx-auto max-w-md p-8 text-center">
          <p className="display text-3xl">No staff access</p>
          <p className="mt-3 text-silver">{session.user.email} is signed in but isn’t on the staff list. Add this user to <code>admin_users</code> in Supabase.</p>
          <button className="btn btn-ghost mt-6" onClick={() => supa.auth.signOut()}>Sign out</button>
        </div>
      </Shell>
    );

  const tabs = [
    { k: 'inquiries' as const, label: 'Inquiries', Icon: ClipboardList },
    { k: 'inventory' as const, label: 'Inventory', Icon: Package },
    { k: 'content' as const, label: 'Site content', Icon: Settings },
  ];

  return (
    <Shell
      right={
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-silver sm:inline">{session.user.email}</span>
          <button className="btn btn-ghost !min-h-[40px] !px-3 !text-sm" onClick={() => supa.auth.signOut()}>
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      }
    >
      <div role="tablist" className="mb-8 flex flex-wrap gap-2">
        {tabs.map(({ k, label, Icon }) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`btn !min-h-[44px] !text-sm ${tab === k ? 'btn-red' : 'btn-dark'}`}>
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>
      {isAdmin === null ? <p className="text-silver">Checking access…</p> : tab === 'inquiries' ? <Inquiries supa={supa} /> : tab === 'inventory' ? <Inventory supa={supa} /> : <Content supa={supa} />}
    </Shell>
  );
}

function Shell({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-carbon">
      <header className="border-b border-white/10 bg-graphite">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img src="/media/tirezone775-logo-sm.webp" alt="Tire Zone 775" className="h-10 w-auto" />
            <span className="font-display text-lg font-bold uppercase tracking-[0.14em] text-silver">Staff Dashboard</span>
          </a>
          {right}
        </div>
      </header>
      <main className="wrap py-10">{children}</main>
    </div>
  );
}

function Setup() {
  return (
    <Shell>
      <div className="card mx-auto max-w-2xl p-8">
        <p className="display text-4xl">Dashboard setup</p>
        <p className="mt-4 text-silver">The staff dashboard needs a Supabase project. To turn it on:</p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-silver">
          <li>Create a Supabase project and run <code>supabase/schema.sql</code> in the SQL editor.</li>
          <li>Add <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel → Settings → Environment Variables, then redeploy.</li>
          <li>Create a staff user in Supabase Auth and add it to <code>admin_users</code>.</li>
        </ol>
      </div>
    </Shell>
  );
}

function Login({ supa }: { supa: SupabaseClient }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <Shell>
      <form
        className="card mx-auto max-w-md p-8"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr('');
          const { error } = await supa.auth.signInWithPassword({ email, password });
          if (error) setErr('Sign-in failed. Check your email and password.');
          setBusy(false);
        }}
      >
        <p className="display text-4xl">Staff sign in</p>
        <div className="field mt-6">
          <label className="label" htmlFor="ad-email">Email</label>
          <input id="ad-email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field mt-4">
          <label className="label" htmlFor="ad-pass">Password</label>
          <input id="ad-pass" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {err && <p role="alert" className="err mt-3">{err}</p>}
        <button className="btn btn-red mt-6 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </Shell>
  );
}

/* ---------------- Inquiries ---------------- */
function Inquiries({ supa }: { supa: SupabaseClient }) {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<InquiryStatus | 'all'>('all');
  const [kind, setKind] = useState<'all' | Inquiry['kind']>('all');
  const [sel, setSel] = useState<Inquiry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    let q = supa.from('inquiries').select('*').order('created_at', { ascending: false }).limit(300);
    if (status !== 'all') q = q.eq('status', status);
    if (kind !== 'all') q = q.eq('kind', kind);
    const { data } = await q;
    setRows((data as Inquiry[]) || []);
    setLoading(false);
  }, [supa, status, kind]);
  useEffect(() => { load(); }, [load]);

  const counts = useMemo(() => rows.reduce<Record<string, number>>((a, r) => ((a[r.status] = (a[r.status] || 0) + 1), a), {}), [rows]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="field">
          <label className="label" htmlFor="f-status">Status</label>
          <select id="f-status" className="input !min-h-[42px] !py-2" value={status} onChange={(e) => setStatus(e.target.value as InquiryStatus | 'all')}>
            <option value="all">All</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label className="label" htmlFor="f-kind">Type</label>
          <select id="f-kind" className="input !min-h-[42px] !py-2" value={kind} onChange={(e) => setKind(e.target.value as 'all' | Inquiry['kind'])}>
            <option value="all">All</option>
            {Object.entries(KIND_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </div>
        <button className="btn btn-dark !min-h-[42px] !text-sm" onClick={load}><RefreshCw className="h-4 w-4" /> Refresh</button>
        <p className="ml-auto text-sm text-silver">{rows.length} shown{counts.new ? ` · ${counts.new} new` : ''}</p>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-[0.12em] text-muted">
            <tr><th className="p-3">Received</th><th className="p-3">Type</th><th className="p-3">Customer</th><th className="p-3">Summary</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={5} className="p-6 text-silver">Loading…</td></tr>}
            {!loading && rows.length === 0 && <tr><td colSpan={5} className="p-6 text-silver">No inquiries yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} onClick={() => setSel(r)} className="cursor-pointer border-b border-white/5 hover:bg-white/[0.04]">
                <td className="whitespace-nowrap p-3 text-silver">{new Date(r.created_at).toLocaleString()}</td>
                <td className="p-3">{KIND_LABEL[r.kind]}{r.lang === 'es' && <span className="ml-2 rounded bg-white/10 px-1.5 text-xs">ES</span>}</td>
                <td className="p-3"><b>{r.name}</b><br /><span className="text-silver">{r.phone}</span></td>
                <td className="max-w-[320px] truncate p-3 text-silver">{r.payload.size || [r.payload.year, r.payload.make, r.payload.model].filter(Boolean).join(' ') || r.payload.services || r.payload.message}</td>
                <td className="p-3"><StatusPill s={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && <InquiryDrawer supa={supa} row={sel} onClose={() => setSel(null)} onSaved={(r) => { setRows((x) => x.map((y) => (y.id === r.id ? r : y))); setSel(r); }} onDeleted={(id) => { setRows((x) => x.filter((y) => y.id !== id)); setSel(null); }} />}
    </div>
  );
}

function StatusPill({ s }: { s: InquiryStatus }) {
  const c = { new: 'bg-red text-white', contacted: 'bg-amber-500/20 text-amber-300', quoted: 'bg-sky-500/20 text-sky-300', scheduled: 'bg-emerald-500/20 text-emerald-300', closed: 'bg-white/10 text-silver' }[s];
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${c}`}>{s}</span>;
}

function InquiryDrawer({ supa, row, onClose, onSaved, onDeleted }: { supa: SupabaseClient; row: Inquiry; onClose: () => void; onSaved: (r: Inquiry) => void; onDeleted: (id: string) => void }) {
  const [status, setStatus] = useState(row.status);
  const [notes, setNotes] = useState(row.notes || '');
  const [photo, setPhoto] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setStatus(row.status);
    setNotes(row.notes || '');
    setPhoto(null);
    if (row.photo_path) supa.storage.from('inquiry-photos').createSignedUrl(row.photo_path, 3600).then(({ data }) => setPhoto(data?.signedUrl || null));
  }, [row, supa]);
  async function save() {
    setBusy(true);
    const { data, error } = await supa.from('inquiries').update({ status, notes, updated_at: new Date().toISOString() }).eq('id', row.id).select().single();
    setBusy(false);
    if (!error && data) onSaved(data as Inquiry);
  }
  async function del() {
    if (!confirm(`Permanently delete inquiry ${row.reference}? This can’t be undone.`)) return;
    const { error } = await supa.from('inquiries').delete().eq('id', row.id);
    if (!error) onDeleted(row.id);
  }
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={onClose}>
      <aside className="h-full w-full max-w-lg overflow-y-auto border-l border-white/10 bg-graphite p-6" onClick={(e) => e.stopPropagation()} aria-label="Inquiry details">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{row.reference}</p>
            <p className="display text-4xl">{row.name}</p>
            <p className="text-sm text-silver">{KIND_LABEL[row.kind]} · {new Date(row.created_at).toLocaleString()} · {row.lang.toUpperCase()}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <a className="btn btn-red !min-h-[40px] !text-sm" href={`tel:${row.phone.replace(/[^\d+]/g, '')}`}>Call {row.phone}</a>
          <a className="btn btn-ghost !min-h-[40px] !text-sm" href={`sms:${row.phone.replace(/[^\d+]/g, '')}`}>Text</a>
          <a className="btn btn-ghost !min-h-[40px] !text-sm" href={`mailto:${row.email}?subject=Tire Zone 775 · ${row.reference}`}>Email</a>
        </div>
        <dl className="mt-6 divide-y divide-white/10 rounded-md border border-white/10 text-sm">
          <div className="grid grid-cols-[130px_1fr] gap-3 p-3"><dt className="text-muted">Email</dt><dd className="break-all">{row.email}</dd></div>
          {Object.entries(row.payload).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[130px_1fr] gap-3 p-3"><dt className="text-muted">{k}</dt><dd className="whitespace-pre-wrap">{v}</dd></div>
          ))}
        </dl>
        {row.photo_path && (
          <div className="mt-4">
            <p className="label mb-2">Customer photo</p>
            {photo ? <a href={photo} target="_blank" rel="noopener noreferrer"><img src={photo} alt="Customer upload" className="max-h-72 rounded-md border border-white/10" /></a> : <p className="text-sm text-silver">Loading photo…</p>}
          </div>
        )}
        <div className="field mt-6">
          <label className="label" htmlFor="d-status">Status</label>
          <select id="d-status" className="input" value={status} onChange={(e) => setStatus(e.target.value as InquiryStatus)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="field mt-4">
          <label className="label" htmlFor="d-notes">Internal notes</label>
          <textarea id="d-notes" rows={4} className="input" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button className="btn btn-dark !text-sm text-red" onClick={del}><Trash2 className="h-4 w-4" /> Delete</button>
          <button className="btn btn-red" onClick={save} disabled={busy}><Save className="h-4 w-4" /> {busy ? 'Saving…' : 'Save'}</button>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Inventory ---------------- */
const EMPTY: Omit<Product, 'id'> = { category: 'passenger', title_en: '', title_es: '', brand: '', size: '', condition: 'used', price: null, image_url: null, active: true, sort: 0 };

function Inventory({ supa }: { supa: SupabaseClient }) {
  const [rows, setRows] = useState<Product[]>([]);
  const [edit, setEdit] = useState<(Omit<Product, 'id'> & { id?: string }) | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const { data } = await supa.from('products').select('*').order('sort').order('created_at', { ascending: false });
    setRows((data as Product[]) || []);
  }, [supa]);
  useEffect(() => { load(); }, [load]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    setBusy(true);
    setMsg('');
    let image_url = edit.image_url;
    if (file) {
      const path = `${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, '_')}`;
      const up = await supa.storage.from('product-images').upload(path, file, { contentType: file.type });
      if (up.error) { setMsg('Photo upload failed: ' + up.error.message); setBusy(false); return; }
      image_url = supa.storage.from('product-images').getPublicUrl(path).data.publicUrl;
    }
    const body = { ...edit, image_url, price: edit.price === null || (edit.price as unknown) === '' ? null : Number(edit.price), title_es: edit.title_es || null, brand: edit.brand || null, size: edit.size || null };
    const { id, ...rest } = body;
    const res = id ? await supa.from('products').update(rest).eq('id', id) : await supa.from('products').insert(rest);
    setBusy(false);
    if (res.error) return setMsg('Save failed: ' + res.error.message);
    setEdit(null);
    setFile(null);
    load();
  }

  async function del(p: Product) {
    if (!confirm(`Permanently delete “${p.title_en}”? This can’t be undone.`)) return;
    await supa.from('products').delete().eq('id', p.id);
    load();
  }

  async function toggle(p: Product) {
    await supa.from('products').update({ active: !p.active }).eq('id', p.id);
    load();
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-silver">{rows.length} listings · Only active listings show on the website. Prices are optional (blank shows “Call for price”).</p>
        <button className="btn btn-red !text-sm" onClick={() => { setEdit({ ...EMPTY }); setFile(null); }}>+ Add listing</button>
      </div>
      {edit && (
        <form onSubmit={save} className="card mb-8 grid gap-4 p-6 md:grid-cols-3">
          <p className="display text-3xl md:col-span-3">{edit.id ? 'Edit listing' : 'New listing'}</p>
          <div className="field">
            <label className="label">Category</label>
            <select className="input" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>
              {CATEGORY_IDS.map((c) => <option key={c} value={c}>{en.showcase.categories[c]}</option>)}
            </select>
          </div>
          <div className="field"><label className="label">Title (English) *</label><input required className="input" value={edit.title_en} onChange={(e) => setEdit({ ...edit, title_en: e.target.value })} /></div>
          <div className="field"><label className="label">Title (Spanish)</label><input className="input" value={edit.title_es || ''} onChange={(e) => setEdit({ ...edit, title_es: e.target.value })} /></div>
          <div className="field"><label className="label">Brand (only brands you carry)</label><input className="input" value={edit.brand || ''} onChange={(e) => setEdit({ ...edit, brand: e.target.value })} /></div>
          <div className="field"><label className="label">Size</label><input className="input" placeholder="225/45R17" value={edit.size || ''} onChange={(e) => setEdit({ ...edit, size: e.target.value })} /></div>
          <div className="field">
            <label className="label">Condition</label>
            <select className="input" value={edit.condition || ''} onChange={(e) => setEdit({ ...edit, condition: (e.target.value || null) as Product['condition'] })}>
              <option value="new">New</option><option value="used">Used</option><option value="">N/A</option>
            </select>
          </div>
          <div className="field"><label className="label">Price (USD, optional)</label><input type="number" step="0.01" min="0" className="input" value={edit.price ?? ''} onChange={(e) => setEdit({ ...edit, price: e.target.value === '' ? null : Number(e.target.value) })} /></div>
          <div className="field"><label className="label">Sort order</label><input type="number" className="input" value={edit.sort ?? 0} onChange={(e) => setEdit({ ...edit, sort: Number(e.target.value) })} /></div>
          <label className="flex items-center gap-3 self-end pb-3"><input type="checkbox" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} className="h-5 w-5 accent-[#E21D2B]" /> Show on website</label>
          <div className="field md:col-span-3">
            <label className="label">Photo</label>
            <div className="flex items-center gap-4">
              {edit.image_url && !file && <img src={edit.image_url} alt="" className="h-16 w-16 rounded object-cover" />}
              <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-sm" />
            </div>
          </div>
          {msg && <p role="alert" className="err md:col-span-3">{msg}</p>}
          <div className="flex gap-3 md:col-span-3">
            <button className="btn btn-red" disabled={busy}><Save className="h-4 w-4" /> {busy ? 'Saving…' : 'Save listing'}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
          </div>
        </form>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((p) => (
          <li key={p.id} className={`card overflow-hidden ${p.active ? '' : 'opacity-50'}`}>
            <div className="grid aspect-video place-items-center bg-black">{p.image_url ? <img src={p.image_url} alt="" className="h-full w-full object-cover" /> : <ImageIcon className="h-8 w-8 text-muted" />}</div>
            <div className="p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-muted">{en.showcase.categories[p.category as keyof typeof en.showcase.categories]} · {p.condition || '—'}</p>
              <p className="mt-1 font-semibold">{p.title_en}</p>
              <p className="text-sm text-silver">{[p.brand, p.size].filter(Boolean).join(' · ')}</p>
              <p className="mt-1 font-display text-xl text-red">{p.price != null ? `$${p.price}` : 'Call for price'}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn btn-dark !min-h-[36px] !px-3 !text-xs" onClick={() => { setEdit({ ...p }); setFile(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><Pencil className="h-3.5 w-3.5" /> Edit</button>
                <button className="btn btn-dark !min-h-[36px] !px-3 !text-xs" onClick={() => toggle(p)}>{p.active ? 'Hide' : 'Show'}</button>
                <button className="btn btn-dark !min-h-[36px] !px-3 !text-xs text-red" onClick={() => del(p)} aria-label="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Site content ---------------- */
function Content({ supa }: { supa: SupabaseClient }) {
  const [s, setS] = useState<SiteSettings>({});
  const [msg, setMsg] = useState('');
  useEffect(() => {
    supa.from('site_settings').select('key,value').then(({ data }) => {
      const o: Record<string, unknown> = {};
      for (const r of data || []) o[r.key] = r.value;
      setS(o as SiteSettings);
    });
  }, [supa]);

  async function saveKey(key: keyof SiteSettings) {
    setMsg('');
    const { error } = await supa.from('site_settings').upsert({ key, value: s[key] ?? {}, updated_at: new Date().toISOString() });
    setMsg(error ? `Save failed: ${error.message}` : 'Saved. Changes appear on the website within about a minute.');
  }

  const ann = s.announcement || { enabled: false, en: '', es: '', link: '' };
  const promo = s.promotion || { enabled: false, title: { en: '', es: '' }, body: { en: '', es: '' } };
  const hours = s.hours || { en: en.contact.hoursValue, es: dictionaries.es.contact.hoursValue, note_en: en.contact.hoursNote, note_es: dictionaries.es.contact.hoursNote };

  return (
    <div className="space-y-6">
      {msg && <p role="status" className="rounded border border-white/10 bg-white/5 p-3 text-sm">{msg}</p>}
      <Panel title="Announcement bar" sub="Short message shown at the top of the homepage." onSave={() => saveKey('announcement')}>
        <label className="flex items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[#E21D2B]" checked={ann.enabled} onChange={(e) => setS({ ...s, announcement: { ...ann, enabled: e.target.checked } })} /> Show announcement</label>
        <Two a={ann.en} b={ann.es} la="English" lb="Spanish" onA={(v) => setS({ ...s, announcement: { ...ann, en: v } })} onB={(v) => setS({ ...s, announcement: { ...ann, es: v } })} />
        <div className="field"><label className="label">Link (optional, e.g. #estimate)</label><input className="input" value={ann.link || ''} onChange={(e) => setS({ ...s, announcement: { ...ann, link: e.target.value } })} /></div>
      </Panel>
      <Panel title="Promotion" sub="A highlighted promo card shown below the hero." onSave={() => saveKey('promotion')}>
        <label className="flex items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[#E21D2B]" checked={promo.enabled} onChange={(e) => setS({ ...s, promotion: { ...promo, enabled: e.target.checked } })} /> Show promotion</label>
        <Two a={promo.title.en} b={promo.title.es} la="Title (English)" lb="Title (Spanish)" onA={(v) => setS({ ...s, promotion: { ...promo, title: { ...promo.title, en: v } } })} onB={(v) => setS({ ...s, promotion: { ...promo, title: { ...promo.title, es: v } } })} />
        <Two area a={promo.body.en} b={promo.body.es} la="Details (English)" lb="Details (Spanish)" onA={(v) => setS({ ...s, promotion: { ...promo, body: { ...promo.body, en: v } } })} onB={(v) => setS({ ...s, promotion: { ...promo, body: { ...promo.body, es: v } } })} />
      </Panel>
      <Panel title="Business hours" sub="Shown in the contact section and footer." onSave={() => saveKey('hours')}>
        <Two a={hours.en} b={hours.es} la="Hours (English)" lb="Hours (Spanish)" onA={(v) => setS({ ...s, hours: { ...hours, en: v } })} onB={(v) => setS({ ...s, hours: { ...hours, es: v } })} />
        <Two a={hours.note_en || ''} b={hours.note_es || ''} la="Note (English)" lb="Note (Spanish)" onA={(v) => setS({ ...s, hours: { ...hours, note_en: v } })} onB={(v) => setS({ ...s, hours: { ...hours, note_es: v } })} />
      </Panel>
      <Panel title="Service descriptions" sub="Leave blank to use the default text." onSave={() => saveKey('services')}>
        {SERVICE_IDS.map((id) => {
          const o = s.services?.[id] || {};
          const put = (k: 'short_en' | 'short_es', v: string) => setS({ ...s, services: { ...(s.services || {}), [id]: { ...o, [k]: v } } });
          return (
            <div key={id} className="border-t border-white/10 pt-4">
              <p className="font-display text-xl font-bold uppercase">{en.services.items[id].title}</p>
              <Two area a={o.short_en || ''} b={o.short_es || ''} la="English" lb="Spanish" pa={en.services.items[id].short} pb={dictionaries.es.services.items[id].short} onA={(v) => put('short_en', v)} onB={(v) => put('short_es', v)} />
            </div>
          );
        })}
      </Panel>
      <a href="/" target="_blank" className="btn btn-ghost"><ExternalLink className="h-4 w-4" /> View website</a>
    </div>
  );
}

function Panel({ title, sub, children, onSave }: { title: string; sub: string; children: React.ReactNode; onSave: () => void }) {
  return (
    <section className="card space-y-4 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="display text-3xl">{title}</p><p className="text-sm text-silver">{sub}</p></div>
        <button className="btn btn-red !min-h-[42px] !text-sm" onClick={onSave}><Save className="h-4 w-4" /> Save</button>
      </div>
      {children}
    </section>
  );
}

function Two({ a, b, la, lb, onA, onB, area, pa, pb }: { a: string; b: string; la: string; lb: string; onA: (v: string) => void; onB: (v: string) => void; area?: boolean; pa?: string; pb?: string }) {
  const C = area ? 'textarea' : 'input';
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="field"><label className="label">{la}</label><C className="input" value={a} placeholder={pa} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onA(e.target.value)} {...(area ? { rows: 3 } : {})} /></div>
      <div className="field"><label className="label">{lb}</label><C className="input" value={b} placeholder={pb} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onB(e.target.value)} {...(area ? { rows: 3 } : {})} /></div>
    </div>
  );
}
