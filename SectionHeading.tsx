import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: Props) {
  return (
    <div
      className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start'} ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-accent-400/60" />
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-300/80">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tighter-2 text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-xl text-base leading-relaxed text-white/50 sm:text-lg ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
