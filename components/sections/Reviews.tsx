'use client';

import { ExternalLink, Quote, Star } from 'lucide-react';
import { Facebook } from '../ui/BrandIcons';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { dictionaries, fmt } from '@/lib/i18n';
import { SITE } from '@/lib/site';

function Stars({ value }: { value: number }) {
  return (
    <div className="flex gap-1" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative h-6 w-6">
            <Star className="absolute inset-0 h-6 w-6 text-white/20" fill="currentColor" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="h-6 w-6 text-red" fill="currentColor" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function Reviews() {
  const { t, lang } = useLang();
  const r = t.reviews;
  const originals = dictionaries.en.reviews.items; // reviews are shown as written; Spanish adds a translation
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative scroll-mt-16 overflow-hidden border-y border-white/5 bg-graphite py-24 sm:py-32">
      <div className="red-glow pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] opacity-40" />
      <div className="wrap relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead eyebrow={r.eyebrow} title={r.title} id="reviews-title" />
          {SITE.rating && (
            <Reveal className="brushed flex items-center gap-5 rounded-md border border-white/10 p-6">
              <span className="display text-7xl text-white">{SITE.rating.value.toFixed(1)}</span>
              <div>
                <Stars value={SITE.rating.value} />
                <p className="mt-2 text-sm text-silver">{fmt(r.basedOn, { count: SITE.rating.count })}</p>
                <p className="text-xs text-muted">{fmt(r.checked, { date: SITE.rating.checked })}</p>
                <span className="sr-only">{SITE.rating.value} / 5</span>
              </div>
            </Reveal>
          )}
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {originals.map((q, i) => (
            <Reveal as="li" key={q} delay={i * 0.08}>
              <figure className="card relative flex h-full flex-col p-7 transition hover:border-red/40">
                <Quote className="h-9 w-9 text-red" aria-hidden />
                <blockquote lang="en" className="mt-4 flex-1 font-display text-[1.7rem] font-semibold leading-tight">
                  “{q}”
                </blockquote>
                {lang === 'es' && <p className="mt-3 text-sm italic text-silver">{t.reviews.items[i]}</p>}
                <figcaption className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-muted">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
                    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z" />
                    <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
                  </svg>
                  {r.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {r.more} <ExternalLink className="h-4 w-4" />
          </a>
          <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red">
            <Star className="h-4 w-4" fill="currentColor" /> {r.leave}
          </a>
          <a href={SITE.facebookReviews} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Facebook className="h-4 w-4" /> {r.facebook}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
