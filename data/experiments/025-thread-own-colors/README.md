# Experiment 025: a theme's bundle comes in the pool's colors

**Problem.** Critic C03 in two cycles running: cycling payoffs in a green-white pool with cycling bundles in blue and red
(cycle 009), then five venture cards in a blue-green pool and the theme's bundle in white (cycle 010). Before pick 7 a theme
bundle picks its color pair among the pairs the theme's cards allow, weighted 1, 3 or 5 by how many of the pool's two main
colors the pair holds. A pair with neither still came up.

**Measure** (new): of the theme bundles shown from pick 3 to a pool with two colors, how many hold fewer than two cards those
colors can cast.

**Change.** `threadOwnColors: [0.3, 3, 12]`: the same choice, weighted 0.3, 3 or 12.

## Result (300 drafts per drafter, both runs on the engine with experiment 024 and this cycle's rules)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Theme bundles with fewer than two castable cards | 9.0 / 9.0 / 8.2 / 9.5% | 7.5 / 7.8 / 6.5 / 7.4% |
| Offers continuing the pool's main thread | 83.5 / 82.9 / 82.5 / 82.7% | 82.6 / 82.2 / 83.8 / 83.8% |
| What a just-taken card points at, within two picks | 82.7 / 82.6 / 83.8 / 82.3% | 82.5 / 82.5 / 83.9 / 83.6% |
| Viable decks | 91.7 / 96.7 / 99.7 / 95.3% | 91.7 / 97.3 / 99.3 / 96.0% |
| Supported synergy cards in decks (synergy / loyal) | 20.0 / 19.2% | 18.8 / 20.9% |

**Kept, and small.** The measure fell by about a sixth for every drafter and nothing else moved beyond the draw. It also
shows the complaint is not common: nine theme bundles in a hundred were off-color to begin with. What is left is mostly
themes whose unseen cards are simply not in the pool's colors; the seat then has the choice of an off-color bundle or
none (backlog).
