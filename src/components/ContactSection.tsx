import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    mode: 'backend' | 'mailto';
    mailtoHref?: string;
    draftText?: string;
    message: string;
  } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const buildMailtoDetails = () => {
    const recipient = PORTFOLIO_PROFILE.contactEmail.trim();
    const subjectLine = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const bodyText = [
      `Name: ${form.name.trim()}`,
      `Reply Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`;

    return {
      mailtoHref,
      draftText: `Subject: ${subjectLine}\n\n${bodyText}`,
    };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitFeedback(null);

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Only submit over HTTP if a real backend / form endpoint is explicitly configured.
    if (PORTFOLIO_PROFILE.formEndpoint) {
      try {
        setSubmitting(true);
        const response = await fetch(PORTFOLIO_PROFILE.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            subject: form.subject.trim() || 'Portfolio Contact',
            message,
          }),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        setSubmitFeedback({
          mode: 'backend',
          message: 'Your message has been delivered via the configured contact service.',
        });
        setForm(INITIAL_FORM);
      } catch {
        setError('Could not reach the configured email service. Please try the mailto draft below.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Working mailto fallback (no fake success claims)
    const { mailtoHref, draftText } = buildMailtoDetails();
    window.location.href = mailtoHref;

    setSubmitFeedback({
      mode: 'mailto',
      mailtoHref,
      draftText,
      message:
        'Your default email client was triggered with a pre-filled draft (mailto fallback). Because no backend email API is configured, please complete sending from your email app or copy the draft below.',
    });
  };

  const handleCopyDraft = async () => {
    if (!submitFeedback?.draftText) return;
    try {
      await navigator.clipboard.writeText(submitFeedback.draftText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="07 · Contact"
            title="Let's Connect"
            subtitle="Open to AI & Machine Learning internships, collaborative projects, and learning opportunities."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details & Profiles */}
          <Reveal className="lg:col-span-5 flex">
            <SpotlightCard className="p-6 sm:p-8 w-full" contentClassName="justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Get in touch
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  Whether you are hiring for internships, exploring project collaborations, or connecting around AI &amp; software development, feel free to reach out.
                </p>

                <div className="mt-8 space-y-4">
                  {/* Location */}
                  <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                        Location
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-white">
                        {PORTFOLIO_PROFILE.location}
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <a
                    href={`tel:${PORTFOLIO_PROFILE.phone}`}
                    data-testid="contact-phone"
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-400/45 hover:bg-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-white group-hover:text-violet-200">
                        {PORTFOLIO_PROFILE.phone}
                      </span>
                    </div>
                  </a>

                  {/* GitHub */}
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-400/45 hover:bg-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                        <Github className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                          GitHub Profile
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-white group-hover:text-violet-200">
                          github.com/{PORTFOLIO_PROFILE.githubHandle}
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-slate-400 transition group-hover:text-violet-300"
                      aria-hidden="true"
                    />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-linkedin"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-400/45 hover:bg-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                        <Linkedin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                          LinkedIn Profile
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-white group-hover:text-violet-200">
                          linkedin.com/{PORTFOLIO_PROFILE.linkedinHandle}
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-violet-300"
                      aria-hidden="true"
                    />
                  </a>

                  {/* LeetCode */}
                  <a
                    href={PORTFOLIO_PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-leetcode"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-400/45 hover:bg-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                        <LeetCodeIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                          LeetCode Profile
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-white group-hover:text-violet-200">
                          leetcode.com/u/{PORTFOLIO_PROFILE.leetcodeHandle}
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-violet-300"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Email */}
                  <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                        Email Dispatch
                      </span>
                      {PORTFOLIO_PROFILE.contactEmail ? (
                        <a
                          href={`mailto:${PORTFOLIO_PROFILE.contactEmail}`}
                          className="mt-0.5 block text-sm font-medium text-violet-200 hover:text-white underline decoration-violet-400/40"
                        >
                          {PORTFOLIO_PROFILE.contactEmail}
                        </a>
                      ) : (
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-300">
                          Uses your system&apos;s mail client (<code className="font-mono text-violet-300">mailto:</code> fallback) when you compose a message.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delayMs={90} className="lg:col-span-7 flex">
            <SpotlightCard className="p-6 sm:p-8 w-full">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Name <span className="text-violet-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/15 bg-[#060813]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email Address <span className="text-violet-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/15 bg-[#060813]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Internship inquiry / Project collaboration"
                    className="w-full rounded-xl border border-white/15 bg-[#060813]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Message <span className="text-violet-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share details about the role, project, or question..."
                    className="w-full resize-y rounded-xl border border-white/15 bg-[#060813]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>

                {error ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-950/50 p-3.5 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                ) : null}

                {submitFeedback ? (
                  <div
                    role="status"
                    className="rounded-xl border border-violet-400/35 bg-violet-950/50 p-4 text-xs sm:text-sm text-violet-100 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="h-4 w-4 shrink-0 text-violet-300 mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">{submitFeedback.message}</p>
                    </div>
                    {submitFeedback.mode === 'mailto' && submitFeedback.mailtoHref ? (
                      <div className="flex flex-wrap items-center gap-2.5 pl-6">
                        <a
                          href={submitFeedback.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/40 bg-violet-600/30 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-600/50"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.12]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    {PORTFOLIO_PROFILE.formEndpoint
                      ? 'Submits directly via configured contact endpoint.'
                      : 'No backend configured — opens a ready-to-send email draft via mailto.'}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Sending...'
                        : PORTFOLIO_PROFILE.formEndpoint
                          ? 'Send Message'
                          : 'Compose Email Draft'}
                    </span>
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
