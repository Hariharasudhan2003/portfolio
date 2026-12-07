import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import projectsDashboardImg from '../assets/projects-dashboard-3d.png'
import rocketImg from '../assets/rocket-3d.png'
import { SocialIcon } from '../components/BrandIcons'
import { ProjectThumbnail } from '../components/ProjectThumbnail'
import { projectsData } from '../data/portfolioData'

function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <span className="h-0.5 w-5 rounded-full bg-sky-400" />
            My Projects
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Featured <span className="text-sky-400">Projects</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Real-world web applications, e-commerce platforms, document management systems, and AI
            security solutions built with modern full-stack technologies.
          </p>

          <div className="mt-6">
            <Link
              to="/contact"
              className="glow-pill-btn inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
            >
              Discuss a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative flex items-center justify-center gap-4 lg:col-span-4">
          <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-sky-500/20 blur-3xl" />
          <img
            src={projectsDashboardImg}
            alt="3D Projects Dashboard"
            className="animate-float-slow relative w-44 drop-shadow-[0_14px_28px_rgba(14,165,233,0.38)] sm:w-52"
          />
          <img
            src={rocketImg}
            alt="3D Launch Rocket"
            className="animate-float-delayed relative w-24 drop-shadow-[0_14px_24px_rgba(56,189,248,0.4)] sm:w-28"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => {
          const liveUrl = project.liveUrl?.trim()
          const githubUrl = project.githubUrl?.trim()

          return (
            <article
              key={project.id}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <ProjectThumbnail project={project} />
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-white">{project.title}</h2>
                    <p className="text-xs font-medium text-sky-400">{project.category}</p>
                  </div>
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="mt-1 shrink-0 text-sky-400 transition hover:text-cyan-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-sky-400/50" />
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(liveUrl || githubUrl) && (
                  <div className="flex flex-wrap gap-2.5 border-t border-sky-400/15 pt-3">
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glow-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#081529] px-4 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                      >
                        <SocialIcon name="github" className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Projects
