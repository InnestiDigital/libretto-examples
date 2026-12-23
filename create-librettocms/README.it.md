# Configura il tuo client: create-librettocms

Ottieni le poche righe di configurazione che collegano il tuo client a Libretto: prima le vedi, poi decidi se scriverle. Il collegamento in sé non richiede pacchetti: se il tuo funziona già, puoi farne a meno.

- **Per chi**: chi usa Claude Code, Codex, Cursor, VS Code o Windsurf Classic e vuole il file del progetto già pronto.
- **Non ti serve se**: ti basta incollare un comando o un indirizzo. Li trovi nella [guida al collegamento](https://docs.librettocms.com/it/start/connect-agent).
- **Cosa serve**: Node.js 22.13 o successivo, macOS o Linux. L’account Libretto serve solo al momento dell’accesso.
- **Provato con**: `create-librettocms` 0.1.1.

> Su npm, `create-libretto` appartiene a un altro progetto. Scrivi sempre il nome intero, `create-librettocms`.

Esegui ogni blocco da questa cartella. `project` fa la parte del progetto del sito del festival e ha già un altro collegamento per Cursor.

## Prima guarda

Questo comando elenca i client e il file che ciascuno legge. Non scrive nulla.

<!-- step:look -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure
```

Risultato registrato; il tuo può essere diverso:

```text
Dry run. Add libretto at https://librettocms.com/api/mcp with --client NAME.
claude detected  ./.mcp.json
cursor not detected  ./.cursor/mcp.json
vscode not detected  ./.vscode/mcp.json
codex not detected  ./.codex/config.toml
windsurf not detected  ~/.codeium/windsurf/mcp_config.json
```
<!-- /step -->

Indica un client per vedere la modifica proposta.

<!-- step:preview -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client cursor
```

Risultato atteso:

```text
Dry run /path/to/create-librettocms/project/.cursor/mcp.json
Would add libretto at https://librettocms.com/api/mcp. Repeat with --apply to write.
```
<!-- /step -->

## Applica la modifica

Tieni una copia del file, poi aggiungi `--apply`. Il collegamento che c’era resta al suo posto.

<!-- step:apply -->
```sh
cd project
cp .cursor/mcp.json .cursor/mcp.json.before
npx --yes create-librettocms@0.1.1 mcp configure --client cursor --apply
cat .cursor/mcp.json
```

Risultato atteso:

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

Ripeti il comando: non aggiunge doppioni. L’ultima riga conta le voci.

<!-- step:repeat -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client cursor --apply
grep -c '"libretto"' .cursor/mcp.json
```

Risultato atteso:

```text
Target /path/to/create-librettocms/project/.cursor/mcp.json
Already configured.
1
```
<!-- /step -->

Apri il client e, quando lo chiede, accedi a Libretto dal browser. Per questo passaggio serve un account e l’esempio non lo comprende.

## Torna indietro

Non esiste un comando per annullare. Rimetti la tua copia, oppure togli a mano la voce `libretto`.

<!-- step:undo -->
```sh
cd project
mv .cursor/mcp.json.before .cursor/mcp.json
cat .cursor/mcp.json
```

Risultato atteso:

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

## Gli altri client

Claude Code:

<!-- step:claude -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client claude --apply
cat .mcp.json
```

Risultato atteso:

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

Risultato atteso:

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

Codex legge il file di un progetto solo se quel progetto è attendibile:

<!-- step:codex -->
```sh
cd project
npx --yes create-librettocms@0.1.1 mcp configure --client codex --apply
cat .codex/config.toml
```

Risultato atteso:

```text
Target /path/to/create-librettocms/project/.codex/config.toml
Added libretto. Open the client and sign in when prompted.
[mcp_servers.libretto]
url = "https://librettocms.com/api/mcp"
```
<!-- /step -->

Windsurf Classic ha un solo file per tutti i progetti, nella tua cartella home. L’esempio usa una cartella home di prova, così la tua non cambia:

<!-- step:windsurf -->
```sh
mkdir -p practice-home
HOME="$PWD/practice-home" npx --yes create-librettocms@0.1.1 mcp configure --client windsurf --apply
cat practice-home/.codeium/windsurf/mcp_config.json
```

Risultato atteso:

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

## Se si rifiuta

Lo strumento preferisce fermarsi quando un file contiene commenti, nomi doppi o una voce `libretto` diversa. Qui il file di VS Code ha un commento.

<!-- step:refused -->
```sh
cd project
cp ../vscode-with-comment.json .vscode/mcp.json
npx --yes create-librettocms@0.1.1 mcp configure --client vscode --apply
```

Risultato atteso:

```text
Target /path/to/create-librettocms/project/.vscode/mcp.json
Cannot configure. Check arguments, permissions, file format and existing server names. See --help.
```

Codice di uscita: 1.
<!-- /step -->

Togli il commento e riprova, oppure aggiungi la voce a mano.

<!-- step:fixed -->
```sh
cd project
sed '/^ *\/\//d' ../vscode-with-comment.json > .vscode/mcp.json
npx --yes create-librettocms@0.1.1 mcp configure --client vscode --apply
cat .vscode/mcp.json
```

Risultato atteso:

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

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf project/.mcp.json project/.vscode project/.codex practice-home
```
<!-- /step -->
