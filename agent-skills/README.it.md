# Sette competenze per agenti: libretto-agent-skills

Il tuo agente riceve istruzioni scritte per sette lavori, per esempio modificare una bozza, controllare una pagina sul telefono o preparare una pubblicazione. L’esempio le installa in un progetto, controlla che siano complete e le toglie.

- **Per chi**: chi ha un agente che supporta le competenze, in Claude Code o in un altro client.
- **Non ti servono se**: usi il [plugin per Claude Code](../claude-code-plugin/README.it.md), che le comprende già.
- **Cosa serve**: Node.js 22.20 o successivo, git, macOS o Linux. Per usarle su un sito serve il collegamento a Libretto.
- **Provate con**: commit `c5e54fb`, installato con `skills` 1.12.2. Il repository non ha versioni numerate.

Le competenze non danno nuovi permessi: l’agente può fare ciò che il tuo account consente, come prima.

## Installa

Esegui ogni blocco da questa cartella. Per un altro client, cambia `claude-code`. Il codice lungo dopo `#` è la versione provata qui: togli `#` e il codice per avere la più recente.

<!-- step:install -->
```sh
npx --yes skills@1.12.2 add https://github.com/InnestiDigital/libretto-agent-skills#c5e54fb7183ea909fe44c44811745daa08fafa34 --skill '*' --agent claude-code --yes > install.log
ls .claude/skills
```

Risultato atteso:

```text
libretto-admin-browser
libretto-design-system
libretto-editing
libretto-publish
libretto-report-issue
libretto-site-brief
libretto-visual-check
```
<!-- /step -->

Il programma di installazione annota quale versione ha preso:

<!-- step:version -->
```sh
node -e "const { skills } = JSON.parse(require('fs').readFileSync('skills-lock.json')); for (const [name, skill] of Object.entries(skills)) console.log(name, skill.commit.slice(0, 7))"
```

Risultato atteso:

```text
libretto-admin-browser c5e54fb
libretto-design-system c5e54fb
libretto-editing c5e54fb
libretto-publish c5e54fb
libretto-report-issue c5e54fb
libretto-site-brief c5e54fb
libretto-visual-check c5e54fb
```
<!-- /step -->

Ogni competenza porta con sé i file di riferimento che le servono. [check-links.mjs](check-links.mjs) cerca quelli mancanti.

<!-- step:references -->
```sh
node check-links.mjs
```

Risultato atteso:

```text
libretto-admin-browser · 1 files, 0 missing
libretto-design-system · 27 files, 0 missing
libretto-editing · 35 files, 0 missing
libretto-publish · 3 files, 0 missing
libretto-report-issue · 2 files, 0 missing
libretto-site-brief · 29 files, 0 missing
libretto-visual-check · 3 files, 0 missing
```
<!-- /step -->

## Togline una

<!-- step:remove-one -->
```sh
npx --yes skills@1.12.2 remove libretto-publish --agent claude-code --yes > remove.log
ls .claude/skills
```

Risultato atteso:

```text
libretto-admin-browser
libretto-design-system
libretto-editing
libretto-report-issue
libretto-site-brief
libretto-visual-check
```
<!-- /step -->

## Se l’agente ignora una competenza

Apri una nuova sessione nella cartella in cui le hai installate: i client le leggono all’avvio. Poi nominala nella richiesta, per esempio "Usa libretto-visual-check sulla home".

## Fai pulizia

<!-- step:clean -->
```sh
rm -rf .claude skills-lock.json install.log remove.log
```
<!-- /step -->
