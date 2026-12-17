---
name: mtg-card-evaluation
description: Evaluate a Magic card's power for Limited, cube or custom drafts with a two-number grade (alone / in the deck built for it), so synergy cards get honest gaps. Load before scoring, ranking or auditing cards.
---

# Card evaluation: how good is this card, alone and in its deck

A method for putting a number on a Magic card's power in a 40-card game, and a second number on what it becomes in the
deck built for it. It is written for anyone scoring cards for Limited, a cube or a custom draft format. A project
with its own scale and anchor cards uses those (the Dodger Drafts bucket draft keeps them in `docs/scoring-guide.md`,
and this is the method its scorers follow); otherwise use the 1 to 10 scale below.

| Score | The card is | Score | The card is |
| --- | --- | --- | --- |
| 10 | Wins the game alone and is hard to answer | 5 | A solid playable |
| 9 | A bomb | 4 | Filler that makes the deck when it fills a hole |
| 8 | Excellent: premium removal with upside, a threat with value | 3 | The 23rd card |
| 7 | Very good: efficient removal, a strong two-for-one | 2 | Played only in desperation |
| 6 | Good: clearly above the curve | 1 | Unplayable |

The second number is the reason this exists. Scorers who read a card alone compress synergy: they see a build-around,
feel it should be "a bit better with support", and write 4 and 5. The people who win tournaments with these cards
grade them 1 and 7. Sections 4 to 6 are the procedure that gets the second number right.

## 1. Two questions, kept apart

- **Alone** (the floor): what does this card do in an ordinary two-color deck that was not built with it in mind? Not
  the worst case you can imagine; the ordinary case. A card whose condition an ordinary deck meets by accident (a
  payoff for creatures dying, in a deck with fifteen creatures) has a floor well above nothing.
- **In its deck** (the ceiling you can count on): what does it do in a deck that was built to supply what it asks for,
  to the level a drafter who commits can reach? Not the dream draw; the deck's normal draw.

Never average the two. A card that is a 2 alone and an 8 in its deck is not a 5 anywhere: it is unplayable in one
deck and the best card in another, and the two numbers are how a drafter, or a drafting engine, knows which. Whether
the deck is *worth building* (how many supporting cards it takes, and how good those are on their own) is a third
question, the opportunity cost. Answer it in words next to the scores; do not fold it into them.

## 2. Rate: what the card is at its cost

Before anything else, strip the card to what it reliably does and compare with what that costs elsewhere.

1. **Body.** A fair creature has power plus toughness about twice its mana value (2-mana 2/2, 3-mana 3/3, 4-mana 4/4,
   5-mana 5/5 or a 3/4 flier). An evergreen keyword that matters in combat is worth about a mana. Old creatures are
   small for their cost; score what the card is, not what it was in its day.
2. **Effect.** Count what it does to the board and the hand: kills something (how cheaply, how conditionally, at
   what speed), draws or makes extra cards, evades, taps down, grows. Removal is worth what it answers per mana.
3. **Card economy.** A card that leaves you up a card (a creature that kills something on entering, a spell with
   flashback, a body that replaces itself) is the backbone of good decks. A card that costs you a card (an Aura on a
   creature that dies, a combat trick that gets blown out) needs to win the game it is cast in.
4. **Cost and timing.** Instant speed, flash, modes and cycling raise the floor, because you choose the best use.
   Sorcery speed, conditions, symmetry and color-heavy costs lower it.

## 3. Four board states

A Limited game is nearly always decided on the board, so ask what the card does in each of the four situations it will
be drawn in. Write one word for each: good, fine or bad.

| Board state | The question | What is good here |
| --- | --- | --- |
| Developing (turns 1 to 4) | Can I cast it on time, and does it add to the board? | Cheap creatures, cheap interaction |
| Parity (stalled, both hands empty) | Is it a strong topdeck? | Card advantage, evasion, a threat that must be answered |
| Ahead | Does it close the game or protect the lead? | Almost anything; evasion and reach most of all |
| Behind | Does it change the board by itself? | Sweepers, removal, big blockers, lifelink: rare and valuable |

Good in all four is a bomb (9 or 10). Good in three is a high pick (7 or 8). Good in two is a solid playable (5 or 6).
Good in one is filler or a specialist (3 or 4). Good in none is unplayable. A card that needs an unusual condition
before it does anything is bad in all four *until the deck supplies the condition*: that is exactly the card with a
low first number and, perhaps, a high second one.

## 4. The supported score: rewrite the card with its condition met

This is the step that replaces "a bit better with support". Do it in writing, every time the card asks the deck for
anything.

1. **Find the variable.** What does the text count, check, trigger on, cost or copy? "For each artifact you control."
   "Whenever you cast your second spell each turn." "Sacrifice a creature:" "Enchanted creature deals combat damage to
   a player." "If you control a Dragon."
2. **Set it to the card's support level** (section 5): the number of supplying cards at which *this* card is
   supported. It is not one number for every card. A card that fetches what it needs is supported by one copy; a card
   that needs one of something beside it, by about three; a card that counts them, by about five; a card that wants
   the thing again and again all game, by about seven. Write the number down (`n=3`).
3. **Write the card out as if that were printed on it.** No conditions, no variables. Cranial Plating in an artifact
   deck: "Equipment, {2}: equipped creature gets +4/+0; equip {1}; move it at instant speed for {B}{B}." Curiosity on
   a flier: "{U} Aura: draw a card every turn." Kor Duelist with an Equipment: "{W} 1/1 double strike that carries a
   Bonesplitter as +4 damage." A lord with eight of its tribe: "{1}{G}{G} 2/2; your other three creatures get +1/+1."
   Gray Merchant in mono-black: "{3}{B}{B} 2/4; drain the opponent for 5 or 6 when it enters."
4. **Score that card by its rate** (sections 2 and 3), as you would any card with that text. That is the supported
   score. Take one point off only if the supporting cards are ones the deck would not otherwise play (a deck of bad
   cards around one good one); take nothing off for "it needs work": the two-score system already says so.
5. **Now the unsupported score, the same way.** Set the variable to what an ordinary deck has by accident (the last
   table of section 5) and write the card out again. Cranial Plating: "+0/+0 or +1/+0 Equipment." Curiosity on a
   ground creature: "{U} Aura: draw a card the turn the opponent has no blocker, then lose two cards to one removal
   spell." Score that.
6. **The gap is whatever the two numbers make it.** Do not pull it toward 1. Check it against the ladder in section 6;
   if it is smaller than the ladder says for that kind of card, one of your two rewrites was not honest.

Write both rewrites in the answer (`alone:` and `met:`), a clause each. A scorer who has to write "met: draws a card
every turn for one mana" does not write 4 next to it.

## 5. What "supported" means, card by card

"Supported" is a statement about the deck: it holds enough of what the card asks for that the card does its thing in
most games. How many is enough depends on how the card uses them. The project's owner, 16 Dec 2026:

> Some cards are supported if you just have one copy of a card you need. For example, HMS Bounty, Unlikely Timeship is
> well-supported even if you just have one Whale card because it's a tutor. But for a lot of cards their level of
> supported-ness depends on how many of the cards that they need are available. So for a card like Kor Duelist, I
> would say it's "supported" if you have like three Equipment in your deck because you only need one Equipment at the
> same time as it. But a card like a Prowess creature might need like seven noncreature spells at least to be supported
> because you might need to cast multiple noncreature spells in a game to get good value out of the prowess creature.

Four levels, and a fifth rule for cards with a threshold. Decide which one the card is before you write it out, and score the supported card *in a deck with that
many*:

| Level | n | How the card uses what it asks for | Tell-tale text | Examples |
| --- | --- | --- | --- | --- |
| **Fetch** | 1 | It finds the thing itself, so one copy in the deck is enough | "search your library for a ... card", a named partner it tutors or that sits in the command zone | H.M.S. Bounty with one Whale; Trinket Mage with one cheap artifact |
| **One at a time** | 3 | It needs one of them beside it, and one is all it uses | "as long as ... is equipped", "if you control a ...", an Aura that wants one evasive creature, a death trigger that wants one outlet | Kor Duelist with three Equipment; Curiosity with three fliers |
| **Several** | 5 | It counts them or pumps them: each one more makes it better, and two or three on the board is when it is good | "for each", "equal to the number of", "other Goblins you control get", "three or more", affinity | A lord; Cranial Plating |
| **A steady flow** | 7 | It pays out each time you do the thing, so it needs the thing again and again all game | "whenever you cast", prowess, magecraft, landfall, "whenever you gain life", "whenever another creature you control dies" | A prowess creature with seven noncreature spells; a lifegain payoff |

**Threshold cards: three times the number.** Alex, 17 Dec 2026: "Galvanic Blast is always unsupported unless you happen
to have three artifacts when you play it. So for example Galvanic Blast should be counted as supported when you have
like 9 ways of getting artifacts in your deck (whether those are actual artifacts, things that make artifact tokens, or
cards that can become artifacts like Inkmoth Nexus). But that calculation is based on the metalcraft threshold being
three." So a card whose text needs K of something at the same moment (Metalcraft and Coven are 3; "if you control four
or more") has the level **n = 3 × K**: 6 for two, 9 for three, 12 for four, capped at 15. Its unsupported score is the
card with the threshold unmet, because a deck not drafted for it almost never gets there. A count of lands is not such a
threshold: every deck reaches it by playing. A graveyard that has to reach a size (threshold, delirium, "seven or more
cards in your graveyard") is a steady flow of ways to fill it: 7.

Two notes. Things every deck has many of keep their own counts: a card that wants a flow of *creatures* wants twelve,
not seven; instants and sorceries, six or seven. And devotion and "a creature of each color" are levels of their own
(most of the deck one color; three colors).

The arithmetic behind the levels: a 40-card deck, 17 lands, 23 spells; cards seen by turn 6 on the draw is about 13.

| Supporting cards in the deck | At least one by turn 4 | At least one by turn 6 | At least two by turn 6 | At least three in a long game |
| --- | --- | --- | --- | --- |
| 2 | 48% | 55% | 10% | 0% |
| 4 | 74% | 81% | 39% | 20% |
| 6 | 88% | 92% | 65% | 51% |
| 8 | 94% | 97% | 82% | 76% |
| 10 | 98% | 99% | 92% | 90% |
| 12 | 99% | 100% | 97% | 97% |

Read the table against the levels. Three suppliers put one beside a one-at-a-time card by turn six in seven games
out of ten, and in eight of ten over a long game: enough to call it supported, and the card that sits waiting is still
the body it is alone. Five put one there nine times in ten and two there half the time, which is when a counting card
turns on. Seven give a second and a third through the game, which is what a card that triggers every time needs. A
deck with *more* than the level is no better supported; a deck with fewer is partly supported, in proportion.

What an ordinary two-color deck has without trying, for the unsupported rewrite:

| Thing asked for | By accident |
| --- | --- |
| Creatures | 14 to 16 in the deck, two or three on the board by turn four |
| Instants and sorceries | 6 to 8 in the deck; a second spell in one turn is rare |
| Creatures dying, cards in the graveyard | Happens every game, slowly: three or four creature cards by turn eight |
| Artifacts, enchantments, Equipment, Auras | 0 to 2 |
| One creature type | 0 to 2, unless the type is everywhere in the colors (Humans, Soldiers, Elves in green) |
| Evasion (for hit-the-player payoffs) | 2 to 4 creatures, not when you need them |
| Sacrifice outlets, discard outlets, self-mill, lifegain, tokens | 0 to 2 |
| A single named card, a second copy | 0 |

## 6. Kinds of dependence, and the gap each earns

On a 1 to 10 scale. These are where honest rewrites land, with cards the project's owner scored himself as fixed
points. If your gap is smaller than the row says, reread step 4.

| Kind | What it is | Typical gap | Fixed points |
| --- | --- | --- | --- |
| **Rider** | A complete card with a bonus line the deck can switch on | +1 | A flashback spell with self-mill; a fine body with "if you control another Elf" |
| **Scaler with a floor** | Counts something an ordinary deck has a little of | +2 or +3 | A creature-count pump in a token deck; Beetle-Headed Merchants 3 → 5 |
| **Scaler without a floor** | Counts something an ordinary deck has none of | +3 to +5 | Gray Merchant of Asphodel 3 → 8; Reverent Hunter 2 → 6 |
| **Gate** | Does little or nothing until one condition is met, then is a complete strong card | +3 or +4 | Curiosity 2 → 5; Squeaking Pie Grubfellows 1 → 4; Wild Pair 1 → 4 |
| **Engine** | Pays out every turn once the deck feeds it | +3 to +5 | A sacrifice payoff with fodder and an outlet; a "whenever you cast a noncreature spell" creature in a spells deck |
| **Piece** | Needs one particular partner, and with it wins the game | +4 to +6 | Emrakul, the World Anew 2 → 8 with a discard outlet; Karn's Temporal Sundering 1 → 5 |

Things that are **not** a gap:

- **The supplying side.** A Goblin is not better in a Goblin deck by its own text; the lord is. Cheap artifacts,
  fodder, cantrips, evasive bodies: score them by rate, the same twice. (An enabler that is *also* a payoff has a gap
  for the payoff half.)
- **Mana.** An expensive card does not "need ramp" and a gold card does not "need fixing" for scoring purposes.
- **Being in its colors.** Every card is scored in a deck that can cast it.
- **What every deck has.** A card that asks for "a creature" is not asking.

## 7. The traps, both directions

Reading a card too kindly:

- **Best case as the case.** The supported score is the built deck's normal draw. "If I untap with it and have three
  artifacts and they have no removal" is the dream; halve it.
- **The enabler is printed on the card, and it still needs help.** A card that says "whenever you cycle" wants eight
  cyclers; if those eight are weak cards, the deck is weak, and the supported score loses its point (step 4).
- **Win-more.** A payoff that only works when you already have a board is good only when ahead: one quadrant.
- **Slow gates.** A build-around that must come down early to do anything is worse than one that is good whenever it
  is drawn. Check the parity and behind quadrants for the *met* card too.
- **Answered.** An Aura or an Equipment-dependent creature that loses two cards to one removal spell: the met card is
  still strong, but note the risk; do not score it as if it were a creature with that text.

Reading it too harshly, which is the commoner mistake in this project:

- **Compressing the gap.** If the alone rewrite says "does nothing" the alone score is 1 or 2, not 3 or 4. If the met
  rewrite says "draws a card every turn" the met score is 6 or more, not 5.
- **Scoring the build-around by how often it works out.** That is the drafter's risk, or the drafting engine's job
  (it offers the card with its support). The score says what the card is when it works.
- **Calling it a rider when it is a gate.** Ask of the alone rewrite: would I play this card as written? If not, the
  card is a gate, whatever its stats.
- **Giving a constructed card a Limited floor.** Cards built for sixty-card synergy decks (affinity, storm, dredge,
  tribal lords with eight copies of everything) look like nothing in an ordinary forty. Their constructed record is
  evidence of the *ceiling*: a card that four-of decks were built around has a met rewrite that reads like a mistake
  in the printing. Trust it.

## 8. Evidence beyond the text

- **Constructed decks.** If a card was a staple of a synergy deck and absent everywhere else, that is the two-score
  pattern in the wild: low floor, very high ceiling. If it was played everywhere, it is rate, and the two scores are
  close.
- **Limited win-rate data** (17Lands and its like), when the card has any: win rate when drawn is the best single
  number, but it measures the card in the decks that chose to play it. A build-around's number is its *supported*
  number, a late-pick filler's number flatters it (it sat in decks that were good for other reasons), and a card in a
  weak color looks worse than it is. Use splits by color pair when you can: a card ten points better in one pair than
  across the format is a gate or an engine, and that pair is its need.
- **Set reviews by strong players** give build-arounds two grades for exactly this reason (a grade as filler and a
  grade in the deck), often three points apart on a five-point scale. That spread is the size to expect.

## 9. The answer, and checks on a finished sheet

One line per card:

```
Card | alone met | need | n | alone: the card as an ordinary deck plays it | met: the card with its condition filled in | why
Curiosity | 2 5 | evasion | n=3 | alone: an Aura that draws when a ground creature gets through, which it does not | met: {U}, draw a card every turn on a flier | gate: one evasive creature turns it on
```

For a card that asks nothing of the deck, the two scores are equal and the two rewrites are left out.

Before handing a sheet in:

0. Every card with a gap has a support level (1, 3, 5 or 7, or three times its threshold), and it matches how the text uses what it asks for: a
   tutor is not a 5, and a "whenever you cast" card is not a 3.
1. Of the cards with a gap, about a third should have a gap of 3 or more. (On the cards the project's owner scored
   himself, 7 of 19 gapped cards do, and the average gap is 2.2; the pool before this method averaged 1.5, with one in
   eleven at 3 or more.) If nearly all your gaps are 1, you are compressing.
2. Every gap of 1 is a rider: you can name the complete card it is a bonus on.
3. Every alone score of 4 or more on a card with a gap passes "I would play this as written in a deck with nothing
   for it".
4. No supplier got a gap for being a supplier.
5. Near-identical cards are within a point of each other, on both numbers.

## Sources

The method is a synthesis; these are where its parts come from, and they are worth reading whole.

- Marshall Sutcliffe, "Quadrant Theory" (magic.wizards.com, 2014), after Brian Wong: the four board states.
- "A Three-Pronged Approach To Card Evaluations" (Star City Games): floor, ceiling and opportunity cost.
- Ryan Saxe, "Evaluating Build-Around Cards" (Star City Games): effort against payoff; the floor first.
- Richard Feldman, "Deep Analysis: Power Versus Synergy", and "Flow of Ideas: The Myth of Power" (Star City Games):
  power is always power in a context.
- Luis Scott-Vargas's Limited set reviews (ChannelFireball) and the pro ratings collected on AetherHub: the grading
  scale, and build-arounds given two grades, one as filler and one in their deck.
- Paulo Vitor Damo da Rosa on testing new cards (as reported by MTG Rocks): build the best deck for the card first,
  and do not stop at the best case.
- Sam Black, "Using 17Lands.com As A Resource To Improve At Limited" (Star City Games), and "17Lands: In Defense of
  the Data" (MTG Arena Zone): what the win-rate columns do and do not say.
- Frank Karsten's articles on the hypergeometric distribution (ChannelFireball): the arithmetic behind section 5.
- Cube design writing by Ryan Overturf (Star City Games) and Usman Jamil: support density, and floor against ceiling
  in environments with and without the support.
