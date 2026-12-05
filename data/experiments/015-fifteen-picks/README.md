# Test 015: fifteen picks instead of twelve

**Question.** Alex, 4 Dec 2026, on offering more lands: "If it ends up being too tricky to build a good deck we can maybe
increase the number of total picks to 15 instead of 12 but we won't do that. First increase the percentage of land offers and
then after running tests give me your recommendation."

**Setup.** `overrides.json`: 15 picks, with the phases stretched in proportion (pivots until pick 7). Same engine as the
12-pick run beside it (experiments 013 and 014 on), 150 drafts per drafter, same seeds.

| Measure (power / synergy / loyal / random drafter) | 12 picks | 15 picks |
| --- | --- | --- |
| Viable decks | 91 / 98 / 98 / 98% | 87 / 98 / 100 / 95% |
| Deck score | 116.6 / 119.5 / 118.4 / 115.9 | 124.0 / 124.7 / 123.0 / 121.9 |
| Decks with 18+ strong cards | 15 / 36 / 42 / 19% | 57 / 88 / 85 / 71% |
| Decks with 2-5 rares | 78 / 79 / 83 / 79% | 67 / 70 / 77 / 78% |
| Decks averaging 2-3 mana | 57 / 49 / 52 / 52% | 39 / 43 / 39 / 41% |
| Lands taken per draft | 1.55 / 1.37 / 0.93 / 1.55 | 2.16 / 1.80 / 1.38 / 1.92 |
| Drafted lands in the deck | 0.97 / 0.81 / 0.70 / 1.02 | 1.23 / 1.03 / 1.12 / 1.19 |
| Decks with 3+ cards of a third color | 3 / 3 / 0 / 2% | 15 / 7 / 0 / 3% |
| Most-offered card | 7.5% of drafts | 9.0% (limit 10%) |

**Recommendation: stay at 12.** The land seat did not make decks harder to build (viable decks held; the deck's score fell
about one point in 118), so the reason to add picks is not there. Fifteen picks makes nearly every deck strong, loosens the
curve and the rare count, brings the most-offered card close to its limit, and takes a quarter longer. Its one real gain is
room for a third color. Thirteen or fourteen picks is the test to run if drafting the new build shows lands costing playables.
The simulator's drafters are not people: this says what the numbers do, not how a longer draft feels.
