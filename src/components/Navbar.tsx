import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Coffee, Heart, BookOpen, Layers, TrendingUp, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  onSelectSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onSelectSection }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'story', name: 'Story & Finance', icon: BookOpen },
    { id: 'ngo', name: 'Sanskriti NGO', icon: Heart },
    { id: 'apps', name: 'Sovereign Apps', icon: Layers },
    { id: 'macro', name: 'Macro & Economy', icon: TrendingUp },
    { id: 'contact', name: 'Connect', icon: Send },
  ];

  const handleNavClick = (sectionId: string) => {
    onSelectSection(sectionId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? 'glass-nav shadow-sm py-2.5 bg-white/95 dark:bg-[#090d0b]/95 border-b border-slate-200 dark:border-white/10'
          : 'bg-white/85 dark:bg-[#090d0b]/85 backdrop-blur-md py-3.5 border-b border-slate-200/60 dark:border-white/5'
      }`}
    >
      {/* Full width container spanning edge-to-edge without dead margin */}
      <div className="w-full px-4 sm:px-6 md:px-8 xl:px-10 flex items-center justify-between">
        
        {/* Brand with Krish's Photo Avatar */}
        <button
          onClick={() => handleNavClick('story')}
          className="flex items-center gap-3 group text-left flex-shrink-0"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-600 shadow-md group-hover:scale-105 group-hover:border-emerald-500 transition-all flex-shrink-0 bg-slate-200 dark:bg-slate-800">
            <img
              src="./assets/krish-avatar.jpg"
              alt="Krish Patel Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-slate-900 dark:text-white text-base tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              Krish Patel
            </span>
            <span className="text-[11px] font-sans text-slate-600 dark:text-slate-400 font-medium">
              CA Finalist &amp; Sovereign Craftsman
            </span>
          </div>
        </button>

        {/* Desktop Section Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 dark:bg-white/5 p-1 rounded-full border border-slate-300/80 dark:border-white/10 backdrop-blur-md shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-white hover:bg-white dark:hover:bg-white/10'
                }`}
                style={isActive ? { backgroundColor: '#12855a', color: '#ffffff' } : {}}
              >
                <span>{link.name}</span>
              </button>
            );
          })}

          {/* Toggle All Sections */}
          <button
            onClick={() => handleNavClick('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeSection === 'all'
                ? 'bg-slate-800 text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All
          </button>
        </nav>

        {/* Right Actions: Theme Toggle + Support */}
        <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
          
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shadow-xs"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-slate-800" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
          </button>

          {/* Buy Me a Coffee Direct Link */}
          <a
            href="https://buymeacoffee.com/Krrish1411"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#FFDD00] hover:bg-[#ffe633] text-black px-4 py-2 rounded-full font-bold text-xs tracking-wide shadow-sm hover:shadow transition-all"
          >
            <Coffee className="w-3.5 h-3.5 fill-black" />
            <span>Fuel Releases &amp; NGO</span>
          </a>

          {/* Sanskriti NGO Button */}
          <button
            onClick={() => handleNavClick('ngo')}
            className="flex items-center gap-1.5 bg-rose-100 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-500/30 px-3.5 py-2 rounded-full text-xs font-bold hover:bg-rose-200 dark:hover:bg-rose-500/25 transition-all"
          >
            <Heart className="w-3.5 h-3.5 fill-rose-600/40 text-rose-600 dark:text-rose-400" />
            <span>Sanskriti NGO</span>
          </button>
        </div>

        {/* Mobile Actions: Theme Toggle + Menu */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-200"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4 text-slate-800" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-white dark:bg-[#090d0b] border-b border-slate-300 dark:border-white/10 px-4 pt-3 pb-6 flex flex-col gap-2 shadow-lg">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 py-1">
            Browse Sections
          </div>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-left transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
                style={isActive ? { backgroundColor: '#12855a', color: '#ffffff' } : {}}
              >
                <span>{link.name}</span>
                {isActive && <span className="text-xs">Active</span>}
              </button>
            );
          })}
          
          <button
            onClick={() => handleNavClick('all')}
            className={`px-3 py-2.5 rounded-xl text-sm font-bold text-left transition-colors ${
              activeSection === 'all'
                ? 'bg-slate-800 text-white dark:bg-white dark:text-black'
                : 'text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            View All Sections (Continuous Scroll)
          </button>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
            <a
              href="https://buymeacoffee.com/Krrish1411"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#FFDD00] text-black py-2.5 rounded-xl font-bold text-xs"
            >
              <Coffee className="w-4 h-4" />
              <span>Fuel Releases &amp; Sanskriti NGO</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
