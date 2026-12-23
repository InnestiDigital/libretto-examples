// With public reading off, the address answers 404.
const answer = await fetch(process.env.LIBRETTO_URL + '/api/site-mcp/' + process.env.LIBRETTO_SITE_SLUG, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
  body: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}',
})
console.log('Agents are answered', answer.status)
