import { LanguageProvider } from './LanguageProvider';
import { SiteDataProvider } from './SiteDataProvider';
import Header, { MobileActionBar } from './Header';
import Footer from './Footer';
import Hero from './sections/Hero';
import TireFinder from './sections/TireFinder';
import Services from './sections/Services';
import Compare from './sections/Compare';
import ScrollStory from './sections/ScrollStory';
import WhyChoose from './sections/WhyChoose';
import Showcase from './sections/Showcase';
import About from './sections/About';
import Reviews from './sections/Reviews';
import Estimate from './sections/Estimate';
import Social from './sections/Social';
import Faq from './sections/Faq';
import Contact from './sections/Contact';
import Promo from './sections/Promo';
import Loader from './ui/Loader';
import FX from './ui/FX';
import { jsonLd } from '@/lib/schema';
import type { Lang } from '@/lib/i18n';

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider initialLang={lang}>
      <SiteDataProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }} />
        <Loader />
        <FX />
        <Header />
        <main id="main">
          <Hero />
          <Promo />
          <div className="tread" aria-hidden />
          <TireFinder />
          <Services />
          <Compare />
          <ScrollStory />
          <WhyChoose />
          <Showcase />
          <About />
          <div className="tread" aria-hidden />
          <Reviews />
          <Estimate />
          <Social />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <MobileActionBar />
      </SiteDataProvider>
    </LanguageProvider>
  );
}
