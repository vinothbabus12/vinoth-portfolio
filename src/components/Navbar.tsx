import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060813]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: VB monogram + Name */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 xl:gap-3 rounded-xl py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/35 bg-gradient-to-br from-violet-600/30 via-indigo-900/50 to-slate-950 font-display text-sm font-bold tracking-wider text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] transition-transform duration-300 group-hover:scale-105">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="font-display text-base font-semibold tracking-tight text-white">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="font-mono text-[11px] text-violet-300/80 hidden sm:block lg:hidden xl:block">
              Aspiring AI Engineer
            </span>
          </span>
        </a>

        {/* Center: Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 xl:px-2 py-1.5 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/80 to-purple-600/80 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Social icons + Resume Download CTA + Mobile button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              data-testid="navbar-github-desktop"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              data-testid="navbar-linkedin-desktop"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile (opens in a new tab)"
              data-testid="navbar-leetcode-desktop"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
          </div>

          <ResumeDownloadLink
            dataTestId="navbar-resume-desktop"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-violet-400/40 bg-gradient-to-r from-violet-600/90 to-purple-600/90 px-3.5 py-2 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden 2xl:inline">Download Resume</span>
            <span className="2xl:hidden">Resume</span>
          </ResumeDownloadLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-violet-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-white/10 bg-[#070a18]/95 backdrop-blur-2xl px-4 pb-6 pt-4 shadow-2xl"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-violet-600/25 text-white border border-violet-400/35'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                aria-label="GitHub profile (opens in a new tab)"
                data-testid="navbar-github-mobile"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
              >
                <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                aria-label="LinkedIn profile (opens in a new tab)"
                data-testid="navbar-linkedin-mobile"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                aria-label="LeetCode profile (opens in a new tab)"
                data-testid="navbar-leetcode-mobile"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
              >
                <LeetCodeIcon className="h-4 w-4 text-violet-300" />
                <span>LeetCode</span>
              </a>
            </div>
            <ResumeDownloadLink
              dataTestId="navbar-resume-mobile"
              onClick={handleNavClick}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </ResumeDownloadLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
