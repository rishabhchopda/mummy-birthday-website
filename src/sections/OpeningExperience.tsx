import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { EnvelopeGraphic } from '../components/EnvelopeGraphic';
import { FloatingPetals } from '../components/FloatingPetals';
import { CornerFloral } from '../components/BotanicalOrnament';

interface OpeningExperienceProps {
  isVisible: boolean;
  onComplete: () => void;
}

export const OpeningExperience: React.FC<OpeningExperienceProps> = ({
  isVisible,
  onComplete,
}) => {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isVisible) {
      setEnvelopeOpened(false);
    }
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [isVisible]);

  const handleOpen = () => {
    if (envelopeOpened) return;
    setEnvelopeOpened(true);
    timeoutRef.current = window.setTimeout(
      () => {
        onComplete();
      },
      prefersReducedMotion ? 250 : 1200
    );
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.section
          aria-label="Opening Birthday Envelope"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10 bg-[var(--bg-main)] paper-texture overflow-y-auto overflow-x-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Soft Warm Background Lighting */}
          <div
            className="pointer-events-none fixed inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(248,232,230,0.85) 0%, rgba(253,241,237,0.5) 45%, rgba(255,249,245,0.95) 85%)',
            }}
          />

          {/* Subtle Floating Rose Petals */}
          <FloatingPetals count={7} includeHearts={false} tone="rose" />

          {/* Corner Botanical Flourishes */}
          <CornerFloral
            position="top-left"
            className="pointer-events-none fixed top-0 left-0 w-24 sm:w-44"
          />
          <CornerFloral
            position="bottom-right"
            className="pointer-events-none fixed bottom-0 right-0 w-24 sm:w-44"
          />

          {/* Center Content */}
          <div className="relative z-10 max-w-lg w-full text-center flex flex-col items-center my-auto py-2">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading italic text-[1.4rem] sm:text-3xl md:text-4xl text-[var(--text-primary)] leading-snug px-2"
            >
              {SITE_CONTENT.opening.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-script text-[2.2rem] sm:text-5xl text-[var(--accent-primary)] leading-tight"
            >
              {SITE_CONTENT.opening.recipient}
            </motion.p>

            {/* Animated Envelope */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="my-6 sm:my-10 w-full flex justify-center"
            >
              <EnvelopeGraphic
                isOpen={envelopeOpened}
                sealMonogram={SITE_CONTENT.opening.sealMonogram}
                innerTitle={SITE_CONTENT.opening.recipient}
                innerSubtitle={SITE_CONTENT.meta.occasionDate}
                onClick={handleOpen}
              />
            </motion.div>

            {/* Primary Pill Button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3 w-full"
            >
              <button
                type="button"
                onClick={handleOpen}
                disabled={envelopeOpened}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[#B97279] active:scale-[0.98] text-[var(--bg-surface)] font-body text-sm sm:text-base tracking-wider px-8 py-3.5 shadow-[var(--shadow-delicate)] transition-all duration-300 min-h-[48px] cursor-pointer disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {envelopeOpened ? 'Opening With Love...' : SITE_CONTENT.opening.buttonLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={onComplete}
                className="font-body text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-subtle)] transition-colors py-2.5 px-4 min-h-[44px] cursor-pointer"
              >
                {SITE_CONTENT.opening.skipLabel}
              </button>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
