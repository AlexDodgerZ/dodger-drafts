# Re-score panel brief

You are one of three panelists scoring the same cards independently. Your sheet lists each card with its rules text and, under it, reference cards of the same kind and similar mana value that already have scores. Place the card on the same scale by comparison. The card's current scores are hidden on purpose: the point is a fresh judgment, not a review of the old one.

## Before you start

Load the `mtg-design-principles` skill (Skill tool, `anthropic-skills:mtg-design-principles`; if you have no Skill tool, read the file your prompt names) and use its section 3, "Limited card evaluation heuristics", as your reasoning method (Alex, 11 Dec 2026: scores are to be made with the skill, not from a summary of it). Start your answer file with a comment line saying how you loaded it.

Read `docs/card-evaluation.md` whole (the `mtg-card-evaluation` skill, if it is listed for you, is the same text): the supported score is the card written out with its condition met, scored by its rate, and its sections 5 and 6 say how much support that means and how wide the gap usually is. Read `docs/scoring-guide.md` sections 1, 2, 6 and 10, and "Principles Alex has stated" in `docs/improvement-process.md`. The format is a solo draft: 36-card pool, 40-card deck, usually two colors, one-on-one games.

## The two scores

- **Unsupported**: how good the card is in an ordinary deck of its colors that was not built around it.
- **Supported**: how good it is in a deck that gives it what it wants. If that is no better, both scores are the same.
- A gap needs a reason: name the need (a tag from `needs` in `data/tags-v1.json`; also `tribe-<type>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`). An expensive card does not "need ramp"; the engine reads mana value. A keyword or a card type can be joined to a tag when no plain tag says it: `has:card+madness` (a madness card), `has:creature+not:human` (what a mutate card goes onto), `has:creature+deathtouch`, `has:artifact+creature`. `card:Name` means more copies of that very card, never "cards like it". A need may hold a `|` for "either" (`has:artifact|goblin`, `has:instant|sorcery+mv>=5`): write it with no spaces around it, since the columns of your answer are split on ` | ` with spaces. Needs you list are all asked for together, so when a card is met by any one of several things, join them in one need instead of listing each; `devotion-any` is devotion to whichever one color the deck is heaviest in, and `creature-types` is a deck with many different creature types. A creature that costs eight or more may name `cheat-into-play` (a way onto the battlefield without casting it) when that, not just more mana, is what makes it good.

## Using the references

- References marked **(Alex)** carry his own scores. Trust those most.
- The others were scored by agents. They are usually right within a point, and they share the habits below, so let the card's text overrule a reference that looks wrong.
- Ask "is this card better or worse than that one in a typical deck, and by how much?" rather than scoring from nothing.
- Need words added in cycle 020, for when a card's text says so: `attackers` (raid, battalion, "whenever you attack", "for each attacking creature": a deck of cheap creatures that attack every turn), `hand-size` (cards that count the cards in your hand), `opp-draw` (cards paid off when the opponent draws), `learn`.
- A card with an off-color cost (Lingering Souls' black flashback, Norman Osborn's {1}{U}{B}{R} to transform) is scored as if the deck has that color, the way a three-color card is scored assuming the deck is in its colors. The engine takes the card at that score, as it does a hybrid card (Alex, 21 Dec 2026: "we don't need a third score for off-color cards"), so do not lower a score for a deck that lacks the color.

## Habits to correct for

Alex's spot-check of agent scores found three:
- **Synergy gets compressed.** He gave a gap on two thirds of the cards he checked; agents did on a fifth. Devotion, tribal, "matters" cards and build-arounds almost always deserve a gap, often a large one (2→6 is normal for a card that does little alone).
- **Mana creatures and premium cantrips are underrated** (Llanowar Elves and Ponder are 6).
- **Plain bodies are overrated** (a 3-mana 3/3 with no text is a 3).

- **Raw efficiency is underrated.** Alex, 10 Dec 2026: the Power Nine had been scored 2 to 4, and he called that way too low. Mana that costs nothing (the Moxen, Black Lotus, Sol Ring), cards for almost no mana (Ancestral Recall is a 10), an extra turn for two mana, and cheap tutors and cheap answers are strong in a 40-card deck too. A card that "does nothing by itself" but puts you a turn ahead on mana or two cards ahead is not a low score: the first-pass scorers marked such cards as if only creatures and removal counted. The sheet's references now carry the Power Nine as fixed points (Moxen and Black Lotus 9, Time Walk 9, Timetwister 8); place fast mana, tutors and card advantage against them, a step or more below where the card is slower, narrower or costs a card.

- **Removal is scored by what it costs, not only by what it kills.** Alex, 11 Dec 2026: removal at four mana had been scored 7 beside removal at two, and he called that too high: "the relative cost matters a lot". His fixed points: **7 is efficient removal, Doom Blade and Heartless Act** ({1}{B}, instant, kills nearly anything). Feed the Serpent ({2}{B}{B}, instant, exile a creature or planeswalker) and Extended Absence at 7 were too high; the panel of that day put them at 6. Place every removal spell against that:
  - two mana or less, instant, kills nearly anything: 7. Far more efficient still, or with real upside at that cost: 8.
  - three mana for the same clean effect: 6, or 7 when it is an instant with nothing to hold it back.
  - four mana: 5 to 6. Five mana: 4 to 5. Six or more: 3 to 4.
  - a point up for what the card does beyond killing one creature: exile where it matters, also hits other permanent types, leaves a body or a card behind, two targets. A sweeper is a different card: judge it as a sweeper.
  - a point or more down for sorcery speed, a condition that misses many creatures, damage that cannot kill big ones, needing a creature of your own (fight, bite), or an Aura that can be undone.
  - 7 or more at four mana and up is for cards that do much more than remove one creature. Removal at 6 or more at four mana and up was re-read on 11 Dec 2026; removal at three mana scored 6, and cheaper removal, was not.
  - Planeswalkers, Sagas and other permanents with a removal mode are scored as whole cards, not on this ladder. A removal spell with a discount is placed at what it usually costs.

- **A threshold card is the weak card until its count is met.** Alex, 17 Dec 2026: "Galvanic Blast is always unsupported unless you happen to have three artifacts when you play it", and it counts as supported only "when you have like 9 ways of getting artifacts in your deck". So a card whose text has a mode that turns on at a count (Metalcraft, Coven, "if you control three or more", "seven or more cards in your graveyard") gets its **unsupported score from the mode without the count** (Galvanic Blast is one mana for 2 damage) and its supported score from the mode with it (one mana for 4 damage). Scores of 5 and 6 a point apart had become the habit on these cards, because the reader pictured an ordinary deck that sometimes gets there. It does not: a deck that was not drafted for the count almost never has it.
- **A plain body is scored by its rate, and a late one is worth less than a cheap one.** Alex's fixed points: Centaur Courser, a three-mana 3/3 with no text, is a 3; Feral Krushok, a five-mana 5/4 with no text, "Should be a 1 or 2" (17 Dec 2026). So a body at the ordinary rate is a 3 at three mana or less and a 2 at four mana and up, because nobody is short of five-drops. Above the rate it is worth more: a mana cheaper than the rate, or a point or two of stats above it (a two-mana 3/3, a three-mana 4/5), is a 4, and a body far above the rate (a 10/10 for five) is a 5 or 6. Below the rate it is a 1 or 2. Flying, deathtouch, and hexproof or trample on a large body are text that decides games and are scored as such; reach or vigilance on a small body is not. A cost of three or four mana symbols of one color is paid by the deck that plays the card and takes nothing off.

- **Score the card for this format, not for the set it came from.** Alex, 25 Dec 2026, on Travel Preparations, which a panel had moved from 4/4 to 8/8: "8 is too high a score. I think that might be because it was a strong common in its limited set. The engine needs to evaluate cards in the context of this format, not in its limited. I would say Travel Preparations is like a 5/6. It's strong, but you do need a certain number of creatures or token makers in your deck for it to consistently double pump". His fixed point: **Travel Preparations is 5 alone and 6 supported.** In this format a card is dealt from about 26,000 cards of every set and rarity, so its score is its place among all of them, on the scale his other fixed points mark (7 is Doom Blade, the Power Nine are 8 to 10, a three-mana 3/3 with no text is a 3). What the card was in its own set's draft (the best common, an early pick there) is no evidence for a score here.

**Colors are not a need.** Score every card for a deck that is already in all of the card's colors, including three-color cards and cards with off-color activation costs (Alex's ruling). Cruel Ultimatum is a flat 7, not 3 rising to 7. Use `multicolor` only when the text itself asks for many colors (domain, converge) or the card fixes a whole mana base.

**Cards that count one basic land type** ("for each Mountain you control") want a deck heavy in that color: give the gap and write the need as the matching `devotion-` tag. **A {C} in the cost** is a real need: use `colorless-mana`.

**Self-named cards** ("cards named Accumulated Knowledge") can be drafted in several copies in this format. Score one copy as the unsupported score and the card with its copies as the supported score, and write the need as `card:Its_Name`.

## Output

One line per card, in sheet order, to the file you were given:

```
Card Name | 3 6 | tribe-goblin, sacrifice-fodder | met: a 2-mana 2/2 that gives three other Goblins +1/+1 and haste
Other Card | 5 5 | -
```

For a card with a gap, the fourth column is the card as its deck plays it (`met:`), a clause. It is how the next reader sees why the number is what it is, and writing it is what keeps the gap honest.

If a card deserves a gap but no existing tag says what it wants, still give the gap and write the want in plain words after a question mark: `Cauldron Familiar | 2 5 | ?food makers`. Don't force a near-miss tag onto it (not `burn` for a speed card, not `discard` for a card that wants the opponent to discard): a wrong need makes the engine offer the wrong support.

Work from the sheet and the documents named above only. Do not open `data/cards.json`, any `.key.json` file, or another panelist's answers. Finish with a short reply: cards scored, the three you were least sure about, and anything in this brief that was unclear.
