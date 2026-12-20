import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function ProjectsSection() {
  const featuredProject = PROJECTS[0];

  if (!featuredProject) {
    return null;
  }

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 · Featured Project"
            title="Featured Engineering Build"
            subtitle="An interactive AI-powered web application designed to help users practice and improve their spoken English."
          />
        </Reveal>

        <Reveal delayMs={80}>
          <article className="mx-auto max-w-6xl">
            <SpotlightCard className="w-full border-violet-400/25 shadow-[0_24px_70px_-24px_rgba(124,58,237,0.3)]">
              <div className="grid lg:grid-cols-12 lg:items-center">
                {/* Preview Image Column */}
                <div className="relative lg:col-span-7 flex items-center justify-center border-b border-white/10 lg:border-b-0 lg:border-r bg-[#070a18]/80 p-4 sm:p-6 lg:p-7">
                  <div className="relative w-full aspect-video overflow-hidden rounded-xl border border-violet-400/20 bg-[#080d22] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Project Details Column */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9 h-full">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-violet-200 mb-4">
                      <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                      <span>Featured Project</span>
                    </div>

                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300/90">
                      {featuredProject.category}
                    </p>

                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                      {featuredProject.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                        Technologies Used
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {featuredProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-violet-400/25 bg-violet-500/12 px-3 py-1.5 font-mono text-xs font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Primary Action: Live Demo */}
                  <div className="mt-8 pt-6 border-t border-white/10">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="speakmate-live-demo"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-10px_rgba(124,58,237,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 hover:shadow-[0_16px_40px_-10px_rgba(139,92,246,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                    >
                      <ExternalLink
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>Live Demo</span>
                    </a>
                    <p className="mt-3 text-center font-mono text-[11px] text-slate-400 break-all">
                      speak-mate-d4f2d.web.app
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </article>
        </Reveal>

        {/* Verified GitHub Profile CTA */}
        <Reveal delayMs={140}>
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
