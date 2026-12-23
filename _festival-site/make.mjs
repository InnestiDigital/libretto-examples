// Makes a new test site in your workspace and publishes it: Canto, an invented festival, in Italian and English.
//   LIBRETTO_MCP_TOKEN=<a token for the whole workspace> node make.mjs <address of the new site, such as canto-prova>
// Prints the settings the other examples read. To remove the site, delete it in the admin.
import { call, connect, siteClient } from './libretto.mjs'
import { brief, collection, form, home, languages, pages, poster } from './festival.mjs'

const slug = process.argv[2]
if (!slug) throw new Error('Say which address the new site takes, such as canto-prova')

const client = await connect()
const { sites } = await call(client, 'site_context')
if (!sites) throw new Error('Use a token that reaches the whole workspace: this one reaches one site')
// create_site is there only for a connection that reaches a whole workspace.
const made = await call(client, 'create_site', { name: 'Canto', slug, blueprintId: 'blank', defaultLocale: 'it' })
const site = siteClient(client, made.id)
await site.apply(brief, 'Risposte del brief')
await site.apply(languages, 'Italiano e inglese')
const { pages: starter } = await site.context()
await site.apply(home(starter.find(page => page.slug === 'home').id), 'Home del festival')
await site.apply(collection, 'Programma del festival')
await site.apply(pages, 'Pagine del festival')
await site.apply(form, 'Modulo per le domande')
await site.apply(poster, 'Manifesto A3')
await site.apply([{ name: 'publication.publish', input: { note: 'Prima versione' } }], 'Prima versione', { confirmed: ['publish'] })
const { urls } = await site.context()
await client.close()
console.log('export LIBRETTO_SITE_ID=' + site.siteId)
console.log('export LIBRETTO_SITE_SLUG=' + slug)
console.log('export LIBRETTO_SITE_URL=' + urls.live.replace(/\/$/, ''))
