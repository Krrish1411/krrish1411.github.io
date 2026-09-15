import React from 'react';
import { Coffee, Sparkles, ExternalLink } from 'lucide-react';

export const BuyMeCoffee: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="editorial-card p-8 sm:p-12 text-center bg-gradient-to-br from-amber-50/70 via-white to-amber-50/20 dark:from-[#17140f] dark:via-[#121715] dark:to-[#090d0b] border-amber-200/80 dark:border-amber-500/25 shadow-md">
          
          {/* Coffee Cup Icon */}
          <div className="w-14 h-14 rounded-2xl bg-[#FFDD00]/20 border border-[#FFDD00]/40 flex items-center justify-center text-amber-600 dark:text-[#FFDD00] mx-auto mb-6 shadow-sm">
            <Coffee className="w-7 h-7 fill-current" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700/30 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dual Impact • Sovereign Tech &amp; Grassroots NGO</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Fuel the Next Sovereign Release &amp; Sanskriti NGO
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8 font-medium">
            Every contribution directly fuels independent, zero-cloud software updates for <strong>LifeLog</strong>, <strong>KhataGHAR</strong>, and <strong>AegisVault</strong>, while also empowering <strong>Sanskriti NGO</strong>&apos;s on-ground missions across environmental conservation, child education, and stray animal welfare.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://buymeacoffee.com/Krrish1411"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-[#FFDD00] hover:bg-[#ffe633] text-black font-extrabold px-8 py-4 rounded-xl text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-center"
            >
              <Coffee className="w-4 h-4 fill-black" />
              <span>Fuel New Releases &amp; Sanskriti NGO (@Krrish1411)</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-400 mt-6 font-semibold">
            100% Direct Support • CA Verified Transparency • Zero Corporate Rent
          </div>

        </div>
      </div>
    </section>
  );
};
