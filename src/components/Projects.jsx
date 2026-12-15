import { useState, useEffect, useMemo } from 'react';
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
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';

const PROJECT_FILTERS = ['All', 'Data & Databases', 'Frontend Web'];

function ProjectMonitorFrame({ project, onOpen }) {
  const osReducedMotion = useReducedMotion();
  const { isProfessional, isStatic, isReduced } = useTheme();
  const disableTilt = osReducedMotion || isProfessional || isStatic || isReduced;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (disableTilt || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 7, rotateY: x * 7 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div style={{ perspective: '1200px' }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          disableTilt ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* 3D Monitor Frame */}
        <button
          type="button"
          data-cursor="view"
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.title} case study`}
          className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-left shadow-[0_24px_55px_-22px_rgba(0,0,0,0.26)] transition-shadow hover:shadow-[0_30px_65px_-20px_rgba(0,0,0,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]/65" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              {project.number} · Case Study
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]">
            <img
              src={project.previewImage}
              alt={`${project.title} — ${project.previewLabel}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </button>

        {!isProfessional && (
          <div
            aria-hidden="true"
            className="mx-auto h-2 w-24 rounded-b-lg border-x border-b border-[var(--border)] bg-[var(--bg-secondary)]"
          />
        )}
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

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
        <div className="theme-divider mb-14" aria-hidden="true" />

        {/* Section Heading & Category Filter */}
        <motion.div
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                04 /
              </span>
              <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                Featured Projects
              </h2>
            </div>
            <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
              Turning knowledge into practical solutions through relational data modeling and responsive frontend architecture.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((f) => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Theme-Distinct Project Showcases */}
        {isDark ? (
          /* Design 2: Asymmetric Bento Exhibition Gallery in Dark Mode */
          <div className="space-y-12">
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5 }}
                  className="grid gap-6 lg:grid-cols-12"
                >
                  {/* Preview Bento Stage (wider 7-col or 8-col on featured #1) */}
                  <div
                    className={`${
                      index === 0 ? 'lg:col-span-7' : 'lg:col-span-7'
                    } ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <BentoTile tilt className="p-5 sm:p-6">
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                          PROJECT {project.number} · {project.filterGroup}
                        </span>
                        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
                          Interactive Stage
                        </span>
                      </div>

                      <ProjectMonitorFrame
                        project={project}
                        onOpen={setSelectedProject}
                      />

                      <p className="mt-3.5 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                        <Info className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{project.previewLabel}</span>
                      </p>
                    </BentoTile>
                  </div>

                  {/* Asymmetric Right/Left Details Bento Column (2 stacked micro-tiles) */}
                  <div
                    className={`flex flex-col gap-5 lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <BentoTile className="flex-1 p-6 sm:p-7">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                        {project.category}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="type-body mt-3 text-[var(--text-secondary)]">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.features.slice(0, 3).map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </BentoTile>

                    <BentoTile className="p-5 sm:p-6">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          <span>View Case Study</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <FaGithub className="h-4 w-4" aria-hidden="true" />
                          <span>Source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link gap-1.5 text-sm font-semibold text-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
                          >
                            <span>Live</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </BentoTile>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
        <div className="space-y-20 sm:space-y-28">
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectMonitorFrame
                      project={project}
                      onOpen={setSelectedProject}
                    />
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <Info className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>{project.previewLabel}</span>
                    </p>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-2xl font-bold text-[var(--accent)]"
                      >
                        {project.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="type-body mt-3.5 text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[var(--border)] py-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-3">
                          <span>{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span className="text-[var(--border)]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.features.slice(0, 3).map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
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
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>View Case Study</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link group gap-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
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
                          className="editorial-link gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--text-primary)]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {index < visibleProjects.length - 1 && (
                  <div className="theme-divider mt-20 sm:mt-24" aria-hidden="true" />
                )}
              </motion.article>
            );
          })}
        </div>
        )}

        {/* Explore More on GitHub */}
        <div className="mt-16 flex justify-center border-t border-[var(--border)] pt-10">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link group gap-2.5 font-display text-base font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            <FaGithub className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <span>Explore More on GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={isStatic ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={isStatic ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{ backgroundColor: 'var(--modal-backdrop)' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={isStatic ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={isStatic ? undefined : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project case study"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Case Study {selectedProject.number} · {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]">
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} — ${selectedProject.previewLabel}`}
                  className="max-h-72 w-full object-cover object-top"
                />
                <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Preview Note:</span>{' '}
                  {selectedProject.previewLabel}
                </div>
              </div>

              {selectedProject.caseStudy && (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Overview
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.caseStudy.overview}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Problem Statement
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.caseStudy.problemStatement}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Dataset / Scope
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.caseStudy.datasetScope}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Implementation Approach
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.caseStudy.approach}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Verified Outcomes
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      {selectedProject.caseStudy.outcomes}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[var(--border)] py-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    <span>{tech}</span>
                    {idx < selectedProject.technologies.length - 1 && (
                      <span className="text-[var(--border)]">/</span>
                    )}
                  </span>
                ))}
              </div>

              {selectedProject.schemaTables && (
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                      <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Relational Schema Entities</span>
                    </h4>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {selectedProject.schemaTables.map((tbl) => (
                        <div
                          key={tbl.name}
                          className="border-l-2 border-[var(--accent)] pl-3"
                        >
                          <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                            {tbl.name}
                          </p>
                          <ul className="mt-1 space-y-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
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
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                        Illustrative Analytical SQL Query
                      </h4>
                      <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                        <code>{selectedProject.sampleSql}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-end gap-4 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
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
