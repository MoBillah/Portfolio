interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-900 bg-zinc-950 py-16 no-print">
      <div
        aria-hidden="true"
        className="footer-grid-bg pointer-events-none absolute inset-0 opacity-[0.06]"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl font-bold tracking-tight text-white">
            S. M. MOHTASIM BILLAH
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-widest text-zinc-500">
            Electrical &amp; Electronic Engineer
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-zinc-400 md:justify-end">
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition-colors hover:text-white cursor-pointer"
          >
            Resume
          </button>
          <a href="#top" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
