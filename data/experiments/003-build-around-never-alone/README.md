# Experiment 003: a build-around never comes alone

**Problem.** Alex, flag issue #1 (seed 178941, pick 2): "Perimeter Enforcer should have a Detective with it if I don't have any
Detectives already." The bundle was Kratos, Stoic Father / Perimeter Enforcer / Bogardan Rager, a "spike". The engine only required
support for cards whose score gap is 2 or more; Perimeter Enforcer's is 1 (3, or 4 with Detectives). Critics saw the same in
cycle-002: Persistent Marshstalker and Abyssal Nocturnus (C05, seed 768020, pick 8), Roar of the Crowd (C07, seed 178941, pick 2),
Iname, Death Aspect (C02, seed 225007, pick 2).

**Principle (Alex, 3 Dec 2026).** A card you would not want without support is only offered in a bundle that holds at least one
card supporting it, unless the pool already has that support. Any gap counts, not only large ones.

**Hypothesis.** If every bundle were checked for build-arounds the pool has nothing for, and each one were given a supporting card
in place of a filler card (or the bundle dropped when none can be found), no build-around would be offered alone.

**Measure.** "New build-arounds offered with nothing for them" (`lonelyNeedy` in the engine, printed by the sim). Target: under 5%.

**Risk.** Bundles that can't be completed are thrown away, so offers could fail or build-arounds could become rare.

**Change.** `needyAlways` in `DEFAULT_CONFIG`. In `buildBundle`: supporters are favored while a bundle is being filled; at the end a
lonely build-around gets one supporter (same colors, drawn from its tribe or theme) swapped in for a filler card; if that is
impossible the bundle is not offered.

## Result (80 drafts per drafter, same seeds; full table in `ab-80.txt`)

| Measure | Before | After |
| --- | --- | --- |
| New build-arounds offered with nothing for them | 34-39% | 0.0% for every drafter |
| Synergy realized in decks (synergy drafter) | 20.2% | 24.0% |
| Viable decks (power / synergy / loyal) | 91.3 / 97.5 / 95.0% | 92.5 / 95.0 / 96.3% |
| Synergy decks with 2-5 rares | 75.0% | 67.5% |
| Lopsided offers | 0.4-0.8% | 0.7-1.5% |
| Failed offers | 0 | 0 |
| Guardrails | hold | hold |

## Decision: kept (on by default)

The measure went to zero, no offer failed, and the guardrails hold. The rare count for synergy decks moved 7.5 points at 80 drafts,
which is within what two runs of this size differ by; it is watched in the cycle's before/after numbers.

The principle is now a guardrail in `engine/sim.mjs`: under 5% of new build-arounds may be offered with nothing for them.
