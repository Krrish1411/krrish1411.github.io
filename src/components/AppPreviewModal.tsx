import React, { useState } from 'react';
import { X, ExternalLink, Check, Copy, ChevronLeft, ChevronRight, Globe, Maximize2 } from 'lucide-react';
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
  onSelectApp
}) => {
  if (!app) return null;

  const [copied, setCopied] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const currentIndex = allApps.findIndex((a) => a.id === app.id);
  const prevApp = allApps[(currentIndex - 1 + allApps.length) % allApps.length];
  const nextApp = allApps[(currentIndex + 1) % allApps.length];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(app.liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-5xl h-[90vh] bg-white dark:bg-[#0c100e] border border-slate-200 dark:border-white/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121715]">
          
          {/* App Info & Switcher */}
          <div className="flex items-center gap-3">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center p-1.5 shadow-xs border border-slate-200 dark:border-white/10 overflow-hidden"
              style={{ backgroundColor: app.id === 'khataghar' ? '#101B2D' : app.id === 'aegisvault' ? '#0f172a' : '#122320' }}
            >
              {app.iconUrl ? (
                <img
                  src={app.iconUrl}
                  alt={`${app.name} icon`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="font-display font-black text-sm text-white">
                  {app.name.substring(0, 2).toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                  {app.name}
                </h3>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300">
                  {app.badge}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">{app.tagline}</p>
            </div>
          </div>

          {/* Quick Actions & Navigation */}
          <div className="flex items-center gap-2">
            {/* Prev/Next App switchers */}
            <div className="flex items-center bg-white dark:bg-white/5 rounded-lg p-0.5 border border-slate-200 dark:border-white/10">
              <button
                onClick={() => {
                  setIframeLoaded(false);
                  onSelectApp(prevApp);
                }}
                className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                title={`Switch to ${prevApp.name}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setIframeLoaded(false);
                  onSelectApp(nextApp);
                }}
                className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                title={`Switch to ${nextApp.name}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              className="p-2 rounded-lg bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors hidden sm:flex items-center gap-1.5 text-xs font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            {/* Launch Direct Link */}
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: '#12855a', color: '#ffffff' }}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs"
            >
              <span className="text-white">Launch</span>
              <ExternalLink className="w-3.5 h-3.5 text-white" />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
          
          {/* Live Browser Frame */}
          <div className="flex-1 bg-slate-100 dark:bg-black/60 p-2 sm:p-4 flex flex-col relative overflow-hidden">
            
            {/* Fake Browser Toolbar */}
            <div className="w-full bg-white dark:bg-[#121715] border border-slate-200 dark:border-white/10 rounded-t-xl px-3 py-2 flex items-center gap-2 shadow-xs">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 max-w-md mx-auto bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-md px-3 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center justify-between">
                <span className="truncate flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  {app.liveUrl}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">HTTPS 🔒</span>
              </div>
            </div>

            {/* Live Iframe */}
            <div className="flex-1 w-full bg-white rounded-b-xl border-x border-b border-slate-200 dark:border-white/10 relative overflow-hidden">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-[#090d0b] text-slate-500 text-xs gap-3">
                  <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                  <span>Loading live {app.name} preview...</span>
                </div>
              )}
              <iframe
                src={app.previewUrl}
                title={`${app.name} Live View`}
                className="w-full h-full border-none"
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>

          {/* Right Info Sidebar */}
          <div className="w-full lg:w-80 bg-white dark:bg-[#0c100e] border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-white/10 p-5 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 uppercase tracking-wider font-bold mb-2">
                Sovereign Architecture
              </div>
              <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">{app.name}</h4>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-4">
                {app.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs font-bold text-slate-900 dark:text-white">Core Capabilities:</div>
                {app.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">Tech Primitives:</div>
                <div className="flex flex-wrap gap-1.5">
                  {app.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-2.5">
              <a
                href={app.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                style={{ backgroundColor: '#12855a', color: '#ffffff' }}
              >
                <span>Launch in Full Window</span>
                <Maximize2 className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://t.me/Krrish_1411"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Share Feedback</span>
                </a>

                <a
                  href="https://buymeacoffee.com/Krrish1411"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-[#FFDD00] hover:bg-[#ffe633] text-black font-extrabold text-[11px] flex items-center justify-center gap-1 transition-all shadow-xs"
                >
                  <span>Fuel Release ☕</span>
                </a>
              </div>

              <div className="text-[11px] text-center text-slate-500 dark:text-slate-400 font-medium">
                100% Sovereign Software • Zero Tracking
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
