# Set up your coding client: create-librettocms

You get the few lines of configuration that connect your coding client to Libretto, shown first and written only when you say so. The connection itself needs no package: if yours already works, skip this.

- **For**: people who use Claude Code, Codex, Cursor, VS Code or Windsurf Classic, and want the project file written for them.
- **Skip it if**: you are happy to paste one command or one address. The [connection guide](https://docs.librettocms.com/start/connect-agent) has them.
- **You need**: Node.js 22.13 or later, macOS or Linux. No Libretto account until you sign in.
- **Tested with**: `create-librettocms` 0.1.1.

> On npm, `create-libretto` belongs to another project. Always write the full name, `create-librettocms`.

Run each block from this folder. `project` plays the part of the festival's website project, and already has another connection for Cursor.

## Look first

This lists the clients and the file each one reads. It writes nothing.

<!-- step:look -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure
```

Recorded result; yours can differ:

```text
Dry run. Add libretto at https://librettocms.com/api/mcp with --client NAME.
claude detected  ./.mcp.json
cursor not detected  ./.cursor/mcp.json
vscode not detected  ./.vscode/mcp.json
codex not detected  ./.codex/config.toml
windsurf not detected  ~/.codeium/windsurf/mcp_config.json
```
<!-- /step -->

Name a client to see the change it would make.

<!-- step:preview -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client cursor
```

Expected result:

```text
Dry run /path/to/create-librettocms/project/.cursor/mcp.json
Would add libretto at https://librettocms.com/api/mcp. Repeat with --apply to write.
```
<!-- /step -->

## Apply it

Keep a copy of your file, then add `--apply`. The connection that was there stays.

<!-- step:apply -->
```sh
cd project
cp .cursor/mcp.json .cursor/mcp.json.before
npx --yes create-librettocms@0.1.1 mcp configure --client cursor --apply
cat .cursor/mcp.json
```

Expected result:

```text
Target /path/to/create-librettocms/project/.cursor/mcp.json
Added libretto. Open the client and sign in when prompted.
{
  "mcpServers": {"libretto":{"url":"https://librettocms.com/api/mcp"}, 
    "box-office": {
      "url": "https://box-office.example.test/mcp"
    }
  }
}
```
<!-- /step -->

Run it again: nothing is added twice. The last line counts the entries.

<!-- step:repeat -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client cursor --apply
grep -c '"libretto"' .cursor/mcp.json
```

Expected result:

```text
Target /path/to/create-librettocms/project/.cursor/mcp.json
Already configured.
1
```
<!-- /step -->

Open the client and sign in to Libretto in the browser when it asks. That step needs an account and is not part of this example.

## Undo it

There is no undo command. Put your copy back, or remove the `libretto` entry by hand.

<!-- step:undo -->
```sh
cd project
mv .cursor/mcp.json.before .cursor/mcp.json
cat .cursor/mcp.json
```

Expected result:

```text
{
  "mcpServers": {
    "box-office": {
      "url": "https://box-office.example.test/mcp"
    }
  }
}
```
<!-- /step -->

## The other clients

Claude Code:

<!-- step:claude -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client claude --apply
cat .mcp.json
```

Expected result:

```text
Target /path/to/create-librettocms/project/.mcp.json
Added libretto. Open the client and sign in when prompted.
{
  "mcpServers": {
    "libretto": {
      "type": "http",
      "url": "https://librettocms.com/api/mcp"
    }
  }
}
```
<!-- /step -->

VS Code:

<!-- step:vscode -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client vscode --apply
cat .vscode/mcp.json
```

Expected result:

```text
Target /path/to/create-librettocms/project/.vscode/mcp.json
Added libretto. Open the client and sign in when prompted.
{
  "servers": {
    "libretto": {
      "type": "http",
      "url": "https://librettocms.com/api/mcp"
    }
  }
}
```
<!-- /step -->

Codex reads a project's file only if you trust that project:

<!-- step:codex -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client codex --apply
cat .codex/config.toml
```

Expected result:

```text
Target /path/to/create-librettocms/project/.codex/config.toml
Added libretto. Open the client and sign in when prompted.
[mcp_servers.libretto]
url = "https://librettocms.com/api/mcp"
```
<!-- /step -->

Windsurf Classic has one file for all your projects, in your home folder. This example uses a practice home folder, so yours stays as it is:

<!-- step:windsurf -->
```sh
mkdir -p practice-home
HOME="$PWD/practice-home" npx --yes create-librettocms@0.1.1 mcp configure --client windsurf --apply
cat practice-home/.codeium/windsurf/mcp_config.json
```

Expected result:

```text
Target /path/to/create-librettocms/practice-home/.codeium/windsurf/mcp_config.json
Added libretto. Open the client and sign in when prompted.
{
  "mcpServers": {
    "libretto": {
      "serverUrl": "https://librettocms.com/api/mcp"
    }
  }
}
```
<!-- /step -->

## If it refuses

The helper stops rather than guess when a file has comments, duplicate names or a different `libretto` entry. Here a VS Code file has a comment.

<!-- step:refused -->
```sh
cd project
cp ../vscode-with-comment.json .vscode/mcp.json
npx --yes create-librettocms@0.1.1 mcp configure --client vscode --apply
```

Expected result:

```text
Target /path/to/create-librettocms/project/.vscode/mcp.json
Cannot configure. Check arguments, permissions, file format and existing server names. See --help.
```

Exit code: 1.
<!-- /step -->

Remove the comment and run it again, or add the entry by hand.

<!-- step:fixed -->
```sh
cd project
sed '/^ *\/\//d' ../vscode-with-comment.json > .vscode/mcp.json
npx --yes create-librettocms@0.1.1 mcp configure --client vscode --apply
cat .vscode/mcp.json
```

Expected result:

```text
Target /path/to/create-librettocms/project/.vscode/mcp.json
Added libretto. Open the client and sign in when prompted.
{
  "servers": {"libretto":{"type":"http","url":"https://librettocms.com/api/mcp"}, 
    "box-office": {
      "type": "http",
      "url": "https://box-office.example.test/mcp"
    }
  }
}
```
<!-- /step -->

## Clean up

<!-- step:clean -->
```sh
rm -rf project/.mcp.json project/.vscode project/.codex practice-home
```
<!-- /step -->
