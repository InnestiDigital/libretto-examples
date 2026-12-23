// Works out the same figures without the audit's code, then compares them with its two reports.
import { readFileSync } from 'node:fs'

const rows = readFileSync('festival.ndjson', 'utf8').trim().split('\n').map(line => JSON.parse(line))
const content = rows.filter(row => !row._type.startsWith('sanity.'))
const documents = new Set(content.map(row => row._id.replace(/^drafts\.|^versions\.[^.]+\./, '')))
console.log(rows.length + ' rows, ' + content.length + ' of content, ' + documents.size + ' distinct documents')

const cases = [
  { file: 'saving', today: ['(4 seats × $15 + $20 hosting) × 12', (4 * 15 + 20) * 12], libretto: ['€390 × 1.10', 390 * 1.1] },
  { file: 'increase', today: ['$20 × 12', 20 * 12], libretto: ['€149 × 12 × 1.10', 149 * 12 * 1.1] },
]
for (const { file, today, libretto } of cases) {
  const difference = (today[1] - libretto[1]).toFixed(2)
  const report = JSON.parse(readFileSync('audit/' + file + '.json', 'utf8'))
  const reported = JSON.stringify(report).match(/"savingsAnnualUsd":"([^"]+)"/)[1]
  console.log(file)
  console.log('  today     ' + today[0] + ' = $' + today[1].toFixed(2))
  console.log('  Libretto  ' + libretto[0] + ' = $' + libretto[1].toFixed(2))
  console.log('  today − Libretto = ' + difference + ', the audit says ' + reported)
  if (difference !== reported) process.exitCode = 1
}
