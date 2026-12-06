import { useState } from 'react';
import { ArrowUpRight, Code2, Lock } from 'lucide-react';
import { CASE_STUDIES, PROFILE } from '../data/portfolio';
import type { CaseStudy } from '../types/portfolio';
import { isConfiguredUrl } from '../utils/links';
import { CaseStudyModal } from './CaseStudyModal';
import { SectionHeading } from './SectionHeading';

export function SelectedWork() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="work"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          title="Selected Work & Case Studies"
          description="Public React architecture alongside a concise, NDA-safe overview of enterprise delivery. Select any card for details."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CASE_STUDIES.map((study) => {
            const hasValidRepo = study.repoUrl ? isConfiguredUrl(study.repoUrl) : false;

            return (
              <article
                key={study.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-md dark:border-slate-800 dark:bg-[#111820] dark:hover:border-teal-500/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      {study.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        study.isConfidential
                          ? 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                          : 'border-teal-700/20 bg-teal-50 text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-300'
                      }`}
                    >
                      {study.isConfidential ? (
                        <Lock className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Code2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      {study.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-teal-700 sm:text-xl dark:text-slate-50 dark:group-hover:text-teal-400">
                    {study.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {study.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200/90 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {hasValidRepo && study.repoUrl ? (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    >
                      GitHub Repo ↗
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        {isConfiguredUrl(PROFILE.githubUrl) ? (
          <div className="mt-8 flex justify-end">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400"
            >
              Follow upcoming public repositories on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}
