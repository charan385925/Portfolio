import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useRouter } from '../context/RouterContext';
import { Home3DView } from './three/SectionScenes3D';
import ProfileModal from './ProfileModal';

export default function MobileCoverPage() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isReduced, isDark } = useTheme();
  const { navigate } = useRouter();
  const disableTyping = Boolean(osReducedMotion || isStatic);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(
    disableTyping ? personalInfo.roles[0] : ''
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const photoTriggerRef = useRef(null);

  useEffect(() => {
    if (disableTyping) {
      setDisplayedText(personalInfo.roles[0]);
      return;
    }

    const currentRole = personalInfo.roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 34);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, disableTyping]);

  const noMotion = Boolean(osReducedMotion || isStatic || isReduced);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100dvh] flex-col justify-center overflow-x-clip px-4 pb-8 pt-20 sm:px-6"
    >
      {/* Restricted Home 3D Canvas (never leaks onto /portfolio) */}
      <Home3DView />

      {/* Subtle Scrim Ensuring Sharp Mobile Readability Over 3D Elements */}
      <div
        style={{ background: 'var(--hero-scrim)' }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* 1. Original Natural Color Profile Photo (Shoulder-Level Crop + Animated Luxury Frame) */}
        <div className="relative mb-6 flex items-center justify-center">
          {/* Outer Animated Orbital Champagne Gold Ring (photo itself stays static) */}
          <div
            aria-hidden="true"
            style={{
              borderColor: isDark
                ? 'rgba(212, 175, 119, 0.55)'
                : 'rgba(6, 78, 59, 0.35)',
            }}
            className={`pointer-events-none absolute -inset-3 rounded-full border border-dashed ${
              noMotion ? '' : 'animate-orbit-slow'
            }`}
          />

          {/* Secondary Aqua Teal / Emerald Counter-Orbital Ring */}
          <div
            aria-hidden="true"
            style={{
              borderColor: isDark
                ? 'rgba(45, 212, 191, 0.4)'
                : 'rgba(212, 175, 119, 0.55)',
            }}
            className={`pointer-events-none absolute -inset-1.5 rounded-full border ${
              noMotion ? '' : 'animate-orbit-reverse'
            }`}
          />

          {/* Subtle Radial Halo Behind Portrait Frame */}
          <div
            aria-hidden="true"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(6,78,59,0.55) 0%, rgba(45,212,191,0.18) 55%, transparent 75%)'
                : 'radial-gradient(circle, rgba(212,175,119,0.38) 0%, rgba(6,78,59,0.12) 60%, transparent 75%)',
            }}
            className="pointer-events-none absolute -inset-6 rounded-full blur-xl"
          />

          <button
            ref={photoTriggerRef}
            type="button"
            onClick={() => setProfileOpen(true)}
            aria-label="View portrait details of Tummala Ram Sri Charan"
            style={{
              borderColor: isDark ? '#D4AF77' : '#064E3B',
              boxShadow: isDark
                ? '0 16px 40px -12px rgba(6, 78, 59, 0.7), 0 0 0 3px rgba(45, 212, 191, 0.16)'
                : '0 16px 36px -14px rgba(11, 18, 32, 0.25), 0 0 0 3px rgba(212, 175, 119, 0.28)',
            }}
            className="relative h-40 w-40 overflow-hidden rounded-full border-2 bg-[var(--surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] min-[375px]:h-44 min-[375px]:w-44"
          >
            {/* Stationary Natural Color Portrait (Zero grayscale/monochrome filter) */}
            <img
              src={personalInfo.avatarImage}
              alt="Natural color portrait of Charan Tummala from head to shoulders"
              style={{ filter: 'none' }}
              className="block h-full w-full select-none object-cover object-top"
            />
          </button>
        </div>

        {/* 2. Greeting & Name */}
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-secondary)]">
          {personalInfo.greeting}
        </p>

        <h1 className="type-hero-name mt-1.5 font-display font-bold tracking-tight text-[var(--text-primary)]">
          {personalInfo.name}
        </h1>

        {/* 3. Animated Job Title */}
        <div
          className="mt-2.5 flex min-h-[2.2rem] items-center justify-center gap-1.5 font-display text-lg font-semibold text-[var(--accent)] min-[375px]:text-xl"
          aria-live="polite"
        >
          <span>{displayedText}</span>
          {!disableTyping && (
            <span
              style={{ backgroundColor: 'var(--accent)' }}
              className="inline-block h-5 w-[2px] animate-pulse"
              aria-hidden="true"
            />
          )}
        </div>

        {/* 4. Existing Professional Introduction */}
        <p className="type-body mt-4 max-w-sm text-[var(--text-secondary)]">
          {personalInfo.heroDescription}
        </p>

        {/* 5. Prominent Animated Explore My Portfolio CTA */}
        <motion.button
          type="button"
          onClick={() => navigate('/portfolio')}
          whileTap={noMotion ? undefined : { scale: 0.97 }}
          style={
            isDark
              ? {
                  background: 'linear-gradient(135deg, #064E3B 0%, #0D9488 55%, #2DD4BF 100%)',
                  borderColor: 'rgba(212, 175, 119, 0.55)',
                  color: '#F8FAFC',
                  boxShadow: '0 14px 34px -10px rgba(45, 212, 191, 0.42)',
                }
              : {
                  background: 'linear-gradient(135deg, #064E3B 0%, #0F766E 100%)',
                  borderColor: '#D4AF77',
                  color: '#FAF8F2',
                  boxShadow: '0 14px 32px -12px rgba(6, 78, 59, 0.45)',
                }
          }
          className="group mt-7 inline-flex w-full max-w-[290px] items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-display text-sm font-bold tracking-wide transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span>Explore My Portfolio</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>

        {/* 6. Existing Social Links */}
        <div className="mt-7 flex items-center justify-center gap-6">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-2 py-1 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <FaLinkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>

          <span className="h-3.5 w-px bg-[var(--border)]" aria-hidden="true" />

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-2 py-1 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <FaGithub className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        triggerRef={photoTriggerRef}
      />
    </section>
  );
}
