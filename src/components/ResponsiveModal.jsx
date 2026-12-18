import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * Shared accessible popup container:
 * - Centered modal on desktop/tablet (`sm:` and up)
 * - Smooth animated bottom sheet on mobile (`< 640px`)
 * - Background dimming/blur, internal scroll, Escape & backdrop close,
 *   keyboard Tab trapping, trigger focus restoration, and body scroll lock.
 */
export default function ResponsiveModal({
  isOpen,
  onClose,
  title,
  subtitle,
  eyebrow,
  headerActions,
  maxWidth = 'max-w-2xl',
  labelledBy = 'responsive-modal-title',
  triggerRef,
  children,
}) {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark, isMobileViewport } = useTheme();
  const noMotion = Boolean(osReducedMotion || isStatic);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 35);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (triggerRef?.current) {
        triggerRef.current.focus();
      } else if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={noMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={noMotion ? undefined : { opacity: 0 }}
          transition={{ duration: noMotion ? 0 : 0.2 }}
          onClick={onClose}
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          className="fixed inset-0 z-[110] flex items-end justify-center p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
        >
          <motion.div
            ref={dialogRef}
            initial={
              noMotion
                ? false
                : isReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              noMotion
                ? undefined
                : isReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{ duration: noMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: isDark
                ? isMobileViewport
                  ? '#0B1220'
                  : '#141420'
                : 'var(--surface)',
            }}
            className={`relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[var(--border)] shadow-2xl sm:max-h-[86vh] sm:rounded-2xl ${maxWidth} ${
              isDark
                ? isMobileViewport
                  ? 'ring-1 ring-[#D4AF77]/35'
                  : 'ring-1 ring-[#818CF8]/25'
                : ''
            }`}
          >
            {/* Mobile Bottom Sheet Grabber */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border)]" />
            </div>

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 pb-4 pt-3 sm:px-7 sm:pt-5">
              <div className="min-w-0">
                {eyebrow && (
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    {eyebrow}
                  </span>
                )}
                <h2
                  id={labelledBy}
                  className="mt-1 break-words font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {subtitle}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {headerActions}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close popup"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 pb-7 sm:px-7 sm:py-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
