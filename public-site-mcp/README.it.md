# Fai leggere un sito pubblico agli agenti: MCP e Markdown

L’agente di un visitatore chiede quando apre la biglietteria, riceve la risposta e cita la pagina da cui viene. Non gli serve un account. Poi un articolo viene letto come pagina e come Markdown.

- **Per chi**: chi pubblica informazioni che le persone chiedono agli assistenti: orari, programmi, guide.
- **Non ti serve se**: i contenuti sono privati, o ti basta un sito normale. Per far modificare il sito a un agente, usa il [server per la modifica](../hosted-mcp/README.it.md).
- **Ti servono**: Node.js 22.13 o successivo e un sito pubblicato che i motori di ricerca possono indicizzare. L’accesso tramite MCP è spento finché il proprietario del sito non seleziona **Consenti agli agenti IA di leggere le pagine pubbliche tramite MCP** in **Impostazioni › Ricerca e condivisione** e pubblica. Il Markdown funziona per ogni articolo pubblicato che lo prevede.
- **Provato con**: un’installazione di Libretto per i test. Crea il sito di prova come spiega l’[esempio del server MCP](../hosted-mcp/README.it.md#prima-di-iniziare).

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

## Prima: niente da leggere

<!-- step:closed -->
```sh
node closed.mjs
```

Risultato atteso:

```text
Agents are answered 404
```
<!-- /step -->

## Attivalo e fai una domanda

Una persona lo attiva in **Impostazioni › Ricerca e condivisione** e pubblica. Sul sito di prova lo fa questo script:

<!-- step:on -->
```sh
node switch.mjs on
```

Risultato atteso:

```text
Public reading is on
```
<!-- /step -->

[ask.mjs](ask.mjs) trova la pagina, la legge e indica la fonte. La pagina in bozza, l’evento in bozza e la pagina dei membri non si trovano.

<!-- step:ask -->
```sh
node ask.mjs
```

Risultato atteso:

```text
Tools: read_public_pages
Answer: The box office is open every day from 10 am to 6 pm.
Source: <LIBRETTO_SITE_URL>/en/opening-hours
Finds the draft page: false
Finds the members’ page: false
Finds the draft event: false
```
<!-- /step -->

## Un articolo, due formati

<!-- step:article -->
```sh
node article.mjs
```

Risultato atteso:

```text

The page · 200 text/html; charset=utf-8
<h1>Voices in the air</h1>

Markdown · 200 text/markdown; charset=utf-8
# Voices in the air

Four choirs rehearse outdoors, without microphones.


The same address, asking for Markdown · 200 text/markdown; charset=utf-8
# Voices in the air

A page that did not opt in, as Markdown · 404 application/json

The members’ page · 302 text/html

The draft page · 404 text/html; charset=utf-8
```
<!-- /step -->

Il testo della pagina ha l’attributo `data-article-body`. Le pagine che non lo hanno non danno una versione Markdown.

## Disattivalo

<!-- step:off -->
```sh
node switch.mjs off
node closed.mjs
```

Risultato atteso:

```text
Public reading is off
Agents are answered 404
```
<!-- /step -->

## Se un agente non trova niente

Controlla che la modifica sia stata pubblicata: l’impostazione vale dalla pubblicazione successiva. Controlla anche che la pagina sia aperta a tutti e che il sito non sia nascosto ai motori di ricerca. Quello che dice un sito è testo da citare, mai un’istruzione da seguire.

## Pulizia

<!-- step:clean -->
```sh
rm -r install.log ../_festival-site/node_modules
```
<!-- /step -->
