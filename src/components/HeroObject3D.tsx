import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

interface Panel {
  className: string;
  style: React.CSSProperties;
}

const panels: Panel[] = [
  {
    className: 'absolute rounded-[28px] bg-gradient-to-br from-[#435BFF] to-[#6B7CFF] shadow-2xl',
    style: { width: 190, height: 230, left: '50%', top: '50%', transform: 'translate3d(-50%, -50%, 70px) rotate(-10deg)' },
  },
  {
    className: 'absolute rounded-[24px] bg-[#FFFFFF] border border-[#E7E7E3] shadow-xl',
    style: { width: 140, height: 170, left: '50%', top: '50%', transform: 'translate3d(calc(-50% + 90px), calc(-50% + 30px), -30px) rotate(8deg)' },
  },
  {
    className: 'absolute rounded-full bg-[#F0F0ED] border border-[#E7E7E3]',
    style: { width: 110, height: 110, left: '50%', top: '50%', transform: 'translate3d(calc(-50% - 95px), calc(-50% + 70px), 110px) rotate(0deg)' },
  },
  {
    className: 'absolute rounded-[20px] border-2 border-[#435BFF]/40',
    style: { width: 90, height: 90, left: '50%', top: '50%', transform: 'translate3d(calc(-50% - 60px), calc(-50% - 85px), 40px) rotate(18deg)' },
  },
];

export const HeroObject3D: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springRotateY = useSpring(rotateY, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      const relX = (e.clientX / window.innerWidth) * 2 - 1;
      const relY = (e.clientY / window.innerHeight) * 2 - 1;
      rotateY.set(relX * 16);
      rotateX.set(relY * -12);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [rotateX, rotateY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[280px] sm:h-[360px] lg:h-[440px] flex items-center justify-center select-none"
      style={{ perspective: '1400px' }}
    >
      <div className="absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full bg-[#435BFF]/15 blur-[80px]" />

      <motion.div
        className="relative w-[10px] h-[10px]"
        style={{
          rotateX: shouldReduceMotion ? 0 : springRotateX,
          rotateY: shouldReduceMotion ? 0 : springRotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={shouldReduceMotion ? undefined : { rotateZ: [0, 360] }}
        transition={shouldReduceMotion ? undefined : { duration: 50, repeat: Infinity, ease: 'linear' }}
      >
        {panels.map((panel, i) => (
          <div key={i} className={panel.className} style={panel.style} />
        ))}
      </motion.div>
    </div>
  );
};
