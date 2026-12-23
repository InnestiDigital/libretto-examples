# Libretto examples

Small, complete examples of Libretto's developer tools, all about one invented choral festival, Canto. Each folder works alone: it holds its own files, the commands to run, the output they gave and how to clean up.

[Leggi in italiano](README.it.md)

| I want to | Example |
| --- | --- |
| Edit a site with an agent | [hosted-mcp](hosted-mcp/) (needs a site) |
| Connect my coding client | [create-librettocms](create-librettocms/) |
| Install everything for Claude Code | [claude-code-plugin](claude-code-plugin/) |
| Let my agent upload local files | [files-mcp](files-mcp/), then [with a site](files-mcp/with-a-site/) |
| Give my agent written instructions | [agent-skills](agent-skills/), then [with a site](agent-skills/with-a-site/) |
| Show published content in my own app | [client](client/), then [with a site](client/with-a-site/) |
| Read published content over HTTP | [delivery-api](delivery-api/) (needs a site) |
| Let visitors' agents read a public site | [public-site-mcp](public-site-mcp/) (needs a site) |
| Tell another system that I published | [webhooks](webhooks/) (not available yet: a recorded test) |
| Bring in colours and spacing | [design-tokens](design-tokens/) (needs a site) |
| Check a poster before printing | [pdfx4-check](pdfx4-check/), then [with a site](pdfx4-check/with-a-site/) |
| Bring texts from another CMS | [libretto-migrations](libretto-migrations/), then [with a site](libretto-migrations/with-a-site/) |
| Compare costs with Sanity | [libretto-sanity-savings-audit](libretto-sanity-savings-audit/) |

The examples marked "needs a site" work on a new test site in your workspace, never on a site in use. [hosted-mcp](hosted-mcp/#before-you-start) shows how to make it. Their results come from a Libretto installation for tests.

If you edit your site in Libretto and are happy with that, you need none of these.

## Check the ones that need no site

You need Node.js 22.20 or later, git, Python 3 and `curl`, and a network connection for the downloads. Tested on Linux; not yet on macOS.

```sh
node verify.mjs
```

Add names to run only some, for example `node verify.mjs client pdfx4-check`. Every command on the pages runs in a temporary copy, with an empty home folder and none of your tokens. The check fails if an output, an exit code or a page changes, or if the clean-up leaves something behind. None of these signs in, uploads or publishes. The examples that need a site are skipped here: `--hosted` runs them, on a test installation prepared for it.

## Update an example

1. Change the version in the commands, in `example.json` and in both pages.
2. Run `node verify.mjs <name> --update`. It records the new output and rewrites the blocks between `<!-- step:... -->` and `<!-- /step -->`.
3. Read the difference, then run `node verify.mjs <name>`.

[MIT licence](LICENSE) · Innesti Digital. The poster uses Bricolage Grotesque and Hanken Grotesk.
