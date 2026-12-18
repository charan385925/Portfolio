import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, ChevronDown, ArrowUpRight, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Education3DView } from './three/SectionScenes3D';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const osReducedMotion = useReducedMotion();
  const { isProfessional, isStatic, isReduced, isDark } = useTheme();
  const lineRef = useRef(null);
  const sectionRef = useRef(null);
  const [expanded, setExpanded] = useState(true);
  const [selectedEdu, setSelectedEdu] = useState(null);

  useEffect(() => {
    if (osReducedMotion || isStatic || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: isProfessional || isReduced ? false : 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [osReducedMotion, isProfessional, isStatic, isReduced]);

  return (
    <section ref={sectionRef} id="education" className="relative isolate py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-baseline gap-3"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
            05 /
          </span>
          <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </motion.div>

        {educationData.map((edu) =>
          isDark ? (
            /* Design 2: Asymmetric Bento Academic Grid in Dark Mode */
            <div key={edu.id} className="grid gap-6 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                <div className="grid grid-cols-1 gap-4 min-[340px]:grid-cols-2">
                  <BentoTile className="p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      Timeline
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {edu.yearsLabel}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {edu.status}
                    </p>
                  </BentoTile>
                  <BentoTile className="p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
                      Current CGPA
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                      {edu.cgpa}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      Scale of 10.0
                    </p>
                  </BentoTile>
                </div>

                <BentoTile className="p-5" data-cursor="3d">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      3D Milestone Path
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {edu.duration}
                    </span>
                  </div>
                  <Education3DView />
                </BentoTile>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <BentoTile className="flex h-full flex-col justify-between p-5 sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                          {edu.institution}
                        </p>
                        <h3 className="type-subheading mt-1.5 font-display font-bold text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/80 text-[var(--accent)]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="type-body mt-5 text-[var(--text-secondary)]">
                      {edu.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[var(--border)] pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setExpanded((p) => !p)}
                        aria-expanded={expanded}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--text-primary)]"
                      >
                        <span>Relevant Coursework</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedEdu(edu)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Academic Details</span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={isStatic ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={isStatic ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 flex flex-wrap gap-2">
                            {edu.coursework.map((course) => (
                              <span
                                key={course}
                                className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </BentoTile>
              </div>
            </div>
          ) : (
            <div key={edu.id} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <motion.div
                initial={osReducedMotion || isStatic ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between lg:col-span-4"
              >
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {edu.yearsLabel}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    {edu.duration} · {edu.status}
                  </p>
                </div>

                <div className="my-6" data-cursor="3d">
                  <Education3DView />
                </div>

                <div className="border-t border-[var(--border)] pt-5">
                  <p className="font-display text-3xl font-bold leading-none text-[var(--text-primary)] sm:text-4xl">
                    {edu.cgpa}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Current CGPA
                  </p>
                </div>
              </motion.div>

              <div className="relative pl-8 sm:pl-12 lg:col-span-8">
                <div
                  ref={lineRef}
                  style={{
                    originY: 0,
                    background:
                      'linear-gradient(180deg, var(--accent) 0%, var(--border) 100%)',
                  }}
                  className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top sm:left-4"
                  aria-hidden="true"
                />

                <div
                  className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] sm:h-8 sm:w-8 ${
                    isProfessional
                      ? ''
                      : 'shadow-[0_6px_18px_-4px_rgba(84,125,165,0.4)]'
                  }`}
                  aria-hidden="true"
                >
                  <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>

                <motion.div
                  initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="p-1"
                >
                  <h3 className="type-subheading font-display font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[var(--accent)]">
                    {edu.institution}
                  </p>

                  <p className="type-body mt-5 text-[var(--text-secondary)]">
                    {edu.description}
                  </p>

                  {/* Expandable Coursework Milestone Details (open by default so info never hidden) */}
                  <div className="mt-7 border-t border-[var(--border)] pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setExpanded((p) => !p)}
                        aria-expanded={expanded}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--text-primary)]"
                      >
                        <span>Relevant Coursework</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedEdu(edu)}
                        className="editorial-link gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] hover:text-[var(--text-primary)]"
                      >
                        <span>Academic Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={isStatic ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={isStatic ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--text-primary)]">
                            {edu.coursework.map((course, idx) => (
                              <span key={course} className="inline-flex items-center gap-4">
                                <span>{course}</span>
                                {idx < edu.coursework.length - 1 && (
                                  <span className="text-[var(--border)]" aria-hidden="true">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Academic Details Popup */}
      <ResponsiveModal
        isOpen={Boolean(selectedEdu)}
        onClose={() => setSelectedEdu(null)}
        eyebrow="05 / ACADEMIC DETAILS"
        title={selectedEdu?.degree || ''}
        subtitle={selectedEdu?.institution || ''}
        labelledBy="education-modal-title"
      >
        {selectedEdu && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Duration
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {selectedEdu.duration}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Status
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                  {selectedEdu.status}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Current CGPA
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                  {selectedEdu.cgpa} / 10.0
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedEdu.description}
            </p>

            <div className="border-t border-[var(--border)] pt-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                Coursework &amp; Study Areas
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedEdu.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </ResponsiveModal>
    </section>
  );
}
