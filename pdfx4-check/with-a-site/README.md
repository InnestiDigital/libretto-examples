# Check a poster made in Libretto: pdfx4-check

Libretto builds an A3 poster as a PDF/X-4 file. You download it from the published site and check it on your computer before it goes to the printer.

- **For**: studios that make print pieces in Libretto.
- **Skip it if**: your printer checks every file for you. To check a PDF from another program, use the [first part](../).
- **You need**: Node.js 22.13 or later. Make the test site as the [hosted MCP example](../../hosted-mcp/#before-you-start) says. It includes the poster.
- **Tested with**: `pdfx4-check` 0.1.1, on a Libretto installation for tests.

<!-- step:install -->
```sh
npm install --prefix ./checker --ignore-scripts --no-audit --no-fund pdfx4-check@0.1.1 > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
```
<!-- /step -->

<!-- step:download -->
```sh
node download.mjs
```

Expected result:

```text
Libretto’s own check: 4 notes · scene.paintWithoutToken
Manifesto A3 saved · application/pdf
```
<!-- /step -->

<!-- step:check -->
```sh
./checker/node_modules/.bin/pdfx4-check manifesto.pdf
```

Expected result:

```text
PASS manifesto.pdf (FOGRA39)
```
<!-- /step -->

Libretto's notes say that the poster's green has no ink values of its own, so it was converted. Choose the inks in **Design** if the exact colour matters.

This check reads the file's structure. It does not judge colours, overprint or resolution: ask your printer for a proof.

## Clean up

<!-- step:clean -->
```sh
rm -r checker manifesto.pdf install.log ../../_festival-site/node_modules
```
<!-- /step -->
