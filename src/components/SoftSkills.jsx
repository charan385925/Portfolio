import { motion, useReducedMotion } from 'framer-motion';
import { Users, MessageSquare, Lightbulb, Clock, RefreshCw } from 'lucide-react';
import { softSkillsData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';

const SOFT_SKILL_ICONS = {
  Users,
  MessageSquare,
  Lightbulb,
  Clock,
  RefreshCw,
};

export default function SoftSkills() {
  const prefersReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(prefersReducedMotion || isStatic || isReduced);

  return (
    <section id="soft-skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        <motion.div
          initial={noMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: noMotion ? 0 : 0.5 }}
          className="mb-10"
        >
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            INTERPERSONAL STRENGTHS
          </span>
          <h2 className="type-section-heading mt-2 font-display font-bold tracking-tight text-[var(--text-primary)]">
            Beyond the Keyboard
          </h2>
        </motion.div>

        {isDark ? (
          /* Design 2: 6-Col Asymmetric Bento Cluster in Dark Mode */
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {softSkillsData.map((skill, idx) => {
              const Icon = SOFT_SKILL_ICONS[skill.icon] || Lightbulb;
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <motion.div
                  key={skill.title}
                  initial={noMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : idx * 0.06 }}
                  className={spanClass}
                >
                  <BentoTile className="flex items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/80 text-[var(--accent)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                        {skill.title}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                      0{idx + 1}
                    </span>
                  </BentoTile>
                </motion.div>
              );
            })}
          </div>
        ) : (
        <div className="flex flex-wrap items-baseline gap-x-7 gap-y-5 sm:gap-x-10 sm:gap-y-6">
          {softSkillsData.map((skill, idx) => {
            const Icon = SOFT_SKILL_ICONS[skill.icon] || Lightbulb;
            return (
              <motion.div
                key={skill.title}
                initial={noMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : idx * 0.06 }}
                className="group inline-flex items-center gap-3"
              >
                <Icon
                  className="h-5 w-5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span
                  className={`font-display tracking-tight text-[var(--text-primary)] ${
                    skill.emphasis === 'bold'
                      ? 'text-2xl font-extrabold sm:text-3xl'
                      : 'text-xl font-semibold sm:text-2xl'
                  }`}
                >
                  {skill.title}
                </span>
                {idx < softSkillsData.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-2 hidden text-xl font-light text-[var(--border)] sm:inline-block"
                  >
                    /
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
