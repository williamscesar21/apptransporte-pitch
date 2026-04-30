export default function Logo({ size = 40 }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        className="drop-shadow-[0_2px_8px_rgba(99,102,241,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wblg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366F1" />
            <stop offset="0.5" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#0891B2" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#FFFFFF" stroke="#6366F1" strokeOpacity="0.25" />
        <path
          d="M14 18 L20 46 L28 26 L36 46 L42 18 L46 18 L40 50 L32 50 L28 36 L24 50 L16 50 L10 18 Z"
          fill="url(#wblg)"
        />
        <circle cx="50" cy="14" r="5" fill="#D97706" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display font-bold text-base tracking-tight text-wb-text">
          Ride<span className="gradient-text-static">Stack</span>
        </span>
        <span className="text-[9px] uppercase tracking-[0.25em] text-wb-glow mt-0.5">
          by Web Bonding
        </span>
      </div>
    </div>
  )
}
