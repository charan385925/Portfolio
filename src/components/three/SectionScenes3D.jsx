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

/* =========================================================
   1. HOME SECTION 3D SCENE (Strictly Contained Inside #home)
   Analytical Halo, Wireframe Sphere, 3D Data Bars & Particles
   ========================================================= */
function HomeSceneContent() {
  const { themeRef, pointerRef, isLowPower, prefersReducedMotion } =
    useExhibitionInput();
  const { camera } = useThree();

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

  const smoothPointer = useRef({ x: 0, y: 0 });
  const barHeights = useMemo(() => [0.55, 0.98, 0.72, 1.32, 0.88], []);

  const particleCount = isLowPower ? 14 : 26;
  const { particlePos, linePos } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const r = 3.1 + (i % 4) * 0.95;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * r * 1.4,
          Math.sin(angle) * (r * 0.65),
          -2.4 - (i % 3) * 1.1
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
      sphere: new THREE.IcosahedronGeometry(1.25, 1),
      octa: new THREE.OctahedronGeometry(0.62, 0),
      ring: new THREE.TorusGeometry(3.25, 0.016, 12, 72),
      bar: new THREE.BoxGeometry(0.18, 1, 0.18),
    }),
    []
  );

  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const { themeConfig, isDark, isProfessional } = themeRef.current;
    const speedMult = prefersReducedMotion ? 0 : isProfessional ? 0.32 : 1;
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _metal.set(themeConfig.threeMetal);
    _node.set(themeConfig.threeNode);
    _light.set(themeConfig.threeAccentLight);

    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(_wire, lerpF);
      wireMatRef.current.opacity = THREE.MathUtils.lerp(
        wireMatRef.current.opacity,
        isProfessional ? 0.2 : isDark ? 0.42 : 0.3,
        lerpF
      );
    }
    if (octaMatRef.current) {
      octaMatRef.current.color.lerp(_metal, lerpF);
      octaMatRef.current.opacity = THREE.MathUtils.lerp(
        octaMatRef.current.opacity,
        isProfessional ? 0.48 : 0.78,
        lerpF
      );
    }
    if (ringMatRef.current) ringMatRef.current.color.lerp(_wire, lerpF);
    if (barMatEvenRef.current) barMatEvenRef.current.color.lerp(_wire, lerpF);
    if (barMatOddRef.current) barMatOddRef.current.color.lerp(_metal, lerpF);
    if (pointsMatRef.current) pointsMatRef.current.color.lerp(_node, lerpF);
    if (linesMatRef.current) linesMatRef.current.color.lerp(_wire, lerpF);
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isDark ? 0.65 : 0.95,
        lerpF
      );
    }
    if (dirLightRef.current) dirLightRef.current.color.lerp(_light, lerpF);

    if (wireSphereRef.current && speedMult > 0) {
      wireSphereRef.current.rotation.y += dt * 0.16 * speedMult;
      wireSphereRef.current.rotation.x += dt * 0.06 * speedMult;
    }
    if (octaRef.current && speedMult > 0) {
      octaRef.current.rotation.y -= dt * 0.22 * speedMult;
      octaRef.current.rotation.z += dt * 0.1 * speedMult;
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

    if (!isLowPower && !prefersReducedMotion) {
      camera.position.x = smoothPointer.current.x * (isProfessional ? 0.12 : 0.3);
      camera.position.y = smoothPointer.current.y * (isProfessional ? 0.08 : 0.2);
      camera.lookAt(0, 0, -2.5);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6.4]} fov={45} />
      <ambientLight ref={ambientRef} intensity={0.9} />
      <directionalLight ref={dirLightRef} position={[5, 6, 4]} intensity={1.15} />

      <group>
        <mesh
          ref={wireSphereRef}
          geometry={geos.sphere}
          position={isLowPower ? [-2.2, 2.3, -3.8] : [-4.1, 1.85, -3.1]}
        >
          <meshStandardMaterial ref={wireMatRef} wireframe transparent opacity={0.3} />
        </mesh>

        <mesh
          ref={octaRef}
          geometry={geos.octa}
          position={isLowPower ? [2.1, 2.4, -3.8] : [4.6, 2.1, -3.4]}
        >
          <meshPhysicalMaterial
            ref={octaMatRef}
            metalness={0.68}
            roughness={0.2}
            transparent
            opacity={0.78}
          />
        </mesh>

        <mesh
          ref={ringRef}
          geometry={geos.ring}
          position={[0.2, 0.1, -5.0]}
          rotation={[Math.PI / 3.1, 0.2, 0]}
        >
          <meshStandardMaterial ref={ringMatRef} transparent opacity={0.24} />
        </mesh>

        {!isLowPower && (
          <group ref={barsRef} position={[-4.2, -1.7, -2.5]} rotation={[0.14, 0.48, 0]}>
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
                  opacity={0.45}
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
          <pointsMaterial ref={pointsMatRef} size={0.07} transparent opacity={0.48} sizeAttenuation />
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
          <lineBasicMaterial ref={linesMatRef} transparent opacity={0.14} />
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
   2. ABOUT SECTION 3D DATA SCULPTURE (Independent Scene)
   Interconnected Geodesic Core + Orbiting Data Satellites
   ========================================================= */
function AboutSculptureContent() {
  const { themeRef, pointerRef, prefersReducedMotion } = useExhibitionInput();
  const groupRef = useRef();
  const coreRef = useRef();
  const wireMatRef = useRef();
  const coreMatRef = useRef();
  const satMatsRef = useRef([]);
  const strutMatRef = useRef();
  const smoothMouse = useRef({ x: 0, y: 0 });

  const satPositions = useMemo(
    () => [
      [1.45, 0.45, 0.35],
      [-1.35, -0.45, 0.55],
      [0.35, 1.35, -0.55],
      [-0.45, -1.25, -0.45],
      [0.95, -0.85, 0.75],
      [-0.85, 0.95, 0.65],
    ],
    []
  );

  const strutPositions = useMemo(() => {
    const arr = [];
    satPositions.forEach(([x, y, z]) => {
      arr.push(0, 0, 0, x, y, z);
    });
    return new Float32Array(arr);
  }, [satPositions]);

  const geos = useMemo(
    () => ({
      wireGeo: new THREE.DodecahedronGeometry(0.95, 0),
      coreGeo: new THREE.TorusKnotGeometry(0.42, 0.12, 64, 10),
      satGeo: new THREE.BoxGeometry(0.16, 0.16, 0.16),
    }),
    []
  );

  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const { themeConfig, isDark, isProfessional } = themeRef.current;
    const speedMult = prefersReducedMotion ? 0 : isProfessional ? 0.35 : 1;
    const lerpF = Math.min(dt * 6, 1);

    _wire.set(themeConfig.threeWire);
    _metal.set(themeConfig.threeMetal);

    if (wireMatRef.current) wireMatRef.current.color.lerp(_wire, lerpF);
    if (coreMatRef.current) coreMatRef.current.color.lerp(_metal, lerpF);
    if (strutMatRef.current) strutMatRef.current.color.lerp(_wire, lerpF);

    satMatsRef.current.forEach((mat) => {
      if (!mat) return;
      mat.color.lerp(_wire, lerpF);
      mat.emissive.lerp(isDark ? _wire : _black, lerpF);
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
      if (speedMult > 0) groupRef.current.rotation.y += dt * 0.24 * speedMult;
      groupRef.current.rotation.x = smoothMouse.current.y * 0.25;
      groupRef.current.rotation.z = -smoothMouse.current.x * 0.18;
    }
    if (coreRef.current && speedMult > 0) {
      coreRef.current.rotation.x -= dt * 0.28 * speedMult;
      coreRef.current.rotation.y += dt * 0.18 * speedMult;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.4]} fov={42} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 4]} intensity={1.2} />

      <group ref={groupRef}>
        <mesh geometry={geos.wireGeo}>
          <meshStandardMaterial ref={wireMatRef} wireframe transparent opacity={0.45} />
        </mesh>

        <mesh ref={coreRef} geometry={geos.coreGeo}>
          <meshPhysicalMaterial
            ref={coreMatRef}
            metalness={0.7}
            roughness={0.18}
            transparent
            opacity={0.85}
          />
        </mesh>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={strutPositions.length / 3}
              array={strutPositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial ref={strutMatRef} transparent opacity={0.35} />
        </lineSegments>

        {satPositions.map((pos, i) => (
          <mesh key={i} geometry={geos.satGeo} position={pos}>
            <meshStandardMaterial
              ref={(el) => {
                satMatsRef.current[i] = el;
              }}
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
   3. EDUCATION SECTION 3D JOURNEY TIMELINE (Independent Scene)
   Ascending Double-Helix Path with Connected Milestone Nodes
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
    const { themeConfig, isDark, isProfessional } = themeRef.current;
    const speedMult = prefersReducedMotion ? 0 : isProfessional ? 0.35 : 1;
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
      groupRef.current.rotation.y += dt * 0.28 * speedMult;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.3]} fov={42} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 4]} intensity={1.15} />

      <group ref={groupRef}>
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
    <View className="pointer-events-none h-[220px] w-full overflow-hidden sm:h-[260px]">
      <EducationHelixContent />
    </View>
  );
}

/* =========================================================
   4. CONTACT SECTION 3D DATA NETWORK (Independent Scene)
   Slowly Rotating Connected 3D Network Constellation
   ========================================================= */
function ContactNetworkContent() {
  const { themeRef, pointerRef, isLowPower, prefersReducedMotion } =
    useExhibitionInput();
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
    const { themeConfig, isDark, isProfessional } = themeRef.current;
    const speedMult = prefersReducedMotion ? 0 : isProfessional ? 0.3 : 1;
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
      groupRef.current.rotation.x = smoothMouse.current.y * 0.2;
      groupRef.current.rotation.z = -smoothMouse.current.x * 0.12;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={42} />
      <group ref={groupRef}>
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
    <View className="pointer-events-none h-[220px] w-full overflow-hidden sm:h-[250px]">
      <ContactNetworkContent />
    </View>
  );
}
