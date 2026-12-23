// Compares the exported sets with the values in the variables file, worked out here on its own.
import { readFileSync } from 'node:fs'

const { collections: [{ modes, variables }] } = JSON.parse(readFileSync('festival-variables.json', 'utf8'))
const path = variable => variable.name.toLowerCase().split('/')
const hex = ({ r, g, b }) => '#' + [r, g, b].map(part => Math.round(part * 255).toString(16).padStart(2, '0')).join('')
const expected = (value, type) => {
  if (value.type === 'VARIABLE_ALIAS') return '{' + path(variables.find(variable => variable.id === value.id)).join('.') + '}'
  return type === 'COLOR' ? hex(value) : value + 'px'
}
let different = 0
for (const { name, modeId } of modes) {
  const file = JSON.parse(readFileSync('festival-' + name.toLowerCase() + '.json', 'utf8'))
  for (const variable of variables) {
    const wanted = expected(variable.valuesByMode[modeId], variable.resolvedType)
    const found = path(variable).reduce((tree, key) => tree[key], file).$value
    if (wanted !== found) different += 1
    console.log(name + ' · ' + variable.name + ': ' + wanted + (wanted === found ? ' = ' : ' ≠ ') + found)
  }
}
console.log(different ? different + ' differ' : 'All the same')
process.exitCode = different ? 1 : 0
