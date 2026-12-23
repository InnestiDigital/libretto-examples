// Connects with a browser sign-in (OAuth) instead of a token, as an MCP client does, with the official MCP SDK.
// It opens the browser, waits for your answer on this computer, reads the site, then gives the access back.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { Client, StreamableHTTPClientTransport, UnauthorizedError } from '../_festival-site/libretto.mjs'

const url = process.env.LIBRETTO_URL ?? 'https://librettocms.com'
const callback = createServer()
callback.listen(0, '127.0.0.1')
await once(callback, 'listening')
const redirectUrl = 'http://127.0.0.1:' + callback.address().port + '/callback'
const saved = {}
const authProvider = {
  redirectUrl,
  clientMetadata: { client_name: 'Libretto example', redirect_uris: [redirectUrl], grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none' },
  state: () => 'canto',
  clientInformation: () => saved.client,
  saveClientInformation: client => { saved.client = client },
  tokens: () => saved.tokens,
  saveTokens: tokens => { saved.tokens = tokens },
  codeVerifier: () => saved.verifier,
  saveCodeVerifier: verifier => { saved.verifier = verifier },
  redirectToAuthorization(address) {
    const opener = process.env.EXAMPLE_BROWSER ?? (process.platform === 'darwin' ? 'open' : 'xdg-open')
    spawn(opener, [address.href], { stdio: ['ignore', 'ignore', 'inherit'] })
    console.log('Sign in and choose the site in your browser.')
  },
}
const transport = () => new StreamableHTTPClientTransport(new URL('/api/mcp', url), { authProvider })
const client = () => new Client({ name: 'libretto-example', version: '1.0.0' })

const first = transport()
const minutes = 3
const arrives = once(callback, 'request', { signal: AbortSignal.timeout(minutes * 60_000) })
try {
  await client().connect(first)
  throw new Error('Expected to be asked to sign in')
} catch (error) {
  if (!(error instanceof UnauthorizedError)) throw error
}
const [request, response] = await arrives
const answer = new URL(request.url, redirectUrl).searchParams
response.end('You can close this window. / Puoi chiudere questa finestra.')
callback.close()
if (answer.get('state') !== 'canto' || !answer.get('code')) throw new Error('No access: ' + (answer.get('error') ?? 'unexpected answer'))
await first.finishAuth(answer.get('code'))

const session = client()
await session.connect(transport())
const { tools } = await session.listTools()
console.log('Connected. Tools:', tools.map(tool => tool.name).join(', '))
const context = await session.callTool({ name: 'site_context', arguments: {} })
console.log('Pages:', JSON.parse(context.content[0].text).pages.map(page => page.name).join(', '))
await session.close()

const { revocation_endpoint: revoke } = await (await fetch(url + '/.well-known/oauth-authorization-server')).json()
await fetch(revoke, { method: 'POST', body: new URLSearchParams({ token: saved.tokens.refresh_token, client_id: saved.client.client_id }) })
const after = await fetch(url + '/api/mcp', { method: 'POST', headers: { Authorization: 'Bearer ' + saved.tokens.access_token, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' })
console.log('Access given back. The old token now answers', after.status)
