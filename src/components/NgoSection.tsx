import React from 'react';
import { Heart, Sprout, Users, ShieldCheck, ArrowRight, Globe } from 'lucide-react';

interface NgoSectionProps {
  onPledgeClick: () => void;
}

export const NgoSection: React.FC<NgoSectionProps> = ({ onPledgeClick }) => {
  const pillars = [
    {
      icon: <Sprout className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      title: 'Nature & Environmental Stewardship',
      description: 'Preserving biodiversity, afforestation, clean habitats, and caring for the ecological tapestry of our sacred earth.'
    },
    {
      icon: <Users className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      title: 'Passionate Team of Enthusiasts',
      description: 'Assembling selfless visionaries, students, and changemakers united to serve causes far bigger than our personal egos.'
    },
    {
      icon: <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      title: 'Serving the Creation & Humanity',
      description: 'Empowering marginalized communities, supporting holistic wellness, and finding the deeper purpose of life through selfless seva.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      title: 'CA-Grade Audit & Transparency',
      description: 'Every single rupee accounted for with the rigorous statutory discipline of a CA. Zero leakages, 100% public accountability.'
    },
  ];

  return (
    <section id="ngo" className="slide-section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Box */}
        <div className="editorial-card p-8 sm:p-12 lg:p-16 relative overflow-hidden bg-gradient-to-br from-rose-50/50 via-white to-amber-50/30 dark:from-[#151214] dark:via-[#121715] dark:to-[#171412] border-rose-200/80 dark:border-rose-500/20">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 dark:bg-rose-500/20 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-semibold mb-5">
                <Heart className="w-3.5 h-3.5 fill-rose-500/30" />
                <span>My Dream &amp; Life Mission</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5 leading-tight">
                Sanskriti NGO —{' '}
                <span className="text-rose-600 dark:text-rose-400">
                  Nurturing Nature &amp; Creation
                </span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                My enduring dream is to establish and lead <strong className="text-slate-900 dark:text-white font-bold">Sanskriti NGO</strong>. I am rallying a team of passionate enthusiasts to discover and serve our true purpose on this earth: protecting nature, elevating living beings, and honoring all of worldly creation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-black/30 border border-slate-200/80 dark:border-white/5 flex items-start gap-3 shadow-xs"
                  >
                    <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex-shrink-0">
                      {pillar.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white mb-0.5 font-display">{pillar.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{pillar.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onPledgeClick}
                  className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Join Sanskriti Team / Pledge Support</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Open to volunteers, donors &amp; environmental enthusiasts
                </div>
              </div>
            </div>

            {/* Right Commitment Box */}
            <div className="lg:col-span-5">
              <div className="editorial-card p-6 sm:p-8 bg-white/80 dark:bg-black/40 backdrop-blur-md">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-white/10">
                  <span className="font-display font-bold text-xs text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                    Sanskriti Manifesto
                  </span>
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                </div>

                <blockquote className="text-sm sm:text-base text-slate-700 dark:text-slate-200 italic leading-relaxed mb-6 font-serif">
                  "True fulfillment lies in serving something far greater than oneself. Sanskriti represents our collective pledge to heal our environment, protect nature’s gifts, and leave this world more compassionate than we found it."
                </blockquote>

                <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 font-sans mb-6">
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-400">Initiative:</span>
                    <span className="font-bold text-slate-900 dark:text-white">Sanskriti NGO</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-400">Founder:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">Krish Patel</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-400">Auditing Standard:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">CA-Grade Statutory Transparency</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-slate-400">Current Phase:</span>
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">Core Team Assembly &amp; Pledges</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    Have an idea or want to be part of the initial core team?
                  </div>
                  <button
                    onClick={onPledgeClick}
                    className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    Connect directly to volunteer &rarr;
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
