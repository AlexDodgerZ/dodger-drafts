# Pool audit 001 (11 Dec 2026)

Alex: "have a set of agent auditors use the /mtg-design-principles skill to evaluate the supported + unsupported scores of every card in the pool, rescoring whenever possible. If it's feasible resource-wise to have the agents use Fable, do that, otherwise having them use Opus is fine." He will look at scores by hand afterwards, on the audit page.

## What was done

- Every card (26,419) was read once by an auditor who could not see its scores, with the `mtg-design-principles` skill loaded (every answer file says so), the scoring guide, and the card's "looks for" line. Brief: `docs/pool-audit-brief.md`. Tool: `tools/pool_audit.py`.
- Where that auditor gave today's two scores exactly, the card is confirmed. Where not (17,058 cards, 65%), a second auditor read it blind, in a different order, and each score became the middle of three votes: the old score and the two auditors.
- Alex's own scores (34 cards) were read like the rest, unmarked, as the measure, and never changed.
- Model: Opus. In a pilot of 126 cards with one Fable and one Opus auditor, on the 16 of Alex's cards the guide does not name, Opus was off by 0.94 alone and 0.69 supported (14 of 16 within a point on both) and Fable by 0.94 and 0.94 (11 of 16), with Fable half a point high and 2.7 times slower. `data/rescore/pilot-001/`.
- 64 agents, about 13 million tokens, about 35 minutes: 43 for the first read, 21 for the second (two of them run again, below).

## Result

| | Cards |
| --- | --- |
| Re-scored | 11,583 (44%) |
| of those, by 2 or more on either score | 1,659 |
| Confirmed by the first auditor | 9,327 |
| Kept after a second read (the second auditor sided with the old score) | 5,475 |
| Alex's own, left alone | 34 |

- Scores came down: alone 3.85 to 3.60 on average, supported 4.45 to 4.22. Cards at 7 or more alone: 1,791 to 1,000. Cards with a gap: 9,291 to 10,201.
- Changes by size (alone): 6,500 down one, 1,600 up one, 900 down two, 140 up two, about 130 further.
- Every card now has a one-line reason on the audit page, changed or not (`data/fixes/cycle-015b-pool-audit.txt`, `data/rescore/pool-001/confirmed.txt`). Before, half the pool had none.
- Fix files are applied in name order, and two sorted after every cycle and overrode it (`rescore-trial-001.txt`, `outside-pool-add.txt`). They are renamed so files apply in time order (`data/fixes/README.md`). One card changes from that: Marang River Prowler 3/5 to 3/3, as cycle 006 meant.

## How far to trust it

- Against Alex, on the 16 of his cards the scoring guide does not name, the first auditor was off by 0.94 alone and 1.19 supported, within a point on both for 11 of 16. That is where the cycle panels were (0.9). On all 34 it was 0.44 and 0.56, but 18 of those are anchors the auditors had read. So this pass made the pool consistent, reasoned and uniformly read with the skill; it did not make it measurably closer to his judgment than a panel does.
- Two auditors agree with each other exactly on both scores 39% of the time, and within a point 93%.
- Two second-read agents (1,800 cards) reported that their read of the scoring guide was blocked and scored without it. Both were run again with the guide. Their no-guide answers against the with-guide ones on the same 900 cards: the same on both scores 58%, within a point 98%, no bias. Kept in `data/rescore/pool-001/b-noguide/`.
- Several agents' own format checks printed a few lines of other auditors' answer files after their own were written. Nothing was changed.

## What it does to drafts

- Simulator, 60 drafts a drafter, before and after: all 25 guardrails hold; viable decks 97 / 100 / 100 / 100% to 98 / 100 / 100 / 100%.
- Numbers that are counted against a fixed score moved with the scale: decks with 18 cards at 4.5 or better fell from 23-60% to 3-15%, and cards at 3 or less in decks rose from 14-27% to 23-36%. The engine's own fixed points are on the old scale too (`qualityWeight`: a 3 is drawn at 0.8 and a 2 at 0.45; `splashMinPu` 6; `outlierPu` 9): about 1,600 more cards now sit at 3 or less and are drawn less often.

## Decisions for Alex

1. The scale sits a quarter point lower. Leave the engine's fixed points where they are (weak cards a little rarer, fewer splash-worthy cards), or move them with the scale?
2. Tens went from seven cards to four and nines from 102 to 62. Is the top that thin by your reading?
