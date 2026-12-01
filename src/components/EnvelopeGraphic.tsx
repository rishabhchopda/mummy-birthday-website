import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface EnvelopeGraphicProps {
  isOpen: boolean;
  sealMonogram?: string;
  innerTitle?: string;
  innerSubtitle?: string;
  onClick?: () => void;
  size?: 'md' | 'lg';
}

export const EnvelopeGraphic: React.FC<EnvelopeGraphicProps> = ({
  isOpen,
  sealMonogram = 'M',
  innerTitle = 'For My Mummy',
  innerSubtitle = '2 December 2026',
  onClick,
  size = 'lg',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const dimensions =
    size === 'lg'
      ? 'w-[min(82vw,288px)] aspect-[340/228] sm:w-[340px] sm:h-[228px]'
      : 'w-[min(78vw,260px)] aspect-[340/228] sm:w-[300px] sm:h-[204px]';

  return (
    <div
      className={`relative mx-auto select-none ${dimensions} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={onClick ? 'Animated love letter envelope' : undefined}
    >
      {/* Soft warm glow behind envelope */}
      <div
        className="absolute -inset-6 rounded-full opacity-70 blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(201,130,137,0.18) 0%, rgba(197,161,107,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Envelope Back Base */}
      <div className="relative w-full h-full rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-visible">
        {/* Inner lining */}
        <div className="absolute inset-1.5 rounded-lg bg-[var(--bg-section-light)] border border-[var(--border-subtle)]/60" />

        {/* Rising Letter Card inside envelope */}
        <motion.div
          className="absolute left-3.5 right-3.5 sm:left-4 sm:right-4 bottom-3 top-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col items-center justify-center px-3 sm:px-4 text-center z-10"
          initial={false}
          animate={
            isOpen
              ? { y: prefersReducedMotion ? -16 : -44, opacity: 1 }
              : { y: 4, opacity: 0.92 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.85,
            delay: isOpen ? 0.25 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="font-script text-2xl sm:text-3xl text-[var(--accent-primary)]">
            {innerTitle}
          </span>
          <span className="mt-1 font-body text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            {innerSubtitle}
          </span>
        </motion.div>

        {/* Bottom & Side Envelope Pocket Flaps */}
        <svg
          viewBox="0 0 340 228"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-xl overflow-hidden"
        >
          {/* Left flap */}
          <polygon
            points="0,0 175,118 0,228"
            fill="#F8E8E6"
            stroke="#EADBD3"
            strokeWidth="1"
          />
          {/* Right flap */}
          <polygon
            points="340,0 165,118 340,228"
            fill="#F8E8E6"
            stroke="#EADBD3"
            strokeWidth="1"
          />
          {/* Bottom flap */}
          <polygon
            points="0,228 170,104 340,228"
            fill="#FDF1ED"
            stroke="#EADBD3"
            strokeWidth="1.2"
          />
        </svg>

        {/* Top Animated Envelope Flap */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[56%] origin-top z-30 pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={{
            rotateX: isOpen ? 175 : 0,
            zIndex: isOpen ? 5 : 30,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <svg
            viewBox="0 0 340 128"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-sm"
          >
            <polygon
              points="0,0 340,0 170,124"
              fill="#F8E8E6"
              stroke="#EADBD3"
              strokeWidth="1.2"
            />
            <line
              x1="16"
              y1="6"
              x2="170"
              y2="116"
              stroke="#C5A16B"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="324"
              y1="6"
              x2="170"
              y2="116"
              stroke="#C5A16B"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Champagne Gold Wax Seal */}
        <motion.div
          className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
          initial={false}
          animate={
            isOpen
              ? { scale: 0.75, opacity: 0, y: -10 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-md border border-[#B08C55]/60"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #DFC08B 0%, #C5A16B 55%, #A7834D 100%)',
            }}
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border border-[#FFF9F5]/45 flex items-center justify-center">
              <span className="font-script text-lg sm:text-2xl text-[#FFF9F5] leading-none pt-0.5">
                {sealMonogram}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
