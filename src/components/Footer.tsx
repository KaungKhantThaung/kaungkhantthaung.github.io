import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-8 dark:border-slate-800/80 dark:bg-[#0B0F14]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          © {year} {PROFILE.name}. Built with React, TypeScript & Tailwind CSS.
        </p>
        <a
          href="#top"
          className="font-mono font-medium text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
