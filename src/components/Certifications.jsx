import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  X,
  Clock,
  FileText,
} from 'lucide-react';
import { certificationsData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(prefersReducedMotion || isStatic || isReduced);
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={noMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: noMotion ? 0 : 0.5 }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
              05 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
              Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
            Verified credentials and continuous learning milestones.
          </p>
        </motion.div>

        {isDark ? (
          /* Design 2: Asymmetric 8/4 Credential Bento Grid in Dark Mode */
          <div className="grid gap-6 lg:grid-cols-12">
            {certificationsData.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={noMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: noMotion ? 0 : 0.5, delay: noMotion ? 0 : idx * 0.08 }}
                className={cert.available ? 'lg:col-span-8' : 'lg:col-span-4'}
              >
                <BentoTile className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className={cert.available ? 'grid gap-6 md:grid-cols-12 md:items-center' : ''}>
                    <div className={cert.available ? 'md:col-span-7' : ''}>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                          {cert.issuer}
                        </p>
                        <span className="font-mono text-xs text-[var(--text-secondary)]">
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="type-subheading mt-3 font-display font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      {cert.displaySubtitle && cert.displaySubtitle !== cert.title && (
                        <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                          {cert.displaySubtitle}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {cert.description}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[var(--text-secondary)]">
                        {cert.issuedDetail}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        {cert.available && cert.fileUrl ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setPreviewCert(cert)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
                            >
                              <span>View Certificate</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <a
                              href={cert.fileUrl}
                              download={cert.fileName}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/70 px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Download</span>
                            </a>

                            {cert.verifyUrl && (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              >
                                <span>Credly</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                            <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            <span>Certificate PDF pending upload</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {cert.available && cert.fileUrl && (
                      <div className="md:col-span-5">
                        <button
                          type="button"
                          data-cursor="view"
                          onClick={() => setPreviewCert(cert)}
                          aria-label={`Preview ${cert.title} PDF`}
                          className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-left transition-colors hover:border-[var(--accent)]"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-primary)]">
                            <iframe
                              src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                              title={`${cert.title} thumbnail`}
                              tabIndex={-1}
                              className="pointer-events-none h-full w-full scale-105 border-0"
                            />
                          </div>
                          <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2 text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                            <span className="inline-flex items-center gap-1.5">
                              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                              PDF Preview
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                </BentoTile>
              </motion.article>
            ))}
          </div>
        ) : (
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {certificationsData.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.5, delay: noMotion ? 0 : idx * 0.08 }}
              className="grid gap-8 py-9 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {cert.issuer}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {cert.date}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {cert.issuedDetail}
                </p>
              </div>

              <div className={cert.available ? 'lg:col-span-6' : 'lg:col-span-9'}>
                <h3 className="type-subheading font-display font-bold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                {cert.displaySubtitle && cert.displaySubtitle !== cert.title && (
                  <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                    {cert.displaySubtitle}
                  </p>
                )}
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {cert.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-6">
                  {cert.available && cert.fileUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="editorial-link group gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={cert.fileUrl}
                        download={cert.fileName}
                        className="editorial-link group gap-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--text-primary)]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Certificate</span>
                      </a>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link group gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                        >
                          <span>Credly Verification</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Certificate PDF pending upload</span>
                    </span>
                  )}
                </div>
              </div>

              {cert.available && cert.fileUrl && (
                <div className="lg:col-span-3">
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title} PDF`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-primary)]">
                      <iframe
                        src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={`${cert.title} thumbnail`}
                        tabIndex={-1}
                        className="pointer-events-none h-full w-full scale-105 border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2 text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        PDF Preview
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              )}
            </motion.article>
          ))}
        </div>
        )}
      </div>

      {/* Embedded PDF Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            style={{ backgroundColor: 'var(--modal-backdrop)' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={noMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={noMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {previewCert.issuer} · {previewCert.issuedDetail}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={previewCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in New Tab</span>
                  </a>
                  <a
                    href={previewCert.fileUrl}
                    download={previewCert.fileName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]">
                <iframe
                  src={previewCert.fileUrl}
                  title={`${previewCert.title} PDF Preview`}
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
