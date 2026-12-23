# Porta colori e spaziature in Libretto: token di design

Un file di variabili entra nel sistema di design di un sito. Prima vedi le modifiche, poi le importi nella bozza, le esporti, confronti i valori e annulli.

- **Per chi**: i team che tengono colori e spaziature in un programma di design o nel codice.
- **Non ti serve se**: scegli i colori in **Design** e li usi solo lì.
- **Ti servono**: Node.js 22.13 o successivo e un token che può modificare il design. Crea il sito di prova come spiega l’[esempio del server MCP](../hosted-mcp/README.it.md#prima-di-iniziare). Senza codice: **Design › Importa ed esporta** accetta lo stesso file.
- **Provato con**: un’installazione di Libretto per i test. [festival-variables.json](festival-variables.json) ha il formato di un’esportazione delle variabili di Figma, ma è stato scritto a mano. Nessuno l’ha esportato da Figma, e il plugin di Libretto per Figma non è pubblico.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Anteprima, importazione, esportazione, annullamento

Ogni modalità del file, Giorno e Sera, diventa un tema tenuto come bozza.

<!-- step:import -->
```sh
node import.mjs
```

Risultato atteso:

```text
Preview: 8 changes · in the draft: 0 sets
festival-giorno.json
  colour.stage = #126b46
  colour.title = {colour.stage}
  space.stage = 24px
festival-sera.json
  colour.stage = #80359f
  colour.title = {colour.stage}
  space.stage = 32px
Themes, as drafts: giorno, sera
Live site changed: false
Undone. Sets left: 0
```
<!-- /step -->

## Confronta i valori

[compare.mjs](compare.mjs) ricava i valori dal file originale e legge quelli esportati.

<!-- step:compare -->
```sh
node compare.mjs
```

Risultato atteso:

```text
Giorno · Colour/Stage: #126b46 = #126b46
Giorno · Colour/Title: {colour.stage} = {colour.stage}
Giorno · Space/Stage: 24px = 24px
Sera · Colour/Stage: #80359f = #80359f
Sera · Colour/Title: {colour.stage} = {colour.stage}
Sera · Space/Stage: 32px = 32px
All the same
```
<!-- /step -->

## Cosa viene importato

Colori, misure, nomi dei caratteri, pesi e collegamenti fra valori. Layout, componenti e immagini restano nel programma di design.

Se un valore viene saltato, controlla il nome: Libretto accetta lettere minuscole, cifre e trattini. In un file di variabili le maiuscole vengono convertite.

## Pulizia

<!-- step:clean -->
```sh
rm -r festival-giorno.json festival-sera.json install.log ../_festival-site/node_modules
```
<!-- /step -->
