// report_issue: tell the people who run Libretto what stopped you. This sends a real report, so run it only on a test
// installation; anywhere else, ask the person first.
import { setting, withSite } from '../_festival-site/libretto.mjs'

const { hostname } = new URL(setting('LIBRETTO_URL'))
if (!['localhost', '127.0.0.1'].includes(hostname)) throw new Error('This example only reports to a test installation on this computer')
await withSite(async site => {
  const { ticket } = await site.call('report_issue', {
    title: 'Prova: la data in Home resta al 12 giugno', category: 'docs', severity: 'low',
    body: 'Segnalazione di prova, da chiudere. Il festival Canto è inventato.',
    expected: 'La Home mostra il 13 giugno', actual: 'La Home mostra il 12 giugno',
  })
  console.log('Report:', ticket.title, '·', ticket.status)
  const { tickets } = await site.read('reports')
  console.log('Listed in Account › Reports:', tickets.some(entry => entry.id === ticket.id))
})
