// Starts the helper the way an assistant does and asks which tools it offers. Nothing is uploaded.
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'

const helper = spawn('helper/node_modules/.bin/libretto-files', { stdio: ['pipe', 'pipe', 'inherit'] })
const send = message => helper.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n')

send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'example', version: '1.0.0' } } })
for await (const line of createInterface({ input: helper.stdout })) {
  const { id, result } = JSON.parse(line)
  if (id === 1) {
    console.log(result.serverInfo.name + ' ' + result.serverInfo.version)
    send({ method: 'notifications/initialized' })
    send({ id: 2, method: 'tools/list' })
  } else if (id === 2) {
    for (const tool of result.tools) console.log('  ' + tool.name + ' · needs ' + (tool.inputSchema.required ?? ['paths or directory']).join(', '))
    helper.stdin.end()
  }
}
