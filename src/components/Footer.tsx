import { profileInfo } from '../data/portfolioData'
import { BrandLogoMark, SocialIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="relative border-t border-sky-400/15 bg-[#030712]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <BrandLogoMark className="h-6 w-6" />
          <span className="text-sm font-bold text-white">
            {profileInfo.firstName}{' '}
            <span className="text-sky-400">{profileInfo.lastName}</span>
          </span>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 {profileInfo.fullName}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {profileInfo.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/20 bg-[#081529] text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300"
            >
              <SocialIcon name={social.key} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
