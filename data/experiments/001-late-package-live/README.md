# Experiment 001: late packages only on themes the pool has

**Problem.** In the first playtest trial (trial-001), critics were offered package bundles late in the draft built around themes their pool didn't contain: artifact packages at picks 9 and 11 for an artifact-free pool (seed 733018), a Doctor tribal package for a pool with no Doctors (seed 5120). The engine's own synergy drafter rated those above on-color removal.

**Hypothesis.** If, after the pivot window (pick 7 on), a package bundle may only be built around a theme that is already live in the pool, late bundles will serve the deck being built instead of starting a new one.

**Measure.** Share of late package bundles whose theme the pool already has (`latePkgLive` in `engine/sim.mjs`, added for this experiment). Should rise.

**Risk.** Fewer package bundles late (falling back to toolkit), less variety, more lopsided offers.

**Change.** `latePackageLive` in `DEFAULT_CONFIG`. A theme is live when the pool has a payoff or demand for it, or at least half the support it needs (`liveTheme` in the engine).

## Result (150 drafts per bot, same seeds)

| Measure | Before | After |
| --- | --- | --- |
| Late packages on a theme the pool has (four bots) | 72-74% | 100% |
| Viable decks (power / synergy / loyal / random) | 84.0 / 92.7 / 97.3 / 96.7% | 86.7 / 96.0 / 96.7 / 92.7% |
| Deck score (synergy) | 120.5 | 120.5 |
| 2-5 rares (synergy) | 65.3% | 72.7% |
| Lopsided offers (synergy) | 0.6% | 0.7% |
| Most-offered card | 7.0% | 8.2% |
| Guardrails | hold | hold |

An 80-draft run showed the same jump in the measure and differences of a few points either way elsewhere; the 150-draft run reversed most of those, so they are noise.

Fresh offers for one late pool (`node tools/ab.mjs offers`, 24 offers): packages on a live theme went from 14/18 to 22/22, the number of package bundles did not fall, and off-color cards per bundle were unchanged (0.46 to 0.44).

## Decision

Kept: `latePackageLive` now defaults to on. Turn it off by setting it to `false` in `DEFAULT_CONFIG`.

## What was learned

- The measure moved by construction; the useful finding is that nothing else moved, so restricting late themes costs neither deck quality nor choice.
- Most-offered card rose from 7.0% to 8.2% (limit 10%). Worth watching: narrowing late themes concentrates offers a little.
- Playtests made before 3 Dec did not record the cards offered, so the exact offending pools could not be rebuilt. `tools/playtest.mjs` now records them.
