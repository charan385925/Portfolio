import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { verifiedAchievements } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import BentoTile from './BentoTile';
import ResponsiveModal from './ResponsiveModal';

export default function Achievements() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const noMotion = Boolean(osReducedMotion || isStatic || isReduced);
  const [selected, setSelected] = useState(null);

  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="theme-divider mb-12" aria-hidden="true" />

        <motion.div
          initial={noMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: noMotion ? 0 : 0.45 }}
          className="mb-10"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
              07 /
            </span>
            <h2 className="type-section-heading font-display font-bold tracking-tight text-[var(--text-primary)]">
              Achievements
            </h2>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Verified credentials, academic standing, and documented technical milestones. Tap any item to inspect details.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {verifiedAchievements.map((item, idx) => {
            const cardBody = (
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.status}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs font-semibold text-[var(--accent)]">
                  <span>View Achievement Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            );

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                initial={noMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: noMotion ? 0 : 0.45, delay: noMotion ? 0 : idx * 0.06 }}
                className="min-w-0 text-left active:scale-[0.99]"
              >
                {isDark ? (
                  <BentoTile className="h-full p-5">{cardBody}</BentoTile>
                ) : (
                  <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 transition-colors hover:border-[var(--accent)]">
                    {cardBody}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Achievement Detail Popup */}
      <ResponsiveModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected?.status || 'ACHIEVEMENT'}
        title={selected?.title || ''}
        subtitle={selected?.issuer || ''}
        labelledBy="achievement-item-modal-title"
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 px-4 py-3 text-xs font-medium text-[var(--text-primary)]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{selected.date}</span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selected.summary}
            </p>

            {(selected.verifyUrl || selected.fileUrl) && (
              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                {selected.verifyUrl && (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-90"
                  >
                    <span>Verify / Source Link</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {selected.fileUrl && (
                  <a
                    href={selected.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <span>Open Certificate PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </ResponsiveModal>
    </section>
  );
}
