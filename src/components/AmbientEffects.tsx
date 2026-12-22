import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const AmbientEffects: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: -400,
    y: -400,
    active: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, active: true });
    };
    const handleLeave = () => {
      setCursor((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <>
      {/* Subtle film grain texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-violet-500 via-indigo-400 to-blue-500"
        style={{ scaleX }}
      />

      {/* Refined desktop cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden md:block transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(139, 92, 246, 0.085), rgba(59, 130, 246, 0.03) 38%, transparent 72%)`,
        }}
      />
    </>
  );
};
