# Avvisa un altro sistema quando pubblichi: webhook

Libretto invierà un messaggio firmato quando un sito viene pubblicato. Qui un piccolo programma controlla chi lo ha inviato e avvia un solo aggiornamento, anche se il messaggio arriva due volte.

- **Non ancora disponibile**: è un’anteprima. Oggi il servizio pubblico di Libretto non invia webhook. L’esempio è stato eseguito nel nostro ambiente di prova.
- **Per chi**: chi rigenera una copia, svuota una cache o pubblica un avviso dopo ogni pubblicazione.
- **Non ti serve se**: nessun altro sistema deve sapere quando pubblichi.
- **Cosa è stato provato**: il vero programma di invio di Libretto e un ricevente sullo stesso computer. Libretto invierà solo a indirizzi HTTPS pubblici, quindi nella prova ogni richiesta è stata consegnata in locale.

## Il ricevente

[receiver.mjs](receiver.mjs) fa tre cose. Controlla la firma sui byte esatti che ha ricevuto. Risponde alla verifica che Libretto invierà a un nuovo indirizzo. Ricorda l’ID di ogni evento, così un messaggio ripetuto non ha un secondo effetto.

<!-- step:install -->
```sh
npm ci --prefix ../_festival-site --ignore-scripts --no-audit --no-fund > install.log
```
<!-- /step -->

<!-- step:receive -->
```sh
node try.mjs
```

Risultato atteso:

```text
A forged request: 401
Destination: active
A publication
  publish: done once
  publish, same ID again: nothing more to do
  Rebuilds: 1
A question in the form
  form.submit: done once
  It says only: id, occurredAt, schemaVersion, siteId, type
  Holds the question: false · seconds in its time: 0
Destinations left: 0
```
<!-- /step -->

Nella prova, la prima consegna della pubblicazione ha ricevuto apposta un errore. Libretto ha aspettato circa dieci secondi e l’ha inviata di nuovo con lo stesso ID.

## Cosa non dirà il messaggio di un modulo

L’avviso per un modulo dirà che qualcuno ha scritto, e basta: nessuna risposta, nessuna email, nessun nome. L’ora sarà senza i secondi. Il messaggio si legge in **Moduli**.

## Se il ricevente risponde 401

Controlla di calcolare la firma sui byte così come arrivano, prima di leggerli come JSON, che la chiave sia decodificata dai suoi 64 caratteri e che l’orologio sia giusto: un messaggio più vecchio di cinque minuti va rifiutato.

## Pulizia

Lo script toglie la propria destinazione.

<!-- step:clean -->
```sh
rm -r install.log ../_festival-site/node_modules
```
<!-- /step -->
