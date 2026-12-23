// read_resources: the programme's items and the home page's texts, as the draft holds them.
import { pageAt, withSite } from '../_festival-site/libretto.mjs'

await withSite(async site => {
  const { collections } = await site.read('data')
  for (const { key, items } of collections) {
    console.log('Collection ' + key + ':')
    for (const item of items) console.log(' ', item.values.date, item.values.title.en, '(' + item.status + ')')
  }
  const texts = JSON.stringify(await site.read('texts/' + await pageAt(site, 'home') + '?lang=en'))
  console.log('Home says:', texts.match(/Opening night: [^"]+/)?.[0])
})
