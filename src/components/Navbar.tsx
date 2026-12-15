import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  viewMode: ViewMode;
  activeSection: string;
  onToggleViewMode: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'ca', label: 'CA & CV' },
  { id: 'apps', label: 'Apps' },
  { id: 'ngo', label: 'SK NGO' },
  { id: 'connect', label: 'Connect' },
];

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  activeSection,
  onToggleViewMode,
  onNavigateSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 theme-header">
      {/* Top 3px Warm Journal Reading Progress Ribbon (Story mode only) */}
      {viewMode === 'story' && (
        <div className="absolute top-0 inset-x-0 h-[3px] bg-line/40 pointer-events-none" aria-hidden="true">
          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-gradient-to-r from-[#185c42] via-[#2c7a5b] to-[#b45309]"
          />
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display text-lg font-bold tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0"
        >
          Krish Patel
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = viewMode === 'story' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-accent rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onToggleViewMode();
            }}
            className="px-4 py-2 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {viewMode === 'cv' ? 'Story View' : 'Resume / CV'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-btn border border-line text-ink hover:border-line-strong transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-line px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="block w-full text-left py-2.5 px-2 text-sm font-medium text-ink hover:text-accent transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
