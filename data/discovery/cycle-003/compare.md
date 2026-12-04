# Tag discovery: cycle-003

60 cards, 3 taggers (T1, T2, T3).

## Calibration against Alex's held-out examples

- T1: 3/3 of his is-tags, 1/2 needs matched exactly
- T2: 3/3 of his is-tags, 1/2 needs matched exactly
- T3: 3/3 of his is-tags, 1/2 needs matched exactly

## New tags the taggers invented

Names differ between taggers: merge the ones that mean the same thing before counting who agrees.

- `big-hand` — 3 tagger(s), 2 card(s): Triskaidekaphile; Syr Elenora, the Discerning
  - T1: cares about having many cards in hand (power or wins equal to hand size, no maximum hand size); sources: text "number of cards in your hand", "no maximum hand size"; use: like with like, and such cards need card-draw
  - T2: rewards having many cards in hand (power equal to hand size, no maximum hand size, win with N cards); sources: text "cards in your hand" as a count, "no maximum hand size"; use: needs card-draw, like wants like in a draw-go deck
  - T3: rewards having many cards in hand (power equal to hand size, no maximum hand size, hand-count win); sources: text "cards in your hand" (not "no cards"), "no maximum hand size"; use: like with like; such cards need card-draw and dislike hellbent cards
- `_the_thrice-called` — 3 tagger(s), 1 card(s): Say Its Name (needs)
- `_avid_arcanist` — 3 tagger(s), 1 card(s): Pako, Arcane Retriever (needs)
- `impulse` — 2 tagger(s), 3 card(s): Commander Liara Portyr; Charred Foyer // Warped Space; Charred Foyer // Warped Space (needs)
  - T1: exiles cards from your library and lets you play them for a limited time; sources: text "exile the top" + "you may (play|cast)"; use: like with like, and payoffs for casting from exile need it
  - T3: exiles cards from your library that you may play for a limited time; sources: text "exile the top" + "you may play|cast"; use: like with like, and needed by cast-from-exile payoffs (Warped Space)
- `untapper` — 2 tagger(s), 3 card(s): Oreskos Sun Guide (needs); Essence of Antiquity; Leaping Ambush
  - T1: untaps your own creatures or permanents; sources: text "untap target creature", "untap them", "untap all creatures you control"; use: tap-ability and inspired cards need it
  - T2: untaps your own creatures or permanents; sources: text "untap target creature", "untap them", "untap all creatures you control"; use: tap-ability cards and inspired/untap payoffs need it
- `ring-tempts` — 2 tagger(s), 2 card(s): Frodo, Sauron's Bane; Frodo, Sauron's Bane (needs)
  - T1: makes the Ring tempt you, or cares how often it has; sources: text "the Ring tempts you"; use: like with like, a deck wants several so Frodo's win condition comes online
  - T2: the Ring tempts you, or cares how many times it has; sources: text "the Ring tempts you"; use: like wants like, Ring cards stack toward each other's payoffs
- `tribal` — 2 tagger(s), 1 card(s): Weight of Conscience (needs)
  - T2: needs many creatures sharing one creature type, whatever the type; sources: text "share a creature type", "creature type of your choice", "chosen type"; use: needs creatures of one type, offered beside tribal cards of any tribe
  - T3: rewards having many creatures that share a creature type, without naming the type; sources: text "share a creature type" / "choose a creature type"; use: a need met by any deck heavy in one tribe; like with like
- `same-name` — 1 tagger(s), 4 card(s): Say Its Name; Say Its Name (needs); Accumulated Knowledge; Accumulated Knowledge (needs)
  - T2: cares about other copies of itself or cards with the same name (Accumulated Knowledge, Say Its Name, Rat Colony); sources: text "named <this card>" or "cards named"; use: like wants like, the engine should offer more copies of the same card together
- `cast-from-exile` — 1 tagger(s), 3 card(s): Commander Liara Portyr; Charred Foyer // Warped Space; Mnemonic Betrayal
  - T2: exiles cards and lets you play them, or rewards casting from exile (impulse draw, foretell payoffs); sources: text "you may play/cast ... from exile", "spells you cast from exile"; use: sources and payoffs meet (Warped Space, Liara), like wants like
- `wants-copies` — 1 tagger(s), 2 card(s): Say Its Name; Accumulated Knowledge
  - T1: a card that gets better the more copies of itself you have; sources: text "named <this card's name>" or "cards named"; use: like with like, the engine should offer a second copy when a drafter has one
- `named-copies` — 1 tagger(s), 2 card(s): Say Its Name; Accumulated Knowledge
  - T3: gets better the more copies of itself are in the deck or graveyard; sources: text "named <this card's name>" / "cards named"; use: like with like, the engine should offer a second and third copy together
- `ring` — 1 tagger(s), 2 card(s): Frodo, Sauron's Bane; Frodo, Sauron's Bane (needs)
  - T3: the Ring tempts you, or cares how many times it has; sources: text "the Ring tempts you"; use: like with like, ring cards want each other to reach four temptations
- `lands-to-graveyard` — 1 tagger(s), 1 card(s): Slogurk, the Overslime (needs)
  - T1: puts your own land cards into your graveyard (self-mill, sacrificing lands, discarding lands, fetchlands); sources: text "land card is put into your graveyard", sacrifice-a-land costs, mill; use: some cards need it (Slogurk, lands-in-graveyard payoffs)
- `land-graveyard` — 1 tagger(s), 1 card(s): Slogurk, the Overslime (needs)
  - T2: puts land cards into your graveyard (fetchlands, land sacrifice, discarding or milling lands), or rewards it; sources: text "land card is put into your graveyard", "sacrifice a land", fetchland search-and-sacrifice text; use: payoffs like Slogurk need it, sources are its is-side
- `hellbent` — 1 tagger(s), 1 card(s): Dark Suspicions
  - T3: rewards you for having few or no cards in hand; sources: text "no cards in hand" / "minus the number of cards in your hand"; use: like with like, and opposed to big-hand cards; wants a low curve that empties the hand
- `graveyard-hate` — 0 tagger(s), 0 card(s): 
  - T1: removes cards from graveyards by tucking or exiling them; sources: text "from a graveyard" + exile/"bottom of its owner's library"; use: parent of opp-exile's graveyard cases, and graveyard-heavy decks should notice opponents will have it
  - T2: removes cards from graveyards (exile them or put them into a library); sources: text "exile ... graveyard", "from a graveyard on the bottom of"; use: a kind of interaction; decks want one or two against graveyard decks
  - T3: removes cards from graveyards (exile or put into library), as a defense against graveyard decks; sources: text "from a graveyard" / "all graveyards" + exile|library; use: decks want one or two; the engine can offer it against graveyard-heavy pools; broader than opp-exile's graveyard part

## Existing is-tags two or more taggers gave that the pipeline lacks (a rule or a curated pass is missing cards)

- `interaction` (3): Hollowhenge Spirit; Spara's Adjudicators; Brand of Ill Omen
- `combat-trick` (3): Hollowhenge Spirit; Polymorphous Rush; Essence of Antiquity
- `card-advantage` (2): Bonecrusher Giant // Stomp; Mnemonic Betrayal
- `death-trigger` (2): Arcbound Slasher; Mycosynth Wellspring
- `wincon` (2): Triskaidekaphile; Sigil of the Empty Throne
- `buff` (2): Sylvia Brightspear; Iron Man, Futurist Paragon
- `opp-exile` (2): Dutiful Knowledge Seeker; Mnemonic Betrayal
- `saboteur` (1): Frodo, Sauron's Bane
- `heroic` (1): Polymorphous Rush
- `transform` (1): Bushi Tenderfoot // Kenzo the Hardhearted
- `mill` (1): Shadow Stinger

## Needs two or more taggers gave that the pipeline lacks

- `evasion-granting` (2): Outland Colossus; Guild Thief
- `card-draw` (2): Triskaidekaphile; Syr Elenora, the Discerning
- `creatures` (2): Polymorphous Rush; Luxknight Breacher
- `card:Altanak` (1): Say Its Name
- `has:artifact+creature` (1): Arcbound Slasher
- `sac-outlet` (1): Mycosynth Wellspring
- `has:planeswalker+liliana` (1): Arisen Gorgon
- `has:land+mountain` (1): Glacial Crasher
- `has:land+swamp` (1): Crimson Muckwader
- `card:Haldan` (1): Pako, Arcane Retriever
- `mill` (1): Mnemonic Betrayal
- `artifacts` (1): Iron Man, Futurist Paragon

## Needs the pipeline has that no tagger gave (possibly wrong)

- `graveyard` (2): Slogurk, the Overslime; Fates' Reversal
- `card:Altanak,_the_Thrice-Called` (1): Say Its Name
- `sac-outlet` (1): Slogurk, the Overslime
- `tribe-any` (1): Weight of Conscience
- `evasion-granting` (1): Shadow Stinger
- `card:Haldan,_Avid_Arcanist` (1): Pako, Arcane Retriever
- `saboteur` (1): Iron Man, Futurist Paragon
- `tokens` (1): Luxknight Breacher
