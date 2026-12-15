import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Download, Clock, Sun, Moon, Briefcase } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import ProfileModal from './ProfileModal';

const THEME_OPTIONS = [
  { id: 'light', label: 'Light Mode (Arctic Silver)', Icon: Sun },
  { id: 'dark', label: 'Dark Mode (Midnight Glass)', Icon: Moon },
  { id: 'professional', label: 'Professional Mode (Executive Ivory)', Icon: Briefcase },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);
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
    const ids = navLinks.map((l) => l.id);
    const updateActive = () => {
      const y = window.scrollY + 170;
      let current = 'home';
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
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResumeClick = () => {
    setMobileMenuOpen(false);
    if (personalInfo.resumeAvailable) {
      const link = document.createElement('a');
      link.href = personalInfo.resumePath;
      link.download = 'Charan_Resume.pdf';
      link.click();
    } else {
      setResumeNotice(true);
      setTimeout(() => setResumeNotice(false), 4500);
    }
  };

  return (
    <>
      <header
        style={{ backgroundColor: 'var(--nav-bg)' }}
        className={`fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] backdrop-blur-md transition-all duration-300 ${
          isScrolled ? 'shadow-[0_4px_20px_-12px_rgba(0,0,0,0.16)]' : ''
        }`}
      >
        {/* Subtle Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX, backgroundColor: 'var(--accent)' }}
          className="h-[2px] w-full origin-left"
        />

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        >
          {/* Left: Stationary Circular Avatar (clickable popup) + Logo Name */}
          <div className="flex items-center gap-3">
            <button
              ref={avatarButtonRef}
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open full-size profile photograph of Tummala Ram Sri Charan"
              className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <img
                src={personalInfo.avatarImage}
                alt="Tummala Ram Sri Charan"
                className="block h-full w-full object-cover object-top"
              />
            </button>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-[15px]"
            >
              {personalInfo.name}
            </a>
          </div>

          {/* Center: Clean Minimal Navigation Links */}
          <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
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
                    className={`relative py-1.5 text-[13.5px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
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

          {/* Right: Unique 3-Mode Theme Switcher, Resume Link & Mobile Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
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
              onClick={handleResumeClick}
              aria-disabled={!personalInfo.resumeAvailable}
              className="editorial-link hidden items-center gap-1.5 py-1 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Pending Resume Notice Banner */}
        <AnimatePresence>
          {resumeNotice && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              role="status"
              className="border-t border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 text-center text-xs text-[var(--text-primary)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Resume PDF is pending upload — feel free to reach out via the Contact section.
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{ backgroundColor: 'var(--nav-bg)' }}
              className="overflow-hidden border-t border-[var(--border)] backdrop-blur-md lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-6 py-5">
                <ul className="flex flex-col gap-2.5">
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
                <div className="mt-4 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={handleResumeClick}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
                  >
                    <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>
                      Download Resume{!personalInfo.resumeAvailable ? ' (Pending)' : ''}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        triggerRef={avatarButtonRef}
      />
    </>
  );
}
