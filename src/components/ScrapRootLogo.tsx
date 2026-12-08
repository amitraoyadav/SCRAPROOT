import React from 'react';

interface ScrapRootLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official SCRAP ROOT brand mark ("SCRAP ROOT — SCRAPPING FROM ROOT"):
 * Shield with recycle symbol, vertical divider, bold SCRAP ROOT wordmark, and tracked subtitle.
 */
export const ScrapRootLogo: React.FC<ScrapRootLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const textColor = variant === 'dark' ? 'text-[#18211D]' : 'text-white';
  const rootAccent = variant === 'dark' ? 'text-[#176B52]' : 'text-[#C7F36B]';
  const subColor = variant === 'dark' ? 'text-[#77827A]' : 'text-white/80';
  const dividerColor = variant === 'dark' ? 'bg-[#D9E2D9]' : 'bg-white/20';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      {/* Shield + Recycle Emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 2.5L34.5 8.8V19.8C34.5 28.9 28.2 35.6 20 37.8C11.8 35.6 5.5 28.9 5.5 19.8V8.8L20 2.5Z"
          fill="#0B3829"
          stroke="#36A66A"
          strokeWidth="2"
        />
        {/* Recycle Triangle Arrows */}
        <path
          d="M20 11L23.5 16.5H16.5L20 11Z"
          fill="#C7F36B"
        />
        <path
          d="M13.5 24.5L16.8 19H20.2L17 24.5H13.5Z"
          fill="#36A66A"
        />
        <path
          d="M26.5 24.5L23.2 19H19.8L23 24.5H26.5Z"
          fill="#C7F36B"
        />
        <path
          d="M15.5 26.2H24.5"
          stroke="#C7F36B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Vertical Divider */}
      <span className={`w-px h-7 ${dividerColor}`} aria-hidden="true" />

      {/* Wordmark + Meaning */}
      <span className="flex flex-col leading-none text-left">
        <span className={`font-heading text-lg sm:text-xl font-extrabold tracking-tight ${textColor}`}>
          SCRAP <span className={rootAccent}>ROOT</span>
        </span>
        <span
          className={`font-mono-num text-[8.5px] sm:text-[9px] font-semibold tracking-[0.16em] uppercase mt-1 ${subColor}`}
        >
          SCRAPPING FROM ROOT
        </span>
      </span>
    </span>
  );
};
