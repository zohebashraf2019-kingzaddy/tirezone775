'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CarFront, CircleCheck, Info, Phone, Ruler } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { Honeypot } from '../ui/Honeypot';
import { formatPhone, useInquiry, validContact } from '../ui/useInquiry';
import { SITE } from '@/lib/site';

export const MAKES = [
  'Acura', 'Audi', 'BMW', 'Buick', 'Cadillac', 'Chevrolet', 'Chrysler', 'Dodge', 'Fiat', 'Ford', 'Genesis', 'GMC', 'Honda',
  'Hyundai', 'Infiniti', 'Jaguar', 'Jeep', 'Kia', 'Land Rover', 'Lexus', 'Lincoln', 'Mazda', 'Mercedes-Benz', 'Mini',
  'Mitsubishi', 'Nissan', 'Porsche', 'Ram', 'Subaru', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo', 'Other',
];
const THIS_YEAR = new Date().getFullYear() + 1;
export const YEARS = Array.from({ length: THIS_YEAR - 1979 }, (_, i) => String(THIS_YEAR - i));
const WIDTHS = Array.from({ length: (355 - 135) / 10 + 1 }, (_, i) => String(135 + i * 10));
const RATIOS = Array.from({ length: (85 - 25) / 5 + 1 }, (_, i) => String(25 + i * 5));
const RIMS = Array.from({ length: 26 - 13 + 1 }, (_, i) => String(13 + i));

export const PREFILL_EVENT = 'tz:prefill';
export type Prefill = { target: 'finder' | 'estimate'; comment?: string; services?: string[]; condition?: 'new' | 'used' };

export default function TireFinder() {
  const { t } = useLang();
  const f = t.finder;
  const { state, submit, reset } = useInquiry('tire');
  const [mode, setMode] = useState<'vehicle' | 'size'>('vehicle');
  const [v, setV] = useState({
    year: '', make: '', model: '', trim: '', preference: 'either',
    width: '225', ratio: '45', rim: '17', quantity: '4', condition: 'either',
    name: '', phone: '', email: '', comments: '',
  });
  const [errs, setErrs] = useState<Record<string, boolean>>({});
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: k === 'phone' ? formatPhone(e.target.value) : e.target.value }));

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      if (d?.target !== 'finder') return;
      setV((s) => ({
        ...s,
        comments: d.comment ?? s.comments,
        condition: d.condition ?? s.condition,
        preference: d.condition ?? s.preference,
      }));
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  const size = `${v.width}/${v.ratio}R${v.rim}`;
  const prefOpts = useMemo(
    () => [
      ['new', f.newOpt],
      ['used', f.usedOpt],
      ['either', f.eitherOpt],
    ] as const,
    [f],
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ce = validContact(v);
    if (mode === 'vehicle') {
      if (!v.year) ce.year = true;
      if (!v.make) ce.make = true;
      if (v.model.trim().length < 1) ce.model = true;
    }
    setErrs(ce);
    if (Object.keys(ce).length) {
      const first = document.querySelector<HTMLElement>(`#finder [aria-invalid="true"]`);
      first?.focus();
      return;
    }
    const fd = new FormData(e.currentTarget);
    fd.set('mode', mode);
    await submit(fd);
  }

  return (
    <section id="finder" aria-labelledby="finder-title" className="carbon-soft relative scroll-mt-16 border-y border-white/5 bg-graphite py-24 sm:py-32">
      <div className="red-glow pointer-events-none absolute -left-60 top-20 h-[500px] w-[500px] opacity-40" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead eyebrow={f.eyebrow} title={f.title} sub={f.sub} id="finder-title" />
          <Reveal delay={0.1} className="mt-8 flex gap-3 rounded-md border border-red/30 bg-red/[0.07] p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden />
            <p className="text-sm leading-relaxed text-white/90">{f.notice}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 hidden lg:block">
            <div className="brushed relative overflow-hidden rounded-md border border-white/10 p-6">
              <p className="label">{f.sizePreview}</p>
              <p className="display mt-2 text-6xl text-white">
                {v.width}<span className="text-red">/</span>{v.ratio}<span className="text-red">R</span>{v.rim}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs uppercase tracking-[0.12em] text-silver">
                <span>{f.width}<br /><b className="text-white">{v.width} mm</b></span>
                <span>{f.ratio}<br /><b className="text-white">{v.ratio}%</b></span>
                <span>{f.rim}<br /><b className="text-white">{v.rim}&quot;</b></span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="glass relative overflow-hidden rounded-md shadow-2xl shadow-black/60">
            <AnimatePresence mode="wait">
              {state.status === 'ok' ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="p-8 text-center sm:p-12" role="status">
                  <CircleCheck className="mx-auto h-16 w-16 text-red" aria-hidden />
                  <h3 className="display mt-5 text-4xl">{f.successTitle}</h3>
                  <p className="mx-auto mt-3 max-w-md text-silver">{f.successBody}</p>
                  {state.ref && <p className="mt-3 font-mono text-sm text-white/70">{t.estimate.successRef}: {state.ref}</p>}
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <a href={SITE.phoneHref} className="btn btn-red"><Phone className="h-4 w-4" /> {SITE.phone}</a>
                    <button type="button" onClick={reset} className="btn btn-ghost">{f.another}</button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative">
                  <Honeypot />
                  <div role="tablist" aria-label={f.eyebrow} className="grid grid-cols-2 border-b border-white/10">
                    {([
                      ['vehicle', f.byVehicle, CarFront],
                      ['size', f.bySize, Ruler],
                    ] as const).map(([k, label, Icon]) => (
                      <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={mode === k}
                        aria-controls={`finder-${k}`}
                        onClick={() => setMode(k)}
                        className={`relative flex items-center justify-center gap-2 px-3 py-4 font-display text-[0.95rem] font-semibold uppercase tracking-[0.1em] transition sm:text-lg ${
                          mode === k ? 'bg-white/[0.05] text-white' : 'text-muted hover:text-white'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${mode === k ? 'text-red' : ''}`} aria-hidden />
                        {label}
                        {mode === k && <motion.span layoutId="finder-tab" className="absolute inset-x-0 bottom-0 h-[3px] bg-red" />}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-5 p-6 sm:p-8">
                    {mode === 'vehicle' ? (
                      <div id="finder-vehicle" role="tabpanel" className="grid gap-4 sm:grid-cols-2">
                        <div className="field">
                          <label className="label" htmlFor="tf-year">{f.year} *</label>
                          <select id="tf-year" name="year" className="input" value={v.year} onChange={set('year')} aria-invalid={!!errs.year}>
                            <option value="">{f.select}</option>
                            {YEARS.map((y) => <option key={y}>{y}</option>)}
                          </select>
                        </div>
                        <div className="field">
                          <label className="label" htmlFor="tf-make">{f.make} *</label>
                          <select id="tf-make" name="make" className="input" value={v.make} onChange={set('make')} aria-invalid={!!errs.make}>
                            <option value="">{f.select}</option>
                            {MAKES.map((m) => <option key={m}>{m}</option>)}
                          </select>
                        </div>
                        <div className="field">
                          <label className="label" htmlFor="tf-model">{f.model} *</label>
                          <input id="tf-model" name="model" className="input" value={v.model} onChange={set('model')} maxLength={60} placeholder="F-150, Camry, Wrangler…" aria-invalid={!!errs.model} />
                        </div>
                        <div className="field">
                          <label className="label" htmlFor="tf-trim">{f.trim}</label>
                          <input id="tf-trim" name="trim" className="input" value={v.trim} onChange={set('trim')} maxLength={60} placeholder="XLT, SR5, Sport…" />
                        </div>
                        <fieldset className="field sm:col-span-2">
                          <legend className="label mb-1.5">{f.pref}</legend>
                          <div className="grid grid-cols-3 gap-2">
                            {prefOpts.map(([k, label]) => (
                              <label key={k} className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-[3px] border px-3 font-display text-base font-semibold uppercase tracking-[0.1em] transition ${v.preference === k ? 'border-red bg-red/15 text-white' : 'border-white/10 text-silver hover:border-white/30'}`}>
                                <input type="radio" name="preference" value={k} checked={v.preference === k} onChange={set('preference')} className="sr-only" />
                                {label}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      </div>
                    ) : (
                      <div id="finder-size" role="tabpanel" className="space-y-4">
                        <div className="grid grid-cols-3 gap-3">
                          {([
                            ['width', f.width, WIDTHS],
                            ['ratio', f.ratio, RATIOS],
                            ['rim', f.rim, RIMS],
                          ] as const).map(([k, label, opts]) => (
                            <div className="field" key={k}>
                              <label className="label" htmlFor={`tf-${k}`}>{label}</label>
                              <select id={`tf-${k}`} name={k} className="input !px-3" value={v[k]} onChange={set(k)}>
                                {opts.map((o) => <option key={o} value={o}>{k === 'rim' ? `R${o}` : o}</option>)}
                              </select>
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-muted">{f.sizeHelp} <span className="font-semibold text-white">{f.sizePreview}: {size}</span></p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="field">
                            <label className="label" htmlFor="tf-qty">{f.qty}</label>
                            <select id="tf-qty" name="quantity" className="input" value={v.quantity} onChange={set('quantity')}>
                              {['1', '2', '3', '4', '5', '6'].map((q) => <option key={q}>{q}</option>)}
                            </select>
                          </div>
                          <div className="field">
                            <label className="label" htmlFor="tf-cond">{f.condition}</label>
                            <select id="tf-cond" name="condition" className="input" value={v.condition} onChange={set('condition')}>
                              {prefOpts.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="h-px bg-white/10" />
                    <p className="font-display text-lg font-semibold uppercase tracking-[0.08em]">{f.contactTitle}</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="field sm:col-span-2">
                        <label className="label" htmlFor="tf-name">{t.form.name} *</label>
                        <input id="tf-name" name="name" autoComplete="name" className="input" value={v.name} onChange={set('name')} maxLength={100} aria-invalid={!!errs.name} aria-describedby={errs.name ? 'tf-name-e' : undefined} />
                        {errs.name && <p id="tf-name-e" className="err">{t.form.errName}</p>}
                      </div>
                      <div className="field">
                        <label className="label" htmlFor="tf-phone">{t.form.phone} *</label>
                        <input id="tf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="input" value={v.phone} onChange={set('phone')} aria-invalid={!!errs.phone} aria-describedby={errs.phone ? 'tf-phone-e' : undefined} />
                        {errs.phone && <p id="tf-phone-e" className="err">{t.form.errPhone}</p>}
                      </div>
                      <div className="field">
                        <label className="label" htmlFor="tf-email">{t.form.email} *</label>
                        <input id="tf-email" name="email" type="email" autoComplete="email" className="input" value={v.email} onChange={set('email')} maxLength={160} aria-invalid={!!errs.email} aria-describedby={errs.email ? 'tf-email-e' : undefined} />
                        {errs.email && <p id="tf-email-e" className="err">{t.form.errEmail}</p>}
                      </div>
                      <div className="field sm:col-span-2">
                        <label className="label" htmlFor="tf-comments">{t.form.comments}</label>
                        <textarea id="tf-comments" name="comments" rows={3} className="input resize-y" value={v.comments} onChange={set('comments')} maxLength={1000} />
                      </div>
                    </div>
                    {mode === 'size' && <input type="hidden" name="preference" value={v.condition} />}

                    {state.status === 'error' && (
                      <p role="alert" className="rounded-[3px] border border-red/40 bg-red/10 p-3 text-sm">{state.error}</p>
                    )}
                    <button type="submit" disabled={state.status === 'sending'} className="btn btn-red w-full">
                      {state.status === 'sending' ? t.form.sending : f.submit}
                    </button>
                    <p className="text-center text-xs text-muted">
                      {f.notice} <a href="/privacy" className="underline underline-offset-2 hover:text-white">{t.footer.privacy}</a>
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
