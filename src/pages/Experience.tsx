import certificateImg from '../assets/certificate-3d.png'
import experienceBriefcaseImg from '../assets/experience-briefcase-3d.png'
import { ScrollJourneyTimeline } from '../components/ScrollJourneyTimeline'
import { experienceData } from '../data/portfolioData'

function Experience() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
                <span className="h-0.5 w-5 rounded-full bg-sky-400" />
                My Experience
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Professional <span className="text-sky-400">Journey</span>
              </h1>
            </div>

            {/* Mobile top-right briefcase & certificate placed right next to heading */}
            <div className="relative flex shrink-0 items-center gap-1.5 lg:hidden">
              <div className="animate-pulse-glow pointer-events-none absolute -inset-2 rounded-full bg-cyan-500/20 blur-xl" />
              <img
                src={experienceBriefcaseImg}
                alt="Experience Briefcase"
                className="animate-float-slow relative w-20 drop-shadow-[0_12px_22px_rgba(14,165,233,0.4)] sm:w-24"
              />
              <img
                src={certificateImg}
                alt="Training Certificate"
                className="animate-float-delayed relative w-12 drop-shadow-[0_10px_18px_rgba(56,189,248,0.35)] sm:w-14"
              />
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Hands-on software engineering experience delivering web apps, automation pipelines, and
            CRM integrations.
          </p>

          {/* Desktop sticky briefcase & certificate */}
          <div className="relative mt-8 hidden items-center justify-center gap-6 lg:flex">
            <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-cyan-500/20 blur-3xl" />
            <img
              src={experienceBriefcaseImg}
              alt="Experience Briefcase"
              className="animate-float-slow relative w-52 drop-shadow-[0_18px_32px_rgba(14,165,233,0.38)]"
            />
            <img
              src={certificateImg}
              alt="Training Certificate"
              className="animate-float-delayed relative w-28 drop-shadow-[0_14px_24px_rgba(56,189,248,0.35)]"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ScrollJourneyTimeline items={experienceData} />
        </div>
      </div>
    </div>
  )
}

export default Experience
