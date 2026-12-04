# Experiment 004: keep the thread going

**Problem.** Alex, flag issue #1 (seed 178941, pick 2): "When I pick Multiclass Baldric at the top, I'm gonna want to look to expand
my party. You should give me a couple different avenues to go down while exploring that lane." Nothing in the next offer continued
the party. Critics saw the same in cycle-002: Clerics started at pick 1 and the first Cleric came at pick 8; Orcs at pick 2, none
through pick 12 (C06, seed 930605); Merfolk at pick 4, one in the next six picks (C02, seed 878581); Dinosaurs dropped at pick 2
(C03, seed 966521); Spiders dropped at pick 6 (C07, seed 178941).

**Principle (Alex, 3 Dec 2026).** When the pool has a theme, at least one bundle in each offer should clearly be mostly about that
theme, and right after the pick that started it there should be a couple of ways to go further.

**Hypothesis.** If one bundle slot were given to the pool's thread in every offer (two slots, in different colors, on the offer right
after the thread starts), offers would stop dropping threads.

**Measures.** `threads` and `continuesThread` in the engine, printed by the sim: offers where some bundle continues a thread the pool
has (two of its three cards feed it or ask for it), target 95%; offers right after a thread starts that continue it, target 90%.

**Risk.** A slot spent on the thread is a slot not spent on something else, so decks could get worse or offers less varied. Thread
cards come from a small set, so offers could fail to build.

**Change.** `threadSlot` in `DEFAULT_CONFIG`. `nextOffer` plans thread bundles (a package forced onto the thread's theme, mostly
support, since the pool already holds the card that asks for it); `buildBundle` gets a "thread" kind. A thread whose cards are
outside the player's two colors after pick 6 is treated as left behind. If thread bundles collide and no offer can be built, the
slots go back to their normal kind.

## First way: take the "plan" slot (150 drafts per drafter, `ab-150-first-way.txt`)

| Measure | Before | After |
| --- | --- | --- |
| Offers continuing a pool thread | 72-85% | 99-100% |
| Offers continuing the thread just started | 43-46% | 95-99% |
| Viable decks: power drafter | 92.7% | 84.7% |
| Viable decks: random drafter | 96.0% | 89.3% |
| Deck score (all drafters) | 116.7-120.7 | 115.7-119.3 |

The principle was met, but it cost the power drafter 8 points of viable decks and lowered every drafter's deck score: the "plan"
slot is where on-color playables come from. (An earlier 80-draft run also had 2-4 failed offers per drafter, fixed by the fallback
above.) Because this is Alex's principle, the answer was a second way, not dropping it.

## Second way: give up the slot that does least for the deck (150 drafts per drafter, `ab-150-second-way.txt`)

Order of slots given to the thread: pivot, flex, splash, open, spike, toolkit, and "plan" last.

| Measure | Before | After |
| --- | --- | --- |
| Offers continuing a pool thread | 72-85% | 99-100% |
| Offers continuing the thread just started | 43-46% | 98.5-99.5% |
| Viable decks (power / synergy / loyal / random) | 92.7 / 95.3 / 96.0 / 96.0% | 90.0 / 95.3 / 95.3 / 98.0% |
| Deck score (power / synergy / loyal / random) | 118.1 / 120.7 / 119.5 / 116.7 | 119.1 / 121.0 / 121.0 / 117.4 |
| Late pivots | 1.6-2.5% | 0.0-0.1% |
| Lopsided offers | 0.7-0.8% | 1.4-1.8% (limit 3%) |
| Failed offers | 0 | 0 |
| Guardrails | hold | hold |

## Decision: kept, the second way (on by default)

Both measures are past their targets, deck scores went up, nothing failed, and the guardrails hold. Costs to know about: lopsided
offers doubled (still half the limit), and while a thread is live the off-plan bundle (a pivot early, a flex or splash bundle late)
is the one that gives way, so those are offered less often.

Both measures are now guardrails in `engine/sim.mjs`.

## Check on the flagged pick

With Alex's pool after pick 1 of seed 178941 (The Spear of Leonidas, Multiclass Baldric, Borderland Marauder), 40 of 40 sampled
offers had a party bundle, and they came in pairs of different colors, for example Shatterskull Minotaur (Warrior) / Umara
Entangler (Rogue) / Naktamun Lorespinner (Wizard) beside Centaur Courser (Warrior) / Orchard Strider / Honored Dreyleader (Warrior).
