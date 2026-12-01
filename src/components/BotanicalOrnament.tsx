import React from 'react';

interface DividerProps {
  className?: string;
}

export const SectionDivider: React.FC<DividerProps> = ({ className = '' }) => (
  <div
    className={`flex items-center justify-center gap-3 ${className}`}
    aria-hidden="true"
  >
    <span className="h-px w-12 bg-[var(--accent-gold)]/45 sm:w-20" />
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className="text-[var(--accent-gold)]"
    >
      <path
        d="M12 3C13.8 6.4 16.6 9.2 20 11C16.6 12.8 13.8 15.6 12 19C10.2 15.6 7.4 12.8 4 11C7.4 9.2 10.2 6.4 12 3Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
    <span className="h-px w-12 bg-[var(--accent-gold)]/45 sm:w-20" />
  </div>
);

interface CornerFloralProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const CornerFloral: React.FC<CornerFloralProps> = ({
  position = 'top-right',
  className = '',
}) => {
  const rotationMap = {
    'top-left': 'rotate-0',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'rotate-180',
  };

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-45 ${rotationMap[position]} ${className}`}
    >
      <path
        d="M14 148C32 106 64 64 118 32"
        stroke="#C5A16B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M42 108C26 92 22 72 30 56C44 64 52 84 42 108Z"
        fill="#D9A5A5"
        fillOpacity="0.28"
        stroke="#C98289"
        strokeWidth="1"
      />
      <path
        d="M68 78C56 58 58 38 72 26C84 40 84 62 68 78Z"
        fill="#F8E8E6"
        stroke="#C5A16B"
        strokeWidth="1"
      />
      <path
        d="M84 94C102 88 122 92 134 106C116 116 96 112 84 94Z"
        fill="#D9A5A5"
        fillOpacity="0.24"
        stroke="#C98289"
        strokeWidth="1"
      />
      <circle cx="122" cy="30" r="4" fill="#C5A16B" fillOpacity="0.45" />
      <circle cx="142" cy="48" r="2.5" fill="#C98289" fillOpacity="0.45" />
    </svg>
  );
};
