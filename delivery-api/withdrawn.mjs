// After the approval is withdrawn, the same list answers 404, even to a reader that holds an earlier copy.
const [installationId] = process.argv.slice(2)
const answer = await fetch(process.env.LIBRETTO_URL + '/api/v1/installations/' + installationId + '/collections/programme/items?locale=en', { headers: { 'If-None-Match': '"an-earlier-copy"' } })
console.log(answer.status, (await answer.json()).error.code)
