# Experiment 059: a color kept in the main deck is one of the deck's

**Problem.** Alex, site note of 24 Dec 2026 (issue 25, seed 454894, pick 10, "Pushed off my colors"): a red-white deck
that had kept Deathleaper, Terror Weapon ({2}{R}{G}) in its main deck since pick 1 while its other green cards went to the
sideboard was shown nine red and white cards. "I feel like the draft should recognize, having kept Deathleaper in my pool
across all these picks, that I do want it to be in my deck and I should be offered either the means to splash it or the
opportunity to select more green cards. I feel like the drafter could be less decisive about locking me into only my two
colors if I have a third, fourth, or fifth color also in my main deck".

The engine knew two kinds of extra color: a three-color card's third color (cycle 019) and an off-color cost (experiment
057). A two-color or one-color card outside the deck's pair counted only once the pool held two of that color with enough
weight. One kept card said nothing.

**Hypothesis.** If a card outside the two colors that stays in a main deck the drafter has tidied counts as holding its
color, offers will carry a way to make that color or another card of it, and a drafter who benches nothing will see no
change.

**Measure.** `tools/kept_color_check.mjs`: a drafter who benches every card outside its two colors after each pick but
keeps the best one (supported score 5 or more). While the card is kept: offers holding a way to make its color, offers
holding a card of its color castable with that color added, either. The simulator has the same drafter as
`SIM_BENCH=keep`. And his own pick, replayed sixty times (`replay.mjs` here, with his log).

**Risk.** A drafter who leaves a stray card in the main deck without meaning it is pulled toward its color.

**Change.** `heldColors: { from: 3, seat: 0.7 }`. In `profile`, when the drafter has benched at least one card and the
main deck has two colors, a nonland card of one or two colors that those two cannot cast makes its outside color held:
the color joins the third-color seat (from pick 4, in seven offers of ten, one ordinary bundle carries a card of it) and
the off-color fixing of experiment 057 (a land, mana creature or artifact, or land search for it, until the deck holds
two). With nothing benched the older rule stands. "Why this?" says which kept card brought the card or the land.

## Result (300 drafts each way, same seeds; 159 drafts kept a card, from pick 4.4 on average)

| Measure | Off | On |
| --- | --- | --- |
| Offers holding a way to make the kept card's color | 46.8% | 56.9% |
| Offers holding a card of its color the deck could then cast | 18.9% | 61.1% |
| Either | 56.2% | 82.8% |
| Such cards per offer | 0.31 | 0.75 |
| Drafts ending with two or more ways to make the color | 69.2% | 81.1% |
| Nonland cards on those offers outside the deck's colors and the kept one | 2.9% | 1.6% |

His pick 10, sixty fresh offers for his main deck as it stood: a way to make green in 31 offers without the rule and 40
with it; a green card he could cast with green added in 6 and 34; either in 34 and 50.

For a drafter who benches nothing the offers are the same card for card (479 offers compared), so the simulator's
guardrails are untouched by construction.

**Decision: kept.** Critics in cycle 026 drafted with it. Of four drafts set up for it, three found a card to keep, and
in each its color came: C06 saw both a source and a card in three of four offers, C05 a source in five of seven offers
and a card in five, C02 a source in two of three. C05 also found the deck's main color pushed out at the first offer after
benching; that was the theme bundle's color choice before pick 7, and experiment 060 now keeps a kept color from
reopening the deck.

**What was learned.** The sideboard is the signal. The same card in a main deck nobody has tidied is noise, and reading it
as intent would chase every stray pick; in a tidied one it is the clearest statement a drafter makes. Two critics could
not run the test because no off-color card worth keeping came after pick 4: a deck that opens in two colors is offered few
of them, which is by design from pick 7 and is the other half of his sentence ("less decisive about locking me into only
my two colors") still to look at. Turn the rule off with `heldColors: null`.
