import React, { useState } from 'react';
import { Percent, Building2 } from 'lucide-react';
import { MACRO_TOPICS } from '../data/portfolioData';

export const MacroSection: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'india' | 'global'>('india');

  const filteredTopics = selectedRegion === 'all'
    ? MACRO_TOPICS
    : MACRO_TOPICS.filter((t) => t.region === selectedRegion);

  return (
    <section id="macro" className="slide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/30 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>Economic Intelligence &amp; Forex Risk</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Decoding the <span className="text-amber-600 dark:text-amber-400">Indian Economy</span> &amp; Global Liquidity
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Living in India demands an intricate understanding of our own monetary engine—from the Reserve Bank of India’s MPC rate policy to historic forex reserves—while navigating global tides from the US Federal Reserve.
          </p>
        </div>

        {/* Region Filter Switcher */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedRegion('india')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selectedRegion === 'india'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10'
            }`}
          >
            <span>🇮🇳 Indian Economy &amp; RBI Focus</span>
          </button>

          <button
            onClick={() => setSelectedRegion('global')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selectedRegion === 'global'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10'
            }`}
          >
            <span>🌐 Global Macro &amp; US Fed</span>
          </button>

          <button
            onClick={() => setSelectedRegion('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedRegion === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10'
            }`}
          >
            All Perspectives
          </button>
        </div>

        {/* Macro Topics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="editorial-card p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-700/30">
                    {topic.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {topic.institution}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {topic.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  {topic.summary}
                </p>

                {/* Quantitative Metric Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-slate-50 dark:bg-black/30 border border-slate-200/70 dark:border-white/5">
                  {topic.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="flex flex-col">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        {m.label}
                      </span>
                      <span className="font-display font-black text-slate-900 dark:text-white text-base sm:text-lg">
                        {m.value}
                      </span>
                      <span className="text-[10px] text-slate-400 leading-tight mt-0.5">
                        {m.context}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Analytical Insights */}
                <div className="space-y-2 mb-4">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Core Focus &amp; Analysis:
                  </div>
                  {topic.keyInsights.map((insight, iIdx) => (
                    <div key={iIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>Domain: Macroeconomic Research</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">CA Risk Lens</span>
              </div>
            </div>
          ))}
        </div>

        {/* The Indian-to-Global Bridge Banner */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-display font-bold text-base mb-1">
              <Percent className="w-4 h-4" />
              <span>Capital Preservation &amp; Asymmetric Edge</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              "Whether analyzing the RBI's repo rate transmission to bank loans or trading foreign exchange pairs around US NFP releases, my philosophy is unwavering: protect principal first, size positions conservatively, and demand asymmetric reward."
            </p>
          </div>
          <div className="font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap bg-white/60 dark:bg-black/40 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10">
            Krish Patel • Risk Protocol
          </div>
        </div>

      </div>
    </section>
  );
};
