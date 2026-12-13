export type Bilingual = { en: string; es: string };

export type Product = {
  id: string;
  category: string;
  title_en: string;
  title_es: string | null;
  brand: string | null;
  size: string | null;
  condition: 'new' | 'used' | null;
  price: number | null;
  image_url: string | null;
  active: boolean;
  sort: number | null;
};

export type SiteSettings = {
  announcement?: { enabled: boolean; en: string; es: string; link?: string };
  promotion?: { enabled: boolean; title: Bilingual; body: Bilingual };
  hours?: { en: string; es: string; note_en?: string; note_es?: string };
  services?: Record<string, { short_en?: string; short_es?: string }>;
};

export type InquiryStatus = 'new' | 'contacted' | 'quoted' | 'scheduled' | 'closed';
