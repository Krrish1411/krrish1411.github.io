import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export const CursorGlow: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // Tight, responsive soft accent halo — zero sluggish lag
  const haloX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.15 });
  const haloY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.15 });

  // Instantaneous crisp outer ring tracking the pointer directly
  const ringX = useSpring(mouseX, { stiffness: 1500, damping: 55, mass: 0.08 });
  const ringY = useSpring(mouseY, { stiffness: 1500, damping: 55, mass: 0.08 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion, visible]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <div
      className="no-print pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* Responsive soft circular accent glow */}
      <motion.div
        style={{
          x: haloX,
          y: haloY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, var(--cursor-glow) 0%, transparent 66%)',
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="w-[220px] h-[220px] rounded-full will-change-transform"
      />

      {/* Crisp fast-tracking accent ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: 'var(--accent)',
        }}
        animate={{ opacity: visible ? 0.5 : 0 }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-6 h-6 rounded-full border-[1.5px] will-change-transform"
      />
    </div>
  );
};
