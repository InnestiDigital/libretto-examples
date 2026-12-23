// site_context: where you are, what you may do, and which sites the connection reaches.
import { call, withSite } from '../_festival-site/libretto.mjs'

await withSite(async (site, client) => {
  // With a token for several sites the first answer is the list of them. Name the one you want from then on.
  const start = await call(client, 'site_context')
  if (start.sites) console.log('Sites:', start.sites.map(entry => entry.name).join(', '))
  const { pages, locales, user, baseRevisions } = await site.context()
  console.log('Languages:', locales.map(locale => locale.key ?? locale.code ?? locale).join(', '))
  console.log('Pages:', pages.map(page => page.name).join(', '))
  console.log('Role:', user.roleLabel, '· may edit texts:', user.may.content.allowed)
  console.log('Revisions to send with the next change:', Object.keys(baseRevisions).length > 0)
})
