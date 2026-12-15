import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Compass } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { About3DView } from './three/SectionScenes3D';

function highlightEditorialKeywords(text) {
  const keywords = [
    'Data Analytics',
    'Database Management',
    'Full Stack Development',
    'Generative AI',
    'SQL',
    'Python',
    'Microsoft Excel',
    'relational database design',
    'exploratory data analysis',
  ];
  const regex = new RegExp(`(${keywords.join('|')})`, 'g');
  return text.split(regex).map((part, idx) => {
    if (keywords.includes(part)) {
      return (
        <span
          key={idx}
          className="font-semibold text-[var(--text-primary)] underline decoration-[var(--accent)]/60 underline-offset-4"
        >
          {part}
        </span>
      );
    }
    return part;
  });
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(prefersReducedMotion || isStatic || isReduced);

  return (
    <section id="about" className="relative isolate py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-14" aria-hidden="true" />

        {isDark ? (
          /* Design 2: Asymmetric Bento Grid Layout in Dark Mode */
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Tile 1: Main Editorial & Narrative Bento Tile */}
            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.5 }}
              className="dark-bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                      {aboutContent.sectionNumber} /
                    </span>
                    <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                      {aboutContent.heading}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                    Profile Overview
                  </span>
                </div>

                <blockquote className="mt-6 border-l-2 border-[var(--accent)] pl-5">
                  <p className="type-subheading font-display font-medium text-[var(--text-primary)]">
                    {aboutContent.statement}
                  </p>
                </blockquote>

                <div className="type-body mt-6 space-y-4 text-[var(--text-secondary)]">
                  {aboutContent.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{highlightEditorialKeywords(paragraph)}</p>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-5 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/60 px-3.5 py-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/60 px-3.5 py-1.5">
                  <Compass className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{aboutContent.careerInterests}</span>
                </span>
              </div>
            </motion.div>

            {/* Tile 2: 3D Data Transformation Sculpture Bento Tile */}
            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.5, delay: noMotion ? 0 : 0.05 }}
              className="dark-bento-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-5"
              data-cursor="3d"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Interactive 3D Model
                </span>
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                  Raw -&gt; Structured
                </span>
              </div>
              <About3DView />
            </motion.div>

            {/* Bottom Row: Three Varied Metric Bento Cards */}
            {aboutContent.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={noMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : idx * 0.05 }}
                className={`dark-bento-card flex items-baseline justify-between gap-4 p-6 ${
                  idx === 1 ? 'md:col-span-4 lg:col-span-4' : 'md:col-span-4 lg:col-span-4'
                }`}
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    0{idx + 1} · Metric
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                    {metric.label}
                  </p>
                </div>
                <p className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {metric.value}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Light & Pro Modes: Clean Open Editorial Composition */}
            <motion.div
              initial={noMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.5 }}
              className="lg:col-span-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                  {aboutContent.sectionNumber} /
                </span>
                <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
                  {aboutContent.heading}
                </h2>
              </div>

              <blockquote className="mt-6 border-l-2 border-[var(--accent)] pl-5">
                <p className="type-subheading font-display font-medium text-[var(--text-primary)]">
                  {aboutContent.statement}
                </p>
              </blockquote>

              <div className="mt-6" data-cursor="3d">
                <About3DView />
              </div>
            </motion.div>

            <motion.div
              initial={noMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: noMotion ? 0 : 0.5, delay: noMotion ? 0 : 0.06 }}
              className="lg:col-span-7"
            >
              <div className="type-body space-y-5 text-[var(--text-secondary)]">
                {aboutContent.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{highlightEditorialKeywords(paragraph)}</p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[var(--border)] py-7 sm:grid-cols-3 sm:gap-0">
                {aboutContent.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`${
                      idx > 0 ? 'sm:border-l sm:border-[var(--border)] sm:pl-7' : ''
                    } ${idx < aboutContent.metrics.length - 1 ? 'sm:pr-7' : ''}`}
                  >
                    <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{aboutContent.careerInterests}</span>
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
