# Experiment 048: the key card breaks a tie for the main theme

**Problem.** Alex, 19 Dec 2026: "If you need to have a tiebreaker for one theme being the 'main', maybe look for the card with the highest supported score in the main deck cards, or the card with the highest delta between unsupported and supported". The main theme was the strongest thread by a sum over the deck's cards; when two themes were close, which one won was an accident of rounding, and the second theme's rule (experiment 046) then gave the other fewer slots.

**Hypothesis.** If, among themes within a set distance of the strongest, the one the deck's key card rests on is the main theme and is a little more likely to be drawn for a slot, then late offers follow the card the deck is built around more often, and nothing else moves.

**Change.** Setting `mainTie: { within, boost }`.
- The key card (`keyThreads`): among the main deck's nonland cards with a gap of 2 or more, the highest supported score; ties by the widest gap. Its gap's needs are the key threads.
- `mainThread`: among threads within `within` (0.35 of the strongest's strength), one the key card rests on wins.
- The thread draw gives a key thread `boost` (2) times its weight, only when it is within `within` of the strongest.

**Measure.** Late offers (7 on) with a bundle that continues the key card's thread.

**Result.** 300 drafts a drafter, same seeds; "off" is the run with experiment 047 on. Power / synergy / loyal / random.

| Measure | Off | On (`{ within: 0.35, boost: 2 }`) |
| --- | --- | --- |
| Late offers continuing the key card's thread | 67.9 / 70.6 / 67.9 / 63.0% | 68.9 / 69.8 / 68.9 / 68.5% |
| Offers continuing the main thread | 87.2 / 87.4 / 88.6 / 87.1% | 84.9 / 85.7 / 87.8 / 86.0% |
| Viable decks | 94.7 / 98.0 / 99.0 / 97.7% | 93.0 / 99.0 / 98.3 / 95.7% |
| Second theme kept from offer 5 | 68.8 / 68.1 / 67.1 / 65.3% | 69.8 / 71.8 / 66.4 / 67.8% |
| Most-offered card | 8.4% | 8.3% |

On the three starved pools from cycle 021 (40 offers each, off then on): the Rats pool's main theme went from tokens to Rats and Rats were on offer in 25 of 40 instead of 22; in the Giants and Wurms pools the key card was Giant Opportunity (3 alone, 6 supported, asks for Food), the main theme became Food, and the tribe was on offer in 19 and 13 of 40 instead of 20 and 14.

The run printed two broken guardrails; neither is the tiebreak's. "No synergy card offered without support" counted one card (Transcendent Archaic, converge) that the engine had supported through the deck's off colors while the simulator judged it with the default settings, where off colors did not exist yet: the simulator now judges with the run's own settings. "Offers 3 to 6 to a pool with no removal" read 30.8% for the power drafter on about 13 such offers (10% before, 14% and 0% in the two later runs with the tiebreak on).

**Decision.** Kept, as his rule for a tie, and with a cost that is reported to him. The measure rose clearly for one drafter of four in this pair; in the cycle's final run it reads 67.6 / 74.0 / 70.7 / 67.6% against 64.0 / 65.5 / 68.8 / 66.4% at the start. Offers continuing the main theme fell one to two points for all four drafters here and stayed down in the final run (83.9 / 85.2 / 86.7 / 84.9% against 85.6 / 87.7 / 87.2 / 87.6%). The same direction four times is not chance: when the key card's theme is the narrower of two close themes, fewer bundles can continue it. The guardrail on that measure holds. It is his answer to a question about ties and it does what he described where there is a tie; whether the cost is worth it is his call.

**What the critics found** (the first version, corrected before this run): by the widest gap first, a common that goes from 2 to 5 outranked a deck's real payoffs and turned a sixteen-card theme into the second theme (C02). The key card is now the highest supported score, and the boost applies only in a near-tie.

**What was learned.** A tiebreak cannot help a pool whose key card asks for something else than the theme the drafter thinks they are in (a Food card in a Giants deck). Whether the key card should be limited to cards of the deck's biggest theme is a question for Alex.

**To turn it off.** `mainTie: null`.
