import { useTheme } from '../context/ThemeContext';

export default function AnimatedBackground() {
  const { isDark, isProfessional } = useTheme();

  return (
    <div
      style={{ backgroundColor: 'var(--bg-primary)' }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Subtle Theme-Adaptive Dotted Grid */}
      <div
        className={`bg-dotted-grid absolute inset-0 ${
          isProfessional ? 'opacity-25' : 'opacity-45'
        }`}
      />

      {/* Ambient Atmospheric Washes */}
      <div
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(102,153,255,0.12), transparent 68%)'
            : isProfessional
            ? 'radial-gradient(circle, rgba(181,165,138,0.12), transparent 68%)'
            : 'radial-gradient(circle, rgba(120,148,181,0.14), transparent 68%)',
        }}
        className="absolute -left-28 top-[28%] h-[28rem] w-[28rem] rounded-full blur-[95px]"
      />

      <div
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(18,28,44,0.85), transparent 70%)'
            : isProfessional
            ? 'radial-gradient(circle, rgba(232,226,214,0.55), transparent 70%)'
            : 'radial-gradient(circle, rgba(223,231,239,0.7), transparent 70%)',
        }}
        className="absolute -right-24 bottom-[12%] h-[26rem] w-[26rem] rounded-full blur-[100px]"
      />
    </div>
  );
}
