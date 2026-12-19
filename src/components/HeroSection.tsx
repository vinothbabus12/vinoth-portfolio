import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { NeuralBackground } from './NeuralBackground';
import { ResumeDownloadLink } from './ResumeDownloadLink';

type CodeTab = 'java' | 'ai';

const CODE_SNIPPETS: Record<
  CodeTab,
  {
    filename: string;
    languageLabel: string;
    lines: string[];
  }
> = {
  java: {
    filename: 'Developer.java',
    languageLabel: 'Java · Primary',
    lines: [
      'public class Developer {',
      '  String name = "Vinoth Babu";',
      '  String degree = "B.Tech IT";',
      '  String campus = "Rathinam Technical Campus";',
      '  String primaryLanguage = "Java";',
      '',
      '  String[] focus = {',
      '    "Artificial Intelligence",',
      '    "Software Engineering",',
      '    "Backend APIs"',
      '  };',
      '}',
    ],
  },
  ai: {
    filename: 'ai_roadmap.py',
    languageLabel: 'Python · AI Track',
    lines: [
      'learning_stack = [',
      '    "Python for AI",',
      '    "Machine Learning",',
      '    "Deep Learning (PyTorch)",',
      '    "NLP & Transformers",',
      '    "Large Language Models",',
      '    "RAG & Vector Databases",',
      ']',
      '',
      'projects = ["SpeakMate AI", "File House", "Tea Time"]',
      'goal = "Aspiring AI Engineer & Software Developer"',
    ],
  },
};

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<CodeTab>('java');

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
      }, 1900);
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

  const activeSnippet = CODE_SNIPPETS[activeTab];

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
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Primary Introduction & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-violet-200 backdrop-blur-md mb-6">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>Third-Year B.Tech IT · Rathinam Technical Campus</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-violet-300 tracking-wide mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.05] text-gradient-violet">
              VINOTH BABU
            </h1>

            {/* Explicit required roles line + live animated role cycler */}
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] sm:text-lg font-medium text-slate-200 tracking-wide">
              <span className="inline-flex items-center gap-2">
                <span>Aspiring AI Engineer</span>
                <span className="text-violet-400" aria-hidden="true">
                  |
                </span>
                <span>Java Developer</span>
              </span>
              <span className="hidden sm:inline text-violet-400" aria-hidden="true">
                |
              </span>
              <span>Software Developer</span>
            </p>

            <div
              className="mt-3 flex items-center gap-2.5 font-mono text-sm sm:text-base text-violet-300 min-h-[1.75rem]"
              aria-live="polite"
            >
              <Terminal className="h-4 w-4 shrink-0 text-purple-400" aria-hidden="true" />
              <span className="text-slate-400">&gt;</span>
              <span className="text-violet-200 font-medium">{displayedRole || roles[0]}</span>
              <span
                className="inline-block h-4 w-0.5 bg-violet-400 animate-blink-cursor"
                aria-hidden="true"
              />
            </div>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90 border-l-2 border-violet-500/60 pl-4">
              &ldquo;{PORTFOLIO_PROFILE.heroTagline}&rdquo;
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-10px_rgba(124,58,237,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <span>View My Projects</span>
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
            </div>
          </div>

          {/* Right Column: Interactive Developer Code & AI Architecture Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative max-w-full">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-violet-500/30 via-purple-500/10 to-indigo-500/30 blur-xl opacity-70"
              />
              <div className="relative overflow-hidden rounded-2xl glass-panel border border-violet-400/25 shadow-2xl">
                {/* IDE Top Window Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 sm:px-4 py-3">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>

                  {/* Interactive File Switcher */}
                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#060813]/80 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('java')}
                      className={`rounded-md px-2 sm:px-2.5 py-1 font-mono text-[11px] sm:text-xs transition ${
                        activeTab === 'java'
                          ? 'bg-violet-600/80 text-white shadow'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Developer.java
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('ai')}
                      className={`rounded-md px-2 sm:px-2.5 py-1 font-mono text-[11px] sm:text-xs transition ${
                        activeTab === 'ai'
                          ? 'bg-violet-600/80 text-white shadow'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      ai_roadmap.py
                    </button>
                  </div>
                </div>

                {/* Code Editor Canvas */}
                <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-6 overflow-x-auto bg-[#070a18]/75">
                  <div className="mb-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-violet-300">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeSnippet.filename}
                    </span>
                    <span className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-violet-200">
                      {activeSnippet.languageLabel}
                    </span>
                  </div>

                  <pre className="text-slate-200">
                    <code>
                      {activeSnippet.lines.map((line, index) => (
                        <div key={`${activeTab}-${index}`} className="flex">
                          <span className="mr-4 w-5 select-none text-right text-slate-600">
                            {index + 1}
                          </span>
                          <span className="whitespace-pre text-slate-200">
                            {line}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>

                {/* Bottom Status Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-[11px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Open to Internships &amp; AI/SWE Roles
                  </span>
                  <span className="text-slate-400">Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
