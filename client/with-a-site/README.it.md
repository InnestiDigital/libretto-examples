# Una piccola app che legge un programma pubblicato: @librettocms/client

Una piccola app web mostra il programma di un festival inventato agli indirizzi `/en` e `/it`. Legge solo quello che un amministratore ha approvato. Se l’approvazione viene tolta, il programma sparisce dall’app.

- **Per chi**: chi ha una seconda app, uno schermo all’ingresso o una newsletter che riprende i contenuti del sito.
- **Non ti serve se**: i visitatori usano solo il tuo sito Libretto. Il programma è già lì.
- **Ti servono**: Node.js 22.13 o successivo. Disponibilità limitata: Libretto attiva la distribuzione pubblica sito per sito, su richiesta. Per chiederla, scrivi a [info@innestidigital.it](mailto:info@innestidigital.it) indicando l’indirizzo del tuo sito. Poi un amministratore approva cosa condividere in **Impostazioni › Distribuzione pubblica**.
- **Provato con**: `@librettocms/client` 0.2.1, su un’installazione di Libretto per i test. Per provare il pacchetto senza un sito, usa la [prima parte](../README.it.md).

<!-- step:install -->
```sh
npm ci --ignore-scripts --no-audit --no-fund > install.log
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund >> install.log
```
<!-- /step -->

## Avviala

[try.mjs](try.mjs) approva il programma come farebbe un amministratore, avvia [app.mjs](app.mjs), visita le due lingue e toglie l’approvazione. Funziona solo su un’installazione di prova. Sul tuo sito l’approvazione la dà una persona nelle Impostazioni, e all’app servono due valori: l’origine e l’ID installazione mostrati lì. Nessuno dei due è una password.

<!-- step:app -->
```sh
node try.mjs
```

Risultato atteso:

```text
/en 200 Canto festival programme · Open choir · Opening night · Voices on the water
  Draft event shown: false
/it 200 Programma del festival Canto · Coro aperto · Serata inaugurale · Voci sull’acqua
  Draft event shown: false
After the approval is withdrawn: 503 Canto festival programme · The programme is not available now.
```
<!-- /step -->

Il festival ha anche un evento in bozza. All’app non arriva mai.

## Se l’app non trova niente

`not_found` vuol dire che l’approvazione è stata tolta, o che l’ID non è l’**ID installazione**. L’indirizzo del sito e il suo ID nell’admin qui non funzionano. Le copie già scaricate da chi legge non vengono cancellate.

## Pulizia

<!-- step:clean -->
```sh
rm -r node_modules install.log ../../_festival-site/node_modules
```
<!-- /step -->
