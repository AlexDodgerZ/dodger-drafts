# Experiment 040: room beside the theme

**Problem.** Alex, 17 Dec 2026 (issue 13, seed 364048, pick 6, a dungeon pool): "I feel in general there's a pattern of continuously offering me packs that have all three cards related to a continuing theme. Here, I've had multiple picks in a row where I get offered a choice that's three dungeon cards. It's nice to have that theme supported, but it's giving me too much access to dungeon cards. We should get more packs that are like 1 dungeon card, and two other cards that might be following different synergy threads or are just generically good. That's fine to happen every so often if needed, but we shouldn't consistently be seeing picks with three dungeon cards in every offering." Five of this cycle's eight critics reported the same (C03, C06, C07, C08 and C04), and it was on the backlog for the third cycle running. Replaying his pool sixty times: 4 bundles with three venture cards, 74 with two and 39 with one, of 180.

Where the bundles of three came from (`node tools/thread_check.mjs`, 120 drafts): 36% of offers to a pool with a thread held a bundle that was all one theme, and nearly all of those were planned that way (33.5% of offers), not accidents of ordinary bundles (6%). The plan left both thread bundles whole whenever a thread had just started (28% of offers wove nothing), and ordinary package bundles chose their theme with a weight toward the pool's own themes, so they added more of the same family beside the thread bundle.

**Hypothesis.** If a whole bundle of the main theme is planned at most every other offer, a thread that has just started gets one bundle of its own beside a woven bundle of the main thread, the extra woven bundles hold one card of the thread, and ordinary packages look outside the main thread's family, then fewer bundles will hold three cards of the theme and more will hold one, while some bundle of every offer still continues the theme.

**Measure.** New in `engine/sim.mjs`, "Main thread per bundle": bundles holding three, two, one and no card of the main thread's family, and family cards per offer. Also the standing measures: offers with a bundle of three of the main thread (guardrail under 40%), spread over two or three bundles (40% or more), offers continuing the main thread (80% or more) and the thread just started (90% or more).

**Risk.** The thread is continued less often; a thread that just started gets less; fewer real links to the pool.

**Change.** Setting `themeRoom: { same, both, lead }`. In `nextOffer`'s thread plan: when a new thread takes both thread slots, the second becomes a woven bundle with one card of it; when the last offer held a whole thread bundle, this offer's are woven; with `lead`, the main thread's bundle is woven whenever a new thread has its own bundle in the same offer; the extra woven bundles are the one-card form 85% of the time (`both: 0.15`, against 0.5). In `buildBundle`, an ordinary package's weight for a theme of the main thread's family is multiplied by `same` (0.15).

**Result.** 300 drafts a drafter, same seeds, the cycle's final data. "Before" has experiment 039 on; the last two columns also have 041 on (the first form and the `lead` form were run beside it).

| Measure (power / synergy / loyal / random) | Before | First form | First form + 041 | With `lead` + 041 |
| --- | --- | --- | --- | --- |
| Bundles holding three cards of the main thread's family | 15.6 / 16.3 / 16.2 / 15.9% | 13.4 / 13.3 / 13.0 / 13.0% | 13.6 / 12.8 / 13.9 / 13.8% | 9.7 / 11.2 / 11.7 / 10.5% |
| Bundles holding one | 26.7 / 25.9 / 25.9 / 25.6% | 29.7 / 28.8 / 28.6 / 28.3% | 30.2 / 29.0 / 28.3 / 28.6% | 29.7 / 27.8 / 29.0 / 28.2% |
| Offers with a bundle of three of the family | 37.2 / 38.0 / 37.9 / 37.7% | 34.0 / 34.6 / 33.6 / 33.9% | 35.5 / 32.9 / 35.9 / 35.8% | 26.0 / 28.9 / 30.9 / 27.6% |
| Offers with two such bundles | 8.8 / 9.5 / 9.9 / 9.3% | 5.8 / 4.8 / 5.1 / 4.9% | 4.8 / 4.8 / 5.5 / 5.2% | 3.1 / 4.4 / 3.9 / 3.7% |
| Family cards per offer (of nine) | 4.38 / 4.34 / 4.38 / 4.34 | 4.18 / 4.11 / 4.06 / 4.05 | 4.21 / 4.10 / 4.18 / 4.10 | 3.93 / 4.01 / 4.10 / 3.92 |
| Offers continuing the main thread (80%+) | 86.9 / 87.9 / 88.3 / 87.4% | 84.4 / 86.4 / 86.9 / 86.0% | 86.4 / 87.4 / 87.2 / 86.1% | 84.1 / 86.9 / 87.0 / 84.5% |
| Offers continuing a thread just started (90%+) | 93.7 / 93.1 / 94.6 / 93.2% | 93.5 / 92.4 / 93.9 / 92.8% | 94.2 / 93.5 / 94.0 / 93.3% | 92.7 / 93.5 / 93.9 / 93.1% |
| Viable decks | 95.3 / 97.7 / 99.3 / 97.7% | 95.3 / 97.7 / 99.0 / 96.7% | 94.0 / 97.7 / 99.0 / 99.0% | 95.0 / 96.0 / 99.0 / 97.7% |
| Guardrails | all 26 | all 26 | all 26 | all 26 |

Against the engine with nothing on, offers with a bundle of three cards of the exact main thread went from 27-29% to 16-19%, and offers that spread it over two or three bundles from 54-56% to 60-62%.

**Decision.** Kept, in the `lead` form; `themeRoom` is on by default.

**What was learned.** The first form moved the count by three points because it only touched offers where one new thread took both slots or a whole bundle had just been shown; the bulk was the main thread's own bundle beside a new thread's. A bundle with two cards of the theme is still the commonest shape (36%): the woven form that keeps the thread "continued" by the measure is two cards and a bridge. Getting to "mostly one" means changing what counts as continuing a thread, which is a question for Alex, not a dial.
