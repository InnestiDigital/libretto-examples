// Asks the site as a visitor's agent would, with no account and no token: when is the box office open?
import { Client, StreamableHTTPClientTransport } from '../_festival-site/libretto.mjs'

const { LIBRETTO_URL, LIBRETTO_SITE_SLUG, LIBRETTO_SITE_URL } = process.env
const client = new Client({ name: 'visitor', version: '1.0.0' })
await client.connect(new StreamableHTTPClientTransport(new URL('/api/site-mcp/' + LIBRETTO_SITE_SLUG, LIBRETTO_URL)))
const { tools } = await client.listTools()
console.log('Tools:', tools.map(tool => tool.name).join(', '))
const read = async args => {
  const { content: [{ text }] } = await client.callTool({ name: 'read_public_pages', arguments: { locale: 'en', ...args } })
  return JSON.parse(text)
}

const found = await read({ query: 'box office' })
const page = await read({ path: found.results[0].path })
console.log('Answer:', JSON.stringify(page).match(/The box office[^"\\]+?pm\./)[0])
console.log('Source:', LIBRETTO_SITE_URL + found.results[0].path)
for (const [what, query] of [['draft page', 'dress rehearsal'], ['members’ page', 'private scores'], ['draft event', 'secret guest']]) {
  console.log('Finds the ' + what + ':', (await read({ query })).results.length > 0)
}
await client.close()
