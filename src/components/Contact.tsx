import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROJECT_TYPE_OPTIONS, SITE_INFO } from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

interface ContactProps {
  preselectedProjectType: string;
}

interface FormState {
  fullName: string;
  email: string;
  projectType: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'mailto'; text: string; mailtoHref: string }
  | { type: 'error'; text: string };

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export const Contact: React.FC<ContactProps> = ({ preselectedProjectType }) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    projectType: PROJECT_TYPE_OPTIONS[0],
    message: '',
  });
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored cleanly if clipboard permission is unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${form.projectType} — ${form.fullName}`
    );
    const body = encodeURIComponent(
      `Hi Gowtham,\n\nName: ${form.fullName}\nEmail: ${form.email}\nProject Type: ${form.projectType}\n\nMessage:\n${form.message}\n`
    );
    return `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your full name, email address, and message before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address so I can reply to you.',
      });
      return;
    }

    // 1. Formspree integration if configured in .env
    if (FORMSPREE_ENDPOINT) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.fullName,
            email: form.email,
            projectType: form.projectType,
            message: form.message,
          }),
        });
        if (!res.ok) throw new Error('Form submission failed');
        setStatus({
          type: 'success',
          text: 'Thank you for reaching out! Your message has been sent successfully.',
        });
        setForm({
          fullName: '',
          email: '',
          projectType: PROJECT_TYPE_OPTIONS[0],
          message: '',
        });
      } catch {
        setStatus({
          type: 'error',
          text: 'Unable to send via the form endpoint right now. Please try emailing me directly below.',
        });
      }
      return;
    }

    // 2. Web3Forms integration if configured in .env
    if (WEB3FORMS_KEY) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: form.fullName,
            email: form.email,
            subject: `Portfolio Inquiry: ${form.projectType}`,
            message: form.message,
          }),
        });
        const data = await res.json();
        if (!data.success) throw new Error('Web3Forms failed');
        setStatus({
          type: 'success',
          text: 'Thank you for reaching out! Your message has been sent successfully.',
        });
        setForm({
          fullName: '',
          email: '',
          projectType: PROJECT_TYPE_OPTIONS[0],
          message: '',
        });
      } catch {
        setStatus({
          type: 'error',
          text: 'Unable to send via the form service right now. Please email me directly at gowthamraj77d@gmail.com.',
        });
      }
      return;
    }

    // 3. Honest zero-backend default: prepare a pre-filled email draft
    const mailtoHref = buildMailtoHref();
    setStatus({
      type: 'mailto',
      mailtoHref,
      text: `Your message is ready! Click below to open your email app addressed to ${SITE_INFO.email}.`,
    });
    window.location.href = mailtoHref;
  };

  const socialItems = [
    { label: 'GitHub', href: SITE_INFO.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: SITE_INFO.socials.linkedin, icon: LinkedInIcon },
    { label: 'Instagram', href: SITE_INFO.socials.instagram, icon: InstagramIcon },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ambient-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[460px] w-[460px] rounded-full bg-violet-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-8%] h-[420px] w-[420px] rounded-full bg-blue-600/16 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Centered / Left Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-violet-300">
            <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
            Get In Touch
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold tracking-[-0.028em] leading-[1.1] text-white">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">Amazing Together.</span>
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-zinc-400">
            Have an idea, business, or project in mind? Let&apos;s connect and turn your
            vision into a professional digital experience.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Secondary Uploaded Photo (Pointing Up) + Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Pointing Upwards Visual Stage */}
            <div className="group relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#14141a]/90 via-[#101014]/90 to-[#0a0a0d] pt-6 px-4 overflow-hidden flex justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-gradient-to-tr from-violet-600/30 to-blue-500/25 blur-[70px]"
              />
              <div className="absolute top-4 right-4 z-20 glass-card rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-violet-200 border border-violet-400/30">
                Open to Collaborations
              </div>
              <img
                src={SITE_INFO.images.contact}
                alt="Gowtham Raj smiling and pointing upward"
                width={864}
                height={951}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full max-w-[300px] sm:max-w-[330px] h-auto object-contain portrait-fade-bottom select-none transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_16px_38px_rgba(59,130,246,0.22)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/60 to-transparent z-20"
              />
            </div>

            {/* Editable Contact Info Cards */}
            <div className="space-y-3">
              {/* Email */}
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/[0.08] hover:border-violet-400/30 transition-colors">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 border border-violet-400/25 text-violet-300">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-semibold">
                      Email
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white truncate group-hover:text-violet-200 transition-colors">
                      {SITE_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-violet-400/40 transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/[0.08] hover:border-blue-400/30 transition-colors">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-semibold">
                      Phone
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white group-hover:text-blue-200 transition-colors">
                      {SITE_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-blue-400/40 transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <a
                href={SITE_INFO.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/[0.08] hover:border-indigo-400/35 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-semibold">
                      Location
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-white group-hover:text-indigo-200 transition-colors">
                      {SITE_INFO.locationLabel}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-zinc-500 group-hover:text-indigo-300 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-3 pt-1">
              {socialItems.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Connect on ${label}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-xs sm:text-sm font-medium text-zinc-300 hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-7 sm:p-10 border border-white/10 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Share a few details about your idea or inquiry.
                  </p>
                </div>
                <span className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-400/25 text-violet-300">
                  <Send className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-fullName"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-[#0b0b0f]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-[#0b0b0f]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="contact-projectType"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300"
                >
                  Project Type
                </label>
                <select
                  id="contact-projectType"
                  name="projectType"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-[#0b0b0f]/90 px-4 py-3.5 text-sm text-white transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/25 cursor-pointer"
                >
                  {PROJECT_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#111116] text-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project, goals, or how we can work together..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#0b0b0f]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                />
              </div>

              {/* Feedback Banner */}
              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 flex items-start gap-3 text-sm text-rose-200"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'mailto' && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-blue-400/35 bg-blue-500/10 p-4 text-sm text-blue-100 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-blue-300" aria-hidden="true" />
                    <span>{status.text}</span>
                  </div>
                  <a
                    href={status.mailtoHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-violet-200"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email App Manually</span>
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full btn-primary-glow px-8 py-3.5 text-sm sm:text-base font-semibold text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>

                <span className="text-xs text-zinc-500 leading-relaxed">
                  {FORMSPREE_ENDPOINT || WEB3FORMS_KEY
                    ? 'Direct form submission enabled.'
                    : 'Opens a pre-filled email draft directly (or add Formspree/Web3Forms key in .env).'}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
