// Canto, an invented choral festival, in Italian and English. IDs are fixed so that every example can name a part.
export const locales = ['it', 'en']

const page = number => 'ca070000-0000-4000-8000-0000000000' + String(number).padStart(2, '0')
export const ids = {
  home: page(1), programme: page(2), hours: page(3), article: page(4), draft: page(5), choir: page(6), poster: page(7),
  collection: 'ca070000-0000-4000-8000-000000000100', form: 'ca070000-0000-4000-8000-000000000200',
  event: number => 'ca070000-0000-4000-8000-0000000001' + String(number).padStart(2, '0'),
}

export const events = [
  { slug: { it: 'inaugurazione', en: 'opening-night' }, date: '2027-06-12', title: { it: 'Serata inaugurale', en: 'Opening night' }, text: { it: 'Tre cori aprono il festival nella corte.', en: 'Three choirs open the festival in the courtyard.' }, status: 'published' },
  { slug: { it: 'voci-sull-acqua', en: 'voices-on-the-water' }, date: '2027-06-14', title: { it: 'Voci sull’acqua', en: 'Voices on the water' }, text: { it: 'Canti di laguna al tramonto.', en: 'Songs of the lagoon at sunset.' }, status: 'published' },
  { slug: { it: 'coro-aperto', en: 'open-choir' }, date: '2027-06-15', title: { it: 'Coro aperto', en: 'Open choir' }, text: { it: 'Il pubblico canta con noi.', en: 'The audience sings with us.' }, status: 'published' },
  { slug: { it: 'ospite-segreto', en: 'secret-guest' }, date: '2027-06-15', title: { it: 'Ospite segreto', en: 'Secret guest' }, text: { it: 'Da annunciare.', en: 'To be announced.' }, status: 'draft' },
]

const wrap = { base: { 'max-width': '46rem', 'margin-inline': 'auto', padding: 'clamp(24px, 6vw, 72px) 20px', display: 'flex', 'flex-direction': 'column', gap: '20px' } }
const text = (as, name, it) => ({ kind: 'text', as, name, text: it, style: { base: { margin: '0', 'overflow-wrap': 'anywhere', ...(as === 'h1' ? { 'font-size': 'clamp(2.2rem, 8vw, 4rem)', 'line-height': '1.05' } : {}) } } })

/** One page: its record, its parts in Italian and their English. `parts` are [id, tag, name, Italian, English]. */
function pageOps({ id, slug, title, parts, record = {}, body = {} }) {
  const at = { page: id }
  const nodes = {
    [slug.key + 'body']: { kind: 'frame', as: 'body', children: [slug.key + 'main'] },
    [slug.key + 'main']: { kind: 'frame', as: 'section', name: title.it, children: parts.map(part => part[0]), style: wrap, ...body },
    ...Object.fromEntries(parts.map(([key, as, name, it]) => [key, text(as, name, it)])),
  }
  const root = slug.key + 'body'
  return [
    { name: 'page.create', input: { pageId: id, record: { slug: slug.it, slugs: { en: slug.en }, status: 'published', parentId: null, position: Number(id.slice(-2)) * 10, pageType: 'static', title, ...record } } },
    { name: 'page.init', input: { pageId: id, content: { head: { lang: 'it', title: title.it }, sections: root, states: {}, timelines: {}, tree: { format: 'splash.tree', v: 4, root, nodes } } } },
    ...parts.map(([key, , , , en]) => ({ name: 'translation.set', input: { at, locale: 'en', pointer: '/tree/nodes/' + key + '/text', value: en } })),
    { name: 'page.setLayout', input: { pageId: id, layout: { key: 'layout.default' } } },
  ]
}

/** The answers the brief asks for before an agent may build a new site. */
export const brief = [
  { name: 'settings.setGeneral', input: { general: { siteDescription: 'Un festival di canto corale a Venezia, dal 12 al 15 giugno 2027.' } } },
  { name: 'guideline.setBrief', input: { audience: { pick: 'visitors' }, tone: ['warm', 'elegant'], look: 'warm-earthy', reference: { none: true }, logo: { none: true } } },
]

export const languages = [{ name: 'site.setLocales', input: { defaultLocale: 'it', locales } }]

export const collection = [
  { name: 'collection.create', input: {
    id: ids.collection, key: 'programma', label: { it: 'Programma', en: 'Programme' },
    fields: [
      { key: 'title', type: 'text', localized: true, required: true, label: { it: 'Titolo', en: 'Title' } },
      { key: 'date', type: 'date', localized: false, required: true, label: { it: 'Data', en: 'Date' } },
      { key: 'text', type: 'text', localized: true, label: { it: 'Testo', en: 'Text' } },
    ],
  } },
  ...events.map((event, index) => ({ name: 'item.create', input: { collection: ids.collection, id: ids.event(index + 1), slug: event.slug, status: event.status, values: { title: event.title, date: event.date, text: event.text } } })),
]

/** The home page is the starter's own: its two texts are rewritten, and the opening date is added under them. */
export const home = homeId => [
  { name: 'tree.set_text', input: { at: { page: homeId }, node: 'bkttl000', text: 'Canto' } },
  { name: 'tree.set_text', input: { at: { page: homeId }, node: 'bkled000', text: 'Quattro giorni di canto corale a Venezia.' } },
  { name: 'translation.set', input: { at: { page: homeId }, locale: 'en', pointer: '/tree/nodes/bkttl000/text', value: 'Canto' } },
  { name: 'translation.set', input: { at: { page: homeId }, locale: 'en', pointer: '/tree/nodes/bkled000/text', value: 'Four days of choral singing in Venice.' } },
  { name: 'tree.insert', input: { at: { page: homeId }, parent: 'bkinn000', index: 2, root: 'cntdate0', nodes: { cntdate0: text('p', 'Data di apertura', 'Serata inaugurale: 12 giugno 2027') } } },
  { name: 'translation.set', input: { at: { page: homeId }, locale: 'en', pointer: '/tree/nodes/cntdate0/text', value: 'Opening night: 12 June 2027' } },
]

const programmeParts = [['prgtitle', 'h1', 'Titolo', 'Programma', 'Programme']]

export const pages = [
  ...pageOps({ id: ids.programme, slug: { key: 'prog', it: 'programma', en: 'programme' }, title: { it: 'Programma', en: 'Programme' }, parts: programmeParts, record: { pageType: 'dynamic', collectionKey: 'programma' } }),
  { name: 'repeat.insert', input: {
    at: { page: ids.programme }, parent: 'progmain', index: 1, id: 'prglist0',
    repeat: { name: 'Eventi', source: { kind: 'data', from: { collection: 'programma', sort: [{ field: 'date', dir: 'asc' }], limit: 12 } } },
    template: { root: 'prgcard0', nodes: {
      prgcard0: { kind: 'frame', as: 'article', children: ['prgcardt', 'prgcardd'] },
      prgcardt: text('h2', 'Titolo dell’evento', { $item: 'title' }),
      prgcardd: text('p', 'Data dell’evento', { $item: 'date' }),
    } },
  } },
  { name: 'tree.insert', input: { at: { page: ids.programme }, parent: 'progmain', index: 2, root: 'prgone00', nodes: {
    prgone00: { kind: 'frame', as: 'article', name: 'Evento', children: ['prgonet0', 'prgoned0', 'prgonex0'] },
    prgonet0: text('h1', 'Titolo', { $item: 'title' }), prgoned0: text('p', 'Data', { $item: 'date' }), prgonex0: text('p', 'Testo', { $item: 'text' }),
  } } },
  // The page of one event shows its own title; the list and its title show on /programma alone.
  ...['prgtitle', 'prglist0'].map(node => ({ name: 'tree.set_show_on', input: { at: { page: ids.programme }, node, showOn: 'list' } })),
  { name: 'tree.set_show_on', input: { at: { page: ids.programme }, node: 'prgone00', showOn: 'item' } },
  ...pageOps({ id: ids.hours, slug: { key: 'hour', it: 'orari', en: 'opening-hours' }, title: { it: 'Orari di apertura', en: 'Opening hours' }, parts: [
    ['hourttl0', 'h1', 'Titolo', 'Orari di apertura', 'Opening hours'],
    ['hourtxt0', 'p', 'Orari', 'Biglietteria aperta ogni giorno dalle 10 alle 18.', 'The box office is open every day from 10 am to 6 pm.'],
  ] }),
  ...pageOps({ id: ids.article, slug: { key: 'arti', it: 'voci-in-aria', en: 'voices-in-the-air' }, title: { it: 'Voci in aria', en: 'Voices in the air' }, parts: [
    ['artittl0', 'h1', 'Titolo', 'Voci in aria', 'Voices in the air'],
    ['artitxt0', 'p', 'Testo', 'Quattro cori provano all’aperto, senza microfoni.', 'Four choirs rehearse outdoors, without microphones.'],
  ], body: { attrs: { 'data-article-body': 'true', 'data-article-section': 'festival' } } }),
  ...pageOps({ id: ids.draft, slug: { key: 'note', it: 'note-interne', en: 'internal-notes' }, title: { it: 'Note interne', en: 'Internal notes' }, parts: [
    ['notettl0', 'h1', 'Titolo', 'Note interne: prove generali', 'Internal notes: dress rehearsal'],
  ], record: { status: 'draft' } }),
  ...pageOps({ id: ids.choir, slug: { key: 'chor', it: 'area-coristi', en: 'singers-area' }, title: { it: 'Area coristi', en: 'Singers’ area' }, parts: [
    ['chorttl0', 'h1', 'Titolo', 'Area coristi: spartiti riservati', 'Singers’ area: private scores'],
  ] }),
  { name: 'page.setAccess', input: { pageId: ids.choir, requireAuth: true, requiredRoles: [] } },
]

export const form = [
  { name: 'form.create', input: { id: ids.form, form: {
    key: 'domande', label: { it: 'Domande', en: 'Questions' },
    fields: [{ key: 'message', type: 'textarea', label: { it: 'Domanda', en: 'Question' }, required: true, maxLength: 400 }],
    settings: { recipients: [], consent: false, honeypot: true, minFillMs: 0, open: true, action: { kind: 'inbox' } },
  } } },
  { name: 'tree.insert', input: { at: { page: ids.hours }, parent: 'hourmain', index: 2, root: 'hourform', nodes: { hourform: { kind: 'widget', widget: 'form', name: 'Domande', config: { formId: ids.form, submitLabel: 'Invia', successHeading: 'Domanda ricevuta', successBody: 'Grazie.', errorHeading: 'Invio non riuscito', errorBody: 'Riprova.' } } } } },
]

const ink = '#126b46'
const line = (as, name, it, size, more = {}) => ({ kind: 'text', as, name, text: it, style: { base: { margin: '0', 'font-size': size, 'line-height': '1.05', ...more } } })

/** The A3 poster, for ISO Coated v2 (FOGRA39) with 3 mm of bleed. */
export const poster = [
  { name: 'outputProfile.create', input: { key: 'stampa', profile: {
    medium: 'print', standard: 'PDF/X-4', unmapped: 'convert', images: { minPpi: 300, maxPpi: 300 },
    intent: { identifier: 'FOGRA39', condition: 'ISO Coated v2 (FOGRA39)', registry: 'http://www.color.org', info: 'ISO Coated v2 (basICColor)', icc: 'bc451e53edec49d76be437db111daf7a8ad122feb5c4b4884f2106082a6622fd' },
  } } },
  { name: 'format.create', input: { key: 'a3', format: { label: 'Manifesto A3', width: 297, height: 420, unit: 'mm', bleed: 3, profile: 'stampa' } } },
  { name: 'page.create', input: { pageId: ids.poster, record: { slug: 'manifesto', status: 'published', parentId: null, position: 70, pageType: 'canvas', title: { it: 'Manifesto', en: 'Poster' } } } },
  { name: 'page.init', input: { pageId: ids.poster, content: { head: { lang: 'it', title: 'Manifesto' }, surface: { formats: ['a3'], master: 'a3', outputs: [{ format: 'a3', profile: 'stampa' }] }, sections: 'postbody', states: {}, timelines: {}, tree: { format: 'splash.tree', v: 4, root: 'postbody', nodes: {
    postbody: { kind: 'frame', as: 'body', children: ['posttop0', 'postttl0', 'postend0'], style: { base: { color: ink, 'background-color': '#fcfcf7', 'font-family': { $token: 'font.family.body' }, display: 'flex', 'flex-direction': 'column', 'justify-content': 'space-between', padding: '18mm' } } },
    posttop0: line('p', 'Data', 'Venezia, 12–15 giugno 2027', '11mm'),
    postttl0: line('h1', 'Titolo', 'Canto', '78mm', { 'font-weight': '700', 'letter-spacing': '-0.02em' }),
    postend0: line('p', 'Sottotitolo', 'Festival di canto corale', '15mm'),
  } } } } },
]
