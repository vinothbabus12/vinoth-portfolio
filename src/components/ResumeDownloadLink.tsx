import type { ReactNode } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ResumeDownloadLinkProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  dataTestId?: string;
}

/**
 * Shared accessible resume download link pointing to /Vinoth_Resume2.pdf
 * with an explicit download filename (Vinoth_Babu_Resume.pdf) for desktop and mobile browsers.
 */
export function ResumeDownloadLink({
  children,
  className = '',
  onClick,
  ariaLabel = 'Download Resume (PDF)',
  dataTestId,
}: ResumeDownloadLinkProps) {
  return (
    <a
      href={PORTFOLIO_PROFILE.resumeUrl}
      download={PORTFOLIO_PROFILE.resumeFilename}
      type="application/pdf"
      aria-label={ariaLabel}
      data-testid={dataTestId}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
