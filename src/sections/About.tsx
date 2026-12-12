import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { about, journey, profile } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { scrollToId } from '../lib/scroll';

/**
 * Owner portrait (src/data/portfolio.ts → profile.photo).
 * Renders only once the file exists in public/ — hides itself gracefully otherwise.
 */
function ProfilePhoto() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <Reveal delay={0.06}>
      <figure className="group relative mb-6 overflow-hidden rounded-3xl border border-white/10" data-hover>
        <img
          src={profile.photo}
          srcSet="/profile-400.jpg 400w, /profile.jpg 800w"
          sizes="(min-width: 1024px) 480px, 90vw"
          loading="lazy"
          decoding="async"
          alt={profile.photoAlt}
          className="aspect-[4/3] w-full object-cover object-top grayscale-[35%] transition-all duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
          onError={() => setVisible(false)}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <figcaption className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
          <span>
            <span className="block font-display text-lg font-bold text-primary">{profile.fullName}</span>
            <span className="block text-[11px] uppercase tracking-[0.25em] text-ice">{profile.brand}.</span>
          </span>
          <span className="rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur">
            {profile.batch}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 md:py-36" aria-label="About Chethan">
      <div
        className="pointer-events-none absolute -right-40 top-0 select-none font-sora text-[10rem] font-extrabold leading-none text-outline opacity-[0.07] lg:text-[16rem]"
        aria-hidden="true"
      >
        ABOUT
      </div>
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-acc/10 blur-[130px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              {about.headlineTop}{' '}
              <span className="gradient-text">{about.headlineAccent}</span>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Editorial copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xl font-light leading-relaxed text-primary sm:text-2xl">
                {about.paragraphs[0]}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 leading-relaxed text-muted md:text-lg">{about.paragraphs[1]}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-7 leading-relaxed text-muted md:text-lg">{about.paragraphs[2]}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-2.5" aria-label="Technical interests">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-primary transition-colors hover:border-acc/50"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Timeline preview */}
            <Reveal delay={0.3}>
              <div className="mt-14">
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="h-px flex-1 bg-gradient-to-r from-acc/60 to-transparent" />
                  <Sparkles size={14} className="text-ice" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                    The journey so far
                  </span>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {journey.slice(0, 3).map((m) => (
                    <div key={m.step}>
                      <p className="font-display text-sm font-bold text-ice">{m.step}</p>
                      <p className="mt-2 text-sm font-semibold text-primary">{m.title}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{m.tag}</p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId('journey')}
                  className="group mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-ice transition-colors hover:text-primary"
                >
                  VIEW THE FULL JOURNEY
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Facts + currently */}
          <div className="lg:col-span-5">
            <ProfilePhoto />
            <Reveal delay={0.12}>
              <div className="glass rounded-3xl p-7 sm:p-9">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.35em] text-muted">At a glance</h3>
                <dl className="mt-6 space-y-5">
                  {about.facts.map((fact) => (
                    <div key={fact.label} className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] pb-4 last:border-0 last:pb-0">
                      <dt className="shrink-0 text-xs uppercase tracking-[0.2em] text-muted">{fact.label}</dt>
                      <dd className="text-right text-sm font-medium text-primary">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 rounded-3xl border border-acc/25 bg-gradient-to-br from-acc/[0.09] to-ice/[0.05] p-7 sm:p-9">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.35em] text-muted">Currently</h3>
                <ul className="mt-5 space-y-4">
                  {about.currently.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-primary/90">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-ice" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-6 rounded-3xl border border-ice/25 bg-gradient-to-br from-ice/[0.07] to-acc/[0.05] p-7 sm:p-9">
                <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-muted">
                  <Compass size={14} className="text-acc" aria-hidden="true" />
                  Development goals
                </h3>
                <ul className="mt-5 space-y-4">
                  {about.goals.map((goal) => (
                    <li key={goal} className="flex gap-3 text-sm leading-relaxed text-primary/90">
                      <ArrowRight size={16} className="mt-0.5 shrink-0 text-acc" aria-hidden="true" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
