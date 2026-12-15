import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Download, Clock } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolio';
import ProfileModal from './ProfileModal';

export default function Navbar() {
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#DCE2E8] bg-white/90 shadow-[0_4px_20px_-12px_rgba(37,42,48,0.12)] backdrop-blur-md'
            : 'border-b border-[#DCE2E8]/70 bg-white/95'
        }`}
      >
        {/* Subtle Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-[#647D91]"
        />

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        >
          {/* Left: Circular Avatar (clickable popup) + Logo Name/Initials */}
          <div className="flex items-center gap-3">
            <button
              ref={avatarButtonRef}
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open full-size profile photograph of Tummala Ram Sri Charan"
              className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#DCE2E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91]"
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
              className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#252A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91] sm:text-[15px]"
            >
              {personalInfo.name}
            </a>
          </div>

          {/* Center: Clean Minimal Navigation Links */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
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
                    className={`relative py-1.5 text-[14px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91] ${
                      isActive
                        ? 'text-[#252A30]'
                        : 'text-[#626B75] hover:text-[#252A30]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#647D91]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Resume Link & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleResumeClick}
              aria-disabled={!personalInfo.resumeAvailable}
              className="editorial-link hidden items-center gap-1.5 py-1 text-[14px] font-semibold text-[#252A30] transition-colors hover:text-[#647D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center text-[#252A30] transition-colors hover:text-[#647D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#647D91] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Pending Resume Notice Banner (when clicked before PDF added) */}
        <AnimatePresence>
          {resumeNotice && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              role="status"
              className="border-t border-[#DCE2E8] bg-[#E3E9EF]/90 px-4 py-2 text-center text-xs text-[#252A30]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#647D91]" aria-hidden="true" />
                Resume PDF is pending upload — feel free to reach out via the Contact section.
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="overflow-hidden border-t border-[#DCE2E8] bg-white/95 backdrop-blur-md lg:hidden"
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
                              ? 'text-[#647D91]'
                              : 'text-[#626B75] hover:text-[#252A30]'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="h-[2px] w-6 bg-[#647D91]" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 border-t border-[#DCE2E8] pt-4">
                  <button
                    type="button"
                    onClick={handleResumeClick}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#252A30]"
                  >
                    <Download className="h-4 w-4 text-[#647D91]" aria-hidden="true" />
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
