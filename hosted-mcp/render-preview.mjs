// render_preview: the draft home page on a phone and on a desktop, saved as pictures, then the accessibility audit.
import { writeFileSync } from 'node:fs'
import { pageAt, withSite } from '../_festival-site/libretto.mjs'

await withSite(async site => {
  const pageId = await pageAt(site, 'home')
  for (const device of ['mobile', 'desktop']) {
    const shot = await site.call('render_preview', { pageId, device, locale: 'en' })
    const picture = Buffer.from(shot.images[0].data, 'base64')
    writeFileSync('home-' + device + '.jpg', picture)
    console.log(device + ':', shot.width + ' × ' + shot.height, shot.images[0].mimeType, picture.length > 5000 ? 'saved' : 'too small')
  }
  const audit = await site.call('render_preview', { pageId, mode: 'audit', device: 'mobile' })
  console.log('Audit ran:', audit.ran, '· problems:', audit.findings.length)
})
