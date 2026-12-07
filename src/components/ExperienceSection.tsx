import { ArrowUpRight, Briefcase, ChevronRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const [viewMode, setViewMode] = useState<'interactive' | 'timeline'>('interactive');

  const activeRole =
    EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  return (
    <section id="experience" className="py-20 border-t border-slate-200 dark:border-zinc-800/80">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
              01. Career History
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              A decade building production systems across Rwanda
            </h2>
          </div>

          {/* Interactive View Switcher */}
          <div
            role="group"
            aria-label="Experience view mode"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900 self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                viewMode === 'interactive'
                  ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 shadow-xs'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
              }`}
            >
              Interactive Brief
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                viewMode === 'timeline'
                  ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 shadow-xs'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
              }`}
            >
              Full Timeline
            </button>
          </div>
        </div>

        {viewMode === 'interactive' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Role Selector Rail */}
            <div
              role="tablist"
              aria-label="Work experience roles"
              className="lg:col-span-5 divide-y divide-slate-200 dark:divide-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-[#11141A] overflow-hidden"
            >
              {EXPERIENCES.map((exp, idx) => {
                const isSelected = exp.id === selectedId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(exp.id)}
                    className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-600 ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-zinc-800 text-white'
                        : 'hover:bg-slate-50 dark:hover:bg-zinc-900/70 text-slate-900 dark:text-zinc-100'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-mono-tech">
                        <span
                          className={
                            isSelected
                              ? 'text-blue-300'
                              : 'text-slate-400 dark:text-zinc-500'
                          }
                        >
                          0{idx + 1}
                        </span>
                        <span aria-hidden="true" className="opacity-40">
                          ·
                        </span>
                        <span
                          className={`truncate ${
                            isSelected
                              ? 'text-slate-300 dark:text-zinc-300'
                              : 'text-slate-500 dark:text-zinc-400'
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base font-semibold truncate">
                        {exp.company} — {exp.location}
                      </p>
                      <p
                        className={`mt-0.5 text-xs truncate ${
                          isSelected
                            ? 'text-slate-300 dark:text-zinc-300'
                            : 'text-slate-500 dark:text-zinc-400'
                        }`}
                      >
                        {exp.focus}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'text-blue-300 translate-x-0.5'
                          : 'text-slate-400 dark:text-zinc-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Engineering Brief */}
            <div
              role="tabpanel"
              className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400">
                  <Briefcase className="w-3.5 h-3.5" />
                  {activeRole.role}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {activeRole.location}, Rwanda
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech">{activeRole.period}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50">
                {activeRole.company}
              </h3>
              <p className="mt-1.5 font-editorial text-lg text-slate-600 dark:text-zinc-300">
                {activeRole.focus}
              </p>

              <div className="mt-7 pt-6 border-t border-slate-100 dark:border-zinc-800 space-y-4">
                {activeRole.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <span className="mt-1 font-mono-tech text-xs text-slate-400 dark:text-zinc-500 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-700 dark:text-zinc-300">
                      {item.title && (
                        <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                          {item.title}:{' '}
                        </strong>
                      )}
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tech text-slate-600 dark:text-zinc-400">
                  <span className="font-sans font-medium text-slate-500 dark:text-zinc-500 mr-1">
                    Stack:
                  </span>
                  {activeRole.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-300 dark:text-zinc-700">
                          /
                        </span>
                      )}
                      <span className="text-slate-800 dark:text-zinc-200">{tech}</span>
                    </span>
                  ))}
                </div>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  Related Projects <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Full Timeline Stacked Mode */
          <div className="divide-y divide-slate-200 dark:divide-zinc-800 border-y border-slate-200 dark:border-zinc-800">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono-tech text-xs text-slate-500 dark:text-zinc-400">
                    {exp.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                    {exp.company} — {exp.location}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {exp.role}
                  </p>
                  <p className="mt-3 text-xs font-mono-tech text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {exp.stack.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <p className="font-editorial text-base text-slate-800 dark:text-zinc-200">
                    {exp.focus}
                  </p>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-zinc-600 shrink-0" />
                        <span>
                          {item.title && (
                            <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                              {item.title}:{' '}
                            </strong>
                          )}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
