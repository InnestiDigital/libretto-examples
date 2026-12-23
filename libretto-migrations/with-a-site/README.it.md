# Guarda su un sito di prova le pagine di un altro CMS: libretto-migrations

Tre piccole esportazioni, da WordPress, Webflow e Sanity, diventano pagine in bozza su un sito di prova. Ogni piano viene prima provato, poi scritto, guardato e annullato.

- **Per chi**: chi porta testi in Libretto e vuole vederli al loro posto.
- **Non ti serve se**: hai poche pagine. Copiarle è più rapido. Per vedere solo i piani, usa la [prima parte](../README.it.md).
- **Ti servono**: Node.js 22.13 o successivo, `curl` e `shasum`. Crea il sito di prova come spiega l’[esempio del server MCP](../../hosted-mcp/README.it.md#prima-di-iniziare).
- **Provato con**: `libretto-migrations` 0.1.0, su un’installazione di Libretto per i test. Le esportazioni sono piccoli file scritti per l’esempio, non presi dai tre servizi.

<!-- step:install -->
```sh
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

<!-- step:download -->
```sh
mkdir converter
cd converter
curl -fsSLO https://github.com/InnestiDigital/libretto-migrations/releases/download/v0.1.0/libretto-draft-converter-0.1.0.tar.gz
curl -fsSLO https://github.com/InnestiDigital/libretto-migrations/releases/download/v0.1.0/SHA256SUMS
shasum -a 256 -c SHA256SUMS
tar xzf libretto-draft-converter-0.1.0.tar.gz
```

Risultato atteso:

```text
libretto-draft-converter-0.1.0.tar.gz: OK
```
<!-- /step -->

[review.mjs](review.mjs) annota le pagine e la revisione del sito, perché il convertitore rifiuta un indirizzo già occupato. [preview.mjs](preview.mjs) invia il piano. Su un sito vero fermati dopo la prova e chiedi.

## WordPress

<!-- step:wordpress -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp wordpress.json "$LIBRETTO_SITE_ID" canto-wordpress it review.json > plan.json
node preview.mjs plan.json
```

Risultato atteso:

```text
dry_run_ops: accepted
Draft /apertura-il-13-giugno · 3 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## Webflow

<!-- step:webflow -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow.csv "$LIBRETTO_SITE_ID" canto-webflow it review.json > plan.json
node preview.mjs plan.json
```

Risultato atteso:

```text
dry_run_ops: accepted
Draft /coro-della-laguna · 3 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## Sanity

<!-- step:sanity -->
```sh
node review.mjs > review.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs sanity sanity.ndjson "$LIBRETTO_SITE_ID" canto-sanity it review.json > plan.json
node preview.mjs plan.json
```

Risultato atteso:

```text
dry_run_ops: accepted
Draft /serata-inaugurale · 3 texts · seen at 390 px
  Visitors are answered 404
Draft /prova-aperta · 2 texts · seen at 390 px
  Visitors are answered 404
Undone: true
```
<!-- /step -->

## Cosa resta da fare

Il piano porta titoli, indirizzi e paragrafi. Layout, immagini, link, altre lingue e reindirizzamenti dai vecchi indirizzi sono un lavoro a parte.

Se vedi `stale_revision`, il sito è cambiato dopo la lettura: prepara di nuovo l’elenco delle pagine e il piano.

## Pulizia

<!-- step:clean -->
```sh
rm -r converter review.json plan.json install.log ../../_festival-site/node_modules
```
<!-- /step -->
