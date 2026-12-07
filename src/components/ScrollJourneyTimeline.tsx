import { CheckCircle2, ChevronDown, ChevronUp, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ExperienceItem } from '../data/portfolioData'

interface ScrollJourneyTimelineProps {
  items: ExperienceItem[]
  compact?: boolean
}

export function ScrollJourneyTimeline({ items, compact = false }: ScrollJourneyTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([])
  const [progress, setProgress] = useState(0)
  const [nodePositions, setNodePositions] = useState<number[]>([])
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  useEffect(() => {
    let rafId = 0

    const measureAndCompute = () => {
      const container = containerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const totalHeight = containerRect.height || 1
      const vh = window.innerHeight || 800

      // Compute relative Y position (0..1) of each circular node center along the timeline track
      const positions = nodeRefs.current.map((node) => {
        if (!node) return 0
        const nodeRect = node.getBoundingClientRect()
        const centerY = nodeRect.top + nodeRect.height / 2 - containerRect.top
        return Math.min(1, Math.max(0, centerY / totalHeight))
      })
      setNodePositions(positions)

      // Smoothly advance line progress from 0 to 1 as user scrolls past the timeline
      const startTrigger = vh * 0.78
      const endTrigger = vh * 0.42
      const scrollSpan = Math.max(220, totalHeight + (startTrigger - endTrigger) * 0.45)
      const traveled = startTrigger - containerRect.top
      const nextProgress = Math.min(1, Math.max(0, traveled / scrollSpan))
      setProgress(nextProgress)
    }

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(measureAndCompute)
    }

    measureAndCompute()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [items.length, expandedIds])

  const firstNodeY = nodePositions[0] ?? 0.08
  const lastNodeY = nodePositions[nodePositions.length - 1] ?? 0.92
  const trackStartPct = firstNodeY * 100
  const trackSpanPct = Math.max(0, (lastNodeY - firstNodeY) * 100)
  const activeFillPct = trackSpanPct * progress

  return (
    <div ref={containerRef} className="relative space-y-5">
      {/* Background Timeline Track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[15px] w-[2.5px] -translate-x-1/2 rounded-full bg-sky-500/20"
        style={{
          top: `${trackStartPct}%`,
          height: `${trackSpanPct}%`,
        }}
      />

      {/* Scroll-Driven Glowing Active Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[15px] w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-300 via-sky-400 to-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.85)] transition-[height] duration-100 ease-out"
        style={{
          top: `${trackStartPct}%`,
          height: `${activeFillPct}%`,
        }}
      >
        {/* Glowing traveling tip at the leading end of the line */}
        {progress > 0.02 && progress < 0.99 && (
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(56,189,248,0.95)]" />
        )}
      </div>

      {items.map((item, idx) => {
        const threshold =
          trackSpanPct > 0
            ? ((nodePositions[idx] ?? 0) - firstNodeY) / (lastNodeY - firstNodeY)
            : 0
        const isLit = progress >= Math.max(0, threshold - 0.04)
        const isExpanded = Boolean(expandedIds[item.id])

        return (
          <div key={item.id} className="relative flex items-center gap-5 sm:gap-6">
            {/* Circular Timeline Node */}
            <div
              ref={(el) => {
                nodeRefs.current[idx] = el
              }}
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                isLit
                  ? 'scale-105 border-cyan-300 bg-[#082147] shadow-[0_0_20px_rgba(34,211,238,0.7)]'
                  : 'border-sky-400/35 bg-[#050d1e]'
              }`}
            >
              {isLit && (
                <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/25" />
              )}
              <span
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  isLit ? 'bg-cyan-300 shadow-[0_0_10px_#67e8f9]' : 'bg-sky-400/40'
                }`}
              />
            </div>

            {/* Journey Card */}
            <div
              className={`glass-card glass-card-hover flex-1 rounded-2xl transition-all duration-500 ${
                compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
              } ${
                isLit
                  ? 'border-cyan-400/45 shadow-[0_14px_34px_-10px_rgba(14,165,233,0.3)]'
                  : 'opacity-80'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white sm:text-lg">{item.role}</h3>
                    {item.badge && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-sky-400">{item.company}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-200">
                    {item.period}
                  </span>
                  {!compact && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/20 bg-[#050d1e]/80 px-3 py-1 text-xs text-slate-300">
                      <MapPin className="h-3 w-3 text-sky-400" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>

              {/* Expandable Details + View All Toggle (Experience Page) */}
              {!compact && item.highlights.length > 0 && (
                <>
                  {isExpanded && (
                    <ul className="mt-4 space-y-2 border-t border-sky-400/15 pt-3.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-3.5">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/30 bg-[#081529] px-3.5 py-1.5 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-sky-500/15"
                    >
                      {isExpanded ? (
                        <>
                          Show Less
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          View All
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
