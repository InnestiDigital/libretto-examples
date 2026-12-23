# Passa da WordPress, Webflow o Sanity: libretto-migrations

Dai testi del vecchio sito ottieni un piano per nuove pagine in bozza: una pagina per ogni contenuto, con titolo, indirizzo e paragrafi. Il convertitore funziona senza rete e non si collega mai a un sito.

- **Per chi**: chi porta in Libretto notizie, schede degli artisti o pagine semplici e vuole leggere il risultato prima di creare qualcosa.
- **Non ti serve se**: hai solo poche pagine. Copiarle a mano è più rapido.
- **Cosa serve**: Node.js 22.13 o successivo, macOS o Linux. Python 3 solo per i file XML di WordPress. Nessun account.
- **Provato con**: `libretto-migrations` 0.1.0, da GitHub. Non è su npm.

**Restano da fare a mano**: impaginazione, immagini, link, traduzioni e reindirizzamenti dai vecchi indirizzi.

## Scarica

Esegui ogni blocco da questa cartella. Il controllo con `shasum` conferma che il file scaricato è quello pubblicato.

<!-- step:download -->
```sh
mkdir converter plans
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

`review.en.json` e `review.it.json` descrivono un sito inventato che ha già una home e una pagina del programma. Per il tuo sito, la guida del convertitore spiega come compilarne uno.

## WordPress

Dal JSON della REST API:

<!-- step:wordpress -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp wordpress.json canto-practice-site canto-news en review.en.json > plans/wordpress.json
node show-plan.mjs plans/wordpress.json
```

Risultato atteso:

```text
plans/wordpress.json · dry_run_ops · 2 pages
  /opening-night-moves-to-13-june · draft
    h1  Opening night moves to 13 June
    p  The opening concert now takes place on 13 June at 21:00.
    p  Tickets for 12 June remain valid – bring them along.
  /how-to-get-there · draft
    h1  How to get there
    p  Take the vaporetto to the Arsenale stop.
```
<!-- /step -->

Da un’esportazione XML:

<!-- step:wordpress-xml -->
```sh
python3 converter/libretto-draft-converter-0.1.0/tools/migrations/wp-export.py wordpress.xml > plans/from-xml.json
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs wp plans/from-xml.json canto-practice-site canto-news en review.en.json > plans/wordpress-xml.json
node show-plan.mjs plans/wordpress-xml.json
```

Risultato atteso:

```text
plans/wordpress-xml.json · dry_run_ops · 1 page
  /volunteers-wanted · draft
    h1  Volunteers wanted
    p  Help us welcome the choirs.
    p  Write to the box office by 1 June.
```
<!-- /step -->

## Webflow

<!-- step:webflow -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow.csv canto-practice-site canto-choirs en review.en.json > plans/webflow.json
node show-plan.mjs plans/webflow.json
```

Risultato atteso:

```text
plans/webflow.json · dry_run_ops · 2 pages
  /lagoon-choir · draft
    h1  Lagoon Choir
    p  Forty voices from the islands.
    p  They sing "Barcarola" without instruments.
  /coro-aurora · draft
    h1  Coro Aurora, Trieste
    p  A youth choir founded by two music teachers.
```
<!-- /step -->

## Sanity

Questi contenuti sono in italiano, quindi il piano usa la descrizione del sito in italiano.

<!-- step:sanity -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs sanity sanity.ndjson canto-practice-site canto-programma it review.it.json > plans/sanity.json
node show-plan.mjs plans/sanity.json
```

Risultato atteso:

```text
plans/sanity.json · dry_run_ops · 2 pages
  /serata-inaugurale · draft
    h1  Serata inaugurale
    p  Il festival si apre il 13 giugno alle 21.
    p  Quattro cori cantano nel cortile.
  /prova-aperta · draft
    h1  Prova aperta
    p  Vieni a cantare con noi il 15 giugno.
```
<!-- /step -->

[show-plan.mjs](show-plan.mjs) stampa il piano in breve. Il piano vero è una richiesta che si chiama `dry_run_ops`: se un agente collegato la invia a un sito vero, controlla le pagine e non salva nulla. **Non inviare il piano di questo esempio: il sito è inventato.**

<!-- step:plan -->
```sh
cat plans/sanity.json
```

L’output completo è in [expected/sanity-plan.json](expected/sanity-plan.json).
<!-- /step -->

## Che cosa rifiuta

Una bozza o un contenuto archiviato fermano l’intero file, così non passa nulla di non pubblicato.

<!-- step:draft -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow-draft.csv canto-practice-site canto-choirs en review.en.json
```

Risultato atteso:

```text
Record 1: Exclude drafts and archived items
```

Codice di uscita: 1.
<!-- /step -->

Lo stesso vale per un indirizzo già usato dal sito.

<!-- step:taken -->
```sh
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow webflow-taken.csv canto-practice-site canto-pages en review.en.json
```

Risultato atteso:

```text
Record 1: This page or route already exists
```

Codice di uscita: 1.
<!-- /step -->

Scegli un altro indirizzo in una copia dell’esportazione e riprova.

<!-- step:fixed -->
```sh
sed 's/,programme,/,programme-archive,/' webflow-taken.csv > plans/renamed.csv
node converter/libretto-draft-converter-0.1.0/tools/migrations/prepare.mjs webflow plans/renamed.csv canto-practice-site canto-pages en review.en.json > plans/renamed.json
node show-plan.mjs plans/renamed.json
```

Risultato atteso:

```text
plans/renamed.json · dry_run_ops · 1 page
  /programme-archive · draft
    h1  Programme
    p  Three evenings of choral music.
```
<!-- /step -->

Anche i testi con formattazione, link o shortcode vengono rifiutati. Riducili prima a semplici paragrafi.

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf converter plans
```
<!-- /step -->
