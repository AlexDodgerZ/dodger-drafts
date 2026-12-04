# Experiment 005: a card that names a creature type starts a thread

**Problem.** Alex, flag issue #3 (seed 989058, pick 3): "I just took a Dragon synergy card, no Dragons or Dragon support". The card
was Atarka, World Render. Same issue, seed 178941 pick 10, after Boneyard Scourge: he wanted "a Dragon… or maybe a Changeling since my
deck also has some Zombie synergies".

**What was wrong.** A thread was only started by a card whose supported score is above its unsupported score. Atarka is strong on
its own, so its two scores are equal, so it started nothing. It also had no need at all in the data: "Dragons you control" was not read.

**Change.** Two parts. A text rule in `prepareCards`: a card that speaks of a creature type it does not make itself ("Dragons you
control", "another Zombie", "Elf spells") wants that type (546 cards gained a tribe this way). And `tribalThreads`: any pool card
that names a tribe starts a thread for it, whatever its scores.

**Measure.** Offers continuing the thread just started, counted with tribal threads included (the old count could not see them).

## Result (100 drafts per drafter, `ab-100.txt`)

| Measure | Off | On |
| --- | --- | --- |
| Offers continuing the thread just started | 89.8-94.6% | 98.5-99.8% |
| Offers continuing a pool thread | 97.4-99.3% | 99.7-100% |
| Viable decks | 90-97% | 89-96% |
| Deck score | 118.1-120.9 | 117.4-120.9 |
| Most-offered card | 7.2% of drafts | 8.5% |

Nothing else moved outside noise. **Kept** (on by default).

**Side effect, fixed in the same cycle.** A changeling answers every tribe's thread, so once tribes started threads the same few
changelings (Feisty Spikeling, Gangly Stompling, Webweaver Changeling) reached 8-11% of drafts and broke the variety guardrail in one
run. Thread and package bundles on a tribe now pick a changeling 0.4 times as readily as a real member of the tribe. Alex asked for
"maybe a Changeling", so they still come, less often.

**On Alex's flagged picks.** See `docs/cycles/003.md`.
