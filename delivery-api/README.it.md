# Leggi i contenuti pubblicati via HTTP: l’API di distribuzione pubblica

Lo stesso programma del festival, con semplici richieste HTTP e senza pacchetti: la specifica, un elenco in più parti, un evento, una seconda lettura che non scarica nulla di nuovo e la risposta dopo che l’approvazione è stata tolta.

- **Per chi**: chi sviluppa in un altro linguaggio o preferisce non usare pacchetti.
- **Non ti serve se**: scrivi in JavaScript. Il [client](../client/with-a-site/README.it.md) lo fa per te.
- **Ti servono**: Node.js 22.13 o successivo per questi script. Disponibilità limitata: Libretto attiva la distribuzione pubblica sito per sito, su richiesta. Per chiederla, scrivi a [info@innestidigital.it](mailto:info@innestidigital.it) indicando l’indirizzo del tuo sito. Poi un amministratore approva cosa condividere in **Impostazioni › Distribuzione pubblica**.
- **Provato con**: un’installazione di Libretto per i test. Crea il sito di prova come spiega l’[esempio del server MCP](../hosted-mcp/README.it.md#prima-di-iniziare).

Il riferimento completo è su [librettocms.com/api/v1/reference](https://librettocms.com/api/v1/reference), la specifica su [librettocms.com/api/v1/openapi.json](https://librettocms.com/api/v1/openapi.json).

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Approva

Sul tuo sito lo fa una persona nelle Impostazioni: guarda l’anteprima e copia l’**ID installazione**. Su un’installazione di prova ci pensa questo script:

<!-- step:approve -->
```sh
node ../_festival-site/public-delivery.mjs approve > installation.txt
```
<!-- /step -->

## Leggi

<!-- step:read -->
```sh
node read.mjs "$(cat installation.txt)"
```

Risultato atteso:

```text
OpenAPI 3.1.0, 12 addresses
List 200: Open choir, Opening night · more to read
List 200: Voices on the water · the end
Event 200: Open choir · /en/programme/open-choir
Asked again with its ETag: 304
The draft event: 404
A page that was not approved: 404
The site’s address instead of the installation ID: 404
```
<!-- /step -->

`304` vuol dire che non è cambiato niente: tieni la copia che hai. Un elenco dà un `nextCursor` finché c’è altro da leggere; rimandalo così com’è, con la stessa lingua.

## Togli l’approvazione

<!-- step:withdraw -->
```sh
node ../_festival-site/public-delivery.mjs withdraw
node withdrawn.mjs "$(cat installation.txt)"
```

Risultato atteso:

```text
404 not_found
```
<!-- /step -->

## Se una lettura fallisce

`409 stale_cursor` vuol dire che il sito è cambiato mentre leggevi un elenco: ricomincia dall’inizio. `429` indica in `Retry-After` quanti secondi aspettare. Il limite è di 60 richieste al minuto da uno stesso indirizzo.

## Pulizia

<!-- step:clean -->
```sh
rm -r installation.txt install.log ../_festival-site/node_modules
```
<!-- /step -->
