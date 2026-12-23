# Esempi di Libretto

Esempi piccoli e completi degli strumenti di Libretto per chi sviluppa, tutti su un festival corale inventato, Canto. Ogni cartella è indipendente: contiene i suoi file, i comandi da eseguire, il risultato che hanno dato e come fare pulizia.

[Read in English](README.md)

| Voglio | Esempio |
| --- | --- |
| Collegare il mio client | [create-librettocms](create-librettocms/README.it.md) |
| Installare tutto per Claude Code | [claude-code-plugin](claude-code-plugin/README.it.md) |
| Far caricare al mio agente i file del computer | [files-mcp](files-mcp/README.it.md) |
| Dare istruzioni scritte al mio agente | [agent-skills](agent-skills/README.it.md) |
| Mostrare i contenuti pubblicati nella mia app | [client](client/README.it.md) |
| Controllare un manifesto prima della stampa | [pdfx4-check](pdfx4-check/README.it.md) |
| Portare i testi da un altro CMS | [libretto-migrations](libretto-migrations/README.it.md) |
| Confrontare i costi con Sanity | [libretto-sanity-savings-audit](libretto-sanity-savings-audit/README.it.md) |

Se modifichi il tuo sito in Libretto e ti trovi bene, non ti serve nessuno di questi strumenti.

## Controllali tutti

Servono Node.js 22.20 o successivo, git, Python 3 e `curl`, e una connessione di rete per scaricare i pacchetti. Verificato su Linux, non ancora su macOS.

```sh
node verify.mjs
```

Aggiungi i nomi per eseguirne solo alcuni, per esempio `node verify.mjs client pdfx4-check`. Ogni comando delle pagine viene eseguito in una copia temporanea, con una cartella home vuota e senza i tuoi token. Il controllo non passa se cambia un risultato, un codice di uscita o una pagina, o se la pulizia lascia qualcosa. Nessun esempio fa l’accesso, carica file o pubblica.

## Aggiorna un esempio

1. Cambia la versione nei comandi, in `example.json` e nelle due pagine.
2. Esegui `node verify.mjs <nome> --update`. Registra il nuovo risultato e riscrive i blocchi tra `<!-- step:... -->` e `<!-- /step -->`.
3. Leggi le differenze, poi esegui `node verify.mjs <nome>`.

I risultati registrati vengono da Linux.

[Licenza MIT](LICENSE) · Innesti Digital. Il manifesto usa Bricolage Grotesque e Hanken Grotesk.
