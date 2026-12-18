import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Clock,
  FileText,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { certificationsData, educationData, projects } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

const VERIFIED_MILESTONES = [
  {
    title: certificationsData[0].title,
    org: `${certificationsData[0].issuer} · ${certificationsData[0].issuedDetail}`,
    detail: certificationsData[0].description,
    status: 'Verified Credential',
  },
  {
    title: `${educationData[0].degree} (${educationData[0].cgpa} CGPA)`,
    org: `${educationData[0].institution} · ${educationData[0].yearsLabel}`,
    detail: educationData[0].description,
    status: educationData[0].status,
  },
  {
    title: `${projects[0].title} — Normalized 5-Table Relational Schema`,
    org: projects[0].category,
    detail: projects[0].caseStudy.outcomes,
    status: 'Featured Project',
  },
  {
    title: certificationsData[1].displaySubtitle,
    org: `${certificationsData[1].issuer} · ${certificationsData[1].date}`,
    detail: certificationsData[1].description,
    status: 'Certificate Pending PDF',
  },
];

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(prefersReducedMotion || isStatic || isReduced);
  const [previewCert, setPreviewCert] = useState(null);
  const [achievementsOpen, setAchievementsOpen] = useState(false);

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={noMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: noMotion ? 0 : 0.5 }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                06 /
              </span>
              <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                Certifications &amp; Milestones
              </h2>
            </div>
            <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
              Verified credentials and continuous learning milestones.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAchievementsOpen(true)}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 md:self-auto"
          >
            <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Achievements &amp; Milestones</span>
          </button>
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

      {/* Responsive Certificate PDF Preview Modal */}
      <ResponsiveModal
        isOpen={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        eyebrow={previewCert?.issuer || 'CERTIFICATE'}
        title={previewCert?.title || ''}
        subtitle={previewCert?.issuedDetail || ''}
        maxWidth="max-w-4xl"
        labelledBy="cert-modal-title"
        headerActions={
          previewCert?.fileUrl && (
            <div className="hidden items-center gap-2 sm:flex">
              <a
                href={previewCert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Tab</span>
              </a>
              <a
                href={previewCert.fileUrl}
                download={previewCert.fileName}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
            </div>
          )
        }
      >
        {previewCert && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">{previewCert.description}</p>

            {previewCert.fileUrl && (
              <>
                <div className="h-[52vh] min-h-[260px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] sm:h-[62vh]">
                  <iframe
                    src={previewCert.fileUrl}
                    title={`${previewCert.title} PDF Preview`}
                    className="h-full w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={previewCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Open Full PDF</span>
                  </a>
                  <a
                    href={previewCert.fileUrl}
                    download={previewCert.fileName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </>
            )}
          </div>
        )}
      </ResponsiveModal>

      {/* Verified Achievements & Portfolio Milestones Popup */}
      <ResponsiveModal
        isOpen={achievementsOpen}
        onClose={() => setAchievementsOpen(false)}
        eyebrow="VERIFIED MILESTONES"
        title="Achievements & Academic Highlights"
        subtitle="Verified credentials, coursework, and documented implementation milestones."
        labelledBy="achievements-modal-title"
      >
        <div className="space-y-4">
          {VERIFIED_MILESTONES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.status}</span>
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{item.org}</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </ResponsiveModal>
    </section>
  );
}
