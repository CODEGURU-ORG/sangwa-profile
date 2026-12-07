import { ArrowUpRight, RotateCcw, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'fintech', label: 'Fintech & USSD' },
  { id: 'logistics', label: 'Logistics & Ports' },
  { id: 'enterprise', label: 'Enterprise Platforms' },
];

function ProjectSchematic({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'port':
      return (
        <svg viewBox="0 0 360 120" className="w-full h-28" aria-hidden="true">
          <rect
            x="12"
            y="18"
            width="92"
            height="42"
            rx="8"
            className="fill-white dark:fill-zinc-900 stroke-slate-200 dark:stroke-zinc-700"
          />
          <text x="24" y="36" className="text-[9px] fill-slate-400 dark:fill-zinc-500" style={{ fontFamily: 'var(--font-mono)' }}>
            MARINE
          </text>
          <text x="24" y="50" className="text-[11px] font-semibold fill-slate-900 dark:fill-zinc-100">
            Vessel Berth
          </text>

          <line x1="104" y1="39" x2="134" y2="39" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" />

          <rect
            x="134"
            y="18"
            width="92"
            height="42"
            rx="8"
            className="fill-blue-50/70 dark:fill-blue-950/30 stroke-blue-500/60"
          />
          <text x="146" y="36" className="text-[9px] fill-blue-600 dark:fill-blue-400" style={{ fontFamily: 'var(--font-mono)' }}>
            SPRING BOOT
          </text>
          <text x="146" y="50" className="text-[11px] font-semibold fill-slate-900 dark:fill-zinc-100">
            Cargo & Billing
          </text>

          <line x1="226" y1="39" x2="256" y2="39" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" />

          <rect
            x="256"
            y="18"
            width="92"
            height="42"
            rx="8"
            className="fill-white dark:fill-zinc-900 stroke-slate-200 dark:stroke-zinc-700"
          />
          <text x="268" y="36" className="text-[9px] fill-slate-400 dark:fill-zinc-500" style={{ fontFamily: 'var(--font-mono)' }}>
            DISPATCH
          </text>
          <text x="268" y="50" className="text-[11px] font-semibold fill-slate-900 dark:fill-zinc-100">
            Trucks & Exit
          </text>

          <rect
            x="76"
            y="76"
            width="208"
            height="28"
            rx="6"
            className="fill-slate-100 dark:fill-zinc-900 stroke-slate-200 dark:stroke-zinc-800"
          />
          <text x="92" y="94" className="text-[10px] fill-slate-600 dark:fill-zinc-300" style={{ fontFamily: 'var(--font-mono)' }}>
            MySQL Ledger · Warehouse & Invoices
          </text>
        </svg>
      );
    case 'ussd':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-900 dark:bg-[#0B0D11] p-3.5 font-mono-tech text-[11px] leading-relaxed text-zinc-200">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 pb-2 mb-2 border-b border-zinc-800">
            <span>USSD SESSION</span>
            <span className="text-blue-400">Interactive Demo Ready</span>
          </div>
          <p className="text-zinc-100">MAGERWA INVOICE PAY</p>
          <p className="text-zinc-400">1. Pay Cargo Invoice</p>
          <p className="text-zinc-400">2. Reconcile with Bank</p>
        </div>
      );
    case 'sql':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300 space-y-1">
          <p className="text-blue-700 dark:text-blue-400">SELECT border_post, SUM(revenue)</p>
          <p>FROM cargo_consolidated</p>
          <p className="text-slate-500 dark:text-zinc-500">USE INDEX (idx_post_period)</p>
        </div>
      );
    case 'codegen':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300 space-y-1">
          <p className="text-slate-500 dark:text-zinc-500">modules/</p>
          <p className="pl-3">├─ api-standards-generator</p>
          <p className="pl-3 text-blue-700 dark:text-blue-400">├─ spring-boot-scaffold</p>
          <p className="pl-3">└─ react-ui-templates</p>
        </div>
      );
    case 'parts':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300 flex items-center justify-between">
          <span>OEM SKU · Categorized Search</span>
          <span className="text-blue-700 dark:text-blue-400">NextJS + Java</span>
        </div>
      );
    case 'queue':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300 flex items-center justify-between">
          <span>Counter #04 · Incoming → Served</span>
          <span className="text-blue-700 dark:text-blue-400">Clocked SLA</span>
        </div>
      );
    case 'vet':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-900 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-zinc-300 flex items-center justify-between">
          <span>USSD Civic Alert → Vet Dispatch</span>
          <span className="text-blue-400">Interactive Demo</span>
        </div>
      );
    case 'budget':
      return (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0B0D11] p-3 font-mono-tech text-[11px] text-slate-700 dark:text-zinc-300 flex items-center justify-between">
          <span>Project Ledger · Materials & Site</span>
          <span className="text-slate-500 dark:text-zinc-400">PHP / MySQL</span>
        </div>
      );
  }
}

function UssdInteractiveSimulator({ project }: { project: ProjectItem }) {
  const flow = project.ussdFlow;
  const [stepIdx, setStepIdx] = useState(0);

  if (!flow || flow.length === 0) return null;

  const current = flow[stepIdx];
  const isFinal = stepIdx === flow.length - 1;

  return (
    <div className="mt-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-950 p-5 text-zinc-100">
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
          <Smartphone className="w-4 h-4 text-blue-400" />
          <span>Interactive USSD Session Simulator</span>
        </div>
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart
        </button>
      </div>

      <pre className="mt-4 font-mono-tech text-xs sm:text-sm leading-relaxed whitespace-pre-wrap text-zinc-100 bg-zinc-900/90 border border-zinc-800 rounded-lg p-4">
        {current.screen}
      </pre>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-tech text-xs text-zinc-400">
          Step {stepIdx + 1} of {flow.length}
        </span>

        {!isFinal ? (
          <div className="flex flex-wrap items-center gap-2">
            {current.options ? (
              current.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStepIdx((prev) => Math.min(prev + 1, flow.length - 1))}
                  className="px-3.5 py-1.5 text-xs font-mono-tech font-medium rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                >
                  Reply {opt}
                </button>
              ))
            ) : (
              <button
                type="button"
                onClick={() => setStepIdx((prev) => Math.min(prev + 1, flow.length - 1))}
                className="px-3.5 py-1.5 text-xs font-mono-tech font-medium rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              >
                Send &ldquo;{current.inputHint ?? 'Continue'}&rdquo;
              </button>
            )}
          </div>
        ) : (
          <span className="text-xs font-medium text-blue-400">
            Transaction Flow Complete
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="py-20 border-t border-slate-200 dark:border-zinc-800/80">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
              02. Selected Systems & Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              Engineered platforms in fintech, ports, and enterprise reporting
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 shadow-xs'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const isFeatured = filter === 'all' && project.featured;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className={`group text-left flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 hover:border-blue-500/60 dark:hover:border-blue-500/50 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isFeatured ? 'lg:col-span-2' : 'col-span-1'
                }`}
              >
                <div className="w-full">
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-zinc-400">
                    <span className="truncate">
                      {project.categoryLabel} · {project.organization}
                    </span>
                    <span className="font-mono-tech shrink-0">{project.year}</span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 mt-1 text-slate-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {project.summary}
                  </p>

                  <div className="mt-5">
                    <ProjectSchematic type={project.visualType} />
                  </div>
                </div>

                <div className="w-full mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs text-slate-500 dark:text-zinc-400 truncate">
                    {project.stack.join(' · ')}
                  </span>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 shrink-0">
                    Inspect
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {activeProject.categoryLabel} · {activeProject.organization} ·{' '}
                  <span className="font-mono-tech">{activeProject.year}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-zinc-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300">
              {activeProject.summary}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/70 dark:border-zinc-800">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Measured Outcome
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-zinc-100">
                {activeProject.impact}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-slate-900 dark:text-zinc-100 tracking-wide">
                Architecture & Implementation Notes
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeProject.architectureNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300"
                  >
                    <span className="font-mono-tech text-xs text-slate-400 dark:text-zinc-500 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProject.ussdFlow && (
              <UssdInteractiveSimulator project={activeProject} />
            )}

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono-tech text-slate-600 dark:text-zinc-400">
                Technologies: {activeProject.stack.join(' · ')}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-zinc-800 text-white hover:bg-blue-600 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
