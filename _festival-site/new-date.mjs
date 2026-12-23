// The change every example makes: opening night moves from 12 to 13 June, on the home page in both languages and in the
// programme. One batch, so it lands whole or not at all.
import { ids } from './festival.mjs'

export const message = 'Serata inaugurale spostata al 13 giugno'
export const newDate = homeId => [
  { name: 'tree.set_text', input: { at: { page: homeId }, node: 'cntdate0', text: 'Serata inaugurale: 13 giugno 2027' } },
  { name: 'translation.set', input: { at: { page: homeId }, locale: 'en', pointer: '/tree/nodes/cntdate0/text', value: 'Opening night: 13 June 2027' } },
  { name: 'item.set', input: { collection: ids.collection, id: ids.event(1), values: { date: '2027-06-13' } } },
]
