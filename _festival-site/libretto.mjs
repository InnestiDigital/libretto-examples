// A small wrapper around the official MCP client: connect, read, dry-run and apply. Every hosted example uses it.
import { randomUUID } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
export { UnauthorizedError } from '@modelcontextprotocol/sdk/client/auth.js'
export { Client, StreamableHTTPClientTransport }

/** Libretto said no. `code` says why, `answer` is the whole refusal. */
export class Refusal extends Error {
  constructor(tool, answer) {
    super(tool + ' refused: ' + JSON.stringify(answer).slice(0, 1200))
    this.name = 'Refusal'
    this.code = answer.code
    this.answer = answer
  }
}

/** The value of an environment variable the example needs. */
export function setting(name) {
  const value = process.env[name]
  if (!value) throw new Error('Set ' + name + ' first')
  return value
}

/** A token has a number of calls a minute. Past it nothing was done, and the answer says how many seconds to wait. */
async function patientFetch(url, options) {
  const answer = await fetch(url, options)
  if (answer.status !== 429) return answer
  const { error } = await answer.json()
  await setTimeout(error.data.retryAfter * 1000)
  return patientFetch(url, options)
}

/** Connects with a token. `hosted-mcp/sign-in.mjs` shows the browser sign-in. */
export async function connect({ url = setting('LIBRETTO_URL'), token = setting('LIBRETTO_MCP_TOKEN') } = {}) {
  const client = new Client({ name: 'libretto-examples', version: '1.0.0' })
  const options = { fetch: patientFetch, requestInit: { headers: { Authorization: 'Bearer ' + token } } }
  await client.connect(new StreamableHTTPClientTransport(new URL('/api/mcp', url), options))
  return client
}

/** Calls a tool. Answers its JSON, with any picture it sent as `images`. */
export async function call(client, name, args = {}) {
  const result = await client.callTool({ name, arguments: args }, undefined, { timeout: 180_000 })
  const text = result.content.find(block => block.type === 'text')?.text
  let answer = result.structuredContent
  if (!answer) {
    try {
      answer = JSON.parse(text)
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error
      answer = { message: text }
    }
  }
  if (result.isError || answer.ok === false) throw new Refusal(name, answer)
  const images = result.content.filter(block => block.type === 'image')
  return images.length ? { ...answer, images } : answer
}

/** Works on one site: every write reads the revisions first and carries a fresh request ID. */
export function siteClient(client, siteId) {
  const batch = async (tool, operations, message, more) => {
    const { baseRevisions } = await call(client, 'site_context', { siteId, only: 'baseRevisions' })
    return call(client, tool, { siteId, requestId: randomUUID(), baseRevisions, operations, message, ...more })
  }
  return {
    siteId,
    context: () => call(client, 'site_context', { siteId }),
    call: (name, args) => call(client, name, { siteId, ...args }),
    apply: (operations, message, more) => batch('apply_ops', operations, message, more),
    dryRun: (operations, message, more) => batch('dry_run_ops', operations, message, more),
    undo: step => batch('apply_ops', [{ name: 'history.undo', input: { step } }], 'Undo the example'),
    async read(path) {
      const uri = 'libretto://site/' + siteId + '/' + path
      const answer = await call(client, 'read_resources', { uris: [uri] })
      return answer.resources[uri]
    },
  }
}

/** Opens the site named by LIBRETTO_SITE_ID with the token in LIBRETTO_MCP_TOKEN, runs `work`, and closes the connection. */
export async function withSite(work) {
  const client = await connect()
  try {
    return await work(siteClient(client, setting('LIBRETTO_SITE_ID')), client)
  } finally {
    await client.close()
  }
}

/** The ID of the page with this address. */
export async function pageAt(site, slug) {
  const { pages } = await site.context()
  const page = pages.find(entry => entry.slug === slug)
  if (!page) throw new Error('The site has no page at ' + slug)
  return page.id
}

/** The words a visitor reads now, without tags. */
export async function visitorReads(url) {
  const answer = await fetch(url)
  if (!answer.ok) throw new Error(url + ' answered ' + answer.status)
  const html = (await answer.text()).replace(/<(script|style|head)\b[\s\S]*?<\/\1>/g, '')
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
}
