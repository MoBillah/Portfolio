import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolioData';

interface ProjectShowcaseProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function EngineeringSchematic({
  diagramType,
}: {
  diagramType: ProjectCaseStudy['diagramType'];
}) {
  if (diagramType === 'solar') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-zinc-900/70 p-6 sm:p-7">
        <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>SOLAR THERMAL LOOP</span>
          <span className="tabular-nums">AUTOMATED AIRFLOW</span>
        </div>
        <svg
          viewBox="0 0 420 175"
          className="my-4 h-44 w-full"
          role="img"
          aria-label="Smart Solar Dehydrator schematic with solar collector, drying chamber sensors, and automated airflow control"
        >
          <rect x="14" y="52" width="104" height="66" rx="8" fill="#18181b" stroke="#3f3f46" />
          <line x1="28" y1="32" x2="46" y2="46" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="56" y1="26" x2="66" y2="46" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="84" y1="32" x2="88" y2="46" stroke="#818cf8" strokeWidth="1.5" />
          <text x="66" y="81" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="600">
            Solar Collector
          </text>
          <text x="66" y="99" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
            THERMAL INTAKE
          </text>

          <line x1="118" y1="85" x2="152" y2="85" stroke="#818cf8" strokeWidth="1.5" />
          <polygon points="152,81 160,85 152,89" fill="#818cf8" />

          <rect x="160" y="34" width="122" height="102" rx="8" fill="#18181b" stroke="#6366f1" />
          <text x="221" y="64" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="600">
            Drying Chamber
          </text>
          <rect x="174" y="76" width="94" height="22" rx="4" fill="#27272a" />
          <text x="221" y="90" textAnchor="middle" fill="#a5b4fc" fontSize="9" fontFamily="monospace">
            TEMP &amp; HUMIDITY
          </text>
          <text x="221" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
            MOISTURE LOGGING
          </text>

          <line x1="282" y1="85" x2="312" y2="85" stroke="#71717a" strokeWidth="1.5" />
          <polygon points="312,81 320,85 312,89" fill="#71717a" />

          <rect x="320" y="52" width="88" height="66" rx="8" fill="#18181b" stroke="#3f3f46" />
          <text x="364" y="81" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="600">
            Airflow Fan
          </text>
          <text x="364" y="99" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
            AUTO CONTROL
          </text>

          <path
            d="M 364 118 L 364 154 L 221 154 L 221 136"
            fill="none"
            stroke="#818cf8"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text x="292" y="168" textAnchor="middle" fill="#a5b4fc" fontSize="9" fontFamily="monospace">
            FEEDBACK REGULATION
          </text>
        </svg>
        <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>THERMAL PERFORMANCE</span>
          <span>MOISTURE REMOVAL DATA</span>
        </div>
      </div>
    );
  }

  if (diagramType === 'health') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-zinc-900/70 p-6">
        <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>BIOMEDICAL SENSING</span>
          <span className="tabular-nums">BPM · SpO₂</span>
        </div>
        <svg
          viewBox="0 0 380 165"
          className="my-4 h-40 w-full"
          role="img"
          aria-label="Smart Health Monitoring System diagram with HC-SR04 finger detection, MAX30102 optical sensor, and Arduino controller"
        >
          <rect x="12" y="20" width="112" height="46" rx="8" fill="#18181b" stroke="#3f3f46" />
          <text x="68" y="40" textAnchor="middle" fill="#fafafa" fontSize="10.5" fontWeight="600">
            HC-SR04
          </text>
          <text x="68" y="55" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
            FINGER DETECT
          </text>

          <rect x="12" y="96" width="112" height="46" rx="8" fill="#18181b" stroke="#3f3f46" />
          <text x="68" y="116" textAnchor="middle" fill="#fafafa" fontSize="10.5" fontWeight="600">
            MAX30102
          </text>
          <text x="68" y="131" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
            OPTICAL PPG (I²C)
          </text>

          <line x1="124" y1="43" x2="162" y2="82" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="124" y1="119" x2="162" y2="82" stroke="#818cf8" strokeWidth="1.5" />

          <rect x="162" y="50" width="106" height="64" rx="8" fill="#18181b" stroke="#6366f1" />
          <text x="215" y="79" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="600">
            Arduino MCU
          </text>
          <text x="215" y="97" textAnchor="middle" fill="#a5b4fc" fontSize="8.5" fontFamily="monospace">
            C CONTROL LOGIC
          </text>

          <line x1="268" y1="82" x2="290" y2="82" stroke="#71717a" strokeWidth="1.5" />

          <rect x="290" y="44" width="78" height="76" rx="8" fill="#18181b" stroke="#3f3f46" />
          <path
            d="M 298 86 L 308 86 L 314 66 L 320 96 L 326 76 L 332 86 L 360 86"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.75"
          />
          <text x="329" y="109" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
            HR &amp; SpO₂
          </text>
        </svg>
        <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>AUTO MEASUREMENT GATE</span>
          <span>REAL-TIME OUTPUT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-900/70 p-6">
      <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
        <span>MATLAB DSP LAB</span>
        <span className="tabular-nums">DFT · DTFT · Z-PLANE</span>
      </div>
      <svg
        viewBox="0 0 380 165"
        className="my-4 h-40 w-full"
        role="img"
        aria-label="Digital Signal Processing discrete-time stem sequence and frequency spectrum modeled in MATLAB"
      >
        <rect x="12" y="18" width="166" height="128" rx="8" fill="#18181b" stroke="#3f3f46" />
        <text x="24" y="36" fill="#fafafa" fontSize="9.5" fontWeight="600">
          Time Domain x[n]
        </text>
        <line x1="24" y1="98" x2="164" y2="98" stroke="#3f3f46" strokeWidth="1" />
        {[
          { x: 34, y: 74 },
          { x: 52, y: 56 },
          { x: 70, y: 68 },
          { x: 88, y: 118 },
          { x: 106, y: 124 },
          { x: 124, y: 76 },
          { x: 142, y: 58 },
          { x: 156, y: 82 },
        ].map((pt) => (
          <g key={pt.x}>
            <line x1={pt.x} y1="98" x2={pt.x} y2={pt.y} stroke="#818cf8" strokeWidth="1.5" />
            <circle cx={pt.x} cy={pt.y} r="2.75" fill="#818cf8" />
          </g>
        ))}

        <line x1="178" y1="82" x2="196" y2="82" stroke="#71717a" strokeWidth="1.5" />
        <polygon points="196,78 202,82 196,86" fill="#71717a" />

        <rect x="202" y="18" width="166" height="128" rx="8" fill="#18181b" stroke="#6366f1" />
        <text x="214" y="36" fill="#fafafa" fontSize="9.5" fontWeight="600">
          Spectrum |X(ω)|
        </text>
        <line x1="214" y1="124" x2="354" y2="124" stroke="#3f3f46" strokeWidth="1" />
        <path
          d="M 216 122 Q 236 120 248 76 Q 258 46 268 78 Q 280 120 298 122 Q 312 120 322 88 Q 332 64 342 94 L 352 122"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.8"
        />
        <text x="284" y="138" textAnchor="middle" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
          LTI RESPONSE &amp; Z-TRANSFORM
        </text>
      </svg>
      <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
        <span>DISCRETE-TIME SIGNALS</span>
        <span>TIME &amp; FREQUENCY</span>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectCaseStudy;
  onSelect: () => void;
}) {
  return (
    <article
      onClick={onSelect}
      className="glass-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-all duration-200 hover:border-indigo-500/40 sm:p-8"
    >
      <div>
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-mono tabular-nums text-indigo-400">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-zinc-200">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-indigo-400">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

        <p className="mt-5 font-mono text-xs text-zinc-500">
          {project.stack.join(' · ')}
        </p>
      </div>
    </article>
  );
}

export function ProjectShowcase({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: ProjectShowcaseProps) {
  const filteredProjects =
    activeCategory === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const countForCategory = (cat: ProjectCategory) =>
    cat === 'All Work'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section
      id="projects"
      className="border-t border-zinc-900 bg-zinc-950 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Engineering Projects.
          </h2>
        </div>

        {/* Centered Interactive Filter Tabs */}
        <div className="mb-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by engineering focus"
            className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-indigo-200' : 'text-zinc-500'
                    }`}
                  >
                    {countForCategory(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-[2rem] p-12 text-center">
            <p className="font-display text-lg font-medium text-white">
              No projects match this filter.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('All Work')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
