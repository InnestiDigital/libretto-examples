import { writeFile } from 'node:fs/promises'
import { createClient, iterate, type Summary } from '@librettocms/client'
import { installationId } from './published.mjs'
import { standIn } from './stand-in.mjs'

const words = {
  en: { title: 'Canto festival programme', other: 'Italiano' },
  it: { title: 'Programma del festival Canto', other: 'English' },
} as const
type Locale = keyof typeof words

const client = createClient({ origin: 'https://cms.example.test', installationId, fetch: standIn().fetch })

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const text = (value: string) => value.replace(/[&<>"]/g, character => escapes[character] ?? character)
const row = (event: Summary) => `    <li><strong>${text(event.title)}</strong> ${text(event.excerpt)}</li>`

async function page(locale: Locale): Promise<string> {
  const rows: string[] = []
  for await (const event of iterate(cursor => client.items({ key: 'programme', locale, cursor }))) rows.push(row(event))
  const other = locale === 'en' ? 'it' : 'en'
  return [
    '<!doctype html>',
    `<html lang="${locale}">`,
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width">',
    `<title>${words[locale].title}</title>`,
    '<body>',
    `  <a href="programme.${other}.html" lang="${other}">${words[locale].other}</a>`,
    `  <h1>${words[locale].title}</h1>`,
    '  <ul>',
    ...rows,
    '  </ul>',
    '</body>',
    '</html>',
    '',
  ].join('\n')
}

await writeFile('programme.en.html', await page('en'))
await writeFile('programme.it.html', await page('it'))
