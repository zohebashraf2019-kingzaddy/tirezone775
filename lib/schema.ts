import { SITE } from './site';
import { dictionaries, SERVICE_IDS } from './i18n';

export function jsonLd() {
  const en = dictionaries.en;
  const id = `${SITE.url}/#business`;
  const business: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['TireShop', 'AutoRepair'],
    '@id': id,
    name: SITE.name,
    alternateName: ['Tire Zone', 'Tire Zone LLC', 'Tire Zone Reno'],
    slogan: 'Your First Choice for Tires.',
    description: en.meta.description,
    url: SITE.url,
    image: `${SITE.url}/media/og-image.jpg`,
    logo: `${SITE.url}/media/tirezone775-logo.png`,
    telephone: SITE.phoneE164,
    email: SITE.email,
    priceRange: '$$',
    knowsLanguage: ['en', 'es'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    areaServed: [
      { '@type': 'City', name: 'Reno, NV' },
      { '@type': 'City', name: 'Sparks, NV' },
      { '@type': 'City', name: 'Carson City, NV' },
      { '@type': 'City', name: 'Truckee, CA' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    sameAs: [SITE.facebook, SITE.instagram],
    makesOffer: SERVICE_IDS.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: en.services.items[s].title, description: en.services.items[s].short, provider: { '@id': id } },
    })),
  };
  if (SITE.rating) {
    business.aggregateRating = { '@type': 'AggregateRating', ratingValue: SITE.rating.value, reviewCount: SITE.rating.count, bestRating: 5 };
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: en.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return [business, faq];
}
