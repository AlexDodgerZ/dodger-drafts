# Experiment 039: a three-color card comes with what it asks for

**Problem.** Alex, 17 Dec 2026 (issue 13, seed 52669, pick 1): "Cloud coming with a fixing land is good, but it should also come with an Equipment since it calls that out in its text". A three-color bundle is the three-color card, a land that fixes for it, and one more card in its colors chosen by ordinary weight. The third card had no reason to be the thing the lead asks for.

**Hypothesis.** If the third card of a three-color bundle is chosen from the cards that supply what the three-color card asks for, a three-color build-around will arrive with a card that works with it, and nothing else about offers will change, because only one card of one rare bundle kind is chosen differently.

**Measure.** New in `engine/sim.mjs`: of three-color bundles whose three-color card asks for something (a need that is not a generic one, a devotion or a named card), the share where another card of the bundle supplies it.

**Risk.** A weaker third card (the supplier is taken at an unsupported score of 2 or more, where the ordinary third card is 3 or more).

**Change.** Setting `triSupport` (off by default until this experiment). In `buildBundle`, for the style `tri`, the third card is drawn from unseen cards that supply one of the lead's needs, fit the bundle's colors, are not light suppliers, and score 2 or more alone; if there is none, the ordinary card is taken. The supplier is protected from the later swaps (curve, removal, tie) the way the lead and the land are.

**Result.** 300 drafts a drafter, same seeds, the cycle's final card data, everything else off.

| Measure (power / synergy / loyal / random) | Off | On |
| --- | --- | --- |
| Three-color bundles whose lead asks for something: another card supplies it | 32.3 / 16.3 / 22.3 / 24.5% | 96.2 / 92.7 / 83.3 / 95.4% |
| Three-color bundles per draft | 0.7 / 0.6 / 0.6 / 0.6 | 0.7 / 0.6 / 0.5 / 0.7 |
| Viable decks | 95.0 / 98.0 / 99.0 / 97.3% | 95.3 / 97.7 / 99.3 / 97.7% |
| Offers continuing the main thread | 85.7 / 86.4 / 88.2 / 87.2% | 86.9 / 87.9 / 88.3 / 87.4% |
| Guardrails | all 26 | all 26 |

**Decision.** Kept; `triSupport` is on by default.

**What was learned.** The bundle kind is rare (two drafts in three see one), so this is a change a player notices on a particular pick, not in the averages. The few bundles still unfed are leads whose need has no supplier left in the bundle's colors.
