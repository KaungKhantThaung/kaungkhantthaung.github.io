import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          title="Education & Credentials"
          description="Academic grounding in Computer Science and Software Engineering alongside formal English degree studies."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {EDUCATION.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111820]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal-700/15 bg-teal-50 text-teal-700 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      !item.status.startsWith('Expected')
                        ? 'border-teal-700/20 bg-teal-50 text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-300'
                        : 'border-amber-600/25 bg-amber-50 text-amber-800 dark:border-amber-400/25 dark:bg-amber-950/40 dark:text-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-slate-900 dark:text-slate-50">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400">
                  {item.institution}
                </p>
                {item.partnerOrLocation ? (
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.partnerOrLocation}
                  </p>
                ) : null}
              </div>

              <p className="mt-4 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                {item.highlight}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
