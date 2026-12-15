import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  FileText,
  GraduationCap,
  Briefcase,
  Building2,
  BookOpenCheck,
  Award,
  BadgeCheck,
  Receipt,
  FileSpreadsheet,
  Scale,
  TrendingUp,
  Code2,
} from 'lucide-react';
import {
  ARTICLESHIP_HIGHLIGHTS,
  CA_MILESTONES,
  CERTIFICATIONS,
  SKILL_MATRIX,
} from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';

interface CaJourneySectionProps {
  onOpenResume: () => void;
}

type SkillFilter = 'all' | 'tax' | 'audit' | 'finance' | 'code';

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const CaJourneySection: React.FC<CaJourneySectionProps> = ({ onOpenResume }) => {
  const [expandedId, setExpandedId] = useState<string>('ca-foundation');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');

  const timelineRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const firstNodeRef = useRef<HTMLButtonElement>(null);
  const lastNodeRef = useRef<HTMLButtonElement>(null);
  const [trackBounds, setTrackBounds] = useState<{ top: number; height: number }>({
    top: 36,
    height: 0,
  });

  // Smooth scroll-driven vertical progress line tied directly to the node-to-node rail
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 72%', 'end 58%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Keep the line pinned precisely from the center of the first node to the center of the last node
  // so expanding CA Foundation (the final card) NEVER stretches the line below it.
  useLayoutEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const updateBounds = () => {
      const firstNode = firstNodeRef.current;
      const lastNode = lastNodeRef.current;
      if (!firstNode || !lastNode) return;

      const containerRect = container.getBoundingClientRect();
      const firstRect = firstNode.getBoundingClientRect();
      const lastRect = lastNode.getBoundingClientRect();

      const startY = firstRect.top - containerRect.top + firstRect.height / 2;
      const endY = lastRect.top - containerRect.top + lastRect.height / 2;

      setTrackBounds({
        top: Math.max(0, startY),
        height: Math.max(0, endY - startY),
      });
    };

    updateBounds();

    const resizeObserver = new ResizeObserver(updateBounds);
    resizeObserver.observe(container);
    window.addEventListener('resize', updateBounds);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  const skillFilters: { id: SkillFilter; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    { id: 'tax', label: 'Tax & GST' },
    { id: 'audit', label: 'Audit & Accounts' },
    { id: 'finance', label: 'Finance & Tools' },
    { id: 'code', label: 'Coding & Apps' },
  ];

  const filteredSkills =
    skillFilter === 'all'
      ? SKILL_MATRIX
      : SKILL_MATRIX.filter((s) => s.category === skillFilter);

  const getStageIcon = (id: string) => {
    switch (id) {
      case 'ca-final':
        return <Award className="w-4 h-4" />;
      case 'articleship-govind':
        return <Briefcase className="w-4 h-4" />;
      case 'articleship-pankaj':
        return <Building2 className="w-4 h-4" />;
      case 'ca-inter':
        return <BookOpenCheck className="w-4 h-4" />;
      default:
        return <GraduationCap className="w-4 h-4" />;
    }
  };

  const getHighlightIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Receipt className="w-4 h-4 shrink-0" />;
      case 1:
        return <FileSpreadsheet className="w-4 h-4 shrink-0" />;
      case 2:
        return <Scale className="w-4 h-4 shrink-0" />;
      default:
        return <TrendingUp className="w-4 h-4 shrink-0" />;
    }
  };

  const getSkillIcon = (category: string) => {
    switch (category) {
      case 'tax':
        return <Receipt className="w-4 h-4 text-accent shrink-0" />;
      case 'audit':
        return <Scale className="w-4 h-4 text-accent shrink-0" />;
      case 'finance':
        return <TrendingUp className="w-4 h-4 text-accent shrink-0" />;
      default:
        return <Code2 className="w-4 h-4 text-accent shrink-0" />;
    }
  };

  return (
    <section id="ca" className="scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
                <GraduationCap className="w-4 h-4 text-accent" />
                <span>02. The CA Grind &amp; What I Actually Work On</span>
              </div>
              <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
                My Chartered Accountancy Journey —{' '}
                <span className="marker-highlight italic font-serif">
                  Without the Stiff Resume Talk
                </span>
              </h2>
              <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
                Tap any stage to see what I studied and worked on. Need the clean, formal version
                to share or print? It's always one click away.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-btn bg-surface border-[1.5px] border-line hover:border-line-strong text-ink text-sm font-semibold transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-accent" />
              <span>Open Formal CV</span>
            </motion.button>
          </div>
        </MotionReveal>

        {/* Scroll-Drawn Vertical Timeline (Exact Node-to-Node Span) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-20">
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Always-mounted scroll-driven rail pinned between exact centers of first & last node */}
            <div
              ref={railRef}
              aria-hidden="true"
              style={{ top: trackBounds.top, height: trackBounds.height }}
              className="absolute left-[15px] w-[2px] bg-line rounded-full overflow-hidden pointer-events-none"
            >
              <motion.div
                style={{ scaleY, transformOrigin: 'top' }}
                className="w-full h-full bg-accent rounded-full"
              />
            </div>

            <div className="space-y-5">
              {CA_MILESTONES.map((item, idx) => {
                const isOpen = expandedId === item.id;
                const isFirst = idx === 0;
                const isLast = idx === CA_MILESTONES.length - 1;

                return (
                  <MotionReveal
                    key={item.id}
                    delay={idx * 0.05}
                    className="relative flex items-start gap-4 sm:gap-5"
                  >
                    {/* Node Circle */}
                    <div className="relative flex flex-col items-center shrink-0 pt-5">
                      <button
                        ref={isFirst ? firstNodeRef : isLast ? lastNodeRef : undefined}
                        type="button"
                        onClick={() => setExpandedId(isOpen ? '' : item.id)}
                        aria-label={`Toggle ${item.stage}`}
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-[1.5px] transition-all duration-200 ${
                          isOpen
                            ? 'bg-accent text-accent-fg border-accent scale-110 shadow-sm'
                            : 'bg-surface text-ink-muted border-line-strong hover:border-accent hover:text-accent'
                        }`}
                      >
                        {getStageIcon(item.id)}
                      </button>
                    </div>

                  {/* Milestone Card */}
                  <div className="flex-1 min-w-0">
                    <div className="theme-surface theme-surface-interactive overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-ink-subtle font-mono tabular-nums">
                            <span>{item.period}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-sans font-semibold ${
                                item.id === 'ca-final' ? 'ink-amber' : 'text-accent'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-ink">{item.stage}</h3>
                          <p className="text-sm sm:text-[15px] italic font-serif text-ink-muted">
                            "{item.humanNote}"
                          </p>
                        </div>

                        <span
                          className={`p-1.5 rounded-btn text-ink-muted transition-transform duration-200 shrink-0 mt-1 ${
                            isOpen ? 'rotate-180 text-ink' : ''
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="w-5 h-5" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-line/80 space-y-3">
                              <div className="text-[13px] font-medium text-ink-subtle pt-3">
                                {item.institution}
                              </div>
                              <p className="text-[15px] text-ink-muted leading-relaxed">
                                {item.summary}
                              </p>
                              <ul className="space-y-2">
                                {item.details.map((detail, dIdx) => (
                                  <li
                                    key={dIdx}
                                    className="text-[15px] text-ink-muted flex items-start gap-2.5 leading-relaxed"
                                  >
                                    <span
                                      className="text-accent font-mono text-sm mt-0.5 shrink-0"
                                      aria-hidden="true"
                                    >
                                      —
                                    </span>
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>

          {/* Right: Crisp Spotlight Articleship Work + LinkedIn Certifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-lg font-display font-bold text-ink mb-2">
              Real Stuff I&apos;ve Worked On (3+ Yrs Articleship)
            </div>

            {ARTICLESHIP_HIGHLIGHTS.map((work, idx) => (
              <MotionReveal key={work.area} delay={idx * 0.06}>
                <TiltCard liftY={-4}>
                  <div className={`${STICKY_CLASS_MAP[work.tone]} p-5 sm:p-6 space-y-2`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-mono font-semibold opacity-80">
                        {work.firmTag}
                      </span>
                      {getHighlightIcon(idx)}
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug">{work.area}</h3>
                    <p className="text-[14.5px] leading-relaxed opacity-95">{work.summary}</p>
                    <div className="text-[12.5px] font-mono font-medium opacity-85 pt-1">
                      {work.tools}
                    </div>
                  </div>
                </TiltCard>
              </MotionReveal>
            ))}

            {/* Clean Unboxed Certifications Card */}
            <MotionReveal delay={0.22}>
              <div className="theme-surface p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-line">
                  <span className="font-display text-base font-bold text-ink">
                    Certifications
                  </span>
                  <BadgeCheck className="w-4 h-4 text-accent shrink-0" />
                </div>
                <ul className="space-y-2">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-sm"
                    >
                      <span className="font-semibold text-ink">{cert.name}</span>
                      <span className="text-[12.5px] font-mono text-ink-subtle">
                        {cert.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>

        {/* Interactive Practical Skill Matrix */}
        <MotionReveal>
          <div className="pt-14 border-t border-line">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-1.5">
                  The Toolkit — <span className="ink-forest">Finance</span> Meets{' '}
                  <span className="text-accent">Code</span>
                </h3>
                <p className="text-base text-ink-muted">
                  Filter by area to see the mix of accounting skills and software tools I use.
                </p>
              </div>

              <div
                className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-btn bg-surface-subtle border-[1.5px] border-line self-start md:self-auto"
                role="tablist"
                aria-label="Filter skills by domain"
              >
                {skillFilters.map((tab) => {
                  const isActive = skillFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSkillFilter(tab.id)}
                      className={`relative px-3.5 py-2 text-[13px] sm:text-sm font-semibold rounded-[calc(var(--radius-btn)-2px)] transition-colors whitespace-nowrap shrink-0 ${
                        isActive ? 'text-accent-fg' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skillFilterPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 bg-accent rounded-[calc(var(--radius-btn)-2px)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TiltCard liftY={-4} className="h-full">
                      <div className="theme-surface p-5 sm:p-6 h-full flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[13px] font-semibold text-accent">
                              {skill.categoryLabel}
                            </span>
                            {getSkillIcon(skill.category)}
                          </div>
                          <h4 className="font-display text-lg font-bold text-ink mb-1">
                            {skill.name}
                          </h4>
                          <p className="text-[15px] text-ink-muted leading-relaxed">
                            {skill.focus}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-line/80 text-[13px] font-mono text-ink-subtle">
                          {skill.tools}
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
