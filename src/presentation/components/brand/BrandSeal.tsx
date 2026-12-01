import React from 'react';

interface BrandSealProps {
  className?: string;
  /** Accessible name; omit when the seal sits next to visible text that already names it. */
  title?: string;
}

/**
 * The "AP-Eclipse 45°" seal from the personal brand manual (docs/marca).
 * The orbit colours come from --brand-* CSS variables so the seal follows the
 * light/dark theme, and the letters use currentColor to match the text around it.
 */
export const BrandSeal: React.FC<BrandSealProps> = ({ className = 'w-8 h-8', title }) => (
  <svg
    viewBox="0 0 120 120"
    className={className}
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
    aria-label={title}
    focusable="false"
  >
    <path d="M 14 66 A 48 48 0 0 1 88 20 L 81 27 A 39 39 0 0 0 22 66 Z" fill="var(--brand-gold)" />
    <path d="M 106 54 A 48 48 0 0 1 32 100 L 39 93 A 39 39 0 0 0 98 54 Z" fill="var(--brand-celeste)" />
    <polygon points="96,16 104,24 96,32 88,24" fill="var(--brand-crimson)" />
    <polygon points="24,88 30,94 24,100 18,94" fill="var(--brand-gold)" />
    <g transform="translate(28, 36) scale(0.8)">
      <path d="M 0 60 L 14 0 L 38 0 L 38 60 L 28 60 L 28 10 L 22 10 L 11 60 Z" fill="currentColor" />
      <path d="M 16.7 34 L 28 34 L 28 43 L 14.7 43 Z" fill="var(--brand-crimson)" />
      <path
        d="M 44 0 L 70 0 L 80 10 L 80 26 L 70 36 L 54 36 L 54 26 L 67 26 L 70 23 L 70 13 L 67 10 L 54 10 L 54 60 L 44 60 Z"
        fill="currentColor"
      />
    </g>
  </svg>
);

/** The brand motto, set in Instrument Serif Italic as the manual specifies. */
export const BrandMotto: React.FC<{ className?: string; text: string; highlight: string }> = ({
  className = '',
  text,
  highlight,
}) => (
  <p className={`font-brand-serif italic ${className}`}>
    “{text} <span className="text-[var(--brand-gold)]">{highlight}</span>”
  </p>
);
