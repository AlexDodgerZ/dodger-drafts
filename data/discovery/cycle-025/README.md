# Cycle 025 discovery: a second reading of the sweep's single-reader claims

Cycle 024's mechanic sweep had two readers on every mechanic. 258 claims came from both and were acted on; 148 that
reached eight cards or more came from one reader only and were left. This cycle two more readers judged those 148, each
alone, by `docs/mechanic-verify-brief.md`: true of every card with the mechanic (Y), true but small or once (L), not
true or a guess about play (N).

- Sheet: `single-sheet.md`. Answers: `W1.txt`, `W2.txt`. Joined: `single-compare.json` (`node tools/mechanic_verify_compare.mjs`, run from the repository root).
- Verdicts: both Y on 103, both L on 14, one of each on 8, both N on 13, split Y and N on 4, both unsure on 6.

The second readers were easy to please: 125 of 148 passed. So the rule for adopting was kept at "a fact about the
mechanic", and about 35 claims became rules (the "Second reading (cycle 025)" block in `prepareCards`):

- Supply: surveil is mill (light); unearth and blitz give haste; bestow is a noncreature spell (light); a Siege with
  "When this Siege enters" is an enters ability; a Saga creature is two card types in the graveyard; evoke is a body
  that dies cheaply (light); backup, bolster and scavenge pump another creature, backup and scavenge with counters;
  disturb leaves something when it dies; prototype is colorless; support on an instant or sorcery targets your own
  creatures; reconfigure and outlast are activated abilities; rally is an enters trigger; an instant Omen is flash;
  discover and rebound make a second spell in a turn (light); buyback paid by discarding or by sacrificing a land.
- Wants: a crew or saddle cost of 3 or more looks for a big creature; a hexproof creature for Auras; unearth, earthbend
  and disturb for a sacrifice outlet; station for big creatures to tap; shadow for pump; exploit for something cheap to
  sacrifice; coven for pump and counters; vanishing creatures for proliferate; emerge for a creature with an enters
  ability; void for warp; escape for a full graveyard; bloodthirst for burn; opus for five-mana spells; storm for cheap
  spells; proliferate also for Sagas.
- Domain: its gap now rests on `fixing` (land search, typed dual lands) in place of `multicolor` (critic C05, cycle 024).

Passed by both and still left out, as guesses about play or claims that need a card's cost parsed: an indestructible
creature looks for sweepers; evoke and channel for recursion; blight for death triggers; a morph, plot or mutate cost as
a discount on a high cost; hellbent for cheap cards; dethrone for paying life; halves of a split card as a second spell.

Reach: 1,190 cards changed (685 gained a supply tag, 595 a need).
