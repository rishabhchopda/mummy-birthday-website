import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { UNSAID_MESSAGES } from '../data/messages';
import { SectionHeader } from '../components/SectionHeader';

export const UnsaidSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allRevealed = revealedIds.length === UNSAID_MESSAGES.length;

  const toggleAll = () => {
    if (allRevealed) {
      setRevealedIds([]);
    } else {
      setRevealedIds(UNSAID_MESSAGES.map((m) => m.id));
    }
  };

  return (
    <section
      id="unsaid"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-main)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={SITE_CONTENT.unsaid.eyebrow}
          heading={SITE_CONTENT.unsaid.heading}
          subtitle={SITE_CONTENT.unsaid.subtitle}
        />

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-full border border-[var(--accent-primary)]/60 bg-transparent hover:bg-[var(--bg-secondary)]/70 active:scale-[0.98] text-[var(--text-primary)] font-body text-xs uppercase tracking-[0.18em] px-6 py-2.5 transition-all cursor-pointer min-h-[44px]"
          >
            {allRevealed ? 'Close All Notes' : 'Open All Notes'}
          </button>
        </div>

        <div className="mt-9 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {UNSAID_MESSAGES.map((item, idx) => {
            const isOpen = revealedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(item.id)}
                  aria-expanded={isOpen}
                  aria-label={`${item.label}: ${isOpen ? 'tap to close' : 'tap to read'}`}
                  className={`relative w-full min-h-[164px] sm:min-h-[210px] rounded-2xl p-5 sm:p-6 text-center flex flex-col items-center justify-center border active:scale-[0.985] transition-all duration-400 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    isOpen
                      ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)]/50 shadow-[var(--shadow-card)]'
                      : 'bg-[var(--bg-secondary)]/65 border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/60 hover:bg-[var(--bg-secondary)] shadow-[var(--shadow-delicate)]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="revealed"
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center gap-3"
                      >
                        <Heart
                          className="w-4 h-4 text-[var(--accent-primary)] fill-[var(--accent-primary)]/20"
                          aria-hidden="true"
                        />
                        <p className="font-heading italic text-xl sm:text-[1.35rem] text-[var(--text-primary)] leading-snug">
                          “{item.message}”
                        </p>
                        <span className="font-body text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)] mt-1">
                          {item.label}
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="sealed"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col items-center gap-3"
                      >
                        <span className="w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] shadow-xs">
                          <MailOpen className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-heading text-xl text-[var(--text-primary)]">
                          {item.label}
                        </span>
                        <span className="font-body text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                          Tap to read
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
