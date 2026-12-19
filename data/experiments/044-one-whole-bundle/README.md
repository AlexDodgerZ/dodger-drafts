# Experiment 044: at most one bundle that is all the main theme

**Problem.** Alex, 18 Dec 2026 (issue 20, seed 295969, pick 3): "Probably not the best to have two whole picks that are nothing but Vehicles, it's a little bit too pidgeonholey". Bundles B and C of that offer were three Vehicle cards each. Five of six critics in cycle 020 reported the late version: the main thread (werewolves with 12 to 20 already held, fliers) filling two or three bundles of an offer.

Experiment 040 (cycle 019) limits bundles *planned* as three of the thread to one an offer. Replaying his pick sixty times with today's engine, one whole Vehicle bundle came in 49 offers and never two by that plan: his second one was an ordinary package for an overlapping theme whose three cards all happened to be Vehicle cards. The limit looked at how a bundle was built, not at what was in it.

**Hypothesis.** If, among the candidate offers, one where two bundles are each three cards of the main thread's family by content counts against the offer, then offers with two such bundles nearly stop, without the main thread being offered less.

**Measure.** In "Themes by stage" (`engine/sim.mjs`): offers where two bundles are each three cards of the main thread (a card supplies it or asks for it), early and late. Watched: offers with one such bundle, the main thread kept, cards of the thread's family per offer, viable decks.

**Risk.** A drafter deep in one theme sees less of it; the offer chosen instead is weaker in some other way.

**Change.** Setting `oneWhole: x`. In `combine()`, which scores every candidate set of three bundles, a set where two bundles are each three cards of the main thread's family gets `x` added to its spread (the quantity kept low). Nothing is forbidden: when every candidate set is like that, one is still dealt.

**Result.** 300 drafts a drafter, same seeds, the cycle's data before the score panels, experiment 043 on in both; power / synergy / loyal / random.

| Measure | Off | On (`0.6`) |
| --- | --- | --- |
| Offers with two bundles of three main-thread cards, picks 1-6 | 1.7 / 2.6 / 2.5 / 2.5% | 0.0 / 0.1 / 0.0 / 0.0% |
| The same, picks 7-12 | 1.3 / 1.6 / 2.2 / 2.3% | 0.0 / 0.0 / 0.0 / 0.1% |
| Offers with two bundles of three cards of the thread's family (the wider count of cycle 019) | 3.3 / 3.6 / 4.3 / 4.3% | 1.6 / 1.4 / 2.0 / 1.6% |
| Offers with one bundle of three of the family | 30.3 / 29.5 / 31.6 / 30.4% | 29.7 / 29.3 / 29.9 / 30.1% |
| Cards of the family per offer (of nine) | 4.08 / 4.06 / 4.11 / 4.16 | 4.05 / 3.90 / 4.04 / 4.06 |
| Offers continuing the main thread (80%+) | 85.3 / 88.0 / 87.8 / 87.3% | 85.4 / 84.7 / 87.0 / 87.7% |
| Viable decks | 94.0 / 97.3 / 100.0 / 96.0% | 93.3 / 96.7 / 99.0 / 99.0% |
| Deck cards with a gap whose needs the deck meets in full | 48.3 / 63.0 / 61.7 / 61.8% | 45.4 / 63.3 / 61.4 / 60.9% |
| Guardrails | 25 of 26 (most-offered card 10.2%, see experiment 043) | all 26 |

**Decision.** Kept at `0.6`. Two whole bundles of the main theme in one offer went from about one offer in fifty to almost never, and the theme is offered as much as before (one whole bundle in three offers in ten, four cards of nine). The synergy drafter's offers continued the main thread three points less often (88.0 to 84.7%, guardrail 80); the other three drafters did not move.

**His pick, replayed.** Sixty offers from his pool before pick 3 (`tools/replay_note.mjs`, counting cards that supply or ask for Vehicles): a bundle of three Vehicle cards in 55 of 60 offers and two such bundles in none, with the setting off and with it on. His offer was the rare case, which fits the one-in-fifty count above; the setting is what removes it across drafts, and the replay cannot show it on his seed.

**What was learned.** The offers were rarer than they felt: by this count two in a hundred. What Alex and the critics describe is partly this and partly the wider thing the critics put as "the main thread fills two or three bundles late", which counts bundles with two cards of the thread as well; that one is in the backlog, since its cure trades against "continue the thread".

**To turn it off.** `oneWhole: 0`.
