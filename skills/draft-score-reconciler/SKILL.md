---
name: draft-score-reconciler
description: Refine card scores in the Dodger Drafts bucket drafter without Alex grading cards - build a queue of suspect cards from evidence, have a three-agent panel place each one among reference cards with its current score hidden, and apply only what the panel agrees on. Use when Alex says scores are off, asks to re-score, fix or tighten ratings, mentions a card that is over- or under-rated, or as the score step of an improvement cycle.
---

# Score reconciler

Every card has two 1-10 scores: unsupported and supported. The first pass was done by agents scoring cards one at a time, which gets most cards within a point and makes the same mistakes everywhere (see "Habits" in `docs/panel-brief.md`). Asking an agent to score a card again in isolation reproduces those mistakes. Two things do better: evidence that a particular card is off, and comparison against cards whose scores are trusted. This skill uses both.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `docs/improvement-process.md`. Alex's own scores (`data/overrides/`, and examples that state scores) are never changed here; they are the fixed points the comparisons hang on.

**The method every scorer uses** is `docs/card-evaluation.md` (the `mtg-card-evaluation` skill is the same text; panelists and auditors load it, or read the doc when they have no Skill tool). Alex, 16 Dec 2026: "Card power evaluations need to be improved... I want to see a better understanding of what synergy enables a card for, the synergy gaps in scoring are still too small." Its core: for a card that asks anything of the deck, both scores are found by writing the card out, once as an ordinary deck plays it and once with its condition met at the card's own support level, and scoring each of those by its rate. The support level is how many supplying cards the deck must hold before this card does its thing in most games, and it differs card by card (Alex, 16 Dec 2026: "Some cards are supported if you just have one copy of a card you need... HMS Bounty, Unlikely Timeship is well-supported even if you just have one Whale card because it's a tutor... Kor Duelist... three Equipment... a Prowess creature might need like seven noncreature spells at least"): 1 when the card fetches what it needs, 3 when it needs one at a time, 5 when it counts them, 7 when it needs a steady flow. Scorers write it at the start of `why` (`n=3; met: ...`), `tools/pool_audit.py apply` carries it onto the card as `supn=N` when the scorers agree, and the engine counts the card as supported at that number (`supportLevels`, experiment 038). A scorer who has written "met: draws a card every turn for one mana" does not put 4 beside it. The doc's section 6 gives the gap each kind of dependence earns (rider +1, scaler +2 to +5, gate and engine +3 to +5, piece +4 to +6), with Alex's own cards as the fixed points. His gaps average 2.2 and a third are 3 or more; a sheet whose gaps are nearly all 1 is compressing.

## 1. Build the queue

```
python3 tools/feedback.py                                         # Alex's site flags, if not pulled yet
python3 tools/rescore_queue.py 120 --run cycle-NNN --out data/rescore/cycle-NNN/queue.txt
```

The queue is ordered by strength of evidence: cards Alex flagged or sideboarded despite a high score; score findings from playtest critics and needs the discovery taggers disputed (`--run` names the playtest and discovery run); cards whose gap waits on a tag that doesn't exist; plain creatures scored differently from identical bodies; build-around wording with equal scores from the annotators that compressed gaps most; low-confidence annotations. `queue.why.json` records why each card is there.

Add cards by hand when you have a reason the tool can't see (Alex named a card in conversation; a cycle changed a rule and the cards that gained a need now deserve a gap; cards joined the pool outside a cycle and were scored by one agent in the main session; cards Alex spared in a cull batch at a score of 2 or less, about 50 a cycle while any are left: the panel has raised more than half of them). Keep a queue to about 120 cards: three panelists read it carefully at that size.

**A second, aimed panel.** When Alex says a kind of card is scored wrong, or a pattern shows in what the panels move, build a second queue by hand of about 110 cards of that kind and run it as its own panel in its own folder (`data/rescore/cycle-NNNb/`). Add the lesson to "Habits to correct for" in `docs/panel-brief.md` first, with his own cards as the fixed points, so the panel knows what it is correcting (cycle 013: raw efficiency, with the Power Nine at 8 to 10).

**The gap queue.** `python3 tools/rescore_queue.py --gaps --out data/rescore/RUN/names.txt` lists cards a needs reader called clearly worse without what they ask for whose scores are still two points apart or less (2,111 on 16 Dec 2026; 522 with a gap of 1 or none), smallest gap and highest unsupported score first. Take 120 for a panel, or the whole list as an aimed audit: `python3 tools/pool_audit.py sheets RUN --only data/rescore/RUN/names.txt` makes blind sheets with Alex's own gapped cards mixed in unmarked, two auditors read every card, and `apply --tilt` opens a gap when one auditor gives a wider one and the other does not give a narrower one. Report how far the auditors' gaps land from his on the cards he scored: that number says whether the method is being followed.

How the first gap audit went (`gaps-001`, 17 Dec 2026; 2,110 cards and 13 of Alex's): the auditors' instructions are `data/rescore/gaps-001/auditor.md` (copy it for a new run; it sends them to `docs/card-evaluation.md` for the method), five sheets of 100 to an auditor. `python3 tools/pool_audit.py second RUN a --tilt` makes second sheets only for the cards the first auditor scored differently (1,106), so the second read is half the size. The gap grew from 1.74 to 1.96 on average and cards with a gap of 3 or more went from 1 to 318; on Alex's own thirteen the auditors' gaps averaged 1.4 against his 1.3. Auditors begin `why` with the support level (`n=3; met: ...`); `apply` writes `supn=N` on the card when the auditors who read it agree, also on cards whose scores stand (1,865 levels from this run; they differed on 228 and those were left to the text rule). Read the needs the auditors chose before the rebuild: a need copied from the sheet's "looks for" line can carry an old mistake (`has:creature+level` for level up, which no card met).

**Calibration cards.** Put about eight of Alex's own scored cards (`data/overrides/`, ones the docs do not quote) into each queue. `tools/rescore_sheet.py` lists them like any other card; strike the reference lines that show them with his scores before the panel reads the sheet. Afterwards compare the panel's medians with his numbers and report the average distance. Their fix lines are skipped on the rebuild, since his scores always win. Do not pick cards the panel brief names with their scores (the Power Nine): the panel reads them off the brief, and they flatter the measure (cycle 015: five Moxen matched exactly; on the other eleven cards the panels were 1.1 off unsupported and 0.5 supported). Since cycle 026 `tools/rescore_sheet.py` never shows a card of the queue as a reference for another one, so calibration cards need no striking by hand (nine panelists that cycle reported seeing the scores of sheet cards under other entries). And `tools/rescore_apply.py` no longer closes a gap by rounding: when one score moves and the other does not, and two or more panelists gave a gap, both scores take the panel's medians.

**A habit in the brief stops where Alex's words stop.** Three panelists who read the same sentence agree with it, so a lesson worded more strongly than he said it comes back as a unanimous vote. In cycle 019 his note on Feral Krushok ("Should be a 1 or 2", a five-mana 5/4 with no text) went into the brief as "plain bodies are 1 to 3, never 4", and the panel put Watchwolf and Gigantosaurus at 3, all three votes equal. Write a habit as his fixed points with the cards and numbers he gave, say what they imply for the cards next to them and no further, and read the first twenty lines of the result before applying: a block of identical votes on cards better than his fixed point is the brief talking. When that happens, discard those votes, correct the wording and run those cards again as their own sheet; it takes five minutes.

## 2. Make the sheet

```
python3 tools/rescore_sheet.py data/rescore/cycle-NNN/queue.txt data/rescore/cycle-NNN/sheet.md
mv data/rescore/cycle-NNN/sheet.key.json /tmp/rescore-key.json      # current scores: keep them out of the panel's folder
```

Each card appears with its rules text above six or seven reference cards of the same kind and similar mana value, Alex's own scores first. Current scores are not shown, because a panelist who sees the old number adjusts it instead of judging the card.

## 3. Run the panel

Three agents on Opus, in the background, each alone:

`You are panelist P2. In /path/to/dodger-drafts read docs/panel-brief.md and follow it: score every card on data/rescore/cycle-NNN/sheet.md and write your answers to data/rescore/cycle-NNN/P2.txt. Write no other file. Do not open data/cards.json, any .key.json file, or any other file in data/rescore/.`

Each answer line for a card with a gap carries the card as its deck plays it (`Card | 2 5 | evasion | met: {U}, draw a card every turn on a flier`): read a few of these when the panel is done. A `met:` clause that describes a strong card beside a supported score of 4 or 5 is the compression this method exists to stop; send that card back. Three is the smallest panel where one odd opinion gets outvoted. If one fails, rerun that one; two votes are not applied.

## 4. Apply what the panel agrees on

```
python3 tools/rescore_apply.py /tmp/rescore-key.json data/rescore/cycle-NNN/P1.txt data/rescore/cycle-NNN/P2.txt data/rescore/cycle-NNN/P3.txt \
    --why data/rescore/cycle-NNN/queue.why.json --out data/fixes/cycle-NNN.txt
```

The rule, and why it is conservative: a score moves when the panel's median differs from the current score by 2 or more, or by 1 when all three gave the same number. A one-point difference of opinion is noise, and churning scores by a point each cycle would hide real movement. Needs are kept when two panelists named them; a gap nobody can name a reason for is closed. Cards the panel splits on by 3 or more are reported as contested and left alone.

Read the output before moving on:
- **Check that every line took.** After the rebuild, compare each fix line's `pu=` and `ps=` with `data/cards.json`. The build closes a gap on a card with no need written on it, so a line that gives a gap and no `needs=` to a card whose needs come only from text rules comes out flat without a word (cycle 024: 41 of 59 lines of the second panel, found by chance). Write the need the panel named, or the one the rule gives, on such a line.
- **Changes**: skim them. A move of 3 or more deserves a look at the card text; if the panel is plainly wrong (misread the card, scored it for multiplayer, used a near-miss tag as the need), delete that line and note it.
- **Contested**: a wide split usually means the card is unusual, not that someone is careless. These go into the report for Alex; they are good candidates for him to settle with an example.
- **Gaps waiting on a missing tag**: panelists who found no tag for what a card wants write it after a question mark, and the tool lists those. Pass them to the tag steward. First check whether a `has:` condition already says it: a keyword (exhaust, mutate, foretell) is `has:card+exhaust`, a creature type is `tribe-x`. The tool closes a gap it cannot name, so when all three panelists gave the same gap and a condition says the need, write the fix line by hand with that need and the panel's supported score (cycle 012: Boom Scholar came out 4/4 from three votes of 4/5). And read each `needs=card:Name` the tool writes: panelists use it for "more of this kind", but it means copies of that card (Self-Assembler wants Assembly-Workers).
- **Needs that are alternatives**: the engine averages the needs on a card, so five needs any one of which meets the card (Nykthos with a devotion need per color; Contagion Clasp with four kinds of counter) read as a fifth supported in a deck that meets one fully. Join them in one need (`has:a|b`, `devotion-any`, or the broad tag a rule turns into the joined one) before the line goes in.
- **Patterns**: if many cards of one kind moved the same way (all mana creatures up, all vanilla bodies down), that is a lesson for the scoring guide and the panel brief, and a reason to queue the rest of that kind next cycle. Add it to `docs/backlog.md`.

## 5. Check and report

```
sh tools/assemble_full.sh                 # examples must hold
node engine/sim.mjs data/cards.json 60    # guardrails must hold
```

Commit `data/rescore/cycle-NNN/` and the fix file, push. Report: cards queued and why (by source), how many moved, how many were confirmed as they were, the five biggest moves with the panel's votes, the contested cards, and any pattern found. If Alex's flagged cards were in the queue, say what happened to each one by name.

## What this can and can't do

It removes inconsistency and corrects known habits, and it follows evidence from drafts. It cannot discover that all three panelists share a wrong belief. The check on that is Alex's examples and flags: when the panel disagrees with a score he set, his score stands and the disagreement is reported, and when he corrects a card, cards like it go into the next queue.
