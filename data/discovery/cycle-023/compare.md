# Tag discovery: cycle-023

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 0/2 needs matched exactly
- T2: 3/3 of his is-tags, 0/2 needs matched exactly
- T3: 3/3 of his is-tags, 0/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `fog` — 3 tagger(s), 3 card(s): Everybody Lives!; Mandate of Peace; Boros Fury-Shield
  - T1: stops a whole combat or a turn's worth of damage or life loss; sources: text "prevent all combat damage", "can't lose life this turn", "end the combat phase", "end the turn"; use: decks usually want at most one or two, and slow decks with a late wincon or planeswalkers want them more than attacking decks
  - T2: stops combat damage or ends combat for a turn, buying time without killing anything; sources: "prevent all combat damage", "end the combat phase", "can't lose life this turn"; use: slow decks and alternate win conditions want a few, aggressive decks want none
  - T3: blanks a whole attack, or most of its damage, for a turn; sources: text "prevent all combat damage", "end the combat phase", "creatures can't attack"; use: slow decks with inevitability want one or two, and aggressive decks want none
- `haste-granting` — 3 tagger(s), 3 card(s): Immersturm Battlefield; Malignus (needs); Ronin Cliffrider (needs)
  - T1: gives your other creatures haste; sources: text "creatures you control have haste", "gains haste", "have haste" on others; use: expensive attackers, tap-ability creatures and attack-trigger creatures get better with it, and a deck wants one or two
  - T2: gives your other creatures haste; sources: "have haste", "gains haste" on other creatures; use: creatures with tap abilities, attack triggers and large bodies are better with it, so has:creature+attack-trigger and tap-ability cards could want it
  - T3: gives your other creatures haste; sources: text "have haste" or "gains haste" applied to another creature; use: creatures with attack triggers or tap abilities, and expensive threats, want it
- `damage-doubler` — 3 tagger(s), 2 card(s): Obosh, the Preypiercer; Bitter Feud
  - T1: your sources deal double (or extra) damage; sources: text "deals double that damage" or "deals that much damage plus"; use: burn, pingers and evenly spread attackers need it or are needed by it, and a deck wants one or two as a finisher
  - T2: multiplies damage your sources deal; sources: text "deals double that damage", "deals twice that much"; use: it needs burn, pingers and hard hitters, and those cards get better next to it
  - T3: multiplies or adds to the damage your sources deal; sources: text "deals double that damage", "deals that much damage plus"; use: needs burn, repeated pings and big or double-striking creatures, and like with like
- `vigilance-granting` — 3 tagger(s), 1 card(s): Defender of the Queue
  - T1: gives your other creatures vigilance; sources: text "have vigilance" or "gains vigilance" on others; use: tap-ability creatures, crew and convoke cards are better with it
  - T2: gives your other creatures vigilance; sources: "have vigilance", "gains vigilance" on other creatures; use: creatures with tap abilities can attack and still tap, so it helps the tap-ability deck
  - T3: gives other creatures vigilance; sources: text "have vigilance" or "gains vigilance" applied to others; use: creatures with tap abilities and vigilance payoffs want it
- `symmetrical` — 3 tagger(s), 1 card(s): Fraying Omnipotence
  - T1: hits every player alike, so the work is in arranging to lose less; sources: text "each player loses", "each player sacrifices", "each player discards", "all creatures" on a sweeper; use: pair with tokens, death triggers, recursion and empty hands, and warn a deck full of its own good creatures
  - T2: an effect that hits both players equally and is good only when you break the tie; sources: "each player sacrifices", "each player discards", "each player loses", "all creatures"; use: it wants a deck that suffers less, such as few creatures, an empty hand, death triggers or graveyard cards
  - T3: hits both players equally, so the deck must be built to suffer less; sources: text "each player" with discard, sacrifice, lose or destroy; use: wants cards that profit from the loss, such as fodder, graveyard abilities and low hand sizes
- `dash` — 2 tagger(s), 5 card(s): Zurgo Bellstriker; Screamreach Brawler; Warbringer; Warbringer (needs); Mardu Scout
  - T2: a creature that can come down with haste and return to hand each turn; sources: keyword dash (also blitz-like "return to hand at end step"); use: like with like, and cost reducers and payoffs for enters triggers or creature spells each turn ask for it
  - T3: can be cast for a dash cost, or rewards doing so; sources: the dash keyword; use: like with like when a card discounts dash, and it recasts enters and attack payoffs each turn while dodging sorcery-speed removal
- `resilient` — 2 tagger(s), 3 card(s): Dapper Shieldmate; River Kelpie; Unworthy Dead
  - T1: a creature that keeps coming through removal and combat by its own text: regeneration, indestructible, returns itself; sources: text "regenerate this creature", "return this card from your graveyard to the battlefield"; use: Auras, Equipment and symmetrical sweepers want such a body
  - T2: a creature that survives removal or combat that should have killed it: shield counters, regeneration, persist, undying, returning itself; sources: "shield counter", "regenerate this", persist, undying; use: Auras, Equipment and counters want a body that sticks around, and self-damaging sweepers are better with it
- `pillowfort` — 2 tagger(s), 2 card(s): Genestealer Locus; Orzhov Advokist
  - T1: makes attacking you worse or impossible for the opponent without killing anything; sources: text "can't attack you", "whenever a creature attacks you", "unless its controller pays"; use: slow decks, planeswalkers and defender decks want a few, aggressive decks do not
  - T2: makes attacking you worse or impossible: attack taxes, can't-attack effects, attackers shrinking; sources: "attacks you", "can't attack you"; use: slow decks and planeswalker decks want a few, and planeswalkers could need it
- `opponent-dependent` — 2 tagger(s), 2 card(s): Unchained Berserker; Hidden Spider
  - T1: strong or weak according to what the opponent plays (color hosers, protection, "when an opponent casts"); sources: text "when an opponent casts a creature spell with", protection from a color, "destroy target <color>"; use: the engine should rate these low in general and never want several of them
  - T3: does nothing unless the opponent plays a certain kind of card; sources: text "when an opponent casts", color or type hosers, plus judgment; use: the engine should rate it lower for a main deck since no deck can support it
- `forced-block` — 2 tagger(s), 1 card(s): Shessra, Death's Whisper
  - T1: makes an opposing creature block or fight in combat; sources: text "blocks this turn if able", "must be blocked", "all creatures able to block"; use: deathtouch creatures and big creatures turn it into removal
  - T2: makes an opposing creature block or fight in combat; sources: "blocks this turn if able", "must be blocked", lure text; use: pairs with deathtouch and large attackers, which turn it into removal
- `coin-flip` — 2 tagger(s), 1 card(s): Breeches, the Blastmaker
  - T2: flips coins or rewards flipping them; sources: text "flip a coin"; use: like with like, since cards that fix or reward flips ask for it
  - T3: flips coins or rewards flipping them; sources: text "flip a coin", "win the flip"; use: like with like, as payoffs for won flips want many flippers
- `tap-ability-granting` — 2 tagger(s), 1 card(s): Sinstriker's Will
  - T2: gives a creature of yours a tap ability; sources: Auras, Equipment and anthems with "has "{T}:"; use: wants untappers and vigilance-granting, and suits a creature that was not attacking well
  - T3: gives a creature a {T} ability; sources: text "enchanted/equipped creature has" or "creatures you control have" followed by a quoted "{T}:" ability; use: wants untappers, vigilance and haste, and high power when the ability uses power
- `cant-block` — 1 tagger(s), 2 card(s): Fallen Askari; Zurgo Bellstriker
  - T2: a creature that cannot block or blocks badly; sources: "can't block"; use: fits only a deck that is attacking, so the engine can group aggressive cards and steer slow decks away
- `cost-reducer` — 1 tagger(s), 2 card(s): Warbringer; New Perspectives
  - T2: makes a class of your other cards or abilities cheaper; sources: "cost {N} less" on other cards; use: it needs that class in number, and it helps second-spell and storm-like decks
- `attack-deterrent` — 1 tagger(s), 2 card(s): Genestealer Locus; Orzhov Advokist
  - T3: makes attacking you worse or impossible without killing anything; sources: text "can't attack you", "creature attacks you, it gets -"; use: slow decks, planeswalkers and inevitability cards want one or two
- `graveyard-payoff` — 1 tagger(s), 1 card(s): River Kelpie
  - T1: rewards casting spells from or putting permanents onto the battlefield from a graveyard; sources: text "enters from a graveyard", "casts a spell from a graveyard", "leaves your graveyard"; use: flashback, escape, persist, unearth and reanimation cards should be offered with it
- `copies-creatures` — 1 tagger(s), 1 card(s): Faerie Artisans
  - T1: makes a copy of a creature or is one; sources: text "token that's a copy of", "enter as a copy of"; use: enters triggers and bombs are better with it, and legendary creatures are worse
- `dash-payoff` — 1 tagger(s), 1 card(s): Warbringer
  - T1: makes dash or self-returning attackers cheaper or better; sources: text "dash costs", "whenever a creature you control returns to its owner's hand"; use: cards with dash want each other in one fast deck
- `second-spell-payoff` — 1 tagger(s), 1 card(s): Breeches, the Blastmaker
  - T1: rewards casting your second spell each turn; sources: text "second spell each turn"; use: these cards want each other and the same cheap spells, so like goes with like
- `grants-tap-ability` — 1 tagger(s), 1 card(s): Sinstriker's Will
  - T1: gives another creature an ability that costs {T}; sources: text 'has "{T}:' or 'have "{T}:' on an Aura, Equipment or anthem; use: untap effects, vigilance and defenders with power want it, as they want tap-ability creatures
- `deathtouch-granting` — 1 tagger(s), 1 card(s): Ronin Cliffrider (needs)
  - T1: gives your creatures deathtouch; sources: text "gains deathtouch", "has deathtouch" on others; use: pingers, first strikers and tramplers become much stronger with it
- `slow-clock` — 1 tagger(s), 1 card(s): Festering Wound
  - T2: a noncreature permanent that keeps damaging the opponent turn after turn once it is down; sources: judgment, or noncreature permanents with "at the beginning of ... upkeep" plus damage or life loss; use: decks want a few as a way to win, and it wants the deck to stall (sweepers, fog, high-toughness)
- `odd-mana-value` — 1 tagger(s), 1 card(s): Obosh, the Preypiercer (needs)
  - T2: nonland cards with an odd mana value; sources: computed from mana value (1, 3, 5, 7); use: a need only, since has: has no way to ask for odd; cards that count odd or even costs ask for it
- `buyback` — 1 tagger(s), 1 card(s): Pulse of the Tangle
  - T2: a spell that can return to your hand and be cast again; sources: keyword buyback, "return this spell to its owner's hand"; use: spell payoffs want repeatable casts, and slow decks want one as a late-game engine
- `copy-creature` — 1 tagger(s), 1 card(s): Faerie Artisans
  - T2: makes or becomes a copy of a creature; sources: "copy of that creature", "copy of target creature", clone text; use: creatures with strong enters triggers want it when it copies yours, and it is a flexible threat when it copies theirs
- `inevitability` — 1 tagger(s), 1 card(s): Festering Wound (needs)
  - T3: wins or deals growing damage by itself if the game goes long; sources: judgment, helped by text that adds a counter every upkeep and scales with them; use: like with like, and pairs with stall and removal in slow decks
- `heroic-mass` — 1 tagger(s), 1 card(s): Everybody Lives!
  - T3: protects your whole team at once from destruction or targeting; sources: text "creatures (you control) gain indestructible/hexproof"; use: pairs with your own sweepers and wide boards, and decks want one or two
- `lose-proof` — 1 tagger(s), 1 card(s): Everybody Lives!
  - T3: for a time you can't lose life or can't lose the game; sources: text "can't lose the game", "can't lose life", "life total can't change"; use: pairs with cards that carry a large life cost or a lose-the-game drawback
- `shield-counters` — 1 tagger(s), 1 card(s): Dapper Shieldmate
  - T3: enters with or hands out shield counters; sources: text "shield counter"; use: proliferate supplies it, and cards that sweep or damage their own board like it
- `modal-creature` — 1 tagger(s), 1 card(s): Ainok Guide
  - T3: a creature whose enters ability offers a choice between modes; sources: text "enters, choose one"; use: blink and copy effects gain more from it, and it fills either of two roles in a deck
- `regeneration` — 1 tagger(s), 1 card(s): Unworthy Dead
  - T3: a creature that can regenerate, or gives it; sources: text "regenerate"; use: a lasting blocker or Equipment carrier that survives your own destroy and damage sweepers
- `rebuy-spell` — 1 tagger(s), 1 card(s): Pulse of the Tangle
  - T3: a spell that can return itself to hand and be cast again; sources: text "return [this] to its owner's hand", buyback, retrace; use: spell-cast payoffs want it, and slow decks can use it as a mana sink
- `copy` — 1 tagger(s), 1 card(s): Faerie Artisans
  - T3: makes a copy of a creature or other permanent; sources: text "copy of" a creature or permanent, clone wording; use: wants strong enters abilities, and like with like in legend and token decks
- `one-hit-kill` — 1 tagger(s), 1 card(s): Malignus
  - T3: a creature so large that connecting once or twice ends the game; sources: power 8 or more for its cost, or power scaling with life totals, plus judgment; use: wants trample, evasion, haste, fling effects and double strike

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `wincon` (7): Obosh, the Preypiercer; Kiora, the Rising Tide; Zhao Zilong, Tiger General; Sorin, Lord of Innistrad; Sun Titan; Malignus; Goblin Razerunners
- `drain` (5): Unleash Shell; Festering Wound; Fraying Omnipotence; Boros Fury-Shield; Goblin Razerunners
- `buff` (4): Immersturm Battlefield; Defender of the Queue; Sorin, Lord of Innistrad; Orzhov Advokist
- `haste` (4): Zurgo Bellstriker; Screamreach Brawler; Warbringer; Mardu Scout
- `kill` (3): Quag Feast; Fraying Omnipotence; Sinstriker's Will
- `targets-opponent` (2): Festering Wound; Shessra, Death's Whisper
- `card-advantage` (2): Plasmancer; Sun Titan
- `etb` (2): Ribskiff; Type-2 Phaser
- `sweeper` (2): Arrow Volley Trap; Fraying Omnipotence
- `attackers` (2): Unchained Berserker; Ainok Guide
- `discard` (2): Fraying Omnipotence; Free Borg Revolutionaries
- `auras` (1): Festering Wound
- `combat-trick` (1): Everybody Lives!
- `counters` (1): Ainok Guide
- `fixing` (1): Ainok Guide
- `top-manipulation` (1): Ainok Guide
- `blink` (1): Kaya, Ghost Assassin
- `mana-sink` (1): Immersturm Battlefield
- `repeatable-ability` (1): Immersturm Battlefield
- `valiant-abilities` (1): Immersturm Battlefield
- `targeted-ability` (1): Immersturm Battlefield
- `land-creatures` (1): Awakener Druid
- `death-payoff` (1): Shessra, Death's Whisper
- `opp-discard` (1): Fraying Omnipotence
- `pays-life` (1): Fraying Omnipotence
- `steal` (1): Sorin, Lord of Innistrad
- `artifact-tokens` (1): Faerie Artisans
- `discounted-highcost` (1): Augury Raven
- `reach` (1): Hidden Spider
- `reanimation` (1): Sun Titan
- `graveyard` (1): Free Borg Revolutionaries
- `big-creatures` (1): Malignus
- `freeze` (1): Type-2 Phaser
- `sac-outlet` (1): Souls of the Lost
- `card-draw` (1): New Perspectives
- `counter-giver` (1): Orzhov Advokist

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (8): Ribskiff; Luxknight Breacher; Immersturm Battlefield; Defender of the Queue; Future Flight; Free Borg Revolutionaries; Type-2 Phaser; Orzhov Advokist
- `proliferate` (4): Festering Wound; Cloudskate; Gitaxian Raptor; Goblin Razerunners
- `sac-outlet` (3): Abiding Grace; Shessra, Death's Whisper; Faerie Artisans
- `burn` (2): Obosh, the Preypiercer; Bitter Feud
- `equipment` (2): Unchained Berserker; Zhao Zilong, Tiger General
- `attackers` (2): Consul's Shieldguard; Bitter Feud
- `evasion` (2): Strategic Intervention; Type-2 Phaser
- `death-trigger` (2): Shessra, Death's Whisper; Fraying Omnipotence
- `sacrifice-fodder` (2): Fraying Omnipotence; Souls of the Lost
- `has:creature+mv=1|mv=3|mv=5` (1): Obosh, the Preypiercer
- `energy` (1): Consul's Shieldguard
- `has:land+forest` (1): Awakener Druid
- `has:creature+mv=1` (1): Abiding Grace
- `removal` (1): Shessra, Death's Whisper
- `blink` (1): Cloudskate
- `has:creature+dash` (1): Warbringer
- `graveyard` (1): Sun Titan
- `oil` (1): Gitaxian Raptor
- `tokens` (1): Free Borg Revolutionaries
- `evasion-granting` (1): Malignus
- `artifact-tokens` (1): Breeches, the Blastmaker
- `counter-giver` (1): Goblin Razerunners
- `ramp` (1): Goblin Razerunners
- `landfall` (1): Goblin Razerunners
- `has:creature+pow>=3` (1): Sinstriker's Will
- `tap-ability` (1): Sinstriker's Will

## Needs the pipeline has that no tagger gave (possibly wrong)

- `mill` (3): Kiora, the Rising Tide; Quag Feast; Sun Titan
- `creatures` (2): Arrow Volley Trap; Sorin, Lord of Innistrad
- `graveyard-ability` (2): Kiora, the Rising Tide; Souls of the Lost
- `big-creatures` (1): Wild Slash
- `has:creature+mv<=1` (1): Abiding Grace
- `has:card+kill|sac-outlet` (1): Shessra, Death's Whisper
- `discard` (1): Sun Titan
- `hand-size` (1): New Perspectives
- `has:card+treasure|food|clues` (1): Breeches, the Blastmaker
