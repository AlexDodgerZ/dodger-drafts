# Experiment 056: balance after the mechanic sweep

**Problem.** The guardrail "lopsided offers under 3%" counts offers where a typical synergy-minded player would take
one bundle more than 60% of the time. It read 2.6% at the end of cycle 023 and 2.4% for this cycle's starting engine.
With the mechanic sweep's rules it read 3.3% (run B), 3.1% (run C, land rule off) and 3.3% (run F12): over the limit.
A change that breaks a guardrail does not ship.

**Where it comes from.** Not from how the new tags value an offer: the same 3,586 recorded offers read 3.10% lopsided
valued with the new tags and 3.74% valued with the old ones. It comes from the offers themselves. With about 4,800
cards tied to more things, a bundle built for the deck's theme fits it more tightly than the two beside it (offered
cards tied to the deck two ways or more went from 61-62% to 62-66%).

**Hypothesis.** The balancer already ranks the candidate sets of three bundles by how even they are and draws among
those within `balanceTolerance` of the most even. Narrowing that from 0.12 to 0.09 brings the lopsided share back
under its old level without changing what the bundles are made of.

**Measure.** The synergy drafter alone on seeds 2000 to 2299, no memory of earlier drafts, 3,600 offers a setting
(`/home/claude/c24/diag/gen2.mjs`; a nine-minute stand-in for the 45-minute run), then the full 300-draft run.

| Synergy drafter, 3,600 offers | Lopsided offers | Different cards seen (two halves of 150 drafts, added) |
| --- | --- | --- |
| Cycle's starting engine | 2.47% | 16,971 |
| New engine, tolerance 0.12 | 3.10% | |
| New engine, tolerance 0.09 | 1.92% | 16,942 |
| New engine, tolerance 0.08 | 1.81% | 16,772 |

**Decision.** 0.09: under the old level with room to spare, and no fewer different cards on offer. The full run is in
`docs/cycles/024.md`.

**To undo.** `balanceTolerance: 0.12`.
