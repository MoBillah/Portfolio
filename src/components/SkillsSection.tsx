import { Award, Cpu, Terminal, Zap } from 'lucide-react';
import { type MouseEvent } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS = [Terminal, Cpu, Zap, Award];

export function SkillsSection() {
  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -14;
    const rotateY = ((x - rect.width / 2) / rect.width) * 14;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`;
    card.style.transition = 'transform 0.1s ease';

    const glow = card.querySelector<HTMLDivElement>('.skill-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(99, 102, 241, 0.24) 0%, transparent 70%)`;
    }
  };

  const handleCardLeave = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    card.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
    const glow = card.querySelector<HTMLDivElement>('.skill-glow');
    if (glow) {
      glow.style.background = 'transparent';
    }
  };

  return (
    <section
      id="skills"
      className="border-t border-zinc-900 bg-zinc-950 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Stack &amp; Tools.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.category}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ transformStyle: 'preserve-3d' }}
                className="glass-card relative flex flex-col items-center overflow-hidden rounded-[2rem] p-7 text-center transition-colors duration-200 hover:border-indigo-500/40"
              >
                <div className="skill-glow pointer-events-none absolute inset-0 rounded-[2rem] transition-all duration-200" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-28 w-28 rounded-full bg-indigo-500/10 blur-[50px]"
                />

                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="relative z-10 mt-5 font-display text-lg font-semibold text-white">
                  {group.category}
                </h3>

                <ul className="relative z-10 mt-4 space-y-2 text-sm text-zinc-400">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
