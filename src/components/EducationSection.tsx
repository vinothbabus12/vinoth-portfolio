import { Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="05 · Education"
            title="Academic Background"
            subtitle="Consistent academic progression leading to B.Tech Information Technology."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-400 via-purple-500/50 to-transparent"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 90}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 sm:-left-10 top-7 flex h-5 w-5 items-center justify-center rounded-full border ${
                      item.current
                        ? 'border-violet-300 bg-violet-500 shadow-[0_0_18px_rgba(139,92,246,0.9)]'
                        : 'border-violet-400/50 bg-[#0b1026]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.current ? 'bg-white' : 'bg-violet-400/70'
                      }`}
                    />
                  </span>

                  <SpotlightCard className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.period}
                          </span>
                          {item.current ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/35 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-200">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Pursuing
                            </span>
                          ) : null}
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                          <GraduationCap
                            className="h-5 w-5 shrink-0 text-violet-400"
                            aria-hidden="true"
                          />
                          <span>{item.degree}</span>
                        </h3>

                        <p className="mt-1 text-sm sm:text-base font-medium text-slate-300">
                          {item.institution}
                        </p>
                      </div>

                      {/* Score Badge */}
                      <div className="rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/20 to-indigo-900/30 px-4 py-2.5 text-right">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-violet-300">
                          {item.scoreLabel}
                        </span>
                        <span className="font-display text-2xl font-bold text-white">
                          {item.scoreValue}
                        </span>
                      </div>
                    </div>

                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-sm text-slate-400">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
