import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { CornerFloral, SectionDivider } from '../components/BotanicalOrnament';

const HERO_PARTICLES = [
  { id: 1, left: '12%', top: '24%', size: 6, delay: 0 },
  { id: 2, left: '28%', top: '68%', size: 5, delay: 1.5 },
  { id: 3, left: '78%', top: '22%', size: 7, delay: 0.8 },
  { id: 4, left: '86%', top: '64%', size: 5, delay: 2.1 },
  { id: 5, left: '52%', top: '16%', size: 4, delay: 1.1 },
];

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { hero } = SITE_CONTENT;

  const scrollToMemories = () => {
    const el = document.getElementById('memories');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-20 pb-12 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden paper-texture"
      style={{
        background:
          'linear-gradient(180deg, #FFF9F5 0%, #FDF1ED 65%, #FFF9F5 100%)',
      }}
    >
      {/* Soft Botanical Corner Accents */}
      <CornerFloral
        position="top-left"
        className="absolute top-12 left-0 w-24 sm:w-52 opacity-35"
      />
      <CornerFloral
        position="bottom-right"
        className="absolute bottom-2 right-0 w-24 sm:w-52 opacity-35"
      />

      {/* Subtle Floating Golden Motes */}
      {!prefersReducedMotion &&
        HERO_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-[var(--accent-gold)]/35 hidden sm:block"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{
              y: [0, -14, 0],
              opacity: [0.25, 0.7, 0.25],
            }}
            transition={{
              duration: 5.5,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-x-12 lg:gap-y-6 items-center">
          {/* Editorial Headline Block (Top on mobile, top-left on desktop) */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="inline-flex items-center gap-2 font-body text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[var(--accent-primary)] mb-2.5 sm:mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                <span>{hero.date}</span>
              </p>

              <p className="font-body text-[11px] sm:text-sm uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[var(--text-secondary)] mb-2 sm:mb-3">
                {hero.eyebrow}
              </p>

              <h1 className="font-heading text-[2.35rem] sm:text-6xl lg:text-7xl font-medium text-[var(--text-primary)] tracking-tight leading-[1.08]">
                {hero.heading}
              </h1>

              <SectionDivider className="mt-4 sm:my-6 lg:justify-start" />
            </motion.div>
          </div>

          {/* Portrait Composition (Middle on mobile, full right column on desktop) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center px-3 sm:px-0">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[235px] sm:max-w-[320px] lg:max-w-[370px]"
            >
              {/* Soft Offset Arch Backdrop */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-4 rounded-t-[150px] sm:rounded-t-[180px] rounded-b-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-secondary)]/55 translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2"
              />

              {/* Main Portrait Frame */}
              <figure className="relative rounded-t-[146px] sm:rounded-t-[176px] rounded-b-2xl bg-[var(--bg-surface)] p-2.5 sm:p-4 border border-[var(--border-subtle)] shadow-[var(--shadow-polaroid)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[136px] sm:rounded-t-[164px] rounded-b-xl bg-[var(--bg-section-light)]">
                  <img
                    src={hero.portrait.src}
                    alt={hero.portrait.alt}
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_14%]"
                  />
                </div>
                <figcaption className="pt-3 pb-1 text-center">
                  <span className="font-script text-xl sm:text-2xl text-[var(--accent-primary)] block leading-none">
                    {hero.portrait.caption}
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Supporting Copy & Actions (Below portrait on mobile, bottom-left on desktop) */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start text-center lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-heading italic text-lg sm:text-2xl md:text-[1.65rem] text-[var(--text-primary)]/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {hero.supportingMessage}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
                <button
                  type="button"
                  onClick={scrollToMemories}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] hover:bg-[#B97279] active:scale-[0.98] text-[var(--bg-surface)] font-body text-sm tracking-wider px-7 py-3.5 shadow-[var(--shadow-delicate)] transition-all duration-300 min-h-[48px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <span>Begin Your Story</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#surprise"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('surprise')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-transparent border border-[var(--accent-gold)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]/60 font-body text-sm tracking-wider px-6 py-3.5 transition-all duration-300 min-h-[48px]"
                >
                  <span>Jump to Final Surprise</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 sm:mt-14 flex flex-col items-center justify-center text-center"
        >
          <button
            type="button"
            onClick={scrollToMemories}
            className="group inline-flex flex-col items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors py-2 px-4 min-h-[44px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-full"
          >
            <span className="font-body text-[11px] sm:text-xs uppercase tracking-[0.2em]">
              {hero.scrollLabel}
            </span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
