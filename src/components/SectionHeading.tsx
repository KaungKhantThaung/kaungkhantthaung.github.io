interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-center gap-3 text-xs font-medium tracking-wider uppercase font-mono text-teal-700 dark:text-teal-400">
        <span>{index}</span>
        <span className="h-px w-8 bg-teal-700/30 dark:bg-teal-400/30" aria-hidden="true" />
      </div>
      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
