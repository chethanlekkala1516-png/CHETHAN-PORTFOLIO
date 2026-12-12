import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

/** Consistent editorial section header: index + eyebrow rule, oversized title. */
export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4" aria-hidden="true">
          <span className="font-display text-sm tracking-[0.35em] text-ice">{index}</span>
          <span className="h-px w-12 bg-gradient-to-r from-acc to-ice" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-muted">
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
