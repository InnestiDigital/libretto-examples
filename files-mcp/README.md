# Upload local files: @librettocms/files-mcp

Your agent can send a photo, a folder, a font or a design file from your computer to Libretto, without pasting it into the chat. This example installs the helper and lists what it can do. It uploads nothing.

- **For**: people who work with an agent and have files on their computer.
- **Skip it if**: you are happy to upload in **Media** yourself, or you use the [Claude Code plugin](../claude-code-plugin/), which includes this helper.
- **You need**: Node.js 18 or later, macOS or Linux. To upload: a Libretto account that can edit the site, and a token.
- **Tested with**: `@librettocms/files-mcp` 1.2.3.

## Try it

Run each block from this folder.

<!-- step:version -->
```sh
npx --yes @librettocms/files-mcp@1.2.3 --version
```

Expected result:

```text
1.2.3
```
<!-- /step -->

[list-tools.mjs](list-tools.mjs) starts the helper as an assistant would and asks for its tools.

<!-- step:tools -->
```sh
npm install --prefix ./helper --ignore-scripts --no-audit --no-fund @librettocms/files-mcp@1.2.3 > /dev/null
node list-tools.mjs
```

Expected result:

```text
libretto-files 1.2.3
  upload_media_file · needs path
  upload_media_files · needs paths or directory
  upload_font_file · needs path, name
  import_design_file · needs path
```
<!-- /step -->

Uploading puts a file in **Media**, in the site's fonts or in its design system. Placing a photo on a page is a separate change to the draft.

## If uploads fail

Signing in to Libretto in the browser is not enough for this helper: it needs a token of its own. `--doctor` tells you what is missing.

<!-- step:no-token -->
```sh
npx --yes @librettocms/files-mcp@1.2.3 --doctor
```

Recorded result; yours can differ:

```text
PASS  Node.js: 24.24.0 (requires >=18)
PASS  LIBRETTO_URL: https://librettocms.com/api/mcp
FAIL  LIBRETTO_MCP_TOKEN: missing — create one in Account › Agents and export LIBRETTO_MCP_TOKEN
```

Exit code: 1.
<!-- /step -->

Create a token in **Account › Agents**, for one site and for 30 days. Give it to the helper as `LIBRETTO_MCP_TOKEN` in your client's settings. Never write it in the chat or in a shared file.

## Clean up

<!-- step:clean -->
```sh
rm -rf helper
```
<!-- /step -->
