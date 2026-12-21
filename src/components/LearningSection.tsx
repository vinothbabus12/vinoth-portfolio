import { useState } from 'react';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { LEARNING_ROADMAP } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function LearningSection() {
  const [selectedStep, setSelectedStep] = useState<string>(LEARNING_ROADMAP[0].step);

  return (
    <section id="learning" className="relative py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-purple-600/15 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="06 · Continuous Growth"
            title="What I'm Currently Learning"
            subtitle="My structured AI Engineer learning roadmap—moving from Python fundamentals to production LLM and RAG architectures."
          />
        </Reveal>

        {/* Interactive Roadmap Overview Path */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_ROADMAP.map((node, idx) => {
            const isSelected = selectedStep === node.step;
            return (
              <Reveal key={node.step} delayMs={idx * 60} className="flex">
                <button
                  type="button"
                  onClick={() => setSelectedStep(node.step)}
                  aria-pressed={isSelected}
                  className="text-left w-full flex focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-2xl"
                >
                  <SpotlightCard
                    className={`p-5 sm:p-6 w-full transition-all ${
                      isSelected
                        ? 'border-violet-400/60 bg-violet-950/35 shadow-[0_0_32px_rgba(124,58,237,0.22)]'
                        : ''
                    }`}
                    contentClassName="justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 font-mono text-xs font-bold text-violet-200">
                          {node.step}
                        </span>

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-violet-300/80">
                          {idx === LEARNING_ROADMAP.length - 1 ? (
                            <>
                              <Sparkles className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                              <span>Target Stack</span>
                            </>
                          ) : (
                            <>
                              <Layers className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                              <span>Stage {node.step}</span>
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-white">
                        {node.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                        {node.focus}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {node.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </button>
              </Reveal>
            );
          })}

          {/* 8th Summary Card balancing the 4x2 grid nicely on desktop */}
          <Reveal delayMs={LEARNING_ROADMAP.length * 60} className="flex">
            <SpotlightCard
              className="p-6 w-full border-violet-400/30 bg-gradient-to-br from-violet-900/25 via-[#0b1026]/90 to-indigo-950/35"
              contentClassName="justify-between"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/40 bg-violet-500/20 text-violet-200 mb-4">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  End-to-End AI Engineering Goal
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  Combining Python, FastAPI, and modern AI frameworks including PyTorch, Transformers, RAG, and Vector Databases to build reliable AI-powered applications.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/10 font-mono text-[11px] text-violet-300">
                Active Path · Step {selectedStep} Highlighted
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
