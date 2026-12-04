# Tag discovery: cycle-002

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- none on this sheet (Alex has no `split: test` examples yet), so tagger quality is unmeasured this run

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `opp-exile` — 3 tagger(s), 3 card(s): Assert Authority; Venom, Deadly Devourer; Ulamog's Nullifier (needs)
  - T1: puts opponents' cards into exile (exile removal, graveyard hate, ingest); sources: text "exile" on opposing targets, "Ingest"; use: Eldrazi processors and other exile-matters cards need it
  - T2: puts opponents' cards into exile (exiling removal, exiling counters, graveyard exile, ingest); sources: text "exile" aimed at an opponent's card or graveyard; use: processors and other cards that use cards their opponents own in exile need it
  - T3: puts opponents' cards into exile (exile removal, graveyard hate, ingest); sources: text "exile target ... an opponent controls", "exile ... from a graveyard", "Ingest"; use: needed by processors that use opponents' exiled cards (Ulamog's Nullifier)
- `exert` — 3 tagger(s), 2 card(s): Vizier of the True; Vizier of the True (needs)
  - T1: creatures with exert or that reward exerting; sources: text "exert"; use: like with like; exert payoffs need it
  - T2: exerts creatures or rewards exerting; sources: text "exert"; use: like with like, since exert payoffs need other exert creatures
  - T3: exerts creatures or rewards exerting; sources: text "exert"; use: like with like (exert payoffs need exert creatures)
- `plot` — 3 tagger(s), 1 card(s): Aloe Alchemist
  - T1: has Plot or cares about cards becoming plotted / cast from exile; sources: text "Plot" / "plotted"; use: like with like, and plot payoffs (cast-without-paying, plotted-matters) need it
  - T2: has Plot or cares about plotted cards; sources: text "Plot {" / "becomes plotted" / "plotted card"; use: like with like, and plot payoffs need plot sources
  - T3: has Plot or cares about plotted cards; sources: text "Plot {" / "becomes plotted" / "plotted"; use: like with like (plot decks want several plot cards, and plot payoffs need them)
- `proliferate` — 3 tagger(s), 1 card(s): Darksteel Reactor (needs)
  - T1: adds counters of any kind to permanents (proliferate, "double the counters", extra charge counters); sources: text "proliferate", "double the number of ... counters"; use: counter-accumulation wincons and planeswalkers need it
  - T2: adds one more of each counter already there (proliferate, "put a counter on each permanent with a counter"); sources: text "proliferate"; use: needed by cards with charge, loyalty, poison or +1/+1 counters that race a threshold
  - T3: adds more of every counter already present (proliferate, "put a counter of each kind already there"); sources: text "proliferate"; use: needed by charge/oil/loyalty/poison counter cards like Darksteel Reactor; like with like among counter decks
- `graveyard-hate` — 3 tagger(s), 1 card(s): Venom, Deadly Devourer
  - T1: exiles cards from graveyards; sources: text "exile target card from a graveyard" / "exile ... graveyard"; use: child of interaction, answers graveyard decks; feeds opp-exile needs
  - T2: exiles cards from any graveyard; sources: text "exile target ... card from a graveyard"; use: decks want one or two, it answers reanimation and recursion, and it is a kind of opp-exile
  - T3: exiles cards from graveyards (any graveyard or an opponent's); sources: text "exile target card from a graveyard", "exile ... graveyard"; use: a kind of interaction (child of interaction) against graveyard decks; decks want one or two
- `tap-outlet` — 2 tagger(s), 1 card(s): Centaur Omenreader (needs)
  - T1: lets you tap your own creatures for value outside attacking (crew, convoke, "tap an untapped creature you control" costs); sources: text "Crew", "Convoke", "Tap an untapped creature you control"; use: cards that want to be tapped (Omenreader, exert/tapped-matters) need it, like with like
  - T3: a way to tap your own creatures on demand without attacking: crew, convoke, "tap an untapped creature you control" costs, self-tap abilities; sources: text "Crew", "Convoke", "Tap an untapped creature you control"; use: needed by cards that reward being tapped (Omenreader, inspired-style, "as long as this is tapped"), so the engine can pair them with crew/convoke cards
- `self-bounce` — 2 tagger(s), 1 card(s): Stampeding Wildebeests
  - T1: returns your own permanents to hand (as cost, drawback or effect) so they can be recast; sources: text "return a creature you control to its owner's hand" / "return target permanent you control"; use: etb cards already list bounce-your-own as a need; engine should match them
  - T2: returns your own permanents to hand so their enters triggers can be reused; sources: text "return ... you control to its owner's hand"; use: the need side of etb cards, which already list bounce-your-own as their need
- `modified` — 2 tagger(s), 1 card(s): Lion Umbra (needs)
  - T2: puts counters, Equipment or Auras on your creatures; parent of counters, equipment and heroic Auras; sources: union of those tags; use: "modified creature" payoffs need it
  - T3: needs a creature that already carries Equipment, an Aura or counters; sources: union of counters, equipment and heroic/Aura cards; use: parent need for "modified" payoffs (Lion Umbra, NEO modified cards) so the engine pairs them with counter and equipment sources
- `fog` — 2 tagger(s), 1 card(s): Orim's Chant
  - T2: stops combat or casting for one turn (prevent combat damage, creatures can't attack, can't cast spells this turn); sources: text "prevent all combat damage" / "creatures can't attack this turn" / "can't cast spells this turn"; use: a child of interaction, which control and alternate-win decks want a few of
  - T3: stops combat for a turn (prevent all combat damage, creatures can't attack); sources: text "prevent all combat damage", "creatures can't attack this turn"; use: defensive interaction (child of interaction); decks want one or two; buys time for control and combo
- `death-trigger` — 1 tagger(s), 4 card(s): Lucius the Eternal; Cavalier of Gales; Homura, Human Ascendant // Homura's Essence; Walker of the Grove
  - T2: a creature that leaves value behind when it dies or leaves the battlefield (dies triggers, returns itself, leaves-play tokens); sources: text "When this creature dies" / "When ~ dies" / "leaves the battlefield"; use: what sac-outlet and the sacrifice need are looking for, and like with like in aristocrats decks
- `dies-trigger` — 1 tagger(s), 3 card(s): Lucius the Eternal; Cavalier of Gales; Homura, Human Ascendant // Homura's Essence
  - T1: permanent with a "when this dies" / "leaves the battlefield" payoff on itself; sources: text "When <this> dies" / "leaves the battlefield"; use: sac-outlet and sacrifice decks need it; like with like in aristocrats
- `day-night` — 1 tagger(s), 2 card(s): Baneblade Scoundrel // Baneclaw Marauder; Solitary Hunter // One of the Pack
  - T1: daybound/nightbound and older werewolves that flip on spell counts; sources: text "Daybound", "Nightbound", "if no spells were cast last turn, transform"; use: like with like, and spell-tempo decks know they will flip them
- `evoke` — 1 tagger(s), 2 card(s): Nulldrifter; Walker of the Grove
  - T1: creature with Evoke (enters and is sacrificed for its trigger); sources: text "Evoke"; use: sacrifice/dies payoffs and flicker or sac-trigger tricks want them; like with like
- `cost-reducer` — 1 tagger(s), 1 card(s): Centaur Omenreader
  - T2: makes a category of your own spells cheaper (creature spells, artifacts, instants); sources: text "spells you cast cost {N} less"; use: like ramp, pairs with decks heavy in that card type, and decks want only one or two

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `evasion-granting` (4): Barreling Attack; Multiclass Baldric; Runes of the Deus; Homura, Human Ascendant // Homura's Essence
- `buff` (3): Barreling Attack; Multiclass Baldric; Runes of the Deus
- `combat-trick` (2): Aloe Alchemist; Aven Liberator
- `card-advantage` (2): Survey Mechan; Flawless Forgery
- `mill` (2): Grisly Salvage; Curse of Unbinding
- `wincon` (2): Darksteel Reactor; Curse of Unbinding
- `ramp` (1): Centaur Omenreader
- `snow` (1): Centaur Omenreader
- `removal` (1): Commando Raid
- `reanimation` (1): Grim Return
- `burn` (1): Survey Mechan
- `lifegain` (1): Survey Mechan
- `counters` (1): Voracious Typhon
- `etb` (1): Hawkeye, Trick Shot
- `graveyard` (1): Grisly Salvage
- `heroic` (1): Lion Umbra
- `interaction` (1): Orim's Chant
- `steal` (1): Curse of Unbinding
- `bounce` (1): Keeper of the Nine Gales

## Needs two or more taggers gave that the pipeline lacks

- `creatures` (5): Centaur Omenreader; Dovin, Grand Arbiter; Scarscale Ritual; Bellowing Tanglewurm; Homura, Human Ascendant // Homura's Essence
- `morph` (1): Perimeter Enforcer
- `tribe-hero` (1): Wakandan Royal Guard
- `tokens` (1): Capricious Efreet
- `evasion` (1): Commando Raid
- `interaction` (1): Lucius the Eternal
- `etb` (1): Stampeding Wildebeests
- `has:creature+pow>=3` (1): Flawless Forgery
- `graveyard` (1): Voracious Typhon
- `has:land+island` (1): Charix, the Raging Isle
- `counters` (1): Phantom Tiger
- `tribe-symbiote` (1): Venom, Deadly Devourer
- `has:artifact` (1): Bringer of the White Dawn
- `multicolor` (1): Bringer of the White Dawn
- `sac-outlet` (1): Homura, Human Ascendant // Homura's Essence
- `card:Charmed_Stray` (1): Charmed Stray
- `legendary` (1): Ace's Baseball Bat

## Needs the pipeline has that no tagger gave (possibly wrong)

- `discard` (1): Voracious Typhon
- `mill` (1): Voracious Typhon
- `devotion-G` (1): Bellowing Tanglewurm
- `saboteur` (1): Bellowing Tanglewurm
