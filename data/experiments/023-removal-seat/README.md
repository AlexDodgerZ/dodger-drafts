# Experiment 023: a seat for removal

**Problem.** Experiment 020 (cycle 009) leaned the weights toward removal from pick 2 and halved the offers with none. Three
critics that cycle still went four or five picks without removal they could cast, all in green pools (green, green-white,
green-blue). A weight cannot bring what a color has little of: it multiplies the chance of each removal spell, and when
there are few of them in the shortlist the bundle still comes up without one.

**Change.** `removalSeat: { from: 2, until: 8, rate: 1 }`. Like the land seat: from the third offer to the ninth, while the
pool has no removal, one ordinary bundle of the offer (not a theme bundle, not the one carrying the land; an in-color bundle
first) has its weakest filler card replaced by a removal spell the pool's two main colors can cast, drawn from every unseen
one, not from the bundle's shortlist. Where none is left, the nearest thing: bounce, a tapper, theft. The seat ends once the
pool holds one removal spell. Experiment 020's weight stays.

**Measure.** Offers 3 to 6 shown to a pool with no removal: how many hold none it can cast.

## Result (300 drafts per drafter, pool after the old-border cull; `off-300.txt`, `on-300.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Offers 3-6 to a pool with no removal that hold none it can cast | 10.5 / 29.4 / 29.0 / 30.4% | 0 / 15.2 / 8.9 / 10.2% |
| Pools ending with one removal spell or none | 0 / 0.3 / 1.3 / 0.7% | 0 / 0 / 0.7 / 0% |
| Viable decks | 91.7 / 96.0 / 99.7 / 98.0% | 92.3 / 98.0 / 99.7 / 96.7% |
| Deck score | 117.7 / 120.2 / 119.6 / 116.0 | 117.6 / 119.7 / 119.4 / 116.5 |
| Offers continuing the pool's main thread | 82.8 / 84.3 / 84.5 / 82.7% | 83.0 / 83.4 / 82.0 / 83.7% |
| What a just-taken card points at, on offer within two picks | 81.2 / 82.7 / 84.0 / 82.0% | 83.8 / 83.2 / 84.6 / 84.1% |
| Supported synergy cards in decks (synergy / loyal) | 19.9 / 19.1% | 18.9 / 20.0% |

**Kept.** Dry offers fell to about a third of what they were for every drafter, and nothing else moved beyond the draw. It
is not zero: the seat needs an ordinary bundle with a card it may replace, and an offer with two theme bundles and a land
has none. New guardrail: under 25%.

Runs of four offers with no castable removal between picks 3 and 9 did not change (about 5% of drafts): those are pools
that already hold one removal spell, where the seat is off. Whether a pool with one removal spell should keep the seat is
a question of how much removal a draft deck should end with; left as it is.
