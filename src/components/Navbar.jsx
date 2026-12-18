import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  Briefcase,
  Activity,
  ArrowLeft,
} from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolio';
import { MOTION_MODES, useTheme } from '../context/ThemeContext';
import { useRouter } from '../context/RouterContext';
import ProfileModal from './ProfileModal';

const MOBILE_DRAWER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'playground', label: 'Playground' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const THEME_OPTIONS = [
  { id: 'light', label: 'Light Mode — Editorial', Icon: Sun },
  { id: 'dark', label: 'Dark Mode — 3D Bento Grid', Icon: Moon },
  { id: 'professional', label: 'Professional Mode — Executive Ivory', Icon: Briefcase },
];

const MOTION_ORDER = ['full', 'reduced', 'static'];

export default function Navbar() {
  const { theme, setTheme, motionMode, setMotionMode, isStatic, isDark, isMobileViewport } =
    useTheme();
  const { pathname, navigate } = useRouter();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const avatarButtonRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = (isMobileViewport ? MOBILE_DRAWER_LINKS : navLinks).map((l) => l.id);
    const updateActive = () => {
      if (isMobileViewport && pathname === '/') {
        setActiveSection('home');
        return;
      }
      const y = window.scrollY + 180;
      let current = isMobileViewport ? 'about' : 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, [isMobileViewport, pathname]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (isMobileViewport) {
      if (id === 'home') {
        navigate('/');
        return;
      }
      if (pathname !== '/portfolio') {
        navigate(`/portfolio#${id}`);
        return;
      }
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
  };

  const cycleMotionMode = () => {
    const idx = MOTION_ORDER.indexOf(motionMode);
    const next = MOTION_ORDER[(idx + 1) % MOTION_ORDER.length];
    setMotionMode(next);
  };

  return (
    <>
      <header
        style={{ backgroundColor: isDark ? 'transparent' : 'var(--nav-bg)' }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isDark
            ? 'px-3 pt-2.5 sm:px-6'
            : `border-b border-[var(--border)] backdrop-blur-md ${
                isScrolled ? 'shadow-[0_4px_20px_-12px_rgba(0,0,0,0.16)]' : ''
              }`
        }`}
      >
        <div
          style={isDark ? { backgroundColor: 'var(--nav-bg)' } : undefined}
          className={
            isDark
              ? isMobileViewport
                ? 'mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[rgba(212,175,119,0.32)] shadow-[0_14px_38px_-16px_rgba(6,78,59,0.45)] backdrop-blur-xl'
                : 'mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#818CF8]/30 shadow-[0_14px_40px_-18px_rgba(129,140,248,0.32)] backdrop-blur-xl'
              : ''
          }
        >
          {/* Scroll Progress Indicator */}
          <motion.div
            style={{ scaleX, backgroundColor: 'var(--accent)' }}
            className="h-[2px] w-full origin-left"
          />

          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8"
          >
            {/* Left: Optional Mobile Back Button + Stationary Circular Avatar + Logo Name */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              {isMobileViewport && pathname === '/portfolio' && (
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  aria-label="Back to Home cover page"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <button
                ref={avatarButtonRef}
                type="button"
                onClick={() => setProfileOpen(true)}
                aria-label="Open full-size profile photograph of Tummala Ram Sri Charan"
                className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border)] transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:h-10 sm:w-10"
              >
                <img
                  src={personalInfo.avatarImage}
                  alt="Tummala Ram Sri Charan"
                  style={{ filter: 'none' }}
                  className="block h-full w-full object-cover object-top"
                />
              </button>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="truncate font-display text-xs font-extrabold uppercase tracking-[0.08em] text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm sm:tracking-[0.12em]"
            >
              {personalInfo.name}
            </a>
          </div>

          {/* Center: Clean Minimal Navigation Links */}
          <ul className="hidden items-center gap-4 xl:flex xl:gap-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`relative py-1.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        style={{ backgroundColor: 'var(--accent)' }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Motion Mode, 3-Mode Theme Switcher, Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Motion Control Button */}
            <button
              type="button"
              onClick={cycleMotionMode}
              aria-label={`Animation setting: ${MOTION_MODES[motionMode].label}. Click to cycle.`}
              title={`Animation: ${MOTION_MODES[motionMode].label}`}
              className={`hidden items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] lg:inline-flex ${
                isDark ? 'bg-[var(--surface)]' : 'bg-[var(--bg-primary)]'
              }`}
            >
              <Activity className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="capitalize">{motionMode}</span>
            </button>

            {/* Three-Mode Theme Switcher (Sun, Moon, Briefcase) */}
            <div
              role="group"
              aria-label="Theme switcher"
              className="flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-primary)] p-0.5"
            >
              {THEME_OPTIONS.map(({ id, label, Icon }) => {
                const isSelected = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    aria-label={label}
                    aria-pressed={isSelected}
                    title={label}
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isSelected
                        ? 'text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="theme-switcher-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        style={{ backgroundColor: 'var(--accent)' }}
                        className="absolute inset-0 rounded-full"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] xl:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{ backgroundColor: 'var(--nav-bg)' }}
              className="overflow-hidden border-t border-[var(--border)] backdrop-blur-md xl:hidden"
            >
              <div className="mx-auto max-w-7xl px-6 py-5">
                <ul className="flex flex-col gap-1.5">
                  {(isMobileViewport ? MOBILE_DRAWER_LINKS : navLinks).map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={link.id === 'home' ? '/' : `/portfolio#${link.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(link.id);
                          }}
                          className={`flex items-center justify-between py-2 font-display text-base font-semibold transition-colors ${
                            isActive
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span
                              style={{ backgroundColor: 'var(--accent)' }}
                              className="h-[2px] w-6"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={cycleMotionMode}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    <Activity className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Motion: {MOTION_MODES[motionMode].label}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </header>

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        triggerRef={avatarButtonRef}
      />
    </>
  );
}
