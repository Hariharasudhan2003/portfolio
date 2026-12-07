import { useId } from 'react'

interface WaveDividerProps {
  flip?: boolean
}

export function WaveDivider({ flip = false }: WaveDividerProps) {
  const uid = useId().replace(/:/g, '')
  const strokeGradId = `waveStrokeGrad-${uid}`
  const fillGradId = `waveFillGrad-${uid}`
  const shineGradId = `waveShineGrad-${uid}`
  const glowFilterId = `waveGlowFilter-${uid}`

  const linePath = flip
    ? 'M0,34 C200,78 380,8 680,52 C980,96 1200,18 1440,58'
    : 'M0,58 C240,18 460,96 760,52 C1060,8 1240,78 1440,34'

  const fillPath = `${linePath} L1440,110 L0,110 Z`

  return (
    <div
      className="pointer-events-none relative w-full overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-18 lg:h-22"
      >
        <defs>
          <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
            <stop offset="25%" stopColor="#0ea5e9" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#0ea5e9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id={shineGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#e0f2fe" stopOpacity="1" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id={fillGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#051329" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#08244d" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#040d1d" stopOpacity="0.65" />
          </linearGradient>

          <filter id={glowFilterId} x="-5%" y="-80%" width="110%" height="260%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path d={fillPath} fill={`url(#${fillGradId})`} />

        {/* Soft ambient wide glow under line */}
        <path
          d={linePath}
          fill="none"
          stroke="#0ea5e9"
          strokeOpacity="0.28"
          strokeWidth="10"
        />

        {/* Thicker base neon wave line */}
        <path
          d={linePath}
          fill="none"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Left-to-right animated shining light pulse */}
        <path
          d={linePath}
          pathLength={100}
          fill="none"
          stroke={`url(#${shineGradId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          filter={`url(#${glowFilterId})`}
          className="animate-wave-shine"
        />
      </svg>
    </div>
  )
}
