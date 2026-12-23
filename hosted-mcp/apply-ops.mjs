// apply_ops: write the change to the draft, see it refused when it is out of date, then take it back.
import { randomUUID } from 'node:crypto'
import { call, pageAt, Refusal, withSite } from '../_festival-site/libretto.mjs'
import { message, newDate } from '../_festival-site/new-date.mjs'

await withSite(async (site, client) => {
  const homeId = await pageAt(site, 'home')
  const { baseRevisions } = await call(client, 'site_context', { siteId: site.siteId, only: 'baseRevisions' })
  const applied = await site.apply(newDate(homeId), message)
  console.log('Applied:', applied.ok, '· live site moved:', applied.movedLive)
  try {
    // The same revisions again: they describe the draft before the change.
    await call(client, 'apply_ops', { siteId: site.siteId, requestId: randomUUID(), baseRevisions, operations: newDate(homeId), message })
  } catch (error) {
    if (!(error instanceof Refusal)) throw error
    console.log('Sent again with old revisions:', error.code)
  }
  console.log('Undone:', (await site.undo(applied.entryId)).ok)
})
