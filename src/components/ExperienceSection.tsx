import { Activity, Building2, Calendar, GraduationCap, MapPin } from 'lucide-react';
import {
  ACADEMIC_QUALIFICATIONS,
  EXPERIENCE,
} from '../data/portfolioData';

export function ExperienceSection() {

  return (
    <section
      id="experience"
      className="border-t border-zinc-900 bg-zinc-950 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Professional Journey.
          </h2>
        </div>

        {/* Work Experience Timeline */}
        <div className="space-y-12">
          {EXPERIENCE.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col gap-10 md:flex-row md:gap-12"
            >
              {/* Left Sticky Column with 3D Flip Emblem Card */}
              <div className="md:w-1/3">
                <div className="md:sticky md:top-24 space-y-6">
                  <div className="inline-block rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-4 py-2 font-mono text-xs font-medium text-indigo-300 tabular-nums">
                    {item.period}
                  </div>

                  {/* 3D Flip Card */}
                  <div
                    className="relative h-36 w-44"
                    style={{ perspective: '800px' }}
                  >
                    <div
                      className="relative h-full w-full transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(180deg)]"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {/* Front */}
                      <div
                        className="glass-card absolute inset-0 flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[1.75rem] p-5 text-center"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        <Activity
                          className="h-8 w-8 text-indigo-400"
                          aria-hidden="true"
                        />
                        <span className="font-display text-xs font-semibold text-zinc-200">
                          Evercare Hospital
                        </span>
                      </div>

                      {/* Back */}
                      <div
                        className="glass-card absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[1.75rem] border border-indigo-500/40 bg-indigo-600/15 p-4 text-center"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                      >
                        <p className="font-display text-xs font-semibold text-white">
                          {item.company}
                        </p>
                        <p className="text-[11px] font-medium text-indigo-300">
                          {item.role}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-zinc-400">
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Role Details */}
              <div className="border-t border-zinc-800/80 pt-6 md:w-2/3 md:border-t-0 md:border-l md:border-zinc-800/80 md:pt-0 md:pl-10">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <Building2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-lg font-semibold text-indigo-400">
                  {item.company}
                </p>

                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Academic Qualifications (Equal Full-Width Cards) */}
        <div className="mt-20 space-y-6">
          {ACADEMIC_QUALIFICATIONS.map((edu, idx) => {
            const kicker =
              idx === 0
                ? 'Undergraduate Academic Core'
                : idx === 1
                  ? 'Higher Secondary Qualification'
                  : 'Secondary School Qualification';
            const locationText =
              idx === 0 ? 'Dhaka,Bangladesh' : 'Chattogram, Bangladesh';

            return (
              <div
                key={edu.id}
                className="glass-card relative overflow-hidden rounded-[2.5rem] p-8 transition-colors duration-300 hover:border-indigo-500/35 sm:p-10"
              >
                <div className="flex flex-col items-center gap-8 md:flex-row">
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-indigo-500/25 bg-zinc-900 text-indigo-400 shadow-lg">
                    <GraduationCap className="h-11 w-11" aria-hidden="true" />
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <p className="font-mono text-xs font-medium text-indigo-400">
                      {kicker}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {edu.institute}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-indigo-300 sm:text-lg">
                      {edu.program} · {edu.details}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-400 md:justify-start">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        <span>{locationText}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        <span>Passing Year: {edu.passingYear}</span>
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
