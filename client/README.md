# Read published content: @librettocms/client

You get the festival's published programme inside your own app, in both languages, with the list, the detail and the changes handled for you. This example runs offline: a small stand-in answers in place of the server.

- **For**: developers with a second app, such as a mobile app or a screen in the foyer, that should show what editors publish in Libretto.
- **Skip it if**: Libretto already serves your website and you have no other app.
- **You need**: Node.js 22.13 or later, macOS or Linux. No account for this example.
- **For a real site**: limited availability. Libretto turns Public delivery on site by site, on request. To ask for it, write to [info@innestidigital.it](mailto:info@innestidigital.it) with your site's address. Then an administrator approves what the site shares. Installing the client gives no access.
- **Tested with**: `@librettocms/client` 0.2.1, TypeScript 5.9.3.

> On npm, `@libretto/client` belongs to another project. The right name is `@librettocms/client`.

## Install

Run each block from this folder.

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund
npm ls @librettocms/client | tail -n +2
```
<!-- /step -->

## JavaScript

[programme.mjs](programme.mjs) lists the events two at a time, opens one, asks again when nothing changed, then sees the new date and the withdrawal.

<!-- step:javascript -->
```sh
node programme.mjs
```

Expected result:

```text

en
  Opening night · 12 June, 21:00 · Voices in the air
  Lagoon Choir · 14 June, 19:30 · Songs from the lagoon
  Open rehearsal · 15 June, 11:00 · Free entry

it
  Serata inaugurale · 12 giugno, ore 21 · Voci in aria
  Coro della Laguna · 14 giugno, ore 19.30 · Canti della laguna
  Prova aperta · 15 giugno, ore 11 · Ingresso libero

One event in full
  Four choirs open the festival in the courtyard. Doors at 20:15.

Ask again, nothing changed
  304

The editor publishes the new date
  200 13 June, 21:00 · Voices in the air

The administrator withdraws the programme
  404 not_found
```
<!-- /step -->

- **304** means your copy is still good: keep using it.
- **404** can mean the page is gone or that access was withdrawn. Stop showing the copy you kept.

## TypeScript

[page.ts](page.ts) uses the same calls, with types, to write one small page per language. Open `programme.en.html` in a browser and use the link to change language.

<!-- step:typescript -->
```sh
npx tsc
node build/page.js
cat programme.en.html programme.it.html
```

Expected result:

```text
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Canto festival programme</title>
<body>
  <a href="programme.it.html" lang="it">Italiano</a>
  <h1>Canto festival programme</h1>
  <ul>
    <li><strong>Opening night</strong> 12 June, 21:00 · Voices in the air</li>
    <li><strong>Lagoon Choir</strong> 14 June, 19:30 · Songs from the lagoon</li>
    <li><strong>Open rehearsal</strong> 15 June, 11:00 · Free entry</li>
  </ul>
</body>
</html>
<!doctype html>
<html lang="it">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Programma del festival Canto</title>
<body>
  <a href="programme.en.html" lang="en">English</a>
  <h1>Programma del festival Canto</h1>
  <ul>
    <li><strong>Serata inaugurale</strong> 12 giugno, ore 21 · Voci in aria</li>
    <li><strong>Coro della Laguna</strong> 14 giugno, ore 19.30 · Canti della laguna</li>
    <li><strong>Prova aperta</strong> 15 giugno, ore 11 · Ingresso libero</li>
  </ul>
</body>
</html>
```
<!-- /step -->

## With your own site

Leave out the `fetch` option, and copy the **Origin for the SDK** and the **Installation ID** from **Settings › Public delivery**. This example does not prove that a real site answers, or that drafts stay out: see [the example with a site](with-a-site/).

## If the ID is refused

A site's name or its address is not the installation ID. The client stops before it sends anything.

<!-- step:wrong-id -->
```sh
node wrong-id.mjs
```

Expected result:

```text
TypeError: Invalid Libretto installationId
```
<!-- /step -->

Copy the ID again from **Settings › Public delivery**: it looks like `500a9c8b-7daa-42ec-b8e9-7487d968684c`.

## Clean up

<!-- step:clean -->
```sh
rm -rf node_modules build programme.en.html programme.it.html
```
<!-- /step -->
