import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Volume2, Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { SectionHeader } from '../components/SectionHeader';
import { EnvelopeGraphic } from '../components/EnvelopeGraphic';
import { FloatingPetals } from '../components/FloatingPetals';
import { CornerFloral, SectionDivider } from '../components/BotanicalOrnament';
import { musicController } from '../utils/audioController';

interface SurpriseSectionProps {
  isPlayingMusic: boolean;
  onStartMusicIfIdle: () => void;
}

export const SurpriseSection: React.FC<SurpriseSectionProps> = ({
  isPlayingMusic,
  onStartMusicIfIdle,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<'sealed' | 'opening' | 'revealed'>('sealed');
  const timeoutRef = useRef<number | null>(null);
  const letterRef = useRef<HTMLElement | null>(null);
  const { surprise } = SITE_CONTENT;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (step === 'revealed' && letterRef.current) {
      // Gently keep the revealed letter framed on mobile screens
      const rect = letterRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight * 0.65) {
        letterRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [step]);

  const handleOpenSurprise = () => {
    if (step !== 'sealed') return;
    setStep('opening');
    if (isPlayingMusic) {
      musicController.playSoftChime();
    }

    timeoutRef.current = window.setTimeout(
      () => {
        setStep('revealed');
      },
      prefersReducedMotion ? 200 : 1000
    );
  };

  const isGoldenAtmosphere = step !== 'sealed';

  return (
    <section
      id="surprise"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-1000 border-t border-[var(--border-subtle)]"
      style={{
        background: isGoldenAtmosphere
          ? 'radial-gradient(circle at 50% 35%, #FFFDF8 0%, #FDF1ED 48%, #F8E8E6 100%)'
          : 'linear-gradient(180deg, #F8E8E6 0%, #FDF1ED 55%, #FFF9F5 100%)',
      }}
    >
      {/* Golden Ambient Glow Overlay */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        initial={false}
        animate={{ opacity: isGoldenAtmosphere ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(197,161,107,0.18) 0%, rgba(201,130,137,0.08) 45%, transparent 75%)',
        }}
      />

      {/* Floating Rose Petals & Hearts behind letter (z-0 so never blocking text) */}
      {isGoldenAtmosphere && (
        <FloatingPetals count={9} includeHearts tone="gold" className="z-0" />
      )}

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionHeader
          eyebrow={surprise.eyebrow}
          heading={surprise.heading}
          subtitle={surprise.supportingMessage}
        />

        <AnimatePresence mode="wait">
          {step !== 'revealed' ? (
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 sm:mt-12 flex flex-col items-center"
            >
              <EnvelopeGraphic
                isOpen={step === 'opening'}
                sealMonogram="♥"
                innerTitle="For My Maa"
                innerSubtitle="Always & Forever"
                onClick={handleOpenSurprise}
              />

              <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3.5 w-full">
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  disabled={step === 'opening'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[#B97279] active:scale-[0.98] text-[var(--bg-surface)] font-body text-sm sm:text-base tracking-wider px-8 sm:px-9 py-3.5 sm:py-4 shadow-[var(--shadow-card)] transition-all duration-300 min-h-[48px] cursor-pointer disabled:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {step === 'opening'
                      ? 'Unsealing Your Letter...'
                      : surprise.buttonLabel}
                  </span>
                </button>

                {!isPlayingMusic && (
                  <button
                    type="button"
                    onClick={onStartMusicIfIdle}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--accent-gold)]/70 bg-[var(--bg-surface)]/80 hover:bg-[var(--bg-surface)] active:scale-[0.98] text-[var(--text-primary)] font-body text-xs tracking-wider px-5 py-2.5 min-h-[44px] transition-all cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                    <span>Turn on soft music before opening</span>
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.article
              ref={letterRef}
              key="surprise-letter"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 sm:mt-12 relative rounded-2xl bg-[var(--bg-main)]/98 border border-[var(--accent-gold)]/55 shadow-[var(--shadow-glow-gold)] px-5 py-9 sm:px-14 sm:py-14 text-center overflow-hidden paper-texture scroll-mt-20"
            >
              {/* Inner Gold Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl border border-[var(--accent-gold)]/30"
              />

              <CornerFloral
                position="top-left"
                className="absolute top-0 left-0 w-20 sm:w-36 opacity-35"
              />
              <CornerFloral
                position="bottom-right"
                className="absolute bottom-0 right-0 w-20 sm:w-36 opacity-35"
              />

              <div className="relative z-10 max-w-xl mx-auto">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--bg-secondary)] border border-[var(--accent-gold)]/45 text-[var(--accent-primary)] mb-5 sm:mb-6">
                  <Heart className="w-5 h-5 fill-current" aria-hidden="true" />
                </div>

                {/* Gradual Staggered Text Reveal (space reserved, zero layout jump) */}
                <div className="space-y-5 sm:space-y-6 font-heading text-[1.15rem] sm:text-2xl text-[var(--text-primary)] leading-[1.82]">
                  {surprise.letterParagraphs.map((para, index) => (
                    <motion.p
                      key={index}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.75,
                        delay: prefersReducedMotion ? 0 : 0.18 + index * 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: prefersReducedMotion
                      ? 0
                      : 0.18 + surprise.letterParagraphs.length * 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SectionDivider className="my-7 sm:my-8" />
                  <p className="font-script text-[2rem] sm:text-4xl text-[var(--accent-primary)] leading-snug">
                    {surprise.closingLine}
                  </p>
                </motion.div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
