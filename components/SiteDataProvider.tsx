'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { Product, SiteSettings } from '@/lib/types';

type Data = { products: Product[]; settings: SiteSettings; loaded: boolean };
const Ctx = createContext<Data>({ products: [], settings: {}, loaded: false });

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Data>({ products: [], settings: {}, loaded: false });
  useEffect(() => {
    let alive = true;
    fetch('/api/site')
      .then((r) => (r.ok ? r.json() : { products: [], settings: {} }))
      .then((d) => alive && setData({ products: d.products || [], settings: d.settings || {}, loaded: true }))
      .catch(() => alive && setData((x) => ({ ...x, loaded: true })));
    return () => {
      alive = false;
    };
  }, []);
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>;
}

export const useSiteData = () => useContext(Ctx);
