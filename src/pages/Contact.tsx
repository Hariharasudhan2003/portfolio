import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { SocialIcon } from '../components/BrandIcons'
import { ContactEnvelopeVisual } from '../components/ProjectThumbnail'
import { profileInfo } from '../data/portfolioData'

interface ContactFormState {
  name: string
  email: string
  subject: string
  message: string
}

const initialForm: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function Contact() {
  const [form, setForm] = useState<ContactFormState>(initialForm)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [showDirectFallback, setShowDirectFallback] = useState(false)

  const apiBaseUrl = import.meta.env.VITE_API_URL?.trim() || ''

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    return `mailto:${profileInfo.email}?subject=${subject}&body=${body}`
  }

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hi Hariharasudhan,\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\nMessage: ${form.message}`,
    )
    return `https://wa.me/91${profileInfo.phoneRaw}?text=${text}`
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    setFeedback('')
    setShowDirectFallback(false)

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = (await response.json()) as { message?: string; needsSetup?: boolean }
      if (!response.ok) {
        if (data.needsSetup) {
          setShowDirectFallback(true)
        }
        throw new Error(data.message || 'Unable to send message right now.')
      }

      setStatus('success')
      setFeedback(data.message || 'Thank you! Your message has been sent.')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setShowDirectFallback(true)
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Could not reach the backend server. You can send directly via Email or WhatsApp below.',
      )
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          {/* Header with 3D SMS/Envelope Visual behind/beside text at the top */}
          <div className="relative overflow-visible">
            <div className="pointer-events-none absolute -top-6 -right-4 opacity-55 sm:-top-4 sm:right-0 sm:opacity-75">
              <div className="scale-75 sm:scale-90">
                <ContactEnvelopeVisual />
              </div>
            </div>

            <div className="relative z-10 pr-24 sm:pr-32">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">
                <Send className="h-3.5 w-3.5" />
                Get In Touch
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let’s Work <span className="text-sky-400">Together!</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Have a project in mind, full-stack role, or HubSpot/Workato automation requirement?
                Send a message and I’ll get back to you promptly.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${profileInfo.email}`}
              className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4 text-sm text-slate-200"
            >
              <Mail className="h-5 w-5 shrink-0 text-sky-400" />
              <span className="break-all">{profileInfo.email}</span>
            </a>

            <a
              href={`tel:+91${profileInfo.phoneRaw}`}
              className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4 text-sm text-slate-200"
            >
              <Phone className="h-5 w-5 shrink-0 text-emerald-400" />
              <span>{profileInfo.phone}</span>
            </a>

            <div className="glass-card flex items-center gap-3 rounded-2xl p-4 text-sm text-slate-200">
              <MapPin className="h-5 w-5 shrink-0 text-cyan-400" />
              <span>{profileInfo.location}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {profileInfo.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/20 bg-[#081529] text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
              >
                <SocialIcon name={social.key} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#050d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#050d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project discussion or job opportunity"
                className="w-full rounded-xl border border-sky-400/20 bg-[#050d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-sky-400/20 bg-[#050d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            {feedback && (
              <div
                className={`rounded-xl px-4 py-3 text-sm ${
                  status === 'success'
                    ? 'border border-emerald-400/30 bg-emerald-950/50 text-emerald-300'
                    : 'border border-rose-400/30 bg-rose-950/50 text-rose-300'
                }`}
              >
                <p>{feedback}</p>
                {showDirectFallback && (
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#081529] px-4 py-1.5 text-xs font-semibold text-sky-300 transition hover:border-cyan-400"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send via Email App
                    </a>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/40 px-4 py-1.5 text-xs font-semibold text-emerald-300 transition hover:border-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send via WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="glow-pill-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
