import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  popScale?: number;
  liftY?: number;
}

/**
 * Crisp mouse-reactive spotlight + smooth 2D pop-up lift card.
 * Avoids 3D perspective/fractional-scale rasterization so text always stays razor-sharp.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  liftY = -5,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: liftY }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`relative rounded-theme ${className}`}
    >
      {children}

      {/* Razor-sharp mouse-tracking radial spotlight overlay (never blurs text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-theme transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, var(--cursor-glow), transparent 72%)`,
        }}
      />
    </motion.div>
  );
};
