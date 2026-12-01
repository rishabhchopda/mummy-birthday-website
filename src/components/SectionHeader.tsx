import React from 'react';
import { SectionDivider } from './BotanicalOrnament';
import { FadeUpReveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <FadeUpReveal className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="font-body text-xs uppercase tracking-[0.24em] text-[var(--text-secondary)] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-[1.85rem] sm:text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight leading-[1.15]">
        {heading}
      </h2>
      {align === 'center' && <SectionDivider className="my-4 sm:my-5" />}
      {subtitle && (
        <p className="font-body text-[0.95rem] sm:text-lg text-[var(--text-secondary)] leading-relaxed mt-2.5 sm:mt-3 px-1 sm:px-0">
          {subtitle}
        </p>
      )}
    </FadeUpReveal>
  );
};
