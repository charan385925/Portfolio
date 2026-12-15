import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';
import { Home3DView } from './three/SectionScenes3D';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(
    prefersReducedMotion ? personalInfo.roles[0] : ''
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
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
  }, [displayedText, isDeleting, roleIndex, prefersReducedMotion]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResumeClick = () => {
    if (personalInfo.resumeAvailable) {
      const link = document.createElement('a');
      link.href = personalInfo.resumePath;
      link.download = 'Charan_Resume.pdf';
      link.click();
    } else {
      setResumeNotice(true);
      setTimeout(() => setResumeNotice(false), 5500);
    }
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-stretch overflow-hidden pt-20"
    >
      {/* Section-Bounded Home 3D Scene (scrolls away naturally with #home) */}
      <Home3DView />

      {/* Subtle Diagonal Reference Lines Behind Portrait */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-[0.09]"
        >
          <line
            x1="760"
            y1="720"
            x2="1320"
            y2="160"
            stroke="var(--accent)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <line
            x1="790"
            y1="440"
            x2="1080"
            y2="150"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="1080"
            y1="790"
            x2="1420"
            y2="450"
            stroke="var(--accent)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Preserved Two-Column Editorial Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
        {/* Left Column: Intro, Name, Animated Role, Description & Links */}
        <div className="my-auto py-12 lg:w-[52%] lg:py-24">
          <p className="font-display text-2xl font-normal tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
            {personalInfo.greeting}
          </p>

          <h1 className="type-hero-name mt-2 font-display font-bold tracking-tight text-[var(--text-primary)]">
            {personalInfo.name}
          </h1>

          {/* Animated Rotating Job Titles */}
          <div
            className="type-hero-role mt-3 flex min-h-[2.4rem] items-center gap-2 font-display font-normal text-[var(--text-secondary)]"
            aria-live="polite"
          >
            <span>{displayedText}</span>
            {!prefersReducedMotion && (
              <span
                style={{ backgroundColor: 'var(--accent)' }}
                className="inline-block h-6 w-[2px] animate-pulse"
                aria-hidden="true"
              />
            )}
          </div>

          <p className="type-body mt-6 max-w-xl text-[var(--text-secondary)]">
            {personalInfo.heroDescription}
          </p>

          {/* Underlined Resume Link & View My Work Link */}
          <div className="mt-8 flex flex-wrap items-center gap-7">
            <button
              type="button"
              onClick={handleResumeClick}
              aria-disabled={!personalInfo.resumeAvailable}
              className="group inline-flex items-center gap-2 border-b-[1.5px] border-[var(--text-primary)] pb-1 font-display text-base font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Download Resume</span>
              {!personalInfo.resumeAvailable && (
                <span className="text-xs font-normal text-[var(--text-secondary)]">
                  (Pending)
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="editorial-link group gap-2 pb-1 font-display text-base font-medium text-[var(--accent)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>View My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <AnimatePresence>
            {resumeNotice && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]"
              >
                <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  Resume PDF is pending upload to public/resume/Charan_Resume.pdf. Use Contact to request it directly.
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Professional Social Links */}
          <div className="mt-9 flex items-center gap-6">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="editorial-link group gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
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
              className="editorial-link group gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <FaGithub className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Completely Static Preserved B&W Cutout Portrait Aligned to Bottom */}
        <div className="flex items-end justify-center self-end lg:w-[46%] lg:justify-end">
          <img
            src={personalInfo.heroPortrait}
            alt="Black and white portrait of Charan Tummala"
            style={{ filter: 'var(--portrait-filter)' }}
            className="block max-h-[560px] w-auto max-w-[330px] select-none object-contain object-bottom sm:max-w-[380px] lg:max-h-[calc(100vh-7rem)] lg:max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
