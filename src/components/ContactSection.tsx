import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE_CONFIG } from '../data/portfolio';
import { ContactCanvas3D } from './ContactCanvas3D';
import { MagneticButton } from './MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitted(true);
    // Construct mailto draft for real email delivery when clicked
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Shalini,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    );
    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:${PROFILE_CONFIG.social.email}?subject=${subject}&body=${body}`;
    mailtoLink.click();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#080D25] text-[#F7F4ED] pt-24 pb-12 sm:pt-32 overflow-hidden"
    >
      {/* Subtle 3D Motion Backdrop */}
      <ContactCanvas3D />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Invitation & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DCEBFA]/70">
                Contact
              </p>

              <h2 className="mt-4 font-editorial text-[clamp(2.85rem,5.6vw,5rem)] font-medium leading-[1.01] text-[#F7F4ED]">
                Have an idea <em className="italic font-normal text-[#DCEBFA]">worth</em>{' '}
                building?
              </h2>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#DCEBFA]/78">
                Let&apos;s create something intelligent, meaningful, and impactful together.
              </p>

              {/* Direct Email Card */}
              <div className="mt-10 border-t border-[#DCEBFA]/14 pt-8 space-y-6">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DCEBFA]/55">
                    Direct Email
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE_CONFIG.social.email}`}
                      className="inline-flex items-center gap-2.5 font-editorial text-2xl sm:text-3xl text-[#F7F4ED] hover:text-[#DCEBFA] transition-colors"
                    >
                      <Mail className="h-5 w-5 text-[#315DAD]" />
                      <span>{PROFILE_CONFIG.social.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA]/22 bg-[#101A38] px-3.5 py-1.5 text-xs text-[#DCEBFA] hover:border-[#DCEBFA] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Configurable Social Profiles */}
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DCEBFA]/55">
                    Connect Online
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={PROFILE_CONFIG.social.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/25 bg-[#101A38]/85 px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:border-[#F7F4ED] hover:bg-[#315DAD]"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>

                    <a
                      href={PROFILE_CONFIG.social.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/25 bg-[#101A38]/85 px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:border-[#F7F4ED] hover:bg-[#315DAD]"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-[32px] bg-[#101A38]/92 p-7 sm:p-10 border border-[#DCEBFA]/15 shadow-[0_28px_80px_rgba(3,6,20,0.45)]">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCEBFA] text-[#080D25]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F7F4ED]">
                    Message prepared for Shalini.
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#DCEBFA]/78">
                    Thank you, {form.name}. Your email client has been opened with your inquiry addressed to{' '}
                    <span className="text-[#F7F4ED] font-medium">
                      {PROFILE_CONFIG.social.email}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', message: '' });
                      setErrors({});
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-[#DCEBFA]/30 px-6 py-2.5 text-xs font-medium text-[#F7F4ED] hover:bg-[#315DAD] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-[0.08em] uppercase text-[#DCEBFA]/80"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-xl border border-[#DCEBFA]/20 bg-[#080D25] px-4 py-3.5 text-sm text-[#F7F4ED] placeholder:text-[#DCEBFA]/38 focus:border-[#DCEBFA] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F1EBDD]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-[0.08em] uppercase text-[#DCEBFA]/80"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full rounded-xl border border-[#DCEBFA]/20 bg-[#080D25] px-4 py-3.5 text-sm text-[#F7F4ED] placeholder:text-[#DCEBFA]/38 focus:border-[#DCEBFA] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F1EBDD]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-[0.08em] uppercase text-[#DCEBFA]/80"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell me about the project, opportunity, or collaboration..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full resize-none rounded-xl border border-[#DCEBFA]/20 bg-[#080D25] px-4 py-3.5 text-sm text-[#F7F4ED] placeholder:text-[#DCEBFA]/38 focus:border-[#DCEBFA] focus:outline-none transition-colors"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F1EBDD]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <MagneticButton
                      type="submit"
                      className="w-full sm:w-auto rounded-full bg-[#F7F4ED] px-8 py-3.5 text-sm font-semibold text-[#080D25] transition-colors hover:bg-[#DCEBFA] gap-2.5"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Clean Editorial Footer Navigation */}
        <div className="mt-24 border-t border-[#DCEBFA]/12 pt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#DCEBFA]/62">
            <span className="font-editorial text-lg tracking-[0.12em] text-[#F7F4ED] mr-2">
              {PROFILE_CONFIG.brand}
            </span>
            <span>© {new Date().getFullYear()} {PROFILE_CONFIG.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>Software Engineering &amp; AI/ML</span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="text-xs text-[#DCEBFA]/68 hover:text-[#F7F4ED] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCEBFA]/24 text-[#F7F4ED] hover:bg-[#101A38] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
