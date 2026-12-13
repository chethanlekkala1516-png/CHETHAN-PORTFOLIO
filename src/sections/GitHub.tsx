import { useEffect, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { githubRepos, profile, socials } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

interface GithubStats {
  followers: number;
  publicRepos: number;
}

const USERNAME = 'chethanlekkala1516-png';

/**
 * GitHub presence — profile card plus the two verified public repositories.
 * Follower/repo counts are fetched live from the GitHub API and rendered
 * only when the request succeeds (never fabricated, no placeholder digits).
 */
export function GitHub() {
  const [stats, setStats] = useState<GithubStats | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${USERNAME}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { followers?: unknown; public_repos?: unknown }) => {
        if (typeof data.followers === 'number' && typeof data.public_repos === 'number') {
          setStats({ followers: data.followers, publicRepos: data.public_repos });
        }
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="relative overflow-hidden py-28 md:py-36" aria-label="GitHub">
      <div
        className="pointer-events-none absolute -left-40 top-10 select-none font-mono text-[9rem] font-extrabold leading-none text-outline opacity-[0.06] lg:text-[14rem]"
        aria-hidden="true"
      >
        GH
      </div>
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-acc/10 blur-[130px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="GitHub"
          title={
            <>
              CODE IN THE OPEN<span className="gradient-text">.</span>
            </>
          }
          description="Real repositories, public process — what is here is what I am actually building and learning from."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Profile card */}
          <Reveal className="lg:col-span-4">
            <div className="glass flex h-full flex-col rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-4">
                <img
                  src={`https://github.com/${USERNAME}.png?size=160`}
                  alt={`${profile.fullName} on GitHub`}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 shrink-0 rounded-2xl ring-1 ring-white/15"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-bold text-primary">{profile.fullName}</p>
                  <p className="truncate font-mono text-xs text-muted">@{USERNAME}</p>
                </div>
              </div>

              {/* Live stats — reserved height avoids layout shift while loading */}
              <div className="mt-6 flex min-h-[3.25rem] items-start gap-8" aria-live="polite">
                {stats && (
                  <>
                    <div>
                      <p className="font-display text-2xl font-bold text-primary">{stats.publicRepos}</p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                        Public repos
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-primary">{stats.followers}</p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                        Followers
                      </p>
                    </div>
                  </>
                )}
              </div>

              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="group mt-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-bold tracking-[0.18em] text-primary transition-colors hover:border-acc/50 hover:bg-white/[0.08]"
                aria-label="Follow Chethan on GitHub (opens in a new tab)"
              >
                <Github size={16} aria-hidden="true" />
                FOLLOW ON GITHUB
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Verified repositories */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {githubRepos.map((repo, i) => (
              <Reveal key={repo.name} delay={0.08 + i * 0.08} className="h-full">
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ice/40 hover:bg-surface sm:p-8"
                  aria-label={`${repo.title} repository on GitHub (opens in a new tab)`}
                >
                  <p className="flex items-center justify-between gap-3">
                    <span className="truncate font-mono text-xs text-ice">{repo.name}</span>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice"
                      aria-hidden="true"
                    />
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-bold text-primary">{repo.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-primary/80">{repo.description}</p>
                  <p className="mt-5 border-t border-white/[0.08] pt-4 font-mono text-[11px] tracking-wide text-muted">
                    {repo.stack}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
