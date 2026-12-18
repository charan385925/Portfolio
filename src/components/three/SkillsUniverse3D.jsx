import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import WebGLErrorBoundary, {
  isWebGLAvailable,
  useDeviceCapabilities,
} from './WebGLErrorBoundary';

const _wireCol = new THREE.Color();
const _metalCol = new THREE.Color();
const _dimCol = new THREE.Color('#94A3B8');
const _blackCol = new THREE.Color('#000000');
const _projVec = new THREE.Vector3();

function SkillsOrbitScene({
  skills,
  selectedName,
  connectedSet,
  hoveredNameRef,
  pausedRef,
  themeRef,
  labelRefs,
  osReducedMotion,
  onSelectSkill,
  onHoverSkill,
}) {
  const { camera, size } = useThree();
  const coreGroupRef = useRef();
  const orbitGroupRef = useRef();
  const coreMatRef = useRef();
  const wireMatRef = useRef();
  const ringMatRef = useRef();
  const connLinesMatRef = useRef();

  const sharedSphereGeo = useMemo(() => new THREE.SphereGeometry(0.13, 14, 14), []);

  useEffect(() => () => sharedSphereGeo.dispose(), [sharedSphereGeo]);

  const nodeDefs = useMemo(() => {
    return skills.map((skill, idx) => {
      const ring = idx % 3;
      const radius = ring === 0 ? 2.1 : ring === 1 ? 2.65 : 3.15;
      const angle = (idx / skills.length) * Math.PI * 2;
      const y = ((idx % 5) - 2) * 0.42;
      return {
        skill,
        localPos: new THREE.Vector3(
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius
        ),
      };
    });
  }, [skills]);

  // Build connection line segments between selected node & its related nodes
  const connectionLinePositions = useMemo(() => {
    if (!selectedName) return new Float32Array(0);
    const sourceDef = nodeDefs.find((d) => d.skill.name === selectedName);
    if (!sourceDef) return new Float32Array(0);

    const segs = [];
    nodeDefs.forEach((d) => {
      if (d.skill.name !== selectedName && connectedSet.has(d.skill.name)) {
        segs.push(
          sourceDef.localPos.x,
          sourceDef.localPos.y,
          sourceDef.localPos.z,
          d.localPos.x,
          d.localPos.y,
          d.localPos.z
        );
      }
    });
    return new Float32Array(segs);
  }, [nodeDefs, selectedName, connectedSet]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const tState = themeRef.current;
    const { themeConfig, isDark, isProfessional, isStatic, isReduced } = tState;
    const colorLerp = Math.min(dt * 6, 1);

    _wireCol.set(themeConfig.threeWire);
    _metalCol.set(themeConfig.threeMetal);

    if (coreMatRef.current) coreMatRef.current.color.lerp(_metalCol, colorLerp);
    if (wireMatRef.current) wireMatRef.current.color.lerp(_wireCol, colorLerp);
    if (ringMatRef.current) ringMatRef.current.color.lerp(_wireCol, colorLerp);
    if (connLinesMatRef.current) connLinesMatRef.current.color.lerp(_wireCol, colorLerp);

    const speedMult =
      osReducedMotion || isStatic ? 0 : isReduced || isProfessional ? 0.35 : 1;

    if (coreGroupRef.current && speedMult > 0) {
      coreGroupRef.current.rotation.y += dt * 0.2 * speedMult;
      coreGroupRef.current.rotation.x += dt * 0.07 * speedMult;
    }

    if (orbitGroupRef.current && !pausedRef.current && speedMult > 0) {
      orbitGroupRef.current.rotation.y += dt * 0.13 * speedMult;
    }

    if (orbitGroupRef.current) {
      orbitGroupRef.current.updateMatrixWorld();
      const matrixWorld = orbitGroupRef.current.matrixWorld;

      nodeDefs.forEach((def, idx) => {
        const el = labelRefs.current[idx];
        const mesh = orbitGroupRef.current.children[idx];

        const isSelected = def.skill.name === selectedName;
        const isConnected = connectedSet.has(def.skill.name);
        const isHovered = def.skill.name === hoveredNameRef.current;
        const hasSelection = Boolean(selectedName);

        if (mesh) {
          const targetScale = isSelected ? 1.55 : isConnected || isHovered ? 1.25 : 0.92;
          mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.14));
          if (mesh.material) {
            const col =
              isSelected || isConnected || isHovered
                ? _wireCol
                : hasSelection
                ? _dimCol
                : _metalCol;
            mesh.material.color.lerp(col, colorLerp);
            mesh.material.emissive.lerp(
              (isSelected || isConnected) && isDark ? _wireCol : _blackCol,
              colorLerp
            );
          }
        }

        if (!el) return;
        _projVec.copy(def.localPos).applyMatrix4(matrixWorld).project(camera);

        const x = (_projVec.x * 0.5 + 0.5) * size.width;
        const y = (-_projVec.y * 0.5 + 0.5) * size.height - 18;
        const edgePad = Math.min(72, Math.max(46, size.width * 0.21));
        const clampedX = Math.max(edgePad, Math.min(size.width - edgePad, x));
        const clampedY = Math.max(22, Math.min(size.height - 22, y));
        const depthOrder = Math.max(1, Math.min(20, Math.round((1 - _projVec.z) * 10)));

        const baseOpacity =
          _projVec.z > 0.99 ? 0 : Math.max(0.45, Math.min(1, 1.15 - (_projVec.z - 0.5)));
        const dimFactor =
          hasSelection && !isSelected && !isConnected && !isHovered ? 0.35 : 1;

        el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.zIndex = String(isSelected ? 22 : depthOrder);
        el.style.opacity = String((baseOpacity * dimFactor).toFixed(2));
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 6, 4]} intensity={1.1} />
      <pointLight position={[-4, -4, 3]} intensity={0.6} />

      {/* Central 3D Data Core */}
      <group ref={coreGroupRef}>
        <mesh>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshPhysicalMaterial
            ref={coreMatRef}
            metalness={0.62}
            roughness={0.22}
            transparent
            opacity={0.86}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.06, 1]} />
          <meshStandardMaterial ref={wireMatRef} wireframe transparent opacity={0.42} />
        </mesh>
      </group>

      {/* Orbital Ring Guides */}
      {[2.1, 2.65, 3.15].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2 + (i - 1) * 0.16, 0, i * 0.22]}>
          <torusGeometry args={[r, 0.01, 10, 64]} />
          <meshStandardMaterial
            ref={i === 0 ? ringMatRef : undefined}
            color="#7894B5"
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}

      {/* Orbiting Skill Nodes + Highlighted Constellation Edges */}
      <group ref={orbitGroupRef}>
        {nodeDefs.map(({ skill, localPos }) => (
          <mesh
            key={skill.name}
            geometry={sharedSphereGeo}
            position={localPos}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverSkill(skill.name);
            }}
            onPointerOut={() => onHoverSkill(null)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectSkill(skill);
            }}
          >
            <meshStandardMaterial metalness={0.5} roughness={0.25} />
          </mesh>
        ))}

        {connectionLinePositions.length > 0 && (
          <lineSegments key={selectedName}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={connectionLinePositions.length / 3}
                array={connectionLinePositions}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial ref={connLinesMatRef} transparent opacity={0.75} />
          </lineSegments>
        )}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.65}
        onStart={() => {
          pausedRef.current = true;
        }}
        onEnd={() => {
          pausedRef.current = false;
        }}
      />
    </>
  );
}

export default function SkillsUniverse3D({
  skills,
  selectedSkill,
  connectedSet,
  onSelectSkill,
  fallback,
}) {
  const osReducedMotion = useReducedMotion();
  const { isMobile } = useDeviceCapabilities();
  const themeState = useTheme();
  const [contextLost, setContextLost] = useState(false);

  const themeRef = useRef(themeState);
  themeRef.current = themeState;

  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '140px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const pausedRef = useRef(false);
  const hoveredNameRef = useRef(null);
  const labelRefs = useRef([]);

  const handleHoverSkill = (name) => {
    hoveredNameRef.current = name;
    pausedRef.current = name !== null;
  };

  if (!isWebGLAvailable() || contextLost) {
    return fallback || null;
  }

  const pauseLoop = osReducedMotion || themeState.isStatic || !inView || tabHidden;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        hoveredNameRef.current = null;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
      onTouchEnd={() => {
        pausedRef.current = false;
      }}
      className="relative h-[320px] w-full overflow-hidden rounded-xl sm:h-[400px] lg:h-[430px]"
      aria-label="Interactive 3D skills constellation"
    >
      <WebGLErrorBoundary fallback={fallback || null}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 1.4, isMobile ? 8.8 : 6.8], fov: 44 }}
          frameloop={pauseLoop ? 'demand' : 'always'}
          gl={{ alpha: true, antialias: !isMobile }}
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
          <SkillsOrbitScene
            skills={skills}
            selectedName={selectedSkill?.name || null}
            connectedSet={connectedSet}
            hoveredNameRef={hoveredNameRef}
            pausedRef={pausedRef}
            themeRef={themeRef}
            labelRefs={labelRefs}
            osReducedMotion={osReducedMotion}
            onSelectSkill={onSelectSkill}
            onHoverSkill={handleHoverSkill}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Projected Skill Buttons Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {skills.map((skill, idx) => {
          const isSelected = selectedSkill?.name === skill.name;
          const isConnected = connectedSet.has(skill.name);
          return (
            <button
              key={skill.name}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              type="button"
              onMouseEnter={() => handleHoverSkill(skill.name)}
              onMouseLeave={() => handleHoverSkill(null)}
              onClick={() => onSelectSkill(skill)}
              style={{
                left: 0,
                top: 0,
                backgroundColor: isSelected
                  ? 'var(--accent)'
                  : isConnected
                  ? 'var(--bg-secondary)'
                  : 'var(--surface)',
                color: isSelected
                  ? 'var(--accent-contrast)'
                  : 'var(--text-primary)',
                borderColor:
                  isSelected || isConnected ? 'var(--accent)' : 'var(--border)',
              }}
              className="pointer-events-auto absolute max-w-[125px] truncate whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold shadow-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:max-w-none sm:px-2.5 sm:text-[11px]"
            >
              {skill.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
