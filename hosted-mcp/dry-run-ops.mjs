// dry_run_ops: what the change would replace. Nothing is stored.
import { pageAt, withSite } from '../_festival-site/libretto.mjs'
import { message, newDate } from '../_festival-site/new-date.mjs'

await withSite(async site => {
  const before = (await site.context()).revision
  const plan = await site.dryRun(newDate(await pageAt(site, 'home')), message)
  console.log('Accepted:', plan.ok, '· dry run:', plan.dryRun)
  for (const changes of Object.values(plan.before)) for (const { was } of changes) console.log('Would replace:', was)
  console.log('Draft unchanged:', (await site.context()).revision === before)
})
