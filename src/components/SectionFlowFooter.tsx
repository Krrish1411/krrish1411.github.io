import React from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';

interface SectionFlowFooterProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onViewAll: () => void;
}

interface SectionMeta {
  id: string;
  title: string;
  badge: string;
}

const SECTIONS: SectionMeta[] = [
  { id: 'story', title: 'Story & Financial Disciplines', badge: 'Ch. 1' },
  { id: 'ngo', title: 'Sanskriti NGO', badge: 'Ch. 2' },
  { id: 'apps', title: 'Sovereign Apps Suite', badge: 'Ch. 3' },
  { id: 'macro', title: 'Indian Economy & Macro Markets', badge: 'Ch. 4' },
  { id: 'contact', title: 'Connect & Fuel Releases', badge: 'Ch. 5' },
];

export const SectionFlowFooter: React.FC<SectionFlowFooterProps> = ({
  currentSection,
  onNavigate,
  onViewAll,
}) => {
  const currentIndex = SECTIONS.findIndex((s) => s.id === currentSection);
  if (currentIndex === -1) return null;

  const prev = currentIndex > 0 ? SECTIONS[currentIndex - 1] : null;
  const next = currentIndex < SECTIONS.length - 1 ? SECTIONS[currentIndex + 1] : null;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 my-12 pt-8 border-t border-slate-200 dark:border-white/10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Previous Button */}
        {prev ? (
          <button
            onClick={() => onNavigate(prev.id)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-white/10 text-xs font-bold transition-all hover:-translate-x-1 shadow-xs"
          >
            <ChevronLeft className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <div className="text-left">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Previous Chapter</div>
              <div>{prev.title}</div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {/* Chapter counter & Switch to Continuous Scroll */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
            Chapter {currentIndex + 1} of {SECTIONS.length}
          </div>
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline transition-all"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Switch to Continuous Scroll Mode</span>
          </button>
        </div>

        {/* Next Button */}
        {next ? (
          <button
            onClick={() => onNavigate(next.id)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all hover:translate-x-1 shadow-md"
            style={{ backgroundColor: '#12855a', color: '#ffffff' }}
          >
            <div className="text-right">
              <div className="text-[10px] text-emerald-100 font-mono">Next Chapter</div>
              <div>{next.title}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        ) : (
          <button
            onClick={() => onNavigate('story')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-white/10 text-xs font-bold transition-all shadow-xs"
          >
            <span>Back to Beginning</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

      </div>
    </div>
  );
};
