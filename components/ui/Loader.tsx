'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TireWheel } from './TireWheel';

/** Seconds the intro covers the page. Hero entrance animations are offset by this. */
export const INTRO_SECONDS = 2.9;

const STREAKS = [
  { top: '22%', w: '38vw', d: '1.6s', delay: '0s' },
  { top: '31%', w: '22vw', d: '1.9s', delay: '.35s', g: true },
  { top: '44%', w: '46vw', d: '1.4s', delay: '.15s' },
  { top: '57%', w: '30vw', d: '1.7s', delay: '.55s', g: true },
  { top: '66%', w: '52vw', d: '1.5s', delay: '.25s' },
  { top: '78%', w: '26vw', d: '2s', delay: '.7s', g: true },
];

export default function Loader() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'spin' | 'logo' | 'done'>('spin');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    document.body.classList.add('tz-loading');
    const total = reduce ? 600 : INTRO_SECONDS * 1000;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (total * 0.55));
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t1 = window.setTimeout(() => setPhase('logo'), total * 0.5);
    const t2 = window.setTimeout(() => setPhase('done'), total);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.classList.remove('tz-loading');
    };
  }, [reduce]);

  useEffect(() => {
    if (phase === 'done') {
      document.body.classList.remove('tz-loading');
      window.dispatchEvent(new Event('tz:intro-done'));
    }
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading Tire Zone 775"
          className="fixed inset-0 z-[200] flex cursor-pointer items-center justify-center overflow-hidden"
          onClick={() => setPhase('done')}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          {/* split curtain that opens on exit */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-carbon"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-carbon"
            exit={{ y: '100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[linear-gradient(90deg,transparent,#22d41e,#e9ecf0,#22d41e,transparent)] shadow-[0_0_24px_rgba(34,212,30,0.9)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: pct / 100 }}
            exit={{ opacity: 0, scaleX: 1.4 }}
            transition={{ duration: 0.2 }}
          />

          <motion.div className="relative flex h-full w-full items-center justify-center" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.4 }}>
            <div className="red-glow absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 opacity-60" />
            {!reduce && (
              <div className="speed-lines">
                {STREAKS.map((s, i) => (
                  <i
                    key={i}
                    className={s.g ? 'g' : ''}
                    style={{ top: s.top, width: s.w, ['--d' as string]: s.d, ['--delay' as string]: s.delay }}
                  />
                ))}
              </div>
            )}
            <div className="grid-floor absolute inset-x-[-50%] bottom-[-10%] h-[45%] opacity-60" />

            <AnimatePresence mode="wait">
              {phase === 'spin' ? (
                <motion.div
                  key="wheel"
                  className="relative flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.6, x: '-40vw' }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.3, rotate: 180, filter: 'blur(8px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    className="w-[46vmin] max-w-[300px] drop-shadow-[0_0_40px_rgba(34,212,30,0.45)]"
                    initial={{ rotate: -720 }}
                    animate={{ rotate: 1080 }}
                    transition={{ duration: reduce ? 0.3 : INTRO_SECONDS * 0.6, ease: [0.3, 0, 0.2, 1] }}
                  >
                    <TireWheel className="h-auto w-full" />
                  </motion.div>
                  <p className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.5em] text-silver">
                    Warming up the tires
                  </p>
                  <p className="mt-2 font-display text-5xl font-bold tabular-nums text-red">{pct}%</p>
                </motion.div>
              ) : (
                <motion.div
                  key="logo"
                  className="relative w-[78vw] max-w-[640px]"
                  initial={{ opacity: 0, scale: 0.7, filter: 'blur(14px)', x: 60 }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', x: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img src="/media/tirezone-logo-lg.webp" alt="Tire Zone" width={1200} height={664} className="logo-glow h-auto w-full" />
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.55)_50%,transparent_65%)] mix-blend-overlay"
                    initial={{ x: '-120%' }}
                    animate={{ x: '120%' }}
                    transition={{ duration: 1.1, delay: 0.25, ease: 'easeInOut' }}
                  />
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: '1.2em' }}
                    animate={{ opacity: 1, letterSpacing: '0.55em' }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="mt-4 text-center font-display text-base font-semibold uppercase text-silver sm:text-lg"
                  >
                    New &amp; Used Tires · Reno NV
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
