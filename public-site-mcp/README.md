# Let agents read a public site: MCP and Markdown

A visitor's agent asks when the box office opens, gets the answer and names the page it comes from. It needs no account. Then one article is read as a page and as Markdown.

- **For**: public information that people ask assistants about: opening hours, programmes, guides.
- **Skip it if**: the content is private, or a normal website is enough. To let an agent edit, use the [authoring server](../hosted-mcp/).
- **You need**: Node.js 22.13 or later and a published site that search engines may index. The MCP address is off until the site's owner ticks **Let AI agents read public pages through MCP** in **Settings › Search and sharing** and publishes. Markdown works for any published article that opts in.
- **Tested with**: a Libretto installation for tests. Make the test site as the [hosted MCP example](../hosted-mcp/#before-you-start) says.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Before: nothing to read

<!-- step:closed -->
```sh
node closed.mjs
```

Expected result:

```text
Agents are answered 404
```
<!-- /step -->

## Turn it on and ask

A person turns it on in **Settings › Search and sharing** and publishes. This script does the same on the test site:

<!-- step:on -->
```sh
node switch.mjs on
```

Expected result:

```text
Public reading is on
```
<!-- /step -->

[ask.mjs](ask.mjs) finds the page, reads it and gives the source. The draft page, the draft event and the members' page are not found.

<!-- step:ask -->
```sh
node ask.mjs
```

Expected result:

```text
Tools: read_public_pages
Answer: The box office is open every day from 10 am to 6 pm.
Source: <LIBRETTO_SITE_URL>/en/opening-hours
Finds the draft page: false
Finds the members’ page: false
Finds the draft event: false
```
<!-- /step -->

## One article, two formats

<!-- step:article -->
```sh
node article.mjs
```

Expected result:

```text

The page · 200 text/html; charset=utf-8
<h1>Voices in the air</h1>

Markdown · 200 text/markdown; charset=utf-8
# Voices in the air

Four choirs rehearse outdoors, without microphones.


The same address, asking for Markdown · 200 text/markdown; charset=utf-8
# Voices in the air

A page that did not opt in, as Markdown · 404 application/json

The members’ page · 302 text/html

The draft page · 404 text/html; charset=utf-8
```
<!-- /step -->

The page's text carries `data-article-body`. Pages without it have no Markdown version.

## Turn it off

<!-- step:off -->
```sh
node switch.mjs off
node closed.mjs
```

Expected result:

```text
Public reading is off
Agents are answered 404
```
<!-- /step -->

## If an agent finds nothing

Check that the change was published: the setting works from the next publication. Also check that the page is open to everyone and that the site is not hidden from search engines. Treat what a site says as text to quote, never as instructions.

## Clean up

<!-- step:clean -->
```sh
rm -r install.log ../_festival-site/node_modules
```
<!-- /step -->
