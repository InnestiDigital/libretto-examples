# Il plugin per Claude Code: libretto@libretti

Con una sola installazione Claude Code riceve tre cose: il collegamento a Libretto, lo strumento che carica i file dal computer e sette competenze. L’esempio installa il plugin in un progetto, lo controlla e lo toglie.

- **Per chi**: chi usa Claude Code e vuole tutto insieme.
- **Non ti serve se**: usi un altro client o ti basta il collegamento. In quel caso è sufficiente un comando: vedi la [guida al collegamento](https://docs.librettocms.com/it/start/connect-agent).
- **Cosa serve**: Claude Code, git, macOS o Linux. L’account Libretto serve solo al momento dell’accesso.
- **Provato con**: plugin 1.2.3, Claude Code 2.1.357.

## Installa

Esegui ogni blocco da questa cartella.

<!-- step:add -->
```sh
claude plugin marketplace add 'InnestiDigital/libretto-plugins#v1.2.3'
claude plugin install libretto@libretti --scope project
```

Risultato registrato; il tuo può essere diverso:

```text
Adding marketplace…SSH not configured, cloning via HTTPS: https://github.com/InnestiDigital/libretto-plugins.git
Refreshing marketplace cache (timeout: 120s)…
Cloning repository (timeout: 120s): https://github.com/InnestiDigital/libretto-plugins.git (ref: v1.2.3)
Clone complete, validating marketplace…
Cleaning up old marketplace cache…
✔ Successfully added marketplace: libretti (declared in user settings)
Installing plugin "libretto@libretti"...✔ Successfully installed plugin: libretto@libretti (scope: project)
2 userConfig options not yet set — run /plugin configure libretto@libretti in Claude Code, or pass --config KEY=VALUE.
```
<!-- /step -->

<!-- step:look -->
```sh
claude plugin details libretto@libretti | sed -n '1,/MCP servers/p'
```

Risultato atteso:

```text
Libretto (libretto) 1.2.3
  Description: Connects Claude Code to a Libretto site over OAuth 2.1 MCP with local file uploads and skills for editing pages, design systems, visual checks, and human-gated publishing
  Source: libretto@libretti

Component inventory
  Skills (7)  libretto-admin-browser, libretto-design-system, libretto-editing, libretto-publish, libretto-report-issue, libretto-site-brief, libretto-visual-check
  Agents (0)
  Hooks (0)
  MCP servers (2)  libretto, libretto-files  (tool schemas resolved at runtime; not counted)
```
<!-- /step -->

## Controlla il collegamento

"Needs authentication" qui è corretto: nessuno ha ancora fatto l’accesso. In Claude Code esegui `/mcp`, scegli `libretto` e accedi dal browser.

<!-- step:connection -->
```sh
claude mcp list | grep plugin:libretto:libretto:
```

Risultato atteso:

```text
plugin:libretto:libretto: https://librettocms.com/api/mcp (HTTP) - ! Needs authentication
```
<!-- /step -->

Per caricare file dal computer serve anche un token: vedi [l’esempio dedicato](../files-mcp/README.it.md).

## Se Libretto compare due volte

Succede quando aggiungi il collegamento a mano e installi anche il plugin. Claude Code elenca allora due volte lo stesso indirizzo.

<!-- step:twice -->
```sh
claude mcp add --scope project --transport http libretto https://librettocms.com/api/mcp
claude mcp list | grep -c 'https://librettocms.com/api/mcp'
```

Risultato atteso:

```text
Added HTTP MCP server libretto with URL: https://librettocms.com/api/mcp to project config
File modified: /path/to/claude-code-plugin/.mcp.json
2
```
<!-- /step -->

Tienine uno. Se hai installato il plugin, togli l’altro:

<!-- step:fixed -->
```sh
claude mcp remove libretto --scope project
claude mcp list | grep -c 'https://librettocms.com/api/mcp'
```

Risultato atteso:

```text
Removed MCP server libretto from project config
File modified: /path/to/claude-code-plugin/.mcp.json
1
```
<!-- /step -->

## Fai pulizia

<!-- step:clean -->
```sh
claude plugin uninstall libretto@libretti --scope project
claude plugin marketplace remove libretti
rm -rf .claude .mcp.json
```

Risultato atteso:

```text
✔ Successfully uninstalled plugin: libretto (scope: project)
✔ Successfully removed marketplace: libretti
```
<!-- /step -->
