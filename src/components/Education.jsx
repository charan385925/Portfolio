import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Education3DView } from './three/SectionScenes3D';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const prefersReducedMotion = useReducedMotion();
  const { isProfessional } = useTheme();
  const lineRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !sectionRef.current) return;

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
            scrub: isProfessional ? false : 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, isProfessional]);

  return (
    <section ref={sectionRef} id="education" className="relative isolate py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-baseline gap-3"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
            04 /
          </span>
          <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </motion.div>

        {educationData.map((edu) => (
          <div key={edu.id} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Years, CGPA & Independent 3D Academic Milestone Helix (beside info!) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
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

            {/* Right: Scroll-Driven Journey Timeline */}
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
                    : 'shadow-[0_6px_18px_-4px_rgba(120,148,181,0.5)]'
                }`}
                aria-hidden="true"
              >
                <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="py-1"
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

                <div className="mt-7 border-t border-[var(--border)] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Relevant Coursework
                  </p>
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
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
