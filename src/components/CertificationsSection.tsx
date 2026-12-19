import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="04 · Certifications"
            title="Courses & Cloud Foundations"
            subtitle="Structured learning across machine learning fundamentals and AWS cloud architecture."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 85} className="flex">
              <SpotlightCard className="p-6 sm:p-7 w-full" contentClassName="justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/25 to-purple-700/15 text-violet-300">
                      <Award className="h-6 w-6" aria-hidden="true" />
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs uppercase tracking-wider text-violet-300/85 mb-2">
                    {cert.issuer}
                  </p>

                  <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {cert.focusArea}
                  </p>
                </div>

                {cert.credentialUrl ? (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-md"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <span className="font-mono text-[11px] text-slate-500">
                      Verification link not attached
                    </span>
                  </div>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
