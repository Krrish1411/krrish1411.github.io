import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Compass } from 'lucide-react';
import { ABOUT_STORY, CONVERSATION_QA, PROFILE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SingleReplyTyper } from './TypingText';

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const AboutSection: React.FC = () => {
  const [selectedQaId, setSelectedQaId] = useState<string>(CONVERSATION_QA[0].id);

  const activeQa =
    CONVERSATION_QA.find((q) => q.id === selectedQaId) ?? CONVERSATION_QA[0];

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
            <Compass className="w-4 h-4 text-accent" />
            <span>01. About Me</span>
          </div>
          <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink max-w-3xl mb-12">
            Okay, so who is Krish when he's not staring at{' '}
            <span className="marker-highlight italic font-serif">balance sheets</span>?
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Warm First-Person Story + Quick Desk Facts */}
          <MotionReveal delay={0.05} className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              Honestly, I'm someone who gets genuinely excited by two worlds that rarely sit at the
              same table: <span className="highlight-amber">clean accounting</span> and{' '}
              <span className="highlight-sage">clean code</span>. Doing Chartered Accountancy taught
              me how businesses actually breathe — where the money moves, how taxes work, and why
              honest numbers matter.
            </p>
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              The coding side started completely by accident. I got tired of bloated apps asking for
              logins, monthly subscriptions, or bank passwords just to track daily habits or
              expenses. So I built my own — fast, offline tools that just work. That's how{' '}
              <strong className="ink-forest font-semibold">LifeLog</strong>,{' '}
              <strong className="text-accent font-semibold">KhataGHAR</strong>, and{' '}
              <strong className="ink-amber font-semibold">AegisVault</strong> happened.
            </p>
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              Outside finance and code, I'm training steadily for a{' '}
              <span className="highlight-sky">Half Marathon in 2027</span> and starting{' '}
              <span className="highlight-rose">SK (Sanskriti) NGO</span> the honest way — no big
              speeches or flashy claims, just gathering grounded friends who want to show up
              consistently for people around us.
            </p>

            <div className="pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_STORY.quickFacts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <div className="text-[13px] font-mono font-semibold text-ink-subtle">
                    {fact.label}
                  </div>
                  <div className="text-[15px] font-semibold text-ink leading-snug">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* Right: Interactive "Quick Chat With Krish" Live Typed Q&A Widget */}
          <MotionReveal delay={0.12} className="lg:col-span-6">
            <div className="theme-surface p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-[1.5px] border-line-strong shrink-0 bg-surface-subtle">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display text-base sm:text-lg font-bold text-ink flex items-center gap-1.5">
                      <span>Quick Chat With Krish</span>
                      <Sparkles className="w-4 h-4 text-accent" />
                    </div>
                    <div className="text-sm text-ink-muted">
                      Pick a question below — I'll answer it straight
                    </div>
                  </div>
                </div>
                <MessageCircle className="w-5 h-5 text-ink-muted shrink-0" />
              </div>

              {/* Clickable Question Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONVERSATION_QA.map((item) => {
                  const isSelected = item.id === activeQa.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedQaId(item.id)}
                      className={`text-left p-3.5 rounded-btn border-[1.5px] text-sm font-semibold transition-all ${
                        isSelected
                          ? 'bg-accent text-accent-fg border-accent shadow-sm'
                          : 'bg-surface-subtle/80 text-ink border-line hover:border-line-strong'
                      }`}
                    >
                      {item.prompt}
                    </motion.button>
                  );
                })}
              </div>

              {/* Live Typed Conversational Reply */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQa.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className={`${STICKY_CLASS_MAP[activeQa.tone]} p-5 sm:p-6 space-y-2.5`}
                >
                  <div className="flex items-center justify-between text-[13px] font-mono font-semibold opacity-90">
                    <span>Krish replies · {activeQa.tag}</span>
                  </div>
                  <p className="text-[15px] sm:text-base leading-relaxed font-medium min-h-[6rem]">
                    <SingleReplyTyper text={activeQa.answer} speed={12} />
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
