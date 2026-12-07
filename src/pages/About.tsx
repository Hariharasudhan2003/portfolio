import { ArrowRight, Code2, Lightbulb, MapPin, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutLaptopImg from '../assets/about-laptop-3d.png'
import certificateImg from '../assets/certificate-3d.png'
import trophyImg from '../assets/trophy-3d.png'
import { achievementsData, profileInfo } from '../data/portfolioData'

function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="relative flex justify-center lg:col-span-5">
          <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-sky-500/20 blur-3xl" />
          <img
            src={aboutLaptopImg}
            alt="Developer Setup"
            className="animate-float-slow relative w-full max-w-[420px] drop-shadow-[0_18px_36px_rgba(14,165,233,0.35)]"
          />
        </div>

        <div className="lg:col-span-7">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <span className="h-0.5 w-5 rounded-full bg-sky-400" />
            About Me
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Passionate Full Stack <span className="text-sky-400">Developer</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            {profileInfo.aboutBio}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Currently working as a Software Developer at GemShine Infotech, I focus on building
            responsive React + TypeScript interfaces, Node.js & Express backends, SQL data layers,
            and automated business integrations with HubSpot and Workato.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {profileInfo.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0b2316]/90 px-4 py-2 text-emerald-300 shadow-[0_0_20px_rgba(74,222,128,0.12)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
              </span>
              {profileInfo.availability}
            </span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-2xl p-4">
              <Code2 className="h-5 w-5 text-sky-400" />
              <h2 className="mt-2.5 text-sm font-bold text-white">Clean Code</h2>
              <p className="mt-1 text-xs text-slate-400">
                Maintainable, strongly-typed architecture across frontend and backend.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <Lightbulb className="h-5 w-5 text-amber-400" />
              <h2 className="mt-2.5 text-sm font-bold text-white">Problem Solver</h2>
              <p className="mt-1 text-xs text-slate-400">
                Turning complex business requirements into reliable software workflows.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <Zap className="h-5 w-5 text-cyan-400" />
              <h2 className="mt-2.5 text-sm font-bold text-white">Quick Learner</h2>
              <p className="mt-1 text-xs text-slate-400">
                Continuously exploring modern stacks, UI/UX design, and automation tools.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Highlight */}
      <div className="glass-card mt-14 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={trophyImg}
              alt="Trophy"
              className="h-11 w-11 object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.45)]"
            />
            <h2 className="text-2xl font-bold text-white">Certifications & Achievements</h2>
          </div>
          <img
            src={certificateImg}
            alt="Certificate Badge"
            className="hidden h-14 w-14 object-contain drop-shadow-[0_0_14px_rgba(56,189,248,0.4)] sm:block"
          />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {achievementsData.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-sky-400/15 bg-[#050d1e]/80 p-4 text-sm text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="glow-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          >
            View My Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/certificates"
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#081529] px-6 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400"
          >
            View Certificates
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#081529] px-6 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  )
}

export default About
