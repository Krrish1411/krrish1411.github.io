import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Sparkles,
  Compass,
  Award,
  Gamepad2,
  Cpu,
  NotebookPen,
  Layers,
} from 'lucide-react';
import {
  ABOUT_STORY,
  CONVERSATION_QA,
  DESK_KIT,
  PERSONAL_SNAPSHOT,
  PROFILE,
} from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';
import { SingleReplyTyper, DynamicHighlightTyper, DynamicHighlightPhrase } from './TypingText';

const ABOUT_DYNAMIC_PHRASES: DynamicHighlightPhrase[] = [
  {
    prefix: 'staring at ',
    highlight: 'balance sheets',
    suffix: '?',
    highlightClass: 'highlight-amber',
  },
  {
    prefix: 'fixing ',
    highlight: 'Excel formulas',
    suffix: '?',
    highlightClass: 'highlight-sage',
  },
  {
    prefix: 'customizing ',
    highlight: 'Arch Linux',
    suffix: '?',
    highlightClass: 'highlight-sky',
  },
  {
    prefix: 'crafting ',
    highlight: 'AI workflows',
    suffix: '?',
    highlightClass: 'highlight-rose',
  },
  {
    prefix: 'chasing ',
    highlight: '7K & 2027 miles',
    suffix: '?',
    highlightClass: 'highlight-amber',
  },
];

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

  const getSnapshotIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Award className="w-4 h-4 shrink-0" />;
      case 1:
        return <Gamepad2 className="w-4 h-4 shrink-0" />;
      case 2:
        return <Cpu className="w-4 h-4 shrink-0" />;
      default:
        return <NotebookPen className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
            <Compass className="w-4 h-4 text-accent" />
            <span>01. About Me</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-[1.22] max-w-3xl mb-12 min-h-[3.7em] sm:min-h-[2.5em]">
            Okay, so who is Krish when he&apos;s not{' '}
            <DynamicHighlightTyper phrases={ABOUT_DYNAMIC_PHRASES} />
          </h2>
        </MotionReveal>

        {/* Band 1: Real Personal Story + Expanded Quick Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Deep, Connected First-Person Story */}
          <MotionReveal delay={0.05} className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              I chose Chartered Accountancy back in 10th standard when everyone was chasing
              engineering — mostly out of curiosity and one stubborn personal rule:{' '}
              <span className="highlight-amber">once I decide something, I finish it</span>. Like
              Ratan Tata said, I don&apos;t stress over taking the &ldquo;right&rdquo; decision — I
              take a decision and work hard to make it right. I like studying light-hearted without
              unnecessary panic, yet when crunch time hit, I finished online Foundation lectures
              through a <strong className="text-ink font-semibold">104°F COVID fever</strong> to
              score <strong className="ink-forest font-semibold">294/400</strong>, and rallied one
              month before CA Inter after losing my grandfather — remembering how proud he was of my
              decision — to clear both groups on my very first attempt.
            </p>
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              Parallel to finance, I&apos;ve been the &ldquo;computer guy&rdquo; at home since
              childhood — deeply hooked on <span className="highlight-rose">video games</span>{' '}
              (which I still love playing!) and endlessly curious about how software works. That
              curiosity turned into a real builder habit: my PC has zero Windows and runs{' '}
              <span className="highlight-sage">pure Arch Linux</span> with a custom window manager
              and shell. With AI, I don&apos;t just skim the surface — I study which stack and
              language fit best, write{' '}
              <span className="highlight-sky">detailed, context-rich prompts</span>, manage tokens
              smartly, and cut friction out of real work. Every app I&apos;ve shipped —{' '}
              <strong className="ink-amber font-semibold">PaperDesk</strong>,{' '}
              <strong className="ink-forest font-semibold">LifeLog</strong>,{' '}
              <strong className="text-accent font-semibold">KhataGHAR</strong>, and{' '}
              <strong className="ink-rose font-semibold">AegisVault</strong> — taught me something
              new about building.
            </p>
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.8]">
              Above all, I like keeping life in my own hands rather than letting days control me:
              writing real to-do lists in a physical notebook and ticking them off, reading{' '}
              <em className="text-ink font-medium">The Power of Your Subconscious Mind</em>,
              sticking close to grounded people who push each other to grow (just like my
              articleship seniors), climbing from a{' '}
              <span className="highlight-sky">45-minute pure non-stop 5K</span> toward a Half
              Marathon sometime in 2027, and gathering enthusiastic hearts for{' '}
              <span className="highlight-rose">SK (Sanskriti) NGO</span> where one thing is fixed:
              genuine Seva.
            </p>

            {/* Quick Facts Grid */}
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

          {/* Right: Expanded 6-Question "Quick Chat With Krish" */}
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
                      Pick any question below — honest answers, zero fluff
                    </div>
                  </div>
                </div>
                <MessageCircle className="w-5 h-5 text-ink-muted shrink-0" />
              </div>

              {/* Clickable Question Chips (6 Real Q&As) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONVERSATION_QA.map((item) => {
                  const isSelected = item.id === activeQa.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedQaId(item.id)}
                      className={`text-left p-3 rounded-btn border-[1.5px] text-[13.5px] sm:text-sm font-semibold leading-snug transition-all ${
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
                  <p className="text-[15px] sm:text-base leading-relaxed font-medium min-h-[6.5rem]">
                    <SingleReplyTyper text={activeQa.answer} speed={11} />
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </MotionReveal>
        </div>

        {/* Band 2: Personal Snapshot + Real Daily Desk & Tech Kit */}
        <div className="mt-16 pt-14 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 4 Personal Snapshot Cards */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">
                How I Think, Work &amp; Stay Grounded
              </h3>
              <p className="text-[15px] text-ink-muted mt-1">
                &ldquo;{PROFILE.motto}&rdquo; — the habits behind the CA student and Linux tinkerer.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_SNAPSHOT.map((item, idx) => (
                <MotionReveal key={item.title} delay={idx * 0.05} className="flex">
                  <TiltCard liftY={-4} className="w-full flex">
                    <div className={`${STICKY_CLASS_MAP[item.tone]} p-5 w-full h-full space-y-2`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-mono font-semibold opacity-85">
                          {item.label}
                        </span>
                        {getSnapshotIcon(idx)}
                      </div>
                      <h4 className="font-display text-lg font-bold leading-snug">{item.title}</h4>
                      <p className="text-[14.5px] leading-relaxed opacity-95">{item.detail}</p>
                    </div>
                  </TiltCard>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Right: Real Daily Desk & Tech Kit */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div className="theme-surface p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-line">
                <div>
                  <div className="text-[13px] font-mono font-semibold text-accent">
                    Daily Desk &amp; Workflow
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink mt-0.5">
                    Tools &amp; Systems I Actually Run
                  </h3>
                </div>
                <Layers className="w-5 h-5 text-accent shrink-0" />
              </div>

              <div className="space-y-6">
                {DESK_KIT.map((group) => (
                  <div key={group.category} className="space-y-3">
                    <div className="text-[13px] font-mono font-semibold text-ink-subtle">
                      {group.category}
                    </div>
                    <ul className="divide-y divide-line/80">
                      {group.items.map((tool) => (
                        <li key={tool.name} className="py-2.5 first:pt-0 last:pb-0">
                          <div className="text-[15px] font-semibold text-ink">{tool.name}</div>
                          <div className="text-sm text-ink-muted leading-snug mt-0.5">
                            {tool.role}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
