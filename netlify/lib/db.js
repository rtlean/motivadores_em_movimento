import { neon } from '@neondatabase/serverless'

export const sql = neon(process.env.DATABASE_URL)
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const json = (statusCode, data) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})

// Netlify entrega o body como string; JSON inválido vira null, respondido como 400.
export const readBody = event => {
  try { return JSON.parse(event.body || '{}') } catch { return null }
}
