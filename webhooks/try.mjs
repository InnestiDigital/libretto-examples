// Runs the receiver against a test installation: destination, challenge, a publication delivered twice, a form.
// Libretto sends only to public HTTPS addresses. In our checks EXAMPLE_WEBHOOK_SENDER runs its real sender once and
// hands each request to this computer instead.
import { spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { setTimeout as wait } from 'node:timers/promises'
import { act } from '../_festival-site/person.mjs'
import { ids } from '../_festival-site/festival.mjs'
import { setting, withSite } from '../_festival-site/libretto.mjs'
import { createReceiver } from './receiver.mjs'

const siteId = setting('LIBRETTO_SITE_ID')
const secret = randomBytes(32).toString('hex')
let rebuilds = 0
const received = []
const receiver = createReceiver({ secret, act(event, repeated) {
  received.push(event)
  if (repeated) {
    console.log('  ' + event.type + ', same ID again: nothing more to do')
    return 204
  }
  if (event.type === 'publish') rebuilds += 1
  console.log('  ' + event.type + ': done once')
  // The first answer is lost on purpose, so that Libretto sends the event again.
  return event.type === 'publish' ? 500 : 204
} })
receiver.listen(0, '127.0.0.1')
await once(receiver, 'listening')
const address = 'http://127.0.0.1:' + receiver.address().port
const deliver = async () => {
  const sender = spawn(setting('EXAMPLE_WEBHOOK_SENDER'), [address], { stdio: ['ignore', 'ignore', 'inherit'] })
  const [code] = await once(sender, 'exit')
  if (code !== 0) throw new Error('The sender stopped with ' + code)
}
/** Sends what is due until `seen` is true. Libretto waits longer after each failure. */
const until = async (seen, what) => {
  for (const end = Date.now() + 120_000; Date.now() < end; await wait(2000)) {
    await deliver()
    if (await seen()) return
  }
  throw new Error('Nothing arrived: ' + what)
}
const hook = async () => (await act(siteId, 'webhook.list', {})).hooks[0]

console.log('A forged request:', (await fetch(address, { method: 'POST', headers: { 'libretto-signature': 't=1,v1=' + '0'.repeat(64) }, body: '{}' })).status)

const { id } = await act(siteId, 'webhook.create', { url: 'https://receiver.example/libretto', secret, events: ['publish', 'form.submit'], confirmForm: true, confirmSignup: false })
await act(siteId, 'webhook.verify', { id, generation: 1 })
await until(async () => (await hook()).state === 'verified', 'the challenge')
await act(siteId, 'webhook.activate', { id, generation: 1 })
console.log('Destination:', (await hook()).state)

console.log('A publication')
await withSite(site => site.apply([{ name: 'publication.publish', input: { note: 'Prova del webhook' } }], 'Prova del webhook', { confirmed: ['publish'] }))
await until(() => received.filter(event => event.type === 'publish').length === 2, 'the publication, twice')
console.log('  Rebuilds:', rebuilds)

console.log('A question in the form')
const question = 'A che ora aprite?'
const formAddress = setting('LIBRETTO_SITE_URL') + '/api/forms/' + ids.form
const { challenge } = await (await fetch(formAddress)).json()
const answer = await fetch(formAddress, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: setting('LIBRETTO_SITE_URL') }, body: JSON.stringify({ values: { message: question }, challenge }) })
if (!answer.ok) throw new Error('The form answered ' + answer.status + ': ' + await answer.text())
await until(() => received.some(event => event.type === 'form.submit'), 'the form')
const form = received.find(event => event.type === 'form.submit')
console.log('  It says only:', Object.keys(form).sort().join(', '))
console.log('  Holds the question:', JSON.stringify(form).includes(question), '· seconds in its time:', new Date(form.occurredAt).getUTCSeconds())

await act(siteId, 'webhook.remove', { id, generation: 1 }, { confirmed: ['destructive'] })
console.log('Destinations left:', (await act(siteId, 'webhook.list', {})).hooks.length)
receiver.close()
