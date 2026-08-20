export default function MandalaSvgBackground({
  className = '',
  accentColor = 'rgba(198, 40, 40, 0.09)',
}: {
  className?: string
  accentColor?: string
}) {
  return (
    <svg
      className={`w-full h-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      fill="none"
    >
      <defs>
        <pattern
          id="mandalaPattern"
          x="0"
          y="0"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          {/* Outer diamond lattice */}
          <path
            d="M60 0 L120 60 L60 120 L0 60 Z"
            stroke={accentColor}
            strokeWidth="1"
            fill="none"
          />
          {/* Inner concentric mandala petals */}
          <circle
            cx="60"
            cy="60"
            r="36"
            stroke={accentColor}
            strokeWidth="1.2"
            fill="none"
          />
          <circle
            cx="60"
            cy="60"
            r="24"
            stroke={accentColor}
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />
          <circle
            cx="60"
            cy="60"
            r="12"
            stroke={accentColor}
            strokeWidth="1"
            fill="none"
          />
          {/* Corner floral petals */}
          <path
            d="M60 24 C40 40, 40 80, 60 96 C80 80, 80 40, 60 24 Z"
            stroke={accentColor}
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M24 60 C40 40, 80 40, 96 60 C80 80, 40 80, 24 60 Z"
            stroke={accentColor}
            strokeWidth="1"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mandalaPattern)" />
    </svg>
  )
}
