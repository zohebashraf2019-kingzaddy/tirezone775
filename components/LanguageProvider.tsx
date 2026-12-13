'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { dictionaries, type Dict, type Lang } from '@/lib/i18n';

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx | null>(null);

const KEY = 'tz775-lang';

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Restore the saved preference on first visit to "/" (the /es route always starts in Spanish).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as Lang | null;
      const onHome = window.location.pathname === '/' || window.location.pathname === '/es';
      if (saved && saved !== initialLang && onHome && window.location.pathname === '/') {
        setLangState(saved);
      }
    } catch {}
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es' : 'en';
    document.title = dictionaries[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
      document.cookie = `${KEY}=${l}; path=/; max-age=31536000; SameSite=Lax`;
      const p = window.location.pathname;
      if (p === '/' || p === '/es') {
        window.history.replaceState(null, '', (l === 'es' ? '/es' : '/') + window.location.hash);
      }
    } catch {}
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const c = useContext(LanguageContext);
  if (!c) throw new Error('useLang must be used inside LanguageProvider');
  return c;
}
