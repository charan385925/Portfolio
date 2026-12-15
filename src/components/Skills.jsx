import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { marqueeTechs, skillCategories } from '../data/portfolio';
import TechIcon from './TechIcon';

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="light-divider mb-14" aria-hidden="true" />

        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#647D91]">
              02 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[#252A30]">
              Technical Toolkit
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#626B75] sm:text-base">
            Core technologies, analytical tools, and engineering practices across data and software development.
          </p>
        </motion.div>

        {/* Preserved Sliding Technical Toolkit Marquee (Light Theme) */}
        {prefersReducedMotion ? (
          <div
            className="mb-14 flex flex-wrap gap-x-8 gap-y-4 border-y border-[#DCE2E8] bg-white/60 px-4 py-5"
            aria-label="Technologies"
          >
            {marqueeTechs.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2.5 text-sm font-medium text-[#252A30]"
              >
                <TechIcon iconKey={tech.iconKey} className="h-5 w-5" />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div
            tabIndex={0}
            aria-label="Sliding technology logos (pauses on hover or focus)"
            onMouseEnter={() => setMarqueePaused(true)}
            onMouseLeave={() => setMarqueePaused(false)}
            onFocus={() => setMarqueePaused(true)}
            onBlur={() => setMarqueePaused(false)}
            className="relative mb-14 overflow-hidden border-y border-[#DCE2E8] bg-white/65 py-5 backdrop-blur-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[#647D91]"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F6F8] to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F6F8] to-transparent sm:w-28" />

            <div
              className="flex w-max animate-marquee"
              style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}
            >
              {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
                <div
                  key={`${tech.name}-${idx}`}
                  className="mx-5 flex items-center gap-2.5 text-sm font-medium text-[#252A30] transition-colors hover:text-[#647D91] sm:mx-7 sm:text-base"
                >
                  <TechIcon iconKey={tech.iconKey} className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="whitespace-nowrap">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open Horizontal Category Layouts with Clean Dividers (No Boxed Cards) */}
        <div className="divide-y divide-[#DCE2E8]">
          {skillCategories.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="grid gap-5 py-7 md:grid-cols-12 md:items-start md:gap-10"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-lg font-bold text-[#252A30]">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-[#626B75]">{group.description}</p>
              </div>

              <div className="flex flex-wrap gap-x-7 gap-y-4 md:col-span-8">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-2.5 text-sm font-medium text-[#252A30] transition-colors hover:text-[#647D91] sm:text-[15px]"
                  >
                    <TechIcon
                      iconKey={skill.iconKey}
                      className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
