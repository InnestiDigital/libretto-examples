# Carica file dal computer: @librettocms/files-mcp

Il tuo agente può inviare a Libretto una foto, una cartella, un carattere o un file di design dal computer, senza incollarli nella chat. L’esempio installa lo strumento ed elenca che cosa sa fare. Non carica nulla.

- **Per chi**: chi lavora con un agente e ha i file sul computer.
- **Non ti serve se**: preferisci caricare i file da **Media**, o usi il [plugin per Claude Code](../claude-code-plugin/README.it.md), che lo comprende già.
- **Cosa serve**: Node.js 18 o successivo, macOS o Linux. Per caricare: un account Libretto che può modificare il sito e un token.
- **Provato con**: `@librettocms/files-mcp` 1.2.3.

## Provalo

Esegui ogni blocco da questa cartella.

<!-- step:version -->
```sh
npx --yes @librettocms/files-mcp@1.2.3 --version
```

Risultato atteso:

```text
1.2.3
```
<!-- /step -->

[list-tools.mjs](list-tools.mjs) avvia lo strumento come farebbe un assistente e chiede che cosa offre.

<!-- step:tools -->
```sh
npm install --prefix ./helper --ignore-scripts --no-audit --no-fund @librettocms/files-mcp@1.2.3 > /dev/null
node list-tools.mjs
```

Risultato atteso:

```text
libretto-files 1.2.3
  upload_media_file · needs path
  upload_media_files · needs paths or directory
  upload_font_file · needs path, name
  import_design_file · needs path
```
<!-- /step -->

Il file caricato arriva in **Media**, tra i caratteri del sito o nel suo sistema di design. Mettere una foto in una pagina è una modifica separata, nella bozza.

## Se il caricamento non riesce

Per questo strumento l’accesso a Libretto dal browser non basta: serve un token dedicato. `--doctor` dice che cosa manca.

<!-- step:no-token -->
```sh
npx --yes @librettocms/files-mcp@1.2.3 --doctor
```

Risultato registrato; il tuo può essere diverso:

```text
PASS  Node.js: 24.24.0 (requires >=18)
PASS  LIBRETTO_URL: https://librettocms.com/api/mcp
FAIL  LIBRETTO_MCP_TOKEN: missing — create one in Account › Agents and export LIBRETTO_MCP_TOKEN
```

Codice di uscita: 1.
<!-- /step -->

Crea un token in **Account › Agenti**, per un solo sito e per 30 giorni. Passalo allo strumento come `LIBRETTO_MCP_TOKEN` nelle impostazioni del client. Non scriverlo mai nella chat o in un file condiviso.

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf helper
```
<!-- /step -->
