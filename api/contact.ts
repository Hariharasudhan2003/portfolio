import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  getEnabledChannels,
  sendContactEmail,
  sendContactSms,
  type ContactPayload,
} from './_lib/contactDelivery.js'

interface RawContactBody {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    res.status(405).json({ message: 'Method Not Allowed' })
    return
  }

  const body = (req.body ?? {}) as RawContactBody
  const name = body.name?.trim() ?? ''
  const email = body.email?.trim() ?? ''
  const subject = body.subject?.trim() ?? ''
  const message = body.message?.trim() ?? ''

  if (!name || !email || !subject || !message) {
    res.status(400).json({ message: 'All fields (name, email, subject, message) are required.' })
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Please enter a valid email address.' })
    return
  }

  const payload: ContactPayload = { name, email, subject, message }
  const { email: emailEnabled, sms: smsEnabled } = getEnabledChannels()

  if (!emailEnabled && !smsEnabled) {
    res.status(503).json({
      needsSetup: true,
      message:
        'Email/SMS delivery credentials are not configured in Vercel Environment Variables yet. Add SMTP_USER and SMTP_PASS (or Twilio keys) in Vercel Project Settings.',
    })
    return
  }

  const deliveredChannels: string[] = []
  const errors: string[] = []
  const tasks: Array<Promise<void>> = []

  if (emailEnabled) {
    tasks.push(
      sendContactEmail(payload)
        .then(() => {
          deliveredChannels.push('Email')
        })
        .catch((err: unknown) => {
          errors.push(err instanceof Error ? err.message : 'Email delivery failed')
        }),
    )
  }

  if (smsEnabled) {
    tasks.push(
      sendContactSms(payload)
        .then(() => {
          deliveredChannels.push('SMS')
        })
        .catch((err: unknown) => {
          errors.push(err instanceof Error ? err.message : 'SMS delivery failed')
        }),
    )
  }

  await Promise.all(tasks)

  if (deliveredChannels.length === 0) {
    console.error('Vercel contact delivery failed:', errors)
    res.status(502).json({
      message: `Delivery failed: ${errors.join(' | ')}`,
    })
    return
  }

  res.status(201).json({
    channels: deliveredChannels,
    message: `Thanks ${name}! Your message has been sent via ${deliveredChannels.join(' & ')}.`,
  })
}
