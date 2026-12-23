// Answers like a Libretto server, from memory and without the network. Only this example needs it: with a real site,
// leave out the `fetch` option and the client calls your server.
import { createHash } from 'node:crypto'
import { installationId, versions } from './published.mjs'

export function standIn() {
  let live = versions.first
  const refuse = (status, code) => Response.json({ error: { code } }, { status })

  async function fetch(address, init) {
    const url = new URL(address)
    const locale = url.searchParams.get('locale') ?? 'en'
    const events = live?.[locale]
    if (!events) return refuse(404, 'not_found')

    let answer
    const path = url.searchParams.get('path')
    if (path) {
      const event = events.find(candidate => candidate.path === path)
      if (!event) return refuse(404, 'not_found')
      answer = { data: { ...event, headings: [event.title], truncated: false } }
    } else {
      const start = Number(url.searchParams.get('cursor') ?? 0)
      const end = start + Number(url.searchParams.get('limit') ?? 20)
      answer = {
        data: events.slice(start, end).map(({ path, title, excerpt }) => ({ path, title, excerpt })),
        ...(end < events.length ? { nextCursor: String(end) } : {}),
      }
    }
    const body = JSON.stringify({ installationId, locale, ...answer })
    const etag = '"' + createHash('sha256').update(body).digest('hex').slice(0, 16) + '"'
    if (new Headers(init.headers).get('if-none-match') === etag) return new Response(null, { status: 304, headers: { etag } })
    return new Response(body, { headers: { 'content-type': 'application/json', etag } })
  }

  return {
    fetch,
    moveOpeningNight: () => { live = versions.moved },
    withdraw: () => { live = null },
  }
}
