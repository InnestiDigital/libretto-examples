# Seven agent skills: libretto-agent-skills

Your agent gets written instructions for seven jobs, such as editing a draft, checking a page on a phone or preparing a publication. This example installs them in a project, checks that they are complete and removes them.

- **For**: people whose agent supports skills, in Claude Code or another client.
- **Skip it if**: you use the [Claude Code plugin](../claude-code-plugin/), which already includes them.
- **You need**: Node.js 22.20 or later, git, macOS or Linux. A connection to Libretto to use them on a site.
- **Tested with**: commit `c5e54fb`, installed with `skills` 1.12.2. The repository has no numbered releases.

Skills give no new permission: your agent can do what your account allows, as before.

## Install

Run each block from this folder. For another client, change `claude-code`. The long code after `#` is the version tested here: leave out `#` and the code for the newest one.

<!-- step:install -->
```sh
npx --yes skills@1.12.2 add https://github.com/InnestiDigital/libretto-agent-skills#c5e54fb7183ea909fe44c44811745daa08fafa34 --skill '*' --agent claude-code --yes > install.log
ls .claude/skills
```

Expected result:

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

The installer writes down which version it took:

<!-- step:version -->
```sh
node -e "const { skills } = JSON.parse(require('fs').readFileSync('skills-lock.json')); for (const [name, skill] of Object.entries(skills)) console.log(name, skill.commit.slice(0, 7))"
```

Expected result:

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

Each skill comes with the reference files it needs. [check-links.mjs](check-links.mjs) looks for missing ones.

<!-- step:references -->
```sh
node check-links.mjs
```

Expected result:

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

## Remove one

<!-- step:remove-one -->
```sh
npx --yes skills@1.12.2 remove libretto-publish --agent claude-code --yes > remove.log
ls .claude/skills
```

Expected result:

```text
libretto-admin-browser
libretto-design-system
libretto-editing
libretto-report-issue
libretto-site-brief
libretto-visual-check
```
<!-- /step -->

## If the agent ignores a skill

Start a new session in the folder where you installed the skills: clients read them at the start. Then name the skill in your request, for example "Use libretto-visual-check on the home page".

## Clean up

<!-- step:clean -->
```sh
rm -rf .claude skills-lock.json install.log remove.log
```
<!-- /step -->
