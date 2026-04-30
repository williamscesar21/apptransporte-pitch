export default function Divider() {
  return (
    <div className="relative h-24 w-full" aria-hidden="true">
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <linearGradient id="wbDiv" x1="0" x2="1">
            <stop offset="0%"   stopColor="#6366F1" stopOpacity="0" />
            <stop offset="50%"  stopColor="#7C3AED" stopOpacity="0.50" />
            <stop offset="100%" stopColor="#0891B2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 50 Q360 20 720 50 T1440 50"
          stroke="url(#wbDiv)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  )
}
