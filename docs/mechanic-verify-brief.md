# Second reading of a mechanic claim

You are checking claims about Magic mechanics for a solo draft engine. The engine tags every card with what it supplies
(`is` tags) and what it looks for in the rest of the deck (`needs` tags), and offers cards that go together. Read
`docs/mechanic-brief.md` first: it explains the two kinds of tag and the standard a claim has to meet. The tag
vocabulary is `data/tags-v1.json` (`is` and `needs`, each with a one-line meaning).

Each line of your sheet is a claim one reader made. Judge it by the rules of the game and by how the mechanic plays in
a 40-card deck, one opponent:

- `Y` the claim is true of every card with the mechanic (or of every card inside the stated `[only: ...]` limit), and
  a card that asks for the tag would be glad to see these cards (for `is+=`), or these cards really do play better with
  the thing named (for `needs+=`).
- `L` true, but the supply happens once or is small (one card into the graveyard, one draw): it should count lightly.
- `N` not true of every such card, a guess about how people play, or the tag means something else. Read the tag's
  meaning in the vocabulary before answering; many wrong claims use a tag for something near it.
- `?` you cannot tell without seeing the cards.

A claim with an `[only: ...]` limit is judged inside the limit; if the limit could not be read off a card's text or
type line, answer `N` and say so.

## Output

One line per claim, in sheet order, nothing else in the file:

```
V017 | Y | surveil does put cards from the library into your graveyard
V018 | N | `heroic` is for spells that target your own creature; most Adventure halves target the opponent's
```

Write a reason of one clause on every line. Do not open any file other than this brief, `docs/mechanic-brief.md`,
`data/tags-v1.json` and your sheet.
