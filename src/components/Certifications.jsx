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

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();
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
        <div className="light-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#647D91]">
              05 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[#252A30]">
              Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#626B75] sm:text-base">
            Verified credentials and continuous learning milestones.
          </p>
        </motion.div>

        <div className="divide-y divide-[#DCE2E8] border-y border-[#DCE2E8]">
          {certificationsData.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="grid gap-8 py-9 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#647D91]">
                  {cert.issuer}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#252A30]">
                  {cert.date}
                </p>
                <p className="mt-1 text-xs text-[#626B75]">{cert.issuedDetail}</p>
              </div>

              <div className={cert.available ? 'lg:col-span-6' : 'lg:col-span-9'}>
                <h3 className="type-subheading font-display font-bold text-[#252A30]">
                  {cert.title}
                </h3>
                {cert.displaySubtitle && cert.displaySubtitle !== cert.title && (
                  <p className="mt-1 text-xs font-medium text-[#647D91]">
                    {cert.displaySubtitle}
                  </p>
                )}
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#626B75] sm:text-base">
                  {cert.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-6">
                  {cert.available && cert.fileUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="editorial-link group gap-1.5 text-sm font-semibold text-[#252A30] transition-colors hover:text-[#647D91]"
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
                        className="editorial-link group gap-1.5 text-sm font-semibold text-[#647D91] transition-colors hover:text-[#252A30]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Certificate</span>
                      </a>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link group gap-1.5 text-sm font-medium text-[#626B75] transition-colors hover:text-[#252A30]"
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
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#626B75]">
                      <Clock className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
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
                    className="group relative block w-full overflow-hidden rounded-xl border border-[#DCE2E8] bg-white text-left transition-colors hover:border-[#647D91]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F8]">
                      <iframe
                        src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={`${cert.title} thumbnail`}
                        tabIndex={-1}
                        className="pointer-events-none h-full w-full scale-105 border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[#DCE2E8] px-3 py-2 text-xs text-[#626B75] group-hover:text-[#252A30]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
                        PDF Preview
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#647D91] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Embedded PDF Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A30]/45 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DCE2E8] bg-white p-5 shadow-2xl sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE2E8] pb-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[#252A30] sm:text-xl"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-[#626B75]">
                    {previewCert.issuer} · {previewCert.issuedDetail}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={previewCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link gap-1.5 text-xs font-semibold text-[#252A30] hover:text-[#647D91]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in New Tab</span>
                  </a>
                  <a
                    href={previewCert.fileUrl}
                    download={previewCert.fileName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#252A30] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#647D91]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE2E8] text-[#626B75] hover:text-[#252A30]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-[#DCE2E8] bg-[#F4F6F8]">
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
