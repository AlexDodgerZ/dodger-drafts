---
name: draft-offer-experiment
description: Test one change to the Dodger Drafts offer engine as a controlled experiment - a hypothesis, a setting that turns the change on, an A/B run on the same seeds, and a keep-or-drop decision based on the numbers. Use when Alex gives feedback about how bundles are offered (pivots, choices, synergy support, curve, fixing, rarity), asks to tune or change the offer logic, or as the experiment step of an improvement cycle.
---

# Offer experiment

Card data can be right and the offers still wrong: a package built around a theme the pool doesn't have, three bundles that are all the same deck, a draft that never offers the two-drops the pool is missing. Those are offer-logic problems, and offer logic is where a well-meant change most easily makes something else worse. So every change is run as an experiment: one hypothesis, one switch, measured against the current behavior on identical seeds.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `docs/improvement-process.md` (what Alex wants from offers is under "Principles") and the offer findings in `docs/backlog.md`. The engine is `engine/engine.js`: `DEFAULT_CONFIG` holds every dial; `needWeight` decides which cards a pool attracts; `buildBundle` builds one bundle of a given style (spike, package, toolkit, flex, splash); `nextOffer` builds candidates per slot and picks a balanced set. `engine/sim.mjs` runs simulated drafters and prints the guardrails. Earlier experiments are written up in `data/experiments/`; read the ones that touch the same area first.

## 1. Choose one hypothesis

Pick the offer problem with the most evidence: something Alex said first, then a theme several playtest drafts share, then the backlog. Alex's stated principles have standing measures, printed by `engine/sim.mjs` under "Alex's offer principles" with targets in `docs/improvement-process.md` (an offer continues the pool's thread; a build-around never comes without support). Any of them short of its target comes before everything else. Write it in `data/experiments/NNN-short-name/README.md` before touching code:

- **Problem**: what goes wrong, with the seeds and picks where it was seen.
- **Hypothesis**: one sentence, "if the engine did X, then Y would stop happening".
- **Measure**: the number that should move, and which way. If no existing measure captures it, add one to `engine/sim.mjs` first and record its baseline; a change with no measure can't be judged.
- **Risk**: what could get worse (fewer real choices, less variety, a starved bundle style).

One experiment at a time. Two changes at once can't be told apart, so when a cycle runs more than one (it may, for Alex's principles), finish and decide the first before starting the second.

For a principle of Alex's the question is not whether to do it but how: if the first way of doing it makes other measures clearly worse, try a second way in the same cycle rather than dropping it, and say in the report what each cost.

## 2. Implement it behind a setting

Add a setting to `DEFAULT_CONFIG` that is **off by default**, and make the new behavior depend on it. With the setting off, offers must be identical to before: the A/B comparison depends on that. Keep the change as small as the hypothesis allows.

Save the overrides that turn it on as `data/experiments/NNN-short-name/overrides.json`, for example `{"latePackageLive": true}`. An experiment can also be a change to existing dials alone (weights, thresholds, phase templates), in which case the overrides file is the whole experiment and no code changes.

## 3. Run the A/B

```
node tools/ab.mjs sim data/experiments/NNN-short-name/overrides.json 80
```

It runs the simulator twice on the same seeds and prints every measure before and after, marked better or worse, plus the guardrails for both. Differences of a few points at this size are noise (the first experiment's 80-draft and 150-draft runs disagreed on most of them); if the decision hangs on one, rerun with 150. Don't change the engine or rebuild the card data while it runs, or the two halves won't be comparable.

Then look at real offers where the problem was seen:

```
node tools/ab.mjs offers data/experiments/NNN-short-name/overrides.json RUN SEED PICK 24
```

This rebuilds the pool a playtest critic had before that pick and deals 24 fresh offers under each configuration, with a few printed in full. Read them. The numbers say whether the measure moved; the offers say whether a person would find them better.

## 4. Decide

Keep the change (set its default to on) only when all of these hold:
- the measure moved the way the hypothesis said, by more than noise;
- no guardrail broke and no other measure got clearly worse;
- the printed offers look better to a reader, not just to the measure;
- offers still take well under 100 ms (`node engine/bench.mjs`).

Otherwise leave the setting off. A failed experiment is still a result: write down what happened and what it suggests, so the next attempt starts further along. Don't tune the change until the numbers pass; if it needs a second idea, that is a second experiment.

Either way, finish the README in the experiment's folder with **Result** (the before/after table from `ab.mjs`), **Decision** and **What was learned**.

## 5. Ship and report

If kept: run `sh tools/assemble_full.sh`, `node tools/build_site.mjs`, take a draft in a browser, commit, push, confirm the deploy. Remove the item from `docs/backlog.md`.

Report in a few lines: the problem in Alex's terms, what was tried, the one or two numbers that matter before and after, whether it is now live, and how to turn it off (the setting's name). He decides offer feel; if the numbers pass but the offers read worse to you, say so and leave it off for him to judge.
