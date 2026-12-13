import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { LanguageProvider } from '@/components/LanguageProvider';
import { SiteDataProvider } from '@/components/SiteDataProvider';
import { TERMS } from '@/lib/legal';

export const metadata: Metadata = { title: 'Terms of Use', alternates: { canonical: '/terms' } };

export default function Page() {
  return (
    <LanguageProvider initialLang="en">
      <SiteDataProvider>
        <LegalPage docs={TERMS} />
      </SiteDataProvider>
    </LanguageProvider>
  );
}
