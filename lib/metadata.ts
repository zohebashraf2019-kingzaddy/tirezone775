import type { Metadata, Viewport } from 'next';
import { SITE } from './site';
import { dictionaries, type Lang } from './i18n';

export function baseMetadata(lang: Lang): Metadata {
  const d = dictionaries[lang];
  const path = lang === 'es' ? '/es' : '/';
  return {
    metadataBase: new URL(SITE.url),
    title: { default: d.meta.title, template: '%s | Tire Zone 775' },
    description: d.meta.description,
    keywords: [
      'tire shop Reno NV', 'used tires Reno', 'new tires Reno Nevada', 'affordable tires Reno', 'tire installation Reno',
      'flat tire repair Reno', 'wheel balancing Reno', 'tire rotation Reno', 'truck tires Reno', 'tire shop Sparks NV',
      'llantera en Reno Nevada', 'llantas usadas en Reno', 'llantas nuevas Reno', 'reparación de llantas Reno',
    ],
    applicationName: SITE.name,
    alternates: { canonical: path, languages: { en: '/', es: '/es', 'x-default': '/' } },
    icons: { icon: '/icon.png', apple: '/icon.png' },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      title: d.meta.title,
      description: d.meta.description,
      url: path,
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: [lang === 'es' ? 'en_US' : 'es_US'],
      images: [{ url: '/media/og-image.jpg', width: 1200, height: 630, alt: 'Tire Zone 775' }],
    },
    twitter: { card: 'summary_large_image', title: d.meta.title, description: d.meta.description, images: ['/media/og-image.jpg'] },
    formatDetection: { telephone: true },
  };
}

export const viewport: Viewport = { themeColor: '#090909', width: 'device-width', initialScale: 1 };
