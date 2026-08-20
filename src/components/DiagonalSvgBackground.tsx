interface DiagonalSvgBackgroundProps {
  className?: string
  accentColor?: string
  bgFill?: string
}

export default function DiagonalSvgBackground({
  className = '',
  accentColor = 'rgba(251, 192, 45, 0.15)',
  bgFill = 'transparent',
}: DiagonalSvgBackgroundProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 1440 250"
      preserveAspectRatio="none"
      className={`w-full h-full ${className}`}
    >
      <g mask="url(#SvgjsMask1014)" fill="none">
        <rect width="1440" height="250" x="0" y="0" fill={bgFill} />
        <path d="M43 250L293 0L609.5 0L359.5 250z" fill="url(#SvgjsLinearGradient1015)" />
        <path d="M251.6 250L501.6 0L659.1 0L409.1 250z" fill="url(#SvgjsLinearGradient1015)" />
        <path d="M494.2 250L744.2 0L829.7 0L579.7 250z" fill="url(#SvgjsLinearGradient1015)" />
        <path d="M743.8 250L993.8 0L1110.8 0L860.8 250z" fill="url(#SvgjsLinearGradient1015)" />
        <path d="M1414 250L1164 0L1057.5 0L1307.5 250z" fill="url(#SvgjsLinearGradient1016)" />
        <path d="M1162.4 250L912.4 0L742.9 0L992.9 250z" fill="url(#SvgjsLinearGradient1016)" />
        <path d="M938.8 250L688.8 0L544.8 0L794.8 250z" fill="url(#SvgjsLinearGradient1016)" />
        <path d="M693.2 250L443.2 0L170.2 0L420.2 250z" fill="url(#SvgjsLinearGradient1016)" />
        <path d="M1277.13 250L1440 87.13L1440 250z" fill="url(#SvgjsLinearGradient1015)" />
        <path d="M0 250L162.87 250L0 87.13z" fill="url(#SvgjsLinearGradient1016)" />
      </g>
      <defs>
        <mask id="SvgjsMask1014">
          <rect width="1440" height="250" fill="#ffffff" />
        </mask>
        <linearGradient x1="0%" y1="100%" x2="100%" y2="0%" id="SvgjsLinearGradient1015">
          <stop stopColor={accentColor} offset="0" />
          <stop stopOpacity="0" stopColor={accentColor} offset="0.66" />
        </linearGradient>
        <linearGradient x1="100%" y1="100%" x2="0%" y2="0%" id="SvgjsLinearGradient1016">
          <stop stopColor={accentColor} offset="0" />
          <stop stopOpacity="0" stopColor={accentColor} offset="0.66" />
        </linearGradient>
      </defs>
    </svg>
  )
}
