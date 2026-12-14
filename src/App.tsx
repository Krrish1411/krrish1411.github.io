import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CaJourneySection } from './components/CaJourneySection';
import { AppsSection } from './components/AppsSection';
import { NgoSection } from './components/NgoSection';
import { BeyondResumeSection } from './components/BeyondResumeSection';
import { ContactSection, ContactSectionHandle } from './components/ContactSection';
import { ResumeView } from './components/ResumeView';
import { AppPreviewModal } from './components/AppPreviewModal';
import { Footer } from './components/Footer';
import { CursorGlow } from './components/CursorGlow';
import { IntroReveal } from './components/IntroReveal';
import { AppProject, ViewMode } from './types';
import { APPS_DATA } from './data/portfolioData';

const TRACKED_SECTIONS = ['about', 'ca', 'apps', 'ngo', 'beyond', 'connect'];

export const AppContent: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    return hash === 'cv' || hash === 'resume' ? 'cv' : 'story';
  });
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash === 'cv' || hash === 'resume') return false;
    return !sessionStorage.getItem('kp_intro_seen');
  });
  const [activeSection, setActiveSection] = useState<string>('about');
  const [activePreviewApp, setActivePreviewApp] = useState<AppProject | null>(null);
  const contactRef = useRef<ContactSectionHandle>(null);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('kp_intro_seen', '1');
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setViewMode('story');
    setShowIntro(true);
  }, []);

  // Sync URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'cv' || hash === 'resume') {
        setViewMode('cv');
      } else if (hash && TRACKED_SECTIONS.includes(hash)) {
        setViewMode('story');
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll-spy active section tracking in Story mode
  useEffect(() => {
    if (viewMode !== 'story') return;

    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode]);

  const handleNavigateSection = (sectionId: string) => {
    if (viewMode !== 'story') {
      setViewMode('story');
      window.history.replaceState(null, '', sectionId === 'top' ? '#top' : `#${sectionId}`);
      setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    if (sectionId === 'top') {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveSection(sectionId);
    window.history.replaceState(null, '', `#${sectionId}`);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenResume = () => {
    setViewMode('cv');
    window.history.replaceState(null, '', '#cv');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleViewMode = () => {
    if (viewMode === 'cv') {
      setViewMode('story');
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleOpenResume();
    }
  };

  const handleJoinNgoClick = () => {
    if (viewMode !== 'story') {
      setViewMode('story');
      window.history.replaceState(null, '', '#connect');
      setTimeout(() => {
        contactRef.current?.setTopicAndFocus('ngo');
      }, 150);
    } else {
      contactRef.current?.setTopicAndFocus('ngo');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink transition-colors duration-200 relative">
      {/* First-Load Live Typing & Build Intro Curtain */}
      <IntroReveal show={showIntro} onComplete={handleIntroComplete} />

      {/* Mouse-Following Accent Circular Glow & Ring */}
      <CursorGlow />

      <Navbar
        viewMode={viewMode}
        activeSection={activeSection}
        onToggleViewMode={handleToggleViewMode}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          {viewMode === 'story' ? (
            <motion.div
              key="story-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Hero onOpenResume={handleOpenResume} onScrollToSection={handleNavigateSection} />
              <AboutSection />
              <CaJourneySection onOpenResume={handleOpenResume} />
              <AppsSection onPreviewApp={(app) => setActivePreviewApp(app)} />
              <NgoSection onJoinTeamClick={handleJoinNgoClick} />
              <BeyondResumeSection />
              <ContactSection ref={contactRef} />
            </motion.div>
          ) : (
            <motion.div
              key="cv-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <ResumeView onBackToStory={() => handleNavigateSection('top')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenResume={handleOpenResume}
        onReplayIntro={handleReplayIntro}
      />

      <AnimatePresence>
        {activePreviewApp && (
          <AppPreviewModal
            app={activePreviewApp}
            allApps={APPS_DATA}
            onClose={() => setActivePreviewApp(null)}
            onSelectApp={(app) => setActivePreviewApp(app)}
          />
        )}
      </AnimatePresence>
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
