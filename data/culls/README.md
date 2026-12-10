# Culls

Cards removed from the pool, always by Alex's decision. Nothing is culled automatically: categories in
`tools/cull_rules.py` only suggest, and Alex reviews each batch of suggestions as a spreadsheet.

- `batches/NAME.csv`: a batch of suggested culls (`python3 tools/cull_batch.py make NAME [category ...]`). Alex marks the
  Spare column, or deletes rows, for cards to keep.
- `cards.txt`: the cards actually culled: `Card Name | reason`. Written by `cull_batch.py apply NAME EDITED.csv`, and by hand
  for a single card Alex flags "Shouldn't be in the card pool". Applied on every rebuild by `tools/apply_rules.py`; deleting a
  line brings the card back.
- `keep.txt`: cards Alex spared. Never suggested or culled again.

Standing rule from Alex: cards built around several opponents, voting, goad or monarch are culled even when strong.
Wording that only scales with the number of opponents counts just for cards first printed in a multiplayer product
(`data/multiplayer-origin.json`, built by `tools/first_print.py`).
Score-based suggestions are allowed but never applied without his review.

`python3 tools/cull_report.py` shows what each category catches.

More standing rules from Alex (3 Dec 2026): "Partner with X" cards stay and are offered with X; every other Partner, Friends
forever, Background and Doctor's companion card, and generally anything with "commander" in its reminder text, is suggested
(category `commander-only`). Self-named cards (Accumulated Knowledge, Relentless Rats) are never suggested: the engine offers
them in copies.

Batch 008 (8 Dec 2026, Alex: "using my judgment ... which cards I decided to keep"): suggestions for cards first printed from
Mirrodin to Journey into Nyx, from a model of his own keep-or-cut decisions on the 30 old sets (supported score and how much a
card is played, relative to its era, carry most of it; it calls his old decisions right four times in five). A card is
suggested when the model gives it under an even chance of being kept; "Confidence" says how far under. Fixing lands,
self-named cards, and cards he scored or spared are left out. `tools/keep_model.py` holds the features and the check.

Assist and Encore (Alex, 10 Dec 2026: "remove cards that have the mechanics Assist and Encore from the pool"): the 41 cards with
either keyword were cut, and the three that give one of them to other cards (Wire Surgeons, Graywater's Fixer, Yume,
Chronicler of Valor). The multiplayer category now
names both mechanics, so new cards with them are suggested in the next batch.
