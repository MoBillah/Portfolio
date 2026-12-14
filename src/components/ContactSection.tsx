import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone, Send, X } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

type InquiryTopic =
  | 'Graduate / Junior EEE Role'
  | 'Biomedical & Lab Systems'
  | 'Embedded / IoT Project'
  | 'General Inquiry';

const TOPICS: InquiryTopic[] = [
  'Graduate / Junior EEE Role',
  'Biomedical & Lab Systems',
  'Embedded / IoT Project',
  'General Inquiry',
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>('Graduate / Junior EEE Role');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message =
        'Please include at least 15 characters about your opportunity or project.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Graduate / Junior EEE Role');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
    `[${topic}] Inquiry from ${name || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-zinc-900 bg-zinc-950 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Bold Indigo CTA Card (matching Emon's signature #contact banner) */}
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-indigo-600 p-10 text-center shadow-[0_20px_80px_rgba(79,70,229,0.28)] sm:rounded-[3.5rem] sm:p-16 md:p-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-[100px] transition-transform duration-1000 group-hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-black/15 blur-[100px]"
          />

          {/* Subtle Floating Ambient Orbs */}
          <div
            aria-hidden="true"
            className="orb-float-1 pointer-events-none absolute top-[14%] left-[8%] h-14 w-14 rounded-full bg-white/10 blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="orb-float-2 pointer-events-none absolute right-[12%] bottom-[16%] h-20 w-20 rounded-full bg-white/10 blur-[1px]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-bold leading-none tracking-tight text-white sm:text-6xl md:text-7xl">
              Ready to <span className="block text-indigo-200/80">Collaborate?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/90 sm:text-xl">
              Eager to contribute technical knowledge in electrical circuits, embedded
              systems, biomedical equipment, and MATLAB modeling in the electrical and
              electronics industry.
            </p>

            {/* Primary Contact Action Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-indigo-700 shadow-xl transition-transform duration-150 hover:scale-[1.02] hover:bg-zinc-100 sm:w-auto whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.email}</span>
              </a>

              <a
                href={`tel:${PORTFOLIO_PROFILE.phone}`}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 px-7 py-3.5 font-mono text-sm font-bold text-white tabular-nums transition-transform duration-150 hover:scale-[1.02] hover:bg-zinc-900 sm:w-auto whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.phone}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                aria-expanded={showForm}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/25 bg-zinc-950/35 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-950/55 cursor-pointer"
              >
                {showForm ? (
                  <>
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hide Inquiry Form</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send a Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Validated Inquiry Form Panel */}
        {showForm && (
          <div className="glass-card mx-auto mt-8 max-w-3xl rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-4 text-left">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Inquiry prepared for {PORTFOLIO_PROFILE.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Thank you, <span className="font-medium text-white">{name}</span>. Your{' '}
                  <span className="font-medium text-white">{topic}</span> note is validated
                  and ready. Launch your mail client directly with the pre-filled message
                  below or send another note.
                </p>

                <div className="mt-5 space-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 text-xs text-zinc-300">
                  <p>
                    <strong className="text-white">From:</strong> {name} ({email})
                  </p>
                  <p>
                    <strong className="text-white">Topic:</strong> {topic}
                  </p>
                  <p className="pt-1 text-zinc-400">{message}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Engr. Rahman"
                      className={`mt-1.5 block w-full rounded-xl border bg-zinc-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-offset-0 focus:outline-indigo-500 ${
                        errors.name ? 'border-red-500' : 'border-zinc-800'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="recruiter@organization.com"
                      className={`mt-1.5 block w-full rounded-xl border bg-zinc-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-offset-0 focus:outline-indigo-500 ${
                        errors.email ? 'border-red-500' : 'border-zinc-800'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-zinc-300">
                    Inquiry Topic
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TOPICS.map((option) => {
                      const selected = topic === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTopic(option)}
                          className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            selected
                              ? 'border-indigo-500 bg-indigo-600/20 text-indigo-300'
                              : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share details regarding the engineering role, team, or project..."
                    className={`mt-1.5 block w-full rounded-xl border bg-zinc-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-offset-0 focus:outline-indigo-500 ${
                      errors.message ? 'border-red-500' : 'border-zinc-800'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-zinc-500">
                    Direct contact · {PORTFOLIO_PROFILE.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Prepare Message</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
