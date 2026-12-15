import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Flag,
  Footprints,
  Flame,
  Target,
  Activity,
} from 'lucide-react';
import {
  MARATHON_TARGET,
  RUNNING_MILESTONES,
  STRAVA_RUNS,
} from '../data/portfolioData';

export const StravaTrackerCard: React.FC = () => {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('7k');
  const [selectedRunId, setSelectedRunId] = useState<string>(STRAVA_RUNS[0].id);
  const [embedLoaded, setEmbedLoaded] = useState<boolean>(false);
  const [embedBlocked, setEmbedBlocked] = useState<boolean>(false);
  const embedContainerRef = useRef<HTMLDivElement>(null);

  const activeMilestone =
    RUNNING_MILESTONES.find((m) => m.id === selectedMilestoneId) ?? RUNNING_MILESTONES[3];
  const activeRun = STRAVA_RUNS.find((r) => r.id === selectedRunId) ?? STRAVA_RUNS[0];

  const doneCount = RUNNING_MILESTONES.filter((m) => m.status === 'done').length;
  const progressPct = Math.round((doneCount / RUNNING_MILESTONES.length) * 100);

  // Cleanly mount & hydrate official Strava activity embed whenever activeRun changes
  useEffect(() => {
    const container = embedContainerRef.current;
    if (!container) return;

    setEmbedLoaded(false);
    setEmbedBlocked(false);
    container.innerHTML = '';

    const placeholder = document.createElement('div');
    placeholder.className = 'strava-embed-placeholder';
    placeholder.setAttribute('data-embed-type', 'activity');
    placeholder.setAttribute('data-embed-id', activeRun.embedId);
    placeholder.setAttribute('data-style', 'standard');
    placeholder.setAttribute('data-from-embed', 'false');
    placeholder.setAttribute('data-token', activeRun.token);
    container.appendChild(placeholder);

    // Watch for Strava injecting the iframe
    const observer = new MutationObserver(() => {
      if (container.querySelector('iframe')) {
        setEmbedLoaded(true);
        setEmbedBlocked(false);
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    // Remove previous injected loader script and load fresh to hydrate newly created placeholder
    const existingScript = document.querySelector('script[data-strava-loader="true"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://strava-embeds.com/embed.js';
    script.async = true;
    script.setAttribute('data-strava-loader', 'true');
    script.onerror = () => {
      setEmbedBlocked(true);
    };
    document.body.appendChild(script);

    // Safety fallback if third-party embed script is blocked by browser extensions
    const fallbackTimer = window.setTimeout(() => {
      if (!container.querySelector('iframe')) {
        setEmbedBlocked(true);
      }
    }, 5500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [activeRun.embedId, activeRun.token]);

  return (
    <div className="theme-surface p-6 sm:p-8 space-y-8 mb-10">
      {/* Top Header + Live Countdown */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-line">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-[13px] font-mono font-semibold text-accent">
            <Footprints className="w-4 h-4 shrink-0" />
            <span>Live Strava Log · {MARATHON_TARGET.targetLabel}</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Road to <span className="highlight-sky italic font-serif">21.1 km</span> — Step by Step
          </h3>
          <p className="text-[15px] text-ink-muted leading-relaxed">
            {MARATHON_TARGET.currentStatus}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0 pt-1">
          <div className="space-y-0.5">
            <div className="text-[12.5px] font-mono text-ink-subtle">Longest Non-Stop</div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-accent tabular-nums">
              5.0 <span className="text-sm font-sans font-medium text-ink-muted">km · 45m</span>
            </div>
          </div>

          <div className="h-10 w-[1px] bg-line hidden sm:block" aria-hidden="true" />

          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[12.5px] font-mono text-ink-subtle">
              <Flame className="w-3.5 h-3.5 text-[#b45309]" />
              <span>Next Push</span>
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              7.0 <span className="text-sm font-sans font-medium text-ink-muted">km</span>
            </div>
          </div>

          <div className="h-10 w-[1px] bg-line hidden sm:block" aria-hidden="true" />

          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[12.5px] font-mono text-ink-subtle">
              <Target className="w-3.5 h-3.5 text-accent" />
              <span>Big Goal</span>
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-ink">
              21.1K <span className="text-sm font-sans font-medium text-ink-muted">in 2027</span>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Step Interactive Milestone Progression */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-mono text-ink-subtle">
          <span>Distance Ladder · Tap any milestone to read the focus</span>
          <span className="tabular-nums font-semibold text-accent">
            {doneCount} / {RUNNING_MILESTONES.length} unlocked ({progressPct}%)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {RUNNING_MILESTONES.map((stage) => {
            const isSelected = stage.id === activeMilestone.id;
            const isDone = stage.status === 'done';
            const isNext = stage.status === 'next';

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedMilestoneId(stage.id)}
                className={`p-3 rounded-btn border-[1.5px] text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-accent text-accent-fg border-accent shadow-sm'
                    : isDone
                    ? 'bg-surface-subtle/90 border-accent/40 text-ink hover:border-accent'
                    : isNext
                    ? 'bg-[#fef6e4] border-[#d8b46a] text-ink hover:border-[#b45309]'
                    : 'bg-canvas border-line text-ink-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-sm font-bold tabular-nums">{stage.distance}</span>
                  {isDone ? (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-accent-fg' : 'text-accent'
                      }`}
                    />
                  ) : isNext ? (
                    <Flame
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-accent-fg' : 'text-[#b45309]'
                      }`}
                    />
                  ) : (
                    <Flag className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  )}
                </div>
                <div
                  className={`text-[12px] font-medium truncate ${
                    isSelected ? 'text-accent-fg/95' : 'opacity-85'
                  }`}
                >
                  {stage.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Note */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="px-4 py-3 rounded-btn bg-surface-subtle/80 border border-line text-sm text-ink-muted flex flex-wrap items-baseline gap-x-2 gap-y-1"
          >
            <span className="font-mono text-[12.5px] font-semibold text-accent uppercase">
              {activeMilestone.status === 'done'
                ? 'Done'
                : activeMilestone.status === 'next'
                ? 'Up Next'
                : 'Ahead'}
            </span>
            <span aria-hidden="true">·</span>
            <strong className="text-ink font-semibold">
              {activeMilestone.distance} ({activeMilestone.label}):
            </strong>
            <span>{activeMilestone.note}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Live Strava Embed Switcher (All 5 Real Runs) */}
      <div className="pt-6 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Run Selector + Honest Story Note */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="font-display text-lg font-bold text-ink flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#FC4C02]" />
              <span>My Real Strava Runs (5 Logged)</span>
            </div>
          </div>

          <div className="space-y-2" role="tablist" aria-label="Select Strava run">
            {STRAVA_RUNS.map((run) => {
              const isSelected = run.id === activeRun.id;
              return (
                <button
                  key={run.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRunId(run.id)}
                  className={`w-full text-left px-4 py-3 rounded-btn border-[1.5px] transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-accent text-accent-fg border-accent shadow-sm'
                      : 'bg-canvas border-line text-ink hover:border-line-strong'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-display text-[15px] font-bold truncate">
                      {run.shortLabel}
                    </div>
                    <div
                      className={`text-[12.5px] font-mono ${
                        isSelected ? 'text-accent-fg/85' : 'text-ink-subtle'
                      }`}
                    >
                      {run.dateLabel} · {run.highlightTag}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold shrink-0 tabular-nums ${
                      isSelected ? 'text-accent-fg' : 'text-accent'
                    }`}
                  >
                    {run.distanceLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Candid Run Note */}
          <div className="sticky-sky p-4 sm:p-5 space-y-1.5">
            <div className="text-[12.5px] font-mono font-semibold opacity-85">
              Krish&apos;s note · {activeRun.shortLabel}
            </div>
            <p className="text-[14.5px] leading-relaxed font-medium">{activeRun.note}</p>
          </div>
        </div>

        {/* Right: Official Live Strava Embed Container */}
        <div className="lg:col-span-7">
          <div className="rounded-theme border-[1.5px] border-line bg-canvas p-3 sm:p-4 min-h-[420px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-line/80 text-xs font-mono text-ink-subtle">
              <span className="truncate">
                Strava Activity #{activeRun.embedId} · {activeRun.shortLabel}
              </span>
              <a
                href={`https://www.strava.com/activities/${activeRun.embedId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans font-semibold text-[#FC4C02] hover:underline shrink-0"
              >
                <span>Open on Strava</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative flex-1 flex flex-col justify-center">
              {!embedLoaded && !embedBlocked && (
                <div className="py-16 text-center space-y-2 text-sm text-ink-muted">
                  <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
                  <div className="font-mono text-xs text-ink-subtle">
                    Loading live Strava map &amp; splits...
                  </div>
                </div>
              )}

              {embedBlocked && !embedLoaded && (
                <div className="py-12 px-4 text-center space-y-3">
                  <div className="font-display text-lg font-bold text-ink">
                    {activeRun.shortLabel} ({activeRun.distanceLabel})
                  </div>
                  <p className="text-sm text-ink-muted max-w-md mx-auto">
                    Your browser or privacy shield paused the Strava embed preview — you can still
                    view the full GPS route and splits directly on Strava.
                  </p>
                  <a
                    href={`https://www.strava.com/activities/${activeRun.embedId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-[#FC4C02] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>View Activity on Strava</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              <div
                ref={embedContainerRef}
                className="w-full overflow-hidden rounded-[8px] flex justify-center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
