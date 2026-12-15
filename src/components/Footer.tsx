import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenResume: () => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenResume,
  onReplayIntro,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-line bg-canvas py-10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-display text-base font-bold text-ink">{PROFILE.name}</div>
            <div className="text-sm text-ink-muted">
              © {new Date().getFullYear()} {PROFILE.name} · CA Finalist · Ahmedabad, India
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-ink-muted">
            <button
              type="button"
              onClick={() => onNavigateSection('about')}
              className="hover:text-ink transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ca')}
              className="hover:text-ink transition-colors"
            >
              CA &amp; CV
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('apps')}
              className="hover:text-ink transition-colors"
            >
              Apps
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ngo')}
              className="hover:text-ink transition-colors"
            >
              SK NGO
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-accent transition-colors font-semibold text-ink"
            >
              Printable CV
            </button>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                title="Replay intro typing animation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro</span>
              </button>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-btn border border-line hover:border-line-strong text-ink-muted hover:text-ink transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
