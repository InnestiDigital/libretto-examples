// A tiny app: the festival's published programme at /en and /it. It reads Libretto at each visit and holds no password.
import { createServer } from 'node:http'
import { createClient, DeliveryError, iterate } from '@librettocms/client'

const words = {
  en: { title: 'Canto festival programme', other: 'it', switch: 'Italiano', closed: 'The programme is not available now.' },
  it: { title: 'Programma del festival Canto', other: 'en', switch: 'English', closed: 'Il programma ora non è disponibile.' },
}
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const text = value => value.replace(/[&<>"]/g, character => escapes[character])

export function createApp({ origin, installationId }) {
  const client = createClient({ origin, installationId })
  return createServer(async (request, response) => {
    const locale = request.url === '/it' ? 'it' : 'en'
    const { title, other, switch: label, closed } = words[locale]
    const page = (status, body) => {
      response.writeHead(status, { 'content-type': 'text/html; charset=utf-8' })
      response.end(`<!doctype html><html lang="${locale}"><title>${title}</title><a href="/${other}" lang="${other}">${label}</a><h1>${title}</h1>${body}</html>`)
    }
    try {
      const events = []
      for await (const event of iterate(cursor => client.items({ key: 'programme', locale, limit: 2, cursor }))) events.push(event)
      page(200, '<ul>' + events.map(event => `<li>${text(event.title)}</li>`).join('') + '</ul>')
    } catch (error) {
      if (!(error instanceof DeliveryError)) console.error(error)
      page(503, `<p>${closed}</p>`)
    }
  })
}
