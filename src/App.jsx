import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import DataPlayground from './components/DataPlayground';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import SoftSkills from './components/SoftSkills';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCoverPage from './components/MobileCoverPage';
import MobilePortfolioPage from './components/MobilePortfolioPage';

const SharedExhibitionCanvas = lazy(() =>
  import('./components/three/SharedExhibitionCanvas')
);

function AppShell() {
  const osReducedMotion = useReducedMotion();
  const { isStatic, isReduced } = useTheme();
  const { pathname, hash, isMobileViewport } = useRouter();
  const noMotion = Boolean(osReducedMotion || isStatic || isReduced);

  // If opened directly via /portfolio#hash on Desktop, jump cleanly to target section
  useEffect(() => {
    if (isMobileViewport) return;
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: isStatic ? 'auto' : 'smooth', block: 'start' });
    } else if (pathname === '/portfolio') {
      const el = document.getElementById('about');
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [isMobileViewport, pathname, hash, isStatic]);

  const showFooter = !isMobileViewport || pathname === '/portfolio';

  const content = (
    <div className="relative min-h-[100dvh] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-10">
        {isMobileViewport ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={
                noMotion
                  ? false
                  : { opacity: 0, y: pathname === '/portfolio' ? 18 : -16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                noMotion
                  ? undefined
                  : { opacity: 0, y: pathname === '/portfolio' ? -14 : 14 }
              }
              transition={{ duration: noMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {pathname === '/portfolio' ? <MobilePortfolioPage /> : <MobileCoverPage />}
            </motion.div>
          </AnimatePresence>
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <DataPlayground />
            <Projects />
            <Education />
            <Certifications />
            <SoftSkills />
            <ResumeSection />
            <Contact />
          </>
        )}
      </main>

      {showFooter && (
        <div className="relative z-10">
          <Footer />
        </div>
      )}
    </div>
  );

  return (
    <Suspense fallback={content}>
      <SharedExhibitionCanvas>{content}</SharedExhibitionCanvas>
    </Suspense>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <AppShell />
        </MotionConfig>
      </ThemeProvider>
    </RouterProvider>
  );
}
