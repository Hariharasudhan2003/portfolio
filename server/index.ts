import fs from 'node:fs'
import path from 'node:path'
import cors from 'cors'
import dotenv from 'dotenv'
import express, { type Request, type Response } from 'express'
import nodemailer from 'nodemailer'

const localEnvPath = path.resolve(import.meta.dirname, '.env')
const envPath = fs.existsSync(localEnvPath)
  ? localEnvPath
  : path.resolve(import.meta.dirname, '../.env')

dotenv.config({ path: envPath })

interface ContactPayload {
  name?: string
  email?: string
  subject?: string
  message?: string
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

async function sendContactEmail(data: Required<ContactPayload>): Promise<void> {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com'
  const port = Number(process.env.SMTP_PORT) || 587
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  const to = process.env.RECEIVER_EMAIL?.trim() || 'hariharasudhanr735@gmail.com'

  if (!user || !pass) {
    throw new Error('SMTP_NOT_CONFIGURED')
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to,
    replyTo: data.email,
    subject: `[Portfolio] ${data.subject} — from ${data.name}`,
    text: [
      `New message from your portfolio contact form:`,
      ``,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      ``,
      `Message:`,
      data.message,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2 style="color: #0284c7;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <hr style="border: none; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `,
  })
}

async function sendContactSms(data: Required<ContactPayload>): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim()
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim()
  const fromNumber = process.env.TWILIO_FROM_NUMBER?.trim()
  const toNumber = process.env.RECEIVER_PHONE?.trim() || '+919360610120'

  if (!accountSid || !authToken || !fromNumber) {
    throw new Error('SMS_NOT_CONFIGURED')
  }

  const body = `Portfolio Msg from ${data.name} (${data.email}) - ${data.subject}: ${data.message}`.slice(
    0,
    1500,
  )

  const formBody = new URLSearchParams({
    To: toNumber,
    From: fromNumber,
    Body: body,
  })

  const credentials = Buffer.from(`${accountSid}:${authToken}`).toString('base64')
  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody,
    },
  )

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Twilio error (${response.status}): ${errText}`)
  }
}

const app = express()
const port = Number(process.env.PORT) || 5000
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({ origin: clientUrl }))
app.use(express.json())

app.get('/api/health', (_req: Request, res: Response) => {
  const emailConfigured = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim())
  const smsConfigured = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_FROM_NUMBER?.trim(),
  )
  res.json({
    status: 'ok',
    env: process.env.NODE_ENV ?? 'development',
    channels: { email: emailConfigured, sms: smsConfigured },
  })
})

app.post('/api/contact', async (req: Request<unknown, unknown, ContactPayload>, res: Response) => {
  const name = req.body?.name?.trim() ?? ''
  const email = req.body?.email?.trim() ?? ''
  const subject = req.body?.subject?.trim() ?? ''
  const message = req.body?.message?.trim() ?? ''

  if (!name || !email || !subject || !message) {
    res.status(400).json({ message: 'All fields (name, email, subject, message) are required.' })
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Please enter a valid email address.' })
    return
  }

  const payload: Required<ContactPayload> = { name, email, subject, message }
  const emailEnabled = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim())
  const smsEnabled = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_FROM_NUMBER?.trim(),
  )

  if (!emailEnabled && !smsEnabled) {
    console.warn('Contact form received, but SMTP_PASS and Twilio credentials are empty in server/.env:', {
      name,
      email,
      subject,
      receivedAt: new Date().toISOString(),
    })
    res.status(503).json({
      needsSetup: true,
      message:
        'Email/SMS delivery credentials are not configured in server/.env yet. Add your Gmail App Password (SMTP_PASS) or Twilio keys, or send directly via Email/WhatsApp below.',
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
    console.error('Contact delivery failed:', errors)
    res.status(502).json({
      message: `Delivery failed: ${errors.join(' | ')}`,
    })
    return
  }

  res.status(201).json({
    channels: deliveredChannels,
    message: `Thanks ${name}! Your message has been sent via ${deliveredChannels.join(' & ')}.`,
  })
})

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
