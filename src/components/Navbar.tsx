import {
  Award,
  Briefcase,
  Cpu,
  Download,
  FolderGit2,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import resumePdf from '../assets/Full Stack Web Developer Resume by Hari Hara Sudhan R.pdf'
import { profileInfo } from '../data/portfolioData'
import { BrandLogoMark } from './BrandIcons'

const navItems = [
  { label: 'Home', to: '/', icon: Home, showOnDesktop: true },
  { label: 'About', to: '/about', icon: Briefcase, mobileIcon: User, showOnDesktop: true },
  { label: 'Skills', to: '/skills', mobileIcon: Cpu, showOnDesktop: false },
  { label: 'Projects', to: '/projects', mobileIcon: FolderGit2, showOnDesktop: false },
  { label: 'Experience', to: '/experience', mobileIcon: Briefcase, showOnDesktop: false },
  { label: 'Certificates', to: '/certificates', mobileIcon: Award, showOnDesktop: false },
  { label: 'Contact', to: '/contact', mobileIcon: Mail, showOnDesktop: false },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = resumePdf
    link.download = 'Full Stack Web Developer Resume by Hari Hara Sudhan R.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-sky-400/15 bg-[#030916]/85 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="group flex cursor-pointer items-center gap-2.5 text-left"
          >
            <div className="relative">
              <div className="pointer-events-none absolute -inset-1 rounded-full bg-sky-400/30 opacity-75 blur-md transition group-hover:opacity-100" />
              <BrandLogoMark className="relative h-7 w-7 drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
            </div>
            <span className="text-base font-bold tracking-tight text-white sm:text-lg">
              {profileInfo.firstName}{' '}
              <span className="text-sky-400">{profileInfo.lastName}</span>
            </span>
          </button>

          {/* Center Floating Nav Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-sky-400/20 bg-[#061327]/75 p-1 shadow-[0_0_30px_rgba(14,165,233,0.14),inset_0_1px_0_rgba(125,211,252,0.12)] backdrop-blur-xl md:flex"
          >
            {navItems.map((item) => {
              const Icon = item.showOnDesktop ? item.icon : undefined
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#22d3ee] text-white shadow-[0_0_22px_rgba(34,211,238,0.55)]'
                        : 'text-slate-300 hover:bg-sky-500/10 hover:text-white'
                    }`
                  }
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          {/* Right Resume CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadResume}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-sky-400/35 bg-[#061327]/75 px-4 py-2 text-xs font-medium text-slate-100 shadow-[0_0_20px_rgba(14,165,233,0.12)] backdrop-blur-md transition hover:border-cyan-400 hover:bg-sky-500/15 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-sky-400/30 bg-[#081529]/90 p-2 text-slate-200 shadow-[0_0_15px_rgba(14,165,233,0.15)] transition active:scale-95 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5 text-cyan-300" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Slide-Over Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#020611]/75 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-In Drawer */}
        <aside
          className={`absolute top-0 right-0 flex h-full w-[82%] max-w-xs flex-col justify-between border-l border-sky-400/20 bg-gradient-to-b from-[#07152b] via-[#040c1b] to-[#030712] p-5 shadow-[-12px_0_40px_rgba(14,165,233,0.22)] transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-sky-400/15 pb-4">
              <div className="flex items-center gap-2.5">
                <BrandLogoMark className="h-6 w-6 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                <span className="text-sm font-bold text-white">
                  {profileInfo.firstName}{' '}
                  <span className="text-sky-400">{profileInfo.lastName}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="cursor-pointer rounded-lg border border-sky-400/25 bg-[#081529] p-1.5 text-slate-300 transition hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Staggered Animated Nav Items */}
            <nav className="mt-5 flex flex-col gap-2">
              {navItems.map((item, idx) => {
                const Icon = item.mobileIcon ?? item.icon ?? Home
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms',
                    }}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                        mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                      } ${
                        isActive
                          ? 'bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#22d3ee] text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                          : 'border border-transparent text-slate-300 hover:border-sky-400/20 hover:bg-sky-500/10 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="border-t border-sky-400/15 pt-4">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0b2316]/85 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profileInfo.availability}
            </div>

            <button
              type="button"
              onClick={() => {
                handleDownloadResume()
                setMobileOpen(false)
              }}
              className="glow-pill-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}
