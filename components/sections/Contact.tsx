'use client';

import { useState } from 'react';
import { CircleCheck, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { Honeypot } from '../ui/Honeypot';
import { formatPhone, useInquiry, validContact } from '../ui/useInquiry';
import { SITE } from '@/lib/site';
import { useSiteData } from '../SiteDataProvider';

export function useHours() {
  const { t, lang } = useLang();
  const { settings } = useSiteData();
  const h = settings.hours;
  return {
    value: (lang === 'es' ? h?.es : h?.en) || t.contact.hoursValue,
    note: (lang === 'es' ? h?.note_es : h?.note_en) || t.contact.hoursNote,
  };
}

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const hours = useHours();
  const { state, submit, reset } = useInquiry('contact');
  const [v, setV] = useState({ name: '', phone: '', email: '', message: '' });
  const [errs, setErrs] = useState<Record<string, boolean>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const x = validContact(v);
    if (v.message.trim().length < 2) x.message = true;
    setErrs(x);
    if (Object.keys(x).length) return;
    const ok = await submit(new FormData(e.currentTarget));
    if (ok) setV({ name: '', phone: '', email: '', message: '' });
  }

  const info = [
    { Icon: MapPin, label: c.address, value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}`, href: SITE.directionsUrl, ext: true },
    { Icon: Phone, label: c.phone, value: SITE.phone, href: SITE.phoneHref },
    { Icon: Mail, label: c.email, value: SITE.email, href: `mailto:${SITE.email}` },
    { Icon: Clock, label: c.hours, value: hours.value, note: hours.note },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="wrap">
        <SectionHead eyebrow={c.eyebrow} title={c.title} sub={c.serving} id="contact-title" />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
              {info.map(({ Icon, label, value, href, ext, note }) => {
                const inner = (
                  <>
                    <Icon className="h-6 w-6 text-red" aria-hidden />
                    <span className="label mt-3 block">{label}</span>
                    <span className="mt-1 block break-words font-medium text-white">{value}</span>
                    {note && <span className="mt-1 block text-xs text-muted">{note}</span>}
                  </>
                );
                return href ? (
                  <a key={label} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="bg-graphite p-6 transition hover:bg-[#1b1b1b]">
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="bg-graphite p-6">{inner}</div>
                );
              })}
            </div>
            <div className="grid gap-3 sm:grid-cols-3 [&>a]:whitespace-nowrap [&>a]:!px-3">
              <a href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red"><Navigation className="h-4 w-4" /> {c.directions}</a>
              <a href={SITE.phoneHref} className="btn btn-ghost"><Phone className="h-4 w-4 text-red" /> {c.callUs}</a>
              <a href={`mailto:${SITE.email}`} className="btn btn-ghost"><Mail className="h-4 w-4 text-red" /> {c.emailUs}</a>
            </div>
            <div className="grid flex-1 gap-4 sm:grid-cols-[0.8fr_1.2fr]">
              <div className="relative min-h-[260px] overflow-hidden rounded-md border border-white/10">
                <picture>
                  <source srcSet="/media/shop-bays.webp" type="image/webp" />
                  <img src="/media/shop-bays.jpg" alt="Tire Zone shop exterior with service bays at 1900 E. 4th Street, Reno" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </picture>
              </div>
              <div className="relative min-h-[260px] overflow-hidden rounded-md border border-white/10">
                <iframe
                  title={c.mapTitle}
                  src={SITE.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180 contrast-[0.9]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass h-full rounded-md p-6 sm:p-10">
              {state.status === 'ok' ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
                  <CircleCheck className="h-16 w-16 text-red" aria-hidden />
                  <p className="display mt-4 text-4xl">{c.sent}</p>
                  <button type="button" onClick={reset} className="btn btn-ghost mt-6">{c.send}</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
                  <Honeypot />
                  <h3 className="display text-4xl sm:col-span-2">{c.formTitle}</h3>
                  <div className="field sm:col-span-2">
                    <label className="label" htmlFor="ct-name">{t.form.name} *</label>
                    <input id="ct-name" name="name" autoComplete="name" className="input" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} maxLength={100} aria-invalid={!!errs.name} />
                    {errs.name && <p className="err">{t.form.errName}</p>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="ct-phone">{t.form.phone} *</label>
                    <input id="ct-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="input" value={v.phone} onChange={(e) => setV({ ...v, phone: formatPhone(e.target.value) })} aria-invalid={!!errs.phone} />
                    {errs.phone && <p className="err">{t.form.errPhone}</p>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="ct-email">{t.form.email} *</label>
                    <input id="ct-email" name="email" type="email" autoComplete="email" className="input" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} maxLength={160} aria-invalid={!!errs.email} />
                    {errs.email && <p className="err">{t.form.errEmail}</p>}
                  </div>
                  <div className="field sm:col-span-2">
                    <label className="label" htmlFor="ct-msg">{c.message} *</label>
                    <textarea id="ct-msg" name="message" rows={6} className="input resize-y" value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} maxLength={2000} aria-invalid={!!errs.message} />
                    {errs.message && <p className="err">{t.form.errRequired}</p>}
                  </div>
                  {state.status === 'error' && <p role="alert" className="rounded-[3px] border border-red/40 bg-red/10 p-3 text-sm sm:col-span-2">{state.error}</p>}
                  <button type="submit" disabled={state.status === 'sending'} className="btn btn-red sm:col-span-2">
                    {state.status === 'sending' ? t.form.sending : c.send}
                  </button>
                  <p className="text-xs text-muted sm:col-span-2">
                    <a href="/privacy" className="underline underline-offset-2 hover:text-white">{t.footer.privacy}</a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
