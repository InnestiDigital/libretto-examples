// Builds the A3 poster of the test site in Libretto and saves the published PDF.
import { writeFileSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { ids } from '../../_festival-site/festival.mjs'
import { setting, withSite } from '../../_festival-site/libretto.mjs'

await withSite(async site => {
  const poster = async () => (await site.read('outputs?version=live')).surfaces.find(surface => surface.pageId === ids.poster).outputs[0]
  for (const end = Date.now() + 120_000; (await poster()).status !== 'done';) {
    if (Date.now() > end) throw new Error('The poster was not built in two minutes')
    await wait(2000)
  }
  const { aliasPath, artefact, formatLabel } = await poster()
  console.log('Libretto’s own check:', artefact.warnings.length, 'notes ·', [...new Set(artefact.warnings.map(note => note.ruleId))].join(', '))
  const answer = await fetch(setting('LIBRETTO_SITE_URL') + aliasPath)
  if (!answer.ok) throw new Error('The poster answered ' + answer.status)
  writeFileSync('manifesto.pdf', Buffer.from(await answer.arrayBuffer()))
  console.log(formatLabel, 'saved ·', answer.headers.get('content-type'))
})
