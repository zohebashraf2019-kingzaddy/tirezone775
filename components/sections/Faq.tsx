'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { SITE } from '@/lib/site';

export default function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-16 border-t border-white/5 bg-graphite py-24 sm:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} id="faq-title" />
          <Reveal delay={0.1} className="mt-8">
            <a href={SITE.phoneHref} className="btn btn-red">{t.contact.callUs} {SITE.phone}</a>
          </Reveal>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-xl font-semibold uppercase tracking-[0.03em] transition hover:text-red sm:text-2xl"
                  >
                    {f.q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${isOpen ? 'rotate-45 border-red bg-red text-black' : 'border-white/20'}`}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-silver">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
