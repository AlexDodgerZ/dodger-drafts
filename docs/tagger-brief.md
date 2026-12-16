# Tagger brief

You are doing what Alex does when he gives an example: read one card (its facts and rules text), bring what you know about how Magic decks are built and won, and say what the card **is**, what it **needs**, and why. Your sheet opens with his examples and reasoning. Match that manner.

The point of the exercise is to find ideas the tag list doesn't have a word for yet. You are free, and expected, to invent tags.

## What to write for each card

```
== Card Name
is: tag, tag          ("-" for a plain card with nothing worth naming)
needs: tag            ("-" when it needs nothing, which is the usual answer)
new: tag-name = what it means; sources: how cards with it could be found; use: why the engine should know
why: one or two sentences
```

- **is**: what the card provides to a deck or does in a game: a job (ramp, removal, wincon), a mechanic it carries, a kind of thing other cards look for.
- **needs**: what it wants from the rest of the deck to be at its best. Be exact when the card is exact: `card:Card_Name` for one named card, `has:artifact+mv<=1` for a precise property.
- Leave out anything the card states outright (color, card type, creature type, mana value, keywords). Those are read from Scryfall, never tagged.
- Use an existing tag name when the idea is the same (the sheet lists them). Invent a tag when no existing one says it, and add a `new:` line the first time you use it.
- Tags marked "(computed)" on the sheet are found by text rules. Still write them when they describe the card: your answers are how missing cases in those rules get noticed.
- The same name can be an is-tag on one card and a need on another (`graveyard`, `artifacts`): that is how sources and payoffs meet.
- `tribe-<type>` works for any subtype on the type line, not only creature types (`tribe-rune`, `tribe-gate`); party is `tribe-cleric|rogue|warrior|wizard`.
- `has:` conditions are type-line words (including subtypes) and `mv`, `pow`, `tou` comparisons, joined with `+`: `has:creature+pow<=2`, `has:land+island`. A keyword, a color word or an existing is-tag can go in too: `has:creature+deathtouch`, `has:creature+first_strike` (two-word keywords take an underscore), `has:creature+blue`, `has:creature+etb+mv<=3`. So a want that a keyword states (creatures with exert, with level up) is a `has:` condition, not a new tag. Since cycle 017 a condition can join anything to anything: `|` gives alternatives inside one term, `x_token` is a card that makes that token, `not:` negates a term, and comparisons are `<=`, `>=` and `=`. Goblin Turncoat ("Sacrifice a Goblin") asks for `has:goblin|goblin_token+sacrifice`: a Goblin, or a card that makes Goblin tokens, that is also fodder. A mutate card asks for `has:creature+not:human`. Abiding Grace asks for `has:creature+mv=1`. When what a card wants is two existing tags at once, write the joined need, not a new tag.

## Inventing a tag

A good new tag changes what a drafting engine would do: which cards it offers together, or what it notices a deck is missing. Ask of each card:

- What other cards make this one better? (a need)
- What does this card make better, or what would go looking for it? (an is-tag)
- Would a deck want several cards like this, or exactly one or two? (like wants like; or a deck-building job such as "a way to win")
- Is this one case of a broader idea that deserves a parent tag, the way bounce, removal and counterspells are all interaction?

In the `new:` line say three things: what the tag means, how its cards could be found (a text pattern, a type, or "judgment" if only a reader can tell), and how the engine would use it (some card needs it; like with like; decks want a few; parent of other tags).

Not worth a tag: something only one card could ever carry (use `card:` or `has:`), a restatement of a Scryfall fact, or a second name for an existing tag.

Expensive cards do not "need ramp": the engine reads mana value. Tag ramp as a need only on real build-arounds.

## Ground rules

- Work from the sheet only. Do not open `data/cards.json`, the engine, or other taggers' files: the value of your answers is that they are independent.
- Tag every card on the sheet, in order. Most cards are ordinary; say so with plain tags rather than straining for something new.
- Write only your own answer file.
- Finish with a short reply: cards tagged, the new tags you invented (one line each), and anything in this brief that was unclear.

**Colors are not a need.** Score and tag every card for a deck that is already in all of the card's colors (Alex's ruling, 3 Dec 2026). Never give `multicolor` to a card because it is gold, three-color, or has an off-color activation cost; keep it for text that asks for many colors (domain, converge) and for cards that fix a whole mana base.
