import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';

export function Footer() {
  const emailHref = PORTFOLIO_PROFILE.contactEmail
    ? `mailto:${PORTFOLIO_PROFILE.contactEmail}`
    : 'mailto:?subject=Portfolio%20Inquiry%20for%20Vinoth%20Babu';

  return (
    <footer className="relative border-t border-white/10 bg-[#04060f]/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-200">
            Designed and Developed by <span className="text-violet-300 font-semibold">{PORTFOLIO_PROFILE.name}</span>
          </p>
          <p className="mt-1 font-mono text-xs text-slate-500">
            {PORTFOLIO_PROFILE.educationShort} · {PORTFOLIO_PROFILE.college}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            data-testid="footer-github"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            data-testid="footer-linkedin"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile (opens in a new tab)"
            data-testid="footer-leetcode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <LeetCodeIcon className="h-4 w-4" />
          </a>

          <a
            href={emailHref}
            aria-label="Send email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300 transition hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
