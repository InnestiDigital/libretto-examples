# Move from WordPress, Webflow or Sanity: libretto-migrations

You get a plan for new draft pages from the texts of your old site: one page per record, with its title, address and paragraphs. The converter works offline and never connects to a site.

- **For**: whoever moves news, artist profiles or simple pages to Libretto and wants to read the result before anything is created.
- **Skip it if**: you have a handful of pages. Copying them by hand is quicker.
- **You need**: Node.js 22.13 or later, macOS or Linux. Python 3 for WordPress XML files only. No account.
- **Tested with**: `libretto-migrations` 0.1.0, from GitHub. It is not on npm.

**Still to do by hand**: layout, images, links, translations and redirects from the old addresses.

## Download

Run each block from this folder. The third line checks that the download is the published one.

<!-- step:download -->
```sh
mkdir converter plans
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

`review.en.json` and `review.it.json` describe an invented site that already has a home and a programme page. For your own site, the converter's guide explains how to fill one in.

## WordPress

From the JSON of the REST API:

<!-- step:wordpress -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp wordpress.json canto-practice-site canto-news en review.en.json > plans/wordpress.json
node show-plan.mjs plans/wordpress.json
```

Expected result:

```text
plans/wordpress.json · dry_run_ops · 2 pages
  /opening-night-moves-to-13-june · draft
    h1  Opening night moves to 13 June
    p  The opening concert now takes place on 13 June at 21:00.
    p  Tickets for 12 June remain valid – bring them along.
  /how-to-get-there · draft
    h1  How to get there
    p  Take the vaporetto to the Arsenale stop.
```
<!-- /step -->

From an XML export:

<!-- step:wordpress-xml -->
```sh
python3 converter/libretto-draft-converter-0.1.0/tools/migrations/wp-export.py wordpress.xml > plans/from-xml.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp plans/from-xml.json canto-practice-site canto-news en review.en.json > plans/wordpress-xml.json
node show-plan.mjs plans/wordpress-xml.json
```

Expected result:

```text
plans/wordpress-xml.json · dry_run_ops · 1 page
  /volunteers-wanted · draft
    h1  Volunteers wanted
    p  Help us welcome the choirs.
    p  Write to the box office by 1 June.
```
<!-- /step -->

## Webflow

<!-- step:webflow -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow.csv canto-practice-site canto-choirs en review.en.json > plans/webflow.json
node show-plan.mjs plans/webflow.json
```

Expected result:

```text
plans/webflow.json · dry_run_ops · 2 pages
  /lagoon-choir · draft
    h1  Lagoon Choir
    p  Forty voices from the islands.
    p  They sing "Barcarola" without instruments.
  /coro-aurora · draft
    h1  Coro Aurora, Trieste
    p  A youth choir founded by two music teachers.
```
<!-- /step -->

## Sanity

These records are in Italian, so the plan uses the Italian site description.

<!-- step:sanity -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs sanity sanity.ndjson canto-practice-site canto-programma it review.it.json > plans/sanity.json
node show-plan.mjs plans/sanity.json
```

Expected result:

```text
plans/sanity.json · dry_run_ops · 2 pages
  /serata-inaugurale · draft
    h1  Serata inaugurale
    p  Il festival si apre il 13 giugno alle 21.
    p  Quattro cori cantano nel cortile.
  /prova-aperta · draft
    h1  Prova aperta
    p  Vieni a cantare con noi il 15 giugno.
```
<!-- /step -->

[show-plan.mjs](show-plan.mjs) prints a plan in short. The plan itself is a request named `dry_run_ops`: sent to a real site by a connected agent, it checks the pages and saves nothing. **Never send this example's plan: its site is invented.**

<!-- step:plan -->
```sh
cat plans/sanity.json
```

The full output is in [expected/sanity-plan.json](expected/sanity-plan.json).
<!-- /step -->

## What it refuses

A draft or archived record stops the whole file, so nothing unpublished slips in.

<!-- step:draft -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow-draft.csv canto-practice-site canto-choirs en review.en.json
```

Expected result:

```text
Record 1: Exclude drafts and archived items
```

Exit code: 1.
<!-- /step -->

So does an address the site already uses.

<!-- step:taken -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow-taken.csv canto-practice-site canto-pages en review.en.json
```

Expected result:

```text
Record 1: This page or route already exists
```

Exit code: 1.
<!-- /step -->

Choose another address in a copy of the export and run it again.

<!-- step:fixed -->
```sh
sed 's/,programme,/,programme-archive,/' webflow-taken.csv > plans/renamed.csv
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow plans/renamed.csv canto-practice-site canto-pages en review.en.json > plans/renamed.json
node show-plan.mjs plans/renamed.json
```

Expected result:

```text
plans/renamed.json · dry_run_ops · 1 page
  /programme-archive · draft
    h1  Programme
    p  Three evenings of choral music.
```
<!-- /step -->

Text with formatting, links or shortcodes is refused too. Turn it into plain paragraphs first.

## Clean up

<!-- step:clean -->
```sh
rm -rf converter plans
```
<!-- /step -->
