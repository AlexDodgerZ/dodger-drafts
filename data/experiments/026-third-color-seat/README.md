# Experiment 026: a seat for the third color

## Problem

Alex, 4 Dec 2026: "Might be pigeonholing into 2-color strategies very slightly? Experiment with relaxing those restrictions a
little bit." Experiment 014 gave a real third color a late bundle now and then. Critics have reported the same thing in three
cycles since: the third color is started and then starved.

- Cycle 011, critic C05 (greedy): three red cards and two fixers at pick 6, then one red card in the next 54 cards offered.
- Cycle 010, critics C01 and C05: Vivien on the Hunt and two green cards, then no green spell after pick 8.
- Cycle 009: the same.

There was no measure for it. The new one (`engine/sim.mjs`, cycle 012): among late offers (pick 7 on) to a pool that holds
three or more nonland cards of one color outside its two main colors, how many hold no card of that color the deck could
cast beside a main color. Baseline, 100 drafts: 67-77% of such offers hold none; 0.26-0.47 cards of the color per offer (of
nine). Half the drafts of the power, synergy and random drafters have such a color.

Two causes in the engine:

1. `realThird` asks for the third color to weigh 0.4 of the second color. The two main colors keep growing and the third
   does not, so it stops counting: the engine calls the three-card color the pool's third color in only 21-72% of those
   offers. Then nothing feeds it and it falls further behind.
2. The only thing that feeds it is the late toolkit bundle, half the time, and only one template in three has a toolkit
   bundle at picks 7 to 9.

## Hypothesis

If three nonland cards keep a third color real whatever its share (`thirdStick`), and from pick 7 on one ordinary bundle in
every second offer carries one card of that color in place of its weakest filler card (`thirdSeat: 0.5`, built like the land
and removal seats), then a player who has started a third color keeps seeing it, without whole off-color bundles.

The card is one the deck could cast beside a main color; a single pip of the third color is preferred (a double pip weighs
0.35).

## Measure

Late offers to a pool with a three-card third color that hold no card of it: down from about 70% to under 45%.

## Risk

- The power drafter spreads over colors already (93% viable decks). More third-color cards could cost it viable decks.
- Late pivots (guardrail under 5%): the seat puts one card in a bundle, so a bundle with two off-color cards should stay rare.
- One fewer on-color card in half the late offers for half the drafts.

## How to turn it off

`thirdSeat: 0` and `thirdStick: false` in `DEFAULT_CONFIG`.

## Result

300 drafts per drafter, the same engine with the two settings off and on (power / synergy / loyal / random).

| Measure | Off | On |
| --- | --- | --- |
| Late offers to a pool with a three-card third color that hold no card of it | 65.4 / 69.1 / 84.9 / 73.2% | 40.0 / 46.3 / 47.7 / 44.7% |
| Cards of that color per such offer | 0.48 / 0.40 / 0.22 / 0.38 | 0.86 / 0.73 / 0.77 / 0.77 |
| Such offers where the engine counts it as the third color | 65 / 61 / 22 / 64% | 100 / 99 / 100 / 100% |
| Viable decks | 91.3 / 97.0 / 99.7 / 97.7% | 91.7 / 96.3 / 99.7 / 96.0% |
| Deck score | 118.6 / 120.3 / 120.2 / 117.1 | 118.4 / 120.7 / 120.3 / 117.0 |
| Late bundles with two or more off-color cards (guardrail 5%) | 1.7 / 1.0 / 0.4 / 1.2% | 2.9 / 2.0 / 0.5 / 2.4% |
| Decks with three or more cards of a third color | 4.7 / 2.7 / 0 / 4.0% | 11.0 / 5.7 / 0 / 7.3% |
| Color pair changed after pick 6 | 2.7 / 2.0 / 0 / 2.3% | 4.7 / 2.7 / 0 / 6.3% |
| Decks with 2 to 5 rares (guardrail 60%) | 77 / 72 / 75 / 79% | 73 / 68 / 76 / 78% |
| What a just-taken card points at, within two picks | 81.4 / 81.7 / 84.3 / 82.1% | 83.3 / 82.0 / 83.7 / 82.0% |
| Guardrails | all hold | all hold |

On critic C05's cycle-011 pool (seed 863666, before pick 8), 24 offers each way: off-color cards per bundle went from 0.04 to
0.15, one card at a time inside bundles that are otherwise the pool's.

## Decision

Kept. `thirdSeat: 0.5`, `thirdStick: true`. The measure moved as the hypothesis said (the synergy, loyal and random drafters
land at 45-48%, a little short of "under 45%"), viable decks and deck score did not move beyond noise, and twice as many
decks play a real third color. New guardrail: under 55% of such offers hold no card of the color.

## What was learned

- The third color was being lost in the bookkeeping, not in the offers: a color with three cards stopped counting as the
  pool's third color a third to four fifths of the time, because the two main colors outgrew it.
- One card in an ordinary bundle is enough to keep a color alive. Whole third-color bundles (experiment 014) stay as rare as
  they were.
- The random drafter changes its color pair after pick 6 more often (2.3% to 6.3%): a fed third color sometimes overtakes
  the second. That is the relaxation Alex asked for; it is also the number to watch if he finds late offers pull him around.
