'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { CATEGORY_IDS, type CategoryId } from '@/lib/i18n';
import { useSiteData } from '../SiteDataProvider';
import { Media } from './Services';
import { PREFILL_EVENT, type Prefill } from './TireFinder';
import type { Product } from '@/lib/types';

const CAT_IMG: Record<CategoryId, string | null> = {
  passenger: 'technician-install',
  suv: 'jeep-at-shop',
  truck: 'f150-black-wheels',
  allseason: 'used-tire-lot',
  winter: 'eagle-wheels-kumho',
  performance: null,
  wheels: 'tundra-black-wheels',
  accessories: 'shop-lobby',
};

function inquire(comment: string, condition?: 'new' | 'used') {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { target: 'finder', comment, condition } }));
  document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Showcase() {
  const { t, lang } = useLang();
  const s = t.showcase;
  const { products } = useSiteData();
  const [cat, setCat] = useState<CategoryId | 'all'>('all');

  const list = useMemo(() => (cat === 'all' ? products : products.filter((p) => p.category === cat)), [products, cat]);
  const intro = lang === 'es' ? 'Me interesa' : 'Interested in';

  const title = (p: Product) => (lang === 'es' && p.title_es ? p.title_es : p.title_en);

  return (
    <section id="showcase" aria-labelledby="showcase-title" className="relative scroll-mt-16 border-t border-white/5 bg-graphite py-24 sm:py-32">
      <div className="wrap">
        <SectionHead eyebrow={s.eyebrow} title={s.title} sub={s.sub} id="showcase-title" />

        <Reveal delay={0.1} className="no-scrollbar -mx-5 mt-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div role="tablist" aria-label={s.title} className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {(['all', ...CATEGORY_IDS] as const).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`min-h-[44px] whitespace-nowrap rounded-full border px-5 font-display text-[0.95rem] font-semibold uppercase tracking-[0.1em] transition ${
                  cat === c ? 'border-red bg-red text-black' : 'border-white/15 text-silver hover:border-white/40 hover:text-white'
                }`}
              >
                {c === 'all' ? s.all : s.categories[c]}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div key={cat} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            {list.length > 0 && (
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((p) => (
                  <li key={p.id} className="card group flex flex-col overflow-hidden transition hover:border-red/50">
                    <div className="relative aspect-square overflow-hidden bg-black">
                      {p.image_url ? (
                        <img src={p.image_url} alt={title(p)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      ) : (
                        <Media img={null} alt="" className="h-full w-full" />
                      )}
                      {p.condition && (
                        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.15em] ${p.condition === 'new' ? 'bg-red text-black' : 'bg-white text-black'}`}>
                          {p.condition === 'new' ? s.condNew : s.condUsed}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      {p.brand && <p className="text-xs uppercase tracking-[0.18em] text-muted">{p.brand}</p>}
                      <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-tight">{title(p)}</h3>
                      {p.size && <p className="mt-1 font-mono text-sm text-silver">{p.size}</p>}
                      <p className="mt-3 font-display text-2xl font-bold text-red">
                        {p.price != null ? `$${Number(p.price).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}` : s.callPrice}
                      </p>
                      <button type="button" onClick={() => inquire(`${intro}: ${title(p)}${p.size ? ` (${p.size})` : ''}`, p.condition ?? undefined)} className="btn btn-dark mt-4 !min-h-[44px] !text-sm">
                        {s.inquire}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {list.length === 0 && cat === 'all' && (
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CATEGORY_IDS.map((c, i) => (
                  <Reveal as="li" key={c} delay={(i % 4) * 0.06}>
                    <button
                      type="button"
                      onClick={() => setCat(c)}
                      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-md border border-white/10 text-left"
                    >
                      <Media img={CAT_IMG[c]} alt="" className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition group-hover:from-red/80" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="font-display text-xs font-bold tracking-[0.3em] text-red group-hover:text-white">0{i + 1}</span>
                        <h3 className="display mt-1 text-[1.9rem] leading-none">{s.categories[c]}</h3>
                        <span className="mt-3 inline-flex items-center gap-1 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white/80">
                          {s.view} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </ul>
            )}

            {list.length === 0 && cat !== 'all' && (
              <div className="mt-10 grid overflow-hidden rounded-md border border-white/10 md:grid-cols-2">
                <div className="relative min-h-[260px]">
                  <Media img={CAT_IMG[cat]} alt="" className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-graphite/90" />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <h3 className="display text-5xl">{s.categories[cat]}</h3>
                  <p className="mt-4 text-silver">{s.empty}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={() => inquire(`${intro}: ${s.categories[cat]}`)} className="btn btn-red">{s.inquire}</button>
                    <button type="button" onClick={() => setCat('all')} className="btn btn-ghost">{s.all}</button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
