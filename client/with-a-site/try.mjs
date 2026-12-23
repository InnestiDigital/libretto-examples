// Starts the app, visits it in both languages, looks for the draft event, then withdraws the approval and visits again.
import { execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { createApp } from './app.mjs'

const person = action => execFileSync(process.execPath, ['../../_festival-site/public-delivery.mjs', action], { encoding: 'utf8' }).trim()
const app = createApp({ origin: process.env.LIBRETTO_URL, installationId: person('approve') })
app.listen(0, '127.0.0.1')
await once(app, 'listening')
const visit = async locale => {
  const answer = await fetch('http://127.0.0.1:' + app.address().port + '/' + locale)
  const html = await answer.text()
  return { status: answer.status, html, said: [...html.matchAll(/<(?:h1|li|p)>([^<]+)/g)].map(found => found[1]) }
}
for (const locale of ['en', 'it']) {
  const { status, said, html } = await visit(locale)
  console.log('/' + locale, status, said.join(' · '))
  console.log('  Draft event shown:', /Secret guest|Ospite segreto/.test(html))
}
person('withdraw')
const after = await visit('en')
console.log('After the approval is withdrawn:', after.status, after.said.join(' · '))
app.close()
