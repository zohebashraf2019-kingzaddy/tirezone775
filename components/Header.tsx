'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X, MapPin, Calculator } from 'lucide-react';
import { Facebook, Instagram } from './ui/BrandIcons';
import { useLang } from './LanguageProvider';
import { SITE } from '@/lib/site';
import type { Lang } from '@/lib/i18n';

export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center rounded-[3px] border border-white/15 bg-black/30 p-0.5 font-display text-sm font-semibold tracking-[0.14em]">
      {(['en', 'es'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
          className={`rounded-[2px] ${compact ? 'px-2 py-1' : 'px-2.5 py-1.5'} uppercase transition ${
            lang === l ? 'bg-red text-black' : 'text-silver hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function useNavLinks(onHome: boolean) {
  const { t } = useLang();
  const p = onHome ? '' : '/';
  return [
    { href: `${p}#top`, label: t.nav.home },
    { href: `${p}#new-tires`, label: t.nav.newTires },
    { href: `${p}#used-tires`, label: t.nav.usedTires },
    { href: `${p}#showcase`, label: t.nav.wheels },
    { href: `${p}#services`, label: t.nav.services },
    { href: `${p}#about`, label: t.nav.about },
    { href: `${p}#reviews`, label: t.nav.reviews },
    { href: `${p}#contact`, label: t.nav.contact },
  ];
}

export default function Header({ onHome = true }: { onHome?: boolean }) {
  const { t } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const links = useNavLinks(onHome);
  const p = onHome ? '' : '/';

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-red focus:text-black focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid || open ? 'border-b border-white/10 bg-carbon/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl' : 'bg-gradient-to-b from-black/70 to-transparent'
        }`}
      >
        <div className="wrap flex h-[76px] items-center gap-4">
          <a href={`${p}#top`} className="shrink-0" aria-label="Tire Zone 775 home">
            <img
              src="/media/tirezone-logo-sm.webp"
              alt="Tire Zone 775"
              width={520}
              height={288}
              className={`logo-glow w-auto transition-all duration-500 hover:scale-105 ${solid ? 'h-11' : 'h-14 sm:h-[4.25rem]'}`}
            />
          </a>

          <nav aria-label="Primary" className="ml-2 hidden flex-1 items-center justify-center xl:flex">
            <ul className="flex items-center">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative block whitespace-nowrap px-2 py-2 font-display text-[0.92rem] font-semibold uppercase tracking-[0.1em] text-white/85 transition hover:text-white 2xl:px-3.5"
                  >
                    {l.label}
                    <span className="absolute inset-x-2.5 bottom-0.5 h-[2px] origin-left scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <a href={SITE.phoneHref} className="btn btn-ghost hidden !px-3.5 lg:inline-flex" aria-label={`${t.nav.call} ${SITE.phone}`}>
              <Phone className="h-4 w-4 text-red" aria-hidden />
              <span className="tracking-[0.06em] xl:hidden 2xl:inline">{SITE.phone}</span>
            </a>
            <a href={`${p}#estimate`} className="btn btn-red hidden whitespace-nowrap !px-5 md:inline-flex">
              {t.nav.estimate}
            </a>
            <button
              type="button"
              className="grid h-12 w-12 place-items-center rounded-[3px] border border-white/15 bg-black/30 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className="carbon-soft fixed inset-0 z-40 overflow-y-auto bg-carbon pt-[92px] xl:hidden"
          >
            <div className="red-glow pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px]" />
            <nav aria-label="Mobile" className="wrap relative pb-40">
              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.045 }}
                    className="border-b border-white/[0.07]"
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-3.5 font-display text-[2rem] font-bold uppercase leading-none tracking-tight"
                    >
                      {l.label}
                      <span className="text-base text-red">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LangSwitch />
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-[3px] border border-white/15">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-[3px] border border-white/15">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href={SITE.phoneHref} className="btn btn-ghost">
                  <Phone className="h-4 w-4 text-red" /> {SITE.phone}
                </a>
                <a href={`${p}#estimate`} onClick={() => setOpen(false)} className="btn btn-red">
                  {t.nav.estimate}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function MobileActionBar({ onHome = true }: { onHome?: boolean }) {
  const { t } = useLang();
  const items = [
    { href: SITE.phoneHref, label: t.mobileBar.call, Icon: Phone, ext: false },
    { href: SITE.directionsUrl, label: t.mobileBar.directions, Icon: MapPin, ext: true },
    { href: `${onHome ? '' : '/'}#estimate`, label: t.mobileBar.estimate, Icon: Calculator, ext: false, hot: true },
  ];
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-carbon/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <ul className="grid grid-cols-3">
        {items.map(({ href, label, Icon, ext, hot }) => (
          <li key={label}>
            <a
              href={href}
              {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`flex h-[62px] flex-col items-center justify-center gap-1 font-display text-[0.82rem] font-semibold uppercase tracking-[0.12em] ${
                hot ? 'bg-red text-black' : 'text-white/90'
              }`}
            >
              <Icon className={`h-5 w-5 ${hot ? '' : 'text-red'}`} aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
