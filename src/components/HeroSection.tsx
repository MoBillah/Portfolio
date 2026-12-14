import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
    el.style.transition = 'transform 0.1s ease';
  };

  const handlePortraitLeave = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-zinc-950 pt-14 pb-24 lg:pt-20 lg:pb-32"
    >
      {/* Subtle atmospheric indigo background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-indigo-600/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Bold Split Name + Objective + CTAs */}
          <div className="lg:col-span-7">
            <p className="font-mono text-sm font-medium tracking-wide text-indigo-400 sm:text-base">
              {PORTFOLIO_PROFILE.heroKicker}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-tight text-white">
              <span className="block">S. M. MOHTASIM</span>
              <span className="block bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                BILLAH
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PORTFOLIO_PROFILE.heroLead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(79,70,229,0.35)] transition-all duration-150 hover:bg-indigo-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                <span>Hire Me</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-7 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-zinc-700 hover:bg-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D-Tilt Portrait Frame */}
          <div className="lg:col-span-5">
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="group relative mx-auto max-w-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-indigo-500/15 blur-[80px] transition-opacity duration-300 group-hover:opacity-90"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] border border-zinc-800/80 bg-zinc-900/40 p-3 shadow-2xl transition-colors duration-300 group-hover:border-indigo-500/40">
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-[#5b7683]">
                  {!imgError ? (
                    <img
                      src={PORTFOLIO_PROFILE.portraitImage}
                      alt={PORTFOLIO_PROFILE.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-end bg-zinc-900 p-8">
                      <p className="font-display text-2xl font-semibold text-white">
                        {PORTFOLIO_PROFILE.name}
                      </p>
                      <p className="mt-1 text-sm text-zinc-400">
                        {PORTFOLIO_PROFILE.role}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
