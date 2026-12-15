import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Terminal, Check } from 'lucide-react';

interface IntroRevealProps {
  show: boolean;
  onComplete: () => void;
}

const BUILD_STEPS = [
  { cmd: 'init krish-patel.site', detail: 'loading warm journal canvas...' },
  { cmd: 'mount ca-journey & 2027-half-marathon', detail: 'manifesting CA result day...' },
  { cmd: 'attach paperdesk · lifelog · khataghar · aegisvault', detail: '4 offline tools ready' },
  { cmd: 'open sk-ngo & conversation-mode', detail: 'all set — welcome in!' },
];

export const IntroReveal: React.FC<IntroRevealProps> = ({ show, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  const headline = 'building krish.patel...';

  useEffect(() => {
    if (!show) return;
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    setStepIndex(0);
    setTypedChars(0);

    const charTimer = window.setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= headline.length) {
          window.clearInterval(charTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 34);

    const t1 = window.setTimeout(() => setStepIndex(1), 420);
    const t2 = window.setTimeout(() => setStepIndex(2), 840);
    const t3 = window.setTimeout(() => setStepIndex(3), 1240);
    const t4 = window.setTimeout(() => setStepIndex(4), 1580);
    const doneTimer = window.setTimeout(() => onComplete(), 1950);

    return () => {
      window.clearInterval(charTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(doneTimer);
    };
  }, [show, shouldReduceMotion, onComplete]);

  if (shouldReduceMotion) return null;

  const progressPct = Math.min(100, Math.round((stepIndex / BUILD_STEPS.length) * 100));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed inset-0 z-[100] bg-canvas notebook-dots flex items-center justify-center p-5"
        >
          <div className="w-full max-w-lg theme-surface p-6 sm:p-8 space-y-5">
            {/* Top row */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
              <div className="flex items-center gap-2.5 text-ink">
                <Terminal className="w-4 h-4 text-accent" />
                <span className="font-mono text-sm font-semibold">
                  {headline.slice(0, typedChars)}
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[1em] bg-accent align-middle ml-0.5 animate-cursor-blink"
                  />
                </span>
              </div>

              <button
                type="button"
                onClick={onComplete}
                className="text-xs font-semibold text-ink-muted hover:text-ink underline underline-offset-4 transition-colors"
              >
                Skip
              </button>
            </div>

            {/* Live build lines */}
            <div className="space-y-3 font-mono text-xs sm:text-[13px] min-h-[152px] sm:min-h-[124px]">
              {BUILD_STEPS.map((step, idx) => {
                const isDone = stepIndex > idx;
                const isCurrent = stepIndex === idx;
                if (stepIndex < idx) return null;

                return (
                  <motion.div
                    key={step.cmd}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 sm:gap-3"
                  >
                    <div className="flex items-start gap-2 text-ink min-w-0">
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      ) : (
                        <span className="w-3.5 text-accent shrink-0 leading-snug">&rsaquo;</span>
                      )}
                      <span className="break-words leading-snug font-medium">{step.cmd}</span>
                    </div>
                    <span
                      className={`text-[11px] pl-5 sm:pl-0 sm:shrink-0 leading-snug ${
                        isCurrent ? 'text-accent' : 'text-ink-subtle'
                      }`}
                    >
                      {step.detail}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Clean progress bar */}
            <div className="space-y-1.5 pt-2">
              <div className="h-1.5 w-full rounded-full bg-surface-subtle overflow-hidden">
                <motion.div
                  initial={{ width: '8%' }}
                  animate={{ width: `${Math.max(12, progressPct)}%` }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-accent rounded-full"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle tabular-nums">
                <span>Krish Patel · Portfolio</span>
                <span>{progressPct}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
