import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTextMode, setIsTextMode] = useState(false);
  const [sparkling, setSparkling] = useState(false);

  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);
  const sparkleTimerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const syncAvailability = () => {
      const ok = mq.matches;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    syncAvailability();
    mq.addEventListener('change', syncAvailability);

    return () => {
      mq.removeEventListener('change', syncAvailability);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.42;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.42;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const handleMouseMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) {
        setIsTextMode(false);
        setIsHovering(false);
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setIsTextMode(true);
        setIsHovering(false);
      } else if (
        target.closest(
          'a, button, [role="button"], [data-cursor="interactive"], [data-cursor="view"], [data-cursor="3d"]'
        )
      ) {
        setIsTextMode(false);
        setIsHovering(true);
      } else {
        setIsTextMode(false);
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => {
      if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
      setSparkling(true);
      sparkleTimerRef.current = setTimeout(() => {
        setSparkling(false);
      }, 360);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, visible]);

  if (!enabled || !visible || isTextMode) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[9px] -mt-[9px]"
    >
      {/* Small 18x18 Star Icon (precise clicking, theme-colored, sparkles on click) */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className={`transition-transform duration-150 ${
          sparkling
            ? 'scale-125 animate-pulse'
            : isHovering
            ? 'scale-110'
            : 'scale-100'
        }`}
      >
        {/* Crisp 4-point star */}
        <path
          d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z"
          fill="var(--accent)"
          stroke="var(--text-primary)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Sparkle / blink rays shown briefly when selected/clicked */}
        {sparkling && (
          <g stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round">
            <line x1="4.5" y1="4.5" x2="7.2" y2="7.2" />
            <line x1="19.5" y1="4.5" x2="16.8" y2="7.2" />
            <line x1="4.5" y1="19.5" x2="7.2" y2="16.8" />
            <line x1="19.5" y1="19.5" x2="16.8" y2="16.8" />
          </g>
        )}
      </svg>
    </div>
  );
}
