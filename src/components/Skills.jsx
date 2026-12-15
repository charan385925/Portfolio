import { lazy, Suspense, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { marqueeTechs, skillCategories } from '../data/portfolio';
import TechIcon from './TechIcon';

const SkillsUniverse3D = lazy(() => import('./three/SkillsUniverse3D'));

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [marqueePaused, setMarqueePaused] = useState(false);

  const allSkillsWithMeta = useMemo(() => {
    const seen = new Set();
    const list = [];
    skillCategories.forEach((cat) => {
      cat.skills.forEach((skill) => {
        if (!seen.has(skill.name)) {
          seen.add(skill.name);
          list.push({
            ...skill,
            category: cat.category,
            categoryDescription: cat.description,
          });
        }
      });
    });
    return list;
  }, []);

  const [selectedSkill, setSelectedSkill] = useState(() => allSkillsWithMeta[0]);

  const staticSkillsGrid = (
    <div className="divide-y divide-[var(--border)]">
      {skillCategories.map((group, idx) => (
        <motion.div
          key={group.category}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, delay: idx * 0.03 }}
          className="grid gap-5 py-7 md:grid-cols-12 md:items-start md:gap-10"
        >
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {group.category}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {group.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-4 md:col-span-8">
            {group.skills.map((skill) => (
              <button
                key={skill.name}
                type="button"
                onClick={() =>
                  setSelectedSkill({
                    ...skill,
                    category: group.category,
                    categoryDescription: group.description,
                  })
                }
                className="group flex items-center gap-2.5 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-[15px]"
              >
                <TechIcon
                  iconKey={skill.iconKey}
                  className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                />
                <span>{skill.name}</span>
              </button>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
              02 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
              Technical Toolkit
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
            Core technologies, analytical tools, and engineering practices across data and software development.
          </p>
        </motion.div>

        {/* Preserved Sliding Technical Toolkit Marquee */}
        {prefersReducedMotion ? (
          <div
            className="mb-14 flex flex-wrap gap-x-8 gap-y-4 border-y border-[var(--border)] bg-[var(--surface)]/70 px-4 py-5"
            aria-label="Technologies"
          >
            {marqueeTechs.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]"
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
            className="relative mb-14 overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/70 py-5 backdrop-blur-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            <div
              style={{
                background:
                  'linear-gradient(90deg, var(--bg-primary) 0%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
            />
            <div
              style={{
                background:
                  'linear-gradient(270deg, var(--bg-primary) 0%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
            />

            <div
              className="flex w-max animate-marquee"
              style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}
            >
              {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
                <div
                  key={`${tech.name}-${idx}`}
                  className="group mx-5 flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:mx-7 sm:text-base"
                >
                  <TechIcon
                    iconKey={tech.iconKey}
                    className="h-5 w-5 transition-transform duration-200 group-hover:scale-110 sm:h-6 sm:w-6"
                  />
                  <span className="whitespace-nowrap">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Persistent Interactive 3D Skills Universe (stays mounted across ALL 3 themes — no WebGL destroy/reload!) */}
        {!prefersReducedMotion && (
          <div className="mb-14 grid items-center gap-8 lg:grid-cols-12">
            <div
              data-cursor="3d"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/55 p-2 backdrop-blur-sm lg:col-span-8"
            >
              <Suspense
                fallback={
                  <div className="flex h-[370px] items-center justify-center text-sm text-[var(--text-secondary)]">
                    Loading 3D Skills Universe...
                  </div>
                }
              >
                <SkillsUniverse3D
                  skills={allSkillsWithMeta}
                  selectedSkill={selectedSkill}
                  onSelectSkill={setSelectedSkill}
                  fallback={null}
                />
              </Suspense>
              <p className="pb-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                Drag to rotate · Click any orbiting skill to inspect
              </p>
            </div>

            {/* Active Skill Inspector */}
            <div className="border-l-2 border-[var(--accent)] pl-6 lg:col-span-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Selected Skill
              </span>
              <div className="mt-4 flex items-center gap-3.5">
                <TechIcon iconKey={selectedSkill.iconKey} className="h-9 w-9" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {selectedSkill.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {selectedSkill.category}
                  </p>
                </div>
              </div>
              <p className="type-body mt-4 text-[var(--text-secondary)]">
                {selectedSkill.categoryDescription}
              </p>
            </div>
          </div>
        )}

        {/* Accessible Open Category List */}
        {staticSkillsGrid}
      </div>
    </section>
  );
}
