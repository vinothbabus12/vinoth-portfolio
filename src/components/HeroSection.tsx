import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Cpu,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';
import { NeuralBackground } from './NeuralBackground';
import { ResumeDownloadLink } from './ResumeDownloadLink';

const AI_FOCUS_PILLARS = [
  {
    icon: Brain,
    title: 'Applied AI & LLMs',
    summary: 'Gemini AI, Machine Learning, NLP, Transformers, and RAG fundamentals.',
  },
  {
    icon: Layers,
    title: 'AI Web Applications',
    summary: 'End-to-end interfaces built with Python, FastAPI, React, and Firebase.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Foundation',
    summary: 'B.Tech Information Technology · Rathinam Technical Campus (Third Year).',
  },
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = PORTFOLIO_PROFILE.heroRoles;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayedRole(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex % roles.length];
    let timeoutId: number;

    if (!isDeleting && displayedRole.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
      }, 65);
    } else if (!isDeleting && displayedRole.length === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedRole.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, displayedRole.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedRole, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background grid + animated neural canvas + radial violet auras */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-65" aria-hidden="true" />
      <NeuralBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[26rem] w-[26rem] rounded-full bg-indigo-600/20 blur-[130px] animate-float-slow"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Professional AI Engineer Introduction & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-violet-200 backdrop-blur-md mb-6">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>B.Tech IT Student · Rathinam Technical Campus</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-violet-300 tracking-wide mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-gradient-violet">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-3.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {PORTFOLIO_PROFILE.roleTitle}
            </p>

            <div
              className="mt-2.5 flex items-center gap-2.5 font-mono text-xs sm:text-sm text-violet-300 min-h-[1.5rem]"
              aria-live="polite"
            >
              <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" aria-hidden="true" />
              <span className="text-violet-200/95">{displayedRole || roles[0]}</span>
              <span
                className="inline-block h-3.5 w-0.5 bg-violet-400 animate-blink-cursor"
                aria-hidden="true"
              />
            </div>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/95 border-l-2 border-violet-500/60 pl-4">
              {PORTFOLIO_PROFILE.heroTagline}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-10px_rgba(124,58,237,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <span>View My Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <ResumeDownloadLink
                dataTestId="hero-resume-download"
                className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/70 hover:bg-violet-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Download Resume</span>
              </ResumeDownloadLink>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 mr-1">
                Connect
              </span>

              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                data-testid="hero-github"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                data-testid="hero-linkedin"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile (opens in a new tab)"
                data-testid="hero-leetcode"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <LeetCodeIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Executive AI Engineer Overview Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative max-w-full">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-violet-500/30 via-purple-500/10 to-indigo-500/30 blur-xl opacity-75"
              />
              <div className="relative overflow-hidden rounded-3xl glass-panel border border-violet-400/25 p-6 sm:p-7 shadow-2xl">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-600/30 via-purple-700/20 to-indigo-900/40 text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.3)]">
                      <Cpu className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                        AI Focus Profile
                      </span>
                      <h2 className="font-display text-lg font-bold text-white">
                        Intelligent Systems Track
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Focus Pillars */}
                <div className="mt-5 space-y-3.5">
                  {AI_FOCUS_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.title}
                        className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-all duration-200 hover:border-violet-400/40 hover:bg-violet-500/10"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-violet-300 transition-colors group-hover:text-violet-100">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-semibold text-white">
                            {pillar.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                            {pillar.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Real Featured Project Anchor */}
                <a
                  href="#projects"
                  className="group mt-5 flex items-center justify-between gap-3 rounded-2xl border border-violet-400/30 bg-gradient-to-r from-violet-600/20 to-purple-600/15 px-4 py-3.5 transition-all duration-200 hover:border-violet-400/60 hover:from-violet-600/30 hover:to-purple-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                      Featured Build
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold text-white">
                      SpeakMate AI · Voice Practice Assistant
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-violet-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                {/* Status Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Open to AI &amp; ML Internships
                  </span>
                  <span>{PORTFOLIO_PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
