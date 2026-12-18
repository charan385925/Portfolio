import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import WebGLErrorBoundary, {
  isWebGLAvailable,
  useDeviceCapabilities,
} from './WebGLErrorBoundary';
import { ExhibitionContext } from './exhibitionContext';

export default function SharedExhibitionCanvas({ children }) {
  const prefersReducedMotion = useReducedMotion();
  const { isLowPower } = useDeviceCapabilities();
  const themeState = useTheme();
  const [contextLost, setContextLost] = useState(false);

  const themeRef = useRef(themeState);
  themeRef.current = themeState;

  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePointer = (clientX, clientY) => {
      if (!window.innerWidth || !window.innerHeight) return;
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((clientY / window.innerHeight) * 2 - 1);
    };

    const onMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  useEffect(() => {
    const onVisibilityChange = () => {
      setTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const webglOk = isWebGLAvailable() && !contextLost;
  const pauseLoop = prefersReducedMotion || themeState.isStatic || tabHidden;

  return (
    <ExhibitionContext.Provider
      value={{
        themeRef,
        pointerRef,
        isLowPower,
        prefersReducedMotion,
        webglOk,
      }}
    >
      {children}

      {/* Single Shared WebGL Canvas Scissored Strictly to Each Section View */}
      {webglOk && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
        >
          <WebGLErrorBoundary fallback={null}>
            <Canvas
              dpr={isLowPower ? [1, 1.25] : [1, 1.5]}
              frameloop={pauseLoop ? 'demand' : 'always'}
              gl={{
                alpha: true,
                antialias: !isLowPower,
                powerPreference: 'high-performance',
              }}
              onCreated={({ gl }) => {
                const dom = gl.domElement;
                dom.addEventListener(
                  'webglcontextlost',
                  (e) => {
                    e.preventDefault();
                    setContextLost(true);
                  },
                  false
                );
                dom.addEventListener(
                  'webglcontextrestored',
                  () => setContextLost(false),
                  false
                );
              }}
            >
              <View.Port />
            </Canvas>
          </WebGLErrorBoundary>
        </div>
      )}
    </ExhibitionContext.Provider>
  );
}
