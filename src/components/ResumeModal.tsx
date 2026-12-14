import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  ACADEMIC_QUALIFICATIONS,
  EXPERIENCE,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Bar (hidden during print) */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <p className="text-xs font-medium text-zinc-500">
            Resume · {PORTFOLIO_PROFILE.name}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PORTFOLIO_PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumePdfUrl}
              download="S_M_Mohtasim_Billah_Resume.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Single-Page CV Surface matching Mohtasim_Billah_RESUME__413286b8.pdf */}
        <div id="printable-resume" className="p-8 text-zinc-900 sm:p-12">
          <header className="text-center">
            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
            >
              S. M. MOHTASIM BILLAH
            </h2>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-zinc-700">
              <span className="font-mono tabular-nums">{PORTFOLIO_PROFILE.phone}</span>
              <span aria-hidden="true">|</span>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="text-blue-700 underline underline-offset-2"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline underline-offset-2"
              >
                LinkedIn
              </a>
            </div>
          </header>

          {/* SUMMARY */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              SUMMARY
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-800">
              {PORTFOLIO_PROFILE.resumeObjective}
            </p>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              TECHNICAL SKILLS
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-800">
              {SKILL_GROUPS.slice(0, 3).map((group) => (
                <li key={group.category} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 rounded-full bg-zinc-800 shrink-0"
                  />
                  <span>
                    <strong className="font-semibold text-zinc-950">
                      {group.category}:
                    </strong>{' '}
                    {group.items.join(', ')}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* EDUCATION */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              EDUCATION
            </h3>
            <div className="mt-2.5 space-y-2.5 text-sm">
              {ACADEMIC_QUALIFICATIONS.map((edu, idx) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">
                      {idx === 0
                        ? edu.institute
                        : `${edu.institute}, Chattogram`}
                    </p>
                    <span className="font-mono text-xs font-semibold text-zinc-900 tabular-nums">
                      {edu.passingYear}
                    </span>
                  </div>
                  <p className="text-zinc-700">
                    {idx === 0
                      ? 'Bachelor of Science (B.Sc.) in Electrical and Electronic Engineering'
                      : idx === 1
                        ? 'Higher Secondary Certificate (H.S.C) in Science'
                        : 'Secondary School Certificate (S.S.C) in Science'}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* WORK EXPERIENCE */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              WORK EXPERIENCE
            </h3>
            <div className="mt-2.5 space-y-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <p className="font-semibold text-zinc-950">
                      {exp.role}, {exp.company}
                    </p>
                    <span className="font-mono text-xs font-semibold text-zinc-900 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-sm text-zinc-800">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-zinc-800 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              PROJECTS
            </h3>
            <div className="mt-2.5 space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="text-sm font-semibold text-zinc-950">{proj.title}</p>
                  <ul className="mt-1 space-y-1 text-sm text-zinc-800">
                    {proj.resumeBullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-zinc-800 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* PERSONAL QUALITIES */}
          <section className="mt-6">
            <h3 className="border-b border-zinc-900 pb-1 font-display text-xs font-bold tracking-wider text-zinc-950">
              PERSONAL QUALITIES
            </h3>
            <ul className="mt-2.5 space-y-1 text-sm text-zinc-800">
              {PORTFOLIO_PROFILE.personalQualities.map((quality) => (
                <li key={quality} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 rounded-full bg-zinc-800 shrink-0"
                  />
                  <span>{quality}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
