import nodemailer from 'nodemailer'

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function getEnabledChannels() {
  const email = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim())
  const sms = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_FROM_NUMBER?.trim(),
  )
  return { email, sms }
}

export async function sendContactEmail(data: ContactPayload): Promise<void> {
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
      'New message from your portfolio contact form:',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      '',
      'Message:',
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

export async function sendContactSms(data: ContactPayload): Promise<void> {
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
