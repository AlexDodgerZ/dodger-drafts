---
name: draft-pool-culler
description: Suggest removals from the Dodger Drafts card pool in batches Alex reviews as a spreadsheet, then apply the ones he does not spare. Use when he wants to cull or clean up the pool, says a card or kind of card should not be offered, or has finished reviewing a cull batch.
---

# Pool culler

The pool is every playable paper card, about 31,000 of them, and some should never be offered: cards built for multiplayer, answers to things the format doesn't contain, cards that do nothing one-on-one. Alex decides what goes. This skill only *suggests*: nothing leaves the pool until he has seen it in a batch and not spared it.

What he has said:

- Cards built around several opponents, voting, goad or monarch are culled **even when they are strong**. Score does not protect them.
- Wording that merely scales with the number of opponents ("for each opponent", "each other player") does **not** count by itself: ordinary sets print plenty of it and it plays fine one-on-one. It counts only on cards first printed in a multiplayer product (Commander decks, Conspiracy, Commander Legends, Battlebond and the like). `tools/first_print.py` records those as `mpset`; rerun it when new sets come out.
- "Partner with X" cards stay; the engine offers the two together. Every other Partner, Friends forever, Background or Doctor's companion card, and generally anything with "commander" in its reminder text, is suggested (category `commander-only`).
- Cards whose text counts or fetches other copies of themselves (Accumulated Knowledge, Relentless Rats) are never suggested. He finds them fun, and the engine offers them as sets of copies.
- Score-based suggestions (very weak cards, below-rate vanilla bodies) are allowed, but only as suggestions he reviews in a batch. Never remove a card because of its score alone without his review. Weak cards are still meant to show up and make decks, so these batches should be offered sparingly while scores are still being refined.
- He reviews culls as a spreadsheet of the whole batch and marks the ones to spare. Don't ask him to approve a category blind, and don't walk him through cards one at a time.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `data/culls/README.md`. Categories are small functions in `tools/cull_rules.py`, each returning the reason a card was caught. `tools/apply_rules.py` removes only the cards listed in `data/culls/cards.txt`, on every rebuild. Cards Alex scored or tagged himself, and names in `data/culls/keep.txt`, are never suggested or removed.

## 1. See what each category catches

```
python3 tools/cull_report.py /tmp/cull.md
```

It gives each category's count, its five highest-scored cards and five at random. Read them. If a category catches cards that clearly don't fit its title (a pump spell with a color rider counted as a hoser; "each opponent" on a card that plays the same against one), narrow its function and rerun. A clean batch costs Alex less time than a broad one.

Add a category when evidence points at a kind of card none covers: Alex flags several cards of one kind as "Shouldn't be in the card pool", critics report cull findings that share a reason, or the tag health report shows payoffs whose need can never be met. Write it as a function with a one-line title, like the existing ones. Keep each one about *why the card doesn't belong*.

## 2. Make a batch

```
python3 tools/cull_batch.py make 002-color-hosers color-hoser      # NAME, then the categories to include
```

One batch per theme, so he can judge it with one question in mind. It writes `data/culls/batches/NAME.csv`, strongest cards first (those are the ones most worth sparing), with columns: Spare, Card, Why suggested, Score, Rarity, Mana cost, Type, Rules text.

## 3. Give it to Alex as a spreadsheet

Put the batch in a spreadsheet he can edit (a Sheet if the session offers one, importing the CSV; otherwise send the CSV). Tell him the count and the breakdown by reason, and that anything typed in the Spare column, or a deleted row, spares that card. Then stop: applying waits for him. In an unattended run, put the link under "Decisions for Alex" in the cycle report.

A list from Alex needs no batch either. When he hands over the cards to keep or cut (8 Dec 2026: for 29 old sets, the cards first printed in each that stay), that is his decision card by card: save the list in `data/culls/lists/` with a line in its README, match his names to the pool (he types from memory, so match loosely inside the set he filed a name under and tell him every name you read differently), write the cuts to `cards.txt` with a reason that starts "Alex," (such a cut goes even for a card he scored or spared earlier, and the report names those), and put a keep list's cards in `keep.txt`. `python3 tools/first_set.py` gives each card's first paper set. Check both directions: a card on a keep list that is not in the pool at all (in 2026 the pool builder had dropped about 1,050 paper cards whose default Scryfall printing is online-only, and annotators had dropped 486 as unplayable) has to be added, annotated and read, not just left off the cut list.

Single cards need no batch: when Alex flags a card "Shouldn't be in the card pool" or names one in conversation, add it to `data/culls/cards.txt` with his reason. That is approval for that card only. A single card that a playtest critic or the panel thinks nobody would play is not approved by that: add it to `data/culls/suggested.txt` (`Card | reason`), and the `suggested` category puts it in the next batch he reviews.

## 4. Apply his decisions

When he says he is done, read the sheet back into a CSV with the same columns and run:

```
python3 tools/cull_batch.py apply NAME EDITED.csv
```

Spared cards (marked, or missing from his copy) go to `data/culls/keep.txt` and are never suggested again; the rest go to `data/culls/cards.txt`. Before applying a large batch, check which way he marked it: the marked cards should be the stronger ones (batch 008: "Yes" on 1,249 of 2,864, the higher-scored and less confident suggestions). A card he spares though it is scored 2 or less is evidence the score is too low: queue a sample of those for the next score panel (in cycle 011 the panel raised 31 of 60).

A batch can also come from his own past decisions instead of a category (batch 008): `tools/keep_model.py` fits his keep-or-cut choices and the batch lists the cards it gives under an even chance, with a confidence column. Give such a sheet in set order with collector numbers, so he can follow along on Scryfall. When cards leave or join the pool, run `python3 tools/original_images.py` so the site's pictures stay complete. If far more rows are missing than he described, ask before applying. Then rebuild and check:

```
sh tools/assemble_full.sh                 # prints how many cards were culled; examples must hold
node engine/sim.mjs data/cards.json 150   # guardrails must hold; "cards ever offered" should not drop sharply (at 60 drafts two guardrails sit on their limits by chance)
node tools/tag_health.mjs                 # a cull can starve a need of its sources: check the starved list
```

`data/culls/last-culled.json` lists every removed card. Commit, push, confirm the deploy.

If he spared many cards of one kind, that is a rule: narrow the category so the next batch doesn't suggest them.

## 5. Report

Cards culled and spared, the pool size before and after, anything the checks showed, and how to undo it: deleting a line from `cards.txt` brings that card back on the next rebuild. Nothing is deleted from the annotation data.
