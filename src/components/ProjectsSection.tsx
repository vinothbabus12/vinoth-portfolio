import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Info, Layers } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function ProjectsSection() {
  const [noticeMap, setNoticeMap] = useState<Record<string, 'github' | 'live' | null>>({});

  const toggleNotice = (projectId: string, kind: 'github' | 'live') => {
    setNoticeMap((prev) => ({
      ...prev,
      [projectId]: prev[projectId] === kind ? null : kind,
    }));
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 · Featured Projects"
            title="Selected Engineering Builds"
            subtitle="Practical projects spanning conversational AI, authenticated cloud file storage, and responsive web interfaces."
          />
        </Reveal>

        <div className="grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const activeNotice = noticeMap[project.id] ?? null;
            return (
              <Reveal key={project.id} delayMs={idx * 90} className="flex">
                <article className="w-full flex">
                  <SpotlightCard className="w-full" contentClassName="justify-between">
                    <div>
                      {/* Preview Image */}
                      <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-[#080d22]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1f] via-transparent to-transparent opacity-70"
                        />
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-violet-300/25 bg-[#060813]/80 px-3 py-1 text-[11px] font-mono text-violet-200 backdrop-blur-md">
                          <Layers className="h-3 w-3 text-violet-400" aria-hidden="true" />
                          {project.category}
                        </span>
                      </div>

                      {/* Project Content */}
                      <div className="p-6">
                        <h3 className="font-display text-xl font-bold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                          {project.description}
                        </p>

                        {/* Tech Tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="px-6 pb-6 pt-2">
                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-violet-600/20 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:border-violet-400/70 hover:bg-violet-600/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            <span>View on GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleNotice(project.id, 'github')}
                            aria-expanded={activeNotice === 'github'}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          >
                            <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
                            <span>View on GitHub</span>
                          </button>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:from-violet-500 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleNotice(project.id, 'live')}
                            aria-expanded={activeNotice === 'live'}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.02] px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-violet-400/35 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          >
                            <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                            <span>Live Demo</span>
                          </button>
                        )}
                      </div>

                      {activeNotice ? (
                        <div
                          role="status"
                          className="mt-3 flex items-start gap-2 rounded-xl border border-violet-400/25 bg-violet-950/60 p-3 text-xs text-slate-200"
                        >
                          <Info className="h-4 w-4 shrink-0 text-violet-300 mt-0.5" aria-hidden="true" />
                          <div>
                            {activeNotice === 'github' ? (
                              <p>
                                Direct repository URL has not been linked yet. Explore public repositories on{' '}
                                <a
                                  href={PORTFOLIO_PROFILE.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-violet-300 underline decoration-violet-400/60 hover:text-white"
                                >
                                  @{PORTFOLIO_PROFILE.githubHandle}
                                </a>
                                .
                              </p>
                            ) : (
                              <p>
                                Live demo URL has not been deployed or added yet for {project.title}.
                              </p>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </SpotlightCard>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Verified GitHub Profile CTA */}
        <Reveal delayMs={150}>
          <div className="mt-10 flex justify-center">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-6 py-3 text-sm font-medium text-violet-100 transition hover:border-violet-400/60 hover:bg-violet-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
              <span>Visit GitHub Profile (@{PORTFOLIO_PROFILE.githubHandle})</span>
              <ArrowUpRight
                className="h-4 w-4 text-violet-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
