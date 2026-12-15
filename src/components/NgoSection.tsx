import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  HeartHandshake,
  Users,
  PawPrint,
  ShieldCheck,
  Sprout,
  MessageSquarePlus,
} from 'lucide-react';
import { NGO_DATA } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';

interface NgoSectionProps {
  onJoinTeamClick: () => void;
}

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const NgoSection: React.FC<NgoSectionProps> = ({ onJoinTeamClick }) => {
  const getPrincipleIcon = (idx: number) => {
    if (idx === 0) return <Sprout className="w-5 h-5 text-accent shrink-0 mt-0.5" />;
    if (idx === 1) return <Users className="w-5 h-5 text-accent shrink-0 mt-0.5" />;
    return <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />;
  };

  const getRoleIcon = (idx: number) => {
    if (idx === 0) return <HeartHandshake className="w-4 h-4 shrink-0" />;
    if (idx === 1) return <PawPrint className="w-4 h-4 shrink-0" />;
    return <Users className="w-4 h-4 shrink-0" />;
  };

  return (
    <section id="ngo" className="scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
            <HeartHandshake className="w-4 h-4 text-accent" />
            <span>04. Community Project · {NGO_DATA.stage}</span>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Honest Early-Stage Story */}
          <MotionReveal delay={0.05} className="lg:col-span-7 space-y-6">
            <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-[1.15]">
              <span className="ink-rose">{NGO_DATA.name}</span> — No fixed box or fake numbers,
              just one fixed core:{' '}
              <span className="highlight-rose italic font-serif">Seva</span>.
            </h2>

            <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
              I&apos;d rather be <strong className="text-ink font-semibold">100% honest</strong>{' '}
              than put made-up impact counters on a website. No project has started yet — right now
              I&apos;m gathering enthusiastic, kind people who genuinely want to spread good.
              Whether it&apos;s helping people, caring for animals, protecting nature, or making our
              corner of the world a little kinder — Seva is the only rule.
            </p>

            <div className="pt-4 border-t border-line divide-y divide-line">
              {NGO_DATA.principles.map((item, idx) => (
                <div key={item.title} className="py-4 first:pt-2 flex items-start gap-3.5">
                  {getPrincipleIcon(idx)}
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink mb-1">{item.title}</h3>
                    <p className="text-[15px] sm:text-base text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onJoinTeamClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Join the Early Core Team</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <span className="text-[15px] font-medium text-ink-muted">
                Zero ego, zero bureaucracy — just good humans helping out.
              </span>
            </div>
          </MotionReveal>

          {/* Right: Mouse-Reactive Founding Role Cards + Clear Visible "Drop a Hi" Button */}
          <MotionReveal delay={0.12} className="lg:col-span-5 space-y-4">
            <div className="text-lg font-display font-bold text-ink">
              Who We'd Love to Team Up With
            </div>

            {NGO_DATA.roles.map((role, idx) => (
              <TiltCard key={role.title} liftY={-5}>
                <div className={`${STICKY_CLASS_MAP[role.tone]} p-5 sm:p-6 space-y-2`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {getRoleIcon(idx)}
                      <h4 className="font-display text-lg font-bold">{role.title}</h4>
                    </div>
                    <span className="text-[13px] font-mono font-medium opacity-90 shrink-0">
                      {role.commitment}
                    </span>
                  </div>
                  <p className="text-[15px] leading-relaxed opacity-95">{role.focus}</p>
                </div>
              </TiltCard>
            ))}

            {/* High-Visibility Action Card for Dropping a Hi */}
            <div className="theme-surface p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-[13px] font-mono font-semibold text-accent">
                  Current Stage · Day One
                </div>
                <div className="text-[15px] font-semibold text-ink mt-0.5">
                  Want to be part of the starting group?
                </div>
              </div>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onJoinTeamClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Drop a Hi</span>
              </motion.button>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
