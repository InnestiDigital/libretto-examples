# Edit a site with an agent: the Libretto MCP server

An agent can read a Libretto site, change its draft and show you the result. Here opening night of an invented festival, Canto, moves from 12 to 13 June. Visitors see no change until someone publishes.

- **For**: people who want an agent, or a script of their own, to edit a site.
- **Skip it if**: you are happy with the visual editor. To connect a client you already use, follow [the connection guide](https://docs.librettocms.com/start/connect-agent).
- **You need**: Node.js 22.13 or later and a Libretto account that can edit a site. One example opens a browser.
- **Tested with**: a Libretto installation for tests, not librettocms.com. The scripts use the official MCP SDK 1.32.2; no desktop client was used.

## Before you start

1. In **Account › Agents**, make a token that reaches your workspace, for 7 days.
2. Set `LIBRETTO_URL` to `https://librettocms.com` and `LIBRETTO_MCP_TOKEN` to the token.
3. Run `node ../_festival-site/make.mjs canto-test` after the installation below. It makes and publishes a new test site, then prints three `export` lines: run them.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Move opening night

The script tries the change, applies it, reads History, checks the public page and undoes it. The change itself is in [new-date.mjs](../_festival-site/new-date.mjs).

<!-- step:change-date -->
```sh
node change-date.mjs
```

Expected result:

```text
1. Sites: Canto, Coro Laguna
2. Draft now: Opening night: 12 June 2027
3. Preview before: 390 px wide
4. Dry run accepted: true · draft now: Opening night: 12 June 2027
5. Applied. Draft now: Opening night: 13 June 2027
6. History: Serata inaugurale spostata al 13 giugno
7. Visitors still read: Opening night: 12 June 2027
8. Undone. Draft now: Opening night: 12 June 2027
```
<!-- /step -->

## Sign in with the browser

Most clients use this instead of a token. You choose the site in the browser. The script then gives the access back.

<!-- step:sign-in -->
```sh
node sign-in.mjs
```

Expected result:

```text
Sign in and choose the site in your browser.
Connected. Tools: site_context, discover_operations, read_resources, apply_ops, dry_run_ops, render_preview, compare_reference, report_issue
Pages: Home, Programma, Orari di apertura, Voci in aria, Note interne, Area coristi, Manifesto
Access given back. The old token now answers 401
```
<!-- /step -->

## One example for each tool

A connection to one or more chosen sites has these eight tools. A connection to a whole workspace also has `create_site`, which makes a new site: `make.mjs` used it above.

### Where am I? `site_context`

The site, its pages and what this connection may do.

<!-- step:site-context -->
```sh
node site-context.mjs
```

Expected result:

```text
Sites: Canto, Coro Laguna
Languages: it, en
Pages: Home, Programma, Orari di apertura, Voci in aria, Note interne, Area coristi, Manifesto
Role: Administrator · may edit texts: true
Revisions to send with the next change: true
```
<!-- /step -->

### What can I change? `discover_operations`

Find a change by a plain word. Some changes are only for a person.

<!-- step:discover-operations -->
```sh
node discover-operations.mjs
```

Expected result:

```text
translation.set: Set or clear one translation: what one field of a page, or of a component definition, reads in one of the site's other languages.
site.setLocales: Set the site's languages and, per language, the languages it reads before the main one when a text is missing.
site.setMainLocale: Make another of the site's languages its main one, in one step everywhere a text lives.
publication.publish needs the confirmation: publish
mail.update allowed for an agent: false
```
<!-- /step -->

### Read the draft `read_resources`

The programme and the home page, as the draft holds them.

<!-- step:read-resources -->
```sh
node read-resources.mjs
```

Expected result:

```text
Collection programma:
  2027-06-12 Opening night (published)
  2027-06-14 Voices on the water (published)
  2027-06-15 Open choir (published)
  2027-06-15 Secret guest (draft)
Home says: Opening night: 12 June 2027
```
<!-- /step -->

### Try without saving `dry_run_ops`

See what the change would replace. Nothing is stored.

<!-- step:dry-run-ops -->
```sh
node dry-run-ops.mjs
```

Expected result:

```text
Accepted: true · dry run: true
Would replace: 2027-06-12
Would replace: Serata inaugurale: 12 giugno 2027
Would replace: Opening night: 12 June 2027
Would replace: 313b2adacab8a31d
Would replace: Serata inaugurale: 12 giugno 2027
Draft unchanged: true
```
<!-- /step -->

### Change the draft `apply_ops`

The change lands in the draft. Sent again with old revisions, it is refused. Then it is undone.

<!-- step:apply-ops -->
```sh
node apply-ops.mjs
```

Expected result:

```text
Applied: true · live site moved: false
Sent again with old revisions: stale_revision
Undone: true
```
<!-- /step -->

### See the page `render_preview`

Two pictures of the draft and an accessibility check.

<!-- step:render-preview -->
```sh
node render-preview.mjs
```

Expected result:

```text
mobile: 390 × 844 image/jpeg saved
desktop: 1440 × 900 image/jpeg saved
Audit ran: true · problems: 0
```
<!-- /step -->

### Compare with a picture `compare_reference`

The home page against a picture of itself, before and after the change.

<!-- step:compare-reference -->
```sh
node compare-reference.mjs
```

Expected result:

```text
Before the change: identical
After the change: differs
```
<!-- /step -->

### Report a problem `report_issue`

This sends a report. The script runs only against a test installation on your computer. Elsewhere, ask the person first.

<!-- step:report-issue -->
```sh
node report-issue.mjs
```

Expected result:

```text
Report: Prova: la data in Home resta al 12 giugno · open
Listed in Account › Reports: true
```
<!-- /step -->

## If a change is refused

`stale_revision` means that someone changed the same thing after you read it. Read the site again and send the change with the new revisions. `operation_forbidden` says who can do it, and where.

## Clean up

Every script undoes its own change. This removes the downloads:

<!-- step:clean -->
```sh
rm -r home-mobile.jpg home-desktop.jpg install.log ../_festival-site/node_modules
```
<!-- /step -->

Then revoke the token in **Account › Agents** and delete the test site in the admin.
