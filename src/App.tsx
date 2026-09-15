import React, { useState, useEffect, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { NgoSection } from './components/NgoSection';
import { AppsSection } from './components/AppsSection';
import { AppPreviewModal } from './components/AppPreviewModal';
import { MacroSection } from './components/MacroSection';
import { BuyMeCoffee } from './components/BuyMeCoffee';
import { ContactSection, ContactSectionHandle } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionFlowFooter } from './components/SectionFlowFooter';
import { MobileBottomNav } from './components/MobileBottomNav';
import { FloatingQuickConnect } from './components/FloatingQuickConnect';
import { AppProject } from './types';
import { APPS_DATA } from './data/portfolioData';

type SectionKey = 'story' | 'ngo' | 'apps' | 'macro' | 'contact' | 'all';

export const AppContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionKey>('story');
  const [activePreviewApp, setActivePreviewApp] = useState<AppProject | null>(null);
  const contactRef = useRef<ContactSectionHandle>(null);

  // Sync with URL hash on mount and hash change
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['story', 'philosophy'].includes(hash)) setActiveSection('story');
      else if (['ngo', 'sanskriti'].includes(hash)) setActiveSection('ngo');
      else if (['apps', 'software'].includes(hash)) setActiveSection('apps');
      else if (['macro', 'economy'].includes(hash)) setActiveSection('macro');
      else if (['contact', 'connect', 'coffee'].includes(hash)) setActiveSection('contact');
      else if (hash === 'all') setActiveSection('all');
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const handleSectionChange = (section: string) => {
    const key = section as SectionKey;
    setActiveSection(key);
    window.history.replaceState(null, '', `#${key}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePledgeClick = () => {
    if (activeSection !== 'all' && activeSection !== 'contact') {
      setActiveSection('contact');
      window.history.replaceState(null, '', '#contact');
    }
    setTimeout(() => {
      contactRef.current?.setTopicAndFocus('ngo');
    }, 200);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans pb-16 sm:pb-0 transition-colors duration-300">
      {/* Edge-to-Edge Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSectionChange}
      />

      {/* Dynamic Section-Wise Views or Full Continuous Scroll */}
      <main className="flex-grow">
        {activeSection === 'story' && (
          <div className="animate-fade-in">
            <Hero onNavigate={handleSectionChange} />
            <Philosophy onPledgeClick={handlePledgeClick} />
            <SectionFlowFooter
              currentSection="story"
              onNavigate={handleSectionChange}
              onViewAll={() => handleSectionChange('all')}
            />
          </div>
        )}

        {activeSection === 'ngo' && (
          <div className="pt-20 md:pt-24 animate-fade-in">
            <NgoSection onPledgeClick={handlePledgeClick} />
            <SectionFlowFooter
              currentSection="ngo"
              onNavigate={handleSectionChange}
              onViewAll={() => handleSectionChange('all')}
            />
          </div>
        )}

        {activeSection === 'apps' && (
          <div className="pt-20 md:pt-24 animate-fade-in">
            <AppsSection onPreviewApp={(app) => setActivePreviewApp(app)} />
            <SectionFlowFooter
              currentSection="apps"
              onNavigate={handleSectionChange}
              onViewAll={() => handleSectionChange('all')}
            />
          </div>
        )}

        {activeSection === 'macro' && (
          <div className="pt-20 md:pt-24 animate-fade-in">
            <MacroSection />
            <SectionFlowFooter
              currentSection="macro"
              onNavigate={handleSectionChange}
              onViewAll={() => handleSectionChange('all')}
            />
          </div>
        )}

        {activeSection === 'contact' && (
          <div className="pt-20 md:pt-24 animate-fade-in">
            <BuyMeCoffee />
            <ContactSection ref={contactRef} />
            <SectionFlowFooter
              currentSection="contact"
              onNavigate={handleSectionChange}
              onViewAll={() => handleSectionChange('all')}
            />
          </div>
        )}

        {activeSection === 'all' && (
          <div className="animate-fade-in">
            <Hero onNavigate={handleSectionChange} />
            <Philosophy onPledgeClick={handlePledgeClick} />
            <NgoSection onPledgeClick={handlePledgeClick} />
            <AppsSection onPreviewApp={(app) => setActivePreviewApp(app)} />
            <MacroSection />
            <BuyMeCoffee />
            <ContactSection ref={contactRef} />
          </div>
        )}
      </main>

      {/* Interactive App Preview Modal */}
      {activePreviewApp && (
        <AppPreviewModal
          app={activePreviewApp}
          allApps={APPS_DATA}
          onClose={() => setActivePreviewApp(null)}
          onSelectApp={(app) => setActivePreviewApp(app)}
        />
      )}

      {/* Edge-to-Edge Footer */}
      <Footer onSelectSection={handleSectionChange} />

      {/* Dynamic Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeSection={activeSection}
        onSelectSection={handleSectionChange}
      />

      {/* Floating Quick Connect & Fuel Dock */}
      <FloatingQuickConnect onNavigateToSection={handleSectionChange} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
