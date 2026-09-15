import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

interface FooterProps {
  onSelectSection?: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (sectionId: string) => {
    if (onSelectSection) {
      onSelectSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#090d0b] py-12">
      <div className="w-full px-4 sm:px-6 md:px-8 xl:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-white/10">
          
          {/* Brand with Krish's Photo */}
          <button
            onClick={() => handleNav('story')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-600 shadow-sm flex-shrink-0 bg-slate-200 dark:bg-slate-800 group-hover:scale-105 transition-transform">
              <img
                src="./assets/krish-avatar.jpg"
                alt="Krish Patel"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-sm font-display font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                Krish Patel
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                CA Finalist • Sovereign Software • Sanskriti NGO
              </div>
            </div>
          </button>

          {/* Nav links */}
          <div className="flex items-center flex-wrap gap-5 text-xs font-bold text-slate-700 dark:text-slate-300">
            <button onClick={() => handleNav('story')} className="hover:text-emerald-700 dark:hover:text-white transition-colors">Story &amp; Finance</button>
            <button onClick={() => handleNav('ngo')} className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">Sanskriti NGO</button>
            <button onClick={() => handleNav('apps')} className="hover:text-emerald-700 dark:hover:text-white transition-colors">Sovereign Apps</button>
            <button onClick={() => handleNav('macro')} className="hover:text-emerald-700 dark:hover:text-white transition-colors">Macro &amp; Economy</button>
            <button onClick={() => handleNav('contact')} className="hover:text-emerald-700 dark:hover:text-white transition-colors">Connect</button>
            <button onClick={() => handleNav('all')} className="hover:text-slate-900 dark:hover:text-white transition-colors underline font-semibold">View All</button>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-white/10 transition-all hover:-translate-y-0.5 shadow-xs"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400 font-medium">
          <div>
            © {new Date().getFullYear()} Krish Patel. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <span>Dedicated to nature, humanity, and conscious creation.</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
          </div>
        </div>

      </div>
    </footer>
  );
};
