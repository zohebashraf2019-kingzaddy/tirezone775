'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal } from '../ui/Reveal';
import { PREFILL_EVENT, type Prefill } from './TireFinder';

function explore(condition: 'new' | 'used') {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { target: 'finder', condition } }));
  document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Compare() {
  const { t } = useLang();
  const c = t.compare;
  const panels = [
    { id: 'new-tires', title: c.newTitle, points: c.newPoints, cta: c.newCta, img: 'f150-black-wheels', cond: 'new' as const, tag: '01' },
    { id: 'used-tires', title: c.usedTitle, points: c.usedPoints, cta: c.usedCta, img: 'used-tires-stack', cond: 'used' as const, tag: '02' },
  ];
  return (
    <section aria-labelledby="compare-title" className="relative bg-carbon pb-24 sm:pb-32">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">{c.eyebrow}</p>
          <h2 id="compare-title" className="h2">{c.title}</h2>
        </Reveal>
      </div>
      <div className="relative mt-14 grid md:grid-cols-2">
        {panels.map((p, i) => (
          <motion.article
            key={p.id}
            id={p.id}
            className="group relative isolate flex min-h-[560px] scroll-mt-20 items-end overflow-hidden md:min-h-[680px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: i * 0.15 }}
          >
            <picture>
              <source srcSet={`/media/${p.img}.webp`} type="image/webp" />
              <img src={`/media/${p.img}.jpg`} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-[1.4s] group-hover:scale-105" />
            </picture>
            <div className={`absolute inset-0 -z-10 ${i === 0 ? 'bg-gradient-to-tr from-carbon via-carbon/85 to-carbon/20' : 'bg-gradient-to-tl from-carbon via-carbon/85 to-red/20'}`} />
            <div className="w-full p-8 sm:p-12 lg:p-16">
              <span className="font-display text-sm font-bold tracking-[0.3em] text-red">{p.tag}</span>
              <h3 className="display mt-2 text-6xl sm:text-7xl">{p.title}</h3>
              <ul className="mt-6 space-y-3">
                {p.points.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-white/90">
                    <Check className="h-5 w-5 shrink-0 text-red" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => explore(p.cond)} className={`btn mt-8 ${i === 0 ? 'btn-red' : 'btn-ghost'}`}>
                {p.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
            </div>
          </motion.article>
        ))}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-carbon font-display text-3xl font-bold md:grid">
          VS
        </div>
      </div>
    </section>
  );
}
