import { BookOpen, Brain, Compass, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_PILLARS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const PILLAR_ICONS = {
  education: GraduationCap,
  interests: Sparkles,
  'career-goal': Compass,
  mindset: BookOpen,
} as const;

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="01 · About Me"
            title="Driven by Curiosity for Applied AI"
            subtitle="Combining Information Technology foundations with a focused commitment to intelligent, user-friendly applications."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Bio Card */}
          <Reveal className="lg:col-span-5 flex">
            <SpotlightCard className="p-6 sm:p-8 w-full" contentClassName="justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs font-mono text-violet-300 mb-5">
                  <Brain className="h-4 w-4" aria-hidden="true" />
                  <span>AI Engineer Profile</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-4">
                  Building with purpose, learning without pause.
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {PORTFOLIO_PROFILE.aboutIntro}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <span className="block font-mono text-slate-400">Primary Focus</span>
                  <span className="mt-0.5 block text-sm font-semibold text-violet-200">
                    {PORTFOLIO_PROFILE.focusSummary}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <span className="block font-mono text-slate-400">Location</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-slate-100">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    {PORTFOLIO_PROFILE.location}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right 4 Pillar Cards */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Sparkles;
              return (
                <Reveal key={pillar.id} delayMs={idx * 80} className="flex">
                  <SpotlightCard className="p-6 w-full">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-600/25 to-purple-700/15 text-violet-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300/75">
                        {pillar.label}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
