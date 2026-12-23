// Makes a copy of the poster with two real mistakes. Each edit keeps the file's length, so the PDF still opens.
import { readFileSync, writeFileSync } from 'node:fs'

const edits = [
  // The trim starts outside the bleed: 14 points from the sheet's edge instead of 34.
  ['/TrimBox [ 34.01574803149606 34.01574803149606', '/TrimBox [ 14.01574803149606 14.01574803149606'],
  // The dash in the metadata title becomes a control character, which XML forbids.
  ['\xe2\x80\x94', '\x14  '],
]

let pdf = readFileSync('canto-poster.pdf', 'latin1')
for (const [right, wrong] of edits) {
  const at = pdf.indexOf(right, right.startsWith('/') ? 0 : pdf.indexOf('<x:xmpmeta'))
  if (at < 0 || right.length !== wrong.length) throw new Error('This is not the poster the example expects.')
  pdf = pdf.slice(0, at) + wrong + pdf.slice(at + right.length)
}
writeFileSync('canto-poster-faulty.pdf', pdf, 'latin1')
console.log('Wrote canto-poster-faulty.pdf')
