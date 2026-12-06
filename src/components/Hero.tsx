import { ArrowRight, FileText, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { getResumeHref } from '../utils/links';

const PROFILE_LEDGER = [
  { label: 'Current Domain', value: 'Core Banking & Financial Systems' },
  { label: 'Core Stack', value: 'Java · Spring Boot · Angular · PostgreSQL' },
  { label: 'Key Engineering', value: 'JSONB Dynamic Forms · Multi-Schema · Reporting' },
  { label: 'Credentials', value: 'B.Sc. (Hons) CS (UK) · B.A. English (2027)' },
  { label: 'Active Growth', value: 'React + TypeScript Architecture' },
];

export function Hero() {
  const resumeHref = getResumeHref(PROFILE.resumeFileName);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] dark:text-slate-50">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-teal-700 sm:text-base dark:text-teal-400">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.tagline}
            </p>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                Get in Touch
              </a>

              {resumeHref ? (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-transparent px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-teal-400"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume PDF
                </a>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                Production Core Banking Experience
              </span>
            </div>
          </div>

          <aside
            aria-label="Engineering summary"
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-[#111820]/90">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <span className="font-mono text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Developer Snapshot
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  MIT · 10 mos
                </span>
              </div>

              <dl className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
                {PROFILE_LEDGER.map((row) => (
                  <div key={row.label} className="py-3 first:pt-1 last:pb-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
