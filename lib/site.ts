// Central business information. Edit here; everything on the site reads from this file.
export const SITE = {
  name: 'Tire Zone 775',
  legalName: 'Tire Zone LLC',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://tirezone775.vercel.app').replace(/\/$/, ''),
  phone: '(775) 683-9800',
  phoneHref: 'tel:+17756839800',
  phoneE164: '+1-775-683-9800',
  email: 'tirezone775@gmail.com',
  address: {
    street: '1900 E. 4th Street',
    city: 'Reno',
    state: 'NV',
    zip: '89512',
    country: 'US',
  },
  geo: { lat: 39.53361, lng: -119.79002 },
  mapsUrl: 'https://maps.google.com/?cid=13223984519905942390',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1900+E+4th+St%2C+Reno%2C+NV+89512',
  mapEmbed: 'https://www.google.com/maps?q=Tire+Zone,+1900+E+4th+St,+Reno,+NV+89512&output=embed',
  googleReviewsUrl: 'https://maps.google.com/?cid=13223984519905942390',
  facebook: 'https://www.facebook.com/tirezone775/',
  facebookReviews: 'https://www.facebook.com/tirezone775/reviews',
  instagram: 'https://www.instagram.com/tirezone775/',
  // Google rating as shown on the Google Business Profile (checked Dec 2026). Update or set to null.
  rating: { value: 4.1, count: 101, checked: 'Dec 2026' } as { value: number; count: number; checked: string } | null,
  // Advertised on Instagram. Google currently lists Sunday differently - confirm with the owner.
  hours: { opens: '08:00', closes: '19:00', days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] },
  serviceAreas: ['Reno, NV', 'Sparks, NV', 'Carson City, NV', 'Truckee, CA'],
  // Drop an MP4 into /public/media and set the path to replace the hero photo with video.
  heroVideo: null as string | null,
  credit: { name: 'Nexora Digital LLC', url: 'https://www.nexoradigital.live' },
};

export const telLink = SITE.phoneHref;
export const mailLink = `mailto:${SITE.email}`;
