import { useTheme } from '../context/ThemeContext';

export default function AnimatedBackground() {
  const { isDark, isProfessional, isMobileViewport } = useTheme();

  return (
    <div
      style={{ backgroundColor: 'var(--bg-primary)' }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Theme-Distinctive Grid Pattern */}
      <div
        className={`theme-grid-bg absolute inset-0 transition-opacity duration-300 ${
          isProfessional ? 'opacity-65' : isDark ? 'opacity-85' : 'opacity-75'
        }`}
      />

      {/* Top Atmospheric Glow Tailored per Theme & Breakpoint */}
      <div
        style={{
          background: isMobileViewport
            ? isDark
              ? 'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(6,78,59,0.42), rgba(45,212,191,0.08) 55%, transparent 80%)'
              : isProfessional
              ? 'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(181,165,138,0.16), transparent 72%)'
              : 'radial-gradient(ellipse 85% 48% at 50% 0%, rgba(6,78,59,0.12), rgba(212,175,119,0.14) 55%, transparent 78%)'
            : isDark
            ? 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(129,140,248,0.18), rgba(96,165,250,0.06) 45%, transparent 74%)'
            : isProfessional
            ? 'radial-gradient(ellipse 75% 40% at 50% 0%, rgba(181,165,138,0.16), transparent 72%)'
            : 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(199,217,235,0.42), transparent 72%)',
        }}
        className="absolute inset-0"
      />

      {/* Ambient Depth Washes */}
      <div
        style={{
          background: isMobileViewport
            ? isDark
              ? 'radial-gradient(circle, rgba(6,78,59,0.34), transparent 68%)'
              : isProfessional
              ? 'radial-gradient(circle, rgba(181,165,138,0.12), transparent 68%)'
              : 'radial-gradient(circle, rgba(212,175,119,0.18), transparent 68%)'
            : isDark
            ? 'radial-gradient(circle, rgba(196,181,253,0.12), transparent 68%)'
            : isProfessional
            ? 'radial-gradient(circle, rgba(181,165,138,0.12), transparent 68%)'
            : 'radial-gradient(circle, rgba(199,217,235,0.65), transparent 68%)',
        }}
        className="absolute -left-28 top-[22%] h-[30rem] w-[30rem] rounded-full blur-[110px]"
      />

      <div
        style={{
          background: isMobileViewport
            ? isDark
              ? 'radial-gradient(circle, rgba(45,212,191,0.12), transparent 70%)'
              : isProfessional
              ? 'radial-gradient(circle, rgba(232,226,214,0.5), transparent 70%)'
              : 'radial-gradient(circle, rgba(6,78,59,0.1), transparent 70%)'
            : isDark
            ? 'radial-gradient(circle, rgba(96,165,250,0.14), transparent 70%)'
            : isProfessional
            ? 'radial-gradient(circle, rgba(232,226,214,0.5), transparent 70%)'
            : 'radial-gradient(circle, rgba(84,125,165,0.14), transparent 70%)',
        }}
        className="absolute -right-24 bottom-[10%] h-[28rem] w-[28rem] rounded-full blur-[110px]"
      />
    </div>
  );
}
