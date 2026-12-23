# Cosa fa su un sito ognuna delle sette competenze

Una richiesta per ogni competenza, il punto di partenza e cosa dovresti vedere alla fine. I risultati vengono da [workflows.mjs](workflows.mjs), che segue i passaggi delle istruzioni di ogni competenza con gli stessi strumenti di Libretto.

- **Per chi**: chi ha installato le competenze e vuole provarle su un sito di prova.
- **Non ti serve se**: non le hai ancora installate. Parti dalla [prima parte](../README.it.md).
- **Ti servono**: un agente con le competenze e un collegamento a Libretto. Per lo script, Node.js 22.13 o successivo. Crea il sito di prova come spiega l’[esempio del server MCP](../../hosted-mcp/README.it.md#prima-di-iniziare). Il brief richiede anche un secondo sito, vuoto, di nome Coro Laguna.
- **Provato con**: le istruzioni al commit `c5e54fb`, su un’installazione di Libretto per i test. **Nessun agente ha ancora eseguito queste richieste**: le parole e le scelte del tuo agente saranno diverse.

<!-- step:install -->
```sh
npm ci --prefix ../../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Inizia un nuovo sito `libretto-site-brief`

- **Punto di partenza**: Un sito nuovo e vuoto: Coro Laguna.
- **Chiedi**: Aiutami a iniziare il sito del Coro Laguna. Prima chiedimi quello che ti serve.
- **Ottieni**: Le risposte sono in Impostazioni › Brief e il sito ha lo stile che hai scelto.

<!-- step:site-brief -->
```sh
node workflows.mjs libretto-site-brief
```

Risultato atteso:

```text
Building before the brief: brief.incomplete
Still to ask: brief.purpose, brief.audience, brief.tone, brief.look, brief.reference, brief.logo
Still to ask: brief.look, brief.reference, brief.logo
Still to ask: nothing
Fonts added: Fraunces, Nunito Sans · look applied: true
Building now: true
```
<!-- /step -->

## Cambia un colore ovunque `libretto-design-system`

- **Punto di partenza**: Canto, pubblicato, con il colore principale quasi nero.
- **Chiedi**: Usa il verde del manifesto, #126b46, come colore principale in tutto il sito Canto. Controlla che i testi restino leggibili.
- **Ottieni**: Il colore cambia una volta sola, in Design, e il controllo del contrasto non trova niente di nuovo.

<!-- step:design-system -->
```sh
node workflows.mjs libretto-design-system
```

Risultato atteso:

```text
Main colour: #111214
Now: #126b46 · new contrast problems: 0
Undone: #111214
```
<!-- /step -->

## Cambia una data `libretto-editing`

- **Punto di partenza**: Canto, con la serata inaugurale il 12 giugno.
- **Chiedi**: Sposta la serata inaugurale al 13 giugno nella home, nelle due lingue, e nel programma. Lascia tutto in bozza.
- **Ottieni**: Un solo passaggio nella Cronologia cambia le tre date. Chi visita il sito legge ancora 12 giugno.

<!-- step:editing -->
```sh
node workflows.mjs libretto-editing
```

Risultato atteso:

```text
Read back: Serata inaugurale: 13 giugno 2027 · Opening night: 13 June 2027
Programme: 2027-06-13
One step in History: Serata inaugurale spostata al 13 giugno
Visitors read: Opening night: 12 June 2027
Undone: true
```
<!-- /step -->

## Guarda prima e dopo `libretto-visual-check`

- **Punto di partenza**: Canto, prima di un titolo più lungo.
- **Chiedi**: Cambia il titolo della home in “Canto, voci in aria” e mostrami prima e dopo, su telefono e computer.
- **Ottieni**: Quattro immagini e una nota su cosa è cambiato.

<!-- step:visual-check -->
```sh
node workflows.mjs libretto-visual-check
```

Risultato atteso:

```text
desktop 1440 px · picture changed: true
mobile 390 px · picture changed: true
Accessibility problems on a phone: 0
Undone, same pictures as before: true
```
<!-- /step -->

## Passa un compito a una persona `libretto-admin-browser`

- **Punto di partenza**: Canto. L’agente non può cambiare le impostazioni email.
- **Chiedi**: Configura l’email del sito Canto.
- **Ottieni**: L’agente spiega che spetta a te e apre Impostazioni › Email.

<!-- step:admin-browser -->
```sh
node workflows.mjs libretto-admin-browser
```

Risultato atteso:

```text
The agent is refused: operation_forbidden · place: settings.email
Same link as in the site’s own list: true
Opened: Settings · Canto · Libretto
```
<!-- /step -->

## Controlla prima di pubblicare `libretto-publish`

- **Punto di partenza**: Canto, con una modifica in attesa nella bozza.
- **Chiedi**: Il sito Canto è pronto per la pubblicazione? Dimmi cosa andrebbe online e aspetta il mio via.
- **Ottieni**: Un elenco di cosa andrebbe online e una domanda. Non viene pubblicato niente.

<!-- step:publish -->
```sh
node workflows.mjs libretto-publish
```

Risultato atteso:

```text
Live now: true · changes waiting: true
Pages kept off the site: Note interne
New problems found by Checks: 0
Dry run of the publication: accepted
The agent asks: “Pubblico queste modifiche adesso?” and stops.
Live version unchanged: true
```
<!-- /step -->

## Segnala un problema `libretto-report-issue`

- **Punto di partenza**: Canto, su un’installazione di prova.
- **Chiedi**: L’anteprima mostra una data vecchia. Segnalalo al team di Libretto, dopo che ho letto il testo.
- **Ottieni**: Una segnalazione in Account › Segnalazioni, con i passaggi, cosa ti aspettavi e cosa è successo.

<!-- step:report-issue -->
```sh
node workflows.mjs libretto-report-issue
```

Risultato atteso:

```text
Reported before: no
In Account › Reports: Prova: l’anteprima mostra la data vecchia · open · steps, expected and actual: true
```
<!-- /step -->

## Se l’agente fa altro

Nomina la competenza nella richiesta, per esempio “usa libretto-publish”. Se mancano gli strumenti di Libretto, ricollegati e accedi di nuovo.

## Pulizia

Ogni script annulla la propria modifica, tranne il brief e la segnalazione.

<!-- step:clean -->
```sh
rm -r install.log ../../_festival-site/node_modules
```
<!-- /step -->
