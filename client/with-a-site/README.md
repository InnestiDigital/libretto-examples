# A tiny app that reads a published programme: @librettocms/client

A small web app shows the programme of an invented festival at `/en` and `/it`. It reads what an administrator approved, nothing else. When the approval is withdrawn, the programme disappears from the app.

- **For**: teams with a second app, a screen in the foyer or a newsletter that repeats what the site says.
- **Skip it if**: visitors only use your Libretto site. It already shows the programme.
- **You need**: Node.js 22.13 or later. Limited availability: Libretto turns public delivery on site by site, on request. To ask for it, write to [info@innestidigital.it](mailto:info@innestidigital.it) with your site's address. Then an administrator approves what to share in **Settings › Public delivery**.
- **Tested with**: `@librettocms/client` 0.2.1, on a Libretto installation for tests. To try the package without a site, use the [first part](../).

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
```
<!-- /step -->

## Run it

[try.mjs](try.mjs) approves the programme as an administrator would, starts [app.mjs](app.mjs), visits both languages and withdraws the approval. It works on a test installation only. On your site, a person approves in Settings, and the app needs two values: the origin and the installation ID shown there. Neither is a password.

<!-- step:app -->
```sh
node try.mjs
```

Expected result:

```text
/en 200 Canto festival programme · Open choir · Opening night · Voices on the water
  Draft event shown: false
/it 200 Programma del festival Canto · Coro aperto · Serata inaugurale · Voci sull’acqua
  Draft event shown: false
After the approval is withdrawn: 503 Canto festival programme · The programme is not available now.
```
<!-- /step -->

The festival also has a draft event. It never reaches the app.

## If the app finds nothing

`not_found` means that the approval was withdrawn, or that the ID is not the installation ID. The site's address and its ID in the admin do not work here. Copies that a reader already took are not deleted.

## Clean up

<!-- step:clean -->
```sh
rm -r node_modules install.log ../../_festival-site/node_modules
```
<!-- /step -->
