import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import ResponsiveModal from './ResponsiveModal';

export default function ProfileModal({ isOpen, onClose, triggerRef }) {
  const osReducedMotion = useReducedMotion();
  const { isStatic } = useTheme();
  const noMotion = Boolean(osReducedMotion || isStatic);

  return (
    <ResponsiveModal
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      eyebrow="PROFILE PORTRAIT"
      title={personalInfo.fullName}
      subtitle={personalInfo.title}
      maxWidth="max-w-sm"
      labelledBy="profile-modal-name"
    >
      {/* Animated Frame Container — actual photograph remains natural and undistorted */}
      <motion.div
        initial={noMotion ? false : { scale: 0.95, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: noMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] shadow-inner"
      >
        <img
          src={personalInfo.avatarImage}
          alt="Shoulder-level portrait of Tummala Ram Sri Charan"
          style={{ filter: 'none' }}
          className="block aspect-[4/5] w-full select-none object-cover object-top sm:aspect-square"
        />
      </motion.div>

      <div className="mt-5 space-y-2.5 text-center">
        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{personalInfo.shortLocation}</span>
        </p>
        <p className="flex items-center justify-center gap-1.5 text-xs text-[var(--accent)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>B.Sc. Computer Science · BITS Pilani, Hyderabad</span>
        </p>
      </div>
    </ResponsiveModal>
  );
}
