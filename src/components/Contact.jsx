import { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Info,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [openedMailClient, setOpenedMailClient] = useState(false);

  const defaultMailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    personalInfo.defaultEmailSubject
  )}&body=${encodeURIComponent(personalInfo.defaultEmailBody)}`;

  const whatsappHref = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    personalInfo.whatsappMessage
  )}`;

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
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="light-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#647D91]">
            06 / CONTACT
          </span>
          <h2 className="type-contact-heading mt-3 font-display font-bold tracking-tight text-[#252A30]">
            Let&apos;s Connect
          </h2>
          <p className="type-body mt-4 max-w-2xl text-[#626B75]">
            Have an opportunity, project idea, or collaboration in mind? I&apos;d love to hear from you.
          </p>

          <div className="mt-7">
            <a
              href={defaultMailtoHref}
              className="group inline-flex flex-wrap items-center gap-3 font-display text-xl font-bold text-[#252A30] transition-colors hover:text-[#647D91] sm:text-2xl"
            >
              <span className="break-all border-b-[1.5px] border-[#647D91]/60 pb-1 transition-colors group-hover:border-[#647D91]">
                {personalInfo.email}
              </span>
              <ArrowRight
                className="h-5 w-5 text-[#647D91] transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean Contact Details List */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="divide-y divide-[#DCE2E8] border-y border-[#DCE2E8]">
              <div className="flex items-baseline justify-between py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  Name
                </span>
                <span className="text-right text-sm font-medium text-[#252A30]">
                  {personalInfo.fullName}
                </span>
              </div>

              <div className="flex items-baseline justify-between py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  Phone
                </span>
                <a
                  href={personalInfo.phoneHref}
                  className="editorial-link text-sm font-medium text-[#252A30] hover:text-[#647D91]"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  Location
                </span>
                <span className="text-right text-sm text-[#252A30]">
                  {personalInfo.location}
                </span>
              </div>

              <div className="flex items-baseline justify-between py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  WhatsApp
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group gap-1 text-sm font-medium text-[#647D91] hover:text-[#252A30]"
                >
                  <span>Start Chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-baseline justify-between py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  LinkedIn
                </span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group gap-1 text-sm font-medium text-[#252A30] hover:text-[#647D91]"
                >
                  <span>charan-tummala</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-baseline justify-between py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  GitHub
                </span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group gap-1 text-sm font-medium text-[#252A30] hover:text-[#647D91]"
                >
                  <span>charan385925</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Underline-Style Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]"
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
                    className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[#252A30] placeholder-[#626B75]/50 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-500'
                        : 'border-[#DCE2E8] focus:border-[#647D91]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]"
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
                    className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[#252A30] placeholder-[#626B75]/50 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-[#DCE2E8] focus:border-[#647D91]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]"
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
                  className={`mt-2 w-full border-b bg-transparent pb-3 text-base text-[#252A30] placeholder-[#626B75]/50 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-red-500'
                      : 'border-[#DCE2E8] focus:border-[#647D91]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]"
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
                  className={`mt-2 w-full resize-y border-b bg-transparent pb-3 text-base text-[#252A30] placeholder-[#626B75]/50 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-red-500'
                      : 'border-[#DCE2E8] focus:border-[#647D91]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <p className="flex items-start gap-2 text-xs text-[#626B75]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#647D91]" aria-hidden="true" />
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
                    className="flex items-start gap-2 text-xs text-[#252A30]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#647D91]" aria-hidden="true" />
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
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#252A30] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#647D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
