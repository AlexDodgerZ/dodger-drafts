# Experiment 060: a settled deck's theme bundles come in its own colors at picks 5 and 6

**Problem.** Four critics in cycle 025 and one in cycle 024: "an all-red bundle for white-blue at pick 6", "three green
cards for white-black at pick 6 after three blue at pick 5", a white bundle for a red-green deck with no white card. The
simulator's late-pivot measure read 0.0%, because it starts at pick 7. Counting by pick showed where they come from: not
the template's pivot bundle, which a theme bundle nearly always replaces, but the theme bundle itself. Before pick 7 a
theme's bundle takes any color pair the theme's cards allow, so a deck already in two colors was dealt its own theme in
colors it could not cast.

**Hypothesis.** If a deck that is settled in two colors gets its theme bundles in those colors at picks 5 and 6, as it
does from pick 7, the uncastable bundles stop and nothing else moves.

**Measure** (new, in `engine/sim.mjs`): at picks 5 and 6, of the offers to a deck whose every nonland card is castable
in its two colors, the share holding a bundle with two or more nonland cards outside those colors.
`data/experiments/060-settled-deck-themes/by_pick.mjs` prints it by pick for one drafter.

**Risk.** Alex, 24 Dec 2026: "the drafter could be less decisive about locking me into only my two colors if I have a
third, fourth, or fifth color also in my main deck". A rule that closes the colors early works against that.

**Change.** `settledEarly: { share, from }`: from pick `from` + 1, a deck with at least `share` of its nonland cards
castable in its two colors (a three-color card's third color and a color kept on purpose, experiment 059, count as
castable) builds its theme bundles in its two colors and drops threads none of whose cards it can cast.

## Result

Three settings were tried. The first two close too much.

| Measure | Off | Four in five cards, from pick 4 | Four in five cards, from pick 5 | Every card, from pick 5 (kept) |
| --- | --- | --- | --- | --- |
| Offers at picks 5 and 6 to a deck at four in five cards, with a bundle it cannot cast (synergy picker, 150 drafts) | 39% / 35% | 7% / 3% | 9% / 8% | |
| The same for a deck with every card in its two colors | 43% / 46% | | | 5% / 4% |
| Offers from pick 7 to a two-color deck that holds a real third color | 45.0% | 29.3% | 35.3% | 43.9% |

The first setting also had a 300-draft simulator run against the cycle's starting engine (`/S` and `/P60` in the cycle
report): offers with an uncastable bundle at picks 4 to 6 fell from 33-40% to 1-5% for the four drafters, all 28
guardrails held in both, viable decks 96.0 / 98.7 / 100 / 97.3% against 96.0 / 98.0 / 99.7 / 98.7%, the main thread
84.5 / 87.3 / 86.5 / 86.1% against 83.6 / 84.9 / 87.2 / 86.6%. But late pools with a real third color fell from
55 / 49 / 15 / 42% to 40 / 29 / 22 / 27%: with theme bundles in other colors gone, fewer decks pick up a third color at
all, which is the opposite of what Alex asked for the same week.

**Decision: kept as `{ share: 1, from: 4 }`.** A deck with one card of another color in its main deck stays open, as
before; a deck with none gets castable theme bundles at picks 5 and 6. That reads his note and the critics' complaint by
one rule, the main deck's colors, and in the one-drafter count leaves the third-color figure where it was (45.0% to
43.9%).

The cycle's final run (300 drafts a drafter, with everything else the cycle shipped): offers at picks 5 and 6 to a deck
with every card in two colors that hold a bundle it cannot cast, 3.8 / 1.9 / 0.6 / 0.9%; all 29 guardrails hold. Late
pools holding a real third color read 48.2 / 40.9 / 17.7 / 38.6% against 54.6 / 48.5 / 14.6 / 42.2% at the start of the
cycle, and three earlier runs of nearly the same engine read 44 to 51% and 33 to 39% for the first two drafters: so the kept
rule, with the hybrid fix below, still costs the power and synergy drafters some third colors, about half of what
the looser rule cost. Asked of Alex in the cycle report.

**What was learned.** The off-color bundles before pick 7 are how decks come to hold a third color; closing them for
every nearly-settled deck costs a third of those decks. A critic who has settled but holds one stray card will still see
such a bundle: the sideboard is how a drafter says the card is not part of the deck (`playtest.mjs bench` since this
cycle). Also fixed with it: a hybrid card the deck casts with its own colors no longer opens its other color for a theme
bundle (critic C04, cycle 026: an all-blue bundle for a red-white-green deck off Call the Skybreaker's hybrid symbol).
Turn the rule off with `settledEarly: null`.
