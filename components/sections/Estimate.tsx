'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CircleCheck, ImagePlus, Phone, ShieldAlert, X } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { formatPhone, useInquiry, validContact } from '../ui/useInquiry';
import { SERVICE_IDS, fmt } from '@/lib/i18n';
import { SITE } from '@/lib/site';
import { MAKES, PREFILL_EVENT, YEARS, type Prefill } from './TireFinder';

const EST_SERVICES = SERVICE_IDS.filter((s) => s !== 'seasonal');
const MAX = 6 * 1024 * 1024;
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

export default function Estimate() {
  const { t } = useLang();
  const e = t.estimate;
  const { state, submit, reset } = useInquiry('estimate');
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [v, setV] = useState({
    other: '', year: '', make: '', model: '', tireSize: '', quantity: '', details: '',
    name: '', phone: '', email: '', contactMethod: 'call', visitDate: '',
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errs, setErrs] = useState<Record<string, boolean>>({});
  const [hp, setHp] = useState('');
  const top = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: k === 'phone' ? formatPhone(ev.target.value) : ev.target.value }));

  useEffect(() => {
    const on = (ev: Event) => {
      const d = (ev as CustomEvent<Prefill>).detail;
      if (d?.target !== 'estimate') return;
      if (d.services?.length) setServices((s) => Array.from(new Set([...s, ...d.services!.map((x) => (x === 'seasonal' ? 'other' : x))])));
      if (d.services?.includes('seasonal')) setV((s) => ({ ...s, other: s.other || t.services.items.seasonal.title }));
      if (d.comment) setV((s) => ({ ...s, details: d.comment! }));
      setStep(0);
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, [t]);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function toggle(id: string) {
    setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function pickPhoto(f: File | undefined) {
    if (!f) return;
    if (f.size > MAX || !(TYPES.includes(f.type) || /\.(heic|heif)$/i.test(f.name))) {
      setErrs((x) => ({ ...x, photo: true }));
      return;
    }
    setErrs((x) => ({ ...x, photo: false }));
    setPhoto(f);
    setPreview(f.type.startsWith('image/') && !/heic|heif/.test(f.type) ? URL.createObjectURL(f) : null);
  }

  function validate(s: number) {
    const x: Record<string, boolean> = {};
    if (s === 0 && services.length === 0) x.services = true;
    if (s === 0 && services.includes('other') && !v.other.trim()) x.other = true;
    if (s === 2) Object.assign(x, validContact(v));
    setErrs(x);
    return Object.keys(x).length === 0;
  }

  function go(n: number) {
    if (n > step && !validate(step)) return;
    setDir(n > step ? 1 : -1);
    setStep(n);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < 2) return go(step + 1);
    if (!validate(2)) return;
    const fd = new FormData();
    const names = services.map((id) => (id === 'other' ? `Other: ${v.other}` : t.services.items[id as keyof typeof t.services.items]?.title || id));
    fd.set('services', names.join(', '));
    Object.entries(v).forEach(([k, val]) => val && fd.set(k, val));
    fd.set('company_website', hp);
    if (photo) fd.set('photo', photo, photo.name);
    await submit(fd);
  }

  function startOver() {
    reset();
    setStep(0);
    setServices([]);
    setPhoto(null);
    setPreview(null);
    setV({ other: '', year: '', make: '', model: '', tireSize: '', quantity: '', details: '', name: '', phone: '', email: '', contactMethod: 'call', visitDate: '' });
  }

  return (
    <section id="estimate" aria-labelledby="estimate-title" className="relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10">
        <picture>
          <source srcSet="/media/technician-install.webp" type="image/webp" />
          <img src="/media/technician-install.jpg" alt="" loading="lazy" className="h-full w-full object-cover opacity-20" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-carbon via-carbon/90 to-carbon" />
      </div>
      <div ref={top} className="wrap scroll-mt-24">
        <SectionHead eyebrow={e.eyebrow} title={e.title} sub={e.sub} center id="estimate-title" />

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <div className="glass overflow-hidden rounded-md shadow-2xl shadow-black/60">
            {state.status !== 'ok' && (
              <ol className="grid grid-cols-3 border-b border-white/10" aria-label="Progress">
                {e.steps.map((label, i) => (
                  <li key={label} aria-current={i === step ? 'step' : undefined} className="relative flex items-center justify-center gap-2 px-2 py-4">
                    <span className={`grid h-8 w-8 place-items-center rounded-full font-display text-sm font-bold transition ${i < step ? 'bg-red text-black' : i === step ? 'bg-white text-black' : 'bg-white/10 text-muted'}`}>
                      {i < step ? <Check className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className={`hidden font-display text-sm font-semibold uppercase tracking-[0.12em] sm:inline ${i === step ? 'text-white' : 'text-muted'}`}>{label}</span>
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
                      <span className="block h-full bg-red transition-all duration-500" style={{ width: i <= step ? '100%' : '0%' }} />
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {state.status === 'ok' ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="p-8 text-center sm:p-14" role="status">
                <CircleCheck className="mx-auto h-20 w-20 text-red" aria-hidden />
                <h3 className="display mt-5 text-5xl">{e.successTitle}</h3>
                <p className="mx-auto mt-4 max-w-lg text-silver">{fmt(e.successBody, { name: v.name.split(' ')[0] })}</p>
                {state.ref && (
                  <p className="mt-4 inline-block rounded-[3px] border border-white/10 bg-black/40 px-4 py-2 font-mono text-sm">
                    {e.successRef}: <b className="text-white">{state.ref}</b>
                  </p>
                )}
                <p className="mx-auto mt-5 max-w-lg text-xs text-muted">{e.disclaimer}</p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a href={SITE.phoneHref} className="btn btn-red"><Phone className="h-4 w-4" /> {SITE.phone}</a>
                  <button type="button" onClick={startOver} className="btn btn-ghost">{e.newRequest}</button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="relative p-6 sm:p-10">
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                  <label>Company website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(x) => setHp(x.target.value)} /></label>
                </div>
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={step}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -40 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 0 && (
                      <fieldset>
                        <legend className="display text-3xl">{e.s1}</legend>
                        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {[...EST_SERVICES, 'other' as const].map((id) => {
                            const on = services.includes(id);
                            const label = id === 'other' ? e.other : t.services.items[id].title;
                            return (
                              <label key={id} className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[3px] border px-4 py-3 transition ${on ? 'border-red bg-red/10' : 'border-white/10 hover:border-white/30'}`}>
                                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(id)} />
                                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[3px] border ${on ? 'border-red bg-red text-black' : 'border-white/30'}`}>
                                  {on && <Check className="h-3.5 w-3.5" />}
                                </span>
                                <span className="font-medium">{label}</span>
                              </label>
                            );
                          })}
                        </div>
                        {services.includes('other') && (
                          <div className="field mt-4">
                            <label className="label" htmlFor="es-other">{e.other} *</label>
                            <input id="es-other" className="input" value={v.other} onChange={set('other')} maxLength={200} aria-invalid={!!errs.other} />
                          </div>
                        )}
                        {(errs.services || errs.other) && <p role="alert" className="err mt-3">{errs.services ? t.form.errService : t.form.errRequired}</p>}
                      </fieldset>
                    )}

                    {step === 1 && (
                      <fieldset>
                        <legend className="display text-3xl">{e.s2}</legend>
                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                          <div className="field">
                            <label className="label" htmlFor="es-year">{e.year}</label>
                            <select id="es-year" className="input" value={v.year} onChange={set('year')}>
                              <option value="">{t.finder.select}</option>
                              {YEARS.map((y) => <option key={y}>{y}</option>)}
                            </select>
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="es-make">{e.make}</label>
                            <select id="es-make" className="input" value={v.make} onChange={set('make')}>
                              <option value="">{t.finder.select}</option>
                              {MAKES.map((m) => <option key={m}>{m}</option>)}
                            </select>
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="es-model">{e.model}</label>
                            <input id="es-model" className="input" value={v.model} onChange={set('model')} maxLength={60} />
                          </div>
                          <div className="field sm:col-span-2">
                            <label className="label" htmlFor="es-size">{e.size}</label>
                            <input id="es-size" className="input uppercase" value={v.tireSize} onChange={set('tireSize')} maxLength={30} placeholder={e.sizePh} />
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="es-qty">{e.qty}</label>
                            <select id="es-qty" className="input" value={v.quantity} onChange={set('quantity')}>
                              <option value="">—</option>
                              {['1', '2', '3', '4', '5', '6'].map((q) => <option key={q}>{q}</option>)}
                            </select>
                          </div>
                          <div className="field sm:col-span-3">
                            <label className="label" htmlFor="es-details">{e.details}</label>
                            <textarea id="es-details" rows={4} className="input resize-y" value={v.details} onChange={set('details')} maxLength={2000} placeholder={e.detailsPh} />
                          </div>
                        </div>
                      </fieldset>
                    )}

                    {step === 2 && (
                      <fieldset>
                        <legend className="display text-3xl">{e.s3}</legend>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                          <div className="field sm:col-span-2">
                            <label className="label" htmlFor="es-name">{t.form.name} *</label>
                            <input id="es-name" autoComplete="name" className="input" value={v.name} onChange={set('name')} maxLength={100} aria-invalid={!!errs.name} />
                            {errs.name && <p className="err">{t.form.errName}</p>}
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="es-phone">{t.form.phone} *</label>
                            <input id="es-phone" type="tel" inputMode="tel" autoComplete="tel" className="input" value={v.phone} onChange={set('phone')} aria-invalid={!!errs.phone} />
                            {errs.phone && <p className="err">{t.form.errPhone}</p>}
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="es-email">{t.form.email} *</label>
                            <input id="es-email" type="email" autoComplete="email" className="input" value={v.email} onChange={set('email')} maxLength={160} aria-invalid={!!errs.email} />
                            {errs.email && <p className="err">{t.form.errEmail}</p>}
                          </div>
                          <fieldset className="field">
                            <legend className="label mb-1.5">{e.method}</legend>
                            <div className="grid grid-cols-3 gap-2">
                              {(['call', 'text', 'email'] as const).map((m) => (
                                <label key={m} className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-[3px] border px-2 text-center text-sm font-medium transition ${v.contactMethod === m ? 'border-red bg-red/15' : 'border-white/10 text-silver hover:border-white/30'}`}>
                                  <input type="radio" className="sr-only" name="contactMethod" value={m} checked={v.contactMethod === m} onChange={set('contactMethod')} />
                                  {e.methods[m]}
                                </label>
                              ))}
                            </div>
                          </fieldset>
                          <div className="field">
                            <label className="label" htmlFor="es-date">{e.date}</label>
                            <input id="es-date" type="date" min={minDate} className="input [color-scheme:dark]" value={v.visitDate} onChange={set('visitDate')} />
                          </div>
                          <div className="field sm:col-span-2">
                            <span className="label">{e.photo}</span>
                            {photo ? (
                              <div className="flex items-center gap-4 rounded-[3px] border border-white/10 bg-black/40 p-3">
                                {preview ? <img src={preview} alt="" className="h-16 w-16 rounded-[3px] object-cover" /> : <ImagePlus className="h-10 w-10 text-red" />}
                                <span className="min-w-0 flex-1 truncate text-sm">{photo.name}</span>
                                <button type="button" onClick={() => { setPhoto(null); setPreview(null); }} className="btn btn-dark !min-h-[40px] !px-3 !text-sm">
                                  <X className="h-4 w-4" /> {e.remove}
                                </button>
                              </div>
                            ) : (
                              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-[3px] border border-dashed border-white/20 bg-black/30 p-6 text-center transition hover:border-red">
                                <ImagePlus className="h-8 w-8 text-red" aria-hidden />
                                <span className="font-display text-lg font-semibold uppercase tracking-[0.1em]">{e.photoBtn}</span>
                                <span className="text-xs text-muted">{e.photoHelp}</span>
                                <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" className="sr-only" onChange={(x) => pickPhoto(x.target.files?.[0])} />
                              </label>
                            )}
                            {errs.photo && <p role="alert" className="err">{t.form.errFile}</p>}
                          </div>
                        </div>
                        <p className="mt-6 flex gap-2 rounded-[3px] border border-white/10 bg-white/[0.03] p-4 text-sm text-silver">
                          <ShieldAlert className="h-5 w-5 shrink-0 text-red" aria-hidden />
                          {e.disclaimer}
                        </p>
                      </fieldset>
                    )}
                  </motion.div>
                </AnimatePresence>

                {state.status === 'error' && (
                  <p role="alert" className="mt-5 rounded-[3px] border border-red/40 bg-red/10 p-3 text-sm">{state.error}</p>
                )}

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  {step > 0 ? (
                    <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost">{e.back}</button>
                  ) : (
                    <span />
                  )}
                  <button type="submit" disabled={state.status === 'sending'} className="btn btn-red sm:min-w-[240px]">
                    {state.status === 'sending' ? t.form.sending : step < 2 ? e.next : e.submit}
                  </button>
                </div>
                {step === 2 && (
                  <p className="mt-4 text-center text-xs text-muted">
                    {t.form.privacy.replace(/\s*(See our|Consulta nuestra).*/, '')}{' '}
                    <a href="/privacy" className="underline underline-offset-2 hover:text-white">{t.footer.privacy}</a>
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
