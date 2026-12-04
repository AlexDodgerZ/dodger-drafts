# Experiment 007: the thread slot goes to the thread the pool is really in

**Problem.** Four of seven critics in cycle 003 (C02, C03, C05, C06): the pool's main theme was dropped for many picks while the
"offers continue a pool thread" guardrail still passed. A pool with eleven Allies was shown no Ally for four picks; a pool with eleven
Elves likewise. Alex's principle (3 Dec 2026): "you should give me a pool that's clearly at least mostly continuing that theme".

**What was wrong.** Experiment 004 gave one slot to "a thread", picked at random among the pool's threads, and both slots to a brand
new one-card thread whenever there was one. A pool has many small threads, so the big one usually lost the draw, and the guardrail
counted any thread as success.

**Change.** `threadByWeight`: the first thread slot goes to a thread picked by weight (`threadStrength` cubed: cards that ask for the
theme count most, cards that feed it count half); a second slot still goes to a thread that has just started. New measure in the sim:
offers continuing the pool's main thread (`mainThread`: the strongest, once it is worth three cards).

## First way: weight only (100 drafts per drafter, `ab-100-first-way.txt`)

Main thread continued 61-64% → 87-89%. Cost: viable decks for the power drafter 91% → 84%, random 98% → 92%. The thread bundle now
came every pick for the same theme and its support cards were whatever fed the theme, strong or not.

## Second way: thread support leans hard to stronger cards (`ab-100-second-way.txt`)

Support cards weighted by (0.3 + score/4) squared. Main thread 62-66% → 84-89%, deck score +3.5 to +4.2 for every drafter, but decks
with 2-5 rares fell (synergy drafter 91% → 67%): the stronger cards are the rare ones. Power-drafter viable decks still 91% → 84%.

## Third way: lean gently, and fix the deck builder (`sim-100-third-way-off.txt`, `sim-100-third-way-on.txt`)

Support weighted by 0.3 + score/4 (not squared). The lost viable decks turned out to be decks short of creatures, which is the deck
builder's doing, not the offers' (experiment 008), so this run has the creature floor on in both arms.

| Measure | Off | On |
| --- | --- | --- |
| Offers continuing the pool's main thread | 62-65% | 86-88% |
| Viable decks (power / synergy / loyal / random) | 99 / 100 / 100 / 99% | 96 / 100 / 100 / 99% |
| Deck score | 117.2-121.1 | 119.0-122.5 |
| Decks with 2-5 rares (power / synergy / loyal / random) | 85 / 91 / 78 / 86% | 89 / 77 / 82 / 83% |
| Offers continuing the thread just started | 98.8-99.8% | 98.3-99.0% |
| Guardrails | variety broken (10.5%) | all hold |

**Kept** (on by default), third way. What it costs: the synergy drafter's decks land in the 2-5 rare band less often (still above
the 60% guardrail), and the power drafter loses about three points of viable decks. A guardrail was added: at least 80% of offers
continue the pool's main thread.
