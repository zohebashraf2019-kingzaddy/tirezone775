import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { LanguageProvider } from '@/components/LanguageProvider';
import { SiteDataProvider } from '@/components/SiteDataProvider';
import { PRIVACY } from '@/lib/legal';

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Page() {
  return (
    <LanguageProvider initialLang="en">
      <SiteDataProvider>
        <LegalPage docs={PRIVACY} />
      </SiteDataProvider>
    </LanguageProvider>
  );
}
