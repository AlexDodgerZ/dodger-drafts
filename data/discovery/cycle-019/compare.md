# Tag discovery: cycle-019

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `pacifism` — 2 tagger(s), 6 card(s): Unable to Scream; Bound in Gold; Intercessor's Arrest; Candletrap; Arachnus Web; Realmbreaker's Grasp
  - T1: removal that neutralizes a creature without making it leave (Aura or effect: can't attack or block, loses abilities); sources: Auras saying "can't attack or block" or "loses all abilities"; use: a child of removal (removal -> interaction) that the engine should weigh below kill/exile because enchantment removal and bounce undo it, and it does not feed death-payoff or "opponent's creature dies" needs
  - T2: removal that neutralizes a permanent but leaves it on the battlefield (Pacifism-style Auras, Arrest, lose-all-abilities); sources: Auras with "can't attack or block" / "loses all abilities" / "activated abilities can't be activated"; use: these do not trigger "whenever a creature an opponent controls dies" payoffs (Slaughter Specialist), are undone by bounce/flicker, and some decks want a mix, so the engine should not count them as kill removal
- `upkeep-cost` — 2 tagger(s), 3 card(s): Herald of Serra; Phobian Phantasm; Drifter il-Dal
  - T1: a permanent you must keep paying for or sacrifice (echo, cumulative upkeep, "sacrifice unless you pay"); sources: echo/cumulative upkeep keywords and "sacrifice ... unless you pay" text; use: skipping the payment is a free sacrifice, so it pairs with death-payoff and death-trigger decks; the engine should also read it as tempo cost on top of mana value
  - T2: a permanent you must keep paying for or sacrifice (echo, cumulative upkeep, "sacrifice unless you pay"); sources: text pattern for echo, cumulative upkeep, "sacrifice ... unless you pay"; use: these become free value with sac-outlets and death-payoffs (sacrifice it instead of paying), and flicker/bounce resets echo, so the engine can pair them with sac-outlet and flicker cards
- `threshold` — 1 tagger(s), 3 card(s): Galvanic Blast; Candletrap; Shao Jun
  - T3: the card's best mode turns on only when a count is reached (metalcraft, coven, threshold, delirium, ferocious, "two or more cards this turn", "tap two artifacts"); sources: ability words plus "N or more" conditions; use: the engine should judge how well-supplied a need is by how many sources are needed at once, not one-at-a-time (Alex, 17 Dec 2026, Galvanic Blast)
- `cost-reduction` — 1 tagger(s), 1 card(s): Cloud Key
  - T1: makes your other spells cost less (Cloud Key, Goblin Electromancer, medallions); sources: "spells you cast ... cost {N} less"; use: pairs with storm/spells and prowess decks that cast many spells; like with like is weak, decks want one or two
- `cast-trigger` — 1 tagger(s), 1 card(s): Oblivion Sower
  - T1: an effect that triggers when the card is cast, not when it enters (Eldrazi "when you cast this spell", cascade); sources: "When you cast this spell"; use: does not pair with flicker or blink (unlike etb), but does pair with copy-spell and cost-cheating effects, and survives counterspells
  - T3: has a "when you cast this spell" trigger that works even if the spell is countered; sources: text; use: pairs with copy/cascade and cost-cheating effects that cast
- `forced-attack` — 1 tagger(s), 1 card(s): Fumiko the Lowblood
  - T1: makes opposing creatures attack (goad, "attack each combat if able"); sources: goad keyword and "attack(s) each combat if able" aimed at opponents; use: pairs with high-toughness, first-strike and deathtouch blockers and block-trigger cards, like with like in a defensive deck
  - T3: makes opposing creatures attack (goad, "attack each combat if able"); sources: text; use: like with like, and such cards want good blockers (high-toughness, first-strike, deathtouch)
- `chosen-type` — 1 tagger(s), 1 card(s): Three Tree City (needs)
  - T1: a card that names one creature type and rewards having many of it (Three Tree City, Cavern of Souls, Kindred Discovery); sources: "choose a creature type"; use: needs the deck's largest tribe to be big, so the engine should count the most common creature type, not a fixed tribe
- `cost-reducer` — 1 tagger(s), 1 card(s): Cloud Key
  - T2: a permanent that makes a whole class of your spells cheaper (Cloud Key, Goblin Electromancer, Etherium Sculptor, medallions); sources: text pattern "spells you cast ... cost {N} less"; use: like with like for spell-heavy and artifact decks, and the reducer names the type it wants, which a has: need can carry
  - T3: makes your spells (of a type) cost less; sources: text "spells you cast ... cost {N} less"; use: pairs with decks of many cheap spells of that type (spells, artifacts, creatures) and with storm-ish payoffs; like with like
- `five-color-cost` — 0 tagger(s), 0 card(s): 
  - T1: a card whose text asks you to pay or have all five colors ({W}{U}{B}{R}{G} costs, domain 5); sources: text containing {W}{U}{B}{R}{G} in an alternate or activation cost; use: asks for `five-color` and `multicolor` sources, pairs with Chromatic Lantern-type fixing, like with like in a five-color deck
- `tribal` — 0 tagger(s), 0 card(s): 
  - T2: a card that rewards many creatures of one chosen or shared creature type (Three Tree City, Cavern of Souls, "choose a creature type" lords); sources: text "choose a creature type" / "creatures of the chosen type"; use: such cards need a deck that is heavy in one creature type, whichever it is, which tribe-<type> cannot say since the type is chosen
- `keyword-counters` — 0 tagger(s), 0 card(s): 
  - T3: puts keyword counters (flying, trample, vigilance, reach, deathtouch, lifelink...) on creatures; sources: text "a <keyword> counter"; use: like with like, and a need for proliferate and counter-moving cards that otherwise only see +1/+1 counters
- `chosen-type-payoff` — 0 tagger(s), 0 card(s): 
  - T3: rewards a creature type chosen as it enters ("choose a creature type"); sources: text; use: needs a deck heavy in one creature type, whichever type that is, so the engine should look for the deck's most common type rather than a fixed tribe-<type>
- `permanent-density` — 0 tagger(s), 0 card(s): 
  - T3: the deck is made almost entirely of permanents (creatures, artifacts, lands, enchantments); sources: judgment on decks; use: Warp World, cascade/reveal-and-put effects want it; the engine can count nonpermanent cards

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `targets-opponent` (7): Kitnap; Unable to Scream; Bound in Gold; Intercessor's Arrest; Candletrap; Arachnus Web; Realmbreaker's Grasp
- `auras` (7): Kitnap; Unable to Scream; Bound in Gold; Intercessor's Arrest; Candletrap; Arachnus Web; Realmbreaker's Grasp
- `buff` (3): Trusted Forcemage; Angelic Exaltation; The Squadron Sinister
- `ramp` (3): Cloud Key; Jeong Jeong, the Deserter; Iridescent Tiger
- `wincon` (2): Invoke the Ancients; Biogenic Ooze
- `interaction` (2): Kitnap; Spara's Adjudicators
- `cast-from-exile` (2): Spara's Adjudicators; Nahiri's Warcrafting
- `opp-exile` (2): Candletrap; Scalpelexis
- `big-creatures` (1): Invoke the Ancients
- `steal` (1): Kitnap
- `tapper` (1): Kitnap
- `freeze` (1): Kitnap
- `counter-giver` (1): Biogenic Ooze
- `protection` (1): Seht's Tiger
- `card-advantage` (1): Jace, Architect of Thought
- `flash` (1): Harbinger of the Tides
- `mill` (1): Morcant's Eyes
- `etb` (1): Iridescent Tiger
- `saboteur` (1): The Destined Thief
- `first-strike` (1): Shao Jun
- `tap-ability` (1): Cerulean Wisps
- `heroic` (1): Cerulean Wisps
- `drain` (1): Invader Parasite
- `opp-mill` (1): Scalpelexis

## Needs two or more taggers gave that the pipeline lacks

- `graveyard` (1): Worldheart Phoenix
- `has:creature+mv=1` (1): Abiding Grace
- `tribe-elf` (1): Morcant's Eyes
- `has:creature+first_strike` (1): Kwende, Pride of Femeref
- `creatures` (1): Candletrap
- `has:creature|artifact` (1): Luxknight Breacher
- `removal` (1): Slaughter Specialist
- `devotion-b` (1): Disciple of Phenax

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (4): Worldheart Phoenix; Sylvan Might; Morcant's Eyes; Teval's Judgment
- `tokens` (3): June, Bounty Hunter; Angelic Exaltation; Luxknight Breacher
- `fixing` (3): Syr Gwyn, Hero of Ashvale; Spara's Adjudicators; Cloud, Ex-SOLDIER
- `discard` (2): Sylvan Might; Morcant's Eyes
- `graveyard` (2): Teval's Judgment; The Squadron Sinister
- `graveyard-ability` (2): The Destined Thief; Whiskerquill Scribe
- `death-trigger` (1): June, Bounty Hunter
- `death-payoff` (1): June, Bounty Hunter
- `five-color` (1): Worldheart Phoenix
- `tribe-ooze` (1): Biogenic Ooze
- `has:instant|flash|repeatable-ability` (1): Jeong Jeong, the Deserter
- `has:card+tapper|freeze` (1): Harbinger of the Tides
- `has:creature+mv<=1` (1): Abiding Grace
- `attacks-alone` (1): Angelic Exaltation
- `reanimation` (1): Teval's Judgment
- `multicolor` (1): Iridescent Tiger
- `saboteur` (1): The Destined Thief
- `has:creature+first-strike` (1): Kwende, Pride of Femeref
- `artifacts` (1): Luxknight Breacher
- `mana-sink` (1): Zhur-Taa Ancient
- `devotion-B` (1): Disciple of Phenax
