// Previews a variables file, imports it into the draft, exports the design system, compares the values, then undoes.
import { readFileSync, writeFileSync } from 'node:fs'
import { withSite } from '../_festival-site/libretto.mjs'

const input = { fileName: 'festival-variables.json', data: readFileSync('festival-variables.json').toString('base64') }
const values = (tree, path = []) => Object.entries(tree).flatMap(([key, value]) => {
  if (key.startsWith('$') || typeof value !== 'object') return []
  return '$value' in value ? [[[...path, key].join('.'), value.$value]] : values(value, [...path, key])
})

await withSite(async site => {
  const exported = async () => {
    const { files } = await site.read('design-export')
    return files.filter(file => file.path.startsWith('festival-'))
  }
  const plan = await site.dryRun([{ name: 'design.import', input }], 'Valori del festival')
  console.log('Preview:', plan.plan.changes, 'changes · in the draft:', (await exported()).length, 'sets')

  const applied = await site.apply([{ name: 'design.import', input }], 'Valori del festival')
  const sets = await exported()
  for (const { path, text } of sets) {
    writeFileSync(path, text)
    console.log(path)
    for (const [name, value] of values(JSON.parse(text))) console.log('  ' + name + ' = ' + value)
  }
  const themes = (await site.read('design')).themes.filter(theme => ['giorno', 'sera'].includes(theme.key))
  console.log('Themes, as drafts:', themes.map(theme => theme.key).join(', '))
  const { movedLive } = applied
  console.log('Live site changed:', movedLive === true)

  await site.undo(applied.entryId)
  console.log('Undone. Sets left:', (await exported()).length)
})
