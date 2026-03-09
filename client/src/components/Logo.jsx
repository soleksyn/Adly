export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* Icon */}
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="36" rx="10" fill="url(#adly-grad)" />
        <text
          x="18"
          y="24"
          textAnchor="middle"
          fill="white"
          fontFamily="Inter, sans-serif"
          fontWeight="700"
          fontSize="15"
          letterSpacing="-0.5"
        >
          Ad
        </text>
        <defs>
          <linearGradient id="adly-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--color-primary)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-primary-hover)' }} />
          </linearGradient>
        </defs>
      </svg>
      {/* Wordmark */}
      <span className="text-[1.4rem] font-bold tracking-[-0.5px] text-[var(--color-dark)]">
        Adly
      </span>
    </div>
  );
}
