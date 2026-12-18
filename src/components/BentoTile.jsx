import { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Interactive Dark Mode Bento Tile with localized mouse-tracking spotlight
 * and optional gentle perspective tilt for decorative containers.
 */
export default function BentoTile({
  children,
  className = '',
  tilt = false,
  as: Component = 'div',
  ...props
}) {
  const { isReduced, isStatic, isMobileViewport } = useTheme();
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [rot, setRot] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (isReduced || isStatic || (typeof window !== 'undefined' && window.innerWidth < 1024)) {
      return;
    }
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });

    if (tilt) {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setRot({ x: -ny * 4.5, y: nx * 4.5 });
    }
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
    if (tilt) setRot({ x: 0, y: 0 });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !isReduced && !isStatic
          ? {
              transform: `perspective(1100px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
              transition: spot.active
                ? 'transform 0.14s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
                : 'transform 0.45s ease-out, border-color 0.25s ease, box-shadow 0.25s ease',
            }
          : undefined
      }
      className={`dark-bento-card relative min-w-0 overflow-hidden ${className}`}
      {...props}
    >
      {/* Localized Mouse Spotlight (only visible inside Bento on hover) */}
      {!isStatic && (
        <div
          aria-hidden="true"
          style={{
            opacity: spot.active ? 1 : 0,
            background: isMobileViewport
              ? `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(45, 212, 191, 0.14), rgba(212, 175, 119, 0.08) 45%, transparent 72%)`
              : `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(129, 140, 248, 0.14), rgba(96, 165, 250, 0.06) 45%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
