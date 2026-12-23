# Bring colours and spacing into Libretto: design tokens

A file of variables becomes part of a site's design system. You see the changes first, import them into the draft, export them, compare the values and undo.

- **For**: teams that keep colours and spacing in a design tool or in code.
- **Skip it if**: you set your colours in **Design** and use them only there.
- **You need**: Node.js 22.13 or later and a token that can change the design. Make the test site as the [hosted MCP example](../hosted-mcp/#before-you-start) says. Without code: **Design › Import and export** takes the same file.
- **Tested with**: a Libretto installation for tests. [festival-variables.json](festival-variables.json) has the format of a Figma variables export, but was written by hand. Nobody has exported it from Figma, and the Libretto plugin for Figma is not public.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Preview, import, export, undo

Each mode in the file, Giorno and Sera (day and evening), becomes a theme kept as a draft.

<!-- step:import -->
```sh
node import.mjs
```

Expected result:

```text
Preview: 8 changes · in the draft: 0 sets
festival-giorno.json
  colour.stage = #126b46
  colour.title = {colour.stage}
  space.stage = 24px
festival-sera.json
  colour.stage = #80359f
  colour.title = {colour.stage}
  space.stage = 32px
Themes, as drafts: giorno, sera
Live site changed: false
Undone. Sets left: 0
```
<!-- /step -->

## Compare the values

[compare.mjs](compare.mjs) works out the values from the original file and reads the exported ones.

<!-- step:compare -->
```sh
node compare.mjs
```

Expected result:

```text
Giorno · Colour/Stage: #126b46 = #126b46
Giorno · Colour/Title: {colour.stage} = {colour.stage}
Giorno · Space/Stage: 24px = 24px
Sera · Colour/Stage: #80359f = #80359f
Sera · Colour/Title: {colour.stage} = {colour.stage}
Sera · Space/Stage: 32px = 32px
All the same
```
<!-- /step -->

## What it brings over

Colours, sizes, font names, weights and links between values. Layouts, components and pictures stay in the design tool.

If a value is skipped, look at its name: Libretto takes lowercase letters, digits and hyphens. In a variables file, capital letters are turned into small ones for you.

## Clean up

<!-- step:clean -->
```sh
rm -r festival-giorno.json festival-sera.json install.log ../_festival-site/node_modules
```
<!-- /step -->
