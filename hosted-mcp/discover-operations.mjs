// discover_operations: find a change by a plain word, then read one in full.
import { withSite } from '../_festival-site/libretto.mjs'

await withSite(async site => {
  const found = await site.call('discover_operations', { query: 'translate', limit: 3 })
  for (const operation of found.operations) console.log(operation.name + ':', operation.summary)
  const { operations: [publish] } = await site.call('discover_operations', { names: ['publication.publish'] })
  console.log(publish.name, 'needs the confirmation:', publish.confirm)
  const { operations: [mail] } = await site.call('discover_operations', { names: ['mail.update'] })
  console.log(mail.name, 'allowed for an agent:', mail.allowed)
})
