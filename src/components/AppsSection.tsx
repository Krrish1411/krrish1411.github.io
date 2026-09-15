import React, { useState } from 'react';
import { ExternalLink, Eye, Check, Layers, ShieldCheck } from 'lucide-react';
import { AppProject } from '../types';
import { APPS_DATA } from '../data/portfolioData';

interface AppsSectionProps {
  onPreviewApp: (app: AppProject) => void;
}

export const AppsSection: React.FC<AppsSectionProps> = ({ onPreviewApp }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'productivity' | 'finance' | 'security'>('all');

  const filteredApps = activeFilter === 'all'
    ? APPS_DATA
    : APPS_DATA.filter((app) => app.category === activeFilter);

  const filterOptions = [
    { id: 'all', label: 'All 3 Sovereign Apps' },
    { id: 'productivity', label: 'Productivity (LifeLog)' },
    { id: 'finance', label: 'Wealth Ledger (KhataGHAR)' },
    { id: 'security', label: 'Security Vault (AegisVault)' },
  ];

  return (
    <section id="apps" className="slide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/50 text-emerald-900 dark:text-emerald-300 text-xs font-bold mb-4 shadow-xs">
            <Layers className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>Open-Source Sovereign Suite</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Software You Actually Own.{' '}
            <span className="text-emerald-700 dark:text-emerald-400">Zero Cloud.</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
            I built each of these tools out of real personal necessity. They run completely on your device, without subscriptions, server logins, or intrusive tracking.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-14">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id as any)}
              style={activeFilter === opt.id ? { backgroundColor: '#12855a', color: '#ffffff' } : {}}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === opt.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Apps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="editorial-card p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Header: Badge & Category */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center p-2 shadow-sm border border-slate-200 dark:border-white/10 group-hover:scale-105 transition-transform overflow-hidden"
                    style={{ backgroundColor: app.id === 'khataghar' ? '#101B2D' : app.id === 'aegisvault' ? '#0f172a' : '#122320' }}
                  >
                    {app.iconUrl ? (
                      <img
                        src={app.iconUrl}
                        alt={`${app.name} icon`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-display font-black text-xl text-white">
                        {app.name.substring(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                    {app.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mb-1 group-hover:text-pine-600 dark:group-hover:text-emerald-400 transition-colors">
                  {app.name}
                </h3>
                <div className="text-xs font-semibold mb-3 text-slate-500 dark:text-slate-400">
                  {app.tagline}
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  {app.description}
                </p>

                {/* Core Capabilities */}
                <div className="space-y-2 mb-6">
                  {app.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech primitives & Action buttons */}
              <div className="pt-5 border-t border-slate-100 dark:border-white/10 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {app.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onPreviewApp(app)}
                    className="flex items-center justify-center gap-1.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all hover:-translate-y-0.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Live Preview</span>
                  </button>

                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: app.themeColor }}
                  >
                    <span>Launch</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="p-6 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: '#12855a', color: '#ffffff' }}
            >
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                100% Free &amp; Open Source Guarantee
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Zero tracking cookies, zero ads, and zero server logins. Forever free.
              </div>
            </div>
          </div>
          <a
            href="https://github.com/krrish1411"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:underline flex items-center gap-1"
          >
            <span>Browse source code on GitHub (@krrish1411)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

      </div>
    </section>
  );
};
