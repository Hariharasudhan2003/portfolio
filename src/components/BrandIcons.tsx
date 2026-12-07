import type { SkillId } from '../data/portfolioData'

export function BrandLogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hhsLogoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path
        d="M7 6.5C7 5.67 7.67 5 8.5 5H12.5C13.33 5 14 5.67 14 6.5V15H22V6.5C22 5.67 22.67 5 23.5 5H27.5C28.33 5 29 5.67 29 6.5V29.5C29 30.33 28.33 31 27.5 31H23.5C22.67 31 22 30.33 22 29.5V20.5H14V29.5C14 30.33 13.33 31 12.5 31H8.5C7.67 31 7 30.33 7 29.5V6.5Z"
        fill="url(#hhsLogoGrad)"
      />
      <path d="M14 15L22 20.5V15H14Z" fill="#7dd3fc" fillOpacity="0.65" />
    </svg>
  )
}

export function SkillIcon({ id, className = 'h-9 w-9' }: { id: SkillId; className?: string }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="3.2" fill="#38bdf8" />
          <ellipse cx="24" cy="24" rx="16" ry="6.5" stroke="#38bdf8" strokeWidth="2.2" />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            transform="rotate(60 24 24)"
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            transform="rotate(120 24 24)"
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
        </svg>
      )
    case 'typescript':
      return (
        <div
          className={`${className} flex items-center justify-center rounded-lg bg-[#2563eb] font-bold text-white shadow-[0_0_16px_rgba(37,99,235,0.5)]`}
        >
          <span className="text-sm tracking-tight">TS</span>
        </div>
      )
    case 'javascript':
      return (
        <div
          className={`${className} flex items-center justify-center rounded-lg bg-[#eab308] font-bold text-[#090d16] shadow-[0_0_16px_rgba(234,179,8,0.45)]`}
        >
          <span className="text-sm tracking-tight">JS</span>
        </div>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 21c1.6-6.2 5.4-9.3 11.4-9.3 6 0 7.4 4.5 9.8 5.2 2.4.7 4.2-.2 5.6-2.5-1.6 6.2-5.4 9.3-11.4 9.3-6 0-7.4-4.5-9.8-5.2-2.4-.7-4.2.2-5.6 2.5ZM7.2 33.3c1.6-6.2 5.4-9.3 11.4-9.3 6 0 7.4 4.5 9.8 5.2 2.4.7 4.2-.2 5.6-2.5-1.6 6.2-5.4 9.3-11.4 9.3-6 0-7.4-4.5-9.8-5.2-2.4-.7-4.2.2-5.6 2.5Z"
            fill="#38bdf8"
          />
        </svg>
      )
    case 'node':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 8l14 8v16l-14 8-14-8V16l14-8Z"
            fill="#22c55e"
            fillOpacity="0.18"
            stroke="#4ade80"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="24"
            y="28"
            textAnchor="middle"
            fill="#86efac"
            fontSize="11"
            fontWeight="800"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      )
    case 'uiux':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="7"
            fill="#a855f7"
            fillOpacity="0.18"
            stroke="#c084fc"
            strokeWidth="2.2"
          />
          <circle cx="19" cy="19" r="3.2" fill="#38bdf8" />
          <path d="M16 30l6-6 4 4 6-7" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'hubspot':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="25" cy="24" r="5" stroke="#fb923c" strokeWidth="2.5" />
          <circle cx="25" cy="12" r="2.8" fill="#fb923c" />
          <circle cx="35.5" cy="30" r="2.8" fill="#fb923c" />
          <circle cx="14.5" cy="28" r="2.8" fill="#fb923c" />
          <path
            d="M25 15v4M29.4 26.5l4 2.2M20.4 25.5l-3.6 1.5"
            stroke="#fb923c"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'workato':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="12"
            width="28"
            height="24"
            rx="6"
            fill="#14b8a6"
            fillOpacity="0.18"
            stroke="#2dd4bf"
            strokeWidth="2.3"
          />
          <path
            d="M15 20l4.5 10L24 22l4.5 8L33 20"
            stroke="#5eead4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'git':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="14" r="3.2" stroke="#fb7185" strokeWidth="2.3" />
          <circle cx="16" cy="34" r="3.2" stroke="#fb7185" strokeWidth="2.3" />
          <circle cx="32" cy="20" r="3.2" stroke="#38bdf8" strokeWidth="2.3" />
          <path
            d="M16 17.5v13M16 26c0-5 16-1 16-3"
            stroke="#f43f5e"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'sql':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="24"
            cy="14"
            rx="12"
            ry="4.5"
            stroke="#38bdf8"
            strokeWidth="2.4"
            fill="#0ea5e9"
            fillOpacity="0.2"
          />
          <path d="M12 14v10c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V14" stroke="#38bdf8" strokeWidth="2.4" />
          <path d="M12 24v10c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V24" stroke="#38bdf8" strokeWidth="2.4" />
        </svg>
      )
    case 'rest':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 32h17a6.5 6.5 0 0 0 1.2-12.9A8.5 8.5 0 0 0 17.5 17a6.5 6.5 0 0 0-1.5 15Z"
            fill="#0ea5e9"
            fillOpacity="0.2"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M21 24l-3 2.5 3 2.5M27 24l3 2.5-3 2.5"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'java':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 31c-3.5 1.1 2 3.2 7 3 4.8-.2 8.2-1.8 6.4-2.8"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M15 36c4.5 1.8 14.5 1.6 18-.5"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 27h11c2.5 0 4.5-1.5 4.5-3.5S31.5 20 29 20h-1.5"
            stroke="#fb923c"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23 19c-2-2.5 2-4.5 0-7.5M27.5 19c-1.5-2 1.5-3.8 0-6"
            stroke="#f97316"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )
  }
}

export function SocialIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: 'github' | 'linkedin' | 'instagram' | 'whatsapp'
  className?: string
}) {
  switch (name) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.55a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.81 14.01c-.24.68-1.42 1.31-1.96 1.39-.51.08-1.15.11-1.86-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
        </svg>
      )
  }
}
