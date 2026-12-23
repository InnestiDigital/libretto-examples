# Upload files to a test site: @librettocms/files-mcp

The helper sends a picture, a small folder, a font and a design file to a Libretto site. The picture goes on the draft home page with its description in two languages. At the end everything is taken out.

- **For**: people whose agent has to use files on their computer.
- **Skip it if**: you are happy to upload in **Media**. The [first part](../) shows the installation alone.
- **You need**: Node.js 22.13 or later and an administrator's token, because only an administrator adds fonts. Make the test site as the [hosted MCP example](../../hosted-mcp/#before-you-start) says.
- **Tested with**: the version printed below, on a Libretto installation for tests. The Claude Code plugin contains the same helper; the plugin itself was not run on a site.

## Install and check the connection

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
npx libretto-files --version
```

Expected result:

```text
1.2.4
```
<!-- /step -->

<!-- step:doctor -->
```sh
npx libretto-files --doctor | grep -v -e Node.js -e 'value hidden'
```

Expected result:

```text
PASS  LIBRETTO_URL: <LIBRETTO_URL>/api/mcp
PASS  initialize: connected to <LIBRETTO_URL>/api/mcp
PASS  site_context: token reaches 2 sites (pass siteId on tool calls)
```
<!-- /step -->

## Upload, place, replace, remove

[upload.mjs](upload.mjs) asks the helper, as an assistant would. The placing and the removal use the Libretto MCP server.

<!-- step:upload -->
```sh
node upload.mjs
```

Expected result:

```text
1. Picture in Media: cori.jpg
2. In the draft, Italian: true · English: true
   Visitors see it: false
3. Replacing it after someone else changed it: stale_revision
   After reading again: replaced
4. Folder: 2 uploaded
   Sent again: 2 skipped, already in Media
5. Font in Design: true
6. Design file: imported · colour in the design system: true
7. Removed. Files left: 0 · font left: false · colour left: false
```
<!-- /step -->

| File | Where it goes |
| --- | --- |
| [cori.jpg](cori.jpg), [foto/](foto/) | **Media** |
| [DMMono-Regular.woff2](DMMono-Regular.woff2) | the site's fonts, in **Design** |
| [festival.tokens.json](festival.tokens.json) | the design system, in the draft |

## If a replacement is refused

`stale_revision` means that someone changed that file after you read the site. Look at it again before you replace it. If you send no revisions, the helper cannot tell: it warns you and goes ahead.

## Clean up

<!-- step:clean -->
```sh
rm -r node_modules install.log ../../_festival-site/node_modules
```
<!-- /step -->

The font is DM Mono, under the [SIL Open Font License](DMMono-LICENSE.txt). The pictures were drawn for this example.
