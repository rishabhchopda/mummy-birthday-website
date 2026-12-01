import React from 'react';
import { SITE_CONTENT } from '../data/content';
import { SectionHeader } from '../components/SectionHeader';
import { FadeUpReveal } from '../components/Reveal';
import { CornerFloral, SectionDivider } from '../components/BotanicalOrnament';

export const PoemSection: React.FC = () => {
  const { poem } = SITE_CONTENT;

  return (
    <section
      id="poetry"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-section-light)] border-y border-[var(--border-subtle)]/70"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow={poem.eyebrow} heading={poem.heading} />

        <FadeUpReveal delay={0.12} className="mt-9 sm:mt-12">
          <div className="relative bg-[var(--bg-main)] border border-[var(--border-subtle)] rounded-2xl px-5 py-9 sm:px-14 sm:py-16 shadow-[var(--shadow-card)] overflow-hidden paper-texture">
            {/* Subtle Inner Champagne Gold Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 sm:inset-5 rounded-xl border border-[var(--accent-gold)]/25"
            />

            <CornerFloral
              position="top-right"
              className="absolute top-0 right-0 w-20 sm:w-36 opacity-30"
            />
            <CornerFloral
              position="bottom-left"
              className="absolute bottom-0 left-0 w-20 sm:w-36 opacity-30"
            />

            <div className="relative z-10 max-w-xl mx-auto text-center space-y-6 sm:space-y-8">
              {poem.stanzas.map((stanza, stanzaIdx) => (
                <p
                  key={stanzaIdx}
                  className="font-heading text-[1.18rem] sm:text-2xl text-[var(--text-primary)] leading-[1.82] tracking-[0.01em]"
                >
                  {stanza.map((line, lineIdx) => (
                    <span key={lineIdx} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              ))}

              <SectionDivider className="pt-2" />

              <p className="font-script text-3xl sm:text-4xl text-[var(--accent-primary)] pt-1">
                {poem.closing}
              </p>
            </div>
          </div>
        </FadeUpReveal>
      </div>
    </section>
  );
};
