# What each of the seven skills does on a site

One prompt for each skill, the state it starts from and what you should see at the end. The outputs come from [workflows.mjs](workflows.mjs), which follows the steps in each skill's instructions with the same Libretto tools.

- **For**: people who installed the skills and want to try them on a test site.
- **Skip it if**: you have not installed them yet. Start from the [first part](../).
- **You need**: an agent with the skills and a connection to Libretto. For the script, Node.js 22.13 or later. Make the test site as the [hosted MCP example](../../hosted-mcp/#before-you-start) says. The brief also needs a second, empty site called Coro Laguna.
- **Tested with**: the instructions at commit `09cd141`, on a Libretto installation for tests. **No agent ran these prompts yet**: your agent's words and choices will differ.

<!-- step:install -->
```sh
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Start a new site `libretto-site-brief`

- **Start**: A new, empty site: Coro Laguna.
- **Ask**: Help me start the site of the Coro Laguna choir. Ask me what you need first.
- **You get**: The answers are in Settings › Brief and the site has the look you chose.

<!-- step:site-brief -->
```sh
node workflows.mjs libretto-site-brief
```

Expected result:

```text
Building before the brief: brief.incomplete
Still to ask: brief.purpose, brief.audience, brief.tone, brief.look, brief.reference, brief.logo
Still to ask: brief.look, brief.reference, brief.logo
Still to ask: nothing
Fonts added: Fraunces, Nunito Sans · look applied: true
Building now: true
```
<!-- /step -->

## Change a colour everywhere `libretto-design-system`

- **Start**: Canto, published, with its main colour almost black.
- **Ask**: Make the main colour of the Canto site the green of the poster, #126b46, everywhere. Check that texts stay readable.
- **You get**: The colour changes once, in Design, and the contrast check finds nothing new.

<!-- step:design-system -->
```sh
node workflows.mjs libretto-design-system
```

Expected result:

```text
Main colour: #111214
Now: #126b46 · new contrast problems: 0
Undone: #111214
```
<!-- /step -->

## Change a date `libretto-editing`

- **Start**: Canto, with opening night on 12 June.
- **Ask**: Move opening night to 13 June on the home page, in both languages, and in the programme. Leave it in the draft.
- **You get**: One step in History changes the three dates. Visitors still read 12 June.

<!-- step:editing -->
```sh
node workflows.mjs libretto-editing
```

Expected result:

```text
Read back: Serata inaugurale: 13 giugno 2027 · Opening night: 13 June 2027
Programme: 2027-06-13
One step in History: Serata inaugurale spostata al 13 giugno
Visitors read: Opening night: 12 June 2027
Undone: true
```
<!-- /step -->

## Look before and after `libretto-visual-check`

- **Start**: Canto, before a longer title.
- **Ask**: Change the home title to “Canto, voices in the air” and show me before and after, on a phone and on a computer.
- **You get**: Four pictures, and a note on what changed.

<!-- step:visual-check -->
```sh
node workflows.mjs libretto-visual-check
```

Expected result:

```text
desktop 1440 px · picture changed: true
mobile 390 px · picture changed: true
Accessibility problems on a phone: 0
Undone, same pictures as before: true
```
<!-- /step -->

## Hand a job to a person `libretto-admin-browser`

- **Start**: Canto. The agent may not change the email settings.
- **Ask**: Set up the email of the Canto site.
- **You get**: The agent explains that this is yours to do and opens Settings › Email.

<!-- step:admin-browser -->
```sh
node workflows.mjs libretto-admin-browser
```

Expected result:

```text
The agent is refused: operation_forbidden · place: settings.email
Same link as in the site’s own list: true
Opened: Settings · Canto · Libretto
```
<!-- /step -->

## Review before publishing `libretto-publish`

- **Start**: Canto, with one change waiting in the draft.
- **Ask**: Is the Canto site ready to publish? Tell me what would go live and wait for my go.
- **You get**: A list of what would go live and a question. Nothing is published.

<!-- step:publish -->
```sh
node workflows.mjs libretto-publish
```

Expected result:

```text
Live now: true · changes waiting: true
Pages kept off the site: Note interne
New problems found by Checks: 0
Dry run of the publication: accepted
The agent asks: “Pubblico queste modifiche adesso?” and stops.
Live version unchanged: true
```
<!-- /step -->

## Report a problem `libretto-report-issue`

- **Start**: Canto, on a test installation.
- **Ask**: The preview shows an old date. Report it to the Libretto team, after I have read the text.
- **You get**: One report in Account › Reports, with steps, what you expected and what happened.

<!-- step:report-issue -->
```sh
node workflows.mjs libretto-report-issue
```

Expected result:

```text
Reported before: no
In Account › Reports: Prova: l’anteprima mostra la data vecchia · open · steps, expected and actual: true
```
<!-- /step -->

## If the agent does something else

Name the skill in your request, for example “use libretto-publish”. If the Libretto tools are missing, reconnect and sign in again.

## Clean up

Every script undoes its own change, except the brief and the report.

<!-- step:clean -->
```sh
rm -r install.log ../../_festival-site/node_modules
```
<!-- /step -->
