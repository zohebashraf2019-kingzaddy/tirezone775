'use client';

import { Tag } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { useSiteData } from '../SiteDataProvider';
import { Reveal } from '../ui/Reveal';

// Promotion published from /admin. Renders nothing until one is enabled.
export default function Promo() {
  const { lang, t } = useLang();
  const p = useSiteData().settings.promotion;
  if (!p?.enabled || !(p.title?.en || p.title?.es)) return null;
  const title = (lang === 'es' ? p.title.es : p.title.en) || p.title.en;
  const body = (lang === 'es' ? p.body?.es : p.body?.en) || p.body?.en;
  return (
    <section aria-label="Promotion" className="relative bg-carbon py-10">
      <Reveal className="wrap">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-md border border-red/40 bg-gradient-to-r from-red/25 via-graphite to-graphite p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[3px] bg-red text-black"><Tag className="h-6 w-6" /></span>
            <div>
              <p className="display text-4xl">{title}</p>
              {body && <p className="mt-2 max-w-2xl whitespace-pre-line text-silver">{body}</p>}
            </div>
          </div>
          <a href="#estimate" className="btn btn-red shrink-0">{t.nav.estimate}</a>
        </div>
      </Reveal>
    </section>
  );
}
