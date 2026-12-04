# Tag discovery: cycle-001

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- none on this sheet (Alex has no `split: test` examples yet), so tagger quality is unmeasured this run

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `mana-sink` — 3 tagger(s), 7 card(s): Vexing Arcanix; Wildheart Invoker; Eyes Everywhere; Assassin Den; Snake Basket; Razorgrass Invoker
  - T1: repeatable or X activated ability that turns spare late-game mana into value (pump, tokens, counters); sources: activated abilities costing {4} or more, or {X} in an activation cost, on permanents; use: real build-around for the ramp need, so the engine can pair ramp with something to spend it on; decks want a few.
  - T2: a repeatable or late-game activated ability that turns spare mana into value (pump, tokens, cards); sources: activated abilities costing {5} or more, or {X} activations; use: decks with ramp want one or two; the is-tag matches is-to-is with ramp cards
  - T3: a repeatable activated ability that turns spare mana into value or damage every turn (pump, tokens, cards, damage); sources: activated abilities with a generic cost of {3}+ or {X} that don't sacrifice/exile the card itself (Snake Basket is the one-shot exception), plus judgment; use: the payoff side of ramp, so ramp decks should be offered a few, and real build-around sinks carry needs: ramp
- `steal` — 3 tagger(s), 3 card(s): Treacherous Urge; Eyes Everywhere; Rubinia Soulsinger
  - T1: gains control of an opponent's permanent or a creature from their hand/library, temporarily or permanently (threaten, Control Magic, exchange control); sources: text "gain control of", "exchange control", "under your control" with an opponent's card; use: steal cards want sac-outlet cards (keep the stolen creature by sacrificing it) and haste; like with like for "borrow your threats" decks; a child of interaction.
  - T2: takes control of an opponent's creature or permanent (threaten, control-magic, exchange); sources: text "gain control of" / "exchange control" / "under your control" from an opponent's hand or battlefield; use: temporary steals want sac outlets (like Akul, Blood Divination), and decks want a few; it's a kind of interaction
  - T3: gains control of an opponent's creature or permanent, temporarily or permanently; sources: text "gain control of", "exchange control", "under your control" applied to an opponent's card; use: child of interaction; temporary steals want a sac-outlet, permanent steals are removal; like with like for a "theft" deck
- `domain` — 2 tagger(s), 4 card(s): Viewpoint Synchronization; Sphinx of Clear Skies (needs); Sphinx of Clear Skies; Dream Thrush
  - T1: as an is-tag, cards that give you several basic land types (basic land search, type-changers, typed duals); as a need, payoffs that count basic land types (Domain ability word, "basic land types among lands you control"); sources: "Domain" ability word and "basic land types" text for the need, "search ... basic land" and "becomes the basic land type" for the source; use: is-to-needs matching between domain payoffs and land-type sources, and a reason to offer fixing to a deck with domain payoffs.
  - T3: cares about the number of basic land types among your lands; sources: text "basic land types among lands you control" / "Domain"; use: needs fixing and basic-type duals/land-type changers; like with like in multicolor decks
- `sac-outlet` — 2 tagger(s), 3 card(s): Blood Divination; Rubinia Soulsinger (needs); Akul the Unrepentant
  - T1: lets you sacrifice permanents on demand, repeatable or as a cost (Carrion Feeder, Altar, "Sacrifice N creatures:"); sources: activated abilities or additional costs with "Sacrifice a/another/N ... creature"; use: steal cards need it to keep stolen creatures; it needs the existing sacrifice tag (fodder); decks want one or two.
  - T3: a way to sacrifice your own creatures/permanents on demand (sacrifice as a cost of a spell or ability); sources: text "Sacrifice a/another/X creature" in a cost or additional cost; use: the counterpart to the existing `sacrifice` need: steal/threaten effects, death triggers and token makers want an outlet, and outlets want fodder
- `drain` — 2 tagger(s), 2 card(s): Agent of Masks; Mind Drain
  - T1: makes opponents lose life outside combat, usually while you gain it (Agent of Masks, Gray Merchant, Mind Drain); sources: text "loses N life" aimed at opponents; use: like with like (drain decks stack small drains as a slow wincon), and a reach source next to burn for aggro; feeds lifegain payoffs.
  - T3: repeatable "each opponent loses life, you gain life" effects that win slowly without combat; sources: text "loses N life" + "you gain", "each opponent loses"; use: like with like; a drain deck wants several and is a non-combat way to win
- `cheat-into-play` — 2 tagger(s), 2 card(s): Satoru, the Infiltrator (needs); Akul the Unrepentant
  - T1: puts creature cards from hand onto the battlefield without casting them (Sneak Attack, Elvish Piper); sources: text "put a creature card from your hand onto the battlefield"; use: needs big-creatures; Satoru-style "not cast" payoffs need it; related to reanimation.
  - T3: puts creatures (or other permanents) onto the battlefield without casting them: reanimation, flicker, ninjutsu, "put from your hand onto the battlefield", stealing from hand; sources: text "onto the battlefield" from hand/graveyard/exile, "return ... to the battlefield", ninjutsu; parent of reanimation; use: needed by Satoru-style "no mana spent" payoffs and offered with expensive fatties
- `free-entry` — 1 tagger(s), 5 card(s): Fire-Field Ogre; Treacherous Urge; Satoru, the Infiltrator (needs); Finale of Eternity; Akul the Unrepentant
  - T2: puts creatures onto the battlefield without casting them (cheat-in, unearth, threaten-and-steal, reanimation, ninjutsu); sources: "put ... onto the battlefield" / unearth / encore text not in the land-search sense; use: Satoru-style "wasn't cast" payoffs need it; parent-like overlap with reanimation
- `self-recursion` — 1 tagger(s), 4 card(s): Fire-Field Ogre; Trustworthy Scout; Run for Your Life; Runehorn Hellkite
  - T1: a card that can be cast, returned or used from your own graveyard by itself (unearth, escape, flashback, embalm, "exile this card from your graveyard:" abilities); sources: text "from your graveyard" referring to this card/"this card", keywords unearth/escape/flashback/embalm/eternalize/disturb; use: pairs with the graveyard is-tag (self-mill, looting) and discard outlets, like with like for graveyard-value decks; distinct from recursion, which returns other cards.
- `graveyard-value` — 1 tagger(s), 4 card(s): Fire-Field Ogre; Trustworthy Scout; Run for Your Life; Runehorn Hellkite
  - T2: a card that does its work from your graveyard (unearth, escape, flashback, embalm, "exile this from your graveyard:"); sources: text "from your graveyard" on the card's own ability, or those keywords; use: wants self-mill, discard and looting, and decks want a few so the self-mill pays off
- `opp-draw` — 1 tagger(s), 3 card(s): Entropic Specter (needs); Kuroki, Thief of Talents; Runehorn Hellkite
  - T2: gives an opponent extra cards (symmetric draw, wheels, "target opponent may draw"); sources: text "opponent draws"/"each player draws"/"target player draws"; use: payoffs that care about the opponent's hand size (Specter, Kuroki-style punishers) need it, and the engine should avoid treating it as plain card-advantage
- `anthem` — 1 tagger(s), 2 card(s): Invasion of Moag // Bloomwielder Dryads; Teleportal
  - T1: pumps or puts counters on every creature you control at once (anthems, overruns, team counters, team evasion); sources: text "creatures you control get", "each creature you control", overload on a pump spell; use: needs creatures/tokens, so the engine can pair go-wide sources with go-wide payoffs; decks want a few.
- `alpha-strike` — 1 tagger(s), 2 card(s): Run for Your Life; Teleportal
  - T3: a one-shot effect that turns a board of creatures into a lethal attack (mass or near-unblockable evasion, mass pump, mass haste); sources: overload/"creatures you control" pump or "can't be blocked" spells, plus judgment; use: needs creatures; a deck wants one or two as its way to finish
- `hand-size` — 1 tagger(s), 1 card(s): Overbeing of Myth
  - T2: scales with the number of cards in a hand (yours or an opponent's); sources: text "number of cards in ... hand"; use: own-hand versions need card-draw, opponent-hand versions need opp-draw; like with like

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `card-advantage` (4): Trustworthy Scout; Kuroki, Thief of Talents; Atris, Oracle of Half-Truths; Uncage the Menagerie
- `combat-trick` (3): Mistfire Weaver; Ivy Seer; Toxic Scorpion
- `mill` (2): Vexing Arcanix; Sire of Stagnation
- `opp-discard` (2): Entropic Specter; Treacherous Urge
- `fixing` (2): Viewpoint Synchronization; Dream Thrush
- `wincon` (1): Inkwell Leviathan
- `counterspell` (1): Dawn Charm
- `heroic` (1): Celestial Archon
- `graveyard` (1): Atris, Oracle of Half-Truths
- `counters` (1): Assassin Den
- `discard` (1): Reckless Scholar
- `removal` (1): Rubinia Soulsinger
- `sweeper` (1): Finale of Eternity

## Needs two or more taggers gave that the pipeline lacks

- `ramp` (4): Wildheart Invoker; Uncage the Menagerie; Snake Basket; Razorgrass Invoker
- `graveyard` (2): Fire-Field Ogre; Run for Your Life
- `creatures` (2): Uncage the Menagerie; Teleportal
- `sacrifice` (2): Insectoid Exterminator; Akul the Unrepentant
- `card:Trustworthy_Scout` (1): Trustworthy Scout
- `tribe-assassin` (1): Viewpoint Synchronization
- `tribe-kavu` (1): Alpha Kavu
- `card-draw` (1): Overbeing of Myth
- `tribe-cartouche` (1): Trial of Knowledge
- `has:creature+mv>=5` (1): Rush of Knowledge
- `big-creatures` (1): Akul the Unrepentant

## Needs the pipeline has that no tagger gave (possibly wrong)

- `sacrifice` (1): Treacherous Urge
