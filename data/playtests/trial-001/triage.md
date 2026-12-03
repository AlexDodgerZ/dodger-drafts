# Triage: trial-001

4 playtest drafts, 36 findings (23 complaints, 5.8 per draft), 0 site notes in 0 issue(s).

## From Alex (site flags): always act or answer

- none pulled (run tools/feedback.py)

## Card findings two or more critics agree on

- none

## Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)

- **Angelic Aberration** (tag, 1 critic(s))
  - C02 seed 5120 [high]: Tagged needs sacrifice, tokens, but it is its own sacrifice outlet: it wants bodies that meet 'sacrifice any number of creatures each with base power or toughness 1 or less'. needs:sacrifice is met by dies-trigger cards like Protective Parents (3/2) that it cannot sacrifice; the real need is small creatures and 1/1 tokens. → `needs=tokens,has:creature+pow<=1`
- **Phyrexian Splicer** (cull, 1 critic(s))
  - C02 seed 5120 [medium]: '{2}, {T}, Choose flying, first strike, trample, or shadow: ... target creature with the chosen ability loses it and another target creature gains it' does nothing without those keywords on both sides and costs a card and mana every turn; it never makes a 23-card deck. → `cull`
- **United Battlefront** (tag, 1 critic(s))
  - C02 seed 733018 [high]: Tagged needs artifacts, enchantments, but it only puts 'noncreature, nonland permanent cards with mana value 3 or less' onto the battlefield. It was bundled with Darksteel Juggernaut and Needlebug (both artifact creatures) and my vehicles cost 4-5, so its 'support' could never be hit. → `needs=has:artifact+mv<=3,has:enchantment+mv<=3`
- **Kami of Industry** (tag, 1 critic(s))
  - C02 seed 733018 [high]: Tagged needs artifacts and shown 'support if taken 100%', but it returns only an 'artifact card with mana value 3 or less' from the graveyard; every artifact in my pool cost 4 or more (Buggy, Needlebug, Mole Module, Juggernaut, Hellkite). → `needs=has:artifact+mv<=3`
- **Enduring Renewal** (cull, 1 critic(s))
  - C03 seed 264400 [high]: In a normal 40-card limited deck it is actively harmful: 'If you would draw a card, reveal the top card of your library instead. If it's a creature card, put it into your graveyard' mills every creature you would draw, and the format has no combo pieces to pay that off; scored 2->3 as if merely weak. → `cull`
- **Scoria Cat** (score, 1 critic(s))
  - C03 seed 264400 [medium]: Scored 2, but it is a 5-mana 3/3 that 'gets +3/+3 as long as you control no untapped lands' - a 6/6 on most turns you tap out to cast or attack after curving out, and on the opponent's turn after you tap out; comparable to Labyrinth Adversary (4) in the same draft, not a desperation card. → `pu=4 ps=4`
- **Divine Offering** (tag, 1 critic(s))
  - C03 seed 264400 [medium]: Tagged is:lifegain, but its life gain is conditional on having an artifact target ('Destroy target artifact. You gain life equal to its mana value'); it is a sideboard card and should not count as a lifegain source that makes Dr. Beverly Crusher or MJ look supported. → `is-=lifegain`
- **Grim Wanderer** (score, 1 critic(s))
  - C03 seed 42 [medium]: Equal 4/4 with no needs, but it can only be cast 'if a creature died this turn'; with sacrifice outlets (Vermin Gorger, Skullport Merchant, Edgar in this pool) it is a reliable 2-mana 5/3 flash, without them often stuck in hand. This is a conditional card that deserves a gap resting on sacrifice. → `pu=3 ps=5 needs+=sacrifice`
- **Gutwrencher Oni** (score, 1 critic(s))
  - C03 seed 42 [medium]: Scored 4->5 with needs discard, but 'At the beginning of your upkeep, discard a card if you don't control an Ogre' is a heavy drawback in any non-Ogre deck; the unsupported 5-mana 5/4 trample that discards every turn is a 3, and the thing that removes the drawback is an Ogre, which no tag states. → `pu=3 needs+=tribe-ogre`

## Offer-logic findings (hypotheses for experiments)

- C02 seed 5120 pick 10: A 'plan/package theme=tribe-doctor' bundle was offered to a WU pool with no Doctors; its only support was Sickbay Orderly, so Rose Noble ('Whenever you cast a Doctor spell... draw a card') and The Eleventh Hour (chapter I tutors a Doctor) showed 'support if taken 25%'. A tribe this rare in the pool can never reach support, so the package is a trap rather than a plan. (cards: Rose Noble, The Eleventh Hour)
- C02 seed 5120 pick 9: Picks 9 and 11 each offered a 'plan/package theme=artifacts' bundle (La Forge, Futurist Sentinel, Skittering Surveyor; Dance of the Manse, Hulldrifter, Eye of Yawgmoth) to a WU soldiers pool with zero artifacts, and the engine's synergy drafter would have taken it both times over on-color removal. That is a late theme pivot, which the principles say late picks should not offer.
- C02 seed 733018 pick 9: Bundle C was labelled 'plan/package theme=graveyard', but none of the three fills the graveyard with the instants and sorceries Flashback needs: three weak unrelated red cards, so the bundle was plainly the worst and not a real option. (cards: Flashback, Connecting the Dots, Obsessive Astronomer)
- C03 seed 264400 pick 7: Bundle B paired two lifegain payoffs (Elenda's Hierophant 3->7, Searing Meditation 2->6) with only Heartwarming Redemption as support - a 4-mana instant that gains life once - for a pool with zero lifegain sources, yet the reveal claimed 'support if taken 75%'. One incidental lifegain spell is not the ~4 reliable sources the scoring guide defines as support.
- C03 seed 264400 pick 10: Bundle A again offered lifegain payoffs (Dr. Beverly Crusher 3->6, MJ, Rising Star 3->5) to a pool with no lifegain, supported only by Divine Offering, which gains life only when it destroys an artifact ('You gain life equal to its mana value'); reveal said 'support if taken 75%'. Second payoff-only lifegain package in one draft.
- C03 seed 264400 pick 12: Engine's build splashes black for Gisa's Favorite Shovel and also Broodrage Mycoid {3}{B}, a 4-mana 4/3 common, with no black fixing in the pool beyond incidental Treasures, while on-color two-drops (Drannith Stinger, Igneous Cur, Battlegate Mimic) sit on the bench; a splash should be reserved for premium cards.
- C03 seed 42 pick 12: Engine's build is WB splash G with Brightcap Badger and Knockout Maneuver while the deck also runs Elspeth, Undaunted Hero ({2}{W}{W}{W}), Pestilence and Grasp of Darkness (BB), and the pool has no fixing at all; a two-card splash into a WWW/BB deck with zero sources is a greedy build the engine calls 'viable'.

## Rule findings (a computed tag fired wrongly or failed to fire)

- C02 seed 733018 pick 1: The morph rule fires on any 'face down': Hideaway ('exile one face down'), Connecting the Dots ('exile the top card of your library face down') and foretell ('exile this card from your hand face down') all get is:morph, though none puts a face-down 2/2 onto the battlefield. (cards: Smuggler's Buggy, Connecting the Dots, Iron Verdict)
- C02 seed 733018 pick 9: The bounce rule matched 'Put all cards exiled with this enchantment into their owners' hands' ('to their owners' hands' inside 'into', plus 'all'), so a card-advantage enchantment is tagged bounce and therefore interaction. Bounce should require a permanent on the battlefield ('return target ... permanent/creature'), not exiled cards. (cards: Connecting the Dots)
- C03 seed 264400 pick 3: Computed is:landfall fires on basic landcycling: 'Search your library for a basic land card, reveal it, put it into your hand' puts no land onto the battlefield, yet Infernal Rebirth (and Landscaper Colos at pick 12, Hexhaven Battalion and Ecologist's Terrarium in seed 42) are tagged landfall. The landfall regex in prepareCards matches 'search your library for ... land' without requiring 'onto the battlefield'. (cards: Infernal Rebirth)
- C03 seed 264400 pick 1: Computed is:bounce fires on an O-ring return clause: 'When this creature leaves the battlefield, put each card exiled with it into its owner's hand' matches the bounce sentence test via 'each card', but the card exiles; it never bounces an opponent's permanent. Leaves-the-battlefield returns of exiled cards should be excluded from bounce. (cards: Fear of Abduction)

## Vocabulary proposals

- C02 seed 5120 pick 4: Threaten effects need a sacrifice outlet ('Gain control of target creature until end of turn'), but the only tag is needs:sacrifice, defined as 'fodder to sacrifice', which token makers satisfy; a pool full of Dog tokens counts as support though nothing lets you sacrifice the stolen creature. A sac-outlet need/is pair is missing (outlets: Bloodmist Infiltrator, Vito's Inquisitor, Drowned Rusalka, Cautery Sliver). (cards: Traitorous Instinct, Vengeful Possession)
- C02 seed 733018 pick 10: Both trigger 'Whenever one or more cards leave your graveyard', so they need recursion, flashback, escape or delve, but they are tagged needs:graveyard, which self-mill and surveil cards satisfy without triggering them. A need for cards leaving the graveyard (matched by reanimation/recursion such as Recommission) is missing. (cards: Spirit Mascot, Fuming Effigy)
- C03 seed 42 pick 8: Tagged needs devotion-B, but the card counts lands, not permanents: 'deals damage ... equal to the number of Swamps you control'. Devotion counts black permanents and Swamps are colorless lands, so the need only correlates by accident; there is no tag for 'number of basic lands of a type' (Swamp count). (cards: Corrupt)

## Praise: 13 notes
