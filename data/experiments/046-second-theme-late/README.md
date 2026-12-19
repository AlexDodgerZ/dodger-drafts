# Experiment 046: late in the draft, the deck's second theme gets a bundle of its own

**Problem.** Five of six playtest critics in cycle 021 saw a deck's theme vanish from the offers once another had more cards behind it:

- seed 819386 (C03): nine Giants and two Giant payoffs, no Giant in picks 8 to 12; the slots went to "artifacts", fed by Food tokens;
- seed 593990 (C01): Baru, Wurmspeaker and six Wurms, seven offers with no Wurm from pick 4; eleven of 27 bundles were "lifegain";
- seed 545019 (C01): Zombies behind "tokens"; seed 414541 (C04): seven Rats and three Rat payoffs, no Rat in seven offers; seed 722400 (C02): the attacks-alone theme behind "removal".

Alex's principles: 10 Dec 2026, "end-state decks might want 2-4 different synergy threads"; 18 Dec, "more of a focus on existing themes" late.

**Where it came from.** Not from experiments 043 and 044: replaying the Giants pool with either off gave the same counts. An offer plans for one thread unless one has just started. That thread is drawn by the cube of its strength, and strength adds 1 or more for every card that asks for a tag and 0.5 for every card that supplies it, so tags many cards touch (artifacts 16, discard 15 in the Giants pool at pick 11) outgrow a creature type with ten members and two payoffs (11). The Giants were the main thread in about one offer in seven and otherwise came only when a woven bundle happened to link through them.

**Hypothesis.** If, from pick 6, the strongest threads of other families than the main one are offered a bundle of their own some of the time, a deck with two or three themes keeps seeing all of them late, without the main thread being offered less.

**Measure.** New in `engine/sim.mjs`, "The deck's other themes late": for picks 7-12, offers with a bundle continuing the deck's second thread (two of three cards), offers with any card of it, and, for a creature type the deck holds five creatures of and a card asking for, offers with a card of that type. And the critics' own pools: forty offers dealt from the pool before picks 7, 9 and 11, counting offers that hold a card of the starved theme.

**Risk.** A third slot spoken for late leaves less room for removal, lands and the third color, which live in ordinary slots.

**Change.** Setting `secondThread: { from, rate, min }`. From pick `from` + 1, when no thread has just started, with chance `rate` one thread of another family than the planned one, worth `min` or more, gets the second planned slot. It is drawn by strength, a creature type or card type counting double (every theme the critics saw starved was one). The main thread then comes woven (two of its cards beside a second synergy), so the offer still holds at most one bundle that is all one theme; after a whole bundle last offer the second theme comes woven too. "Why these three?" says which bundle is the second theme's.

**Result.** 300 drafts a drafter, same seeds, experiment 045 on in both; power / synergy / loyal / random.

| Measure | Off | On (`{ from: 5, rate: 0.6, min: 5 }`) |
| --- | --- | --- |
| Late offers with a bundle continuing the second thread | 60.4 / 61.9 / 64.5 / 64.5% | 66.0 / 66.3 / 68.2 / 64.3% |
| Late offers with any card of the second thread | 85.5 / 88.3 / 87.9 / 87.2% | 89.6 / 88.8 / 89.8 / 89.1% |
| Late offers with a card of a creature type the deck has five of and asks for | 60.3 / 70.6 / 72.2 / 68.1% | 68.1 / 68.1 / 69.5 / 69.3% |
| Offers continuing the main thread (80%+) | 86.4 / 85.9 / 87.0 / 86.6% | 87.2 / 88.6 / 89.0 / 88.0% |
| Viable decks | 94.3 / 97.3 / 100.0 / 98.7% | 94.0 / 99.0 / 99.7 / 97.0% |
| Offered cards tied to the deck two ways or more | 60.7 / 60.6 / 62.7 / 63.1% | 60.5 / 62.7 / 62.4 / 61.4% |
| Drafts ending with 2 to 5 rares | 73.7 / 77.0 / 85.0 / 83.0% | 76.7 / 79.0 / 78.0 / 80.7% |
| Offers with a fixing land | 37.0 / 37.5 / 37.1 / 38.1% | 38.3 / 38.0 / 37.4 / 37.9% |
| Most-offered card | 9.1% | 7.8% |
| Guardrails | all 26 | all 26 |

The critics' pools, offers holding a card of the starved theme out of 120 (forty each before picks 7, 9 and 11), with 045 off in both columns:

| Pool | Off | On |
| --- | --- | --- |
| Giants (seed 819386) | 31 | 55 |
| Rats (seed 414541) | 36 | 52 |
| Wurms (seed 593990) | 14 | 37 |

**Decision.** Kept at `from: 5, rate: 0.6, min: 5`. Across all drafts the effect is modest (a bundle for the second thread in four more late offers in a hundred, for three of four drafters), because in most decks the second thread by strength is a broad one that was being seen anyway. In the pools the critics complained about, the starved theme is on offer one and a half to two and a half times as often. Nothing got worse beyond what two runs differ by; the loyal drafter's rare count (85 to 78%) is the one to watch.

**What was learned.** The average hides the complaint: the creature-type measure reads 69% before and after, while a deck that has fallen behind a broad tag sees its type in one late offer in four. A measure of the tail (drafts where a staked theme is absent from most late offers) is needed. And this experiment treats the symptom. The cause is how strength is counted, which is in the backlog with the five seeds.

**To turn it off.** `secondThread: null`.
