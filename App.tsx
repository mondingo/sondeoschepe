
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CookieBanner from './components/CookieBanner';
import CookiesPolicy from './components/CookiesPolicy';
import LegalNotice from './components/LegalNotice';
import PrivacyPolicy from './components/PrivacyPolicy';

type ViewType = 'home' | 'cookies' | 'legal' | 'privacy';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<ViewType>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (view) {
      case 'cookies':
        return <CookiesPolicy onBack={goToHome} />;
      case 'legal':
        return <LegalNotice onBack={goToHome} />;
      case 'privacy':
        return <PrivacyPolicy onBack={goToHome} />;
      default:
        return (
          <>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <Projects />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar scrolled={scrolled} onLogoClick={goToHome} isHome={view === 'home'} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer 
        onCookiesClick={() => setView('cookies')} 
        onLegalClick={() => setView('legal')}
        onPrivacyClick={() => setView('privacy')}
      />
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
};

export default App;
