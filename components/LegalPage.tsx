'use client';

import Header, { MobileActionBar } from './Header';
import Footer from './Footer';
import { useLang } from './LanguageProvider';

export type LegalDoc = { title: string; updated: string; sections: { h: string; p: string[] }[] };

export default function LegalPage({ docs }: { docs: { en: LegalDoc; es: LegalDoc } }) {
  const { lang } = useLang();
  const d = docs[lang];
  return (
    <>
      <Header onHome={false} />
      <main id="main" className="wrap max-w-3xl pb-24 pt-36">
        <p className="eyebrow">Tire Zone 775</p>
        <h1 className="h2">{d.title}</h1>
        <p className="mt-3 text-sm text-muted">{d.updated}</p>
        <div className="mt-10 space-y-10">
          {d.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em]">{s.h}</h2>
              {s.p.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-silver">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer onHome={false} />
      <MobileActionBar onHome={false} />
    </>
  );
}
