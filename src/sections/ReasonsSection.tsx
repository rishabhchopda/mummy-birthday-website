import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { SPECIAL_REASONS } from '../data/messages';
import { SectionHeader } from '../components/SectionHeader';

export const ReasonsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<number[]>([1]);

  const toggleReason = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === SPECIAL_REASONS.length;

  return (
    <section
      id="reasons"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]/70"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={SITE_CONTENT.reasons.eyebrow}
          heading={SITE_CONTENT.reasons.heading}
          subtitle={SITE_CONTENT.reasons.subtitle}
        />

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setOpenIds(allOpen ? [] : SPECIAL_REASONS.map((r) => r.id))
            }
            className="rounded-full border border-[var(--accent-gold)]/70 bg-[var(--bg-surface)]/80 hover:bg-[var(--bg-surface)] active:scale-[0.98] text-[var(--text-primary)] font-body text-xs uppercase tracking-[0.18em] px-6 py-2.5 transition-all cursor-pointer min-h-[44px]"
          >
            {allOpen ? 'Collapse All Reasons' : 'Reveal All 10 Reasons'}
          </button>
        </div>

        <div className="mt-9 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
          {SPECIAL_REASONS.map((reason, idx) => {
            const isOpen = openIds.includes(reason.id);
            const displayNumber = String(reason.id).padStart(2, '0');

            return (
              <motion.div
                key={reason.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleReason(reason.id)}
                  aria-expanded={isOpen}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-6 min-h-[60px] active:scale-[0.99] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    isOpen
                      ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)]/45 shadow-[var(--shadow-card)]'
                      : 'bg-[var(--bg-main)]/90 border-[var(--border-subtle)] hover:border-[var(--accent-gold)] shadow-[var(--shadow-delicate)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div className="flex items-baseline gap-3 sm:gap-3.5 min-w-0">
                      <span className="font-heading italic text-lg sm:text-2xl text-[var(--accent-gold)] shrink-0">
                        {displayNumber}
                      </span>
                      <h3 className="font-heading text-lg sm:text-2xl font-medium text-[var(--text-primary)] leading-snug">
                        {reason.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pl-7 sm:pl-9 pr-1 flex items-start gap-2">
                          <Sparkles
                            className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <p className="font-body text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                            {reason.detail}
                          </p>
                        </div>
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
