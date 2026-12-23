# Esempi di Libretto

Esempi piccoli e completi degli strumenti di Libretto per chi sviluppa, tutti su un festival corale inventato, Canto. Ogni cartella è indipendente: contiene i suoi file, i comandi da eseguire, il risultato che hanno dato e come fare pulizia.

[Read in English](README.md)

| Voglio | Esempio |
| --- | --- |
| Modificare un sito con un agente | [hosted-mcp](hosted-mcp/README.it.md) (serve un sito) |
| Collegare il mio client | [create-librettocms](create-librettocms/README.it.md) |
| Installare tutto per Claude Code | [claude-code-plugin](claude-code-plugin/README.it.md) |
| Far caricare al mio agente i file del computer | [files-mcp](files-mcp/README.it.md), poi [con un sito](files-mcp/with-a-site/README.it.md) |
| Dare istruzioni scritte al mio agente | [agent-skills](agent-skills/README.it.md), poi [con un sito](agent-skills/with-a-site/README.it.md) |
| Mostrare i contenuti pubblicati nella mia app | [client](client/README.it.md), poi [con un sito](client/with-a-site/README.it.md) |
| Leggere i contenuti pubblicati via HTTP | [delivery-api](delivery-api/README.it.md) (serve un sito) |
| Far leggere un sito pubblico agli agenti di chi lo visita | [public-site-mcp](public-site-mcp/README.it.md) (serve un sito) |
| Avvisare un altro sistema quando pubblico | [webhooks](webhooks/README.it.md) (non ancora disponibile: una prova registrata) |
| Importare colori e spaziature | [design-tokens](design-tokens/README.it.md) (serve un sito) |
| Controllare un manifesto prima della stampa | [pdfx4-check](pdfx4-check/README.it.md), poi [con un sito](pdfx4-check/with-a-site/README.it.md) |
| Portare i testi da un altro CMS | [libretto-migrations](libretto-migrations/README.it.md), poi [con un sito](libretto-migrations/with-a-site/README.it.md) |
| Confrontare i costi con Sanity | [libretto-sanity-savings-audit](libretto-sanity-savings-audit/README.it.md) |

Gli esempi con l’indicazione "serve un sito" lavorano su un nuovo sito di prova nel tuo spazio di lavoro, mai su un sito in uso. [hosted-mcp](hosted-mcp/README.it.md#prima-di-iniziare) spiega come crearlo. I loro risultati vengono da un’installazione di Libretto per i test.

Se modifichi il tuo sito in Libretto e ti trovi bene, non ti serve nessuno di questi strumenti.

## Controlla quelli che non richiedono un sito

Servono Node.js 22.20 o successivo, git, Python 3 e `curl`, e una connessione di rete per scaricare i pacchetti. Verificato su Linux, non ancora su macOS.

```sh
node verify.mjs
```

Aggiungi i nomi per eseguirne solo alcuni, per esempio `node verify.mjs client pdfx4-check`. Ogni comando delle pagine viene eseguito in una copia temporanea, con una cartella home vuota e senza i tuoi token. Il controllo non passa se cambia un risultato, un codice di uscita o una pagina, o se la pulizia lascia qualcosa. Nessuno di questi fa l’accesso, carica file o pubblica. Gli esempi che richiedono un sito qui vengono saltati: li esegue `--hosted`, su un’installazione di prova già preparata.

## Aggiorna un esempio

1. Cambia la versione nei comandi, in `example.json` e nelle due pagine.
2. Esegui `node verify.mjs <nome> --update`. Registra il nuovo risultato e riscrive i blocchi tra `<!-- step:... -->` e `<!-- /step -->`.
3. Leggi le differenze, poi esegui `node verify.mjs <nome>`.

[Licenza MIT](LICENSE) · Innesti Digital. Il manifesto usa Bricolage Grotesque e Hanken Grotesk.
