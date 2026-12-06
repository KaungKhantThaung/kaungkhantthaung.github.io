import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { getResumeHref, isConfiguredUrl } from '../utils/links';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const resumeHref = getResumeHref(PROFILE.resumeFileName);
  const hasLinkedIn = isConfiguredUrl(PROFILE.linkedinUrl);
  const hasGitHub = isConfiguredUrl(PROFILE.githubUrl);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // Fallback when clipboard permissions are unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          title="Get in Touch"
          description="Open to technical discussions, international collaboration, and software engineering teams working with Java, Angular, React, or cross-platform products."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#111820]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 text-teal-700 dark:border-teal-400/20 dark:bg-teal-950/60 dark:text-teal-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                  Direct Email
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fastest way to reach me for interviews or technical discussions
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/90 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/70">
              <span className="break-all font-mono text-sm font-medium text-slate-800 dark:text-slate-200">
                {PROFILE.email}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-500 dark:hover:text-teal-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                >
                  Send Email
                </a>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Direct email works reliably without third-party form scripts. Feel free to reach out
              regarding full-time opportunities, contract work, or technical collaboration.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <a
              href={hasLinkedIn ? PROFILE.linkedinUrl : '#contact'}
              target={hasLinkedIn ? '_blank' : undefined}
              rel={hasLinkedIn ? 'noreferrer' : undefined}
              className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-colors hover:border-teal-600/40 dark:border-slate-800 dark:bg-[#111820] dark:hover:border-teal-500/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:bg-teal-950/60 dark:group-hover:text-teal-400">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                    LinkedIn
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {hasLinkedIn ? 'Connect & view career profile' : 'Profile link coming soon'}
                  </div>
                </div>
              </div>
              <ExternalLink
                className="h-4 w-4 text-slate-400 transition-colors group-hover:text-teal-700 dark:group-hover:text-teal-400"
                aria-hidden="true"
              />
            </a>

            <a
              href={hasGitHub ? PROFILE.githubUrl : '#contact'}
              target={hasGitHub ? '_blank' : undefined}
              rel={hasGitHub ? 'noreferrer' : undefined}
              className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-colors hover:border-teal-600/40 dark:border-slate-800 dark:bg-[#111820] dark:hover:border-teal-500/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:bg-teal-950/60 dark:group-hover:text-teal-400">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                    GitHub
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {hasGitHub ? 'Explore public repositories' : 'GitHub link coming soon'}
                  </div>
                </div>
              </div>
              <ExternalLink
                className="h-4 w-4 text-slate-400 transition-colors group-hover:text-teal-700 dark:group-hover:text-teal-400"
                aria-hidden="true"
              />
            </a>

            {resumeHref ? (
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-teal-700/25 bg-teal-50/60 p-5 shadow-sm transition-colors hover:border-teal-700/50 dark:border-teal-500/25 dark:bg-teal-950/30 dark:hover:border-teal-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                      Resume (PDF)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      Open or download full CV
                    </div>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 text-teal-700 dark:text-teal-400"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 dark:border-slate-700 dark:bg-[#111820]/60">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                      Resume (PDF)
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Available upon email request
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
