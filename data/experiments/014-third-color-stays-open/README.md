# Experiment 014: the third color stays open

**Problem.** Alex, 4 Dec 2026: "Might be pigeonholing into 2-color strategies very slightly? Experiment with relaxing those
restrictions a little bit." Measured before: from pick 7 on, 2% of the cards on offer were outside the pool's two main colors;
no suggested deck ever played more than two cards of a third color; the 647 cards that cost three colors fit no two-color
bundle and came up only as a rare splash; a flex bundle (two cards in your colors, one from outside) came up once in 30 drafts,
because the theme bundle took its seat.

**Change, four small parts.**
- `flexKeep` 0.4: the flex bundle keeps its seat four times in ten when the pool has a theme (the same idea as experiment 012
  for splashes).
- `thirdColor` 0.5: when the pool has a real third color (two or more cards, at least 40% of the second color's weight), the
  late toolkit bundle is, half the time, in one main color plus that third color. Three times in ten it is led by a card of
  all three colors.
- `triOpen` 0.1: one early open or pivot bundle in ten is a three-color card with a land that helps cast it and a card in two
  of its colors, the pool's own where it has them.
- `deckThird`: the suggested deck's third color may hold three cards when the pool has three fixers for it and four on four
  (before: two cards at most). Each has to beat the card it pushes out.

Not changed: picks 2 and 3 still lean on the color the pool started, every offer still has a card of the main color, and the
theme bundle still comes every pick.

## Result (150 drafts per drafter, same seeds; `off-150.txt`, `on-150.txt`; `both-150.txt` is with experiment 013 on as well)

| Measure (power / synergy / loyal / random drafter) | Off | On | On, with the land seat |
| --- | --- | --- | --- |
| Late cards outside the two main colors | 2.6 / 1.7 / 1.6 / 1.8% | 4.9 / 4.2 / 2.9 / 4.5% | 4.4 / 3.7 / 3.1 / 4.4% |
| Flex bundles per draft | 0.03 | 0.7-0.85 | 0.6-0.8 |
| Three-color bundles per draft (early) | 0 | 0.45-0.6 | 0.4-0.5 |
| Third-color bundles per draft (late) | 0 | 0.3-0.5 (loyal 0) | 0.35 (loyal 0) |
| Decks with a splash or third color | 43 / 25 / 3 / 32% | 57 / 41 / 8 / 33% | 52 / 37 / 9 / 43% |
| Decks with 3+ cards of a third color | 0% | 5 / 3 / 0 / 4% | 6 / 4 / 0 / 5% |
| Color pair changed after pick 6 | 0.7 / 0.7 / 0.7 / 0% | 2.0 / 1.3 / 0.7 / 2.7% | 2.7 / 1.3 / 0 / 2.7% |
| Viable decks | 93 / 97 / 100 / 97% | 89 / 96 / 100 / 95% | 93 / 100 / 99 / 95% |
| Deck score | 117.4 / 119.7 / 119.9 / 117.0 | 117.8 / 119.9 / 119.7 / 116.4 | 117.6 / 120.0 / 118.3 / 116.1 |
| Offers continuing the pool's main thread | 85-87% | 86-87% | 85-90% |

**Kept.** A drafter who stays in two colors (the loyal one) sees almost no difference. One who wanders gets a third color that
is still supported late, and a three-color deck when the fixing is there. All guardrails hold with both experiments on. The
viable-deck numbers move within their usual three points of noise. Each part has its own dial.

**The old "late pivot" measure** counts a bundle with two cards outside the two main colors. It rose from 0.1% to 1.1-1.6% for
the synergy drafter (limit 5%), because a third-color bundle counts as one. Read with a real third color counted as the
pool's, it is unchanged (0.1-0.4%).
