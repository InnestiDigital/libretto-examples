// What a person does in Settings › Public delivery, for a test installation: approve the programme, or withdraw it.
//   node public-delivery.mjs approve    prints the installation ID the examples read
//   node public-delivery.mjs withdraw
import { ids } from './festival.mjs'
import { setting } from './libretto.mjs'
import { act } from './person.mjs'

const siteId = setting('LIBRETTO_SITE_ID')
const { generation } = await act(siteId, 'delivery.review', {})
if (process.argv[2] === 'withdraw') {
  await act(siteId, 'delivery.revoke', { generation }, { confirmed: ['destructive'] })
} else {
  const scope = {
    locales: ['it', 'en'], pages: [ids.hours], menus: [], tokens: ['color.bg.page'],
    collections: [{ pageId: ids.programme, collectionId: ids.collection, key: 'programme', name: 'Programme' }],
  }
  const { checksum } = await act(siteId, 'delivery.review', { scope })
  const { installationId } = await act(siteId, 'delivery.approve', { scope, generation, checksum }, { confirmed: ['destructive'] })
  console.log(installationId)
}
