import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, View } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionInput } from './exhibitionContext';

// Scratch colors to avoid per-frame allocations
const _wire = new THREE.Color();
const _metal = new THREE.Color();
const _node = new THREE.Color();
const _light = new THREE.Color();
const _black = new THREE.Color('#000000');

function getMotionMultiplier(themeState, osReduced) {
  if (osReduced || themeState.isStatic) return 0;
  if (themeState.isReduced || themeState.isProfessional) return 0.35;
  return 1;
}

/* =========================================================
   1. HOME SECTION 3D SCENE (Strictly Contained Inside #home)
   Analytical Halo, Wireframe Sphere, 3D Data Bars & Particles
   ========================================================= */
function HomeSceneContent() {
  const { themeRef, pointerRef, isLowPower, prefersReducedMotion } =
    useExhibitionInput();
  const { camera, size } = useThree();
  const isNarrow = size.width < 640;

  const wireSphereRef = useRef();
  const octaRef = useRef();
  const ringRef = useRef();
  const barsRef = useRef();

  const wireMatRef = useRef();
  const octaMatRef = useRef();
  const ringMatRef = useRef();
  const barMatEvenRef = useRef();
  const barMatOddRef = useRef();
  const pointsMatRef = useRef();
  const linesMatRef = useRef();
  const ambientRef = useRef();
  const dirLightRef = useRef();
  const rimLightRef = useRef();

  const smoothPointer = useRef({ x: 0, y: 0 });
  const barHeights = useMemo(() => [0.55, 0.98, 0.72, 1.32, 0.88], []);

  const particleCount = isLowPower ? 14 : 24;
  const { particlePos, linePos } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const r = 3.3 + (i % 4) * 0.9;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * r * 1.4,
          Math.sin(angle) * (r * 0.65),
          -2.6 - (i % 3) * 1.1
        )
      );
    }
    const pArr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      pArr[i * 3] = p.x;
      pArr[i * 3 + 1] = p.y;
      pArr[i * 3 + 2] = p.z;
    });
    const segs = [];
    for (let i = 0; i < pts.length; i++) {
      const next = pts[(i + 1) % pts.length];
      segs.push(pts[i].x, pts[i].y, pts[i].z, next.x, next.y, next.z);
    }
    return { particlePos: pArr, linePos: new Float32Array(segs) };
  }, [particleCount]);

  const geos = useMemo(
    () => ({
      sphere: new THREE.IcosahedronGeometry(1.2, 1),
      octa: new THREE.OctahedronGeometry(0.6, 0),
      ring: new THREE.TorusGeometry(3.25, 0.015, 12, 72),
      bar: new THREE.BoxGeometry(0.18, 1, 0.18),
    }),
    []
  );

  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const tState = themeRef.current;
    const { themeConfig, isDark, isProfessional } = tState;
    const speedMult = getMotionMultiplier(tState, prefersReducedMotion);
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _metal.set(themeConfig.threeMetal);
    _node.set(themeConfig.threeNode);
    _light.set(themeConfig.threeAccentLight);

    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(_wire, lerpF);
      wireMatRef.current.opacity = THREE.MathUtils.lerp(
        wireMatRef.current.opacity,
        isProfessional ? 0.18 : isDark ? 0.34 : 0.24,
        lerpF
      );
    }
    if (octaMatRef.current) {
      octaMatRef.current.color.lerp(_metal, lerpF);
      octaMatRef.current.emissive.lerp(isDark ? _wire : _black, lerpF);
      octaMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        octaMatRef.current.emissiveIntensity,
        isDark ? 0.32 : 0.04,
        lerpF
      );
      octaMatRef.current.metalness = THREE.MathUtils.lerp(
        octaMatRef.current.metalness,
        isDark ? 0.85 : 0.45,
        lerpF
      );
      octaMatRef.current.roughness = THREE.MathUtils.lerp(
        octaMatRef.current.roughness,
        isDark ? 0.16 : 0.24,
        lerpF
      );
      octaMatRef.current.opacity = THREE.MathUtils.lerp(
        octaMatRef.current.opacity,
        isProfessional ? 0.45 : isDark ? 0.82 : 0.68,
        lerpF
      );
    }
    if (ringMatRef.current) {
      ringMatRef.current.color.lerp(_wire, lerpF);
      ringMatRef.current.opacity = THREE.MathUtils.lerp(
        ringMatRef.current.opacity,
        isProfessional ? 0.14 : isDark ? 0.34 : 0.2,
        lerpF
      );
    }
    if (barMatEvenRef.current) barMatEvenRef.current.color.lerp(_wire, lerpF);
    if (barMatOddRef.current) barMatOddRef.current.color.lerp(_metal, lerpF);
    if (pointsMatRef.current) pointsMatRef.current.color.lerp(_node, lerpF);
    if (linesMatRef.current) linesMatRef.current.color.lerp(_wire, lerpF);
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isDark ? 0.72 : 0.98,
        lerpF
      );
    }
    if (dirLightRef.current) dirLightRef.current.color.lerp(_light, lerpF);
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(_wire, lerpF);
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        isDark ? 2.4 : 0.65,
        lerpF
      );
    }

    if (wireSphereRef.current && speedMult > 0) {
      wireSphereRef.current.rotation.y += dt * 0.15 * speedMult;
      wireSphereRef.current.rotation.x += dt * 0.06 * speedMult;
    }
    if (octaRef.current && speedMult > 0) {
      octaRef.current.rotation.y -= dt * 0.2 * speedMult;
      octaRef.current.rotation.z += dt * 0.09 * speedMult;
    }
    if (ringRef.current && speedMult > 0) {
      ringRef.current.rotation.z += dt * 0.08 * speedMult;
    }

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerRef.current.x,
      0.045
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerRef.current.y,
      0.045
    );

    if (!isLowPower && speedMult > 0) {
      camera.position.x = smoothPointer.current.x * 0.24 * speedMult;
      camera.position.y = smoothPointer.current.y * 0.16 * speedMult;
      camera.lookAt(0, 0, -2.5);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6.4]} fov={45} />
      <ambientLight ref={ambientRef} intensity={0.9} />
      <directionalLight ref={dirLightRef} position={[5, 6, 4]} intensity={1.15} />
      <pointLight ref={rimLightRef} position={[-4, 2, -1]} intensity={0.9} />

      <group scale={isNarrow ? 0.84 : 1}>
        {/* Wireframe sphere strictly in upper-left margin */}
        <mesh
          ref={wireSphereRef}
          geometry={geos.sphere}
          position={isNarrow ? [-1.95, 2.3, -3.9] : isLowPower ? [-2.2, 2.35, -3.9] : [-4.3, 1.95, -3.3]}
        >
          <meshStandardMaterial ref={wireMatRef} wireframe transparent opacity={0.24} />
        </mesh>

        {/* Metallic crystal octahedron on upper-right margin */}
        <mesh
          ref={octaRef}
          geometry={geos.octa}
          position={isNarrow ? [1.85, 2.35, -3.9] : isLowPower ? [2.1, 2.4, -3.9] : [4.6, 2.1, -3.5]}
        >
          <meshPhysicalMaterial
            ref={octaMatRef}
            metalness={0.68}
            roughness={0.2}
            transparent
            opacity={0.72}
          />
        </mesh>

        <mesh
          ref={ringRef}
          geometry={geos.ring}
          position={[0.2, 0.1, -5.2]}
          rotation={[Math.PI / 3.1, 0.2, 0]}
        >
          <meshStandardMaterial ref={ringMatRef} transparent opacity={0.18} />
        </mesh>

        {!isLowPower && (
          <group ref={barsRef} position={[-4.3, -1.75, -2.6]} rotation={[0.14, 0.48, 0]}>
            {barHeights.map((h, i) => (
              <mesh
                key={i}
                geometry={geos.bar}
                position={[(i - 2) * 0.3, h / 2, 0]}
                scale={[1, h, 1]}
              >
                <meshStandardMaterial
                  ref={i % 2 === 0 ? barMatEvenRef : barMatOddRef}
                  metalness={0.5}
                  roughness={0.25}
                  transparent
                  opacity={0.38}
                />
              </mesh>
            ))}
          </group>
        )}

        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePos.length / 3}
              array={particlePos}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial ref={pointsMatRef} size={0.065} transparent opacity={0.38} sizeAttenuation />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePos.length / 3}
              array={linePos}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial ref={linesMatRef} transparent opacity={0.1} />
        </lineSegments>
      </group>
    </>
  );
}

export function Home3DView() {
  const ctx = useExhibitionInput();
  if (!ctx?.webglOk) return null;

  return (
    <View
      className="pointer-events-none absolute inset-0"
      style={{ position: 'absolute', inset: 0 }}
    >
      <HomeSceneContent />
    </View>
  );
}

/* =========================================================
   2. ABOUT SECTION: DATA TRANSFORMATION SCULPTURE
   Scattered data nodes gradually converging into organized structure
   ========================================================= */
function AboutSculptureContent() {
  const { themeRef, pointerRef, prefersReducedMotion } = useExhibitionInput();
  const { size } = useThree();
  const isNarrow = size.width < 360;
  const groupRef = useRef();
  const coreRef = useRef();
  const nodesRef = useRef([]);
  const wireMatRef = useRef();
  const coreMatRef = useRef();
  const nodeMatRef = useRef();
  const strutMatRef = useRef();
  const phaseRef = useRef(0);
  const smoothMouse = useRef({ x: 0, y: 0 });

  // Paired (scattered -> structured) positions representing raw data -> insights
  const nodePairs = useMemo(() => {
    const structured = [
      [1.15, 0, 0],
      [-1.15, 0, 0],
      [0, 1.15, 0],
      [0, -1.15, 0],
      [0, 0, 1.15],
      [0, 0, -1.15],
      [0.82, 0.82, 0.82],
      [-0.82, 0.82, 0.82],
      [0.82, -0.82, 0.82],
      [-0.82, -0.82, 0.82],
      [0.82, 0.82, -0.82],
      [-0.82, 0.82, -0.82],
    ];
    return structured.map((target, idx) => {
      const angle = idx * 1.37;
      const spread = 1.65 + (idx % 3) * 0.25;
      const scattered = [
        Math.cos(angle) * spread,
        Math.sin(angle * 1.4) * spread * 0.85,
        Math.cos(angle * 0.7) * 1.1,
      ];
      return {
        scattered: new THREE.Vector3(...scattered),
        structured: new THREE.Vector3(...target),
      };
    });
  }, []);

  const geos = useMemo(
    () => ({
      wireGeo: new THREE.OctahedronGeometry(1.15, 0),
      coreGeo: new THREE.IcosahedronGeometry(0.46, 0),
      satGeo: new THREE.BoxGeometry(0.13, 0.13, 0.13),
    }),
    []
  );

  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const tState = themeRef.current;
    const { themeConfig, isDark } = tState;
    const speedMult = getMotionMultiplier(tState, prefersReducedMotion);
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _metal.set(themeConfig.threeMetal);

    if (wireMatRef.current) wireMatRef.current.color.lerp(_wire, lerpF);
    if (coreMatRef.current) coreMatRef.current.color.lerp(_metal, lerpF);
    if (strutMatRef.current) strutMatRef.current.color.lerp(_wire, lerpF);
    if (nodeMatRef.current) {
      nodeMatRef.current.color.lerp(_wire, lerpF);
      nodeMatRef.current.emissive.lerp(isDark ? _wire : _black, lerpF);
    }

    if (speedMult > 0) {
      phaseRef.current += dt * 0.65 * speedMult;
    }

    // Converge from scattered (0.15) to structured (1.0) smoothly
    const convergence = speedMult === 0 ? 1 : Math.sin(phaseRef.current) * 0.42 + 0.58;

    nodePairs.forEach((pair, idx) => {
      const mesh = nodesRef.current[idx];
      if (mesh) {
        mesh.position.lerpVectors(pair.scattered, pair.structured, convergence);
        mesh.rotation.x += dt * 0.4 * speedMult;
        mesh.rotation.y += dt * 0.3 * speedMult;
      }
    });

    smoothMouse.current.x = THREE.MathUtils.lerp(
      smoothMouse.current.x,
      pointerRef.current.x,
      0.05
    );
    smoothMouse.current.y = THREE.MathUtils.lerp(
      smoothMouse.current.y,
      pointerRef.current.y,
      0.05
    );

    if (groupRef.current) {
      if (speedMult > 0) groupRef.current.rotation.y += dt * 0.22 * speedMult;
      groupRef.current.rotation.x = smoothMouse.current.y * 0.22;
      groupRef.current.rotation.z = -smoothMouse.current.x * 0.16;
    }
    if (coreRef.current && speedMult > 0) {
      coreRef.current.rotation.y -= dt * 0.25 * speedMult;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={42} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 4]} intensity={1.2} />

      <group ref={groupRef} scale={isNarrow ? 0.86 : 1}>
        <mesh geometry={geos.wireGeo}>
          <meshStandardMaterial ref={wireMatRef} wireframe transparent opacity={0.42} />
        </mesh>

        <mesh ref={coreRef} geometry={geos.coreGeo}>
          <meshPhysicalMaterial
            ref={coreMatRef}
            metalness={0.68}
            roughness={0.18}
            transparent
            opacity={0.85}
          />
        </mesh>

        {nodePairs.map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              nodesRef.current[i] = el;
            }}
            geometry={geos.satGeo}
          >
            <meshStandardMaterial
              ref={i === 0 ? nodeMatRef : undefined}
              color="#6B88A9"
              metalness={0.55}
              roughness={0.25}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function About3DView() {
  const ctx = useExhibitionInput();
  if (!ctx?.webglOk) {
    return (
      <div className="flex h-[240px] items-center justify-center sm:h-[280px]">
        <svg viewBox="0 0 200 200" className="h-44 w-44 opacity-45" fill="none">
          <circle cx="100" cy="100" r="74" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 6" />
          <polygon points="100,40 156,100 100,160 44,100" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <View className="pointer-events-none h-[240px] w-full overflow-hidden sm:h-[280px]">
      <AboutSculptureContent />
    </View>
  );
}

/* =========================================================
   3. EDUCATION SECTION 3D JOURNEY TIMELINE
   ========================================================= */
function EducationHelixContent() {
  const { themeRef, prefersReducedMotion } = useExhibitionInput();
  const groupRef = useRef();
  const lineMatRef = useRef();
  const nodeMatsRef = useRef([]);
  const ringMatsRef = useRef([]);

  const { strandA, strandB, milestones } = useMemo(() => {
    const ptsA = [];
    const ptsB = [];
    const steps = 42;
    for (let i = 0; i < steps; i++) {
      const t1 = (i / steps) * Math.PI * 2.5;
      const y1 = (i / steps - 0.5) * 3.1;
      const t2 = ((i + 1) / steps) * Math.PI * 2.5;
      const y2 = ((i + 1) / steps - 0.5) * 3.1;
      ptsA.push(
        Math.cos(t1) * 0.52, y1, Math.sin(t1) * 0.52,
        Math.cos(t2) * 0.52, y2, Math.sin(t2) * 0.52
      );
      ptsB.push(
        Math.cos(t1 + Math.PI) * 0.52, y1, Math.sin(t1 + Math.PI) * 0.52,
        Math.cos(t2 + Math.PI) * 0.52, y2, Math.sin(t2 + Math.PI) * 0.52
      );
    }
    return {
      strandA: new Float32Array(ptsA),
      strandB: new Float32Array(ptsB),
      milestones: [-1.1, 0, 1.1],
    };
  }, []);

  const geos = useMemo(
    () => ({
      node: new THREE.SphereGeometry(0.14, 16, 16),
      halo: new THREE.TorusGeometry(0.28, 0.015, 10, 36),
    }),
    []
  );

  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const tState = themeRef.current;
    const { themeConfig, isDark } = tState;
    const speedMult = getMotionMultiplier(tState, prefersReducedMotion);
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _metal.set(themeConfig.threeMetal);

    if (lineMatRef.current) lineMatRef.current.color.lerp(_wire, lerpF);
    nodeMatsRef.current.forEach((m) => {
      if (!m) return;
      m.color.lerp(_metal, lerpF);
      m.emissive.lerp(isDark ? _wire : _black, lerpF);
    });
    ringMatsRef.current.forEach((m) => m && m.color.lerp(_wire, lerpF));

    if (groupRef.current && speedMult > 0) {
      groupRef.current.rotation.y += dt * 0.25 * speedMult;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.3]} fov={42} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 4]} intensity={1.15} />

      <group ref={groupRef} scale={isNarrow ? 0.86 : 1}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={strandA.length / 3}
              array={strandA}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial ref={lineMatRef} transparent opacity={0.55} />
        </lineSegments>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={strandB.length / 3}
              array={strandB}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#7894B5" transparent opacity={0.35} />
        </lineSegments>

        {milestones.map((y, idx) => (
          <group key={y} position={[0, y, 0]}>
            <mesh geometry={geos.node}>
              <meshPhysicalMaterial
                ref={(el) => {
                  nodeMatsRef.current[idx] = el;
                }}
                metalness={0.65}
                roughness={0.2}
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh geometry={geos.halo} rotation={[Math.PI / 2.2, 0.2 * idx, 0]}>
              <meshStandardMaterial
                ref={(el) => {
                  ringMatsRef.current[idx] = el;
                }}
                transparent
                opacity={0.55}
              />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export function Education3DView() {
  const ctx = useExhibitionInput();
  if (!ctx?.webglOk) return null;

  return (
    <View className="pointer-events-none h-[210px] w-full overflow-hidden sm:h-[240px]">
      <EducationHelixContent />
    </View>
  );
}

/* =========================================================
   4. CONTACT SECTION 3D DATA NETWORK (Independent Scene)
   ========================================================= */
function ContactNetworkContent() {
  const { themeRef, pointerRef, isLowPower, prefersReducedMotion } =
    useExhibitionInput();
  const { size } = useThree();
  const isNarrow = size.width < 360;
  const groupRef = useRef();
  const pointsMatRef = useRef();
  const linesMatRef = useRef();
  const smoothMouse = useRef({ x: 0, y: 0 });

  const nodeCount = isLowPower ? 18 : 30;
  const { nodePos, edgePos } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.38;
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }
    const nArr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      nArr[i * 3] = p.x;
      nArr[i * 3 + 1] = p.y;
      nArr[i * 3 + 2] = p.z;
    });
    const edges = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.18) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return { nodePos: nArr, edgePos: new Float32Array(edges) };
  }, [nodeCount]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const tState = themeRef.current;
    const { themeConfig, isDark, isProfessional } = tState;
    const speedMult = getMotionMultiplier(tState, prefersReducedMotion);
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _node.set(themeConfig.threeNode);

    if (pointsMatRef.current) {
      pointsMatRef.current.color.lerp(_wire, lerpF);
      pointsMatRef.current.opacity = THREE.MathUtils.lerp(
        pointsMatRef.current.opacity,
        isDark ? 0.85 : 0.7,
        lerpF
      );
    }
    if (linesMatRef.current) {
      linesMatRef.current.color.lerp(_node, lerpF);
      linesMatRef.current.opacity = THREE.MathUtils.lerp(
        linesMatRef.current.opacity,
        isProfessional ? 0.2 : 0.36,
        lerpF
      );
    }

    smoothMouse.current.x = THREE.MathUtils.lerp(
      smoothMouse.current.x,
      pointerRef.current.x,
      0.045
    );
    smoothMouse.current.y = THREE.MathUtils.lerp(
      smoothMouse.current.y,
      pointerRef.current.y,
      0.045
    );

    if (groupRef.current) {
      if (speedMult > 0) groupRef.current.rotation.y += dt * 0.16 * speedMult;
      groupRef.current.rotation.x = smoothMouse.current.y * 0.18;
      groupRef.current.rotation.z = -smoothMouse.current.x * 0.12;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={42} />
      <group ref={groupRef} scale={isNarrow ? 0.86 : 1}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={nodePos.length / 3}
              array={nodePos}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial ref={pointsMatRef} size={0.11} transparent opacity={0.75} sizeAttenuation />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={edgePos.length / 3}
              array={edgePos}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial ref={linesMatRef} transparent opacity={0.34} />
        </lineSegments>
      </group>
    </>
  );
}

export function Contact3DView() {
  const ctx = useExhibitionInput();
  if (!ctx?.webglOk) return null;

  return (
    <View className="pointer-events-none h-[210px] w-full overflow-hidden sm:h-[240px]">
      <ContactNetworkContent />
    </View>
  );
}
