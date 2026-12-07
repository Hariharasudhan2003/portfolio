import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getEnabledChannels } from './_lib/contactDelivery.js'

export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: 'ok',
    platform: 'vercel',
    channels: getEnabledChannels(),
  })
}
