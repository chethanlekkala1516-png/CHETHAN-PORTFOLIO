import { Award, FilePlus2, GraduationCap, Trophy, Users } from 'lucide-react';
import { achievements } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

const PLACEHOLDER_SLOTS = [
  { icon: Award, label: 'Certification', hint: 'Add image path + issuer in portfolio.ts' },
  { icon: Trophy, label: 'Hackathon', hint: 'Add event + outcome when verified' },
  { icon: GraduationCap, label: 'Academic', hint: 'Add workshop / course record here' },
];

/**
 * Achievement gallery — renders real entries from data/portfolio.ts.
 * Until verified certificates exist it shows an honest, designed empty state.
 */
export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden py-28 md:py-36" aria-label="Achievements and certifications">
      <div className="pointer-events-none absolute right-0 top-0 h-[380px] w-[380px] rounded-full bg-ice/[0.05] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Achievements & Certifications"
          title={
            <>
              EARNED, <span className="gradient-text">NOT INVENTED</span>
            </>
          }
          description="This gallery will only ever show verified certificates, hackathon results and academic achievements — added with their real documents."
        />

        {achievements.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <Reveal key={item.title}>
                <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/70 transition-colors hover:border-acc/40" data-hover>
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={`${item.title} certificate preview`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-acc/25 to-ice/10" aria-hidden="true">
                      <Award size={48} className="text-ice" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="font-display text-lg font-bold text-primary">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {item.issuer} · {item.year}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <>
            <Reveal>
              <div className="glass relative overflow-hidden rounded-[2rem] px-7 py-12 text-center sm:px-12">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-acc/15 blur-[80px]" aria-hidden="true" />
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-acc/30 to-ice/15 text-ice">
                  <Users size={28} aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 font-display text-2xl font-bold text-primary sm:text-3xl">
                  The first entry is still being earned.
                </h3>
                <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-muted">
                  No placeholder awards, no fictional trophies. When a certificate, hackathon result or academic
                  achievement is real and documented, it will appear here — with its evidence.
                </p>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {PLACEHOLDER_SLOTS.map((slot, i) => (
                <Reveal key={slot.label} delay={0.08 * i}>
                  <div className="flex h-full flex-col items-center rounded-3xl border border-dashed border-white/15 px-6 py-8 text-center">
                    <slot.icon size={24} className="text-muted" aria-hidden="true" />
                    <p className="mt-4 font-display font-semibold text-primary">{slot.label}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                      <FilePlus2 size={12} aria-hidden="true" /> {slot.hint}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
