import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ExternalLink,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  Globe,
  Maximize2,
} from 'lucide-react';
import { AppProject } from '../types';

interface AppPreviewModalProps {
  app: AppProject | null;
  allApps: AppProject[];
  onClose: () => void;
  onSelectApp: (app: AppProject) => void;
}

export const AppPreviewModal: React.FC<AppPreviewModalProps> = ({
  app,
  allApps,
  onClose,
  onSelectApp,
}) => {
  const [copied, setCopied] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [app?.id]);

  useEffect(() => {
    if (!app) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const currentIndex = allApps.findIndex((a) => a.id === app.id);
  const prevApp = allApps[(currentIndex - 1 + allApps.length) % allApps.length];
  const nextApp = allApps[(currentIndex + 1) % allApps.length];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(app.liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${app.name} live preview`}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl h-[88vh] bg-surface border border-line rounded-theme shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-line bg-surface-subtle/50">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-[calc(var(--radius-card)-6px)] flex items-center justify-center p-1.5 border border-line overflow-hidden shrink-0"
              style={{
                backgroundColor:
                  app.id === 'khataghar'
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
                <span className="font-display font-bold text-xs text-white">
                  {app.name.substring(0, 2).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-ink truncate">
                <span>{app.name}</span>
                <span className="text-xs font-sans font-normal text-ink-subtle hidden sm:inline">
                  · {app.categoryLabel}
                </span>
              </div>
              <p className="text-xs text-ink-muted truncate hidden sm:block">{app.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center border border-line rounded-btn bg-surface p-0.5">
              <button
                type="button"
                onClick={() => onSelectApp(prevApp)}
                className="p-1.5 rounded text-ink-muted hover:text-ink transition-colors"
                title={`Previous: ${prevApp.name}`}
                aria-label={`Switch to ${prevApp.name}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectApp(nextApp)}
                className="p-1.5 rounded text-ink-muted hover:text-ink transition-colors"
                title={`Next: ${nextApp.name}`}
                aria-label={`Switch to ${nextApp.name}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn border border-line hover:border-line-strong text-xs font-semibold text-ink transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>

            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Open</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-btn text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors"
              aria-label="Close preview modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Live Iframe Area */}
          <div className="flex-1 bg-surface-subtle p-2.5 sm:p-4 flex flex-col overflow-hidden">
            <div className="w-full bg-surface border border-line rounded-t-btn px-3 py-2 flex items-center gap-3">
              <div className="flex-1 bg-canvas border border-line rounded px-2.5 py-1 text-[11px] font-mono text-ink-muted flex items-center gap-1.5 truncate">
                <Globe className="w-3 h-3 text-accent shrink-0" />
                <span className="truncate">{app.liveUrl}</span>
              </div>
            </div>

            <div className="flex-1 w-full bg-white rounded-b-btn border-x border-b border-line relative overflow-hidden">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-canvas text-ink-muted text-xs gap-3">
                  <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                  <span>Loading live {app.name} preview...</span>
                </div>
              )}
              <iframe
                src={app.previewUrl}
                title={`${app.name} Live Preview`}
                className="w-full h-full border-none"
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>

          {/* Info Sidebar */}
          <div className="w-full lg:w-80 bg-surface border-t lg:border-t-0 lg:border-l border-line p-5 overflow-y-auto flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium text-accent mb-1">Project Notes</div>
                <h4 className="font-display text-lg font-bold text-ink">{app.name}</h4>
                <p className="text-xs text-ink-muted leading-relaxed mt-1.5">{app.description}</p>
              </div>

              <div className="space-y-2 pt-3 border-t border-line">
                <div className="text-xs font-semibold text-ink">What it does</div>
                {app.highlights.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-ink-muted">
                    <span className="text-accent font-mono shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-line">
                <div className="text-xs font-semibold text-ink mb-1">Built with</div>
                <div className="text-xs font-mono text-ink-subtle">
                  {app.techStack.join(' · ')}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-line space-y-2">
              <a
                href={app.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Open Full App</span>
                <Maximize2 className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://t.me/Krrish_1411"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-btn border border-line hover:border-line-strong text-ink font-semibold text-xs flex items-center justify-center transition-colors"
              >
                Share Feedback on Telegram
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
