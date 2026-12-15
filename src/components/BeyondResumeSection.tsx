import React from 'react';
import {
  Gamepad2,
  NotebookPen,
  Cpu,
  LineChart,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import { BEYOND_RESUME } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';
import { StravaTrackerCard } from './StravaTrackerCard';

const STICKY_CLASS_MAP = {
  yellow: 'sticky-yellow',
  mint: 'sticky-mint',
  sky: 'sticky-sky',
  rose: 'sticky-rose',
};

export const BeyondResumeSection: React.FC = () => {
  const getHobbyIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Gamepad2 className="w-4 h-4 shrink-0" />;
      case 1:
        return <NotebookPen className="w-4 h-4 shrink-0" />;
      case 2:
        return <Cpu className="w-4 h-4 shrink-0" />;
      default:
        return <LineChart className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <section id="beyond" className="notebook-dots scroll-mt-20 py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>05. Off the Clock · Runs, Notebooks &amp; Shelf</span>
            </div>
            <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
              Things That{' '}
              <span className="highlight-amber italic font-serif">Keep Me Grounded</span>
            </h2>
            <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
              From real Strava runs toward a{' '}
              <span className="highlight-sky">2027 Half Marathon</span> to pure Arch Linux setups,
              physical to-do notebooks, and books I&apos;m actually reading.
            </p>
          </div>
        </MotionReveal>

        {/* Live 2027 Half Marathon & 5 Real Strava Runs Module */}
        <MotionReveal delay={0.04}>
          <StravaTrackerCard />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Crisp Mouse-Spotlight Note Wall */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BEYOND_RESUME.hobbies.map((hobby, idx) => (
              <MotionReveal key={hobby.title} delay={idx * 0.06} className="flex">
                <TiltCard liftY={-5} className="w-full flex">
                  <div className={`${STICKY_CLASS_MAP[hobby.tone]} p-6 w-full h-full cursor-default`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] font-mono font-semibold tabular-nums opacity-90">
                        note 0{idx + 1}
                      </span>
                      {getHobbyIcon(idx)}
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2">{hobby.title}</h3>
                    <p className="text-[15px] leading-relaxed opacity-95">{hobby.note}</p>
                  </div>
                </TiltCard>
              </MotionReveal>
            ))}
          </div>

          {/* Reading Shelf */}
          <MotionReveal delay={0.12} className="lg:col-span-5">
            <div className="theme-surface p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-line mb-4">
                <div>
                  <div className="text-[13px] font-semibold text-accent mb-1">Bookshelf</div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Currently Reading &amp; Favorites
                  </h3>
                </div>
                <BookMarked className="w-5 h-5 text-accent shrink-0" />
              </div>

              <div className="divide-y divide-line">
                {BEYOND_RESUME.books.map((book) => (
                  <div key={book.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-display text-base sm:text-lg font-bold text-ink">
                        {book.title}{' '}
                        <span className="font-sans font-normal text-sm text-ink-subtle">
                          · {book.author}
                        </span>
                      </div>
                      {book.status && (
                        <span className="text-[12px] font-mono font-semibold text-accent">
                          {book.status}
                        </span>
                      )}
                    </div>
                    <p className="text-[15px] text-ink-muted leading-relaxed mt-1">
                      {book.takeaway}
                    </p>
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
