# The Claude Code plugin: libretto@libretti

One install gives Claude Code three things: the connection to Libretto, the helper that uploads local files, and seven skills. This example installs the plugin in one project, checks it and removes it.

- **For**: people who use Claude Code and want everything together.
- **Skip it if**: you use another client, or you only need the connection. One command is enough: see the [connection guide](https://docs.librettocms.com/start/connect-agent).
- **You need**: Claude Code, git, macOS or Linux. A Libretto account only when you sign in.
- **Tested with**: plugin 1.2.3, Claude Code 2.1.357.

## Install

Run each block from this folder.

<!-- step:add -->
```sh
claude plugin marketplace add 'InnestiDigital/libretto-plugins#v1.2.3'
claude plugin install libretto@libretti --scope project
```

Recorded result; yours can differ:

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

Expected result:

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

## Check the connection

"Needs authentication" is right at this point: nobody has signed in yet. In Claude Code, run `/mcp`, choose `libretto` and sign in from the browser.

<!-- step:connection -->
```sh
claude mcp list | grep plugin:libretto:libretto:
```

Expected result:

```text
plugin:libretto:libretto: https://librettocms.com/api/mcp (HTTP) - ! Needs authentication
```
<!-- /step -->

To upload local files, the helper also needs a token: see [its example](../files-mcp/).

## If Libretto appears twice

It happens when you add the connection by hand and install the plugin too. Claude Code then lists the same address twice.

<!-- step:twice -->
```sh
claude mcp add --scope project --transport http libretto https://librettocms.com/api/mcp
claude mcp list | grep -c 'https://librettocms.com/api/mcp'
```

Expected result:

```text
Added HTTP MCP server libretto with URL: https://librettocms.com/api/mcp to project config
File modified: /path/to/claude-code-plugin/.mcp.json
2
```
<!-- /step -->

Keep one. With the plugin installed, remove the other:

<!-- step:fixed -->
```sh
claude mcp remove libretto --scope project
claude mcp list | grep -c 'https://librettocms.com/api/mcp'
```

Expected result:

```text
Removed MCP server libretto from project config
File modified: /path/to/claude-code-plugin/.mcp.json
1
```
<!-- /step -->

## Clean up

<!-- step:clean -->
```sh
claude plugin uninstall libretto@libretti --scope project
claude plugin marketplace remove libretti
rm -rf .claude .mcp.json
```

Expected result:

```text
✔ Successfully uninstalled plugin: libretto (scope: project)
✔ Successfully removed marketplace: libretti
```
<!-- /step -->
