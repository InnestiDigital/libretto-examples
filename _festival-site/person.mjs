// What a signed-in person does in the admin, for the disposable site only: make a token, approve public delivery, add a
// webhook. An agent may not do these. On your own site, use the screens named in each example.
import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { setting } from './libretto.mjs'

const file = process.env.EXAMPLE_SESSION ?? 'session.json'

/** Signs in once and keeps the session for the next example of the same run. */
async function session() {
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'))
  const url = setting('LIBRETTO_URL')
  const answer = await fetch(url + '/api/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: setting('EXAMPLE_ADMIN_EMAIL'), password: setting('EXAMPLE_ADMIN_PASSWORD') }),
  })
  if (!answer.ok) throw new Error('Sign-in answered ' + answer.status)
  const cookies = answer.headers.getSetCookie().map(cookie => cookie.split(';')[0])
  const csrf = cookies.find(cookie => cookie.startsWith('csrf-token='))?.slice('csrf-token='.length)
  if (!csrf) throw new Error('Sign-in gave no csrf-token cookie')
  const made = { url, cookie: cookies.join('; '), csrf }
  writeFileSync(file, JSON.stringify(made), { mode: 0o600 })
  return made
}

export async function request(path, body, method = body === undefined ? 'GET' : 'POST') {
  const { url, cookie, csrf } = await session()
  const answer = await fetch(url + path, {
    method, headers: { cookie, 'x-csrf-token': csrf, 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
  const text = await answer.text()
  if (!answer.ok) throw new Error(method + ' ' + path + ' answered ' + answer.status + ': ' + text.slice(0, 1000))
  return JSON.parse(text)
}

/** One action of Settings, as the admin sends it. */
export async function act(siteId, name, input, more = {}) {
  const answer = await request('/api/admin/s/' + siteId + '/core/act', { requestId: randomUUID(), name, input, ...more })
  return answer.output ?? answer
}

/** A token, as Account › Agents makes it. */
export const makeToken = (name, scope, more = {}) => request('/api/admin/me/agent-tokens', { name, scope, lifetimeDays: 7, ...more })
