# Libretto examples

Small, complete examples of Libretto's developer tools, all about one invented choral festival, Canto. Each folder works alone: it holds its own files, the commands to run, the output they gave and how to clean up.

[Leggi in italiano](README.it.md)

| I want to | Example |
| --- | --- |
| Connect my coding client | [create-librettocms](create-librettocms/) |
| Install everything for Claude Code | [claude-code-plugin](claude-code-plugin/) |
| Let my agent upload local files | [files-mcp](files-mcp/) |
| Give my agent written instructions | [agent-skills](agent-skills/) |
| Show published content in my own app | [client](client/) |
| Check a poster before printing | [pdfx4-check](pdfx4-check/) |
| Bring texts from another CMS | [libretto-migrations](libretto-migrations/) |
| Compare costs with Sanity | [libretto-sanity-savings-audit](libretto-sanity-savings-audit/) |

If you edit your site in Libretto and are happy with that, you need none of these.

## Check them all

You need Node.js 22.20 or later, git, Python 3 and `curl`, and a network connection for the downloads. Tested on Linux; not yet on macOS.

```sh
node verify.mjs
```

Add names to run only some, for example `node verify.mjs client pdfx4-check`. Every command on the pages runs in a temporary copy, with an empty home folder and none of your tokens. The check fails if an output, an exit code or a page changes, or if the clean-up leaves something behind. No example signs in, uploads or publishes.

## Update an example

1. Change the version in the commands, in `example.json` and in both pages.
2. Run `node verify.mjs <name> --update`. It records the new output and rewrites the blocks between `<!-- step:... -->` and `<!-- /step -->`.
3. Read the difference, then run `node verify.mjs <name>`.

The recorded results come from Linux.

[MIT licence](LICENSE) · Innesti Digital. The poster uses Bricolage Grotesque and Hanken Grotesk.
