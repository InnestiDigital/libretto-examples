// Starts the helper as an assistant does and calls its tools. LIBRETTO_URL and LIBRETTO_MCP_TOKEN reach it untouched.
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'

export async function withHelper(work) {
  const command = process.env.LIBRETTO_FILES_COMMAND ?? 'node_modules/.bin/libretto-files'
  const helper = spawn(command, { stdio: ['pipe', 'pipe', 'inherit'] })
  const waiting = new Map()
  createInterface({ input: helper.stdout }).on('line', line => {
    const answer = JSON.parse(line)
    waiting.get(answer.id)?.(answer)
  })
  let id = 0
  const send = (method, params) => new Promise(done => {
    waiting.set(++id, done)
    helper.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n')
  })
  await send('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'example', version: '1.0.0' } })
  try {
    return await work(async (name, args) => {
      const { result, error } = await send('tools/call', { name, arguments: { siteId: process.env.LIBRETTO_SITE_ID, ...args } })
      if (error) throw new Error(name + ': ' + error.message)
      return { isError: result.isError === true, ...JSON.parse(result.content[0].text) }
    })
  } finally {
    helper.stdin.end()
  }
}
