// Sends a plan as a dry run. Then, on a test site only, writes the drafts, looks at them and undoes them.
import { readFileSync } from 'node:fs'
import { call, withSite } from '../../_festival-site/libretto.mjs'

await withSite(async (site, client) => {
  const plan = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  const tried = await call(client, plan.name, plan.arguments)
  console.log(plan.name + ':', tried.ok ? 'accepted' : 'refused')
  const applied = await call(client, 'apply_ops', { ...plan.arguments, dryRun: false })
  for (const { name, input } of plan.arguments.operations) {
    if (name !== 'page.create') continue
    const page = await site.read('page/' + input.pageId)
    const shot = await site.call('render_preview', { pageId: input.pageId, device: 'mobile' })
    console.log('Draft /' + input.record.slug + ' ·', page.rows.filter(row => row.kind === 'text').length, 'texts · seen at', shot.width, 'px')
    const visitor = await fetch(process.env.LIBRETTO_SITE_URL + '/' + input.record.slug)
    console.log('  Visitors are answered', visitor.status)
  }
  console.log('Undone:', (await site.undo(applied.entryId)).ok)
})
