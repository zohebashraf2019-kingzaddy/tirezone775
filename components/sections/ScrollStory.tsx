'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLang } from '../LanguageProvider';
import { Reveal } from '../ui/Reveal';
import { Media } from './Services';
import { TireWheel } from '../ui/TireWheel';

// Frames: tire close-up, tread & sidewall, alloy wheel, on the vehicle, install bay, ready for the road
const FRAMES: (string | null)[] = [null, 'eagle-wheels-kumho', 'technician-install', 'f150-black-wheels', 'shop-bays', 'tundra-black-wheels'];

export default function ScrollStory() {
  const { t } = useLang();
  const steps = t.story.steps;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length * 0.999))));
  });

  // Lightweight static version: small screens and reduced motion
  const Static = (
    <div className="wrap grid gap-5 py-24 sm:grid-cols-2">
      <Reveal className="sm:col-span-2">
        <p className="eyebrow">{t.story.eyebrow}</p>
      </Reveal>
      {steps.map((s, i) => (
        <Reveal key={s.k} delay={(i % 2) * 0.08} className="card overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Media img={FRAMES[i]} alt="" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite to-transparent" />
          </div>
          <div className="p-6 pt-0">
            <span className="font-display text-sm font-bold tracking-[0.3em] text-red">0{i + 1}</span>
            <h3 className="display mt-1 text-4xl">{s.k}</h3>
            <p className="mt-2 text-silver">{s.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );

  if (reduce) return <section aria-label={t.story.eyebrow} className="bg-carbon">{Static}</section>;

  return (
    <section aria-label={t.story.eyebrow} className="bg-carbon">
      <div className="md:hidden">{Static}</div>
      <div ref={ref} className="relative hidden h-[600vh] md:block">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {FRAMES.map((img, i) => (
            <div
              key={i}
              className="absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ opacity: active === i ? 1 : 0, transform: `scale(${active === i ? 1 : active > i ? 1.12 : 1.04})` }}
              aria-hidden
            >
              {img ? (
                <Media img={img} alt="" className="h-full w-full" />
              ) : (
                <div className="carbon-tex grid h-full w-full place-items-center">
                  <div className="red-glow absolute inset-0" />
                </div>
              )}
            </div>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,9,9,0.95)_0%,rgba(9,9,9,0.75)_40%,rgba(9,9,9,0.15)_75%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-carbon to-transparent" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-carbon to-transparent" />

          {/* rotating tire: dominant on step 1, ghosted after */}
          <motion.div
            style={{ rotate: rot }}
            className="absolute right-[-8vw] top-1/2 w-[58vh] -translate-y-1/2 transition-opacity duration-700"
            animate={{ opacity: active === 0 ? 1 : 0.08, scale: active === 0 ? 1.15 : 0.9 }}
            aria-hidden
          >
            <div className="drop-shadow-[0_40px_80px_rgba(34,212,30,0.45)]">
              <TireWheel className="h-auto w-full" />
            </div>
          </motion.div>

          <div className="wrap relative flex h-full flex-col justify-center">
            <p className="eyebrow">{t.story.eyebrow}</p>
            <div className="relative mt-6 h-[300px] max-w-2xl">
              {steps.map((s, i) => (
                <motion.div
                  key={s.k}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : active > i ? -40 : 40 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={active !== i}
                >
                  <span className="font-display text-lg font-bold tracking-[0.3em] text-red">0{i + 1} / 0{steps.length}</span>
                  <h3 className={`display mt-3 text-6xl lg:text-8xl ${i % 2 ? 'text-white' : 'text-metal'}`}>{s.k}</h3>
                  <p className="mt-5 max-w-lg text-lg text-silver">{s.d}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="h-[3px] w-64 overflow-hidden rounded bg-white/10">
                <motion.div style={{ width: bar }} className="h-full bg-red" />
              </div>
              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <span key={i} className={`h-2 w-2 rounded-full transition ${i <= active ? 'bg-red' : 'bg-white/20'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
