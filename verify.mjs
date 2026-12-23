#!/usr/bin/env node
// Runs every example exactly as its page prints it, in a clean copy with an empty home folder, and compares the
// output, the exit code and the files with the recorded ones. The last step of an example must leave its folder as
// it was. Usage: node verify.mjs [example ...] [--update]
// An example that needs a Libretto site runs only with --hosted, and gets LIBRETTO_* and EXAMPLE_* from the caller.
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const pages = {
  'README.md': { expected: 'Expected result', varies: 'Recorded result; yours can differ', exit: 'Exit code', saved: 'The full output is in' },
  'README.it.md': { expected: 'Risultato atteso', varies: 'Risultato registrato; il tuo può essere diverso', exit: 'Codice di uscita', saved: 'L’output completo è in' },
}
/** A longer output is linked from the page. */
const longest = 45

const args = process.argv.slice(2)
const update = args.includes('--update')
const hosted = args.includes('--hosted')
const manifest = name => JSON.parse(readFileSync(join(here, name, 'example.json'), 'utf8'))
const known = readdirSync(here).flatMap(name => [name, join(name, 'with-a-site')])
  .filter(name => existsSync(join(here, name, 'example.json'))).sort()
const named = args.filter(arg => arg !== '--update' && arg !== '--hosted')
const unknown = named.filter(name => !known.includes(name))
if (unknown.length) {
  console.error('Unknown example: ' + unknown.join(', ') + '. Choose from ' + known.join(', ') + '.')
  process.exit(2)
}

/** Every file under a folder with its bytes, so two copies can be compared. */
function snapshot(root) {
  const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(entry => !entry.isDirectory())
  return new Map(files.map(entry => {
    const path = join(entry.parentPath, entry.name)
    return [relative(root, path), entry.isFile() ? readFileSync(path, 'latin1') : entry.name]
  }))
}

function differences(before, after) {
  return [...new Set([...before.keys(), ...after.keys()])].filter(path => before.get(path) !== after.get(path)).sort()
}

/** The part of a page that belongs to a step: its command, then what the command printed. */
function printed(step, output, words) {
  const lines = ['```sh', step.run, '```']
  if (step.expected) {
    const text = output.trimEnd()
    const short = text.split('\n').length <= longest
    lines.push('', short ? words[step.varies ? 'varies' : 'expected'] + ':' : words.saved + ' [' + step.expected + '](' + step.expected + ').')
    if (short) lines.push('', '```text', text, '```')
  }
  if (step.exit) lines.push('', words.exit + ': ' + step.exit + '.')
  return lines.join('\n')
}

/** Checks, or with --update rewrites, the steps between `<!-- step:id -->` and `<!-- /step -->`. */
function checkPage(folder, name, steps, outputs) {
  const path = join(folder, name)
  const before = readFileSync(path, 'utf8')
  const shown = []
  const after = before.replace(/<!-- step:([a-z0-9-]+) -->[\s\S]*?<!-- \/step -->/g, (whole, id) => {
    const step = steps.find(candidate => candidate.id === id)
    if (!step) throw new Error(name + ' shows an unknown step: ' + id)
    shown.push(id)
    return '<!-- step:' + id + ' -->\n' + printed(step, outputs.get(id), pages[name]) + '\n<!-- /step -->'
  })
  const order = steps.map(step => step.id).join(' ')
  if (shown.join(' ') !== order) return [name + ' must show these steps in order: ' + order]
  if (update) writeFileSync(path, after)
  return update || before === after ? [] : [name + ' differs from the commands or the recorded output']
}

function verify(name) {
  const source = join(here, name)
  const example = manifest(name)
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'libretto-example-')))
  const problems = []
  try {
    const folder = join(base, name)
    const home = join(base, 'home')
    const tools = join(base, 'tools')
    const clean = { recursive: true, filter: path => !path.split(/[\\/]/).includes('node_modules') }
    cpSync(source, folder, clean)
    const shared = join(here, '_festival-site')
    if (example.needs === 'site' && existsSync(shared)) cpSync(shared, join(base, '_festival-site'), clean)
    mkdirSync(home)
    // Nothing from the caller's environment reaches an example: no tokens, no settings, no installed clients.
    const env = {
      HOME: home, TMPDIR: base, LANG: 'C.UTF-8', NO_COLOR: '1', CI: '1', DISABLE_TELEMETRY: '1',
      npm_config_update_notifier: 'false', npm_config_cache: join(base, 'npm-cache'),
      PATH: [join(tools, 'node_modules', '.bin'), dirname(process.execPath), '/usr/local/bin', '/usr/bin', '/bin'].join(delimiter),
    }
    const given = Object.entries(process.env).filter(([key]) => example.needs === 'site' && /^(LIBRETTO|EXAMPLE)_/.test(key))
    Object.assign(env, Object.fromEntries(given))
    // The site's address and the token change with every run, and a token must never be recorded.
    const hidden = given.filter(([key, value]) => value && /_(URL|TOKEN)$/.test(key))
    const neutral = text => hidden.reduce((shown, [key, value]) => shown.replaceAll(value, '<' + key + '>'), text)
    const shell = (command, cwd) => {
      const done = spawnSync('sh', ['-c', 'exec 2>&1\n' + command], { cwd, env, encoding: 'utf8', timeout: 300_000 })
      if (done.error) throw done.error
      return { exit: done.status, output: neutral(done.stdout).replaceAll(folder, '/path/to/' + name).replaceAll(home, '/path/to/home') }
    }
    if (example.prerequisites) {
      const installed = shell('npm install --no-audit --no-fund --prefix ' + JSON.stringify(tools) + ' ' + example.prerequisites.join(' '), base)
      if (installed.exit !== 0) throw new Error('Could not install ' + example.prerequisites.join(' ') + '\n' + installed.output)
    }
    const start = snapshot(folder)
    const outputs = new Map()
    for (const step of example.steps) {
      const { exit, output } = shell(step.run, folder)
      const wrong = []
      if (exit !== (step.exit ?? 0)) wrong.push('exit code ' + exit + ' instead of ' + (step.exit ?? 0))
      if (step.expected) {
        const recorded = join(source, step.expected)
        if (update) {
          mkdirSync(dirname(recorded), { recursive: true })
          writeFileSync(recorded, output)
        }
        const text = readFileSync(recorded, 'utf8')
        outputs.set(step.id, text)
        // `varies` marks output that depends on the computer or on a client's progress lines: recorded, not compared.
        if (!step.varies && text !== output) wrong.push('the output differs from ' + step.expected)
      }
      console.log((wrong.length ? 'FAIL ' : 'ok   ') + name + ' ' + step.id)
      if (wrong.length) problems.push(step.id + ': ' + wrong.join(', ') + '\n' + output)
    }
    const left = differences(start, snapshot(folder))
    if (left.length) problems.push('clean-up left changes in ' + left.slice(0, 10).join(', '))
    for (const page of Object.keys(pages)) problems.push(...checkPage(source, page, example.steps, outputs))
  } finally {
    rmSync(base, { recursive: true, force: true })
  }
  for (const problem of problems) console.error('\n' + name + ' · ' + problem)
  console.log((problems.length ? 'FAIL ' : 'PASS ') + name + ' · ' + example.package + (example.version ? ' ' + example.version : ''))
  return problems.length === 0
}

const chosen = named.length ? named : known
const wanted = chosen.filter(name => (manifest(name).needs === 'site') === hosted)
for (const name of chosen) if (!wanted.includes(name)) console.log('skip ' + name + (hosted ? ' · runs without --hosted' : ' · needs a site: run it with --hosted'))
const passed = wanted.map(verify)
if (!passed.length) console.error('No example to run.')
console.log(passed.filter(Boolean).length + ' of ' + passed.length + ' examples passed on Node ' + process.versions.node)
process.exitCode = passed.length && passed.every(Boolean) ? 0 : 1
