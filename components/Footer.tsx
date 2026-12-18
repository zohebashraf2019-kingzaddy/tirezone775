'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import { Facebook, Instagram } from './ui/BrandIcons';
import { useLang } from './LanguageProvider';
import { LangSwitch, useNavLinks } from './Header';
import { SITE } from '@/lib/site';
import { SERVICE_IDS } from '@/lib/i18n';
import { useHours } from './sections/Contact';

export default function Footer({ onHome = true }: { onHome?: boolean }) {
  const { t } = useLang();
  const links = useNavLinks(onHome);
  const hours = useHours();
  const p = onHome ? '' : '/';
  return (
    <footer className="carbon-soft relative overflow-hidden border-t border-white/10 bg-carbon pb-28 pt-20 md:pb-12">
      <div className="red-line absolute inset-x-0 top-0 h-[2px]" />
      <div className="wrap relative grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div>
          <img src="/media/tirezone-logo-sm.webp" alt="Tire Zone 775" width={520} height={288} className="logo-glow h-28 w-auto" loading="lazy" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver">{t.footer.blurb}</p>
          <p className="display mt-5 text-2xl text-white">{t.hero.slogan}</p>
          <div className="mt-6 flex items-center gap-3">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Tire Zone on Facebook" className="grid h-11 w-11 place-items-center rounded-[3px] border border-white/15 transition hover:border-red hover:bg-red hover:text-black">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Tire Zone on Instagram" className="grid h-11 w-11 place-items-center rounded-[3px] border border-white/15 transition hover:border-red hover:bg-red hover:text-black">
              <Instagram className="h-5 w-5" />
            </a>
            <LangSwitch />
          </div>
        </div>
        <nav aria-label={t.footer.quick}>
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-red">{t.footer.quick}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.href}><a className="text-silver transition hover:text-white" href={l.href}>{l.label}</a></li>
            ))}
            <li><a className="text-silver transition hover:text-white" href={`${p}#faq`}>FAQ</a></li>
          </ul>
        </nav>
        <nav aria-label={t.footer.servicesTitle}>
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-red">{t.footer.servicesTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICE_IDS.map((s) => (
              <li key={s}><a className="text-silver transition hover:text-white" href={`${p}#services`}>{t.services.items[s].title}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-red">{t.footer.visit}</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-silver hover:text-white">
                <MapPin className="h-5 w-5 shrink-0 text-red" /> <span>{SITE.address.street}<br />{SITE.address.city}, {SITE.address.state} {SITE.address.zip}</span>
              </a>
            </li>
            <li><a href={SITE.phoneHref} className="flex gap-3 text-silver hover:text-white"><Phone className="h-5 w-5 shrink-0 text-red" /> {SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex gap-3 break-all text-silver hover:text-white"><Mail className="h-5 w-5 shrink-0 text-red" /> {SITE.email}</a></li>
            <li className="text-silver">
              <span className="label block">{t.contact.hours}</span>
              <span className="mt-1 block text-white">{hours.value}</span>
              <span className="mt-1 block text-xs text-muted">{hours.note}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap relative mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legalName}. {t.footer.rights}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="/privacy" className="hover:text-white">{t.footer.privacy}</a>
          <a href="/terms" className="hover:text-white">{t.footer.terms}</a>
          <span>
            {t.footer.credit}{' '}
            <a href={SITE.credit.url} target="_blank" rel="noopener" className="font-semibold text-silver hover:text-red">
              {SITE.credit.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
