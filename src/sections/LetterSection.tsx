import React from 'react';
import { SITE_CONTENT } from '../data/content';
import { SectionHeader } from '../components/SectionHeader';
import { FadeUpReveal } from '../components/Reveal';
import { CornerFloral } from '../components/BotanicalOrnament';

export const LetterSection: React.FC = () => {
  const { letter } = SITE_CONTENT;

  return (
    <section
      id="letter"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-main)]"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader eyebrow={letter.eyebrow} heading={letter.heading} />

        <FadeUpReveal delay={0.14} className="mt-9 sm:mt-12">
          <article className="relative rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] px-5 py-9 sm:px-14 sm:py-14 overflow-hidden">
            {/* Subtle top champagne gold accent line */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
            />

            <CornerFloral
              position="top-left"
              className="absolute top-0 left-0 w-20 sm:w-32 opacity-28"
            />
            <CornerFloral
              position="bottom-right"
              className="absolute bottom-0 right-0 w-20 sm:w-32 opacity-28"
            />

            <div className="relative z-10 letter-ruled pb-2">
              <p className="font-script text-3xl sm:text-4xl text-[var(--accent-primary)] mb-6 sm:mb-7">
                {letter.salutation}
              </p>

              <div className="space-y-4 sm:space-y-5 font-heading text-[1.15rem] sm:text-[1.32rem] text-[var(--text-primary)] leading-[1.82] sm:leading-[36px]">
                {letter.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 sm:mt-10 pt-4 text-right">
                <p className="font-heading italic text-base sm:text-xl text-[var(--text-secondary)]">
                  {letter.signOff}
                </p>
                <p className="font-script text-4xl sm:text-5xl text-[var(--accent-primary)] mt-1">
                  {letter.signature}
                </p>
              </div>
            </div>
          </article>
        </FadeUpReveal>
      </div>
    </section>
  );
};
