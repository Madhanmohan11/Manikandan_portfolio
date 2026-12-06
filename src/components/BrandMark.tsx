import React from 'react';
import { Sparkles } from 'lucide-react';

interface BrandMarkProps {
  variant?: 'dark' | 'light' | 'watermark' | 'gradient';
  className?: string;
}

let gradientIdCounter = 0;

/**
 * Geometric "M" ribbon monogram matching the portfolio visual identity.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'gradient', className = 'w-8 h-8' }) => {
  const gradientId = React.useMemo(() => `brandmark-gradient-${gradientIdCounter++}`, []);

  const fill =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'watermark'
      ? 'rgba(255,255,255,0.045)'
      : variant === 'gradient'
      ? `url(#${gradientId})`
      : '#F6F4FA';

  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {variant === 'gradient' && (
        <defs>
          <linearGradient id={gradientId} x1="3" y1="3.5" x2="37" y2="28.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffa31a" />
            <stop offset="70%" stopColor="#ff4f6e" />
            <stop offset="100%" stopColor="#ff3d86" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M3 28.5L10.2 3.5H16.6L20 14.8L23.4 3.5H29.8L37 28.5H30.2L26.2 14.2L22.3 26.8H17.7L13.8 14.2L9.8 28.5H3Z"
        fill={fill}
      />
    </svg>
  );
};

/**
 * Crisp Adobe After Effects badge matching the existing 440x440 Adobe tool icon aesthetic.
 */
export const AfterEffectsBadge: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <div
    className={`${className} rounded-[12px] bg-[#00005B] border border-[#9999FF]/30 flex items-center justify-center select-none shadow-xs`}
    aria-hidden="true"
  >
    <span className="font-[family-name:var(--font-display)] font-extrabold text-[19px] tracking-tight text-[#9999FF] leading-none">
      Ae
    </span>
  </div>
);

/**
 * Generic "AI Tools" gradient badge for the toolkit row (no single brand icon applies).
 */
export const AiToolsBadge: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <div
    className={`${className} rounded-[12px] bg-gradient-accent flex items-center justify-center select-none shadow-xs`}
    aria-hidden="true"
  >
    <Sparkles className="w-1/2 h-1/2 text-[#17110a] stroke-[2]" />
  </div>
);
