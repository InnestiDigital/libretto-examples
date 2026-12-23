# Confronta i costi di Sanity: libretto-sanity-savings-audit

Ottieni il conteggio di ciò che contiene un’esportazione di Sanity e un confronto dei costi annui con Libretto, partendo dalle cifre che inserisci tu. Il risultato può essere un risparmio o un aumento: qui trovi entrambi i casi.

- **Per chi**: paga un progetto Sanity e sta valutando di cambiare.
- **Non ti serve se**: non usi Sanity, o il costo non è il motivo per cambiare.
- **Cosa serve**: Node.js 22.13 o successivo, macOS o Linux. Nessun account. Il confronto funziona senza rete.
- **Provato con**: `libretto-sanity-savings-audit` 0.1.0, da GitHub. Non è su npm.

L’esportazione, le spese e il cambio di 1,10 dollari per euro sono inventati. Il listino usato dallo strumento è del 21 dicembre 2026: verifica i prezzi attuali prima di decidere.

## Scarica

Esegui ogni blocco da questa cartella. La riga con `shasum` conferma che il file scaricato è quello pubblicato.

<!-- step:download -->
```sh
mkdir audit
cd audit
curl -fsSLO https://github.com/InnestiDigital/libretto-sanity-savings-audit/releases/download/v0.1.0/libretto-sanity-savings-audit-0.1.0.tgz
curl -fsSLO https://github.com/InnestiDigital/libretto-sanity-savings-audit/releases/download/v0.1.0/SHA256SUMS
shasum -a 256 -c SHA256SUMS
tar xzf libretto-sanity-savings-audit-0.1.0.tgz
```

Risultato atteso:

```text
libretto-sanity-savings-audit-0.1.0.tgz: OK
```
<!-- /step -->

## Conta i contenuti

`festival.ndjson` ha otto record: eventi, una sede, bozze e un’immagine.

<!-- step:count -->
```sh
node audit/package/cli.mjs festival.ndjson
```

Risultato atteso:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

To compare annual costs use --interactive or supply --monthly-usd, --domains and --usd-per-eur.

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
```
<!-- /step -->

Il conteggio non cambia mai il costo. Due copie di un evento possono essere entrambe lavoro utile.

## Un risparmio

Quattro postazioni a pagamento e 20 dollari di hosting al mese, a confronto con un sito pagato ogni anno.

<!-- step:saving -->
```sh
node audit/package/cli.mjs festival.ndjson --seats 4 --hosting-usd 20 --domains 1 --billing annual --usd-per-eur 1.10
```

Risultato atteso:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

Annual comparison · USD 1.10 per EUR
  Growth model · $80.00 / month · $960.00 / year
    Per month · seats $60.00 · extra datasets $0.00 · extra credits $0.00 · extra bandwidth $0.00 · hosting $20.00
  Libretto Client Production · annual billing · 1 custom domain(s)
    Per year · subscription €390.00 · extra domains €0.00 · ai €0.00
    Total · €390.00 / year · $429.00 / year

  Estimated annual savings     $531.00

  Inputs · --seats 4 --datasets 2 --credits 0 --bandwidth-gb 0 --hosting-usd 20.00 --usd-per-eur 1.10 --domains 1 --billing annual --ai-eur 0.00

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
Rate table checked 2026-12-21. Confirm current prices before making a decision.
Prices use your inputs and a constant exchange rate. Counts never trigger charges.
Check plan fit, taxes, hosting, usage, discounts and migration costs before deciding.
A free source plan may suffice. Use the invoice option to model it.
```
<!-- /step -->

## Un aumento

Una spesa di 20 dollari al mese, a confronto con tre siti pagati ogni mese.

<!-- step:increase -->
```sh
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3 --billing monthly --usd-per-eur 1.10
```

Risultato atteso:

```text
Libretto · Offline dataset audit

  Export records             8
  Excluded assets            1
  Excluded internal records  0

  Published                  4  (425 bytes)
  Drafts                     2  (201 bytes)
    With a published copy    1
    Without a published copy 1
  Release versions           1  (120 bytes)
  Distinct documents         5
  With multiple copies       2  (2 extra copies)
  Drafts per 100 published   50

  Dataset path/type pairs    12
  Without underscore fields  10

Annual comparison · USD 1.10 per EUR
  Current bill · $20.00 / month · $240.00 / year
    Per month · invoice $20.00
  Libretto Studio Roster Pack · monthly billing · 3 custom domain(s)
    Per year · subscription €1788.00 · extra domains €0.00 · ai €0.00
    Total · €1788.00 / year · $1966.80 / year

  Estimated annual increase    $1726.80

  Inputs · --monthly-usd 20.00 --usd-per-eur 1.10 --domains 3 --billing monthly --ai-eur 0.00

Counts describe one export. Only documents present in this file can be paired.
Attribute estimates include arrays, objects and null. Each path and JSON type counts once.
Excluded records and attribute estimates may differ from the vendor dashboard.
Rate table checked 2026-12-21. Confirm current prices before making a decision.
Prices use your inputs and a constant exchange rate. Counts never trigger charges.
Check plan fit, taxes, hosting, usage, discounts and migration costs before deciding.
A free source plan may suffice. Use the invoice option to model it.
```
<!-- /step -->

## Verifica i conti

[arithmetic.mjs](arithmetic.mjs) ricalcola le due cifre senza usare il codice dello strumento.

<!-- step:arithmetic -->
```sh
node audit/package/cli.mjs festival.ndjson --seats 4 --hosting-usd 20 --domains 1 --billing annual --usd-per-eur 1.10 --json > audit/saving.json
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3 --billing monthly --usd-per-eur 1.10 --json > audit/increase.json
node arithmetic.mjs
```

Risultato atteso:

```text
8 rows, 7 of content, 5 distinct documents
saving
  today     (4 seats × $15 + $20 hosting) × 12 = $960.00
  Libretto  €390 × 1.10 = $429.00
  today − Libretto = 531.00, the audit says 531.00
increase
  today     $20 × 12 = $240.00
  Libretto  €149 × 12 × 1.10 = $1966.80
  today − Libretto = -1726.80, the audit says -1726.80
```
<!-- /step -->

Il confronto non comprende le tasse, il lavoro di migrazione e tutto ciò che non hai inserito.

## Se si ferma

Per il confronto serve il cambio, perché i prezzi di Libretto sono in euro.

<!-- step:incomplete -->
```sh
node audit/package/cli.mjs festival.ndjson --monthly-usd 20 --domains 3
```

Risultato atteso:

```text
Audit stopped. Provide a value for --usd-per-eur.
```

Codice di uscita: 2.
<!-- /step -->

Aggiungi `--usd-per-eur` con il cambio di oggi.

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf audit
```
<!-- /step -->
