# Leggi i contenuti pubblicati: @librettocms/client

Porti il programma pubblicato del festival nella tua app, nelle due lingue: elenco, dettaglio e modifiche sono già gestiti. L’esempio funziona senza rete: al posto del server risponde un piccolo sostituto.

- **Per chi**: chi sviluppa una seconda app, per esempio per il telefono o per lo schermo del foyer, che mostra ciò che la redazione pubblica in Libretto.
- **Non ti serve se**: il tuo sito è già servito da Libretto e non hai altre app.
- **Cosa serve**: Node.js 22.13 o successivo, macOS o Linux. Per l’esempio non serve un account.
- **Per un sito vero**: disponibilità limitata. Libretto attiva la distribuzione pubblica sito per sito, su richiesta. Per chiederla, scrivi a [info@innestidigital.it](mailto:info@innestidigital.it) indicando l’indirizzo del tuo sito. Poi un amministratore approva che cosa condividere. Installare il client non dà accesso.
- **Provato con**: `@librettocms/client` 0.2.1, TypeScript 5.9.3.

> Su npm, `@libretto/client` appartiene a un altro progetto. Il nome giusto è `@librettocms/client`.

## Installa

Esegui ogni blocco da questa cartella.

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund
npm ls @librettocms/client | tail -n +2
```
<!-- /step -->

## JavaScript

[programme.mjs](programme.mjs) elenca gli eventi due alla volta, ne apre uno, richiede i dati quando nulla è cambiato, poi riceve la nuova data e infine la disattivazione.

<!-- step:javascript -->
```sh
node programme.mjs
```

Risultato atteso:

```text

en
  Opening night · 12 June, 21:00 · Voices in the air
  Lagoon Choir · 14 June, 19:30 · Songs from the lagoon
  Open rehearsal · 15 June, 11:00 · Free entry

it
  Serata inaugurale · 12 giugno, ore 21 · Voci in aria
  Coro della Laguna · 14 giugno, ore 19.30 · Canti della laguna
  Prova aperta · 15 giugno, ore 11 · Ingresso libero

One event in full
  Four choirs open the festival in the courtyard. Doors at 20:15.

Ask again, nothing changed
  304

The editor publishes the new date
  200 13 June, 21:00 · Voices in the air

The administrator withdraws the programme
  404 not_found
```
<!-- /step -->

- **304** vuol dire che la tua copia è ancora valida: continua a usarla.
- **404** può voler dire che la pagina non c’è più o che l’accesso è stato tolto. Smetti di mostrare la copia che avevi.

## TypeScript

[page.ts](page.ts) usa le stesse chiamate, con i tipi, e scrive una piccola pagina per lingua. Apri `programme.it.html` nel browser e usa il link per cambiare lingua.

<!-- step:typescript -->
```sh
npx tsc
node build/page.js
cat programme.en.html programme.it.html
```

Risultato atteso:

```text
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Canto festival programme</title>
<body>
  <a href="programme.it.html" lang="it">Italiano</a>
  <h1>Canto festival programme</h1>
  <ul>
    <li><strong>Opening night</strong> 12 June, 21:00 · Voices in the air</li>
    <li><strong>Lagoon Choir</strong> 14 June, 19:30 · Songs from the lagoon</li>
    <li><strong>Open rehearsal</strong> 15 June, 11:00 · Free entry</li>
  </ul>
</body>
</html>
<!doctype html>
<html lang="it">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Programma del festival Canto</title>
<body>
  <a href="programme.en.html" lang="en">English</a>
  <h1>Programma del festival Canto</h1>
  <ul>
    <li><strong>Serata inaugurale</strong> 12 giugno, ore 21 · Voci in aria</li>
    <li><strong>Coro della Laguna</strong> 14 giugno, ore 19.30 · Canti della laguna</li>
    <li><strong>Prova aperta</strong> 15 giugno, ore 11 · Ingresso libero</li>
  </ul>
</body>
</html>
```
<!-- /step -->

## Con il tuo sito

Togli l’opzione `fetch` e copia **Origine per l’SDK** e **ID installazione** da **Impostazioni › Distribuzione pubblica**. L’esempio non dimostra che un sito vero risponda, né che le bozze restino fuori: vedi [l’esempio con un sito](with-a-site/README.it.md).

## Se l’ID viene rifiutato

Né il nome né l’indirizzo del sito sono l’ID installazione. Il client si ferma prima di inviare qualsiasi richiesta.

<!-- step:wrong-id -->
```sh
node wrong-id.mjs
```

Risultato atteso:

```text
TypeError: Invalid Libretto installationId
```
<!-- /step -->

Copia di nuovo l’ID da **Impostazioni › Distribuzione pubblica**: ha questa forma, `500a9c8b-7daa-42ec-b8e9-7487d968684c`.

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf node_modules build programme.en.html programme.it.html
```
<!-- /step -->
