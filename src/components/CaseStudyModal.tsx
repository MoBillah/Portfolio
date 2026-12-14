import { ArrowLeft, ArrowRight, FileText, Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { EngineeringSchematic } from './ProjectShowcase';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  projects: ProjectCaseStudy[];
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenResume: () => void;
}

export function CaseStudyModal({
  project,
  projects,
  onClose,
  onSelectProject,
  onOpenResume,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const handleInquireClick = () => {
    onClose();
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6 lg:p-10 no-print"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-950/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-zinc-400 min-w-0">
            <span className="font-mono tabular-nums text-indigo-400">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-medium text-zinc-200">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {projects.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  aria-label="Previous project"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-900 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  aria-label="Next project"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-900 cursor-pointer whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project breakdown"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Case Study Body */}
        <div className="p-6 sm:p-10">
          <h2
            id="case-study-title"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
            <span>
              Role: <strong className="font-medium text-zinc-200">{project.role}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Scope:{' '}
              <strong className="font-medium text-zinc-200">{project.duration}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-indigo-300">{project.stack.join(' · ')}</span>
          </div>

          {/* Engineering Schematic Visual */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60">
            <EngineeringSchematic diagramType={project.diagramType} />
          </div>

          {/* Outcomes Row */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-900/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="p-5">
                <p className="font-mono text-xl font-medium text-indigo-300 sm:text-2xl">
                  {outcome.metric}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{outcome.label}</p>
                <p className="mt-0.5 text-xs text-zinc-400">{outcome.context}</p>
              </div>
            ))}
          </div>

          {/* Context & Problem */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Engineering Challenge
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Implementation Approach
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          {/* System Pipeline Flow */}
          <div className="mt-10 border-t border-zinc-800 pt-8">
            <h3 className="font-display text-lg font-semibold text-white">
              System Signal &amp; Control Flow
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.architectureFlow.map((node) => (
                <div
                  key={node.stage}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4"
                >
                  <p className="font-mono text-xs font-medium text-indigo-400 tabular-nums">
                    {node.stage}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-white">
                    {node.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Design Decisions */}
          <div className="mt-10 border-t border-zinc-800 pt-8">
            <h3 className="font-display text-lg font-semibold text-white">
              Key Design Considerations
            </h3>
            <div className="mt-4 space-y-4">
              {project.tradeoffs.map((item) => (
                <div
                  key={item.decision}
                  className="border-b border-zinc-800/80 pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm font-semibold text-zinc-100">{item.decision}</p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleInquireClick}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Discuss This Project</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                <span>View Full Resume</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-xl px-3 py-2 text-xs font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
            >
              Close (ESC)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
