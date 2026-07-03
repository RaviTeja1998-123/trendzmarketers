import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import LogoShowcase from './components/LogoShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import CursorTrail from './components/CursorTrail';
import ParticleSystem from './components/ParticleSystem';
import Chatbot from './components/Chatbot';
import SEOHead from './components/SEOHead';

// Lazy-loaded Service Pages (code-split)
const DigitalDominationPage = lazy(() => import('./pages/DigitalDominationPage'));
const BrandMakeoverPage = lazy(() => import('./pages/BrandMakeoverPage'));
const SocialSurgePage = lazy(() => import('./pages/SocialSurgePage'));
const StratCheckPage = lazy(() => import('./pages/StratCheckPage'));
const EventMagicPage = lazy(() => import('./pages/EventMagicPage'));
const ContentFactoryPage = lazy(() => import('./pages/ContentFactoryPage'));
const DevDenPage = lazy(() => import('./pages/DevDenPage'));

// Lazy-loaded Feature Pages
const GlowUpzMatrixPage = lazy(() => import('./pages/GlowUpzMatrixPage'));
const BrandGlowUpStoriesPage = lazy(() => import('./pages/BrandGlowUpStoriesPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const ClientLovePage = lazy(() => import('./pages/ClientLovePage'));

// Lazy-loaded Static Pages
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));

// Lazy-loaded Pricing
const PricingExperiencePage = lazy(() => import('./pages/PricingExperiencePage'));
const BuildWithTrendzPage = lazy(() => import('./pages/BuildWithTrendzPage'));
const TrendzAcademyPage = lazy(() => import('./pages/TrendzAcademyPage'));

import ConsentBanner from './components/ConsentBanner';
import StickyCTA from './components/StickyCTA';

function MainPage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [hasLoadedBefore, setHasLoadedBefore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.5 });
  const { ref: servicesRef, inView: servicesInView } = useInView({ threshold: 0.3 });
  const { ref: aboutRef, inView: aboutInView } = useInView({ threshold: 0.3 });
  const { ref: portfolioRef, inView: portfolioInView } = useInView({ threshold: 0.3 });
  const { ref: contactRef, inView: contactInView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (heroInView) setActiveSection('hero');
    else if (servicesInView) setActiveSection('services');
    else if (aboutInView) setActiveSection('about');
    else if (portfolioInView) setActiveSection('portfolio');
    else if (contactInView) setActiveSection('contact');
  }, [heroInView, servicesInView, aboutInView, portfolioInView, contactInView]);

  useEffect(() => {
    // Check if user has visited before in this session
    const hasVisited = sessionStorage.getItem('hasVisitedTrendZ');

    if (hasVisited) {
      setHasLoadedBefore(true);
      setIsLoading(false);
    } else {
      // First visit - show loading screen
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem('hasVisitedTrendZ', 'true');
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (isLoading && !hasLoadedBefore) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <SEOHead
        title="TrendZ Marketers | Global Digital Marketing Agency"
        description="Transform your brand with TrendZ Marketers - global digital marketing agency serving clients across India, UK, and Europe. SEO, PPC, social media, branding & web development services."
        canonicalUrl="/"
      />
      <CursorTrail />
      <ParticleSystem />

      <Header activeSection={activeSection} />

      <main>
        <section id="hero" ref={heroRef}>
          <Hero />
        </section>

        <section id="services" ref={servicesRef}>
          <Services />
        </section>

        <section id="about" ref={aboutRef}>
          <About />
        </section>

        <section id="portfolio" ref={portfolioRef}>
          <Portfolio />
          <LogoShowcase />
        </section>

        <section id="contact" ref={contactRef}>
          <Contact />
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}

// Minimal loading fallback matching the site's aesthetic
function PageLoader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#A3FF00]/30 border-t-[#A3FF00] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<MainPage />} />

          {/* Service Pages */}
          <Route path="/services/digital-marketing" element={<DigitalDominationPage />} />
          <Route path="/services/brand-design" element={<BrandMakeoverPage />} />
          <Route path="/services/social-media-marketing" element={<SocialSurgePage />} />
          <Route path="/services/strategic-consulting" element={<StratCheckPage />} />
          <Route path="/services/event-management" element={<EventMagicPage />} />
          <Route path="/services/content-marketing" element={<ContentFactoryPage />} />
          <Route path="/services/web-development" element={<DevDenPage />} />

          {/* Feature Pages */}
          <Route path="/glow-upz-matrix" element={<GlowUpzMatrixPage />} />
          <Route path="/brand-glow-up-stories" element={<BrandGlowUpStoriesPage />} />
          <Route path="/industries-we-serve" element={<IndustriesPage />} />
          <Route path="/client-love" element={<ClientLovePage />} />
          <Route path="/build-with-trendz" element={<BuildWithTrendzPage />} />
          <Route path="/content-planner" element={<Navigate to="/build-with-trendz" replace />} />

          {/* Static Pages */}
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/pricing-2026" element={<PricingExperiencePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/trendz-academy" element={<TrendzAcademyPage />} />
          <Route path="/internship" element={<TrendzAcademyPage />} />
        </Routes>
        <ConsentBanner />
        <StickyCTA />
      </Suspense>
    </Router>
  );
}

export default App;