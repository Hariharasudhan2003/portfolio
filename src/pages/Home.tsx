import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  Mail,
  Send,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutLaptopImg from '../assets/about-laptop-3d.png'
import experienceBriefcaseImg from '../assets/experience-briefcase-3d.png'
import trophyImg from '../assets/trophy-3d.png'
import { SkillIcon, SocialIcon } from '../components/BrandIcons'
import { ContactEnvelopeVisual, ProjectThumbnail } from '../components/ProjectThumbnail'
import { ScrollJourneyTimeline } from '../components/ScrollJourneyTimeline'
import { WaveDivider } from '../components/WaveDivider'
import {
  achievementsData,
  experienceData,
  profileInfo,
  projectsData,
  skillsData,
} from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

const featuredProjects = projectsData.filter((p) => p.featured)

function Home() {
  const aboutReveal = useReveal()
  const skillsReveal = useReveal()
  const expReveal = useReveal()
  const projectsReveal = useReveal()
  const bottomReveal = useReveal()

  return (
    <div className="relative overflow-hidden">
      {/* Top-left signature curved glowing wave backdrop */}
      <svg
        viewBox="0 0 600 420"
        className="pointer-events-none absolute -top-20 -left-24 -z-10 h-[340px] w-[420px] opacity-75 sm:h-[420px] sm:w-[560px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="topLeftWave" cx="25%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#0284c7" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0,0 L420,0 C310,95 210,130 145,250 C95,340 45,385 0,420 Z"
          fill="url(#topLeftWave)"
        />
      </svg>

      {/* Ambient radial lighting across page */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(ellipse_at_78%_28%,rgba(14,165,233,0.25),transparent_54%),radial-gradient(ellipse_at_15%_18%,rgba(37,99,235,0.18),transparent_48%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[980px] -z-10 h-[780px] bg-[radial-gradient(ellipse_at_28%_45%,rgba(14,165,233,0.15),transparent_55%),radial-gradient(ellipse_at_82%_40%,rgba(34,211,238,0.12),transparent_50%)]" />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Balanced ambient dot-matrix & radial spotlight backdrop */}
        <div className="dot-matrix-bg pointer-events-none absolute top-4 left-4 -z-10 hidden h-56 w-56 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)] md:block" />
        <div className="dot-matrix-bg pointer-events-none absolute top-4 right-4 -z-10 hidden h-56 w-56 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)] md:block" />
        <div className="animate-pulse-glow pointer-events-none absolute top-6 left-1/2 -z-10 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.22)_0%,rgba(2,132,199,0.08)_50%,transparent_75%)] blur-2xl" />

        {/* Subtle floating tech pills filling outer desktop margins */}
        <div className="animate-float-slow glass-card pointer-events-none absolute top-14 left-8 hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-200 lg:flex">
          <SkillIcon id="react" className="h-4 w-4" />
          React & TypeScript
        </div>
        <div className="animate-float-delayed glass-card pointer-events-none absolute top-16 right-8 hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-200 lg:flex">
          <SkillIcon id="node" className="h-4 w-4" />
          Node.js & Express
        </div>
        <div className="animate-float-reverse glass-card pointer-events-none absolute bottom-36 left-12 hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-200 lg:flex">
          <SkillIcon id="uiux" className="h-4 w-4" />
          UI & UX Design
        </div>
        <div className="animate-float-slow glass-card pointer-events-none absolute right-12 bottom-36 hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-200 lg:flex">
          <SkillIcon id="hubspot" className="h-4 w-4" />
          HubSpot & Workato
        </div>

        {/* Centered Hero Content */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Availability Pill */}
          <div
            className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0b2316]/90 px-3.5 py-1 text-xs font-medium text-emerald-300 shadow-[0_0_20px_rgba(74,222,128,0.15)]"
            style={{ animationDelay: '60ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
            </span>
            {profileInfo.availability}
          </div>

          <h1
            className="animate-fade-up text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.8rem] lg:leading-[1.08]"
            style={{ animationDelay: '140ms' }}
          >
            Hi, I’m
            <br />
            <span className="mt-1 inline-block">
              {profileInfo.firstName}{' '}
              <span className="text-sky-400 drop-shadow-[0_0_18px_rgba(56,189,248,0.45)]">
                {profileInfo.lastName}
              </span>
            </span>
          </h1>

          <p
            className="animate-fade-up mt-3 text-xl font-bold text-slate-100 sm:text-2xl"
            style={{ animationDelay: '220ms' }}
          >
            {profileInfo.role}
          </p>

          <p
            className="animate-fade-up mt-4 text-base text-slate-300 sm:text-lg"
            style={{ animationDelay: '300ms' }}
          >
            Turning <span className="font-semibold text-sky-400">Ideas</span> into Scalable Web{' '}
            <span className="relative inline-block font-semibold text-sky-400">
              Solutions
              <svg
                viewBox="0 0 130 14"
                className="absolute -bottom-2.5 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M2 9 Q 65 1 128 8"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="animate-draw-underline"
                />
              </svg>
            </span>
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: '380ms' }}
          >
            <Link
              to="/projects"
              className="glow-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#071529]/85 px-6 py-3 text-sm font-semibold text-slate-100 shadow-[0_0_20px_rgba(14,165,233,0.12)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-sky-500/15 hover:shadow-[0_0_25px_rgba(34,211,238,0.28)]"
            >
              <Mail className="h-4 w-4 text-sky-400" />
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div
            className="animate-fade-up mt-8 flex items-center justify-center gap-3"
            style={{ animationDelay: '460ms' }}
          >
            {profileInfo.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/20 bg-[#071529]/90 text-slate-300 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_18px_rgba(34,211,238,0.38)]"
              >
                <SocialIcon name={social.key} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Centered Highlight Strip filling hero width */}
        <div
          className="animate-fade-up mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
          style={{ animationDelay: '520ms' }}
        >
          <div className="glass-card glass-card-hover flex items-center gap-3.5 rounded-2xl px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Full Stack Web</p>
              <p className="text-xs text-slate-400">React, TypeScript & Node.js</p>
            </div>
          </div>

          <div className="glass-card glass-card-hover flex items-center gap-3.5 rounded-2xl px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">CRM & Automation</p>
              <p className="text-xs text-slate-400">HubSpot, Workato & REST APIs</p>
            </div>
          </div>

          <div className="glass-card glass-card-hover flex items-center gap-3.5 rounded-2xl px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">UI & UX Focused</p>
              <p className="text-xs text-slate-400">Tailwind CSS & Clean Design</p>
            </div>
          </div>
        </div>
      </section>

      {/* WAVE DIVIDER */}
      <WaveDivider />

      {/* ABOUT ME SECTION */}
      <section
        ref={aboutReveal.ref}
        className={`mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 transition-all duration-700 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20 ${
          aboutReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        {/* Left 3D Transparent Laptop Illustration */}
        <div className="relative mx-auto flex max-w-md items-center justify-center lg:col-span-5">
          <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-sky-500/25 blur-3xl" />
          <img
            src={aboutLaptopImg}
            alt="3D Developer Laptop Setup"
            className="animate-float-slow relative w-full max-w-[420px] drop-shadow-[0_18px_36px_rgba(14,165,233,0.35)]"
          />
        </div>

        {/* Right About Content */}
        <div className="lg:col-span-7">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <span className="h-0.5 w-5 rounded-full bg-sky-400" />
            About Me
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Passionate Full Stack Developer
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {profileInfo.aboutBio}
          </p>

          {/* 3 Feature Pills */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="glass-card glass-card-hover flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-slate-100">
              <Code2 className="h-4 w-4 text-sky-400" />
              Clean Code
            </div>
            <div className="glass-card glass-card-hover flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-slate-100">
              <Lightbulb className="h-4 w-4 text-amber-400" />
              Problem Solver
            </div>
            <div className="glass-card glass-card-hover flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-slate-100">
              <Zap className="h-4 w-4 text-cyan-400" />
              Quick Learner
            </div>
          </div>

          <div className="mt-7">
            <Link
              to="/about"
              className="glow-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
            >
              Know More About Me
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <WaveDivider flip />

      {/* MY SKILLS SECTION (Exact Ordered List of 12 Technologies) */}
      <section
        ref={skillsReveal.ref}
        className={`mx-auto max-w-7xl px-4 py-14 transition-all duration-700 sm:px-6 lg:px-8 lg:py-20 ${
          skillsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <span className="h-0.5 w-5 rounded-full bg-sky-400" />
              My Skills
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white">
              Technologies I Work With
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              A versatile developer with strong skills in modern frontend, backend, UI/UX, and
              automation technologies.
            </p>

            <div className="mt-6">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#081529]/85 px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-sky-500/15"
              >
                Explore All Skills
                <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
              </Link>
            </div>
          </div>

          {/* 4x3 Ordered Skills Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
            {skillsData.map((skill, index) => (
              <div
                key={skill.id}
                style={{ transitionDelay: `${index * 45}ms` }}
                className={`glass-card glass-card-hover group flex flex-col items-center justify-center gap-3 rounded-2xl px-3 py-5 text-center transition-all duration-500 ${
                  skillsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
              >
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <SkillIcon id={skill.id} className="h-9 w-9" />
                </div>
                <span className="text-xs font-semibold text-slate-100 sm:text-sm">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* EXPERIENCE SECTION */}
      <section
        ref={expReveal.ref}
        className={`mx-auto max-w-7xl px-4 py-14 transition-all duration-700 sm:px-6 lg:px-8 lg:py-20 ${
          expReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left 3D Transparent Briefcase */}
          <div className="relative mx-auto flex max-w-xs items-center justify-center lg:col-span-5">
            <div className="animate-pulse-glow pointer-events-none absolute inset-2 rounded-full bg-cyan-500/20 blur-3xl" />
            <img
              src={experienceBriefcaseImg}
              alt="3D Experience Briefcase"
              className="animate-float-slow relative w-full max-w-[260px] drop-shadow-[0_18px_32px_rgba(14,165,233,0.38)]"
            />
          </div>

          {/* Right Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <span className="h-0.5 w-5 rounded-full bg-sky-400" />
              My Experience
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white">
              Professional Journey
            </h2>

            <div className="mt-7">
              <ScrollJourneyTimeline items={experienceData} compact />
            </div>

            <div className="mt-5 pl-13">
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:translate-x-1 hover:text-cyan-200"
              >
                View Full Experience
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider flip />

      {/* FEATURED PROJECTS SECTION */}
      <section
        ref={projectsReveal.ref}
        className={`mx-auto max-w-7xl px-4 py-14 transition-all duration-700 sm:px-6 lg:px-8 lg:py-20 ${
          projectsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <span className="h-0.5 w-5 rounded-full bg-sky-400" />
              My Projects
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white">Featured Projects</h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Here are some of the projects I’ve built with passion and dedication.
            </p>

            <div className="mt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#081529]/85 px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-sky-500/15"
              >
                View All Projects
                <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {featuredProjects.map((project, index) => {
              const targetUrl = project.liveUrl?.trim() || project.githubUrl?.trim()
              const cardClasses = `glass-card glass-card-hover group flex flex-col rounded-2xl p-3 transition-all duration-500 ${
                projectsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`
              const cardContent = (
                <>
                  <div className="overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.02]">
                    <ProjectThumbnail project={project} />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2 px-1">
                    <div>
                      <h3 className="text-sm font-bold text-white transition group-hover:text-sky-300">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">{project.category}</p>
                    </div>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400/80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                  </div>
                </>
              )

              return targetUrl ? (
                <a
                  key={project.id}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className={cardClasses}
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  key={project.id}
                  to="/projects"
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className={cardClasses}
                >
                  {cardContent}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS + GET IN TOUCH SPLIT SECTION */}
      <section
        ref={bottomReveal.ref}
        className={`mx-auto max-w-7xl px-4 pt-6 pb-20 transition-all duration-700 sm:px-6 lg:px-8 ${
          bottomReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="glass-card grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Achievements Column */}
          <div className="lg:col-span-5 lg:border-r lg:border-sky-400/15 lg:pr-8">
            <div className="flex items-center gap-3">
              <img
                src={trophyImg}
                alt="3D Trophy"
                className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.45)]"
              />
              <h2 className="text-2xl font-bold text-white">Achievements</h2>
            </div>

            <ul className="mt-5 space-y-3.5">
              {achievementsData.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/certificates"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:translate-x-1 hover:text-cyan-200"
            >
              View Certificates
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Get In Touch Column */}
          <div className="lg:col-span-4 lg:pl-2">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <Send className="h-3.5 w-3.5" />
              Get In Touch
            </div>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">Let’s Work Together!</h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Have a project in mind or want to discuss opportunities? Feel free to reach out.
            </p>

            <div className="mt-6">
              <Link
                to="/contact"
                className="glow-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* 3D Glowing Envelope Visual */}
          <div className="lg:col-span-3">
            <ContactEnvelopeVisual />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
