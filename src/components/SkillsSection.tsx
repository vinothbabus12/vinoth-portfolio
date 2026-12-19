import { useState } from 'react';
import { Brain, Code2, Database, Globe, Sparkles } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS = {
  programming: Code2,
  web: Globe,
  'ai-ml': Brain,
  'tools-db': Database,
} as const;

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="02 · Technical Skills"
            title="Languages, Frameworks & AI Stack"
            subtitle="Core technologies I work with across software engineering, web backends, and machine learning fundamentals."
          />
        </Reveal>

        {/* Interactive Category Filter Tabs */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="mb-10 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-400/35 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === group.id
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-400/35 hover:text-white'
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Skill Category Cards */}
        <div
          className={`grid gap-6 ${
            visibleGroups.length === 1 ? 'max-w-2xl mx-auto' : 'md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id as keyof typeof CATEGORY_ICONS] ?? Sparkles;
            return (
              <Reveal key={group.id} delayMs={idx * 75} className="flex">
                <SpotlightCard className="p-6 sm:p-7 w-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br ${group.accent} text-violet-200`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-400">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-violet-400 transition-transform duration-200 group-hover:scale-125"
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                        {skill.highlight ? (
                          <span className="rounded-md border border-violet-400/35 bg-violet-500/20 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet-200">
                            {skill.highlight}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
