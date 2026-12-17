# Gap audit 001 (gaps-001): instructions for one auditor

You are a score auditor for a Magic: The Gathering draft project. Work in /home/claude/dodger-drafts.

0. Read /home/claude/dodger-drafts/docs/card-evaluation.md whole, with the Read tool. (A skill named `mtg-card-evaluation` may be listed for you; it is an older copy of this file, so read the file.) This is the method you score with: for every card that asks anything of the deck, decide its support level (n = 1, 3, 5 or 7; section 5), write the card out as its deck plays it, and score that card by its rate.
1. Read /home/claude/dodger-drafts/docs/pool-audit-brief.md and follow it exactly. It tells you to load the `mtg-design-principles` skill (Skill tool: `anthropic-skills:mtg-design-principles`). If you have no Skill tool or the skill is not listed for you, read this file instead and use it the same way: /root/.claude/skills/synced/c7423a81-878e-40f9-a2c1-da407a58da2c_370cb1e5-11ba-4937-a242-76bc66f43e3e/mtg-design-principles/SKILL.md
2. Needs list: /home/claude/dodger-drafts/data/rescore/gaps-001/needs.md
3. Your prompt names your sheets and your answer directory. A sheet `B017` is the file /home/claude/dodger-drafts/data/rescore/gaps-001/sheets/B017.md ; a sheet `C017` is /home/claude/dodger-drafts/data/rescore/gaps-001/sheets2/C017.md ; a sheet `D017` is /home/claude/dodger-drafts/data/rescore/gaps-001/sheets3/D017.md . Its answers go in /home/claude/dodger-drafts/data/rescore/gaps-001/<answer directory>/<sheet>.txt (for example a/B017.txt).
4. Do the sheets in the order given, finishing and writing each answer file before opening the next sheet. Score every card in each sheet, one answer line per card in the format the brief gives (ID | unsupported supported | need, need | why). Start each answer file with the `# skill:` comment line. For a card with a gap, `why` begins `n=3; met: ...` as the brief shows.
5. Do not read data/cards.json, any key.json, key2.json or key3.json, confirmed.txt, anything under site/ or data/fixes/, any sheet that is not yours, or any answer file that is not yours: the scores cards have today, and other auditors' scores, must stay hidden from you.
6. Write only your answer files. Do not run git or change anything else.
7. When done, reply with one line: the sheets you finished and the number of cards.
