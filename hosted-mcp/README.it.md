# Modifica un sito con un agente: il server MCP di Libretto

Un agente può leggere un sito Libretto, cambiarne la bozza e mostrarti il risultato. Qui la serata inaugurale di Canto, un festival inventato, passa dal 12 al 13 giugno. Chi visita il sito non vede cambiamenti finché qualcuno non pubblica.

- **Per chi**: chi vuole far modificare un sito a un agente, o a un proprio script.
- **Non ti serve se**: ti trovi bene con l’editor visivo. Per collegare un client che usi già, segui [la guida al collegamento](https://docs.librettocms.com/it/start/connect-agent).
- **Ti servono**: Node.js 22.13 o successivo e un account Libretto che può modificare un sito. Un esempio apre il browser.
- **Provato con**: un’installazione di Libretto per i test, non librettocms.com. Gli script usano l’SDK MCP ufficiale 1.32.2; non è stato usato nessun client desktop.

## Prima di iniziare

1. In **Account › Agenti** crea un token valido per il tuo spazio di lavoro, per 7 giorni.
2. Imposta `LIBRETTO_URL` su `https://librettocms.com` e `LIBRETTO_MCP_TOKEN` sul token.
3. Dopo l’installazione qui sotto, esegui `node ../_festival-site/make.mjs canto-prova`. Crea e pubblica un nuovo sito di prova, poi stampa tre righe `export`: eseguile.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Sposta la serata inaugurale

Lo script prova la modifica, la applica, legge la Cronologia, controlla la pagina pubblica e annulla tutto. La modifica è in [new-date.mjs](../_festival-site/new-date.mjs).

<!-- step:change-date -->
```sh
node change-date.mjs
```

Risultato atteso:

```text
1. Sites: Canto, Coro Laguna
2. Draft now: Opening night: 12 June 2027
3. Preview before: 390 px wide
4. Dry run accepted: true · draft now: Opening night: 12 June 2027
5. Applied. Draft now: Opening night: 13 June 2027
6. History: Serata inaugurale spostata al 13 giugno
7. Visitors still read: Opening night: 12 June 2027
8. Undone. Draft now: Opening night: 12 June 2027
```
<!-- /step -->

## Accedi con il browser

Quasi tutti i client usano questo accesso al posto di un token. Scegli il sito nel browser. Alla fine lo script revoca il proprio accesso.

<!-- step:sign-in -->
```sh
node sign-in.mjs
```

Risultato atteso:

```text
Sign in and choose the site in your browser.
Connected. Tools: site_context, discover_operations, read_resources, apply_ops, dry_run_ops, render_preview, compare_reference, report_issue
Pages: Home, Programma, Orari di apertura, Voci in aria, Note interne, Area coristi, Manifesto
Access given back. The old token now answers 401
```
<!-- /step -->

## Un esempio per ogni strumento

Un collegamento a uno o più siti scelti ha questi otto strumenti. Un collegamento a tutto lo spazio di lavoro ha anche `create_site`, che crea un sito nuovo: lo ha usato `make.mjs` qui sopra.

### Dove sono? `site_context`

Il sito, le sue pagine e cosa può fare questo collegamento.

<!-- step:site-context -->
```sh
node site-context.mjs
```

Risultato atteso:

```text
Sites: Canto, Coro Laguna
Languages: it, en
Pages: Home, Programma, Orari di apertura, Voci in aria, Note interne, Area coristi, Manifesto
Role: Administrator · may edit texts: true
Revisions to send with the next change: true
```
<!-- /step -->

### Cosa posso cambiare? `discover_operations`

Trova una modifica con una parola comune. Alcune modifiche spettano solo a una persona.

<!-- step:discover-operations -->
```sh
node discover-operations.mjs
```

Risultato atteso:

```text
translation.set: Set or clear one translation: what one field of a page, or of a component definition, reads in one of the site's other languages.
site.setLocales: Set the site's languages and, per language, the languages it reads before the main one when a text is missing.
site.setMainLocale: Make another of the site's languages its main one, in one step everywhere a text lives.
publication.publish needs the confirmation: publish
mail.update allowed for an agent: false
```
<!-- /step -->

### Leggi la bozza `read_resources`

Il programma e la home, come sono nella bozza.

<!-- step:read-resources -->
```sh
node read-resources.mjs
```

Risultato atteso:

```text
Collection programma:
  2027-06-12 Opening night (published)
  2027-06-14 Voices on the water (published)
  2027-06-15 Open choir (published)
  2027-06-15 Secret guest (draft)
Home says: Opening night: 12 June 2027
```
<!-- /step -->

### Prova senza salvare `dry_run_ops`

Guarda cosa cambierebbe. Non viene salvato niente.

<!-- step:dry-run-ops -->
```sh
node dry-run-ops.mjs
```

Risultato atteso:

```text
Accepted: true · dry run: true
Would replace: 2027-06-12
Would replace: Serata inaugurale: 12 giugno 2027
Would replace: Opening night: 12 June 2027
Would replace: 313b2adacab8a31d
Would replace: Serata inaugurale: 12 giugno 2027
Draft unchanged: true
```
<!-- /step -->

### Cambia la bozza `apply_ops`

La modifica arriva nella bozza. Inviata di nuovo con revisioni vecchie, viene rifiutata. Poi viene annullata.

<!-- step:apply-ops -->
```sh
node apply-ops.mjs
```

Risultato atteso:

```text
Applied: true · live site moved: false
Sent again with old revisions: stale_revision
Undone: true
```
<!-- /step -->

### Guarda la pagina `render_preview`

Due immagini della bozza e un controllo di accessibilità.

<!-- step:render-preview -->
```sh
node render-preview.mjs
```

Risultato atteso:

```text
mobile: 390 × 844 image/jpeg saved
desktop: 1440 × 900 image/jpeg saved
Audit ran: true · problems: 0
```
<!-- /step -->

### Confronta con un’immagine `compare_reference`

La home a confronto con una sua immagine, prima e dopo la modifica.

<!-- step:compare-reference -->
```sh
node compare-reference.mjs
```

Risultato atteso:

```text
Before the change: identical
After the change: differs
```
<!-- /step -->

### Segnala un problema `report_issue`

Invia una segnalazione. Lo script funziona solo con un’installazione di prova sul tuo computer. Altrove, chiedi prima alla persona.

<!-- step:report-issue -->
```sh
node report-issue.mjs
```

Risultato atteso:

```text
Report: Prova: la data in Home resta al 12 giugno · open
Listed in Account › Reports: true
```
<!-- /step -->

## Se una modifica viene rifiutata

`stale_revision` vuol dire che qualcuno ha cambiato la stessa cosa dopo la tua lettura. Rileggi il sito e invia la modifica con le nuove revisioni. `operation_forbidden` dice chi può farlo, e dove.

## Pulizia

Ogni script annulla la propria modifica. Questo comando toglie i file scaricati:

<!-- step:clean -->
```sh
rm -r home-mobile.jpg home-desktop.jpg install.log ../_festival-site/node_modules
```
<!-- /step -->

Poi revoca il token in **Account › Agenti** ed elimina il sito di prova nell’admin.
