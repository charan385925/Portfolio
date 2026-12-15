import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Download,
  Copy,
  Check,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Clock,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  aboutContent,
  certificationsData,
  educationData,
  personalInfo,
  projects,
  skillCategories,
} from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export default function RecruiterQuickView({ isOpen, onClose, onTriggerResume }) {
  const { isStatic } = useTheme();
  const closeRef = useRef(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => closeRef.current?.focus(), 30);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={isStatic ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={isStatic ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          className="fixed inset-0 z-[105] flex items-center justify-center p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          <motion.div
            initial={isStatic ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={isStatic ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-6">
              <div className="flex items-center gap-4">
                <img
                  src={personalInfo.avatarImage}
                  alt="Tummala Ram Sri Charan"
                  className="h-14 w-14 rounded-full border border-[var(--border)] object-cover object-top"
                />
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Recruiter Executive Summary
                  </span>
                  <h2
                    id="quickview-title"
                    className="font-display text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {personalInfo.fullName}
                  </h2>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {personalInfo.title} · {personalInfo.shortLocation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onTriggerResume}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Resume{!personalInfo.resumeAvailable ? ' (Pending)' : ''}
                  </span>
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Recruiter Quick-View"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Contact Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border)] py-4 text-xs sm:text-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{personalInfo.email}</span>
                {copiedEmail ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" /> Copied
                  </span>
                ) : (
                  <Copy className="h-3 w-3 text-[var(--text-secondary)]" />
                )}
              </button>

              <a
                href={personalInfo.phoneHref}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{personalInfo.phone}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{personalInfo.shortLocation}</span>
              </span>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
              >
                <FaLinkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:underline"
              >
                <FaGithub className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Body Grid */}
            <div className="mt-6 grid gap-8 md:grid-cols-12">
              <div className="space-y-6 md:col-span-7">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Summary
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {aboutContent.paragraphs[0]} {aboutContent.paragraphs[1]}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Selected Projects
                  </h3>
                  <div className="mt-3 space-y-4">
                    {projects.map((p) => (
                      <div
                        key={p.id}
                        className="border-l-2 border-[var(--accent)] pl-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-display text-base font-bold text-[var(--text-primary)]">
                            {p.title}
                          </p>
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                          >
                            <FaGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {p.description}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] text-[var(--text-primary)]">
                          {p.technologies.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Certifications
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm">
                    {certificationsData.map((c) => (
                      <li key={c.id} className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-medium text-[var(--text-primary)]">
                          {c.title}{' '}
                          <span className="text-xs font-normal text-[var(--text-secondary)]">
                            — {c.issuer} ({c.date})
                          </span>
                        </span>
                        {c.available && c.fileUrl ? (
                          <a
                            href={c.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-[var(--accent)] hover:underline"
                          >
                            View PDF
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                            <Clock className="h-3 w-3" /> Pending PDF
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Education + Skills */}
              <div className="space-y-6 md:col-span-5">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </div>
                  {educationData.map((edu) => (
                    <div key={edu.id} className="mt-2.5">
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {edu.degree}
                      </p>
                      <p className="text-xs font-medium text-[var(--accent)]">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {edu.duration} · CGPA: <strong className="text-[var(--text-primary)]">{edu.cgpa}</strong>
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Technical Skills
                  </h3>
                  <div className="mt-3 space-y-3">
                    {skillCategories.map((cat) => (
                      <div key={cat.id}>
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {cat.category}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {cat.skills.map((s) => s.name).join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
