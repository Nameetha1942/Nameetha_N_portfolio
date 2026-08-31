import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { sounds } from '../utils/soundEffects';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  onClick?: () => void;
  interactiveSound?: boolean;
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 12,
  glareOpacity = 0.15,
  onClick,
  interactiveSound = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse coordinates mapped to -1 to 1
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring physics for realistic fluid tilt
  const springConfig = { damping: 20, stiffness: 260, mass: 0.6 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // Glare position
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);

    setGlarePos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (interactiveSound) {
      sounds.playHover();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        perspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        if (interactiveSound) sounds.playClick();
        if (onClick) onClick();
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={`relative overflow-hidden rounded-2xl transition-shadow duration-300 ${className}`}
      >
        {/* Children content with 3D depth transform */}
        <div style={{ transform: 'translateZ(18px)' }}>
          {children}
        </div>

        {/* Dynamic Holographic / Specular Glare */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300 z-30"
            style={{
              background: `radial-gradient(circle 260px at ${glarePos.x}% ${glarePos.y}%, rgba(0, 210, 255, ${glareOpacity}), rgba(168, 85, 247, ${glareOpacity * 0.5}) 40%, transparent 80%)`,
            }}
          />
        )}

        {/* Cyber Neon Edge Sheen */}
        <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-electric/40 pointer-events-none transition-colors duration-300 z-20" />
      </motion.div>
    </motion.div>
  );
}
