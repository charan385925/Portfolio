import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolio';

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="light-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-baseline gap-3"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#647D91]">
            04 /
          </span>
          <h2 className="type-section-heading font-display font-bold tracking-tight text-[#252A30]">
            Education
          </h2>
        </motion.div>

        {educationData.map((edu) => (
          <div key={edu.id} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between lg:col-span-4"
            >
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-[#252A30] sm:text-3xl">
                  {edu.yearsLabel}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#626B75]">
                  {edu.duration} · {edu.status}
                </p>
              </div>

              <div className="mt-8 border-t border-[#DCE2E8] pt-5 lg:mt-12">
                <p className="font-display text-3xl font-bold leading-none text-[#252A30] sm:text-4xl">
                  {edu.cgpa}
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#647D91]">
                  Current CGPA
                </p>
              </div>
            </motion.div>

            <div className="relative pl-8 sm:pl-12 lg:col-span-8">
              <motion.div
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                style={{ originY: 0 }}
                className="absolute bottom-2 left-2.5 top-2 w-[1.5px] bg-gradient-to-b from-[#647D91] via-[#DCE2E8] to-transparent sm:left-4"
                aria-hidden="true"
              />

              <div
                className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#647D91] ring-1 ring-[#DCE2E8] sm:h-8 sm:w-8"
                aria-hidden="true"
              >
                <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                <h3 className="type-subheading font-display font-bold text-[#252A30]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-[#647D91]">
                  {edu.institution}
                </p>

                <p className="type-body mt-5 text-[#626B75]">{edu.description}</p>

                <div className="mt-7 border-t border-[#DCE2E8] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647D91]">
                    Relevant Coursework
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#252A30]">
                    {edu.coursework.map((course, idx) => (
                      <span key={course} className="inline-flex items-center gap-4">
                        <span>{course}</span>
                        {idx < edu.coursework.length - 1 && (
                          <span className="text-[#DCE2E8]" aria-hidden="true">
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
