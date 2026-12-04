import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { Process } from './components/Process';
import { TrustSection } from './components/TrustSection';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingQuoteButton } from './components/FloatingQuoteButton';
import { ConsentBanner } from './components/ConsentBanner';
import {
  captureAndGetUTMParams,
  loadGtagIfConfigured,
  trackEnquiryConversion,
} from './utils/tracking';
import type { AppRoute, PricingPackageId, UTMParams, WebsiteCategory } from './types';

const ThankYouPage = lazy(() =>
  import('./pages/ThankYouPage').then((m) => ({ default: m.ThankYouPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname;
  if (path === '/thank-you' || path === '/privacy-policy' || path === '/terms-of-service') {
    return path;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [selectedPackage, setSelectedPackage] = useState<PricingPackageId>('business');
  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>('Business Website');
  const [utmParams, setUtmParams] = useState<UTMParams>({});
  const [submittedName, setSubmittedName] = useState<string>('');

  useEffect(() => {
    setUtmParams(captureAndGetUTMParams());
    loadGtagIfConfigured();

    const handlePopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateRoute = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (route !== '/') {
        setRoute('/');
        window.history.pushState({}, '', '/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [route]
  );

  const handleSelectService = useCallback(
    (category: WebsiteCategory) => {
      setSelectedCategory(category);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleSelectPackage = useCallback(
    (pkg: PricingPackageId) => {
      setSelectedPackage(pkg);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleEnquirySuccess = useCallback(
    (pkg: PricingPackageId, name: string) => {
      setSubmittedName(name);
      trackEnquiryConversion(pkg);
      navigateRoute('/thank-you');
    },
    [navigateRoute]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-zinc-100 flex flex-col">
        <Navbar
          onNavigateSection={scrollToSection}
          onOpenEnquiry={() => scrollToSection('contact')}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {route === '/' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Hero
                  onGetWebsite={() => scrollToSection('contact')}
                  onExploreWork={() => scrollToSection('portfolio')}
                />
                <Services onSelectService={handleSelectService} />
                <Portfolio onRequestSimilar={handleSelectService} />
                <Pricing onSelectPackage={handleSelectPackage} />
                <Process />
                <TrustSection />
                <FAQ />
                <ContactSection
                  selectedPackage={selectedPackage}
                  selectedCategory={selectedCategory}
                  utmParams={utmParams}
                  onSuccessSubmit={handleEnquirySuccess}
                />
              </motion.div>
            )}

            {route === '/thank-you' && (
              <Suspense
                key="thank-you"
                fallback={<div className="min-h-[60vh] flex items-center justify-center text-zinc-400">Loading...</div>}
              >
                <ThankYouPage
                  customerName={submittedName}
                  onBackHome={() => navigateRoute('/')}
                />
              </Suspense>
            )}

            {route === '/privacy-policy' && (
              <Suspense
                key="privacy"
                fallback={<div className="min-h-[60vh] flex items-center justify-center text-zinc-400">Loading...</div>}
              >
                <PrivacyPolicyPage onBackHome={() => navigateRoute('/')} />
              </Suspense>
            )}

            {route === '/terms-of-service' && (
              <Suspense
                key="terms"
                fallback={<div className="min-h-[60vh] flex items-center justify-center text-zinc-400">Loading...</div>}
              >
                <TermsPage onBackHome={() => navigateRoute('/')} />
              </Suspense>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigateSection={scrollToSection}
          onSelectService={handleSelectService}
          onNavigateRoute={navigateRoute}
        />

        {route === '/' && (
          <FloatingQuoteButton onClick={() => scrollToSection('contact')} />
        )}

        <ConsentBanner onOpenPrivacy={() => navigateRoute('/privacy-policy')} />
      </div>
    </MotionConfig>
  );
}

export default App;
