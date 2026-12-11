# Pool audit brief

You are auditing the power scores of Magic cards for a solo draft format (the bucket draft: a 36-card pool, a 40-card deck, usually two colors, one-on-one games against decks built the same way, with cards from every era of Magic). Each card has two scores on one 1 to 10 scale. You score each card fresh, from its text. You are not shown the scores it has today, on purpose: do not look for them.

## Before you start

1. **Load the `mtg-design-principles` skill** (Skill tool, `anthropic-skills:mtg-design-principles`; if you have no Skill tool, read the file your prompt names). Its section 3, "Limited card evaluation heuristics", and its section 7 checklist are your reasoning method; its color pie (section 1) tells you what is normal for a color at a rate, and so what is above or below rate.
2. Read `docs/scoring-guide.md`, sections 1 to 6, 9 and 10. It says what each number means in this format, gives the anchor cards, and records where earlier scorers went wrong. Where an anchor disagrees with your instinct, trust the anchor.
3. Read the `needs.md` file your prompt names: the needs you may name under a gap.

Read nothing else in the repository. In particular do not open `data/cards.json`, `data/rescore/*/key.json`, any file under `site/`, or any other sheet's answers: they hold the scores you are not to see.

## The two scores

- **Unsupported**: how much the card improves an ordinary two-color deck that does nothing special for it (about 15 creatures, 8 other spells, 17 lands, no theme).
- **Supported**: its value once the deck reliably supplies what its text asks for (about four sources; six for "noncreature spells"). If that is no better, the two scores are the same.
- Supported is never below unsupported. If it is higher, name the need that makes it so. Most cards work alone and get equal scores, but do not compress synergy: a card that does little alone and a lot in its deck goes 2 → 6, not 4 → 5.
- A card is scored in a deck of its own colors: colors are never a need. An expensive card does not "need ramp": the engine reads mana value. Name a need only for what the text asks of the rest of the deck.
- The `looks for:` line under each card is what readers and the engine think the card asks for (in parentheses: fine alone, the text only points there). Use it as a candidate list for the need under a gap. It can be wrong: if the card plainly needs something else, name that.
- A card that wants more copies of itself (Accumulated Knowledge, Relentless Rats) is offered as a set of copies: unsupported is one copy, supported is with its copies, and the need is `card:Its_Own_Name`.

## Method for each card

Work the skill's Limited heuristics, quickly and in the same order every time:

1. Body and rate: the vanilla test, then what each keyword is worth.
2. What it does beyond the body: removal (how cheap, how conditional, what it answers), card advantage, evasion, tempo.
3. Cost and timing: instant speed, flash, cycling and modes add; sorcery speed, conditions and symmetry subtract.
4. This format (guide, section 4): one scale for every era, no set support, more bombs than retail Limited, splashing is real.
5. Place it against the anchors and against the cards near it in the sheet. Near-identical cards should be within a point of each other.

Use the whole scale. Free mana, cheap tutors, cheap card advantage and cheap extra turns are scored for what they do to a game, not marked down for not being a creature or a removal spell (the Power Nine sit at 8 to 10). Old creatures that are small for their cost score low. A card that does nothing useful in a two-player 40-card game is a 1.

## Your answer file

Write one line per card to the answer file your prompt names, in sheet order:

```
ID | unsupported supported | need, need | why
B001-017 | 2 5 | sac-outlet, tokens | 2-mana 1/1; drains 1 whenever a creature of yours dies, so it wants fodder and an outlet
B001-018 | 6 6 | - | 3 mana, instant, kills any creature with power 4 or more: conditional but hits the bombs
```

- `why` is one sentence, 25 words at most: what the card is at its rate, and what decided the number. Someone auditing the score later reads only this, so say the thing that mattered, not "solid playable".
- `-` in the needs column when the scores are equal.
- Start the file with one comment line saying how you loaded the skill: `# skill: loaded with the Skill tool` or `# skill: read from file`.
- Score every card in the sheet. Do not skip one you find odd: give your best numbers and say what was odd in `why`.

Do the sheets in the order given, finishing and writing one before opening the next. Write only your answer files. When you are done, reply with one line: the sheets you finished and the number of cards.
