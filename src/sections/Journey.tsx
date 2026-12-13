import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Flag } from 'lucide-react';
import { journey } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="journey" className="relative overflow-hidden bg-coal/60 py-28 md:py-36" aria-label="Journey timeline">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[400px] w-[400px] rounded-full bg-acc/[0.08] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Interactive Journey"
          title={
            <>
              THE JOURNEY <span className="gradient-text">SO FAR</span>
            </>
          }
          description="Verified milestones only — no invented dates, no borrowed glory. Just the path from first curiosity to shipped projects."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Track + scroll progress */}
          <div className="absolute bottom-2 left-[27px] top-2 w-px bg-white/[0.09]" aria-hidden="true" />
          {!reduced && (
            <motion.div
              className="absolute bottom-2 left-[27px] top-2 w-px origin-top bg-gradient-to-b from-acc to-ice"
              style={{ scaleY: progress }}
              aria-hidden="true"
            />
          )}
          {reduced && (
            <div className="absolute bottom-2 left-[27px] top-2 w-px bg-gradient-to-b from-acc to-ice opacity-60" aria-hidden="true" />
          )}

          <ol ref={listRef} className="space-y-10 md:space-y-14">
            {journey.map((milestone, i) => (
              <li key={milestone.step} className="relative pl-16 md:pl-20">
                <span
                  className="absolute left-[16px] top-6 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-acc/60 bg-ink shadow-[0_0_16px_rgba(152,117,255,0.45)] md:left-[16px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ice" />
                </span>

                <Reveal delay={reduced ? 0 : Math.min(i * 0.05, 0.2)}>
                  <article className="group rounded-3xl border border-white/[0.08] bg-surface/60 p-6 transition-all duration-500 hover:border-acc/35 hover:bg-surface sm:p-8" data-hover>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <span className="font-mono text-4xl font-extrabold leading-none text-outline transition-opacity group-hover:opacity-80 sm:text-5xl" aria-hidden="true">
                        {milestone.step}
                      </span>
                      <span className="rounded-full border border-white/12 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                        {milestone.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-primary sm:text-2xl">{milestone.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted">{milestone.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}

            <li className="relative pl-16 md:pl-20">
              <span className="absolute left-[16px] top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-gradient-to-br from-acc to-ice text-ink" aria-hidden="true">
                <Flag size={11} />
              </span>
              <Reveal>
                <p className="pt-1 font-display text-lg font-semibold text-primary">
                  …and the next chapter is being written in code.
                </p>
              </Reveal>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
