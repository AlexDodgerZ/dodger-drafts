# Tag discovery: trial-001

30 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- none on this sheet (Alex has no `split: test` examples yet), so tagger quality is unmeasured this run

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `untap` — 3 tagger(s), 2 card(s): Tadeas, Juniper Ascendant; Quest for Renewal
  - T1: untaps your creatures or permanents (repeatably or en masse); sources: text "untap target creature" / "untap all creatures you control" / "untap it"; use: the is-side that tap-ability needs (and attackers that want vigilance-like effects); currently the need has no name on the is-side
  - T2: untaps your creatures or permanents; sources: text "untap target/all creatures you control"; use: tap-ability cards need it (as the existing tag description says), and it gives attackers pseudo-vigilance
  - T3: untaps your own creatures or permanents (beyond its own vigilance-like text); sources: text "untap target creature" / "untap all creatures you control" / "untap it"; use: the is-side of the tap-ability need, which currently has no tag to match
- `death-trigger` — 3 tagger(s), 1 card(s): Hunting Moa
  - T1: does something when it dies; sources: text "when this creature dies" / "enters or dies"; use: the is-side for the sacrifice need (sac outlets want fodder that pays you), and like with like in aristocrats decks
  - T2: permanent with a "when this dies" trigger; sources: text "when this creature dies" / "enters or dies"; use: sacrifice-need cards look for these as ideal fodder, the same way etb is looked for by flicker
  - T3: gives value when it dies (dies triggers, "enters or dies"); sources: text "when this creature dies" / "enters or dies"; use: is-side of the sacrifice need, so aristocrats/sacrifice decks get offered good fodder; decks want several
- `cost-reduction` — 3 tagger(s), 1 card(s): Ironheart, Clever Champion
  - T1: makes your other spells cheaper (cost reducers, granting improvise/convoke/affinity/delve); sources: text "cost {N} less" or "spells you cast have improvise/convoke"; use: decks want one or two; pairs with spells and x-spells; also the engine can read it as soft ramp
  - T2: makes your other spells cheaper or castable with alternate resources (improvise, convoke, affinity granted, "costs {1} less"); sources: text "cost {N} less", "have improvise/convoke"; use: like with like for spell-dense decks, and pairs with the resource it uses (artifacts for improvise, creatures for convoke)
  - T3: makes your other spells cheaper (cost reducers, granting improvise/convoke/affinity); sources: text "cost {N} less", "have improvise", "have convoke"; use: x-spells and spell-heavy decks want it; like with like in moderation
- `empower` — 2 tagger(s), 3 card(s): Jace, Reality Sculptor; Jace, Reality Sculptor (needs); Overwrite the Multiverse
  - T1: puts loyalty counters on your Jace (Empower Jace X) or otherwise grows a shared Jace; sources: text "Empower Jace"; use: like with like (several empower cards stack onto one Jace, and the 0 ability wants 25+ loyalty among Jaces)
  - T3: puts loyalty counters on a Jace (or makes a Jace token) via "Empower Jace"; sources: text "Empower Jace"; use: like with like, since every empower card feeds the same Jace and Jace's alternate win needs 25 loyalty across Jaces
- `steal` — 2 tagger(s), 1 card(s): Kitnap
  - T1: takes control of an opponent's permanent (temporarily or permanently); sources: text "gain control of" / "You control enchanted"; use: child of removal/interaction, and the is-side for sacrifice outlets (a deck with sacrifice fodder needs wants steal effects; threaten-style ones especially)
  - T2: takes control of an opponent's permanent (temporarily or permanently); sources: text "gain control of" / "you control enchanted"; use: child of removal/interaction, and pairs with sacrifice outlets (sac what you stole) and with threaten-style decks wanting several
- `graveyard-cast` — 2 tagger(s), 1 card(s): Voracious Typhon
  - T2: can be cast or put onto the battlefield from your graveyard by its own ability (escape, flashback, unearth, disturb, embalm); sources: keyword list/reminder text "from your graveyard"; use: needs graveyard fillers, like with like, and discard outlets turn these into card advantage
  - T3: can be cast or returned from your own graveyard by its own keyword (escape, flashback, unearth, disturb, embalm, retrace...); sources: those keywords; use: needs graveyard fillers, and competes with other graveyard eaters (escape exiles fuel), so the engine should notice a deck stacking several exile-cost escape cards
- `ring` — 2 tagger(s), 1 card(s): Gandalf, Friend of the Shire (needs)
  - T2: the Ring tempts you; sources: text "the Ring tempts you"; use: like with like, and ring payoffs (like this one) need it
  - T3: the Ring tempts you; sources: text "the Ring tempts you"; use: like with like, since every tempt source powers up the Ring-bearer and Gandalf's draw
- `mana-sink` — 1 tagger(s), 4 card(s): Steeple Creeper; The Eleventh Doctor; Kashi-Tribe Reaver; Battlefly Swarm
  - T1: permanent with a repeatable activated ability (no {T}) that uses spare mana; sources: activated abilities with a mana cost and no {T} on permanents (pump, gain flying, regenerate, unblockable); use: pairs with ramp (the ramp need mentions mana sinks), decks want one or two, an engine noticing a ramp-heavy deck can offer them
- `jace-empower` — 1 tagger(s), 3 card(s): Jace, Reality Sculptor; Jace, Reality Sculptor (needs); Overwrite the Multiverse
  - T2: adds loyalty to a Jace (Empower Jace); sources: text "Empower Jace"; use: like with like, Jace payoffs need it, and its 25-loyalty ultimate needs several
- `basic-type-matters` — 1 tagger(s), 2 card(s): Jace, Reality Sculptor (needs); Endless Horizons (needs)
  - T2: scales with the number of lands of one basic type (Islands you control, Plains cards); sources: text "Islands you control", "Plains" etc.; use: steer the deck toward heavy one-color mana and away from splashes/nonbasic fixing
- `self-recursion` — 1 tagger(s), 1 card(s): Voracious Typhon
  - T1: the card can come back from your graveyard by its own text (escape, flashback, unearth, embalm, disturb, "return this card from your graveyard"); sources: those keywords plus text pattern "this card from your graveyard"; use: like with like, and an is-to-needs match with self-mill/discard (graveyard) cards that make the second life cheaper or sooner
- `ring-tempts` — 1 tagger(s), 1 card(s): Gandalf, Friend of the Shire (needs)
  - T1: cards that make the Ring tempt you; sources: text "the Ring tempts you"; use: payoffs like this need them, and decks want several (like with like)
- `gift` — 1 tagger(s), 1 card(s): Kitnap
  - T2: has the gift mechanic (promise an opponent a gift for a bigger effect); sources: text "Gift a"; use: like with like, and gift payoffs ("if the gift was promised") need it
- `alt-win` — 1 tagger(s), 1 card(s): Jace, Reality Sculptor
  - T2: a card that can win through a route other than damage (library exile/mill-out, poison not counted, "you win the game"); sources: judgment plus text "win the game" / "exile all but"; use: counts as wincon for "does this deck have a way to win", but wants a defensive shell rather than creatures
- `flash-enabler` — 1 tagger(s), 1 card(s): Gandalf, Friend of the Shire
  - T2: lets you cast spells that normally aren't instant-speed at instant speed; sources: text "as though they had flash"; use: draws toward sorceries and creatures, and toward draw-go/control decks
- `empty-library` — 1 tagger(s), 1 card(s): Living Conundrum
  - T2: benefits from or survives your own library being empty; sources: text "no cards in your library"; use: needs heavy self-mill, like with like (Laboratory Maniac style)
- `free-cast` — 1 tagger(s), 1 card(s): The Eleventh Doctor
  - T2: casts cards without paying their mana cost (cascade, suspend, discover, "without paying its mana cost"); sources: those keywords and text; use: like with like, pairs well with expensive cards (the engine can read mana value)
- `theft` — 1 tagger(s), 1 card(s): Kitnap
  - T3: takes control of an opponent's permanent (permanent or temporary); sources: text "gain control of" / "you control enchanted creature"; use: like with like is weak, but it is the is-side of sacrifice outlets (steal then sac) and a deck with several thefts wants a sac outlet; child of removal/interaction
- `library-empty` — 1 tagger(s), 1 card(s): Living Conundrum (needs)
  - T3: wants your own library empty (Laboratory Maniac style); sources: text "no cards in your library"; use: needs very heavy self-mill; the engine should usually not build around it in limited
- `cheat` — 1 tagger(s), 1 card(s): The Eleventh Doctor
  - T3: casts or puts cards into play without paying their mana cost (suspend granting, cascade-like, "without paying its mana cost"); sources: that text, suspend-granting text; use: the deck's expensive cards get better, so the engine favors high mana-value spells alongside it
- `leave-battlefield` — 1 tagger(s), 1 card(s): Rat King, Verminister (needs)
  - T3: wants your own permanents to leave play each turn (Disappear and similar); sources: Disappear keyword, text "left the battlefield under your control"; use: satisfied by sacrifice outlets, flicker, bouncing your own permanents and cracking Food/Treasure/Clue tokens, so the engine should pair it with those, not only with sacrifice

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `removal` (2): Kitnap; Flamespeaker's Will
- `interaction` (2): Kitnap; Flamespeaker's Will
- `wincon` (2): Jace, Reality Sculptor; Chromanticore
- `counters` (1): Voracious Typhon
- `tutor` (1): Runed Crown
- `heroic` (1): Chromanticore
- `card-advantage` (1): Endless Horizons
- `transform` (1): Goldbug, Humanity's Ally // Goldbug, Scrappy Scout

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (3): Shambleshark; Splinterfright; Quest for Renewal
- `graveyard` (1): Voracious Typhon
- `burn` (1): Toralf, God of Fury // Toralf's Hammer
- `legendary` (1): Toralf, God of Fury // Toralf's Hammer
- `has:creature+reach` (1): Tadeas, Juniper Ascendant
- `multicolor` (1): Chromanticore
- `has:sorcery` (1): Gandalf, Friend of the Shire
- `mill` (1): Living Conundrum
- `evasion` (1): Flamespeaker's Will
- `tribe-cleric|rogue|warrior|wizard` (1): Kabira Outrider
- `has:creature+red` (1): Mudbrawler Cohort
- `tribe-rat` (1): Rat King, Verminister
- `second-spell` (1): Goldbug, Humanity's Ally // Goldbug, Scrappy Scout

## Needs the pipeline has that no tagger gave (possibly wrong)

- none
