import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Send, ArrowUpRight, Loader2, CheckCircle2, Copy } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { MagneticButton } from './MagneticButton';
import { profileConfig } from '../data/portfolio';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'opening' | 'opened'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a subject for your inquiry.';
    if (!values.message.trim()) next.message = 'Please write a short message about your project.';
    return next;
  };

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('opening');

    const mailSubject = `${form.subject.trim()} — from ${form.name.trim()}`;
    const mailBody = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    const mailtoUrl = `mailto:${profileConfig.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

    window.setTimeout(() => {
      window.location.href = mailtoUrl;
      setStatus('opened');
    }, 220);
  };

  const handleCopy = async () => {
    const summary = `To: ${profileConfig.email}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-12 sm:py-16 bg-[#090910]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 mb-3">
              Contact
            </span>

            <h2 className="text-heading-lg font-bold text-[#F6F4FA] tracking-tight">
              Get in Touch
            </h2>

            <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#A7A4BA]">
              Open to creative collaborations, branding &amp; UI/UX commissions, and full-time or
              freelance design opportunities worldwide.
            </p>

            <div className="mt-6 space-y-3.5">
              <ContactCard
                icon={<Mail className="w-4 h-4 text-[#ff8a3d]" />}
                label="Email"
                value={profileConfig.email}
                href={`mailto:${profileConfig.email}`}
              />
              <ContactCard
                icon={<Phone className="w-4 h-4 text-[#ff8a3d]" />}
                label="Phone"
                value={profileConfig.phoneDisplay}
                href={profileConfig.phoneHref}
              />
              <ContactCard
                icon={<MessageCircle className="w-4 h-4 text-[#ff8a3d]" />}
                label="WhatsApp"
                value={profileConfig.whatsappDisplay}
                href={profileConfig.whatsappHref}
                external
              />
            </div>

            <div className="mt-7">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#A7A4BA] mb-3">
                Connect Online
              </div>
              <SocialLinks variant="light" />
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#13131d] rounded-[26px] border border-white/10 p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.3)] space-y-4 sm:space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[#F6F4FA] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-[14px] border px-4 py-3 text-[14px] text-[#F6F4FA] bg-white/5 focus:outline-none focus:border-[#ff4f6e]/60 transition-colors ${
                      errors.name ? 'border-red-400' : 'border-white/10'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-[12px] text-red-400 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[#F6F4FA] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-[14px] border px-4 py-3 text-[14px] text-[#F6F4FA] bg-white/5 focus:outline-none focus:border-[#ff4f6e]/60 transition-colors ${
                      errors.email ? 'border-red-400' : 'border-white/10'
                    }`}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-[12px] text-red-400 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-[#F6F4FA] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-[14px] border px-4 py-3 text-[14px] text-[#F6F4FA] bg-white/5 focus:outline-none focus:border-[#ff4f6e]/60 transition-colors ${
                    errors.subject ? 'border-red-400' : 'border-white/10'
                  }`}
                  placeholder="Brand identity, UI/UX project, or campaign creative"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="text-[12px] text-red-400 mt-1">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[#F6F4FA] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full rounded-[14px] border px-4 py-3 text-[14px] text-[#F6F4FA] bg-white/5 focus:outline-none focus:border-[#ff4f6e]/60 transition-colors resize-none ${
                    errors.message ? 'border-red-400' : 'border-white/10'
                  }`}
                  placeholder="Share your timeline, goals, or creative requirements..."
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-[12px] text-red-400 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 bg-gradient-accent text-[#17110a] rounded-full px-6 py-3 text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {status === 'opening' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{status === 'opening' ? 'Preparing Email…' : 'Send Message'}</span>
                </MagneticButton>

                {status === 'opened' ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#ff8a3d]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Draft opened in your email app for {profileConfig.email}.</span>
                    </p>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#F6F4FA] bg-white/8 hover:bg-white/15 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer"
                    >
                      {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                    </button>
                  </div>
                ) : (
                  <p className="text-[12px] text-[#A7A4BA]">
                    Sends directly via your email client to {profileConfig.email}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}> = ({ icon, label, value, href, external }) => (
  <a
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    className="group flex items-center justify-between gap-3 p-4 rounded-[18px] bg-[#13131d] border border-white/10 hover:border-[#ff4f6e]/40 hover:shadow-[0_8px_22px_rgba(255,79,110,0.1)] transition-all"
  >
    <div className="flex items-center gap-3.5 min-w-0">
      <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11.5px] font-medium text-[#A7A4BA]">{label}</div>
        <div className="text-[14px] font-bold text-[#F6F4FA] truncate">{value}</div>
      </div>
    </div>
    <ArrowUpRight className="w-4 h-4 text-[#A7A4BA] group-hover:text-[#ff8a3d] shrink-0 transition-colors" />
  </a>
);
