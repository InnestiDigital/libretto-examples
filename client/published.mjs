// The festival's published programme, as Libretto's public API would list it, before and after the date change.
export const installationId = '500a9c8b-7daa-42ec-b8e9-7487d968684c'

const programme = opening => ({
  en: [
    { path: '/programme/opening-night', title: 'Opening night', excerpt: opening + ' June, 21:00 · Voices in the air', text: 'Four choirs open the festival in the courtyard. Doors at 20:15.' },
    { path: '/programme/lagoon-choir', title: 'Lagoon Choir', excerpt: '14 June, 19:30 · Songs from the lagoon', text: 'Traditional songs, sung without instruments.' },
    { path: '/programme/open-rehearsal', title: 'Open rehearsal', excerpt: '15 June, 11:00 · Free entry', text: 'Come and sing. No experience needed.' },
  ],
  it: [
    { path: '/it/programma/serata-inaugurale', title: 'Serata inaugurale', excerpt: opening + ' giugno, ore 21 · Voci in aria', text: 'Quattro cori aprono il festival nel cortile. Ingresso dalle 20.15.' },
    { path: '/it/programma/coro-della-laguna', title: 'Coro della Laguna', excerpt: '14 giugno, ore 19.30 · Canti della laguna', text: 'Canti tradizionali, a cappella.' },
    { path: '/it/programma/prova-aperta', title: 'Prova aperta', excerpt: '15 giugno, ore 11 · Ingresso libero', text: 'Vieni a cantare con noi. Non serve esperienza.' },
  ],
})

export const versions = { first: programme(12), moved: programme(13) }
