import { lazy, Suspense, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Network, ArrowUpRight } from 'lucide-react';
import { marqueeTechs, skillCategories, skillConnections } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import TechIcon from './TechIcon';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

const SkillsUniverse3D = lazy(() => import('./three/SkillsUniverse3D'));

export default function Skills() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isDark } = useTheme();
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

  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillModalOpen, setSkillModalOpen] = useState(false);

  const activeConnectionInfo = selectedSkill
    ? skillConnections[selectedSkill.name] || {
        related: [],
        project: 'Portfolio Toolkit',
        note: selectedSkill.categoryDescription,
      }
    : null;

  const connectedSet = useMemo(() => {
    if (!activeConnectionInfo) return new Set();
    return new Set(activeConnectionInfo.related);
  }, [activeConnectionInfo]);

  const handleSelectByName = (name) => {
    const found = allSkillsWithMeta.find((s) => s.name === name);
    if (found) setSelectedSkill(found);
  };

  const handleSelectSkillWithMobilePopup = (skillObj, openPopupOnTap = false) => {
    setSelectedSkill(skillObj);
    if (openPopupOnTap || (typeof window !== 'undefined' && window.innerWidth < 1024)) {
      setSkillModalOpen(true);
    }
  };

  const bentoSpans = [
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-4',
    'md:col-span-4',
    'md:col-span-4',
  ];

  const staticSkillsGrid = isDark ? (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
      {skillCategories.map((group, idx) => (
        <motion.div
          key={group.category}
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, delay: idx * 0.04 }}
          className={bentoSpans[idx % bentoSpans.length]}
        >
          <BentoTile className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {group.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {group.skills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                const isConnected = connectedSet.has(skill.name);
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() =>
                      handleSelectSkillWithMobilePopup({
                        ...skill,
                        category: group.category,
                        categoryDescription: group.description,
                      })
                    }
                    className={`group flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:px-3.5 sm:text-sm ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_0_20px_rgba(129,140,248,0.3)]'
                        : isConnected
                        ? 'border-[var(--accent)] bg-[var(--bg-primary)] text-[var(--accent)]'
                        : 'border-[var(--border)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                    }`}
                  >
                    <TechIcon
                      iconKey={skill.iconKey}
                      className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </BentoTile>
        </motion.div>
      ))}
    </div>
  ) : (
    <div className="divide-y divide-[var(--border)]">
      {skillCategories.map((group, idx) => (
        <motion.div
          key={group.category}
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, delay: idx * 0.03 }}
          className="grid gap-5 py-6 md:grid-cols-12 md:items-start md:gap-10"
        >
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {group.category}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {group.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3.5 md:col-span-8">
            {group.skills.map((skill) => {
              const isSelected = selectedSkill?.name === skill.name;
              const isConnected = connectedSet.has(skill.name);
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() =>
                    handleSelectSkillWithMobilePopup({
                      ...skill,
                      category: group.category,
                      categoryDescription: group.description,
                    })
                  }
                  className={`group flex items-center gap-2.5 text-left text-sm font-medium transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-[15px] ${
                    isSelected
                      ? 'font-bold text-[var(--accent)]'
                      : isConnected
                      ? 'text-[var(--text-primary)] underline decoration-[var(--accent)]/60 underline-offset-4'
                      : 'text-[var(--text-primary)] hover:text-[var(--accent)]'
                  }`}
                >
                  <TechIcon
                    iconKey={skill.iconKey}
                    className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  />
                  <span>{skill.name}</span>
                </button>
              );
            })}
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
          initial={osReducedMotion || isStatic ? false : { opacity: 0, y: 12 }}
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
            Explore the interconnected skills network or browse by analytical and engineering category below.
          </p>
        </motion.div>

        {/* Preserved Sliding Technical Toolkit Marquee */}
        {osReducedMotion || isStatic ? (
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
            className={`relative mb-14 overflow-hidden py-5 backdrop-blur-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] ${
              isDark
                ? 'dark-bento-card'
                : 'border-y border-[var(--border)] bg-[var(--surface)]/70'
            }`}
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

        {/* Interactive 3D Technology Constellation */}
        {!osReducedMotion && !isStatic && (
          <div className="mb-14 grid items-stretch gap-6 lg:grid-cols-12">
            {isDark ? (
              <BentoTile data-cursor="3d" className="p-3 lg:col-span-8">
                <Suspense
                  fallback={
                    <div className="flex h-[380px] items-center justify-center text-sm text-[var(--text-secondary)]">
                      Loading 3D Technology Constellation...
                    </div>
                  }
                >
                  <SkillsUniverse3D
                    skills={allSkillsWithMeta}
                    selectedSkill={selectedSkill}
                    connectedSet={connectedSet}
                    onSelectSkill={(s) => handleSelectSkillWithMobilePopup(s, false)}
                    fallback={null}
                  />
                </Suspense>
                <p className="pb-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Drag to rotate · Click any node to highlight connected technologies
                </p>
              </BentoTile>
            ) : (
              <div
                data-cursor="3d"
                className="border-y border-[var(--border)] p-2 lg:col-span-8"
              >
                <Suspense
                  fallback={
                    <div className="flex h-[380px] items-center justify-center text-sm text-[var(--text-secondary)]">
                      Loading 3D Technology Constellation...
                    </div>
                  }
                >
                  <SkillsUniverse3D
                    skills={allSkillsWithMeta}
                    selectedSkill={selectedSkill}
                    connectedSet={connectedSet}
                    onSelectSkill={(s) => handleSelectSkillWithMobilePopup(s, false)}
                    fallback={null}
                  />
                </Suspense>
                <p className="pb-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Drag to rotate · Click any node to highlight connected technologies
                </p>
              </div>
            )}

            {/* Connected Skill Inspector */}
            {isDark ? (
              <BentoTile className="p-6 lg:col-span-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    <Network className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Technology Constellation</span>
                  </span>
                  {selectedSkill && (
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {selectedSkill ? (
                  <div className="mt-4">
                    <div className="flex items-center gap-3.5">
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

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeConnectionInfo.note}
                    </p>

                    <p className="mt-3 font-mono text-xs text-[var(--text-primary)]">
                      <span className="text-[var(--accent)]">Associated Work:</span>{' '}
                      {activeConnectionInfo.project}
                    </p>

                    {activeConnectionInfo.related.length > 0 && (
                      <div className="mt-4 border-t border-[var(--border)] pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Connected Technologies
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {activeConnectionInfo.related.map((relName) => (
                            <button
                              key={relName}
                              type="button"
                              onClick={() => handleSelectByName(relName)}
                              className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              {relName}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSkillModalOpen(true)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <span>Open Skill Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Select any technology node
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      Click a node in the 3D orbit (or any skill below) to highlight its connected tools, database relationships, and portfolio context.
                    </p>
                  </div>
                )}
              </BentoTile>
            ) : (
              <div className="border-l-2 border-[var(--accent)] p-5 lg:col-span-4 lg:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    <Network className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Technology Constellation</span>
                  </span>
                  {selectedSkill && (
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {selectedSkill ? (
                  <div className="mt-4">
                    <div className="flex items-center gap-3.5">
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

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeConnectionInfo.note}
                    </p>

                    <p className="mt-3 font-mono text-xs text-[var(--text-primary)]">
                      <span className="text-[var(--accent)]">Associated Work:</span>{' '}
                      {activeConnectionInfo.project}
                    </p>

                    {activeConnectionInfo.related.length > 0 && (
                      <div className="mt-4 border-t border-[var(--border)] pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Connected Technologies
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {activeConnectionInfo.related.map((relName) => (
                            <button
                              key={relName}
                              type="button"
                              onClick={() => handleSelectByName(relName)}
                              className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              {relName}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSkillModalOpen(true)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <span>Open Skill Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Select any technology node
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      Click a node in the 3D orbit (or any skill below) to highlight its connected tools, database relationships, and portfolio context.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Accessible Static Skills List */}
        {staticSkillsGrid}
      </div>

      {/* Interactive Skill Details & Related Experience Popup */}
      <ResponsiveModal
        isOpen={Boolean(skillModalOpen && selectedSkill)}
        onClose={() => setSkillModalOpen(false)}
        eyebrow={selectedSkill?.category || 'TECHNICAL SKILL'}
        title={selectedSkill?.name || ''}
        subtitle={selectedSkill?.categoryDescription || ''}
        labelledBy="skill-modal-title"
      >
        {selectedSkill && activeConnectionInfo && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4">
              <TechIcon iconKey={selectedSkill.iconKey} className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Applied Experience
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {activeConnectionInfo.project}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeConnectionInfo.note}
            </p>

            {activeConnectionInfo.related.length > 0 && (
              <div className="border-t border-[var(--border)] pt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Connected Technologies (Tap to Switch)
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeConnectionInfo.related.map((relName) => (
                    <button
                      key={relName}
                      type="button"
                      onClick={() => handleSelectByName(relName)}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
                    >
                      {relName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </ResponsiveModal>
    </section>
  );
}
