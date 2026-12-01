import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingPetalsProps {
  count?: number;
  includeHearts?: boolean;
  tone?: 'rose' | 'gold';
  className?: string;
}

interface PetalSeed {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  isHeart: boolean;
}

const PETAL_SEEDS: PetalSeed[] = [
  { id: 1, left: '8%', size: 13, delay: 0, duration: 12, drift: 26, isHeart: false },
  { id: 2, left: '19%', size: 11, delay: 2.2, duration: 14, drift: -22, isHeart: true },
  { id: 3, left: '31%', size: 14, delay: 4.5, duration: 13, drift: 18, isHeart: false },
  { id: 4, left: '46%', size: 10, delay: 1.1, duration: 15, drift: -28, isHeart: false },
  { id: 5, left: '58%', size: 12, delay: 3.4, duration: 12.5, drift: 22, isHeart: true },
  { id: 6, left: '72%', size: 13, delay: 5.2, duration: 14.5, drift: -18, isHeart: false },
  { id: 7, left: '84%', size: 11, delay: 0.7, duration: 13.5, drift: 24, isHeart: false },
  { id: 8, left: '92%', size: 12, delay: 2.9, duration: 15, drift: -20, isHeart: true },
  { id: 9, left: '25%', size: 10, delay: 6.1, duration: 13, drift: 16, isHeart: false },
  { id: 10, left: '66%', size: 11, delay: 7.4, duration: 14, drift: -24, isHeart: false },
];

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 8,
  includeHearts = false,
  tone = 'rose',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  const effectiveCount = isMobile ? Math.min(count, 5) : count;
  const items = PETAL_SEEDS.slice(0, effectiveCount);
  const fillColor = tone === 'gold' ? '#C5A16B' : '#C98289';
  const secondaryFill = tone === 'gold' ? '#D9A5A5' : '#D9A5A5';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => {
        const showHeart = includeHearts && item.isHeart;
        return (
          <motion.div
            key={item.id}
            style={{ left: item.left, top: '-8%' }}
            className="absolute will-change-transform"
            initial={{ y: '-10%', x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, item.drift, -item.drift * 0.6, item.drift * 0.4],
              opacity: [0, 0.55, 0.45, 0],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {showHeart ? (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={fillColor}
                fillOpacity="0.42"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg
                width={item.size}
                height={item.size * 1.3}
                viewBox="0 0 20 26"
                fill={item.id % 2 === 0 ? fillColor : secondaryFill}
                fillOpacity="0.38"
              >
                <path d="M10 1C15.5 6 19 12.5 17 19C15.5 23.5 12 25 10 25C8 25 4.5 23.5 3 19C1 12.5 4.5 6 10 1Z" />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
