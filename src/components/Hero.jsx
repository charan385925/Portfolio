import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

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
      className="relative flex min-h-screen items-stretch overflow-hidden bg-gradient-to-br from-[#F4F6F8] via-[#EEF2F5] to-[#E3E9EF] pt-20"
    >
      {/* Subtle Reference-Inspired Diagonal Lines Behind Portrait */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-[0.09]"
        >
          <motion.line
            x1="760"
            y1="720"
            x2="1320"
            y2="160"
            stroke="#647D91"
            strokeWidth="12"
            strokeLinecap="round"
            animate={prefersReducedMotion ? undefined : { x1: [760, 774, 760], x2: [1320, 1334, 1320] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <line
            x1="790"
            y1="440"
            x2="1080"
            y2="150"
            stroke="#647D91"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <motion.line
            x1="1080"
            y1="790"
            x2="1420"
            y2="450"
            stroke="#647D91"
            strokeWidth="6"
            strokeLinecap="round"
            animate={prefersReducedMotion ? undefined : { y1: [790, 775, 790], y2: [450, 435, 450] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="885" cy="485" r="7" fill="#647D91" />
          <circle cx="1295" cy="485" r="10" fill="#647D91" />
        </svg>

        {/* Soft Mist Blue Ambient Gradient on Right */}
        <div className="absolute bottom-0 right-[6%] h-[28rem] w-[28rem] rounded-full bg-[#647D91]/[0.07] blur-[110px]" />
      </div>

      {/* Spacious Two-Column Editorial Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
        {/* Left Column: Intro, Name, Animated Role, Description & Links */}
        <div className="my-auto py-12 lg:w-[52%] lg:py-24">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display text-2xl font-normal tracking-tight text-[#252A30] sm:text-[1.75rem]"
          >
            {personalInfo.greeting}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="type-hero-name mt-2 font-display font-bold tracking-tight text-[#252A30]"
          >
            {personalInfo.name}
          </motion.h1>

          {/* Animated Rotating Job Titles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="type-hero-role mt-3 flex min-h-[2.4rem] items-center gap-2 font-display font-normal text-[#626B75]"
            aria-live="polite"
          >
            <span>{displayedText}</span>
            {!prefersReducedMotion && (
              <span
                className="inline-block h-6 w-[2px] animate-pulse bg-[#647D91]"
                aria-hidden="true"
              />
            )}
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="type-body mt-6 max-w-xl text-[#626B75]"
          >
            {personalInfo.heroDescription}
          </motion.p>

          {/* Underlined Resume Link & View My Work Link (Reference Style) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-7"
          >
            <button
              type="button"
              onClick={handleResumeClick}
              aria-disabled={!personalInfo.resumeAvailable}
              className="group inline-flex items-center gap-2 border-b-[1.5px] border-[#252A30] pb-1 font-display text-base font-medium text-[#252A30] transition-colors hover:border-[#647D91] hover:text-[#647D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
            >
              <span>Download Resume</span>
              {!personalInfo.resumeAvailable && (
                <span className="text-xs font-normal text-[#626B75]">(Pending)</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="editorial-link group gap-2 pb-1 font-display text-base font-medium text-[#647D91] transition-colors hover:text-[#252A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
            >
              <span>View My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>

          <AnimatePresence>
            {resumeNotice && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-xs text-[#626B75]"
              >
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#647D91]" aria-hidden="true" />
                <span>
                  Resume PDF is pending upload to public/resume/Charan_Resume.pdf. Use Contact to request it directly.
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Professional Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-9 flex items-center gap-6"
          >
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="editorial-link group gap-2 text-sm font-medium text-[#626B75] transition-colors hover:text-[#252A30]"
            >
              <FaLinkedin className="h-4 w-4 text-[#647D91]" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>

            <span className="h-3.5 w-px bg-[#DCE2E8]" aria-hidden="true" />

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="editorial-link group gap-2 text-sm font-medium text-[#626B75] transition-colors hover:text-[#252A30]"
            >
              <FaGithub className="h-4 w-4 text-[#647D91]" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Column (~45-50% desktop width): Completely Static Seamless B&W Cutout Portrait Aligned to Bottom */}
        <div className="flex items-end justify-center self-end lg:w-[46%] lg:justify-end">
          <img
            src={personalInfo.heroPortrait}
            alt="Black and white portrait of Charan Tummala"
            className="block max-h-[560px] w-auto max-w-[330px] select-none object-contain object-bottom sm:max-w-[380px] lg:max-h-[calc(100vh-7rem)] lg:max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
