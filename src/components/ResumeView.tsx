import React, { useState } from 'react';
import { ArrowLeft, Printer, Check, Copy, ExternalLink } from 'lucide-react';
import {
  APPS_DATA,
  ARTICLESHIP_FIRMS,
  CERTIFICATIONS,
  NGO_DATA,
  PROFILE,
} from '../data/portfolioData';

interface ResumeViewProps {
  onBackToStory: () => void;
}

const ICAI_QUALIFICATIONS = [
  {
    level: 'CA Final',
    body: 'Institute of Chartered Accountants of India (ICAI)',
    period: 'May 2026 / Nov 2026',
    result: 'Group 1 Cleared (May 2026) · Group 2 Appeared (Nov 2026, Awaiting Result)',
  },
  {
    level: 'CA Intermediate',
    body: 'Institute of Chartered Accountants of India (ICAI)',
    period: 'Nov 2022',
    result: 'Both Groups Cleared — First Attempt',
  },
  {
    level: 'CA Foundation',
    body: 'Institute of Chartered Accountants of India (ICAI)',
    period: 'Dec 2021',
    result: 'Cleared — 294 / 400 (73.5%)',
  },
];

const CORE_COMPETENCIES = [
  {
    label: 'Direct Tax & Compliance',
    detail:
      'Tax Audits (Forms 3CA/3CB/3CD), Tax Vouching, HNI Surcharge & Partner/Senior ITRs, Charitable Trust Registrations & Department Notice Replies',
  },
  {
    label: 'Audit, Consolidation & Ind AS',
    detail:
      'IPO Restated Consolidated Financial Information (Ind AS 110), Inter-Company ROU Asset & Lease Liability Eliminations (Ind AS 116), Listed Company Audits & Interim Reports, ICAI Peer Review QC',
  },
  {
    label: 'Indirect Tax (GST) & TDS/TCS',
    detail:
      'GSTR-9 Annual Returns (Builder/Real Estate & Corporate), ITC & Tax-vs-GST Reconciliations, Suspended GST Revocation, State Textile Refund Certification, Govt GST TDS/TCS & TDS Audits',
  },
  {
    label: 'Finance, Tech & Workflow Speed',
    detail:
      'TallyPrime, Microsoft Excel, Stock Trading & Technical Analysis, Process Orientation, 65–70 WPM Analytical Execution, Pure Arch Linux, TypeScript/React & AI Workflow Engineering',
  },
];

export const ResumeView: React.FC<ResumeViewProps> = ({ onBackToStory }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.cvEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="print-wrapper pt-24 sm:pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-[850px] mx-auto">
        {/* Top Utility Toolbar (Hidden when printing) */}
        <div className="no-print space-y-2 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToStory}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Story View</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-btn border border-line hover:border-line-strong text-xs font-semibold text-ink transition-colors whitespace-nowrap bg-surface"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-ink-subtle" />
                )}
                <span>{copiedEmail ? 'Email Copied' : PROFILE.cvEmail}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save A4 PDF</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-ink-subtle">
            PDF Tip: In the print dialog, choose &ldquo;Save as PDF&rdquo;, set paper to{' '}
            <strong className="text-ink-muted">A4</strong>, and uncheck &ldquo;Headers and
            footers&rdquo; for a crisp recruiter-ready copy.
          </p>
        </div>

        {/* Executive A4-Proportioned Printable CA Resume Sheet */}
        <article className="print-sheet theme-surface p-7 sm:p-11 space-y-6">
          {/* Header Block */}
          <header className="print-avoid-break pb-4 border-b-[1.5px] border-line-strong/40 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl sm:text-[2rem] font-bold tracking-tight text-ink leading-none">
                {PROFILE.name}
              </h1>
              <p className="print-accent text-sm sm:text-[15px] font-semibold text-accent mt-1.5">
                CA Finalist (Group 1 Cleared · Group 2 Appeared Nov 2026)
              </p>
              <p className="print-subtle text-xs text-ink-subtle mt-0.5">
                {PROFILE.location}
              </p>
            </div>

            <div className="print-muted text-xs text-ink-muted space-y-0.5 sm:text-right font-mono">
              <div>{PROFILE.cvEmail}</div>
              <div>linkedin.com/in/krishpatel14</div>
              <div>
                {PROFILE.portfolioUrl} · github.com/krrish1411
              </div>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="print-avoid-break space-y-1.5">
            <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
              Professional Summary
            </h2>
            <p className="print-muted text-[13px] text-ink-muted leading-relaxed">
              Process-oriented Chartered Accountancy Finalist (Group 1 cleared May 2026; CA
              Intermediate both groups cleared in first attempt; CA Foundation 294/400) with 3+
              years of diverse articleship across IPO Restated Consolidated Financials (Ind AS 110
              &amp; 116), listed-company audits, end-to-end Direct Tax Audits (Forms 3CA/3CB/3CD),
              corporate &amp; real-estate GST annual returns, and ICAI Peer Review quality control.
              Combines strong analytical speed (65–70 WPM) with deep technology fluency (Arch Linux,
              AI workflow automation, and open-source local-first software).
            </p>
          </section>

          {/* Articleship & Practical Experience */}
          <section className="space-y-4">
            <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
              Articleship &amp; Practical Experience (3 Years 4 Months)
            </h2>

            <div className="space-y-4">
              {ARTICLESHIP_FIRMS.map((exp) => (
                <div key={exp.id} className="print-avoid-break space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <div>
                      <h3 className="font-display text-[14.5px] font-bold text-ink inline">
                        {exp.firm}
                      </h3>
                      {exp.alias && (
                        <span className="print-subtle text-xs text-ink-subtle ml-1.5">
                          ({exp.alias})
                        </span>
                      )}
                      <span className="print-accent text-xs font-semibold text-accent ml-2">
                        · {exp.role}
                      </span>
                    </div>
                    <span className="print-subtle text-xs font-mono text-ink-subtle tabular-nums shrink-0">
                      {exp.period} ({exp.duration})
                    </span>
                  </div>

                  <ul className="space-y-1 pl-4 list-disc marker:text-ink-subtle">
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="print-muted text-[12.5px] text-ink-muted leading-[1.45]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Chartered Accountancy Qualifications (ICAI — No B.Com) */}
          <section className="print-avoid-break space-y-2">
            <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
              Chartered Accountancy Qualifications
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line text-[11px] font-mono text-ink-subtle print-subtle">
                    <th className="py-1.5 pr-3 font-semibold">Examination</th>
                    <th className="py-1.5 pr-3 font-semibold">Institute</th>
                    <th className="py-1.5 pr-3 font-semibold">Attempt / Year</th>
                    <th className="py-1.5 font-semibold">Status &amp; Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70 text-[12.5px]">
                  {ICAI_QUALIFICATIONS.map((q) => (
                    <tr key={q.level}>
                      <td className="py-1.5 pr-3 font-semibold text-ink whitespace-nowrap">
                        {q.level}
                      </td>
                      <td className="py-1.5 pr-3 print-muted text-ink-muted">{q.body}</td>
                      <td className="py-1.5 pr-3 font-mono text-xs print-subtle text-ink-subtle tabular-nums whitespace-nowrap">
                        {q.period}
                      </td>
                      <td className="py-1.5 font-medium text-ink">{q.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Certifications */}
          <section className="print-avoid-break space-y-1.5">
            <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
              Certifications
            </h2>
            <div className="print-muted text-[12.5px] text-ink-muted flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {CERTIFICATIONS.map((cert, idx) => (
                <React.Fragment key={cert.name}>
                  <span className="font-semibold text-ink">{cert.name}</span>
                  {idx < CERTIFICATIONS.length - 1 && (
                    <span className="print-subtle text-ink-subtle" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>

          {/* Core Competencies & Technical Edge */}
          <section className="print-avoid-break space-y-2">
            <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
              Core Competencies &amp; Technical Edge
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {CORE_COMPETENCIES.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-[12.5px] font-bold text-ink">{item.label}</div>
                  <p className="print-muted text-[12px] text-ink-muted leading-[1.45]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Independent Software Projects & Community */}
          <section className="print-avoid-break grid grid-cols-1 sm:grid-cols-12 gap-5 pt-1">
            <div className="sm:col-span-7 space-y-1.5">
              <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
                Independent Open-Source Tools
              </h2>
              <ul className="space-y-1">
                {APPS_DATA.map((app) => (
                  <li key={app.id} className="print-muted text-[12px] text-ink-muted leading-snug">
                    <span className="font-bold text-ink">{app.name}</span> — {app.tagline}{' '}
                    <a
                      href={app.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print text-accent hover:underline inline-flex items-center gap-0.5 font-mono text-[11px]"
                    >
                      <span>live</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-5 space-y-1.5">
              <h2 className="print-heading font-display text-[11px] font-bold tracking-wider text-ink uppercase border-b border-line pb-1">
                Initiative &amp; Interests
              </h2>
              <p className="print-muted text-[12px] text-ink-muted leading-snug">
                <strong className="text-ink">{NGO_DATA.name}:</strong> Founding early Seva core
                team (people, animals &amp; nature).
              </p>
              <p className="print-muted text-[12px] text-ink-muted leading-snug">
                <strong className="text-ink">Beyond Desk:</strong> Distance running (5K non-stop;
                training for 2027 Half Marathon), reading, Arch Linux &amp; stock markets.
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
