import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Hash,
  Maximize2,
  X,
} from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const MODAL_ANIMATION_MS = 240;

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  const openModal = useCallback((cert: CertificationItem) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setSelectedCert(cert);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setSelectedCert(null);
      return;
    }

    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setSelectedCert(null);
      closeTimeoutRef.current = null;
    }, MODAL_ANIMATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert, closeModal]);

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="04 · Certifications"
            title="Certificate"
            subtitle="Verified foundational learning in machine learning concepts and real-world applications."
          />
        </Reveal>

        <div
          className={`mx-auto ${
            CERTIFICATIONS.length === 1 ? 'max-w-4xl' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 85} className="flex">
              <button
                type="button"
                onClick={() => openModal(cert)}
                aria-haspopup="dialog"
                data-testid="certificate-card-trigger"
                className="group w-full text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060813]"
              >
                <SpotlightCard className="w-full border-violet-400/25 shadow-[0_24px_65px_-24px_rgba(124,58,237,0.28)]">
                  <div className="grid md:grid-cols-12 md:items-stretch">
                    {/* Left: Authentic Certificate Thumbnail Preview */}
                    {cert.previewImage ? (
                      <div className="relative md:col-span-6 flex items-center justify-center border-b border-white/10 md:border-b-0 md:border-r bg-[#070a18]/85 p-4 sm:p-5">
                        <div className="relative w-full aspect-[1579/1120] overflow-hidden rounded-xl border border-white/15 bg-white shadow-xl">
                          <img
                            src={cert.previewImage}
                            alt={`${cert.title} certificate from ${cert.issuer}`}
                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#060813]/0 opacity-0 transition-all duration-300 group-hover:bg-[#060813]/45 group-hover:opacity-100"
                          >
                            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/40 bg-[#060813]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                              <Maximize2 className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                              <span>View Full Certificate</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {/* Right: Certificate Metadata */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 ${
                        cert.previewImage ? 'md:col-span-6' : 'md:col-span-12'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/25 to-purple-700/15 text-violet-300">
                            <Award className="h-5 w-5" aria-hidden="true" />
                          </span>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {cert.status}
                          </span>
                        </div>

                        <p className="font-mono text-xs uppercase tracking-wider text-violet-300/90 mb-2">
                          {cert.issuer}
                        </p>

                        <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-white group-hover:text-violet-100 transition-colors">
                          {cert.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                          {cert.focusArea}
                        </p>

                        {cert.issuedDate || cert.certificateCode ? (
                          <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono text-slate-300">
                            {cert.issuedDate ? (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                                <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                                {cert.issuedDate}
                              </span>
                            ) : null}
                            {cert.certificateCode ? (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                                <Hash className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                                Code: {cert.certificateCode}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-violet-300 transition-colors group-hover:text-white">
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                          <span>Click to view certificate PDF</span>
                        </span>
                        {cert.credentialUrl ? (
                          <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        ) : null}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Responsive Full-Certificate PDF Lightbox Modal */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          data-testid="certificate-lightbox-backdrop"
          onClick={closeModal}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#03050d]/88 backdrop-blur-md p-2.5 sm:p-6 transition-opacity duration-200 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            data-testid="certificate-lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
            className={`relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-violet-400/30 bg-[#0b1024] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] transition-all duration-200 ease-out ${
              isVisible ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-3 opacity-0'
            }`}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080c1c] px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                  {selectedCert.issuer}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-white truncate"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {selectedCert.fileUrl ? (
                  <>
                    <a
                      href={selectedCert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="certificate-open-pdf"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-violet-400/50 hover:bg-violet-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                      <span className="hidden sm:inline">Open PDF</span>
                    </a>
                    <a
                      href={selectedCert.fileUrl}
                      download="ML_Certificate.pdf"
                      data-testid="certificate-download-pdf"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/35 bg-violet-600/25 px-3 py-2 text-xs font-semibold text-white transition hover:border-violet-400/70 hover:bg-violet-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  </>
                ) : null}

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  data-testid="certificate-modal-close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Body: Actual PDF Certificate without cropping */}
            <div className="flex flex-1 flex-col items-center justify-center overflow-auto bg-[#060914] p-2.5 sm:p-5">
              {selectedCert.fileUrl ? (
                <iframe
                  src={`${selectedCert.fileUrl}#view=Fit&navpanes=0`}
                  title={`${selectedCert.title} — ${selectedCert.issuer} PDF`}
                  data-testid="certificate-modal-pdf"
                  className="h-[68vh] sm:h-[76vh] w-full rounded-lg border border-white/10 bg-white shadow-2xl"
                />
              ) : null}
            </div>

            {/* Modal Footer Metadata */}
            {(selectedCert.issuedDate || selectedCert.certificateCode) ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#080c1c] px-4 py-2.5 sm:px-6 text-[11px] font-mono text-slate-400">
                <span>
                  {selectedCert.issuedDate ? `Issued: ${selectedCert.issuedDate}` : ''}
                </span>
                <span>
                  {selectedCert.certificateCode ? `Certificate code: ${selectedCert.certificateCode}` : ''}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
