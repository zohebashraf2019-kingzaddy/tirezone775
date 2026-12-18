'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Check, Phone, Search } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { TireWheel } from '../ui/TireWheel';
import { SITE } from '@/lib/site';
import { useSiteData } from '../SiteDataProvider';
import { INTRO_SECONDS } from '../ui/Loader';

const D = INTRO_SECONDS - 0.35;

export default function Hero() {
  const { t, lang } = useLang();
  const { settings } = useSiteData();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const wheelRot = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const wheelY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = [t.hero.l1, t.hero.l2, t.hero.l3];
  const ann = settings.announcement?.enabled ? settings.announcement : null;

  return (
    <section ref={ref} id="top" className="noise relative isolate flex min-h-[100svh] items-end overflow-hidden bg-carbon pb-28 pt-28 md:items-center md:pb-24">
      {/* Background media (swap SITE.heroVideo for a video file) */}
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-20">
        {SITE.heroVideo ? (
          <video className="h-full w-full object-cover" src={SITE.heroVideo} autoPlay muted loop playsInline poster="/media/tundra-black-wheels.jpg" />
        ) : (
          <picture>
            <source srcSet="/media/tundra-black-wheels.webp" type="image/webp" />
            <img
              src="/media/tundra-black-wheels.jpg"
              alt=""
              className="h-full w-full animate-kenburns object-cover object-[30%_60%] opacity-55 saturate-[0.85]"
              fetchPriority="high"
            />
          </picture>
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#090909_8%,rgba(9,9,9,0.88)_38%,rgba(9,9,9,0.35)_70%,rgba(9,9,9,0.75)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-carbon to-transparent" />
      <div className="red-glow absolute -bottom-40 left-[-10%] -z-10 h-[520px] w-[720px] opacity-70" />
      <div className="red-glow absolute right-[-12%] top-[8%] -z-10 h-[640px] w-[640px] opacity-60" />

      {/* Logo-style speed streaks + neon floor */}
      <div className="speed-lines -z-10" aria-hidden>
        {[
          { top: '18%', w: '34vw', d: '3.2s', delay: '0.4s' },
          { top: '29%', w: '18vw', d: '3.8s', delay: '1.6s', g: true },
          { top: '47%', w: '42vw', d: '2.9s', delay: '2.4s' },
          { top: '63%', w: '24vw', d: '3.5s', delay: '0.9s', g: true },
          { top: '81%', w: '38vw', d: '3.1s', delay: '3.1s' },
        ].map((l, i) => (
          <i key={i} className={l.g ? 'g' : ''} style={{ top: l.top, width: l.w, ['--d' as string]: l.d, ['--delay' as string]: l.delay }} />
        ))}
      </div>
      <div className="grid-floor pointer-events-none absolute inset-x-[-30%] bottom-[-18%] -z-10 h-[38%] opacity-40" aria-hidden />

      {/* Animated wheel */}
      <motion.div
        style={reduce ? undefined : { y: wheelY, opacity: fade }}
        className="pointer-events-none absolute -right-[38vw] top-[14%] -z-10 w-[86vw] max-w-[860px] opacity-40 sm:-right-[22vw] sm:w-[70vw] md:opacity-70 lg:-right-[8vw] lg:top-1/2 lg:w-[48vw] lg:-translate-y-1/2 lg:opacity-95"
      >
        <motion.div style={reduce ? undefined : { rotate: wheelRot }}>
          <div className="animate-spin-slow drop-shadow-[0_0_60px_rgba(34,212,30,0.35)]">
            <TireWheel className="h-auto w-full" />
          </div>
        </motion.div>
      </motion.div>

      <div className="wrap relative">
        {ann && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D }}
            className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-red/40 bg-red/10 px-4 py-1.5 text-sm text-white backdrop-blur"
          >
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-red" />
            {ann.link ? (
              <a href={ann.link} className="underline-offset-4 hover:underline">{lang === 'es' ? ann.es : ann.en}</a>
            ) : (
              <span>{lang === 'es' ? ann.es : ann.en}</span>
            )}
          </motion.p>
        )}

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.1 }} className="eyebrow">
          {t.hero.eyebrow}
        </motion.p>

        <h1 className="display mt-5 text-[3.4rem] leading-[0.88] sm:text-[5.2rem] lg:text-[6.6rem] xl:text-[7.4rem]">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${i === 1 ? 'text-green-chrome italic' : 'shine-sweep italic'}`}
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: D + 0.2 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.7 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.85 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <a href="#finder" className="btn btn-red">
            <Search className="h-4 w-4" aria-hidden /> {t.hero.find}
          </a>
          <a href="#estimate" className="btn btn-ghost">
            {t.hero.estimate}
          </a>
          <a href={SITE.phoneHref} className="btn btn-ghost">
            <Phone className="h-4 w-4 text-red" aria-hidden /> {t.nav.call} {SITE.phone}
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D + 1.05 }}
          className="mt-10 flex max-w-3xl flex-wrap gap-x-6 gap-y-3"
          aria-label="Highlights"
        >
          {t.hero.trust.map((x) => (
            <li key={x} className="flex items-center gap-2 font-display text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-white/90">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-red/15 ring-1 ring-red/60">
                <Check className="h-3 w-3 text-red" aria-hidden />
              </span>
              {x}
            </li>
          ))}
        </motion.ul>
      </div>

      <a
        href="#finder"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.3em] text-silver md:flex"
        aria-label={t.hero.scroll}
      >
        <span className="relative h-10 w-6 rounded-full border border-white/40">
          <span className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 animate-scrolldot rounded-full bg-red" />
        </span>
        {t.hero.scroll}
      </a>
    </section>
  );
}
