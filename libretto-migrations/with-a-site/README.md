# Preview pages from another CMS on a test site: libretto-migrations

Three small exports, from WordPress, Webflow and Sanity, become draft pages on a test site. Each plan is tried first, then written, looked at and undone.

- **For**: people moving texts to Libretto who want to see them in place.
- **Skip it if**: you have a few pages. Copying them is quicker. To see the plans alone, use the [first part](../).
- **You need**: Node.js 22.13 or later, `curl` and `shasum`. Make the test site as the [hosted MCP example](../../hosted-mcp/#before-you-start) says.
- **Tested with**: `libretto-migrations` 0.1.0, on a Libretto installation for tests. The exports are small files written for the example, not taken from the three services.

<!-- step:install -->
```sh
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

<!-- step:download -->
```sh
mkdir converter
cd converter
curl -fsSLO https://github.com/InnestiDigital/libretto-migrations/releases/download/v0.1.0/libretto-draft-converter-0.1.0.tar.gz
curl -fsSLO https://github.com/InnestiDigital/libretto-migrations/releases/download/v0.1.0/SHA256SUMS
shasum -a 256 -c SHA256SUMS
tar xzf libretto-draft-converter-0.1.0.tar.gz
```

Expected result:

```text
libretto-draft-converter-0.1.0.tar.gz: OK
```
<!-- /step -->

[review.mjs](review.mjs) writes down the site's pages and revision, because the converter refuses an address already taken. [preview.mjs](preview.mjs) sends the plan. On a real site, stop after the dry run and ask.

## WordPress

<!-- step:wordpress -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp wordpress.json "$LIBRETTO_SITE_ID" canto-wordpress it review.json > plan.json
node preview.mjs plan.json
```

Expected result:

```text
dry_run_ops: accepted
Draft /apertura-il-13-giugno · 3 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## Webflow

<!-- step:webflow -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow.csv "$LIBRETTO_SITE_ID" canto-webflow it review.json > plan.json
node preview.mjs plan.json
```

Expected result:

```text
dry_run_ops: accepted
Draft /coro-della-laguna · 3 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## Sanity

<!-- step:sanity -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs sanity sanity.ndjson "$LIBRETTO_SITE_ID" canto-sanity it review.json > plan.json
node preview.mjs plan.json
```

Expected result:

```text
dry_run_ops: accepted
Draft /serata-inaugurale · 3 texts · seen at 390 px
  Visitors are answered 404
Draft /prova-aperta · 2 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## What is left to do

The plan brings titles, addresses and paragraphs. Layout, pictures, links, other languages and redirects from the old addresses are separate work.

If you see `stale_revision`, the site changed after the review: write the review and the plan again.

## Clean up

<!-- step:clean -->
```sh
rm -r converter review.json plan.json install.log ../../_festival-site/node_modules
```
<!-- /step -->
