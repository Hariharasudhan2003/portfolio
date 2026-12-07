import { Award, Calendar, Eye, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'
import certificateImg from '../assets/certificate-3d.png'
import trophyImg from '../assets/trophy-3d.png'
import { certificatesData, profileInfo, type CertificateItem } from '../data/portfolioData'

const categories: Array<'All' | CertificateItem['category']> = [
  'All',
  'Development',
  'Cloud & Security',
  'Automation & CRM',
]

function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertificateItem['category']>('All')
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null)

  const filteredCertificates =
    selectedCategory === 'All'
      ? certificatesData
      : certificatesData.filter((cert) => cert.category === selectedCategory)

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
                <span className="h-0.5 w-5 rounded-full bg-sky-400" />
                Credentials & Training
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                My <span className="text-sky-400">Certificates</span>
              </h1>
            </div>

            {/* Mobile top-right visual placed right beside heading */}
            <div className="relative flex shrink-0 items-center gap-1.5 lg:hidden">
              <div className="animate-pulse-glow pointer-events-none absolute -inset-2 rounded-full bg-sky-500/20 blur-xl" />
              <img
                src={certificateImg}
                alt="3D Certificate"
                className="animate-float-slow relative w-20 drop-shadow-[0_10px_20px_rgba(14,165,233,0.45)] sm:w-24"
              />
              <img
                src={trophyImg}
                alt="3D Trophy"
                className="animate-float-delayed relative w-12 drop-shadow-[0_8px_16px_rgba(251,191,36,0.35)] sm:w-14"
              />
            </div>
          </div>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Verified technical trainings, industry certifications, and credentials across
            full-stack development, cloud & network security, UI/UX design, and automation.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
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

        {/* Desktop right visual */}
        <div className="relative hidden items-center justify-center gap-4 lg:col-span-4 lg:flex">
          <div className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-full bg-sky-500/20 blur-3xl" />
          <img
            src={certificateImg}
            alt="3D Certificate"
            className="animate-float-slow relative w-40 drop-shadow-[0_16px_30px_rgba(14,165,233,0.4)] sm:w-44"
          />
          <img
            src={trophyImg}
            alt="3D Trophy"
            className="animate-float-delayed relative w-24 drop-shadow-[0_14px_24px_rgba(251,191,36,0.35)] sm:w-28"
          />
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredCertificates.map((cert) => (
          <article
            key={cert.id}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15">
                    <Award className="h-6 w-6 text-sky-400" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                      {cert.category}
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-white">{cert.title}</h2>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                  {cert.issuer}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {cert.date}
                </span>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-300">{cert.summary}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sky-400/15 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveCertificate(cert)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#081529] px-4 py-1.5 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-sky-500/15"
              >
                <Eye className="h-3.5 w-3.5" />
                View Credential
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Certificate Modal Preview */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="glass-card relative w-full max-w-xl rounded-3xl border border-cyan-400/35 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCertificate(null)}
              aria-label="Close Certificate Preview"
              className="absolute top-4 right-4 cursor-pointer rounded-full border border-sky-400/25 bg-[#081529] p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#071936] via-[#040d1e] to-[#081d3d] p-5 text-center shadow-[inset_0_0_30px_rgba(14,165,233,0.12)]">
              {activeCertificate.image ? (
                <img
                  src={activeCertificate.image}
                  alt={activeCertificate.title}
                  className="mx-auto max-h-56 w-auto rounded-xl border border-sky-400/30 object-contain shadow-[0_10px_28px_rgba(14,165,233,0.28)] sm:max-h-64"
                />
              ) : (
                <img
                  src={certificateImg}
                  alt="Certificate Seal"
                  className="mx-auto h-20 w-20 object-contain drop-shadow-[0_0_16px_rgba(56,189,248,0.45)]"
                />
              )}
              <p className="mt-4 text-[11px] font-semibold tracking-widest text-sky-400 uppercase">
                Certificate of Achievement
              </p>
              <h3 id="cert-modal-title" className="mt-2 text-xl font-extrabold text-white">
                {activeCertificate.title}
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Awarded to <span className="font-semibold text-cyan-300">{profileInfo.fullName}</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Issued by {activeCertificate.issuer} • {activeCertificate.date}
              </p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {activeCertificate.summary}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Certificates
