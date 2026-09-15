import React from 'react';
import { ShieldCheck, Heart, BookOpen, Layers } from 'lucide-react';

interface HeroProps {
  onNavigate?: (section: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleNav = (sectionId: string, anchorId?: string) => {
    if (onNavigate) {
      onNavigate(sectionId);
    }
    if (anchorId) {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden border-b border-slate-200/80 dark:border-white/5">
      
      {/* Soft natural ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 dark:bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Human Narrative & Credentials */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Country & Academic Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/50 text-emerald-900 dark:text-emerald-200 text-xs font-bold mb-6 shadow-xs">
              <span className="text-sm">🇮🇳</span>
              <span>Based in India • CA Finalist (G1 Cleared, G2 Prep)</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6">
              Financial Prudence,{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                Sovereign Software
              </span>{' '}
              &amp; Purposeful Seva.
            </h1>

            {/* Editorial Bio for Non-Coders & Professional Visitors */}
            <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-sans font-medium">
              Hi, I'm <strong className="text-slate-900 dark:text-white font-extrabold">Krish Patel</strong>. I bridge the statutory discipline of Chartered Accountancy—with deep expertise in <strong className="text-slate-900 dark:text-white">Taxation, GST, Accounts, Wealth Planning, Mutual Funds &amp; Stock Markets</strong>—with local-first software craftsmanship. I create zero-cloud tools like <strong className="text-slate-900 dark:text-white">LifeLog</strong>, <strong className="text-slate-900 dark:text-white">KhataGHAR</strong>, and <strong className="text-slate-900 dark:text-white">AegisVault</strong> to solve everyday challenges with 100% data custody. Beyond finance and code, I analyze macroeconomic policy (RBI &amp; US Fed) and strive to lead <strong className="text-rose-700 dark:text-rose-400 font-bold">Sanskriti NGO</strong> to serve nature and all creation.
            </p>

            {/* Call to Action Buttons with Guaranteed Solid Contrast */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <button
                onClick={() => handleNav('apps', 'apps')}
                style={{ backgroundColor: '#12855a', color: '#ffffff' }}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-sm cursor-pointer"
              >
                <Layers className="w-4 h-4 text-white" />
                <span className="text-white">Explore Sovereign Apps</span>
              </button>

              <button
                onClick={() => handleNav('story', 'philosophy')}
                className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white border-2 border-slate-300 dark:border-slate-600 px-5 py-3.5 rounded-xl font-bold text-sm hover:-translate-y-1 transition-all shadow-xs cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Read My Philosophy</span>
              </button>

              <button
                onClick={() => handleNav('ngo', 'ngo')}
                className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/50 text-rose-800 dark:text-rose-200 border-2 border-rose-300 dark:border-rose-700 px-4 py-3.5 rounded-xl font-bold text-sm hover:-translate-y-1 transition-all cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-rose-600/40 text-rose-600 dark:text-rose-400" />
                <span>Sanskriti NGO</span>
              </button>
            </div>

            {/* Key Value Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-300 dark:border-white/10 w-full max-w-lg">
              <div>
                <div className="font-display text-2xl font-black text-slate-900 dark:text-white">3 Apps</div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold">Open Source &amp; Live</div>
              </div>
              <div>
                <div className="font-display text-2xl font-black text-emerald-700 dark:text-emerald-400">100% Offline</div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold">Zero Cloud Lock-in</div>
              </div>
              <div>
                <div className="font-display text-2xl font-black text-amber-700 dark:text-amber-400">CA Final</div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold">G1 Cleared • G2 Prep</div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Res Portrait Frame with Animated Pop-Up Hover Effect */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md group cursor-pointer">
              
              {/* Decorative ambient glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-500/30 via-emerald-500/20 to-amber-500/20 dark:from-emerald-500/20 dark:to-amber-500/20 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Portrait Container with Interactive 3D Pop-Up Lift */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#121715] shadow-xl group-hover:scale-[1.03] group-hover:-translate-y-2 group-hover:shadow-2xl transition-all duration-300">
                <img
                  src="./assets/krish-portrait.jpg"
                  alt="Krish Patel — CA Finalist and Sovereign Software Craftsman"
                  className="w-full h-auto object-cover max-h-[500px] group-hover:scale-105 transition-transform duration-500"
                />

                {/* Floating caption card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#090d0b]/95 backdrop-blur-md rounded-2xl p-4 border border-slate-300 dark:border-white/15 shadow-lg group-hover:border-emerald-500 dark:group-hover:border-emerald-500 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display font-extrabold text-slate-900 dark:text-white text-base">
                        Krish Patel
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                        CA Finalist • Problem Solver • India 🇮🇳
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
