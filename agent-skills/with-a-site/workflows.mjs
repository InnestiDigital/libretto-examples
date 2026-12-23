// Follows the steps each skill prescribes, through the same tools an agent would use, and undoes them.
//   node workflows.mjs <skill>
import { createHash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { call, pageAt, Refusal, setting, siteClient, visitorReads, withSite } from '../../_festival-site/libretto.mjs'
import { message, newDate } from '../../_festival-site/new-date.mjs'
import { ids } from '../../_festival-site/festival.mjs'

const refusalOf = async work => {
  try {
    await work()
  } catch (error) {
    if (error instanceof Refusal) return error.answer
    throw error
  }
  throw new Error('Expected a refusal')
}
const heading = (page, words) => [{ name: 'tree.set_text', input: { at: { page }, node: 'bkttl000', text: words } }]

const workflows = {
  async 'libretto-site-brief'(canto, client) {
    const { sites } = await call(client, 'site_context')
    const site = siteClient(client, sites.find(entry => entry.name === 'Coro Laguna').id)
    const home = await pageAt(site, 'home')
    const refused = await refusalOf(() => site.apply(heading(home, 'Coro Laguna'), 'Titolo'))
    console.log('Building before the brief:', refused.code)
    const missing = async () => (await site.read('brief')).missing.join(', ') || 'nothing'
    console.log('Still to ask:', await missing())
    await site.apply([{ name: 'settings.setGeneral', input: { general: { siteDescription: 'Un coro di Venezia che cerca nuove voci.' } } }], 'Scopo del sito')
    await site.apply([{ name: 'guideline.setBrief', input: { audience: { pick: 'local-customers' }, tone: ['warm', 'friendly'] } }], 'Pubblico e tono')
    console.log('Still to ask:', await missing())
    await site.apply([{ name: 'guideline.setBrief', input: { look: 'warm-earthy', reference: { none: true }, logo: { none: true } } }], 'Stile, riferimento e logo')
    console.log('Still to ask:', await missing())
    const { apply } = await site.read('brief')
    for (const font of apply.fonts) await site.apply([{ name: 'font.addGoogle', input: font }], 'Font ' + font.family)
    const styled = await site.apply(apply.ops, 'Applicato lo stile scelto nel brief')
    console.log('Fonts added:', apply.fonts.map(font => font.family).join(', '), '· look applied:', styled.ok)
    console.log('Building now:', (await site.apply(heading(home, 'Coro Laguna'), 'Titolo')).ok)
  },
  async 'libretto-design-system'(site) {
    const path = 'color.palette.brand.500'
    const value = async () => path.split('.').reduce((tree, key) => tree[key], JSON.parse((await site.read('design-export')).files.find(file => file.path === 'core.json').text)).$value
    const unreadable = async () => (await site.read('site-contrast')).total
    const problems = await unreadable()
    console.log('Main colour:', await value())
    const applied = await site.apply([{ name: 'token.set', input: { set: 'core', path, token: { $type: 'color', $value: '#126b46' } } }], 'Colore principale: verde del manifesto')
    console.log('Now:', await value(), '· new contrast problems:', await unreadable() - problems)
    await site.undo(applied.entryId)
    console.log('Undone:', await value())
  },
  async 'libretto-editing'(site) {
    const home = await pageAt(site, 'home')
    const applied = await site.apply(newDate(home), message)
    const texts = JSON.stringify(await site.read('texts/' + home))
    console.log('Read back:', texts.match(/Serata inaugurale: [^"]+/)[0], '·', texts.match(/Opening night: [^"]+/)[0])
    const { collections: [{ items }] } = await site.read('data')
    console.log('Programme:', items.find(item => item.id === ids.event(1)).values.date)
    const { entries: [last] } = await site.read('history')
    console.log('One step in History:', last.message)
    console.log('Visitors read:', (await visitorReads(setting('LIBRETTO_SITE_URL') + '/en')).match(/Opening night: \d+ June \d+/)[0])
    console.log('Undone:', (await site.undo(applied.entryId)).ok)
  },
  async 'libretto-visual-check'(site) {
    const pageId = await pageAt(site, 'home')
    const look = async () => {
      const shots = {}
      for (const device of ['desktop', 'mobile']) {
        const { images: [{ data }], width } = await site.call('render_preview', { pageId, device, crop: { nodeId: 'bksec000' } })
        shots[device] = { width, digest: createHash('sha256').update(data).digest('hex') }
      }
      return shots
    }
    const before = await look()
    const applied = await site.apply(heading(pageId, 'Canto, voci in aria'), 'Titolo della home')
    const after = await look()
    for (const device of Object.keys(before)) console.log(device, after[device].width, 'px · picture changed:', before[device].digest !== after[device].digest)
    const audit = await site.call('render_preview', { pageId, mode: 'audit', device: 'mobile' })
    console.log('Accessibility problems on a phone:', audit.findings.length)
    await site.undo(applied.entryId)
    const undone = await look()
    console.log('Undone, same pictures as before:', Object.keys(before).every(device => before[device].digest === undone[device].digest))
  },
  async 'libretto-admin-browser'(site) {
    const refused = await refusalOf(() => site.apply([{ name: 'mail.update', input: {} }], 'Email del sito'))
    console.log('The agent is refused:', refused.code, '· place:', refused.place)
    console.log('Same link as in the site’s own list:', (await site.context()).urls.places[refused.place] === refused.href)
    // The person signs in and acts. The agent only opens the page.
    const browser = spawn(process.env.EXAMPLE_BROWSER ?? 'open', [refused.href], { stdio: ['ignore', 'inherit', 'inherit'] })
    const [code] = await once(browser, 'exit')
    if (code !== 0) throw new Error('The page did not open')
  },
  async 'libretto-publish'(site) {
    const home = await pageAt(site, 'home')
    const problems = (await site.read('site-findings')).total
    const applied = await site.apply(newDate(home), message)
    const { live, ahead } = await site.read('glance')
    console.log('Live now:', /^v\d+$/.test(live), '· changes waiting:', ahead > 0)
    const { groups } = await site.read('pages')
    console.log('Pages kept off the site:', groups.flatMap(group => group.pages).filter(page => page.status === 'draft').map(page => page.name).join(', '))
    console.log('New problems found by Checks:', (await site.read('site-findings')).total - problems)
    const plan = await site.dryRun([{ name: 'publication.publish', input: { note: message } }], message, { confirmed: ['publish'] })
    console.log('Dry run of the publication:', plan.ok ? 'accepted' : 'refused')
    console.log('The agent asks: “Pubblico queste modifiche adesso?” and stops.')
    console.log('Live version unchanged:', (await site.read('glance')).live === live)
    await site.undo(applied.entryId)
  },
  async 'libretto-report-issue'(site) {
    if (!['localhost', '127.0.0.1'].includes(new URL(setting('LIBRETTO_URL')).hostname)) throw new Error('This example only reports to a test installation on this computer')
    const mine = async () => (await site.read('reports')).tickets
    const title = 'Prova: l’anteprima mostra la data vecchia'
    if ((await mine()).some(ticket => ticket.title === title)) throw new Error('Already reported')
    console.log('Reported before: no')
    await site.call('report_issue', {
      title, category: 'bug', severity: 'low', body: 'Segnalazione di prova sul festival inventato Canto. Da chiudere.',
      steps: '1. `apply_ops` con `item.set`\n2. `render_preview` della home', expected: '13 giugno', actual: '12 giugno',
    })
    const [ticket] = (await mine()).filter(entry => entry.title === title)
    console.log('In Account › Reports:', ticket.title, '·', ticket.status, '· steps, expected and actual:', Boolean(ticket.steps && ticket.expected && ticket.actual))
  },
}

const name = process.argv[2]
if (!Object.hasOwn(workflows, name)) throw new Error('Choose a skill: ' + Object.keys(workflows).join(', '))
await withSite(workflows[name])
