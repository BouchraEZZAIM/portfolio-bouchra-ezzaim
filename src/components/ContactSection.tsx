import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section id="contact" className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-cyan-400">07. Contact</p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="text-sm text-slate-400">
            Reach out directly via email, LinkedIn, GitHub, or the validated contact form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 md:p-7 space-y-6">
            <div className="space-y-4">
              <div className="pb-4 border-b border-slate-800/80 space-y-1">
                <p className="text-xs font-mono text-slate-400">Professional Email</p>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="text-sm font-mono text-white hover:text-cyan-300 break-all transition-colors"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-cyan-400/50 rounded-lg transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-slate-400">Profiles</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 rounded-lg text-xs font-medium text-slate-200 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 rounded-lg text-xs font-medium text-slate-200 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.kaggleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 rounded-lg text-xs font-medium text-slate-200 transition-colors"
                >
                  <span>Kaggle</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-950/70 border border-slate-800 focus:border-cyan-400 rounded-lg text-white placeholder:text-slate-500 outline-none transition-colors"
                />
                {errors.name && (
                  <p className="text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-950/70 border border-slate-800 focus:border-cyan-400 rounded-lg text-white placeholder:text-slate-500 outline-none transition-colors"
                />
                {errors.email && (
                  <p className="text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Data Science / AI / BI Inquiry"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-950/70 border border-slate-800 focus:border-cyan-400 rounded-lg text-white placeholder:text-slate-500 outline-none transition-colors"
              />
              {errors.subject && (
                <p className="text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about your project, team, or collaboration idea..."
                className="w-full px-3.5 py-2.5 text-sm bg-slate-950/70 border border-slate-800 focus:border-cyan-400 rounded-lg text-white placeholder:text-slate-500 outline-none transition-colors resize-y"
              />
              {errors.message && (
                <p className="text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:brightness-110 rounded-lg transition-all whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="text-xs text-cyan-300">
                  Validation passed — opening your default email client with the draft message.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
