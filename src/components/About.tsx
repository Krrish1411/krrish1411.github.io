import React from 'react';
import { BookOpen, Cpu, TrendingUp, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const ethosCards = [
    {
      icon: <BookOpen className="w-6 h-6 text-emerald-400" />,
      title: 'Chartered Accountancy & Financial Prudence',
      badge: 'G1 Cleared • G2 Prep',
      description:
        'Currently preparing for CA Final Group 2 after successfully clearing Group 1. My background gives me an uncompromised appreciation for double-entry discipline, risk mitigation, auditability, and financial transparency.',
      tags: ['Financial Analysis', 'Statutory Audit', 'Direct/Indirect Tax', 'Capital Allocation']
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      title: 'Sovereign & Local-First Engineering',
      badge: 'Zero-Cloud Architect',
      description:
        'I believe that modern cloud software has become overly invasive, rent-seeking, and bloated. I craft sovereign, offline-first applications that store data strictly on your device using native SQLite, IndexedDB, and local encryption.',
      tags: ['Offline-First', 'SQLite Embedded', 'Peer-to-Peer', 'Sub-5ms Performance']
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-amber-400" />,
      title: 'Global Macro & Market Dynamics',
      badge: 'Risk & Liquidity',
      description:
        'Fascinated by the intersection of world financial markets, Federal Reserve interest rate policy, liquidity cycles, and high-impact macroeconomic indicators (CPI, NFP, GDP, PMI). I approach markets with asymmetric risk-to-reward frameworks.',
      tags: ['US Fed FOMC', 'CPI Inflation', 'Employment & NFP', 'Asymmetric Edge']
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile &amp; Ethos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Where Accounting Precision Meets{' '}
            <span className="text-gradient-cyan">Code Sovereignty</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            I don't just write software or study balance sheets in isolation. I combine the analytical discipline of a CA finalist with independent engineering to craft resilient, privacy-first software and decode global financial mechanics.
          </p>
        </div>

        {/* Ethos Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ethosCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-7 border border-white/10 hover:border-white/20 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-obsidian-800 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {card.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-obsidian-900 text-slate-400 border border-white/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
