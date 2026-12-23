// One article as a page and as Markdown. The article opted in with data-article-body on its text.
const site = process.env.LIBRETTO_SITE_URL
const show = async (what, path, headers = {}) => {
  const answer = await fetch(site + path, { headers, redirect: 'manual' })
  const body = await answer.text()
  console.log('\n' + what + ' · ' + answer.status, answer.headers.get('content-type'))
  return body
}
const html = await show('The page', '/en/voices-in-the-air')
console.log(html.match(/<h1[^>]*>.*?<\/h1>/s)[0].replace(/ (class|data-[\w-]+|id)="[^"]*"/g, ''))
console.log(await show('Markdown', '/en/voices-in-the-air.md'))
console.log((await show('The same address, asking for Markdown', '/en/voices-in-the-air', { Accept: 'text/markdown' })).split('\n')[0])
await show('A page that did not opt in, as Markdown', '/en/opening-hours.md')
await show('The members’ page', '/en/singers-area')
await show('The draft page', '/en/internal-notes')
