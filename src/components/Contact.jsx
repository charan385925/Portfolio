import { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Info,
  Send,
  Copy,
  Check,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Contact3DView } from './three/SectionScenes3D';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

export default function Contact() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [openedMailClient, setOpenedMailClient] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const defaultMailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    personalInfo.defaultEmailSubject
  )}&body=${encodeURIComponent(personalInfo.defaultEmailBody)}`;

  const whatsappHref = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    personalInfo.whatsappMessage
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      // Clipboard API blocked
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (openedMailClient) {
      setOpenedMailClient(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const compiledBody = `From: ${formData.name.trim()} (${formData.email.trim()})

${formData.message.trim()}`;

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(compiledBody)}`;

    setOpenedMailClient(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            07 / CONTACT
          </span>
          <h2 className="type-contact-heading mt-3 font-display font-bold tracking-tight text-[var(--text-primary)]">
            Let&apos;s Connect
          </h2>
          <p className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]">
            Have an opportunity, project idea, or collaboration in mind? I&apos;d love to hear from you.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={defaultMailtoHref}
              className="group inline-flex min-w-0 max-w-full flex-wrap items-center gap-2.5 font-display text-base font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] min-[360px]:text-lg sm:gap-3 sm:text-2xl"
            >
              <span className="break-all border-b-[1.5px] border-[var(--accent)]/60 pb-1 transition-colors group-hover:border-[var(--accent)]">
                {personalInfo.email}
              </span>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] active:scale-95"
            >
              <span>All Channels</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3D Data Network + Channel Links (Bento Grid in Dark Mode vs Open Editorial Divider List in Light/Pro) */}
          <motion.div
            initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-5"
          >
            {isDark ? (
              <div className="flex flex-col gap-5">
                <BentoTile className="p-4" data-cursor="3d">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      3D Data Network
                    </span>
                    <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                      Active Nodes
                    </span>
                  </div>
                  <Contact3DView />
                </BentoTile>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <BentoTile className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      Phone
                    </p>
                    <a
                      href={personalInfo.phoneHref}
                      className="mt-1.5 inline-block text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      {personalInfo.phone}
                    </a>
                  </BentoTile>

                  <BentoTile className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      WhatsApp
                    </p>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <span>Start Chat</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </BentoTile>

                  <BentoTile className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      LinkedIn
                    </p>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <span>charan-tummala</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </BentoTile>

                  <BentoTile className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      GitHub
                    </p>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <span>charan385925</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </BentoTile>
                </div>

                <BentoTile className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                      {personalInfo.fullName}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {personalInfo.location}
                    </p>
                  </div>
                </BentoTile>
              </div>
            ) : (
              <>
                <div className="mb-6" data-cursor="3d">
                  <Contact3DView />
                </div>

                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  <div className="flex items-baseline justify-between py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      Name
                    </span>
                    <span className="text-right text-sm font-medium text-[var(--text-primary)]">
                      {personalInfo.fullName}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      Phone
                    </span>
                    <a
                      href={personalInfo.phoneHref}
                      className="editorial-link text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      Location
                    </span>
                    <span className="text-right text-sm text-[var(--text-primary)]">
                      {personalInfo.location}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      WhatsApp
                    </span>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link group gap-1 text-sm font-medium text-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <span>Start Chat</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-baseline justify-between py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      LinkedIn
                    </span>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link group gap-1 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <span>charan-tummala</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-baseline justify-between py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      GitHub
                    </span>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link group gap-1 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <span>charan385925</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.div>

          {/* Right: Underline Form in Light/Pro vs Bento Composer Card in Dark Mode */}
          <motion.div
            initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`min-w-0 ${
              isDark ? 'dark-bento-card p-5 sm:p-8 lg:col-span-7' : 'lg:col-span-7'
            }`}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-500'
                        : 'border-[var(--border)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-[var(--border)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Data Analyst Internship / Collaboration"
                  className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-red-500'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity, project, or idea..."
                  className={`mt-2 w-full resize-y border-b bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-red-500'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  Submitting opens your default email application with these details prefilled so you can send directly.
                </span>
              </p>

              <AnimatePresence>
                {openedMailClient && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="status"
                    className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>
                      Your default email application has been opened with a prefilled message to{' '}
                      <strong>{personalInfo.email}</strong>.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-8 py-3.5 text-sm font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Contact Channels & Quick Links Popup */}
      <ResponsiveModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        eyebrow="07 / CONTACT"
        title="Direct Channels & Social Links"
        subtitle={personalInfo.fullName}
        labelledBy="contact-modal-title"
      >
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              Email Address
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <a
                href={defaultMailtoHref}
                className="break-all font-display text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent)] sm:text-base"
              >
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={personalInfo.phoneHref}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Phone
              </span>
              <span className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {personalInfo.phone}
              </span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                WhatsApp
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
                <span>Start Chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                LinkedIn
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)]">
                <span>charan-tummala</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              </span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                GitHub
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)]">
                <span>charan385925</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              </span>
            </a>
          </div>

          <p className="text-xs text-[var(--text-secondary)]">
            Location: {personalInfo.location}
          </p>
        </div>
      </ResponsiveModal>
    </section>
  );
}
