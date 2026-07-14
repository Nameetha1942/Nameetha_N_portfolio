import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

function DriftingParticles() {
  const ref = useRef<any>(null);
  const count = 250;
  
  // Create randomized starting coordinates and speeds
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;      // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;  // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;  // Z
      vel[i] = 0.05 + Math.random() * 0.12;        // Upward speed
    }
    return [pos, vel];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();
    const array = ref.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      // Drifts slowly upward
      array[i * 3 + 1] += velocities[i] * 0.1;
      
      // Soft swaying back-and-forth
      array[i * 3] += Math.sin(time + i) * 0.001;

      // Reset if drifted beyond top edge of virtual space
      if (array[i * 3 + 1] > 4) {
        array[i * 3 + 1] = -4;
        array[i * 3] = (Math.random() - 0.5) * 8;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00d2ff"
        size={0.02}
        sizeAttenuation={true}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </points>
  );
}

function TorusKnotShape({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Slow base rotation
    meshRef.current.rotation.x = time * 0.06;
    meshRef.current.rotation.y = time * 0.08;
    
    // Parallax mouse tilt
    if (mouse.current) {
      meshRef.current.rotation.x += (mouse.current.y * 0.2 - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.y += (mouse.current.x * 0.2 - meshRef.current.rotation.y) * 0.05;
    }
    
    // Gentle breathing scale
    const scale = 1.0 + Math.sin(time * 1.5) * 0.03;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.75, 0.22, 120, 16]} />
      <meshBasicMaterial
        color="#00d2ff"
        wireframe
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

function Scene({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  return (
    <group>
      {/* Upward Drifting Particle Field */}
      <DriftingParticles />

      {/* Central Interactive Torus Knot Wireframe */}
      <TorusKnotShape mouse={mouse} />
    </group>
  );
}

export default function Background3D() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to [-1, 1]
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none opacity-50 dark:opacity-60">
      <Canvas 
        dpr={[1, 1.5]} 
        camera={{ position: [0, 0, 3], fov: 60 }}
      >
        <ambientLight intensity={1.5} />
        <Scene mouse={mouse} />
        
        {/* Soft Bloom post-processing glow */}
        <EffectComposer>
          <Bloom 
            luminanceThreshold={0.01} 
            luminanceSmoothing={0.9} 
            mipmapBlur
            intensity={1.2} 
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
