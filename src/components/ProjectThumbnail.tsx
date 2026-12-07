import { Car, FileText, Scissors, ShieldCheck, Sparkles } from 'lucide-react'
import type { ProjectItem } from '../data/portfolioData'

export function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const renderArt = () => {
    switch (project.iconType) {
      case 'textile':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-900/90 via-blue-950 to-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.32),transparent_60%)]" />
            <div className="relative flex items-center gap-3 rounded-xl border border-sky-300/25 bg-sky-950/60 px-4 py-2.5 shadow-lg">
              <Scissors className="h-6 w-6 text-sky-300" />
              <div className="text-left">
                <div className="h-1.5 w-14 rounded-full bg-sky-300/80" />
                <div className="mt-1.5 h-1.5 w-9 rounded-full bg-sky-400/40" />
              </div>
            </div>
          </div>
        )
      case 'crackers':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(251,191,36,0.35),transparent_65%)]" />
            <div className="relative flex items-center gap-2 rounded-xl border border-amber-400/30 bg-slate-950/70 px-4 py-2.5 shadow-lg">
              <Sparkles className="h-6 w-6 text-amber-400" />
              <span className="text-xs font-semibold tracking-wide text-amber-200">FESTIVE SHOP</span>
            </div>
          </div>
        )
      case 'carwash':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-950 via-sky-900/80 to-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(34,211,238,0.35),transparent_60%)]" />
            <div className="relative flex items-center gap-2.5 rounded-xl border border-cyan-300/30 bg-sky-950/70 px-4 py-2.5 shadow-lg">
              <Car className="h-7 w-7 text-cyan-300" />
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                <span className="h-2 w-2 rounded-full bg-sky-400/60" />
              </div>
            </div>
          </div>
        )
      case 'dms':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950/80 to-cyan-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.28),transparent_60%)]" />
            <div className="relative flex items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/80 px-4 py-2.5 shadow-lg">
              <FileText className="h-6 w-6 text-amber-300" />
              <div className="space-y-1">
                <div className="h-1.5 w-10 rounded-full bg-sky-300/80" />
                <div className="h-1.5 w-7 rounded-full bg-sky-400/50" />
              </div>
            </div>
          </div>
        )
      case 'ai':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950 via-slate-950 to-cyan-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.3),transparent_60%)]" />
            <div className="relative flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/80 px-4 py-2.5 shadow-lg">
              <ShieldCheck className="h-6 w-6 text-cyan-300" />
              <span className="text-xs font-semibold text-cyan-200">AI GUARD</span>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="h-32 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-[#050d1e]">
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
        />
      ) : (
        renderArt()
      )}
    </div>
  )
}

export function ContactEnvelopeVisual() {
  return (
    <div className="relative mx-auto flex h-36 w-40 items-center justify-center">
      <div className="animate-pulse-glow pointer-events-none absolute inset-2 rounded-full bg-cyan-500/25 blur-2xl" />
      <svg viewBox="0 0 180 150" className="animate-float-slow h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="envFlap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
        {/* Swirling cyan orbit ring */}
        <ellipse
          cx="90"
          cy="102"
          rx="72"
          ry="24"
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.6"
          strokeWidth="2.5"
          transform="rotate(-12 90 102)"
        />
        <ellipse
          cx="90"
          cy="102"
          rx="58"
          ry="18"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          transform="rotate(-12 90 102)"
        />

        {/* Tilted 3D Envelope */}
        <g transform="rotate(-14 90 72)">
          <rect
            x="38"
            y="38"
            width="104"
            height="68"
            rx="10"
            fill="url(#envBody)"
            stroke="#bae6fd"
            strokeWidth="1.5"
          />
          <path
            d="M40 42 L90 78 L140 42"
            fill="url(#envFlap)"
            stroke="#e0f2fe"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M40 102 L72 74 M140 102 L108 74" stroke="#bae6fd" strokeOpacity="0.7" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  )
}
