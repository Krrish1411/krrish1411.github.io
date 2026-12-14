import React, { useState } from 'react';
import { ArrowLeft, Printer, Check, Copy, ExternalLink } from 'lucide-react';
import {
  APPS_DATA,
  ARTICLESHIP_HIGHLIGHTS,
  BEYOND_RESUME,
  CA_MILESTONES,
  NGO_DATA,
  PROFILE,
  SKILL_MATRIX,
} from '../data/portfolioData';

interface ResumeViewProps {
  onBackToStory: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ onBackToStory }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const groupedSkills = [
    {
      label: 'Direct Tax & GST',
      items: SKILL_MATRIX.filter((s) => s.category === 'tax'),
    },
    {
      label: 'Audit & Financial Reporting',
      items: SKILL_MATRIX.filter((s) => s.category === 'audit'),
    },
    {
      label: 'Finance & Analytical Tools',
      items: SKILL_MATRIX.filter((s) => s.category === 'finance'),
    },
    {
      label: 'Software & Local-First Tools',
      items: SKILL_MATRIX.filter((s) => s.category === 'code'),
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Top Utility Toolbar (Hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackToStory}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Story View</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-btn border border-line hover:border-line-strong text-xs font-semibold text-ink transition-colors whitespace-nowrap"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-accent" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-ink-subtle" />
              )}
              <span>{copiedEmail ? 'Email Copied' : PROFILE.email}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Clean A4-Proportioned Printable CV Sheet */}
        <article className="print-sheet theme-surface p-7 sm:p-12 space-y-8">
          {/* CV Header */}
          <header className="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                {PROFILE.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-accent mt-1">
                CA Finalist (Group 1 Cleared · Awaiting Final Result) · Practical Software Builder
              </p>
            </div>

            <div className="text-xs text-ink-muted space-y-1 sm:text-right font-mono">
              <div>{PROFILE.location}</div>
              <div>{PROFILE.email}</div>
              <div>linkedin.com/in/krishpatel14 · github.com/krrish1411</div>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
              Profile Summary
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Chartered Accountancy Finalist (Group 1 cleared) with practical articleship exposure
              in Direct Taxation, GST compliance and ITC reconciliations, statutory audit, and
              financial reporting. Combines accounting discipline with practical software skills,
              having built and open-sourced three local-first tools (LifeLog, KhataGHAR,
              AegisVault). Currently assembling a founding volunteer team for SK (Sanskriti) NGO.
            </p>
          </section>

          {/* Education & ICAI Progression */}
          <section className="space-y-4 pt-4 border-t border-line">
            <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
              Chartered Accountancy &amp; Education
            </h2>
            <div className="space-y-4">
              {CA_MILESTONES.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                      {item.stage}{' '}
                      <span className="font-sans font-normal text-xs text-ink-subtle">
                        — {item.institution}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-ink-subtle tabular-nums">
                      {item.period} · {item.status}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Articleship & Core Practical Exposure */}
          <section className="space-y-4 pt-4 border-t border-line">
            <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
              Articleship &amp; Practical Exposure
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ARTICLESHIP_HIGHLIGHTS.map((item) => (
                <div key={item.area} className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-ink">{item.area}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{item.summary}</p>
                  <div className="text-[11px] font-mono text-ink-subtle">{item.tools}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Skill Matrix */}
          <section className="space-y-4 pt-4 border-t border-line">
            <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
              Core Skills &amp; Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {groupedSkills.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <h3 className="text-xs font-bold text-ink">{group.label}</h3>
                  <ul className="space-y-1">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="text-xs text-ink-muted leading-snug">
                        <span className="font-medium text-ink">{skill.name}:</span> {skill.focus}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Independent Software Projects */}
          <section className="space-y-4 pt-4 border-t border-line">
            <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
              Independent Open-Source Projects
            </h2>
            <div className="space-y-3">
              {APPS_DATA.map((app) => (
                <div key={app.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink">
                      {app.name}{' '}
                      <span className="font-sans font-normal text-xs text-ink-subtle">
                        — {app.tagline}
                      </span>
                    </h3>
                    <a
                      href={app.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-accent hover:underline inline-flex items-center gap-1"
                    >
                      <span>{app.liveUrl.replace('https://', '')}</span>
                      <ExternalLink className="w-3 h-3 no-print" />
                    </a>
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {app.description} ({app.techStack.join(', ')})
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Community Initiative & Interests */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-line">
            <div className="space-y-1.5">
              <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
                Community Initiative
              </h2>
              <h3 className="font-display text-sm font-bold text-ink">
                {NGO_DATA.name} · Early-Stage Core Team
              </h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                Assembling a small volunteer core team focused on practical people-support drives,
                student guidance, and transparent accounting from day one.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-xs font-bold tracking-wider text-ink-subtle uppercase">
                Interests &amp; Reading
              </h2>
              <p className="text-xs text-ink-muted leading-relaxed">
                {BEYOND_RESUME.hobbies.map((h) => h.title).join(' · ')}. Recent reads:{' '}
                {BEYOND_RESUME.books.map((b) => b.title).join(', ')}.
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
