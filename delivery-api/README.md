# Read published content over HTTP: the public delivery API

The same festival programme, with plain HTTP requests and no package: the specification, a list in parts, one event, a repeated read that downloads nothing new, and the answer after the approval is withdrawn.

- **For**: developers who work in another language, or prefer no package.
- **Skip it if**: you write JavaScript. The [client](../client/with-a-site/) does this for you.
- **You need**: Node.js 22.13 or later for these scripts. Limited availability: Libretto turns public delivery on site by site, on request. To ask for it, write to [info@innestidigital.it](mailto:info@innestidigital.it) with your site's address. Then an administrator approves what to share in **Settings › Public delivery**.
- **Tested with**: a Libretto installation for tests. Make the test site as the [hosted MCP example](../hosted-mcp/#before-you-start) says.

The full reference is at [librettocms.com/api/v1/reference](https://librettocms.com/api/v1/reference), and the specification at [librettocms.com/api/v1/openapi.json](https://librettocms.com/api/v1/openapi.json).

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Approve

On your site a person does this in Settings, looks at the preview and copies the installation ID. On a test installation this script does it:

<!-- step:approve -->
```sh
node ../_festival-site/public-delivery.mjs approve > installation.txt
```
<!-- /step -->

## Read

<!-- step:read -->
```sh
node read.mjs "$(cat installation.txt)"
```

Expected result:

```text
OpenAPI 3.1.0, 12 addresses
List 200: Open choir, Opening night · more to read
List 200: Voices on the water · the end
Event 200: Open choir · /en/programme/open-choir
Asked again with its ETag: 304
The draft event: 404
A page that was not approved: 404
The site’s address instead of the installation ID: 404
```
<!-- /step -->

`304` means that nothing changed: keep the copy you have. A list gives a `nextCursor` while there is more to read; send it back as it is, with the same language.

## Withdraw

<!-- step:withdraw -->
```sh
node ../_festival-site/public-delivery.mjs withdraw
node withdrawn.mjs "$(cat installation.txt)"
```

Expected result:

```text
404 not_found
```
<!-- /step -->

## If a read fails

`409 stale_cursor` means that the site changed while you were reading a list: start it again. `429` tells you in `Retry-After` how many seconds to wait. The limit is 60 requests a minute from one address.

## Clean up

<!-- step:clean -->
```sh
rm -r installation.txt install.log ../_festival-site/node_modules
```
<!-- /step -->
