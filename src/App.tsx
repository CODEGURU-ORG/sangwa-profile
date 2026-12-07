import { ArrowDownRight, FileText, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import ArchitectureExplorer from './components/ArchitectureExplorer';
import ContactSection from './components/ContactSection';
import CvPreviewModal from './components/CvPreviewModal';
import ExperienceSection from './components/ExperienceSection';
import Header from './components/Header';
import ProjectsSection from './components/ProjectsSection';
import SkillsEducationSection from './components/SkillsEducationSection';
import { CV_PDF_PATH, PERSONAL_INFO } from './data/portfolioData';

const IMPACT_METRICS = [
  {
    value: '10+ Years',
    label: 'Java & Backend Engineering',
    detail: '2016 – 2026 production experience',
  },
  {
    value: '87%',
    label: 'Payment Experience Gain',
    detail: 'Magerwa bank portal integration',
  },
  {
    value: '8 Systems',
    label: 'Delivered Platforms',
    detail: 'Fintech, USSD, port & enterprise',
  },
  {
    value: '4 Languages',
    label: 'Cross-Team Fluency',
    detail: 'Kinyarwanda · English · French · German',
  },
];

const MARQUEE_ITEMS = [
  'Java & Spring Boot',
  'Microservices Architecture',
  'Airtel Rwanda MoMo & P2P',
  'Rubavu Port Operations',
  'USSD Payment Gateways',
  'SQL Query Optimization',
  'Docker & Kubernetes',
  'Linux Systems',
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs font-medium text-slate-600 dark:text-zinc-400">
                      {PERSONAL_INFO.location} · {PERSONAL_INFO.role}
                    </p>

                    <button
                      type="button"
                      onClick={() => setIsDark((prev) => !prev)}
                      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-slate-700 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
                    >
                      {isDark ? (
                        <>
                          <Sun className="w-3.5 h-3.5 text-amber-400" />
                          <span>Light</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5 text-slate-600" />
                          <span>Dark</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-zinc-50 text-balance">
                    Architecting resilient Java systems & fintech infrastructure.
                  </h1>

                  <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300 max-w-xl">
                    {PERSONAL_INFO.summary}
                  </p>
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-10 pt-8 border-t border-slate-200 dark:border-zinc-800/80 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap"
                  >
                    Explore Systems
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCvModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 bg-white dark:bg-[#11141A] hover:border-slate-400 dark:hover:border-zinc-500 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    View CV (PDF)
                  </button>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    GitHub Profile
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive System Architecture Blueprint */}
              <div className="lg:col-span-6">
                <ArchitectureExplorer />
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Row */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200 dark:border-zinc-800">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#11141A] p-5"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-zinc-200">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-[#0D1015] py-3.5 overflow-hidden"
        >
          <div className="animate-marquee text-xs font-mono-tech text-slate-500 dark:text-zinc-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center">
                <span className="px-4 whitespace-nowrap">{item}</span>
                <span className="text-slate-300 dark:text-zinc-700">·</span>
              </span>
            ))}
          </div>
        </div>

        <ExperienceSection />
        <ProjectsSection />
        <SkillsEducationSection />
        <ContactSection onOpenCvModal={() => setCvModalOpen(true)} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-[#0B0D11] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.name} · Kigali, Rwanda
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
            >
              Curriculum Vitae (PDF)
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
            >
              GitHub
            </a>
            <a
              href="#top"
              className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
            >
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <CvPreviewModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
