// Uploads a picture, a folder, a font and a design file, puts the picture in the draft, then takes everything out.
import { call, pageAt, withSite } from '../../_festival-site/libretto.mjs'
import { withHelper } from './helper.mjs'

const accepted = (what, answer) => {
  if (answer.isError) throw new Error(what + ': ' + answer.error)
  return answer
}

await withSite((site, client) => withHelper(async helper => {
  const media = async () => (await site.read('media')).items
  const alt = { it: 'Sei barre verdi, il motivo del festival Canto', en: 'Six green bars, the pattern of the Canto festival' }

  const picture = accepted('Picture', await helper('upload_media_file', { path: 'cori.jpg', alt })).answer.id
  console.log('1. Picture in Media:', (await media()).find(item => item.id === picture).name)

  const homeId = await pageAt(site, 'home')
  await site.apply([
    { name: 'tree.insert', input: { at: { page: homeId }, parent: 'bkinn000', index: 3, root: 'cntphoto', nodes: { cntphoto: { kind: 'image', name: 'Motivo del festival', src: { $media: picture }, alt: alt.it, style: { base: { width: '100%', height: 'auto' } } } } } },
    { name: 'translation.set', input: { at: { page: homeId }, locale: 'en', pointer: '/tree/nodes/cntphoto/alt', value: alt.en } },
  ], 'Motivo del festival in Home')
  const texts = JSON.stringify(await site.read('texts/' + homeId))
  console.log('2. In the draft, Italian:', texts.includes(alt.it), '· English:', texts.includes(alt.en))
  const { urls } = await site.context()
  console.log('   Visitors see it:', /cntphoto/.test(await (await fetch(urls.live)).text()))

  const { baseRevisions } = await call(client, 'site_context', { siteId: site.siteId, only: 'baseRevisions' })
  await site.apply([{ name: 'media.setMeta', input: { id: picture, credit: 'Festival Canto' } }], 'Aggiunto il credito')
  const late = await helper('upload_media_file', { path: 'cori-nuovo.jpg', replaces: picture, baseRevisions })
  console.log('3. Replacing it after someone else changed it:', late.isError ? late.details.code : 'accepted')
  const now = await call(client, 'site_context', { siteId: site.siteId, only: 'baseRevisions' })
  const fresh = await helper('upload_media_file', { path: 'cori-nuovo.jpg', replaces: picture, baseRevisions: now.baseRevisions })
  console.log('   After reading again:', fresh.isError ? fresh.error : 'replaced')

  const folder = accepted('Folder', await helper('upload_media_files', { directory: 'foto', pattern: '*.jpg' }))
  console.log('4. Folder:', folder.counts.uploaded, 'uploaded')
  const again = accepted('Folder', await helper('upload_media_files', { directory: 'foto', pattern: '*.jpg' }))
  if (again.counts.uploaded !== 0) throw new Error('The same folder was uploaded twice')
  console.log('   Sent again:', again.counts.skipped, 'skipped, already in Media')

  const font = accepted('Font', await helper('upload_font_file', { path: 'DMMono-Regular.woff2', name: 'DM Mono', weight: 400, licence: 'SIL Open Font License 1.1' })).answer
  const fonts = async () => JSON.stringify((await site.read('design')).fonts)
  console.log('5. Font in Design:', (await fonts()).includes('DM Mono'))

  const { baseRevisions: read } = await call(client, 'site_context', { siteId: site.siteId, only: 'baseRevisions' })
  const design = accepted('Design file', await helper('import_design_file', { path: 'festival.tokens.json', baseRevisions: read }))
  const tokens = async () => JSON.stringify(await site.read('design-export'))
  console.log('6. Design file:', design.applied ? 'imported' : 'nothing to import', '· colour in the design system:', (await tokens()).includes('Verde del palco'))

  // Take it all out: the import first, because Undo takes back the newest step.
  await site.undo(design.answer.entryId)
  await site.apply([{ name: 'font.remove', input: { id: font.id } }], 'Tolto il font di prova')
  await site.apply([{ name: 'tree.remove', input: { at: { page: homeId }, node: 'cntphoto' } }], 'Tolto il motivo dalla Home')
  await site.apply([picture, ...Object.values(folder.uploaded)].map(id => ({ name: 'media.remove', input: { id } })), 'Tolti i file di prova')
  console.log('7. Removed. Files left:', (await media()).length, '· font left:', (await fonts()).includes('DM Mono'), '· colour left:', (await tokens()).includes('Verde del palco'))
}))
