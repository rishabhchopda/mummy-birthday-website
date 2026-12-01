import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { SectionHeader } from '../components/SectionHeader';
import { FloatingPetals } from '../components/FloatingPetals';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, x: -135, y: -120, rotate: 45, color: '#C98289', size: 8 },
  { id: 2, x: -95, y: -155, rotate: -30, color: '#C5A16B', size: 7 },
  { id: 3, x: -50, y: -135, rotate: 60, color: '#D9A5A5', size: 9 },
  { id: 4, x: 0, y: -165, rotate: -15, color: '#C5A16B', size: 8 },
  { id: 5, x: 52, y: -140, rotate: 35, color: '#C98289', size: 7 },
  { id: 6, x: 98, y: -150, rotate: -55, color: '#D9A5A5', size: 9 },
  { id: 7, x: 138, y: -115, rotate: 70, color: '#C5A16B', size: 8 },
  { id: 8, x: -115, y: -70, rotate: -40, color: '#D9A5A5', size: 7 },
  { id: 9, x: 118, y: -75, rotate: 25, color: '#C98289', size: 8 },
  { id: 10, x: -70, y: -95, rotate: 50, color: '#C5A16B', size: 6 },
  { id: 11, x: 75, y: -95, rotate: -25, color: '#C5A16B', size: 6 },
  { id: 12, x: -25, y: -110, rotate: 15, color: '#C98289', size: 7 },
  { id: 13, x: 25, y: -112, rotate: -65, color: '#D9A5A5', size: 7 },
];

export const CelebrationSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [wishMade, setWishMade] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleMakeWish = () => {
    setWishMade(true);
    setBurstKey((prev) => prev + 1);
  };

  return (
    <section
      id="celebration"
      className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-section-light)] border-t border-[var(--border-subtle)]/70 overflow-hidden"
    >
      {/* Floating Rose Petals & Hearts */}
      <FloatingPetals
        count={wishMade ? 9 : 5}
        includeHearts
        tone="rose"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionHeader
          eyebrow={SITE_CONTENT.celebration.eyebrow}
          heading={SITE_CONTENT.celebration.heading}
          subtitle={SITE_CONTENT.celebration.subtitle}
        />

        {/* Animated Birthday Cake Stage */}
        <div className="relative mt-9 sm:mt-12 mb-7 sm:mb-8 flex flex-col items-center justify-center">
          {/* Confetti Burst on Wish */}
          <AnimatePresence>
            {wishMade && !prefersReducedMotion && (
              <div
                key={burstKey}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 sm:scale-100 z-20"
                aria-hidden="true"
              >
                {CONFETTI_PIECES.map((piece) => (
                  <motion.span
                    key={piece.id}
                    className="absolute block rounded-xs"
                    style={{
                      width: piece.size,
                      height: piece.size * 0.6,
                      backgroundColor: piece.color,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
                    animate={{
                      x: piece.x,
                      y: [0, piece.y, piece.y + 85],
                      opacity: [1, 1, 0],
                      scale: [0.6, 1.1, 0.9],
                      rotate: piece.rotate * 3,
                    }}
                    transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Warm Aura behind Cake */}
          <div
            aria-hidden="true"
            className={`w-64 h-64 sm:w-72 sm:h-72 rounded-full absolute transition-opacity duration-700 blur-2xl ${
              wishMade ? 'opacity-90' : 'opacity-45'
            }`}
            style={{
              background:
                'radial-gradient(circle, rgba(197,161,107,0.22) 0%, rgba(201,130,137,0.16) 55%, transparent 75%)',
            }}
          />

          {/* Custom Editorial Birthday Cake SVG */}
          <motion.svg
            viewBox="0 0 260 230"
            className="relative z-10 w-48 h-44 sm:w-64 sm:h-56 drop-shadow-sm"
            aria-label="Birthday cake with lit candles"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            {/* Cake Pedestal */}
            <ellipse cx="130" cy="202" rx="92" ry="12" fill="#EADBD3" />
            <rect x="116" y="182" width="28" height="20" rx="4" fill="#EADBD3" />
            <ellipse cx="130" cy="182" rx="84" ry="11" fill="#FFF9F5" stroke="#C5A16B" strokeOpacity="0.45" strokeWidth="1.2" />

            {/* Bottom Tier */}
            <rect x="58" y="132" width="144" height="48" rx="12" fill="#F8E8E6" stroke="#EADBD3" strokeWidth="1.5" />
            <path
              d="M58 144C72 152 84 152 98 144C112 136 124 136 130 144C136 152 148 152 162 144C176 136 188 136 202 144"
              stroke="#C98289"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="58" y="170" width="144" height="5" fill="#C5A16B" fillOpacity="0.45" />

            {/* Top Tier */}
            <rect x="78" y="88" width="104" height="44" rx="11" fill="#FFF9F5" stroke="#EADBD3" strokeWidth="1.5" />
            <path
              d="M78 101C90 109 102 109 114 101C126 93 136 93 148 101C160 109 170 109 182 101"
              stroke="#D9A5A5"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="130" cy="116" r="5" fill="#C98289" fillOpacity="0.4" />
            <circle cx="105" cy="116" r="3.5" fill="#C5A16B" fillOpacity="0.5" />
            <circle cx="155" cy="116" r="3.5" fill="#C5A16B" fillOpacity="0.5" />

            {/* Three Delicate Candles */}
            {[102, 130, 158].map((cx, idx) => (
              <g key={cx}>
                <rect
                  x={cx - 3.5}
                  y={56}
                  width="7"
                  height="32"
                  rx="3.5"
                  fill={idx === 1 ? '#C98289' : '#D9A5A5'}
                />
                <line x1={cx} y1={56} x2={cx} y2={50} stroke="#493A38" strokeWidth="1.2" />
                {/* Animated Candle Flame */}
                <motion.g
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: wishMade ? [1, 1.18, 1] : [1, 1.08, 1],
                          y: [0, -1.5, 0],
                        }
                  }
                  transition={{
                    duration: 1.6 + idx * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: `${cx}px 44px` }}
                >
                  <circle
                    cx={cx}
                    cy={41}
                    r={wishMade ? 12 : 8}
                    fill="#C5A16B"
                    fillOpacity={wishMade ? 0.28 : 0.14}
                  />
                  <path
                    d={`M${cx} 30C${cx + 5} 37 ${cx + 6} 44 ${cx} 48C${cx - 6} 44 ${cx - 5} 37 ${cx} 30Z`}
                    fill="#DFB66D"
                  />
                  <path
                    d={`M${cx} 35C${cx + 2.5} 39 ${cx + 3} 44 ${cx} 46C${cx - 3} 44 ${cx - 2.5} 39 ${cx} 35Z`}
                    fill="#FFF9F5"
                  />
                </motion.g>
              </g>
            ))}
          </motion.svg>
        </div>

        {/* Make a Birthday Wish CTA */}
        <div className="flex flex-col items-center gap-5">
          <button
            type="button"
            onClick={handleMakeWish}
            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[#B97279] active:scale-[0.98] text-[var(--bg-surface)] font-body text-sm sm:text-base tracking-wider px-8 py-3.5 shadow-[var(--shadow-delicate)] transition-all duration-300 min-h-[48px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {wishMade
                ? SITE_CONTENT.celebration.celebratedButtonLabel
                : SITE_CONTENT.celebration.buttonLabel}
            </span>
          </button>

          <AnimatePresence>
            {wishMade && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--accent-gold)]/50 px-6 py-5 shadow-[var(--shadow-delicate)]"
              >
                <div className="flex items-center justify-center gap-2 text-[var(--accent-primary)] mb-1.5">
                  <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                </div>
                <p className="font-heading italic text-xl sm:text-2xl text-[var(--text-primary)] leading-relaxed">
                  {SITE_CONTENT.celebration.wishRevealedMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
