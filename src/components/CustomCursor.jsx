import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverMode, setHoverMode] = useState('default'); // 'default' | 'interactive' | 'view' | 'text'
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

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
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetPos.current.x}px, ${targetPos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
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
        setHoverMode('default');
        return;
      }

      if (
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        setHoverMode('text');
      } else if (target.closest('[data-cursor="view"]')) {
        setHoverMode('view');
      } else if (
        target.closest('a, button, [role="button"], [data-cursor="interactive"]')
      ) {
        setHoverMode('interactive');
      } else {
        setHoverMode('default');
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled, visible]);

  if (!enabled || !visible || hoverMode === 'text') return null;

  const isView = hoverMode === 'view';
  const isInteractive = hoverMode === 'interactive';

  const ringSize = isView ? 54 : isInteractive ? 40 : 28;
  const ringScale = pressed ? 0.82 : 1;

  return (
    <>
      {/* Inner Solid Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] transition-opacity duration-150"
        style={{ opacity: isView ? 0 : 1 }}
      >
        <span className="block h-[6px] w-[6px] rounded-full bg-[#252A30]" />
      </div>

      {/* Smooth Following Outer Circular Outline */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center"
        style={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          transition:
            'width 0.2s ease, height 0.2s ease, margin 0.2s ease, opacity 0.2s ease',
        }}
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full border transition-all duration-200 ${
            isView
              ? 'border-[#252A30] bg-white/85 backdrop-blur-sm'
              : isInteractive
              ? 'border-[#252A30]/80 bg-[#647D91]/10'
              : 'border-[#647D91]/60'
          }`}
          style={{ transform: `scale(${ringScale})` }}
        >
          {isView && (
            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#252A30]">
              View
            </span>
          )}
        </div>
      </div>
    </>
  );
}
