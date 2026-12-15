import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Compass,
  Sun,
  Moon,
  Briefcase,
  Sparkles,
  FileUser,
  Download,
  X,
  CornerDownLeft,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolio';

export default function CommandMenu({
  isOpen,
  onClose,
  onOpenQuickView,
  onTriggerResume,
}) {
  const { setTheme, setMotionMode, isStatic } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const scrollTo = (id) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
    };

    return [
      { id: 'nav-home', group: 'Navigate', label: 'Home', Icon: Compass, run: () => scrollTo('home') },
      { id: 'nav-about', group: 'Navigate', label: 'About Me', Icon: Compass, run: () => scrollTo('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills & Constellation', Icon: Compass, run: () => scrollTo('skills') },
      { id: 'nav-playground', group: 'Navigate', label: 'Data Playground', Icon: Compass, run: () => scrollTo('playground') },
      { id: 'nav-projects', group: 'Navigate', label: 'Featured Projects', Icon: Compass, run: () => scrollTo('projects') },
      { id: 'nav-education', group: 'Navigate', label: 'Education', Icon: Compass, run: () => scrollTo('education') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', Icon: Compass, run: () => scrollTo('contact') },
      {
        id: 'act-quickview',
        group: 'Actions',
        label: 'Open Recruiter Quick-View',
        Icon: FileUser,
        run: () => {
          onClose();
          onOpenQuickView();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: personalInfo.resumeAvailable ? 'Download Resume PDF' : 'Resume (Pending Upload)',
        Icon: Download,
        run: () => {
          onClose();
          onTriggerResume();
        },
      },
      {
        id: 'theme-light',
        group: 'Themes',
        label: 'Theme: Light Mode (Arctic Silver)',
        Icon: Sun,
        run: () => {
          setTheme('light');
          onClose();
        },
      },
      {
        id: 'theme-dark',
        group: 'Themes',
        label: 'Theme: Dark Mode (Midnight Glass)',
        Icon: Moon,
        run: () => {
          setTheme('dark');
          onClose();
        },
      },
      {
        id: 'theme-pro',
        group: 'Themes',
        label: 'Theme: Professional Mode (Executive Ivory)',
        Icon: Briefcase,
        run: () => {
          setTheme('professional');
          onClose();
        },
      },
      {
        id: 'motion-full',
        group: 'Motion',
        label: 'Motion: Full Motion',
        Icon: Sparkles,
        run: () => {
          setMotionMode('full');
          onClose();
        },
      },
      {
        id: 'motion-reduced',
        group: 'Motion',
        label: 'Motion: Reduced Motion',
        Icon: Sparkles,
        run: () => {
          setMotionMode('reduced');
          onClose();
        },
      },
      {
        id: 'motion-static',
        group: 'Motion',
        label: 'Motion: Static Experience',
        Icon: Sparkles,
        run: () => {
          setMotionMode('static');
          onClose();
        },
      },
    ];
  }, [isStatic, onClose, onOpenQuickView, onTriggerResume, setMotionMode, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={isStatic ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={isStatic ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command menu"
        >
          <motion.div
            initial={isStatic ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isStatic ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, switch theme, or open Quick-View..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]/65 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="rounded-md p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-[var(--text-secondary)]">
                  No matching commands found.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const Icon = item.Icon;
                  return (
                    <li key={item.id} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                          <span>{item.group}</span>
                          {isActive && <CornerDownLeft className="h-3.5 w-3.5 text-[var(--accent)]" />}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-primary)]/60 px-4 py-2 text-[11px] text-[var(--text-secondary)]">
              <span>Use ↑ ↓ to navigate · Enter to select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
