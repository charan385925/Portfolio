import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Eye,
  X,
  Check,
  Layers,
  Info,
  ExternalLink,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { personalInfo, projects } from '../data/portfolio';

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="light-divider mb-14" aria-hidden="true" />

        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#647D91]">
              03 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[#252A30]">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#626B75] sm:text-base">
            Turning knowledge into practical solutions through relational data modeling and responsive frontend architecture.
          </p>
        </motion.div>

        {/* Alternating Editorial Showcases */}
        <div className="space-y-20 sm:space-y-28">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className="relative"
              >
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Project Preview Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      data-cursor="view"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="group relative block w-full overflow-hidden rounded-xl border border-[#DCE2E8] bg-white text-left shadow-[0_18px_45px_-24px_rgba(37,42,48,0.2)] transition-shadow hover:shadow-[0_22px_50px_-22px_rgba(37,42,48,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
                    >
                      <img
                        src={project.previewImage}
                        alt={`${project.title} — ${project.previewLabel}`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-[#626B75]">
                      <Info className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
                      <span>{project.previewLabel}</span>
                    </p>
                  </div>

                  {/* Project Info Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-2xl font-bold text-[#647D91]"
                      >
                        {project.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#252A30] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="type-body mt-3.5 text-[#626B75]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[#DCE2E8] py-3 text-xs font-semibold uppercase tracking-wider text-[#647D91]">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-3">
                          <span>{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span className="text-[#DCE2E8]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#626B75]">
                      {project.features.slice(0, 3).map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#647D91]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#252A30] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#647D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>View Project Details</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link group gap-2 text-sm font-semibold text-[#252A30] transition-colors hover:text-[#647D91]"
                      >
                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link gap-1.5 text-sm font-semibold text-[#647D91] hover:text-[#252A30]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {index < projects.length - 1 && (
                  <div className="light-divider mt-20 sm:mt-24" aria-hidden="true" />
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Explore More on GitHub */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-16 flex justify-center border-t border-[#DCE2E8] pt-10"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link group gap-2.5 font-display text-base font-bold text-[#252A30] transition-colors hover:text-[#647D91]"
          >
            <FaGithub className="h-5 w-5 text-[#647D91]" aria-hidden="true" />
            <span>Explore More on GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A30]/45 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DCE2E8] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE2E8] text-[#626B75] transition-colors hover:border-[#647D91] hover:text-[#252A30]"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#647D91]">
                {selectedProject.number} · {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-[#252A30] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border border-[#DCE2E8] bg-[#F4F6F8]">
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} — ${selectedProject.previewLabel}`}
                  className="max-h-72 w-full object-cover object-top"
                />
                <div className="border-t border-[#DCE2E8] bg-white px-4 py-2 text-xs text-[#626B75]">
                  <span className="font-semibold text-[#252A30]">Preview Note:</span>{' '}
                  {selectedProject.previewLabel}
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#626B75] sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#647D91]">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    <span>{tech}</span>
                    {idx < selectedProject.technologies.length - 1 && (
                      <span className="text-[#DCE2E8]">/</span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-[#DCE2E8] pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#252A30]">
                  Key Features &amp; Implementation
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#626B75]">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#647D91]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.schemaTables && (
                <div className="mt-6 space-y-5 border-t border-[#DCE2E8] pt-5">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#252A30]">
                      <Layers className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
                      <span>Relational Schema Entities</span>
                    </h4>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {selectedProject.schemaTables.map((tbl) => (
                        <div
                          key={tbl.name}
                          className="border-l-2 border-[#647D91] pl-3"
                        >
                          <p className="font-mono text-xs font-semibold text-[#252A30]">
                            {tbl.name}
                          </p>
                          <ul className="mt-1 space-y-0.5 font-mono text-[11px] text-[#626B75]">
                            {tbl.columns.map((col) => (
                              <li key={col}>{col}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedProject.sampleSql && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#252A30]">
                        Illustrative Analytical SQL Query
                      </h4>
                      <pre className="mt-2 overflow-x-auto rounded-xl border border-[#DCE2E8] bg-[#F4F6F8] p-4 font-mono text-xs leading-relaxed text-[#252A30]">
                        <code>{selectedProject.sampleSql}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-end gap-4 border-t border-[#DCE2E8] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-sm font-medium text-[#626B75] transition-colors hover:text-[#252A30]"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#252A30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#647D91]"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>Open Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
