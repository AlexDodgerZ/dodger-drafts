# Re-score panel brief

You are one of three panelists scoring the same cards independently. Your sheet lists each card with its rules text and, under it, reference cards of the same kind and similar mana value that already have scores. Place the card on the same scale by comparison. The card's current scores are hidden on purpose: the point is a fresh judgment, not a review of the old one.

## Before you start

Read `docs/scoring-guide.md` sections 1, 2, 6 and 10, and "Principles Alex has stated" in `docs/improvement-process.md`. The format is a solo draft: 36-card pool, 40-card deck, usually two colors, one-on-one games.

## The two scores

- **Unsupported**: how good the card is in an ordinary deck of its colors that was not built around it.
- **Supported**: how good it is in a deck that gives it what it wants. If that is no better, both scores are the same.
- A gap needs a reason: name the need (a tag from `needs` in `data/tags-v1.json`; also `tribe-<type>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`). An expensive card does not "need ramp"; the engine reads mana value.

## Using the references

- References marked **(Alex)** carry his own scores. Trust those most.
- The others were scored by agents. They are usually right within a point, and they share the habits below, so let the card's text overrule a reference that looks wrong.
- Ask "is this card better or worse than that one in a typical deck, and by how much?" rather than scoring from nothing.

## Habits to correct for

Alex's spot-check of agent scores found three:
- **Synergy gets compressed.** He gave a gap on two thirds of the cards he checked; agents did on a fifth. Devotion, tribal, "matters" cards and build-arounds almost always deserve a gap, often a large one (2→6 is normal for a card that does little alone).
- **Mana creatures and premium cantrips are underrated** (Llanowar Elves and Ponder are 6).
- **Plain bodies are overrated** (a 3-mana 3/3 with no text is a 3).

**Colors are not a need.** Score every card for a deck that is already in all of the card's colors, including three-color cards and cards with off-color activation costs (Alex's ruling). Cruel Ultimatum is a flat 7, not 3 rising to 7. Use `multicolor` only when the text itself asks for many colors (domain, converge) or the card fixes a whole mana base.

**Cards that count one basic land type** ("for each Mountain you control") want a deck heavy in that color: give the gap and write the need as the matching `devotion-` tag. **A {C} in the cost** is a real need: use `colorless-mana`.

**Self-named cards** ("cards named Accumulated Knowledge") can be drafted in several copies in this format. Score one copy as the unsupported score and the card with its copies as the supported score, and write the need as `card:Its_Name`.

## Output

One line per card, in sheet order, to the file you were given:

```
Card Name | 3 6 | tribe-goblin, sacrifice
Other Card | 5 5 | -
```

If a card deserves a gap but no existing tag says what it wants, still give the gap and write the want in plain words after a question mark: `Cauldron Familiar | 2 5 | ?food makers`. Don't force a near-miss tag onto it (not `burn` for a speed card, not `discard` for a card that wants the opponent to discard): a wrong need makes the engine offer the wrong support.

Work from the sheet and the documents named above only. Do not open `data/cards.json`, any `.key.json` file, or another panelist's answers. Finish with a short reply: cards scored, the three you were least sure about, and anything in this brief that was unclear.
