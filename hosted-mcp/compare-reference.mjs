// compare_reference: the home page against a picture of itself, before and after the new date.
import { randomUUID } from 'node:crypto'
import { pageAt, withSite } from '../_festival-site/libretto.mjs'
import { message, newDate } from '../_festival-site/new-date.mjs'

await withSite(async site => {
  const pageId = await pageAt(site, 'home')
  const shot = await site.call('render_preview', { pageId, device: 'mobile' })
  const upload = await site.apply([{ name: 'media.uploadFile', input: { filename: 'riferimento-' + randomUUID().slice(0, 8) + '.jpg', contentType: 'image/jpeg', data: shot.images[0].data, alt: { it: 'Home di riferimento', en: 'Reference home page' } } }], 'Immagine di riferimento')
  const referenceMediaId = upload.id ?? upload.mediaId ?? upload.outputs?.[0]?.id
  const compare = async () => (await site.call('compare_reference', { pageId, device: 'mobile', area: 'viewport', referenceMediaId })).verdict
  console.log('Before the change:', await compare())
  const applied = await site.apply(newDate(pageId), message)
  console.log('After the change:', await compare())
  await site.undo(applied.entryId)
  await site.apply([{ name: 'media.remove', input: { id: referenceMediaId } }], 'Tolta l’immagine di riferimento')
})
