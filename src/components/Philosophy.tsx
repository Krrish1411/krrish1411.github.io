import React, { useState } from 'react';
import { BookOpen, Shield, Globe, Heart, Quote, ArrowRight, TrendingUp, Receipt, PieChart, Coins, Briefcase } from 'lucide-react';
import { PHILOSOPHY_PILLARS, FINANCIAL_EXPERTISE } from '../data/portfolioData';

interface PhilosophyProps {
  onPledgeClick: () => void;
}

export const Philosophy: React.FC<PhilosophyProps> = ({ onPledgeClick }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabIcons = [
    <BookOpen className="w-4 h-4" />,
    <Shield className="w-4 h-4" />,
    <Coins className="w-4 h-4" />,
    <Heart className="w-4 h-4" />,
  ];

  const getDomainIcon = (category: string) => {
    switch (category) {
      case 'Taxation': return <Receipt className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />;
      case 'GST & Indirect Tax': return <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />;
      case 'Accounting': return <Briefcase className="w-5 h-5 text-blue-700 dark:text-blue-400" />;
      case 'Wealth Management': return <Coins className="w-5 h-5 text-amber-700 dark:text-amber-400" />;
      case 'Mutual Funds': return <PieChart className="w-5 h-5 text-indigo-700 dark:text-indigo-400" />;
      case 'Stock Markets': return <TrendingUp className="w-5 h-5 text-green-700 dark:text-green-400" />;
      default: return <Globe className="w-5 h-5 text-cyan-700 dark:text-cyan-400" />;
    }
  };

  return (
    <section id="philosophy" className="slide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700/40 text-emerald-900 dark:text-emerald-200 text-xs font-bold mb-4 shadow-xs">
            <Quote className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>Philosophy &amp; Financial Ethos</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            The Principles That Shape{' '}
            <span className="text-emerald-700 dark:text-emerald-400">Everything I Do</span>
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
            I believe that intellect without discipline is chaotic, and financial knowledge without a higher purpose is hollow. Here is how my background in Chartered Accountancy, taxation, markets, and Sanskriti NGO unite into a single life philosophy.
          </p>
        </div>

        {/* Interactive Slide Tabs with Guaranteed Solid Background and High Contrast */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              style={activeTab === idx ? { backgroundColor: '#12855a', color: '#ffffff' } : {}}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-xs ${
                activeTab === idx
                  ? 'bg-emerald-600 text-white shadow-md scale-105'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600'
              }`}
            >
              <span className={activeTab === idx ? 'text-white' : 'text-emerald-700 dark:text-emerald-400'}>
                {tabIcons[idx]}
              </span>
              <span className={activeTab === idx ? 'text-white font-extrabold' : 'text-slate-900 dark:text-slate-100 font-bold'}>
                {pillar.title.split(' ')[0]} {pillar.title.split(' ')[1]}
              </span>
            </button>
          ))}
        </div>

        {/* Featured Chapter Slide Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Main Selected Slide with Pop-Up Hover */}
          <div className="lg:col-span-8 editorial-card p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            
            {/* Background chapter watermark */}
            <div className="absolute top-4 right-6 font-display font-black text-8xl text-slate-200/50 dark:text-white/[0.04] select-none pointer-events-none">
              0{activeTab + 1}
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700/50 text-xs font-bold mb-4 shadow-xs">
                <span>Chapter 0{activeTab + 1} • {PHILOSOPHY_PILLARS[activeTab].subtitle}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
                {PHILOSOPHY_PILLARS[activeTab].title}
              </h3>

              <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-medium">
                {PHILOSOPHY_PILLARS[activeTab].description}
              </p>
            </div>

            {/* Slide Action / Navigation */}
            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-400 font-mono">
                Chapter {activeTab + 1} of {PHILOSOPHY_PILLARS.length}
              </div>

              <div className="flex items-center gap-2">
                {activeTab === 3 ? (
                  <button
                    onClick={onPledgeClick}
                    className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md hover:-translate-y-0.5"
                  >
                    <span>Support Sanskriti NGO</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTab((prev) => (prev + 1) % PHILOSOPHY_PILLARS.length)}
                    className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 hover:underline"
                  >
                    <span>Next Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Author Personal Quote & Portrait Card with Pop-Up Hover */}
          <div className="lg:col-span-4 editorial-card p-8 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50 dark:from-[#121715] dark:to-[#090d0b] group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            <div>
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-600 shadow-md mb-6 group-hover:scale-105 transition-transform">
                <img
                  src="./assets/krish-avatar.jpg"
                  alt="Krish Patel"
                  className="w-full h-full object-cover"
                />
              </div>

              <Quote className="w-8 h-8 text-emerald-600/40 mb-3" />

              <blockquote className="text-slate-800 dark:text-slate-200 text-sm sm:text-base italic leading-relaxed mb-6 font-serif font-medium">
                "Life is not merely about accumulating assets or clearing exams. It is about understanding the world with clarity, living in harmony with nature, and using whatever intellect God granted us to serve His creation."
              </blockquote>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10">
              <div className="font-display font-extrabold text-slate-900 dark:text-white text-sm">
                Krish Patel
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                CA Finalist • Sovereign Builder • India 🇮🇳
              </div>
            </div>
          </div>

        </div>

        {/* Core Financial & Market Expertise Showcase with Pop-Up Hover Cards */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700/40 text-emerald-900 dark:text-emerald-300 text-xs font-bold mb-3 shadow-xs">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Financial Domain Mastery</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Taxation, Markets &amp; Wealth Architecture
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-2">
              Combining the analytical rigor of Chartered Accountancy with practical mastery of Indian &amp; global financial markets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FINANCIAL_EXPERTISE.map((item, idx) => (
              <div
                key={idx}
                className="editorial-card p-6 flex flex-col justify-between group hover:-translate-y-2 hover:shadow-xl hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getDomainIcon(item.category)}
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-white/10">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
