import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, Sparkles, MapPin, GraduationCap, Download, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, aboutContent } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Home3DView } from './three/SectionScenes3D';
import ResponsiveModal from './ResponsiveModal';

export default function Hero() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isDark } = useTheme();
  const disableTyping = osReducedMotion || isStatic;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(
    disableTyping ? personalInfo.roles[0] : ''
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);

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

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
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
      className="relative isolate flex min-h-[100dvh] items-stretch overflow-hidden pt-16 sm:pt-20"
    >
      {/* Section-Bounded Home 3D Scene (scrolls away naturally with #home) */}
      <Home3DView />

      {/* Subtle Scrim Behind Left Text Column to Guarantee WCAG AA Readability */}
      <div
        style={{ background: 'var(--hero-scrim)' }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Subtle Diagonal Drafting Lines in Light/Pro vs Coordinate Radial Glow in Dark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {isDark ? (
          <div
            style={{
              background:
                'radial-gradient(circle at 76% 48%, rgba(129, 140, 248, 0.22) 0%, rgba(96, 165, 250, 0.08) 44%, transparent 72%)',
            }}
            className="h-full w-full"
          />
        ) : (
          <svg
            viewBox="0 0 1440 820"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-[0.14]"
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
        )}
      </div>

      {/* Preserved Two-Column Editorial Hero — Vertically Centered Alignment Beside Name & Intro */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8">
        {/* Left Column: Intro, Name, Animated Role, Description & Links */}
        <div className="my-auto min-w-0 py-8 sm:py-12 lg:w-[52%] lg:py-16">
          <p className="font-display text-2xl font-normal tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
            {personalInfo.greeting}
          </p>

          <h1 className="type-hero-name mt-2 font-display font-bold tracking-tight text-[var(--text-primary)]">
            {personalInfo.name}
          </h1>

          {/* Animated Rotating Job Titles */}
          <div
            className="type-hero-role mt-3 flex min-h-[2.4rem] items-center gap-2 font-display font-medium text-[var(--text-secondary)]"
            aria-live="polite"
          >
            <span>{displayedText}</span>
            {!disableTyping && (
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

          {/* Actions — Underlined Editorial in Light/Pro vs Bento Action Pills in Dark Mode */}
          <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={handleResumeClick}
              aria-disabled={!personalInfo.resumeAvailable}
              className={
                isDark
                  ? 'dark-bento-card inline-flex items-center gap-2 px-5 py-2.5 font-display text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
                  : 'group inline-flex items-center gap-2 border-b-[1.5px] border-[var(--text-primary)] pb-1 font-display text-base font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
              }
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
              className={
                isDark
                  ? 'inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
                  : 'editorial-link group gap-2 pb-1 font-display text-base font-semibold text-[var(--accent)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
              }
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

          {/* Professional Social Links & Overview Popup Trigger */}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-9 sm:gap-6">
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

            <span className="hidden h-3.5 w-px bg-[var(--border)] sm:inline-block" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setOverviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/75 px-3 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Overview</span>
            </button>
          </div>

          {isDark && (
            <div className="mt-7 grid max-w-lg grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 sm:mt-8 sm:gap-3">
              <div className="dark-bento-card min-w-0 px-3 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Degree
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[var(--text-primary)]">
                  B.Sc. CS · 7.8
                </p>
              </div>
              <div className="dark-bento-card min-w-0 px-3 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Focus
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[var(--text-primary)]">
                  SQL · Python
                </p>
              </div>
              <div className="dark-bento-card min-w-0 px-3 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Status
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[var(--text-primary)]">
                  Grad 2027
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Static Preserved B&W Portrait Aligned Directly Beside Name & Professional Details */}
        <div className="flex items-center justify-center self-center lg:w-[46%] lg:justify-end">
          <img
            src={personalInfo.heroPortrait}
            alt="Black and white portrait of Charan Tummala"
            style={{ filter: 'var(--portrait-filter)' }}
            className="block max-h-[380px] w-auto max-w-[280px] select-none object-contain object-center sm:max-h-[480px] sm:max-w-[360px] lg:max-h-[540px] lg:max-w-full xl:max-h-[600px]"
          />
        </div>
      </div>

      {/* Home Overview Popup */}
      <ResponsiveModal
        isOpen={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        eyebrow="PROFESSIONAL OVERVIEW"
        title={personalInfo.fullName}
        subtitle={personalInfo.title}
        labelledBy="home-overview-modal-title"
      >
        <div className="space-y-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>{personalInfo.heroDescription}</p>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Role Focus &amp; Core Tracks
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {personalInfo.roles.map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  BITS Pilani, Hyderabad
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  B.Sc. Computer Science · CGPA 7.8
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {personalInfo.shortLocation}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {aboutContent.careerInterests}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setOverviewOpen(false);
                scrollTo('projects');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
            >
              <span>Explore Featured Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setOverviewOpen(false);
                scrollTo('contact');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Contact Me</span>
            </button>
            <a
              href={personalInfo.resumePath}
              download="Charan_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
            {personalInfo.resumeLiveUrl && (
              <a
                href={personalInfo.resumeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-1 text-xs font-semibold text-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Resume</span>
              </a>
            )}
          </div>
        </div>
      </ResponsiveModal>
    </section>
  );
}
