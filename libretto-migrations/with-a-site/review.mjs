// Writes the review file the converter asks for: the site's pages and revision, read now.
import { withSite } from '../../_festival-site/libretto.mjs'

await withSite(async site => {
  const context = await site.context()
  const { groups } = await site.read('pages')
  const rows = groups.flatMap(({ group, pages }) => pages.map(page => ({ group, page })))
  const [log, revision] = Object.entries(context.baseRevisions).find(([key]) => key.startsWith('log:'))
  const canvasIds = context.pages.filter(page => page.pageType === 'canvas').map(page => page.id)
  const folders = rows.filter(({ group }) => group === 'folders').map(({ page }) => page.id)
  console.log(JSON.stringify({
    siteId: site.siteId, locale: context.defaultLocale, revision, baseRevisions: { [log]: revision }, canvasIds,
    pageIds: [...context.pages.map(page => page.id).filter(id => !canvasIds.includes(id)), ...folders],
    pages: rows.map(({ page: { id, home, path, position, parentId } }) => ({ id, home, path, position, parentId })),
  }, null, 2))
})
