# Controlla un PDF per la stampa: pdfx4-check

Prima di mandare in stampa il manifesto del festival scopri se il file ha errori, per esempio un carattere mancante, un riquadro di pagina sbagliato o metadati danneggiati. Il controllo legge il file sul tuo computer e non lo modifica.

- **Per chi**: chi manda in tipografia un PDF in CMYK esportato da Libretto.
- **Non ti serve se**: la tua tipografia controlla ogni file e ti dice che cosa correggere.
- **Cosa serve**: Node.js 22.13 o successivo, macOS o Linux. Nessun account.
- **Provato con**: `pdfx4-check` 0.1.1.

**Un esito positivo non è un visto si stampi.** Lo strumento controlla 14 punti della struttura del file. Non giudica i colori o la qualità delle immagini, e non certifica l’intero standard PDF/X-4. Chiedi alla tipografia un controllo di prestampa.

## Installa

Esegui ogni blocco da questa cartella.

<!-- step:install -->
```sh
npm install --prefix ./checker --ignore-scripts --no-audit --no-fund pdfx4-check@0.1.1
```
<!-- /step -->

## Un manifesto corretto

`canto-poster.pdf` è un manifesto A3 esportato da Libretto, per l’apertura del 13 giugno.

<!-- step:valid -->
```sh
./checker/node_modules/.bin/pdfx4-check canto-poster.pdf
```

Risultato atteso:

```text
PASS canto-poster.pdf (FOGRA39)
```
<!-- /step -->

La stessa risposta, per uno script:

<!-- step:valid-json -->
```sh
./checker/node_modules/.bin/pdfx4-check --json canto-poster.pdf
```

Risultato atteso:

```text
{"file":"canto-poster.pdf","intent":"FOGRA39","ok":true,"findings":[]}
```
<!-- /step -->

## Un manifesto con errori

[break-poster.mjs](break-poster.mjs) ne crea una copia con due errori reali: la linea di taglio cade fuori dall’abbondanza e la lineetta del titolo è diventata un carattere di controllo invisibile.

<!-- step:break -->
```sh
node break-poster.mjs
```

Risultato atteso:

```text
Wrote canto-poster-faulty.pdf
```
<!-- /step -->

<!-- step:faulty -->
```sh
./checker/node_modules/.bin/pdfx4-check canto-poster-faulty.pdf
```

Risultato atteso:

```text
FAIL canto-poster-faulty.pdf (FOGRA39)
pdfx.xmpMetadata  The metadata stream contains a character forbidden by XML 1.0
pdfx.pageBoxes  page must define nested TrimBox <= BleedBox <= MediaBox
```

Codice di uscita: 1.
<!-- /step -->

<!-- step:faulty-json -->
```sh
./checker/node_modules/.bin/pdfx4-check --json canto-poster-faulty.pdf
```

Risultato atteso:

```text
{"file":"canto-poster-faulty.pdf","intent":"FOGRA39","ok":false,"findings":[{"ruleId":"pdfx.xmpMetadata","severity":"error","message":"The metadata stream contains a character forbidden by XML 1.0"},{"ruleId":"pdfx.pageBoxes","severity":"error","message":"page must define nested TrimBox <= BleedBox <= MediaBox"}]}
```

Codice di uscita: 1.
<!-- /step -->

Correggi il manifesto dove lo hai creato ed esportalo di nuovo. Non modificare il PDF.

## Codici di uscita

| Codice | Significato |
| --- | --- |
| 0 | Tutti i controlli sono passati |
| 1 | Il file è stato letto e ha almeno un problema |
| 2 | Il file non si può controllare: nome o opzione sbagliati, file cifrato o illeggibile |

<!-- step:missing -->
```sh
./checker/node_modules/.bin/pdfx4-check --json poster.pdf
```

Risultato atteso:

```text
{"ok":false,"error":{"code":"input","message":"Cannot read poster.pdf"}}
```

Codice di uscita: 2.
<!-- /step -->

## Se un file corretto non passa

Di solito dipende dalla condizione di stampa. Lo strumento si aspetta FOGRA39, ma la tipografia può chiederne un’altra.

<!-- step:wrong-intent -->
```sh
./checker/node_modules/.bin/pdfx4-check --intent FOGRA51 canto-poster.pdf
```

Risultato atteso:

```text
FAIL canto-poster.pdf (FOGRA51)
pdfx.outputIntent  OutputConditionIdentifier "FOGRA39" does not match profile "FOGRA51"
```

Codice di uscita: 1.
<!-- /step -->

Usa il nome indicato dalla tipografia. Se nel file ce n’è uno diverso, esportalo di nuovo con il profilo giusto: `--intent` cambia ciò che il controllo si aspetta, non il PDF.

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf checker canto-poster-faulty.pdf
```
<!-- /step -->
