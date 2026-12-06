import { Database, Layers, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS = [Database, Layers, Terminal];

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          title="Technical Capabilities"
          description="Core backend, frontend, and cross-platform technologies alongside modern engineering practices."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];

            return (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111820]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 text-teal-700 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-slate-100 dark:divide-slate-800/80">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {skill.context}
                      </div>
                    </li>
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
