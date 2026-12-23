// A skill works alone only if every file it refers to came with it.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const root = '.claude/skills'
for (const skill of readdirSync(root).sort()) {
  const files = readdirSync(join(root, skill), { recursive: true }).filter(file => file.endsWith('.md'))
  const missing = files.flatMap(file => {
    const path = join(root, skill, file)
    const links = [...readFileSync(path, 'utf8').matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)]
    return links.map(link => join(dirname(path), link[1])).filter(target => !existsSync(target))
  })
  console.log(skill + ' · ' + files.length + ' files, ' + missing.length + ' missing')
  for (const path of missing) console.log('  ' + path)
  if (missing.length) process.exitCode = 1
}
