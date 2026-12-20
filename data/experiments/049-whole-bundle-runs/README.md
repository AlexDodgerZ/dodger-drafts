# Experiment 049: no theme gets a whole bundle three offers running

**Problem.** Alex, 19 Dec 2026: "One whole bundle of a theme right after you start is okay sometimes, shouldn't happen all the time. Definitely shouldn't have a whole bundle of a theme 3+ picks in a row". He also reminded: "you can also have packs where the cards involved support multiple themes and ideally also work well with each other."

Measured as a player sees it (all three cards ask for or supply one theme of the deck's, token makers counted with sacrifice), 42 to 58% of drafts had the same theme whole in three offers running, and a theme the drafter had just started got a whole bundle the next offer every time.

**Hypothesis.** If a just-started theme gets a whole bundle only some of the time, and a theme that was whole in each of the last two offers cannot be whole in the next, then runs of three disappear without the theme leaving the offers: it comes woven with another theme instead.

**Change.** Setting `wholeRun: { startRate, run }`.
- A theme the last pick started gets a whole bundle with chance `startRate` (0.5); otherwise a bundle that weaves it with another theme of the deck.
- `wholeFamilies(cards, deck)`: the deck's themes a bundle is all of, by family, not by the engine's label.
- A theme whole in both of the last two offers (`state.wholeHist`) is planned as a woven bundle; offers that still hold a bundle all of it are set aside when another offer exists.
- When every possible offer holds one, the bundle is opened up: its least valuable card that holds no seat, is not the bundle's lead, and that no card beside it leans on gives way to the best card from the other candidate bundles outside the theme (`b.opened`; "Why this?" says so). No random number is drawn.

**Measure.** Drafts with one theme whole in three offers running; offers with any whole-theme bundle.

**Result.** 300 drafts a drafter, same seeds; "off" is the run with 047 and 048 on. Power / synergy / loyal / random.

| Measure | Off | On, without the last step | On, as shipped (final run) |
| --- | --- | --- | --- |
| Drafts with a theme whole three offers running | 41.7 / 57.7 / 47.3 / 45.7% | 2.0 / 7.0 / 2.7 / 1.7% | 0.3 / 0.3 / 0.3 / 0.0% |
| Offers with a whole-theme bundle | 51.4 / 58.4 / 56.0 / 57.6% | 46.4 / 51.0 / 49.9 / 50.6% | 43.4 / 49.3 / 50.2 / 49.3% |
| Offers continuing the main thread | 84.9 / 85.7 / 87.8 / 86.0% | 85.3 / 85.5 / 87.1 / 86.5% | |
| Late offers with two or more linked cards per bundle | 61.4 / 63.9 / 61.8 / 61.2% | 59.6 / 61.9 / 60.9 / 60.7% | |
| Viable decks | 93.0 / 99.0 / 98.3 / 95.7% | 94.0 / 97.3 / 99.3 / 95.0% | |

The last step was added after the first three runs, because "definitely" does not mean 2 to 7% of drafts. In 200 further drafts with it the count was 0; it opened 7 bundles, 6 of them sacrifice. In the final 300-draft run one draft in 300 still had a run for three of the four drafters: the last step found no card to give way without stranding a card beside it.

**Decision.** Kept.

**What the critics found.** The first version tested by exact tag and passed a ten-draft check; all six critics then showed it missing runs, because one theme travels under several tags (sacrifice as tokens, death triggers, outlets and payoffs; graveyard as mill, reanimation and recursion). The test is now by family and by what is in the bundle.

**What was learned.** Check a rule about what a player sees with the player's reading, not the engine's label. Sacrifice is the theme that fills bundles most easily: nearly every case left for the last step was a sacrifice deck.

**To turn it off.** `wholeRun: null`.
