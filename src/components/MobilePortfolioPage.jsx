import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useTheme } from '../context/ThemeContext';
import About from './About';
import Skills from './Skills';
import DataPlayground from './DataPlayground';
import Projects from './Projects';
import Education from './Education';
import Certifications from './Certifications';
import Achievements from './Achievements';
import SoftSkills from './SoftSkills';
import ResumeSection from './ResumeSection';
import Contact from './Contact';

const MOBILE_SECTION_JUMPS = [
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

export default function MobilePortfolioPage() {
  const { navigate, hash } = useRouter();
  const { isStatic, isDark } = useTheme();

  // Support deep link jumping (e.g., from Mobile Navbar hamburger menu -> /portfolio#projects)
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = hash.replace('#', '');
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
      }
    }, 160);
    return () => clearTimeout(timer);
  }, [hash, isStatic]);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className={isDark ? 'pt-[72px]' : 'pt-[58px]'}>
      {/* Quick Section Jump Strip (Back button is in the Navbar above & after Contact below) */}
      <div
        style={{ backgroundColor: 'var(--nav-bg)' }}
        className={`sticky z-30 border-b border-[var(--border)] px-4 py-2.5 backdrop-blur-md ${
          isDark ? 'top-[68px]' : 'top-[57px]'
        }`}
      >
        <div
          aria-label="Jump to portfolio section"
          className="no-scrollbar mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto"
        >
          {MOBILE_SECTION_JUMPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/85 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] active:scale-95"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ordered Portfolio Sections (About Me -> Contact) */}
      <About />
      <Skills />
      <DataPlayground />
      <Projects />
      <Education />
      <Certifications />
      <Achievements />
      <SoftSkills />
      <ResumeSection />
      <Contact />

      {/* Bottom Back to Home CTA After Contact */}
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="flex justify-center border-t border-[var(--border)] pt-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}
