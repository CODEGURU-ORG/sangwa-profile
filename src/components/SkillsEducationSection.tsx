import { GraduationCap, Languages } from 'lucide-react';
import { EDUCATION, LANGUAGES, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsEducationSection() {
  return (
    <section
      id="capabilities"
      className="py-20 border-t border-slate-200 dark:border-zinc-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
            03. Technical Capabilities & Background
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
            Core engineering stack, education, and languages
          </h2>
        </div>

        {/* 3-Column Technical Capabilities Matrix */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-zinc-50">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {group.description}
                </p>

                <dl className="mt-6 divide-y divide-slate-100 dark:divide-zinc-800/80 border-t border-slate-100 dark:border-zinc-800/80">
                  {group.items.map((item) => (
                    <div key={item.name} className="py-3">
                      <dt className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                        {item.name}
                      </dt>
                      <dd className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        {item.focus}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Languages Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Table */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                Education
              </h3>
            </div>

            <div className="mt-6 divide-y divide-slate-100 dark:divide-zinc-800/80">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-zinc-100">
                      {edu.award}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-zinc-400">
                      {edu.school}
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs text-slate-500 dark:text-zinc-400 shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Languages className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                Languages
              </h3>
            </div>

            <div className="mt-6 space-y-5">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900 dark:text-zinc-100">
                      {lang.name}
                    </span>
                    <span className="font-mono-tech text-xs text-slate-500 dark:text-zinc-400">
                      {lang.level}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-900 dark:bg-blue-500"
                      style={{ width: `${lang.ratio}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
