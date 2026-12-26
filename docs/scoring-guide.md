# Scoring guide v1

How to give a card its two power scores for the bucket draft. Every annotator — a person or an agent scoring a 100-card batch — uses this guide, so that a 4 means the same thing in every batch and every era.

The reasoning method is `docs/card-evaluation.md` (the `mtg-card-evaluation` skill, when it is installed, is the same text): rate, the four board states, and for any card that asks something of the deck, the supported score found by writing the card out with its condition met. Read it before scoring. The `mtg-design-principles` skill still supplies the color pie and what is normal at each rarity (its sections 1 to 3). This guide adds what is specific to this format: two scores, one scale across all eras, and our anchor cards.

## 1. What a score means

Scores are 1–10 and describe how much the card improves a **40-card, two-color bucket-draft deck**, playing against other bucket-draft decks.

| Score | Meaning | In a deck |
| --- | --- | --- |
| 10 | Wins the game on its own if unanswered, and is hard to answer | Always played; the reason to be in its color |
| 9 | Bomb | Always played; worth splashing |
| 8 | Excellent: premium removal with upside, a big threat with value | Always played |
| 7 | Very good: efficient removal, strong two-for-ones | Always played |
| 6 | Good: solid removal or a creature that clearly beats the curve | Played in nearly every deck of its colors |
| 5 | Solid playable | Makes most decks of its colors |
| 4 | Fine filler | Makes the deck when it fills a need |
| 3 | Weak playable | 23rd card; played only when short |
| 2 | Bad | Played only in desperation |
| 1 | Unplayable in this format | Never (consider flagging `x`) |

Scores are not linear. The engine raises them to the power 1.5, so one 8 is worth much more than two 4s. Don't inflate scores to make a card "count".

## 2. The two scores

- **Unsupported (`pu`):** the card's value in a normal two-color deck that does **nothing special** for it. Assume a typical mix: about 15 creatures, 8 noncreature spells, 17 lands, no theme. A Goblin lord with no other Goblins, a prowess creature with the usual 6–8 spells, an artifact payoff with no artifacts.
- **Supported (`ps`):** the card's value in a deck that holds **enough of what it needs for the card to do its thing in most games**. How many is enough is the card's own **support level** (`docs/card-evaluation.md`, section 5; Alex, 16 Dec 2026: "it's important to more meticulously define what 'supported' means"): **1** when the card fetches what it needs (H.M.S. Bounty with one Whale: "because it's a tutor"), **3** when it needs one at a time (Kor Duelist with three Equipment: "you only need one Equipment at the same time as it"), **5** when it counts them (a lord, affinity), **7** when it needs a steady flow (a prowess creature with seven noncreature spells: "you might need to cast multiple noncreature spells in a game"). The level is written on the card (`supn`), read from the text by `prepareCards` when nobody has set it, and it is the number at which the engine counts the card as fully supported. Find the score by **writing the card out with its condition met and scoring that card by its rate** (same doc, section 4).

Rules:

1. `ps` is never below `pu`.
2. If `ps > pu`, the card must have at least one needs tag that says what the support is. A gap with no needs tag is an error.
3. Equal scores mean the card asks nothing of the deck. **A card that has needs has a gap** (Alex, 15 Dec 2026: "Too many cards have the same supported/unsupported score even when they have needs tags. In general if a card has needs it should not have the same two scores. The gap can be bigger or smaller depending on how much a card improves when it's supported"): +1 for a rider (a bonus on a card that already works), +2 or +3 for a scaler with a floor, +3 to +5 for a scaler without one, a gate or an engine, +4 to +6 for a piece that wins with its partner (`docs/card-evaluation.md`, section 6, with his own cards as fixed points: Curiosity 2 → 5, Gray Merchant of Asphodel 3 → 8, Reverent Hunter 2 → 6, Squeaking Pie Grubfellows 1 → 4, Emrakul, the World Anew 2 → 8). On his own cards the average gap is 2.2 and a third of the gaps are 3 or more; in the pool on 16 Dec 2026 the average was 1.5 and one gap in eleven was 3 or more. `fixing`, `ramp` and a passing mention of creatures do not open a gap by themselves.
4. Score `pu` honestly low for build-arounds. The engine will offer them with support; it doesn't need the score to be generous.
5. A gap of 1 is a light preference. A gap of 2 or more makes the card "needy": the engine will only offer it next to a supporting card or to a pool that already supports it.

### Rarity

Rarity is evidence, not a rule (Alex, 15 Dec 2026: "downshifting commons when appropriate and upshifting uncommons, rares, and mythics. Rarity shouldn't correspond directly to power of course but there's generally a correlation"; "the average unsupported score should probably be like 3 or 4"). A plain common is a 2 or a 3, and when torn between two numbers for one, take the lower. An uncommon usually does one more thing than the common version: score that thing, and when torn take the higher. A rare or mythic is printed to be a reason to play the deck: count the whole text box, and when torn take the higher. A rare that reads like a common still scores like one. After the second pool audit (cycle 017) the averages are in `docs/cycles/017.md`. Rarity in the card's own set is still no measure of the card here (Alex, 25 Dec 2026, on Travel Preparations at 8: "that might be because it was a strong common in its limited set. The engine needs to evaluate cards in the context of this format, not in its limited"; he put it at 5/6). The pool is every set at once, so the rule above settles a card you are torn on and never lifts one because it stood out among its own set's commons or uncommons.

## 3. Method for each card

Work through these quickly, then place the card against the anchors in section 6.

1. **Body (creatures):** vanilla test. A playable vanilla creature has power + toughness ≈ 2 × mana value: 2-mana 2/2, 3-mana 3/3, 4-mana 4/4 or 3/3 flier, 5-mana 5/5. A good evergreen keyword is worth about a mana.
2. **Effect:** what does it do beyond the body? Removal, card advantage, evasion, tempo.
3. **Removal:** good removal costs 3 or less. Unconditional beats conditional. Bite beats fight. Exile and "can't attack or block" answer bombs; damage may not.
   **Cost decides the score as much as the effect does** (Alex, 11 Dec 2026: "in the 7s we have cards like Feed the Serpent, Extended Absence. This is too high- a 7 for 'efficient removal' is cards like Doom Blade, Heartless Act, etc. Doom Blade and Feed the Serpent should not be judged the same just because they both can destroy creatures, the relative cost matters a lot"). Two mana or less, instant, kills nearly anything: 7. Three mana for the same clean effect: 6, or 7 as an instant with nothing holding it back. Four mana: 5 to 6. Five: 4 to 5. Six or more: 3 to 4. A point up for what the card does beyond killing one creature, a point or more down for sorcery speed, a narrow condition, damage that misses big creatures, needing a creature of your own, or an Aura. At four mana and up, 7 is for cards that do much more than remove one creature.
4. **Card advantage:** two-for-ones and ETB value are the backbone of strong commons.
5. **Cost and timing:** instant speed, flash, cycling and modal choices add flexibility. Sorcery speed, symmetric drawbacks and conditions subtract.
6. **Weak patterns:** walls and purely defensive creatures, 1-mana 1/1s, counterspells, Auras that only help on your turn, 3-mana mana rocks with no upside, narrow sideboard cards.
7. **Compare:** pick the closest anchors and place the card above, at, or below them.

## 4. Format adjustments

These are the ways this format differs from a normal Limited set.

1. **One scale for all eras.** Score what the card does against today's bucket-draft decks, not how it played in its original set. Older creatures are often smaller for their cost, and older removal often costs more; those cards score lower. A strong card from any era is still strong.
2. **No set support.** In retail Limited, a synergy card is good partly because its set is full of support. Here, nothing is guaranteed: `pu` assumes zero help, and the engine supplies support through bundles and the player's pool.
3. **More bombs.** Decks average about four rares. Cheap, flexible removal and answers to big threats (exile, "can't attack or block", bounce of any permanent) are worth a little more than usual. Durdly cards that lose to a bomb are worth a little less.
4. **Splashing is real.** Don't lower a strong single-pip card for being hard to cast; the engine handles color. Do lower cards with heavy color requirements (WW in a 2-drop) by at most 1.
5. **Gold cards.** Score as if the deck is in those colors. Color restriction is the engine's job.
6. **Set-specific mechanics that need other cards** (speed, Shrines, party, Sliver-style lords): `pu` is what the card does with none of them. Give the need a tag.

## 5. Special cases

- **Dual lands:** tapped dual 3, untapped or near-untapped dual 4, a dual with real upside (cycling, a utility ability) 4–5. Utility lands that don't fix: score the ability.
- **Modal double-faced cards, adventures, split cards:** score the stronger mode, plus 1 if both halves are useful.
- **Equipment and Vehicles:** score in a normal deck with ~15 creatures. Crew 1–2 Vehicles are usually fine; crew 3+ is a real cost.
- **X spells and mana sinks:** score at a realistic 5–6 mana.
- **Sagas and planeswalkers:** count the value of each chapter or activation the card is likely to deliver before being answered.
- **Unplayable (`x`):** multiplayer-only effects, ante, Conspiracy draft-matters cards, sideboard-only hosers with no main-deck use, cards that need an outside-the-game sideboard. Flag them; the merge drops them from the pool.

## 6. Anchor cards

All anchors are from the 498-card test pool. Where an anchor disagrees with your instinct, trust the anchor and note it.

| Score | Anchors |
| --- | --- |
| 10 | None in the test pool. Historical examples: Pack Rat, Elspeth, Sun's Champion, Grave Titan. |
| 9 | The Coming of Galactus |
| 8 | Debris Beetle; Smaug, Wicked Worm; Beorn the Fierce; Red Hulk |
| 7 | Heartless Act and Doom Blade (Alex's fixed points for removal); Stormplain Detainment; Gurmag Rakshasa; Warden of the Grove |
| 6 | Feed the Serpent; Extended Absence; Salt Road Skirmish (7 until the removal panel of 11 Dec 2026); Crash and Burn; Ride's End; Fuel the Flames; Riling Dawnbreaker |
| 5 | Streaking Oilgorger; Trip Up; Sagu Pummeler; Adorned Crocodile |
| 4 | Engine Rat; Risky Shortcut; Grim Javelineer; Clamorous Ironclad; Maximum Overdrive |
| 3 | Pothole Mole; Mardu Devotee; Heritage Reclamation; Wingspan Stride |
| 2 | Gogo, Master of Mimicry; Slick Imitator; Fungal Colossus |
| 1 | Dracogenesis; Stolen Uniform |

**Raw power (Alex, 10 Dec 2026).** The Power Nine are fixed points at the top: Ancestral Recall 10; Black Lotus, the five Moxen and Time Walk 9; Timetwister 8 (`data/overrides/alex-power-nine-2026-12-10.txt`; the first pass had them at 2 to 4, which he called way too low). A card whose whole text is free mana, cheap cards or a cheap extra turn is scored for what that does to a game, not marked down because it is not a creature or a removal spell. Place other fast mana, tutors and cheap card advantage against these, a step or more below as the card gets slower, narrower or costs a card.

**Synergy gaps** (`pu` → `ps`, need):

| Card | Scores | Need | Why |
| --- | --- | --- | --- |
| Interface Ace | 2 → 5 | vehicles | A 0/4 wall alone; a strong crew engine with Vehicles |
| Voyage Home | 3 → 6 | artifacts | Overcosted draw-three alone; cheap with affinity |
| Devoted Duelist | 3 → 5 | spells | A 2/1 haste alone; flurry pings add up with cheap spells |
| Ketramose, the New Dawn | 4 → 7 | graveyard | Can't attack or block without seven exiled cards |
| Champion of the Weird | 2 → 6 | tribe-goblin | Can't be cast without a Goblin to behold |
| Gurmag Rakshasa | 7 → 7 | — | Works in any deck: equal scores |

## 7. Output format (annotation files)

One line per card, keyed by its index in the batch file:

```
<index> <pu> <ps> [ops...]
```

| Op | Meaning |
| --- | --- |
| `+role` / `-role` | add or remove a role (removal, fixing, card-advantage…) |
| `e:tag` / `-e:tag` | add or remove an "is" tag |
| `r:tag` | add a needs tag (`r:spells`, `r:tribe-elf|goblin`) |
| `?:tag` | propose a tag that isn't in the tag list yet; describe it in a `#` comment |
| `!low` | low confidence in the score; a person should look |
| `x` | unplayable in this format |

Example: `57 5 6 r:spells ?:second-spell # flurry: cares about casting two spells in one turn`

Only use tags from the current tag list (`data/tags-v1.json`); anything else goes in `?:`. Computed facts (mana value, card types, creature types, keywords, mana produced) are never tagged by hand.

## 8. Checks after each batch

Run automatically by the merge step; failures go back to the annotator.

- Every card has two scores, and `ps ≥ pu`.
- Every card with `ps > pu` has a needs tag, and every needs tag has at least one source.
- Every tag is in the tag list (proposals excluded).
- **Similar cards, similar scores:** cards with the same mana value, card type and power/toughness and little text should be within 1 of each other.
- **Distribution:** per rarity, the average and spread of `pu` should look like the test pool's (commons 4.1, uncommons 4.3, rares 4.6, mythics 5.2). Older sets will run lower; a modern-era batch far off gets a second look. A batch far off gets a second look.
- **17lands check (when data is available):** compare scores to win rates for sets 17lands covers, and flag cards that disagree strongly for a person to decide. 17lands is a check, not the answer: its win rates come from normal retail drafts, not from this format.

## 9. Clarifications from the 3,000-card pass (v1.1)

Eight annotators hit the same judgment calls repeatedly; these are now the rule.

- **Seeded tags that the engine computes** (instant/sorcery, artifact, enchantment, Equipment, Vehicle "is" tags; keyword evasion such as flying; `cheap-creature`) need no op. The merge and the engine handle them.
- **Remove seeded needs on self-sufficient cards.** Flashback, unearth, escape, disturb, self-recursion and self-mill don't need a graveyard deck; cards that sacrifice only themselves or their own tokens don't need sacrifice fodder; cards that care about the opponent's artifacts or enchantments don't need yours; charge, -1/-1 and other counters are not `counters` (+1/+1).
- **Land search is `fixing`, not `tutor`.** `tutor` is for nonland cards.
- **One-color hosers are `x`** (Scarabs, Circles of Protection, "whenever an opponent casts a red spell"). Lands that are strictly worse than a basic land score 1, not `x`. Narrow but main-deckable cards score 1–3, not `x`.
- **Creature-type needs:** `r:tribe-<type>` works for any subtype on the type line, including Shrine and Gate. "Choose a creature type" payoffs use `r:tribe-any`.
- **A card is scored in a deck of its own colors** (Alex, 3 Dec 2026). A three-color card, a gold card, or a mono-color card whose abilities need another color gets one flat score for a deck that can pay for all of it; its colors are not a need. `multicolor` is only for cards whose text asks for many colors (domain, converge, "multicolored") and for cards that fix a whole mana base (Chromatic Lantern).
- **A needs tag with equal scores is fine.** It marks a light preference and helps the engine bridge themes.
- **Needs with no tag yet** (party, venture, heroic, madness/discard, devotion, poison, legendary): propose with `?:`, keep `ps = pu`, and say in the comment what `ps` would be. These will be scored when the tag is added.

## 10. Lessons from Alex's spot-check (v1.2)

Alex re-scored 27 cards. Annotators matched him within 1 point on about half, but the big gap was in **supported scores**: Alex gave a synergy gap on 18 of 27 cards (average +1.4), annotators on 5. Score with these in mind:

- **Gaps are common.** Expensive cards are better with ramp; cost-cheating and madness cards with discard outlets; devotion cards with permanents of their color; legend payoffs with legends; tribal cards with their tribe; steal effects with sacrifice outlets. If a deck can be built to make the card better, give it a gap and a needs tag.
- **Use the full range for build-arounds.** A card that is weak alone but excellent with support can go from 1–3 to 7–8 (Gray Merchant 3 → 8, Emrakul, the World Anew 2 → 8, Reverent Hunter 2 → 6).
- **Mana creatures and premium cantrips are strong.** One-mana mana creatures (Elvish Mystic, Fyndhorn Elves) are 6. The best cheap card-selection spells (Ponder, Serum Visions) are 6.
- **Vanilla bodies are worth less than they look.** An on-curve vanilla creature (Centaur Courser, a 3-mana 3/3) is 3. Old bodies with a weak ability (Ancient Hydra) are 3.
- **Useless cards are 1.** Orcish Farmer-level cards are 1/1 and are candidates for removal from the pool.

New needs tags for these: `devotion-W/U/B/R/G`, `legendary`, `discard`, `ramp`. New anchors:

| Card | Scores | Need |
| --- | --- | --- |
| Elvish Mystic, Fyndhorn Elves | 6 / 6 | — |
| Ponder, Serum Visions | 6 / 6 | — |
| Centaur Courser | 3 / 3 | — |
| Gray Merchant of Asphodel | 3 → 8 | devotion-B |
| Emrakul, the World Anew | 2 → 8 | discard |
| Karn's Temporal Sundering | 1 → 5 | legendary |
| Orcish Farmer | 1 / 1 | — (cull candidate) |
