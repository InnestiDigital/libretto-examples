// Prints a plan the way an editor reads it: each proposed page with its address, title and paragraphs.
import { readFileSync } from 'node:fs'

for (const file of process.argv.slice(2)) {
  const plan = JSON.parse(readFileSync(file, 'utf8'))
  const pages = plan.arguments.operations.filter(operation => operation.name === 'page.create')
  console.log(file + ' · ' + plan.name + ' · ' + pages.length + (pages.length === 1 ? ' page' : ' pages'))
  for (const { input } of pages) {
    const content = plan.arguments.operations.find(operation => operation.name === 'page.init' && operation.input.pageId === input.pageId)
    const { nodes } = content.input.content.tree
    console.log('  /' + input.record.slug + ' · ' + input.record.status)
    for (const id of nodes.main0000.children) console.log('    ' + nodes[id].as + '  ' + nodes[id].text)
  }
}
