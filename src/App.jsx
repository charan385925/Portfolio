import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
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
import Contact from './components/Contact';
import Footer from './components/Footer';

const SharedExhibitionCanvas = lazy(() =>
  import('./components/three/SharedExhibitionCanvas')
);

export default function App() {
  const content = (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <DataPlayground />
        <Projects />
        <Education />
        <Certifications />
        <SoftSkills />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={content}>
          <SharedExhibitionCanvas>{content}</SharedExhibitionCanvas>
        </Suspense>
      </MotionConfig>
    </ThemeProvider>
  );
}
