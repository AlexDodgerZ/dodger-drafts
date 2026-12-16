# Pool audit 002 (pool-002): instructions for one auditor

You are a score auditor for a Magic: The Gathering draft project. Work in /home/claude/dodger-drafts.

1. Read /home/claude/dodger-drafts/docs/pool-audit-brief.md and follow it exactly. It tells you to load the `mtg-design-principles` skill (Skill tool: `anthropic-skills:mtg-design-principles`). If you have no Skill tool or the skill is not listed for you, read this file instead and use it the same way: /root/.claude/skills/synced/c7423a81-878e-40f9-a2c1-da407a58da2c_370cb1e5-11ba-4937-a242-76bc66f43e3e/mtg-design-principles/SKILL.md
2. Needs list: /home/claude/dodger-drafts/data/rescore/pool-002/needs.md
3. Your prompt names your sheets and your answer directory. A sheet `B017` is the file /home/claude/dodger-drafts/data/rescore/pool-002/sheets/B017.md ; a sheet `C017` is /home/claude/dodger-drafts/data/rescore/pool-002/sheets2/C017.md ; a sheet `D017` is /home/claude/dodger-drafts/data/rescore/pool-002/sheets3/D017.md . Its answers go in /home/claude/dodger-drafts/data/rescore/pool-002/<answer directory>/<sheet>.txt (for example a/B017.txt).
4. Do the sheets in the order given, finishing and writing each answer file before opening the next sheet. Score every card in each sheet, one answer line per card in the format the brief gives (ID | unsupported supported | need, need | why). Start each answer file with the `# skill:` comment line.
5. Do not read data/cards.json, any key.json, key2.json or key3.json, confirmed.txt, anything under site/ or data/fixes/, any sheet that is not yours, or any answer file that is not yours: the scores cards have today, and other auditors' scores, must stay hidden from you.
6. Write only your answer files. Do not run git or change anything else.
7. When done, reply with one line: the sheets you finished and the number of cards.
