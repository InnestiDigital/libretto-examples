# Check a print PDF: pdfx4-check

You find out, before you send the festival poster to the printer, whether the file has mistakes such as a missing font, a wrong page box or damaged metadata. The check reads the file on your computer and changes nothing.

- **For**: whoever sends a CMYK PDF exported from Libretto to a printer.
- **Skip it if**: your printer checks every file and tells you what to fix.
- **You need**: Node.js 22.13 or later, macOS or Linux. No account.
- **Tested with**: `pdfx4-check` 0.1.1.

**A pass is not a print approval.** The tool checks 14 points of the file's structure. It does not judge colours, image quality or whether the file meets the whole PDF/X-4 standard. Ask your printer for a preflight.

## Install

Run each block from this folder.

<!-- step:install -->
```sh
npm install --prefix ./checker --ignore-scripts --no-audit --no-fund pdfx4-check@0.1.1
```
<!-- /step -->

## A good poster

`canto-poster.pdf` is an A3 poster exported from Libretto, for the opening on 13 June.

<!-- step:valid -->
```sh
./checker/node_modules/.bin/pdfx4-check canto-poster.pdf
```

Expected result:

```text
PASS canto-poster.pdf (FOGRA39)
```
<!-- /step -->

The same answer for a script:

<!-- step:valid-json -->
```sh
./checker/node_modules/.bin/pdfx4-check --json canto-poster.pdf
```

Expected result:

```text
{"file":"canto-poster.pdf","intent":"FOGRA39","ok":true,"findings":[]}
```
<!-- /step -->

## A faulty poster

[break-poster.mjs](break-poster.mjs) makes a copy with two real mistakes: the cut line falls outside the bleed, and the dash in the title became an invisible control character.

<!-- step:break -->
```sh
node break-poster.mjs
```

Expected result:

```text
Wrote canto-poster-faulty.pdf
```
<!-- /step -->

<!-- step:faulty -->
```sh
./checker/node_modules/.bin/pdfx4-check canto-poster-faulty.pdf
```

Expected result:

```text
FAIL canto-poster-faulty.pdf (FOGRA39)
pdfx.xmpMetadata  The metadata stream contains a character forbidden by XML 1.0
pdfx.pageBoxes  page must define nested TrimBox <= BleedBox <= MediaBox
```

Exit code: 1.
<!-- /step -->

<!-- step:faulty-json -->
```sh
./checker/node_modules/.bin/pdfx4-check --json canto-poster-faulty.pdf
```

Expected result:

```text
{"file":"canto-poster-faulty.pdf","intent":"FOGRA39","ok":false,"findings":[{"ruleId":"pdfx.xmpMetadata","severity":"error","message":"The metadata stream contains a character forbidden by XML 1.0"},{"ruleId":"pdfx.pageBoxes","severity":"error","message":"page must define nested TrimBox <= BleedBox <= MediaBox"}]}
```

Exit code: 1.
<!-- /step -->

Fix the poster where it was made and export it again. Do not edit the PDF.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Every check passed |
| 1 | The file was read and has at least one problem |
| 2 | The file could not be checked: wrong name, wrong option, encrypted or unreadable |

<!-- step:missing -->
```sh
./checker/node_modules/.bin/pdfx4-check --json poster.pdf
```

Expected result:

```text
{"ok":false,"error":{"code":"input","message":"Cannot read poster.pdf"}}
```

Exit code: 2.
<!-- /step -->

## If a good file fails

The usual cause is the printing condition. The tool expects FOGRA39, and your printer may ask for another one.

<!-- step:wrong-intent -->
```sh
./checker/node_modules/.bin/pdfx4-check --intent FOGRA51 canto-poster.pdf
```

Expected result:

```text
FAIL canto-poster.pdf (FOGRA51)
pdfx.outputIntent  OutputConditionIdentifier "FOGRA39" does not match profile "FOGRA51"
```

Exit code: 1.
<!-- /step -->

Use the name your printer gave you. If the file has a different one, export it again with the right profile: `--intent` changes what is expected, not the PDF.

## Clean up

<!-- step:clean -->
```sh
rm -rf checker canto-poster-faulty.pdf
```
<!-- /step -->
