// What a person does in Settings › Search and sharing: let agents read the published pages, or stop it, then publish.
import { pageAt, withSite } from '../_festival-site/libretto.mjs'

const on = process.argv[2] === 'on'
await withSite(async site => {
  // site.setSeo replaces these settings whole, so send back the ones that stay.
  const { site: seo } = await site.read('seo/' + await pageAt(site, 'home'))
  const { publicMcpSiteId: _before, ...rest } = seo
  await site.apply([{ name: 'site.setSeo', input: { seo: { ...rest, ...(on ? { publicMcpSiteId: site.siteId } : {}) } } }], on ? 'Lettura pubblica per gli agenti' : 'Lettura pubblica tolta')
  await site.apply([{ name: 'publication.publish', input: { note: on ? 'Lettura pubblica per gli agenti' : 'Lettura pubblica tolta' } }], 'Pubblicazione', { confirmed: ['publish'] })
})
console.log('Public reading is', on ? 'on' : 'off')
