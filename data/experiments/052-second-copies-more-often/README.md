# Experiment 052: second copies come more often

**Problem.** With a card that wants two of one name in the deck (Pyromancer Ascension, Harness the Storm, Frostpyre Arcanist and ten more), one offer in six held a second copy and about half of such decks saw one within four offers (experiment 050). Alex, 21 Dec 2026: "Second copies can probably happen more often yeah".

**Why it was rare.** Turning the chance up was not enough: at a chance of 1 the figure only went from 17% to 21%. The copy was allowed only in a bundle that was neither a theme's own nor woven, and from the middle of a draft nearly every bundle is one or the other.

**Hypothesis.** If any bundle can carry the copy, with the same care as elsewhere (no seat, not the bundle's lead, nothing beside it left without support), the same chance of 0.5 gives a copy in about half the offers.

**Change.** `sameName: { rate: 0.5, any: true }`. The card that gives way is the least valuable one that holds no seat, is not the bundle's lead and whose leaving strands no card beside it. A plain bundle is preferred to a theme's own, and a bundle whose other cards the deck can cast is preferred strongly: critic C03 (seed 230518) got a second Ornithopter of Paradise beside two white cards in a green-blue deck.

**Measure.** As for 050: each of the 13 askers put into a deck after pick 4 of 12 drafts, and the next four offers counted. The 300-draft run cannot see it (the askers are 0.2 of every 1,000 cards offered).

**Result.**

| Measure | Cycle 022 (`{ rate: 0.5 }`) | Now (`{ rate: 0.5, any: true }`) |
| --- | --- | --- |
| Offers holding a second copy, asker in the deck | 101 of 624 (16%) | 340 of 624 (54%) |
| Decks offered at least one in four offers | 90 of 156 (58%) | 149 of 156 (96%) |
| Fewest and most by asker, of 48 offers | 1 (Mishra) to 10 | 21 (Mishra) to 32 |
| Any bundle, at other chances | | 0.75: 73% of offers; 1: 94% |

**Decision.** Kept at 0.5: about every other offer, and nearly every such deck sees a copy within four offers. `rate` is the dial if he wants more or fewer.

**What the critics saw.** C03 (build-around, seed 230518) took March of Burgeoning Life's bundle with two Sagu Maulers at pick 1, Mirror Box at pick 2, and was offered copies at picks 5 and 10. C06 collected six Nazgûl, which is the older rule for self-named cards, not this one. The other four critics never held an asker.

**To turn it off.** `sameName: { rate: 0.5 }` is cycle 022; `sameName: null` stops copies altogether.
