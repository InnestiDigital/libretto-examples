// The whole job: choose the site, look, try, apply, check History, check that visitors see no change, undo.
import { call, pageAt, visitorReads, withSite } from '../_festival-site/libretto.mjs'
import { message, newDate } from '../_festival-site/new-date.mjs'

await withSite(async (site, client) => {
  const { sites } = await call(client, 'site_context')
  console.log('1. Sites:', sites ? sites.map(entry => entry.name).join(', ') : 'the one of this token')

  const homeId = await pageAt(site, 'home')
  const date = async locale => JSON.stringify(await site.read('texts/' + homeId + '?lang=' + locale)).match(/(Serata inaugurale|Opening night): [^"]+/g).at(-1)
  console.log('2. Draft now:', await date('en'))

  const shot = await site.call('render_preview', { pageId: homeId, device: 'mobile', locale: 'en' })
  console.log('3. Preview before:', shot.width + ' px wide')

  const plan = await site.dryRun(newDate(homeId), message)
  console.log('4. Dry run accepted:', plan.ok, '· draft now:', await date('en'))

  // With a real site, stop here and ask the person.
  const applied = await site.apply(newDate(homeId), message)
  console.log('5. Applied. Draft now:', await date('en'))

  const { entries } = await site.read('history')
  console.log('6. History:', entries.find(entry => entry.id === applied.entryId).message)

  const { urls } = await site.context()
  const visitor = await visitorReads(urls.locales.en.live)
  console.log('7. Visitors still read:', visitor.match(/Opening night: \d+ June \d+/)[0])

  await site.undo(applied.entryId)
  console.log('8. Undone. Draft now:', await date('en'))
})
