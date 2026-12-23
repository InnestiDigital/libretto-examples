# Controlla un manifesto fatto in Libretto: pdfx4-check

Libretto prepara un manifesto A3 come file PDF/X-4. Lo scarichi dal sito pubblicato e lo controlli sul tuo computer prima di mandarlo in stampa.

- **Per chi**: gli studi che preparano stampati in Libretto.
- **Non ti serve se**: la tua tipografia controlla ogni file. Per controllare un PDF fatto con un altro programma, usa la [prima parte](../README.it.md).
- **Ti servono**: Node.js 22.13 o successivo. Crea il sito di prova come spiega l’[esempio del server MCP](../../hosted-mcp/README.it.md#prima-di-iniziare). Il manifesto è compreso.
- **Provato con**: `pdfx4-check` 0.1.1, su un’installazione di Libretto per i test.

<!-- step:install -->
```sh
npm install --prefix ./checker --ignore-scripts --no-audit --no-fund pdfx4-check@0.1.1 > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
```
<!-- /step -->

<!-- step:download -->
```sh
node download.mjs
```

Risultato atteso:

```text
Libretto’s own check: 4 notes · scene.paintWithoutToken
Manifesto A3 saved · application/pdf
```
<!-- /step -->

<!-- step:check -->
```sh
./checker/node_modules/.bin/pdfx4-check manifesto.pdf
```

Risultato atteso:

```text
PASS manifesto.pdf (FOGRA39)
```
<!-- /step -->

Le note di Libretto dicono che il verde del manifesto non ha inchiostri propri, quindi è stato convertito. Se il colore esatto conta, scegli gli inchiostri in **Design**.

Questo controllo legge la struttura del file. Non valuta colori, sovrastampa o risoluzione: chiedi una prova alla tipografia.

## Pulizia

<!-- step:clean -->
```sh
rm -r checker manifesto.pdf install.log ../../_festival-site/node_modules
```
<!-- /step -->
