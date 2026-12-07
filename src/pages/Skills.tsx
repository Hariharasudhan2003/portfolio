import { useState } from 'react'
import skillsInnovationImg from '../assets/skills-innovation-3d.png'
import { SkillIcon } from '../components/BrandIcons'
import { skillsData, type SkillItem } from '../data/portfolioData'

const categories: Array<'All' | SkillItem['category']> = [
  'All',
  'Frontend',
  'Backend',
  'Design & Integration',
]

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillItem['category']>('All')

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory)

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <span className="h-0.5 w-5 rounded-full bg-sky-400" />
            My Skills
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Technologies I <span className="text-sky-400">Work With</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Full-stack engineering toolkit ordered by core expertise — React, TypeScript,
            JavaScript, Tailwind CSS, Node.js & Express, UI & UX Design, HubSpot, Workato, Git &
            GitHub, SQL, REST API, and Java.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? 'glow-pill-btn text-white'
                    : 'border border-sky-400/25 bg-[#081529]/80 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:col-span-4">
          <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-sky-500/20 blur-3xl" />
          <img
            src={skillsInnovationImg}
            alt="3D Tech Stack Illustration"
            className="animate-float-slow relative w-full max-w-[260px] drop-shadow-[0_16px_32px_rgba(14,165,233,0.35)]"
          />
        </div>
      </div>

      {/* Ordered Skills Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((skill) => (
          <div key={skill.id} className="glass-card glass-card-hover rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <SkillIcon id={skill.id} className="h-10 w-10" />
                <div>
                  <h2 className="text-base font-bold text-white">{skill.name}</h2>
                  <p className="text-xs text-sky-400">{skill.category}</p>
                </div>
              </div>
              <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
                {skill.level}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{skill.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
