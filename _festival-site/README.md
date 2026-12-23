# The festival site the examples share

`make.mjs` makes Canto, an invented choral festival, as a new test site in Italian and English and publishes it. The other files are helpers: `libretto.mjs` connects to the Libretto MCP server, `festival.mjs` holds the content, `new-date.mjs` the change from 12 to 13 June. `person.mjs` and `public-delivery.mjs` do on a test installation what a person does in Settings.

## Keep the examples working

- Innesti Digital runs these checks on a disposable Libretto, where the site is made and `verify.mjs --hosted` runs. Add names to run only some, and `--update` to record new results.
- Run them after a change to the tools, to public delivery or to a package version. Read the difference before you keep a new result.
- A new authoring tool without an example fails the run.
