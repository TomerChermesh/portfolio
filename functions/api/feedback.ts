// Feedback for the apps without a server of their own: the portfolio and Balloan.
// A note is stored in Cloudflare KV (binding FEEDBACK) and shown on admin.tomerchermesh.com.
// No name, email or IP is kept: a salted hash of the IP and the day only limits each device to a few notes a day.

interface KV {
  get(key: string): Promise<string | null>
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
}
interface Env {
  FEEDBACK?: KV
  FEEDBACK_SALT?: string
}
type Handler = (ctx: { request: Request; env: Env }) => Promise<Response> | Response

const APPS = ['portfolio', 'balloan']
const MAX_MESSAGE = 1000
const PER_DAY = 10
// Sites allowed to send feedback here from the browser
const ORIGINS = [/^https:\/\/(www\.)?tomerchermesh\.com$/, /^https:\/\/balloan\.tomerchermesh\.com$/, /^https:\/\/[a-z0-9-]+\.portfolio-1p5\.pages\.dev$/, /^https:\/\/balloan[a-z0-9-]*\.vercel\.app$/, /^http:\/\/localhost:\d+$/]

const allowed = (origin: string | null): origin is string => Boolean(origin && ORIGINS.some((re) => re.test(origin)))

const cors = (origin: string | null): Record<string, string> =>
  allowed(origin) ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } : {}

const json = (body: unknown, status: number, origin: string | null): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors(origin) } })

const sha256 = async (text: string): Promise<string> => {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const onRequestOptions: Handler = ({ request }) => new Response(null, { status: 204, headers: cors(request.headers.get('Origin')) })

export const onRequestPost: Handler = async ({ request, env }) => {
  const origin = request.headers.get('Origin')
  if (!allowed(origin)) return json({ error: 'forbidden' }, 403, origin)
  const b = ((await request.json().catch(() => null)) ?? {}) as { app?: unknown; message?: unknown; page?: unknown; website?: unknown }

  // Bots fill the hidden "website" field; pretend it worked
  if (typeof b.website === 'string' && b.website.trim()) return json({ ok: true }, 200, origin)
  const app = typeof b.app === 'string' && APPS.includes(b.app) ? b.app : null
  const message = typeof b.message === 'string' ? b.message.trim().slice(0, MAX_MESSAGE) : ''
  if (!app || !message) return json({ error: 'empty' }, 400, origin)
  if (!env.FEEDBACK) return json({ error: 'unavailable' }, 503, origin)
  const page = typeof b.page === 'string' ? b.page.slice(0, 200) : ''

  const day = new Date().toISOString().slice(0, 10)
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
  const sender = (await sha256(`${ip}|${day}|${env.FEEDBACK_SALT ?? 'tomerchermesh'}`)).slice(0, 24)
  const limitKey = `rl:${sender}`
  const sent = Number((await env.FEEDBACK.get(limitKey)) ?? 0)
  if (sent >= PER_DAY) return json({ error: 'too_many' }, 429, origin)
  await env.FEEDBACK.put(limitKey, String(sent + 1), { expirationTtl: 86400 })

  const at = new Date().toISOString()
  // Newest first when listed: the key starts with the time counted down from the year 3000
  const order = String(32503680000000 - Date.now()).padStart(14, '0')
  await env.FEEDBACK.put(`fb:${order}:${app}:${crypto.randomUUID().slice(0, 8)}`, JSON.stringify({ app, message, page, at }))
  return json({ ok: true }, 200, origin)
}
