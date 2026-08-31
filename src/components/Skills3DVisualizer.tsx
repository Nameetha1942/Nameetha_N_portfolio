import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { sounds } from '../utils/soundEffects';

interface SkillNode {
  name: string;
  category: string;
  level: number; // 0 - 100
  color: string;
}

const SKILLS_DATA: SkillNode[] = [
  { name: 'Java', category: 'Languages', level: 90, color: '#00d2ff' },
  { name: 'Python', category: 'Languages', level: 88, color: '#38bdf8' },
  { name: 'JavaScript', category: 'Languages', level: 82, color: '#facc15' },
  { name: 'React.js', category: 'Web', level: 85, color: '#61dafb' },
  { name: 'Node.js', category: 'Web', level: 80, color: '#22c55e' },
  { name: 'Flask / FastAPI', category: 'Backend', level: 78, color: '#00d2ff' },
  { name: 'SQL / MySQL', category: 'Databases', level: 90, color: '#3b82f6' },
  { name: 'MongoDB', category: 'Databases', level: 80, color: '#10b981' },
  { name: 'Machine Learning', category: 'AI & Data', level: 75, color: '#a855f7' },
  { name: 'Data Analytics', category: 'AI & Data', level: 85, color: '#c084fc' },
  { name: 'Git & GitHub', category: 'Tools', level: 88, color: '#f97316' },
  { name: 'Docker', category: 'Tools', level: 70, color: '#0284c7' },
  { name: 'Tailwind CSS', category: 'Web', level: 92, color: '#38bdf8' },
  { name: 'Postman APIs', category: 'Tools', level: 90, color: '#fb923c' },
];

// Single 3D Floating Node in the Orbiting Sphere
function SkillItem3D({
  skill,
  position,
  activeSkill,
  setActiveSkill,
}: {
  skill: SkillNode;
  position: [number, number, number];
  activeSkill: string | null;
  setActiveSkill: (name: string | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const isSelected = activeSkill === skill.name;

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Soft breathing scale
    const targetScale = isSelected ? 1.4 : 1.0 + Math.sin(time * 2 + position[0]) * 0.08;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group position={position}>
      {/* 3D Glowing Orb Mesh */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setActiveSkill(skill.name);
          sounds.playHover();
        }}
        onPointerOut={() => {
          setActiveSkill(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          sounds.playLaser();
        }}
      >
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={isSelected ? 1.6 : 0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Outer Halo */}
      {isSelected && (
        <mesh>
          <sphereGeometry args={[0.26, 16, 16]} />
          <meshBasicMaterial
            color={skill.color}
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      {/* HTML Floating Label */}
      <Html
        distanceFactor={6}
        center
        position={[0, 0.32, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium whitespace-nowrap transition-all duration-300 backdrop-blur-md select-none ${
            isSelected
              ? 'bg-navy-950/90 text-electric border border-electric shadow-[0_0_15px_rgba(0,210,255,0.6)] scale-110'
              : 'bg-navy-900/60 text-slate-300 border border-slate-700/50 opacity-80'
          }`}
        >
          {skill.name}
          {isSelected && (
            <span className="ml-1.5 text-xs text-white bg-electric/20 px-1 rounded">
              {skill.level}%
            </span>
          )}
        </div>
      </Html>
    </group>
  );
}

// 3D Orbital Constellation
function SkillConstellation({
  activeSkill,
  setActiveSkill,
}: {
  activeSkill: string | null;
  setActiveSkill: (name: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const rotationVelocity = useRef({ x: 0.003, y: 0.005 });

  // Calculate spherical Fibonacci distribution coordinates
  const nodes = useMemo(() => {
    const radius = 2.0;
    const count = SKILLS_DATA.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    return SKILLS_DATA.map((skill, i) => {
      const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      return {
        skill,
        position: [x * radius, y * radius, z * radius] as [number, number, number],
      };
    });
  }, []);

  // Connected laser lines between nodes
  const linePoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j) {
          const v1 = new THREE.Vector3(...n1.position);
          const v2 = new THREE.Vector3(...n2.position);
          if (v1.distanceTo(v2) < 2.3) {
            pts.push(v1, v2);
          }
        }
      });
    });
    return pts;
  }, [nodes]);

  useFrame(() => {
    if (!groupRef.current) return;

    if (!isDragging.current) {
      // Auto gentle inertia spin
      groupRef.current.rotation.y += rotationVelocity.current.y;
      groupRef.current.rotation.x += rotationVelocity.current.x;

      // Dampen velocity to resting drift
      rotationVelocity.current.x = THREE.MathUtils.lerp(rotationVelocity.current.x, 0.002, 0.02);
      rotationVelocity.current.y = THREE.MathUtils.lerp(rotationVelocity.current.y, 0.004, 0.02);
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        isDragging.current = true;
        previousMousePosition.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (isDragging.current && groupRef.current) {
          const deltaX = e.clientX - previousMousePosition.current.x;
          const deltaY = e.clientY - previousMousePosition.current.y;

          rotationVelocity.current = {
            x: deltaY * 0.005,
            y: deltaX * 0.005,
          };

          groupRef.current.rotation.y += deltaX * 0.008;
          groupRef.current.rotation.x += deltaY * 0.008;

          previousMousePosition.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerUp={() => {
        isDragging.current = false;
      }}
    >
      {/* Central Holographic Core */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial
          color="#00d2ff"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Laser Connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                linePoints.flatMap((p) => [p.x, p.y, p.z])
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00d2ff"
          transparent
          opacity={0.2}
        />
      </lineSegments>

      {/* Floating 3D Nodes */}
      {nodes.map(({ skill, position }) => (
        <SkillItem3D
          key={skill.name}
          skill={skill}
          position={position}
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
        />
      ))}
    </group>
  );
}

export default function Skills3DVisualizer() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const selectedSkillData = SKILLS_DATA.find((s) => s.name === activeSkill);

  return (
    <div className="relative w-full h-[480px] sm:h-[540px] rounded-2xl border border-slate-200 dark:border-navy-800 bg-slate-50/40 dark:bg-navy-900/40 backdrop-blur-md overflow-hidden flex items-center justify-center shadow-xl group">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 50 }}
        dpr={[1, 1.5]}
        className="cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={1.2} />
        <pointLight position={[5, 5, 5]} color="#00d2ff" intensity={2} />
        <pointLight position={[-5, -5, -5]} color="#a855f7" intensity={1.5} />

        <SkillConstellation
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
        />
      </Canvas>

      {/* Interactive HUD overlay badge */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none flex flex-col gap-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-electric flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-ping" />
          Interactive 3D Skill Constellation
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-light">
          Drag to rotate globe &bull; Hover node to inspect
        </span>
      </div>

      {/* Skill Card Info HUD (bottom-right) */}
      {selectedSkillData && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute bottom-4 right-4 z-10 p-3.5 rounded-xl border border-electric/40 bg-navy-950/90 text-white backdrop-blur-md shadow-[0_4px_25px_rgba(0,210,255,0.25)] min-w-[200px] pointer-events-none"
        >
          <div className="flex items-center justify-between gap-4 mb-2">
            <span className="font-bold text-sm text-electric">{selectedSkillData.name}</span>
            <span className="text-xs font-mono text-slate-400">{selectedSkillData.category}</span>
          </div>
          <div className="w-full bg-navy-800 rounded-full h-1.5 overflow-hidden mb-1">
            <div
              className="bg-electric h-full rounded-full transition-all duration-300 shadow-[0_0_8px_#00d2ff]"
              style={{ width: `${selectedSkillData.level}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>Proficiency</span>
            <span className="text-electric">{selectedSkillData.level}%</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
