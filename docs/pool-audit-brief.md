# Pool audit brief (second audit, 15 Dec 2026)

You are auditing the power scores of Magic cards for a solo draft format (the bucket draft: a 36-card pool, a 40-card deck, usually two colors, one-on-one games against decks built the same way, with cards from every era of Magic). Each card has two scores on one 1 to 10 scale. You score each card fresh, from its text. You are not shown the scores it has today, on purpose: do not look for them.

## Before you start

1. **Load the `mtg-design-principles` skill** (Skill tool, `anthropic-skills:mtg-design-principles`; if you have no Skill tool, read the file your prompt names). Its section 3, "Limited card evaluation heuristics", and its section 7 checklist are your reasoning method; its color pie (section 1) tells you what is normal for a color at a rate, and so what is above or below rate.
2. Read `docs/card-evaluation.md` whole (if the `mtg-card-evaluation` skill is listed for you, loading it is the same thing). It is the method: rate, four board states, and the supported score found by writing the card out with its condition met.
3. Read `docs/scoring-guide.md`, sections 1 to 6, 9 and 10. It says what each number means in this format, gives the anchor cards, and records where earlier scorers went wrong. Where an anchor disagrees with your instinct, trust the anchor.
4. Read the `needs.md` file your prompt names: the needs you may name under a gap.

Read nothing else in the repository. In particular do not open `data/cards.json`, `data/rescore/*/key.json`, any file under `site/`, or any other sheet's answers: they hold the scores you are not to see.

## The two scores

- **Unsupported**: how much the card improves an ordinary two-color deck that does nothing special for it (about 15 creatures, 8 other spells, 17 lands, no theme).
- **Supported**: its value in a deck that holds enough of what its text asks for. How many is enough is the card's **support level**, which you decide (`docs/card-evaluation.md`, section 5): **1** if the card fetches the thing itself (a tutor), **3** if it needs one of them at a time (an Equipment for a creature that wants to be equipped), **5** if it counts or pumps them (a lord, "for each"), **7** if it pays out each time and needs a steady flow (prowess, "whenever you cast", "whenever you gain life"); and **three times the number** when the card needs that many at once (Metalcraft needs three artifacts, so n=9: Alex, 17 Dec 2026, "Galvanic Blast is always unsupported unless you happen to have three artifacts when you play it", so its unsupported score is the card with the threshold unmet). Find it by writing the card out with its condition met and scoring that card by its rate (`docs/card-evaluation.md`, sections 4 to 6). If that is no better, the two scores are the same.
- Supported is never below unsupported. If it is higher, name the need that makes it so. Do not compress synergy: a card that does little alone and a lot in its deck goes 2 → 6, not 4 → 5.
- **A card that asks for something has a gap.** Alex, 15 Dec 2026: "Too many cards have the same supported/unsupported score even when they have needs tags. In general if a card has needs it should not have the same two scores. The gap can be bigger or smaller depending on how much a card improves when it's supported." So when the `looks for:` line names anything, or you see something in the text the rest of the deck could supply, supported is at least 1 above unsupported:
  - **+1** when the deck's help is a bonus on a card that already works: a flashback spell with self-mill, a creature that likes being equipped, a death trigger with a sacrifice outlet, a tribal rider on a fine body.
  - **+2 or +3** when the card's main text waits on it: a lord, a payoff that triggers on what the deck does, a reanimation spell, an Aura that wants an evasive creature.
  - **+4 or more** when it does almost nothing alone.
  - Equal scores are for cards that ask nothing of the deck, and for the rare case where every need on the `looks for:` line is plainly wrong for the card. Then say so in `why` ("no gap: the mill want is wrong, it exiles its own graveyard").
  - Three wants never open a gap by themselves: `fixing` (a gold card's mana), `ramp` (the engine reads mana value) and `big-creatures` or `creatures` when the card only mentions creatures in passing. If one of those is the only thing on the line, equal scores are fine.
- A card is scored in a deck of its own colors: colors are never a need. An expensive card does not "need ramp": the engine reads mana value. Name a need only for what the text asks of the rest of the deck.
- The `looks for:` line under each card is what readers and the engine think the card asks for (in parentheses: fine alone, the text only points there). Use it as a candidate list for the need under a gap. It can be wrong: if the card plainly needs something else, name that.
- A card that wants more copies of itself (Accumulated Knowledge, Relentless Rats) is offered as a set of copies: unsupported is one copy, supported is with its copies, and the need is `card:Its_Own_Name`.

## Rarity

Rarity is evidence, not a rule. Alex, 15 Dec 2026: "Do a re-scoring audit focusing on downshifting commons when appropriate and upshifting uncommons, rares, and mythics. Rarity shouldn't correspond directly to power of course but there's generally a correlation." Measured against the cards he has scored himself, the last audit ran about a third of a point **high on commons** and a quarter of a point to a full point **low on uncommons, rares and mythics**, and half a point low on supported scores everywhere. Each card's rarity is in brackets after its type line.

- **Common.** Printed to fill a role. Ask what it does that the average common at its cost does not; if the answer is nothing, it is a 2 or a 3. A common at 5 is one you would take early in a retail draft; a common at 6 or more is premium cheap removal or a card a deck is built on. When you are torn between two numbers for a plain common, take the lower; a common with a real effect at a fair rate (removal, a two-for-one, evasion) keeps the number its text earns.
- **Uncommon.** Usually does one more thing than the common version of the same card: score that extra thing. Uncommon removal, uncommon two-for-ones and the gold signpost uncommons are the backbone of good decks, and 4 and 5 are ordinary numbers for them. The last audit scored uncommons almost like commons; they belong about half a point above. When torn, take the higher.
- **Rare and mythic.** Printed to be a reason to play the deck. Count the whole text box: a rare often does three things where a common does one, and the second and third lines are worth points. Do not mark a rare down for being slow unless it does nothing the turn it lands and nothing if it is answered. When torn, take the higher. A rare that reads like a common (a French-vanilla body, a narrow hoser, a multiplayer card) still scores like one: rarity never lifts a card that does not do the work.
- Alex expects the pool's average unsupported score to sit between 3 and 4, a little above where it is. Before this audit the averages were commons 3.2, uncommons 3.4, rares 3.8, mythics 5.1; the neighborhood he expects is commons about 3, uncommons about 3.8, rares about 4.3, mythics about 5.6. That is a check on your finished sheet, not a number to force on any card: if your sheet's averages sit well away from it, go back over the calls you were torn on.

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

- `why` is one sentence, 25 words at most: what the card is at its rate, and what decided the number. **For a card with a gap, `why` begins with its support level and the card as its deck plays it: `n=3; met: {U}, draw a card every turn on a flier; alone it sits on a ground creature`.** `n` is 1, 3, 5 or 7.
- If no need on the list says what the card asks for, give the gap and write the idea after a question mark (`?permanents with an ability that targets`). Never the nearest tag: Loki, God of Mischief was given `etb` this way, and Alex: "it's not quite right because Loki needs *any* ability, not necessarily an ETB, that targets". Someone auditing the score later reads only this, so say the thing that mattered, not "solid playable".
- `-` in the needs column when the scores are equal. When they differ, name the one or two needs the gap rests on, as they are written on the `looks for:` line (copy a `has:` need up to the ` = `, without the words after it).
- Start the file with one comment line saying how you loaded the skill: `# skill: loaded with the Skill tool` or `# skill: read from file`.
- Score every card in the sheet. Do not skip one you find odd: give your best numbers and say what was odd in `why`.

Do the sheets in the order given, finishing and writing one before opening the next. Write only your answer files. When you are done, reply with one line: the sheets you finished and the number of cards.
