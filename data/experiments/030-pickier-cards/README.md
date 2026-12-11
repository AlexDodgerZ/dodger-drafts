# Experiment 030: a little pickier about each card

## Problem

Cycle 014's report asked Alex whether offers should be pickier still. His answer, 10 Dec 2026: "Yeah can stand to be a
little pickier about synergy with individual card choices."

Experiment 029 made a tie count for as much as it is specific and preferred cards with several real ties, at a mild
setting (`pickyLinks: { floor: 0.3, multi: 0.35 }`). About half of offered cards then had two real ties or more, 16% had
only a faint one and about 5% had none.

## Hypothesis

Three changes, each behind a field of `pickyLinks`:

- **Stronger** (`floor` 0.3 to 0.2, `multi` 0.35 to 0.6): a broad tie counts for less, each real tie past the first for
  more.
- **`loose: 0.7`**: from the fourth pick on, a card with no real tie to the pool (link score under 0.5) and nothing of
  its own to look for weighs 0.7. Lands and removal are deck shape and are left alone. A card that looks for something
  is left alone too, since he said a card that could open a new thread is fine.
- **`askSpec: true`**: the asking side of a tie is weighed by how specific the tag is, as the supplying side already
  was. Found during the experiment: Purple Dragon Punks asks for artifacts and for activated abilities, nearly every
  pool has both, each counted as a full tie, and the card was on offer in one draft in ten.

## Measure

Offered cards with two or more real ties up, cards with only a faint tie down, guardrails hold; watch the most-offered
card (limit 10% of drafts) and variety.

## Result

300 drafts per drafter (power / synergy / loyal / random). First on cycle 014's data, against cycle 014's final run:

| | 014 | stronger | loose only | stronger + loose |
| --- | --- | --- | --- | --- |
| Two real ties or more | 50.6 / 53.2 / 54.5 / 51.6% | 53.6 / 55.8 / 57.2 / 55.3% | 50.7 / 52.9 / 51.9 / 52.0% | 53.2 / 57.7 / 56.1 / 56.3% |
| Only a faint tie | 16.1 / 15.9 / 15.2 / 16.1% | 15.0 / 14.8 / 14.0 / 15.6% | 14.9 / 15.4 / 15.4 / 15.8% | 14.1 / 13.3 / 14.3 / 13.6% |
| No tie | 5.7 / 4.6 / 4.2 / 5.0% | 5.3 / 3.9 / 3.4 / 4.1% | 5.8 / 4.1 / 4.1 / 4.0% | 4.9 / 3.7 / 3.7 / 3.6% |
| Most-offered card | 9.1% | 8.9% | 8.4% | 8.7% |
| Different cards offered / in a deck | 20,334 / 9,706 | 20,187 / 9,486 | 20,216 / 9,637 | 20,140 / 9,501 |
| Guardrails | hold | fixing-land one broken (6.7%) | hold | hold |

`loose` alone moves nothing; with the stronger setting it takes another point off the faint and untied cards. Offers
with no removal for a pool that has none rose with strength (to 21-24% for two drafters, limit 25%): removal is rarely
tied to anything. Experiment 031, which ships with this one, brought that back down.

Then, with 031 in and on this cycle's data, the most-offered card reached 10.7% in one run (Purple Dragon Punks), which
is where `askSpec` came from. Cycle 014's settings against everything that ships (030 and 031 together), same data:

| | 014 settings | cycle 015 |
| --- | --- | --- |
| Two real ties or more (as counted in cycle 014) | 51.6 / 50.1 / 50.9 / 52.9% | 52.3 / 51.1 / 53.4 / 53.6% |
| Only a faint tie (as counted in cycle 014) | 15.8 / 17.5 / 16.5 / 15.6% | 14.7 / 16.4 / 15.1 / 15.1% |
| Two real ties or more, asking side weighed too | 39.1 / 37.9 / 39.1 / 40.7% | 41.7 / 40.3 / 43.0 / 43.3% |
| Only a faint tie, asking side weighed too | 29.9 / 32.2 / 30.8 / 29.5% | 28.0 / 30.2 / 28.5 / 27.9% |
| Most-offered card | 9.2% | 9.3% |
| Different cards offered / in a deck | 20,525 / 9,726 | 20,290 / 9,634 |
| Deck score | 118.5 / 120.4 / 120.5 / 117.7 | 117.8 / 120.1 / 119.9 / 116.8 |

The same idea then had to reach the woven bundles. A woven bundle pairs a thread card with a card it has a second tie
to, and that tie was chosen without regard to how broad it was in one direction: 3,269 cards have an activated ability
and 26 cards ask for one, so those 26 were the partner of every card with an ability. With most thread bundles woven
(experiment 031) Purple Dragon Punks was back at 11.1% of drafts. The second tie is now weighed by how specific its tag
is, like every other tie. Final run: the most-offered card is in 8.1% of drafts.

## Decision

Kept: `pickyLinks: { floor: 0.2, multi: 0.6, loose: 0.7, askSpec: true }` (the settings in `DEFAULT_CONFIG`; `overrides.json` is empty). It is "a little": two to four points more of
the offered cards are tied to the pool two real ways, one to two points fewer only faintly. The gain is smaller than the
first table suggests because `askSpec` stops rewarding cards for asking for what every pool has, which the first count
took for ties. Cost: about 1% fewer different cards offered and half a point of deck score.

A cap on how many ties count (`cap`, 2 by default) was tried at 1.5 to hold the most-offered card down and did not (10.7%);
it stays at 2.

What it does not do: it still judges a tie by tags. The pairing audit's verdicts by tag (pooled over cycles 011 to 014:
tap abilities, life gain, things to sacrifice and enters effects are right least often, 61-70%) were not used to weigh
ties, because nothing in the simulator could say whether that helped.

Final run of the cycle (everything that ships, this cycle's final data), against cycle 014's settings on this cycle's
data before the critics' rules: two real ties or more 51.6 / 50.1 / 50.9 / 52.9% to 51.7 / 53.3 / 54.1 / 54.0%; with the
asking side weighed, 39.1 / 37.9 / 39.1 / 40.7% to 41.2 / 43.2 / 43.8 / 44.1%; only a faint tie, 29.9 / 32.2 / 30.8 / 29.5%
to 28.4 / 27.3 / 26.8 / 27.1%. Five critics, reading by eye, could name no tie for 10 to 17 of the 81 cards offered from
the fourth pick on (removal, lands and thread-starters left out).
