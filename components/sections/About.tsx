'use client';

import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';
import { Media } from './Services';

// Gallery photos. Add owner / team / behind-the-scenes photos to /public/media (as .jpg + .webp) and list them here.
const GALLERY = ['shop-bays', 'shop-lobby', 'used-tire-lot', 'technician-install', 'f150-black-wheels', 'eagle-wheels-kumho'];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-6 grid-rows-[repeat(6,minmax(0,1fr))] gap-3 [aspect-ratio:1/1]">
            {GALLERY.map((g, i) => {
              const span = [
                'col-span-4 row-span-4',
                'col-span-2 row-span-2',
                'col-span-2 row-span-2',
                'col-span-2 row-span-2',
                'col-span-2 row-span-2',
                'col-span-2 row-span-2',
              ][i];
              return (
                <Reveal key={g} delay={i * 0.06} className={`group relative overflow-hidden rounded-md border border-white/10 ${span}`}>
                  <Media img={g} alt={a.gallery[i]} className="h-full w-full transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-2 left-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-sm">{a.gallery[i]}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHead eyebrow={a.eyebrow} title={a.title} id="about-title" />
          <Reveal delay={0.1} className="mt-6 space-y-4 text-lg leading-relaxed text-silver">
            <p className="text-white">{a.p1}</p>
            <p>{a.p2}</p>
            <p>{a.p3}</p>
            <p>{a.p4}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 inline-flex items-center gap-3 rounded-full border border-red/40 bg-red/10 px-5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-red" />
            <span lang="es" className="display text-2xl">{a.spanish}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
