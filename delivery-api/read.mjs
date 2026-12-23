// The same programme over plain HTTP, with no package: specification, list in parts, one event, what stays out, a
// conditional read. Give it the installation ID that Settings › Public delivery shows.
const [installationId] = process.argv.slice(2)
const api = process.env.LIBRETTO_URL + '/api/v1'
const get = async (path, headers = {}) => {
  const answer = await fetch(path.startsWith('http') ? path : api + '/installations/' + path, { headers, redirect: 'error' })
  const text = await answer.text()
  return { status: answer.status, etag: answer.headers.get('etag'), body: text ? JSON.parse(text) : null }
}

const { body: specification } = await get(api + '/openapi.json')
console.log('OpenAPI', specification.openapi + ',', Object.keys(specification.paths).length, 'addresses')

const list = installationId + '/collections/programme/items?locale=en&limit=2'
let events = []
let cursor
do {
  const { status, body } = await get(list + (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''))
  console.log('List', status + ':', body.data.map(event => event.title).join(', '), body.nextCursor ? '· more to read' : '· the end')
  events = events.concat(body.data)
  cursor = body.nextCursor
} while (cursor)

const detail = installationId + '/collections/programme/items/by-path?locale=en&path=' + encodeURIComponent(events[0].path)
const first = await get(detail)
console.log('Event', first.status + ':', first.body.data.title, '·', first.body.data.path)
console.log('Asked again with its ETag:', (await get(detail, { 'If-None-Match': first.etag })).status)

console.log('The draft event:', (await get(installationId + '/collections/programme/items/by-path?locale=en&path=' + encodeURIComponent('/en/programme/secret-guest'))).status)
console.log('A page that was not approved:', (await get(installationId + '/pages/by-path?locale=en&path=' + encodeURIComponent('/en/voices-in-the-air'))).status)
console.log('The site’s address instead of the installation ID:', (await get(process.env.LIBRETTO_SITE_SLUG + '/pages?locale=en')).status)
