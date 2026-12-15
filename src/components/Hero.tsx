import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  FileText,
  Award,
  Code2,
  HeartHandshake,
  Footprints,
  Terminal,
  Coffee,
} from 'lucide-react';
import { HERO_STICKY_NOTES, PROFILE } from '../data/portfolioData';
import { TypingText } from './TypingText';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onOpenResume: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onScrollToSection }) => {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const getStickyIcon = (id: string) => {
    switch (id) {
      case 'ca':
        return <Award className="w-4 h-4 shrink-0" />;
      case 'code':
        return <Code2 className="w-4 h-4 shrink-0" />;
      case 'ngo':
        return <HeartHandshake className="w-4 h-4 shrink-0" />;
      default:
        return <Footprints className="w-4 h-4 shrink-0" />;
    }
  };

  const getTargetSection = (id: string) => {
    if (id === 'code') return 'apps';
    if (id === 'ngo') return 'ngo';
    if (id === 'run') return 'beyond';
    return 'ca';
  };

  const marqueeItems = [
    'Manifesting CA This Result Day',
    'Pure 5K Unlocked · 7K Next (2027 Half Marathon)',
    'IPO Consolidation & Direct Tax',
    'Pure Arch Linux · Zero Windows',
    'AI Workflow Builder',
    'SK / Sanskriti NGO · Seva First',
  ];

  return (
    <section id="top" className="notebook-dots pt-28 sm:pt-32 lg:pt-36 pb-10 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Split-Screen Live Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-1"
          >
            <div>
              {/* Warm Greeting Kicker */}
              <div className="flex flex-wrap items-center gap-2 text-sm sm:text-[15px] font-medium text-ink-muted mb-5">
                <Coffee className="w-4 h-4 text-accent" />
                <span className="font-semibold text-ink">{PROFILE.greeting}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span className="ink-forest">CA Finalist (G1 Cleared)</span>
              </div>

              {/* Expressive Headline */}
              <h1 className="font-display balance-text text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-ink leading-[1.09] mb-6">
                {PROFILE.headlineLead}{' '}
                <span className="marker-highlight italic font-serif">{PROFILE.headlineHighlight}</span>{' '}
                {PROFILE.headlineEnd}
              </h1>

              {/* Live Typing Bar (Full Wrap on Mobile, Inline on Desktop) */}
              <div className="theme-surface px-4 py-3.5 mb-6 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 shrink-0">
                  <Terminal className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs sm:text-sm font-mono font-semibold text-ink-subtle">
                    right now:
                  </span>
                </div>
                <div className="min-h-[2.6rem] sm:min-h-[1.5rem] flex items-center w-full sm:w-auto">
                  <TypingText
                    phrases={PROFILE.typingLines}
                    className="text-sm sm:text-[15px] font-mono font-medium text-ink leading-snug break-words"
                  />
                </div>
              </div>

              {/* Conversational Intro */}
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl mb-8">
                I&apos;m a <span className="highlight-amber">CA Finalist from Ahmedabad</span> with
                Group 1 cleared — manifesting becoming a Chartered Accountant this result day.
                Between 3+ years of real articleship, training from a{' '}
                <span className="highlight-sky">non-stop 5K toward a 2027 Half Marathon</span>, and
                running <span className="highlight-sage">pure Arch Linux</span> with AI workflows, I
                build free offline apps and am gathering a{' '}
                <span className="ink-rose font-semibold">Seva-first team for SK NGO</span>.
              </p>
            </div>

            {/* Primary CTA + Resume Link */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => onScrollToSection('about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas whitespace-nowrap shrink-0"
              >
                <span>Come Meet Me</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-surface border-[1.5px] border-line hover:border-line-strong text-ink text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-accent" />
                <span>Skip to Formal CV</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Crisp Portrait Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <TiltCard liftY={-4} className="w-full flex">
              <div className="relative w-full min-h-[360px] sm:min-h-[430px] lg:min-h-[480px] rounded-theme overflow-hidden border-[1.5px] border-line-strong/60 bg-surface-subtle shadow-lg group">
                {!imgFailed ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Krish Patel portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-surface-subtle">
                    <span className="font-display text-4xl font-bold text-ink mb-2">KP</span>
                    <span className="text-sm text-ink-muted">{PROFILE.name}</span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 py-5">
                  <div className="text-base font-semibold text-white">{PROFILE.name}</div>
                  <div className="text-sm text-white/90">
                    CA Finalist · Arch Linux tinkerer · Pure 5K → 2027 Half Marathon
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Crisp Mouse-Spotlight Pop-Up Cards Below Hero */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {HERO_STICKY_NOTES.map((note) => (
            <TiltCard key={note.id} liftY={-5} className="flex">
              <button
                type="button"
                onClick={() => onScrollToSection(getTargetSection(note.id))}
                className={`${STICKY_CLASS_MAP[note.tone]} w-full p-5 sm:p-6 text-left cursor-pointer`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[13px] font-mono font-semibold opacity-90">
                    {note.label}
                  </span>
                  {getStickyIcon(note.id)}
                </div>
                <div className="font-display text-xl font-bold leading-snug mb-1.5">
                  {note.title}
                </div>
                <div className="text-[14.5px] leading-relaxed opacity-95">{note.sub}</div>
              </button>
            </TiltCard>
          ))}
        </motion.div>
      </div>

      {/* Kinetic Editorial Ribbon */}
      <div className="mt-12 pt-4 border-t border-line overflow-hidden select-none" aria-hidden="true">
        <div className="flex w-max animate-subtle-marquee text-sm font-medium text-ink-muted tracking-wide">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index} className="inline-flex items-center whitespace-nowrap">
              <span className="px-4">{item}</span>
              <span className="text-line-strong">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
