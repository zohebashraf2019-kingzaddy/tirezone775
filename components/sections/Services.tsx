'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { TireWheel } from '../ui/TireWheel';
import { SERVICE_IDS, type ServiceId } from '@/lib/i18n';
import { useSiteData } from '../SiteDataProvider';
import { PREFILL_EVENT, type Prefill } from './TireFinder';

const IMG: Record<ServiceId, string | null> = {
  new: 'f150-black-wheels',
  used: 'used-tire-lot',
  install: 'technician-install',
  flat: 'f150-on-lift',
  balance: null,
  rotation: 'jeep-at-shop',
  seasonal: 'eagle-wheels-kumho',
  wheels: 'tundra-black-wheels',
  brakes: 'shop-bays',
};

export function requestEstimate(services: string[], comment?: string) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { target: 'estimate', services, comment } }));
  document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' });
}

export function Media({ img, alt, className = '' }: { img: string | null; alt: string; className?: string }) {
  if (!img)
    return (
      <div className={`brushed relative grid place-items-center overflow-hidden ${className}`}>
        <div className="red-glow absolute inset-0 opacity-60" />
        <TireWheel className="relative w-[62%] animate-spin-slow" />
      </div>
    );
  return (
    <picture>
      <source srcSet={`/media/${img}.webp`} type="image/webp" />
      <img src={`/media/${img}.jpg`} alt={alt} loading="lazy" decoding="async" className={`object-cover ${className}`} />
    </picture>
  );
}

export default function Services() {
  const { t, lang } = useLang();
  const { settings } = useSiteData();
  const [open, setOpen] = useState<ServiceId | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const short = (id: ServiceId) => {
    const o = settings.services?.[id];
    return (lang === 'es' ? o?.short_es : o?.short_en) || t.services.items[id].short;
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} sub={t.services.sub} id="services-title" />
          <Reveal className="shrink-0">
            <a href="#estimate" className="btn btn-red">{t.nav.estimate}</a>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_IDS.map((id, i) => {
            const s = t.services.items[id];
            return (
              <Reveal as="li" key={id} delay={(i % 3) * 0.08}>
                <article className="group card neon-ring relative flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-red/50 hover:shadow-[0_30px_60px_-30px_rgba(34,212,30,0.6)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Media img={IMG[id]} alt={s.title} className="h-full w-full transition duration-700 group-hover:scale-[1.07]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/30 to-transparent" />
                    <span className="absolute left-4 top-4 font-display text-sm font-bold tracking-[0.2em] text-white/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-2">
                    <h3 className="display text-[2rem] leading-none">{s.title}</h3>
                    <span className="mt-3 block h-[2px] w-10 bg-red transition-all duration-500 group-hover:w-20" />
                    <p className="mt-4 flex-1 text-[0.97rem] leading-relaxed text-silver">{short(id)}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <button type="button" onClick={() => setOpen(id)} className="btn btn-dark !min-h-[44px] !px-4 !text-sm" aria-haspopup="dialog">
                        {t.services.learn}
                      </button>
                      <button type="button" onClick={() => requestEstimate([id])} className="btn !min-h-[44px] !px-4 !text-sm text-red hover:text-white">
                        {t.services.request} <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-end bg-black/75 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="svc-dialog-title"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-md border border-white/10 bg-graphite sm:rounded-md"
            >
              <div className="relative aspect-[16/8] overflow-hidden">
                <Media img={IMG[open]} alt={t.services.items[open].title} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite to-transparent" />
              </div>
              <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label={t.nav.close} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/60 backdrop-blur">
                <X className="h-5 w-5" />
              </button>
              <div className="p-6 sm:p-8">
                <h3 id="svc-dialog-title" className="display text-5xl">{t.services.items[open].title}</h3>
                <p className="mt-3 text-silver">{short(open)}</p>
                <ul className="mt-6 space-y-3">
                  {t.services.items[open].details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden /> <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-muted">{t.finder.notice}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    className="btn btn-red"
                    onClick={() => {
                      const id = open;
                      setOpen(null);
                      setTimeout(() => requestEstimate([id]), 50);
                    }}
                  >
                    {t.services.request}
                  </button>
                  <a href="#finder" onClick={() => setOpen(null)} className="btn btn-ghost">{t.hero.find}</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
