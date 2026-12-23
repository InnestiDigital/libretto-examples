# Carica file su un sito di prova: @librettocms/files-mcp

Il programma invia a un sito Libretto un’immagine, una piccola cartella, un font e un file di design. L’immagine va nella bozza della home, con la descrizione in due lingue. Alla fine viene tolto tutto.

- **Per chi**: chi ha un agente che deve usare file presenti sul computer.
- **Non ti serve se**: ti trovi bene a caricare i file in **Media**. La [prima parte](../README.it.md) mostra solo l’installazione.
- **Ti servono**: Node.js 22.13 o successivo e un token da amministratore, perché solo un amministratore aggiunge i font. Crea il sito di prova come spiega l’[esempio del server MCP](../../hosted-mcp/README.it.md#prima-di-iniziare).
- **Provato con**: la versione indicata qui sotto, su un’installazione di Libretto per i test. Il plugin per Claude Code contiene lo stesso programma; il plugin non è stato provato su un sito.

## Installa e controlla il collegamento

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
npx libretto-files --version
```

Risultato atteso:

```text
1.2.4
```
<!-- /step -->

<!-- step:doctor -->
```sh
npx libretto-files --doctor | grep -v -e Node.js -e 'value hidden'
```

Risultato atteso:

```text
PASS  LIBRETTO_URL: <LIBRETTO_URL>/api/mcp
PASS  initialize: connected to <LIBRETTO_URL>/api/mcp
PASS  site_context: token reaches 2 sites (pass siteId on tool calls)
```
<!-- /step -->

## Carica, inserisci, sostituisci, togli

[upload.mjs](upload.mjs) usa il programma come farebbe un assistente. L’inserimento nella pagina e la rimozione passano dal server MCP di Libretto.

<!-- step:upload -->
```sh
node upload.mjs
```

Risultato atteso:

```text
1. Picture in Media: cori.jpg
2. In the draft, Italian: true · English: true
   Visitors see it: false
3. Replacing it after someone else changed it: stale_revision
   After reading again: replaced
4. Folder: 2 uploaded
   Sent again: 2 skipped, already in Media
5. Font in Design: true
6. Design file: imported · colour in the design system: true
7. Removed. Files left: 0 · font left: false · colour left: false
```
<!-- /step -->

| File | Dove va |
| --- | --- |
| [cori.jpg](cori.jpg), [foto/](foto/) | **Media** |
| [DMMono-Regular.woff2](DMMono-Regular.woff2) | i font del sito, in **Design** |
| [festival.tokens.json](festival.tokens.json) | il design system, nella bozza |

## Se una sostituzione viene rifiutata

`stale_revision` vuol dire che qualcuno ha cambiato quel file dopo la tua lettura del sito. Guardalo di nuovo prima di sostituirlo. Se non invii le revisioni, il programma non può accorgersene: ti avvisa e prosegue.

## Pulizia

<!-- step:clean -->
```sh
rm -r node_modules install.log ../../_festival-site/node_modules
```
<!-- /step -->

Il font è DM Mono, con licenza [SIL Open Font License](DMMono-LICENSE.txt). Le immagini sono state disegnate per questo esempio.
