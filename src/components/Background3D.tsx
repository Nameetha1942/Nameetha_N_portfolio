import { useRef, useMemo, useState, useEffect, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { sounds } from '../utils/soundEffects';

// Floating Cyber Particles
function ParticleField({ count = 400, mouse }: { count?: number; mouse: RefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const sp = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Cylindrical/spherical cluster around center
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 5.0;
      const y = (Math.random() - 0.5) * 8.0;

      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * radius;

      sc[i] = 0.5 + Math.random() * 1.5;
      sp[i * 3] = (Math.random() - 0.5) * 0.2; // x drift
      sp[i * 3 + 1] = 0.1 + Math.random() * 0.3; // y upward speed
      sp[i * 3 + 2] = (Math.random() - 0.5) * 0.2; // z drift
    }
    return [pos, sc, sp];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;

    const mx = mouse.current ? mouse.current.x * 0.5 : 0;
    const my = mouse.current ? mouse.current.y * 0.5 : 0;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Drift upward
      array[idx + 1] += speeds[idx + 1] * 0.015;

      // Soft harmonic oscillation
      array[idx] += Math.sin(time * 0.5 + i) * 0.002;
      array[idx + 2] += Math.cos(time * 0.5 + i) * 0.002;

      // Cursor magnetic swirl
      if (mouse.current) {
        array[idx] += (mx - array[idx]) * 0.0003;
        array[idx + 1] += (my - array[idx + 1]) * 0.0003;
      }

      // Loop particles if they drift out of boundary
      if (array[idx + 1] > 4.5) {
        array[idx + 1] = -4.5;
        const theta = Math.random() * Math.PI * 2;
        const radius = 1.0 + Math.random() * 4.5;
        array[idx] = Math.cos(theta) * radius;
        array[idx + 2] = Math.sin(theta) * radius;
      }
    }
    posAttr.needsUpdate = true;

    // Slow rotation of entire particle cluster
    pointsRef.current.rotation.y = time * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-scale"
          args={[scales, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00d2ff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Interactive 3D Quantum Cyber Core
function QuantumCore({
  mouse,
  pulseTrigger,
}: {
  mouse: RefObject<{ x: number; y: number }>;
  pulseTrigger: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sat3Ref = useRef<THREE.Mesh>(null);

  const speedBoost = useRef(1);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Fade speed boost back to normal after click pulse
    if (speedBoost.current > 1) {
      speedBoost.current = THREE.MathUtils.lerp(speedBoost.current, 1, 0.05);
    }

    const t = time * speedBoost.current;

    // 1. Central Core rotation & breathing
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.4;
      coreRef.current.rotation.y = t * 0.6;
      const s = 0.85 + Math.sin(t * 2) * 0.06;
      coreRef.current.scale.set(s, s, s);
    }

    // 2. Wireframe Icosahedron cage
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.3;
      wireRef.current.rotation.z = t * 0.5;
      const ws = 1.18 + Math.sin(t * 1.5 + 1) * 0.05;
      wireRef.current.scale.set(ws, ws, ws);
    }

    // 3. Concentric Orbital Rings (Gimbal motion)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.6) * 0.2;
      ring1Ref.current.rotation.y = t * 0.8;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.5) * 0.2;
      ring2Ref.current.rotation.z = -t * 0.7;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI / 6 + Math.sin(t * 0.7) * 0.2;
      ring3Ref.current.rotation.z = t * 0.9;
    }

    // 4. Orbiting Satellites (Polyhedra)
    if (sat1Ref.current) {
      const r1 = 1.8;
      sat1Ref.current.position.x = Math.cos(t * 1.2) * r1;
      sat1Ref.current.position.y = Math.sin(t * 0.9) * 0.5;
      sat1Ref.current.position.z = Math.sin(t * 1.2) * r1;
      sat1Ref.current.rotation.x = t * 2;
      sat1Ref.current.rotation.y = t * 2;
    }

    if (sat2Ref.current) {
      const r2 = 2.2;
      sat2Ref.current.position.x = Math.sin(t * 0.8 + 2) * r2;
      sat2Ref.current.position.y = Math.cos(t * 1.1) * 0.6;
      sat2Ref.current.position.z = Math.cos(t * 0.8 + 2) * r2;
      sat2Ref.current.rotation.y = t * 1.5;
      sat2Ref.current.rotation.z = t * 1.5;
    }

    if (sat3Ref.current) {
      const r3 = 1.5;
      sat3Ref.current.position.x = Math.cos(t * 1.5 + 4) * r3;
      sat3Ref.current.position.y = Math.sin(t * 1.4) * 0.8;
      sat3Ref.current.position.z = Math.sin(t * 1.5 + 4) * r3;
      sat3Ref.current.rotation.x = t * 3;
    }

    // 5. Parallax mouse tracking for the entire quantum core
    if (mouse.current) {
      const targetRotX = mouse.current.y * 0.35;
      const targetRotY = mouse.current.x * 0.45;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);

      const targetPosX = mouse.current.x * 0.3;
      const targetPosY = mouse.current.y * 0.2;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosX, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, 0.04);
    }
  });

  // Reaction to user clicks
  useEffect(() => {
    if (pulseTrigger > 0) {
      speedBoost.current = 3.5;
    }
  }, [pulseTrigger]);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Solid Icosahedron Node */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial
          color="#00d2ff"
          emissive="#005588"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.9}
          wireframe={false}
        />
      </mesh>

      {/* Outer Holographic Wireframe Cage */}
      <mesh ref={wireRef}>
        <dodecahedronGeometry args={[0.95, 0]} />
        <meshBasicMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Ring 1 - Cyan */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.35, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#00d2ff"
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Ring 2 - Electric Purple */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.55, 0.012, 16, 100]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Ring 3 - Deep Sapphire */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[1.75, 0.01, 16, 100]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Satellite 1: Octahedron */}
      <mesh ref={sat1Ref}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#00d2ff"
          emissive="#00d2ff"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>

      {/* Satellite 2: Tetrahedron */}
      <mesh ref={sat2Ref}>
        <tetrahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>

      {/* Satellite 3: Mini Icosahedron */}
      <mesh ref={sat3Ref}>
        <icosahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.9}
        />
      </mesh>
    </group>
  );
}

// 3D Cyber Wave Grid on Ground
function CyberGridPlane() {
  const gridRef = useRef<THREE.Mesh>(null);
  const size = 30;
  const segments = 40;

  const [planeGeo] = useMemo(() => {
    return [new THREE.PlaneGeometry(size, size, segments, segments)];
  }, []);

  useFrame((state) => {
    if (!gridRef.current) return;
    const time = state.clock.getElapsedTime();
    const pos = gridRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < pos.count; i++) {
      const x = arr[i * 3];
      const y = arr[i * 3 + 1];
      // Wave equation along terrain
      arr[i * 3 + 2] = Math.sin(x * 0.35 + time * 0.8) * Math.cos(y * 0.35 + time * 0.8) * 0.35;
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh
      ref={gridRef}
      geometry={planeGeo}
      position={[0, -2.6, -2]}
      rotation={[-Math.PI / 2.3, 0, 0]}
    >
      <meshBasicMaterial
        color="#005577"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

// Full 3D Scene Root
function Main3DScene({
  mouse,
  pulseTrigger,
}: {
  mouse: RefObject<{ x: number; y: number }>;
  pulseTrigger: number;
}) {
  return (
    <>
      {/* Multi-angle dynamic cyber lighting */}
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 5, 5]} color="#00d2ff" intensity={2.5} distance={15} />
      <pointLight position={[-5, -4, -3]} color="#a855f7" intensity={2.0} distance={12} />
      <pointLight position={[0, 4, -4]} color="#3b82f6" intensity={1.8} distance={10} />

      {/* Cyber Wave Floor */}
      <CyberGridPlane />

      {/* Interactive 3D Quantum Core */}
      <QuantumCore mouse={mouse} pulseTrigger={pulseTrigger} />

      {/* Particle Cosmos */}
      <ParticleField count={350} mouse={mouse} />

      {/* Glow Bloom Postprocessing */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.15}
          luminanceSmoothing={0.85}
          mipmapBlur
          intensity={1.1}
        />
      </EffectComposer>
    </>
  );
}

export default function Background3D() {
  const mouse = useRef({ x: 0, y: 0 });
  const [pulseTrigger, setPulseTrigger] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCanvasClick = () => {
    setPulseTrigger((prev) => prev + 1);
    sounds.playLaser();
  };

  return (
    <div
      onClick={handleCanvasClick}
      className="absolute inset-0 w-full h-full -z-10 cursor-pointer overflow-hidden transition-opacity duration-700 opacity-60 dark:opacity-85"
      title="Click 3D Core to trigger pulse shockwave"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 50 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <Main3DScene mouse={mouse} pulseTrigger={pulseTrigger} />
      </Canvas>
    </div>
  );
}
