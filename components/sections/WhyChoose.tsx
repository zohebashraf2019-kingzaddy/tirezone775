'use client';

import { BadgeDollarSign, ClipboardCheck, HeartHandshake, Languages, MapPin, Store, Truck, Wrench } from 'lucide-react';
import { useLang } from '../LanguageProvider';
import { Reveal, SectionHead } from '../ui/Reveal';

const ICONS = [BadgeDollarSign, HeartHandshake, MapPin, ClipboardCheck, Wrench, Languages, Truck, Store];

export default function WhyChoose() {
  const { t } = useLang();
  const strip = [...t.hero.trust, t.hero.slogan];
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="carbon-tex absolute inset-0 -z-10 opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-carbon via-carbon/80 to-carbon" />
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} sub={t.why.sub} id="why-title" />
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
            <a href="#estimate" className="btn btn-red">{t.nav.estimate}</a>
            <a href="#contact" className="btn btn-ghost">{t.contact.directions}</a>
          </Reveal>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {t.why.items.map((x, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={x} delay={(i % 2) * 0.06 + Math.floor(i / 2) * 0.05}>
                <div className="group flex h-full items-center gap-4 rounded-md border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur transition hover:border-red/50 hover:bg-white/[0.06]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[3px] bg-red/10 ring-1 ring-red/40 transition group-hover:bg-red group-hover:text-black">
                    <Icon className="h-6 w-6 text-red transition group-hover:text-white" aria-hidden />
                  </span>
                  <span className="font-medium leading-snug">{x}</span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <div className="mt-20 overflow-hidden border-y border-white/10 bg-red py-4 text-black" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-3xl font-bold uppercase tracking-[0.06em]">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s} <span className="text-black/40">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
