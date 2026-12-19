interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

/**
 * Consistent monospace-eyebrow + gradient heading header across all portfolio sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 sm:mb-14 ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-violet-300 mb-4 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
