import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Eye,
  ArrowUpRight,
  Code2,
  NotebookPen,
  Wallet,
  KeyRound,
  FileSpreadsheet,
} from 'lucide-react';
import { AppProject } from '../types';
import { APPS_DATA, PROFILE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';

interface AppsSectionProps {
  onPreviewApp: (app: AppProject) => void;
}

type AppCategory = 'all' | 'office' | 'productivity' | 'finance' | 'security';

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const AppsSection: React.FC<AppsSectionProps> = ({ onPreviewApp }) => {
  const [activeFilter, setActiveFilter] = useState<AppCategory>('all');

  const filteredApps =
    activeFilter === 'all'
      ? APPS_DATA
      : APPS_DATA.filter((app) => app.category === activeFilter);

  const filterOptions: { id: AppCategory; label: string }[] = [
    { id: 'all', label: 'All 4 Apps' },
    { id: 'office', label: 'Office & PDF' },
    { id: 'productivity', label: 'Study & Notes' },
    { id: 'finance', label: 'Money Ledger' },
    { id: 'security', label: 'Privacy Vault' },
  ];

  const getAppIconFallback = (id: string) => {
    if (id === 'paperdesk') return <FileSpreadsheet className="w-5 h-5 text-white" />;
    if (id === 'lifelog') return <NotebookPen className="w-5 h-5 text-white" />;
    if (id === 'khataghar') return <Wallet className="w-5 h-5 text-white" />;
    return <KeyRound className="w-5 h-5 text-white" />;
  };

  return (
    <section id="apps" className="notebook-dots scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
                <Code2 className="w-4 h-4 text-accent" />
                <span>03. Coding Side Projects · Built for Real Life</span>
              </div>
              <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
                Apps I Coded Because I{' '}
                <span className="highlight-sage italic font-serif">Actually Needed Them</span>
              </h2>
              <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
                Zero VC hype, <strong className="text-ink font-semibold">zero logins</strong>, zero
                uploads. Every tool here started as an experiment to remove real daily friction —
                try all 4 live right inside this page.
              </p>
            </div>

            {/* Clean Wrapping Filter Bar — Zero Awkward Scrollbars */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-btn bg-surface border-[1.5px] border-line self-start lg:self-auto"
              role="tablist"
              aria-label="Filter projects"
            >
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`relative px-3.5 py-2 text-[13px] sm:text-sm font-semibold rounded-[calc(var(--radius-btn)-2px)] transition-colors whitespace-nowrap shrink-0 ${
                      isActive ? 'text-accent-fg' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="appsFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 bg-accent rounded-[calc(var(--radius-btn)-2px)]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Crisp Balanced 2x2 Mouse-Spotlight App Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {filteredApps.map((app) => (
              <motion.div
                key={app.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                className="flex"
              >
                <TiltCard liftY={-5} className="w-full flex">
                  <article className="theme-surface theme-surface-interactive w-full p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div
                          className="w-12 h-12 rounded-[calc(var(--radius-card)-4px)] flex items-center justify-center p-2 border border-line overflow-hidden shrink-0 shadow-sm"
                          style={{
                            backgroundColor:
                              app.id === 'paperdesk'
                                ? '#fdfcf9'
                                : app.id === 'khataghar'
                                ? '#101B2D'
                                : app.id === 'aegisvault'
                                ? '#0f172a'
                                : '#122320',
                          }}
                        >
                          {app.iconUrl ? (
                            <img
                              src={app.iconUrl}
                              alt={`${app.name} icon`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            getAppIconFallback(app.id)
                          )}
                        </div>

                        <div className="text-[13px] font-mono font-medium text-ink-subtle">
                          {app.categoryLabel} · Offline
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-ink mb-1">{app.name}</h3>
                      <div className="text-sm font-semibold text-accent mb-4">{app.tagline}</div>

                      <div
                        className={`${STICKY_CLASS_MAP[app.stickyTone]} px-4 py-3 mb-4 text-sm leading-relaxed font-medium`}
                      >
                        {app.problemSolved}
                      </div>

                      <p className="text-[15px] text-ink-muted leading-relaxed mb-4">
                        {app.description}
                      </p>

                      <ul className="space-y-2">
                        {app.highlights.slice(0, 3).map((point, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-ink-muted flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-accent font-mono shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-line space-y-4">
                      <div className="text-[13px] font-mono text-ink-subtle">
                        {app.techStack.join(' · ')}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => onPreviewApp(app)}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-btn border-[1.5px] border-line hover:border-line-strong text-ink text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <Eye className="w-4 h-4 text-accent" />
                          <span>Live Demo</span>
                        </button>

                        <a
                          href={app.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <span>Open App</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <MotionReveal>
          <div className="pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-[15px] text-ink-muted">
              Curious how they're wired up? Everything is open-source and readable on GitHub.
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent hover:underline whitespace-nowrap shrink-0"
            >
              <span>Check out @krrish1411 on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
