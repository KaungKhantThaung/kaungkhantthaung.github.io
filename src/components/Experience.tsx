import { Briefcase, Lock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { formatExperiencePeriod } from '../utils/date';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          title="Work Experience"
          description="Professional software development experience across enterprise financial systems and reporting workflows."
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#111820]"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start dark:border-slate-800/80">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 text-teal-700 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-400">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-teal-700 dark:text-teal-400">
                      {exp.company}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {exp.domain} · {exp.location}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  {formatExperiencePeriod(
                    exp.startYear,
                    exp.startMonth,
                    exp.endYear,
                    exp.endMonth
                  )}
                </span>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                {exp.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {exp.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {exp.confidentialNote ? (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>{exp.confidentialNote}</span>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
