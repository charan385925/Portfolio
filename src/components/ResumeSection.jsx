import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

export default function ResumeSection() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(osReducedMotion || isStatic || isReduced);
  const [previewOpen, setPreviewOpen] = useState(false);

  const actionControls = (
    <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4">
      <a
        href={personalInfo.resumePath}
        download="Charan_Resume.pdf"
        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 active:scale-95 sm:text-sm"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Download Resume PDF</span>
      </a>

      <button
        type="button"
        onClick={() => setPreviewOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 sm:text-sm"
      >
        <Eye className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        <span>Preview PDF</span>
      </button>

      {personalInfo.resumeLiveUrl && (
        <a
          href={personalInfo.resumeLiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link group gap-1.5 py-1 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--text-primary)] sm:text-sm"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Live Resume</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );

  const previewCard = (
    <button
      type="button"
      data-cursor="view"
      onClick={() => setPreviewOpen(true)}
      aria-label="Open full-screen preview of Charan Tummala Resume PDF"
      className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-primary)] sm:aspect-[4/3]">
        <iframe
          src={`${personalInfo.resumePath}#toolbar=0&navpanes=0&scrollbar=0`}
          title="Charan Tummala Resume PDF Thumbnail"
          tabIndex={-1}
          className="pointer-events-none h-full w-full scale-105 border-0"
        />
      </div>
      <div className="flex items-center justify-between border-t border-[var(--border)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>Charan_Resume.pdf · Tap to Preview</span>
        </span>
        <ArrowUpRight
          className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </button>
  );

  return (
    <section id="resume" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        {isDark ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.45 }}
              className="min-w-0 lg:col-span-7"
            >
              <BentoTile className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                      RESUME /
                    </span>
                    <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                      Curriculum Vitae
                    </h2>
                  </div>

                  <p className="type-body mt-4 text-[var(--text-secondary)]">
                    Download my official PDF resume or inspect the interactive hosted version highlighting my Data Analytics, SQL, Python, Relational Database Design, and Full Stack Development skills, education at BITS Pilani, and certifications.
                  </p>

                  {personalInfo.resumeLiveUrl && (
                    <p className="mt-4 break-all font-mono text-xs text-[var(--accent-secondary)]">
                      Live Artifact: {personalInfo.resumeLiveUrl}
                    </p>
                  )}
                </div>

                {actionControls}
              </BentoTile>
            </motion.div>

            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : 0.06 }}
              className="min-w-0 lg:col-span-5"
            >
              <BentoTile className="p-4 sm:p-5">{previewCard}</BentoTile>
            </motion.div>
          </div>
        ) : (
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.45 }}
              className="min-w-0 lg:col-span-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                  RESUME /
                </span>
                <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                  Curriculum Vitae
                </h2>
              </div>

              <p className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]">
                Download my official PDF resume or inspect the interactive hosted version highlighting my Data Analytics, SQL, Python, Relational Database Design, and Full Stack Development background.
              </p>

              {personalInfo.resumeLiveUrl && (
                <p className="mt-4 break-all font-mono text-xs text-[var(--text-secondary)]">
                  Live URL:{' '}
                  <a
                    href={personalInfo.resumeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] underline underline-offset-4 hover:text-[var(--text-primary)]"
                  >
                    {personalInfo.resumeLiveUrl}
                  </a>
                </p>
              )}

              {actionControls}
            </motion.div>

            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : 0.06 }}
              className="min-w-0 lg:col-span-5"
            >
              {previewCard}
            </motion.div>
          </div>
        )}
      </div>

      {/* Responsive Resume PDF Preview Popup */}
      <ResponsiveModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        eyebrow="CURRICULUM VITAE"
        title={personalInfo.fullName}
        subtitle={personalInfo.title}
        maxWidth="max-w-4xl"
        labelledBy="resume-modal-title"
        headerActions={
          <div className="hidden items-center gap-2 sm:flex">
            {personalInfo.resumeLiveUrl && (
              <a
                href={personalInfo.resumeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live URL</span>
              </a>
            )}
            <a
              href={personalInfo.resumePath}
              download="Charan_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="h-[55vh] min-h-[280px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] sm:h-[65vh]">
            <iframe
              src={personalInfo.resumePath}
              title="Charan Tummala Resume PDF Preview"
              className="h-full w-full"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={personalInfo.resumePath}
              download="Charan_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Open PDF in Tab</span>
            </a>

            {personalInfo.resumeLiveUrl && (
              <a
                href={personalInfo.resumeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Live Resume</span>
              </a>
            )}
          </div>
        </div>
      </ResponsiveModal>
    </section>
  );
}
