import { createClient, DeliveryError, iterate } from '@librettocms/client'
import { installationId } from './published.mjs'
import { standIn } from './stand-in.mjs'

const site = standIn()
const client = createClient({ origin: 'https://cms.example.test', installationId, fetch: site.fetch })

// The list arrives two events at a time. `iterate` asks for the next part when it is needed.
for (const locale of ['en', 'it']) {
  console.log('\n' + locale)
  for await (const event of iterate(cursor => client.items({ key: 'programme', locale, limit: 2, cursor }))) {
    console.log('  ' + event.title + ' · ' + event.excerpt)
  }
}

console.log('\nOne event in full')
const path = '/programme/opening-night'
const detail = await client.item({ key: 'programme', locale: 'en', path })
if (detail.status === 200) console.log('  ' + detail.data.text)

console.log('\nAsk again, nothing changed')
const again = await client.item({ key: 'programme', locale: 'en', path, ifNoneMatch: detail.etag ?? undefined })
console.log('  ' + again.status)

console.log('\nThe editor publishes the new date')
site.moveOpeningNight()
const moved = await client.item({ key: 'programme', locale: 'en', path, ifNoneMatch: detail.etag ?? undefined })
if (moved.status === 200) console.log('  ' + moved.status + ' ' + moved.data.excerpt)

console.log('\nThe administrator withdraws the programme')
site.withdraw()
try {
  await client.items({ key: 'programme', locale: 'en' })
} catch (error) {
  if (!(error instanceof DeliveryError)) throw error
  console.log('  ' + error.status + ' ' + error.code)
}
