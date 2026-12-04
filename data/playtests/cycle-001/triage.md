# Triage: cycle-001

6 playtest drafts, 54 findings (42 complaints, 7.0 per draft), 0 site notes in 0 issue(s).

## From Alex (site flags): always act or answer

- none pulled (run tools/feedback.py)

## Card findings two or more critics agree on

- none

## Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)

- **Sift Through Sands** (tag, 1 critic(s))
  - C02 seed 283353 [high]: Tagged needs card:Peer_Through_Depths, card:Reach_Through_Mists, card:The_Unspeakable. The main text, 'Draw two cards, then discard a card', works alone; the named-card clause is a rider nobody will assemble. Peer Through Depths and Reach Through Mists carry no such card needs. → `needs-=card:Peer_Through_Depths needs-=card:Reach_Through_Mists needs-=card:The_Unspeakable`
- **Scaldkin** (tag, 1 critic(s))
  - C02 seed 283353 [medium]: Tagged needs multicolor ('Three or more colors in the deck'), but Scaldkin only needs red for '{2}{R}, Sacrifice this creature: It deals 2 damage', which any two-color UR deck has. The rule seems to read an off-color activation cost as needing three colors. → `needs-=multicolor ps=3`
- **Burning-Fist Minotaur** (tag, 1 critic(s))
  - C02 seed 283353 [high]: Tagged needs discard ('Discard outlets (madness and similar)'), but '{1}{R}, Discard a card: +2/+0' makes it a discard outlet itself; it doesn't want other outlets. The 4->5 gap rests on the wrong need. → `needs-=discard ps=4`
- **Staunch Crewmate** (tag, 1 critic(s))
  - C02 seed 283353 [medium]: No needs tag, but its only text is 'reveal an artifact or Pirate card from among [the top four] and put it into your hand'. Without artifacts or Pirates it is a 2/1 for 2 (3), and with them it is card advantage. It's scored 4 flat. → `pu=3 ps=5 needs+=artifacts`
- **Kaya, Bane of the Dead** (score, 1 critic(s))
  - C02 seed 425360 [medium]: Scored 5, but its only real ability is '−3: Exile target creature' on a 6-mana planeswalker that starts at 7 loyalty: two unconditional exiles over two turns, castable in either W or B (hybrid). That is better than a single 5-mana kill spell like Liturgy of Blood (5) and sits with efficient removal at 7. → `pu=7 ps=7`
- **Fall of the Titans** (score, 1 critic(s))
  - C02 seed 283353 [medium]: Scored 5, but it is an instant dealing 'X damage to each of up to two targets', a two-for-one removal spell. Surge '{X}{R}' is easy one-on-one (cast any other spell that turn), so it kills two 3-toughness creatures for 4 mana plus a cheap spell. Ghitu Fire (one target) is 6 and Soul Sear 7. → `pu=6 ps=7 needs+=second-spell`
- **Ornery Tumblewagg** (tag, 1 critic(s))
  - C04 seed 189748 [high]: Tagged needs vehicles, but it is a Mount with 'Saddle 2 (Tap any number of other creatures you control...)'; it crews itself from ordinary creatures and never wants Vehicles. → `needs-=vehicles`
- **Mageta the Lion** (tag, 1 critic(s))
  - C04 seed 189748 [medium]: Tagged needs discard, but Mageta is itself the discard outlet ('{2}{W}{W}, {T}, Discard two cards: Destroy all creatures'); it wants spare cards in hand, not madness-style outlets. → `needs-=discard`
- **Chandra Ablaze** (tag, 1 critic(s))
  - C04 seed 189748 [medium]: Tagged needs discard, but her +1 is the discard ('Discard a card. If a red card is discarded this way...'); she wants red cards in hand and red spells in the graveyard, not other discard outlets. → `needs-=discard`
- **Ezuri's Predation** (score, 1 critic(s))
  - C04 seed 189748 [medium]: Scored a flat 5 while Verdant Force at the same cost (8 mana, GGG) gets 4->6 with needs ramp; 'For each creature your opponents control, create a 4/4... Each of those tokens fights' is usually a one-sided wipe that leaves you a board, so it deserves at least the same ramp gap. → `pu=5 ps=7 needs=ramp`
- **Preston, the Vanisher** (tag, 1 critic(s))
  - C04 seed 669868 [high]: Tagged needs tokens, but it triggers on 'another nontoken creature you control enters, if it wasn't cast', so tokens never trigger it; it wants blink and put-onto-battlefield effects (my pool had Photon, Lady of Light and Distinguished Conjurer, which both exile and return a creature). → `needs-=tokens`
- **Sword of Vengeance** (score, 1 critic(s))
  - C04 seed 669868 [medium]: Scored 4 next to Greatsword of Tyr 6 and Inquisitorial Rosette 6, yet 'Equipped creature gets +2/+0 and has first strike, vigilance, trample, and haste' for equip 3 makes any body a strong attacker. The engine's build benched it (and Slayer's Plate, +4/+2) while playing Ebony Fly and Hologram Janeway. → `pu=6 ps=6`
- **Earth Kingdom Protectors** (tag, 1 critic(s))
  - C04 seed 669868 [medium]: Its only ability is 'Sacrifice this creature: Another target Ally you control gains indestructible', but it has no needs, so the engine cannot show it as dead without Allies. → `needs+=tribe-ally`
- **Elixir of Vitality** (cull, 1 critic(s))
  - C04 seed 669868 [medium]: Scored 1: a 4-mana artifact that 'enters tapped' and only gains 4 (or 8 for {8}) life; it padded a GW bundle as a dead third card. Orcish Farmer-level. → `cull`
- **Armguard Familiar** (tag, 1 critic(s))
  - C06 seed 990644 [high]: Tagged needs equipment, but it is the Equipment itself: 'Reconfigure {4}: Attach to target creature you control' works with no other Equipment. Its support was 25% only because the pool had no other Equipment, which has nothing to do with whether it works. → `needs-=equipment`
- **Slimebind** (tag, 1 critic(s))
  - C06 seed 990644 [medium]: Roles are empty and it has no interaction tag, though 'Flash / Enchanted creature gets -4/-0' neutralizes an attacker the same way Chant of the Skifsang does, which the engine gives role removal. → `roles+=removal`
- **Bloodline Bidding** (score, 1 critic(s))
  - C06 seed 990644 [medium]: 8-mana sorcery that returns only creature cards of one chosen type; in a two-color singleton pool the biggest type is 4-5 cards (my Zombies), of which maybe two are in the graveyard. The engine's build played it at 6.2 over Out Cold and Slimebind because 'tribe-any' read 88% support from the mere presence of creature types. → `ps=4`
- **Tezzeret's Touch** (score, 1 critic(s))
  - C06 seed 990644 [medium]: With artifacts it is a 3-mana aura that turns a Golden Egg or Powerstone into a 5/5 and returns the artifact if it dies, which is a strong card in an artifact deck (Ensoul Artifact effect). 1→4 compresses the gap; my pool had seven artifacts and it was benched. → `ps=6`
- **Fallen Ferromancer** (score, 1 critic(s))
  - C06 seed 197994 [high]: '{1}{R}, {T}: This creature deals 1 damage to any target' with infect, so each ping is a permanent -1/-1 counter: a repeatable pinger that kills X/1s and shrinks everything else, a high pick in limited without any other poison cards. Scored 4 and tagged needs poison, as if it were only an infect attacker. → `pu=6 ps=6 needs-=poison`
- **Homing Sliver** (score, 1 critic(s))
  - C06 seed 197994 [medium]: Scored 2 with no need, but 'Each Sliver card in each player's hand has slivercycling {3}' turns every Sliver in hand into a tutor for the Sliver you need (Constricting Sliver, a lord). It is a 3-mana 2/2 alone and a real engine in a Sliver deck, so it needs the gap the other Slivers have. → `pu=2 ps=4 needs+=tribe-sliver`
- **H.M.S. Bounty, Unlikely Timeship** (tag, 1 critic(s))
  - C06 seed 197994 [medium]: Its enters trigger 'search your library for a Whale card' and its extra turn 'If you control a Whale' both need a Whale, but the card is tagged only needs creatures (for station). → `needs+=tribe-whale`
- **Limited Resources** (cull, 1 critic(s))
  - C06 seed 197994 [high]: 'Each player chooses five lands they control and sacrifices the rest. Players can't play lands as long as ten or more lands are on the battlefield.' In 1v1 limited it is a symmetric 1-mana enchantment that does almost nothing (or caps both players at 5 lands); nobody should be offered it. It already scores 1. → `cull`

## Offer-logic findings (hypotheses for experiments)

- C02 seed 283353 pick 9: Late 'flex'/'splash' bundles carried off-color cards with double pips that can't be splashed: Prison Term {1}{W}{W} as 'flex off-color=W' to a UR pool at pick 9, and Goblin Dark-Dwellers {3}{R}{R} as 'flex off-color=R' to a WB pool at pick 9 (seed 425360). A splash card should have one off-color pip. (cards: Prison Term, Goblin Dark-Dwellers)
- C02 seed 425360 pick 9: At pick 9 for a WB pool, bundle A was labelled 'spike/spike colors=BW' but its headline was Cut In {3}{R}, an off-color red card, beside a weak Samurai trick (Call to Glory, 0% support). It is a late pivot pull that isn't labelled as a splash. (cards: Cut In)
- C02 seed 425360 pick 8: Removal drought for WB: after Dispense Justice at pick 4, every removal spell offered in picks 5-8 was off-color (Sky Cycle R, Kill! Maim! Burn! BR, Convert to Slime BG, Bite Down on Crime G). On-color removal came back only at pick 9 (Kaya) and pick 11 (Liturgy of Blood), so the deck need went unmet through the middle of the draft.
- C02 seed 425360 pick 6: Pick 6 was the weakest of the draft (bundle values 20-22). Both on-color bundles were synergy cards without support: Painwracker Oni ('sacrifice a creature if you don't control an Ogre') went to a pool with no Ogres and no Ogres in its bundle, and Myrsmith (artifacts) went to a pool with one artifact. The engine's own drafters took the off-color UB artifact bundle instead. (cards: Painwracker Oni)
- C04 seed 189748 pick 2: Bundle B was labelled 'package theme=spells', but only Flow State and Volshe Tideturner are a pair; Eerie Interference is a white damage-prevention fog with no link to blue spells, so the package is two cards plus filler in a third colour.
- C04 seed 669868 pick 8: At pick 8 my pool was about 19 white cards, 2 GW hybrids and 1 green card, but none of the nine cards offered was mono-white. Bundle A was all green (March of the World Ooze GGG), bundle B was red and green (Lightning Mare RR, Karvanista), and only bundle C's Fleecemane Lion was castable. That pushes a late pivot instead of serving the deck.
- C04 seed 669868 pick 11: Bundle A at pick 11 was three cards in three colours with no shared theme: Risk Factor (R), To Arms! (W) and Bumi's Feast Lecture (G, a Lesson with nothing in the pool to learn it). Pick 7 bundle B did the same (First Day of Class R, Fowl Strike G, Miles O'Brien W). Neither is a coherent thing to take.
- C06 seed 990644 pick 1: Pick 1 offered a Faerie tribal package (Faerie Bladecrafter's 'Whenever one or more Faeries you control deal combat damage' plus two Faeries, one of them green), and in picks 2-12 the only Faerie offered was the three-color Alela at pick 8. The payoff got its support only from the cards packaged with it.
- C06 seed 990644 pick 12: The engine's build is 'UB splash W' for Alela, Artful Provocateur ({1}{W}{U}{B}) but benches Golden Egg, the pool's only any-color source; the only other fixing offered after Alela was Energy Refractor/Heraldic Banner at pick 12, bundled against the best artifact cards. A splash with no fixing should not count as viable.
- C06 seed 197994 pick 1: Pick 1 offered a three-Sliver package (Quilled, Constricting, Homing Sliver), then no Sliver until pick 9 (Striking, Battle, Cautery Sliver plus Sinew Sliver in another bundle) and Ward Sliver at pick 12. The support came, but seven picks of nothing for a tribal opener is too long; a mid-draft Sliver would have let me commit earlier.
- C06 seed 197994 pick 12: I took a poison package at pick 2 (Fallen Ferromancer, Priests of Norn, Apostle of Invasion, whose double strike needs 'three or more poison counters'), and poison support (Mite Overseer, Zealot's Conviction, Norn's Decree, Indoctrination Attendant) came only at picks 11-12, too late to build around.

## Rule findings (a computed tag fired wrongly or failed to fire)

- C02 seed 283353 pick 6: Cards whose text is 'Whenever you cast your second spell each turn' are tagged needs spells, though the vocabulary has needs second-spell exactly for 'second-spell-each-turn payoffs'; only Sunstar Lightsmith uses it. A pool of 5-mana sorceries counts as support for them, and in seed 425360 the engine built Monk of the Open Hand as 'supported 100%' in a deck whose spells were mostly 3-5 mana. (cards: Incursion Specialist, Monk of the Open Hand, Clarion Spirit)
- C04 seed 189748 pick 4: Two-colour cards whose only off-colour symbol is an activation cost are tagged needs multicolor ('three or more colours'), though their colours field already makes them two-colour cards: Mortipede is B with '{2}{G}: All creatures able to block...' (colors B,G), Elite Arrester is W with '{1}{U}, {T}: Tap target creature' (colors U,W). About 80 cards with exactly two colours and no domain/converge/multicoloured wording carry this need. (cards: Mortipede, Elite Arrester)
- C04 seed 669868 pick 1: Removal that gives the opponent a token is tagged is:tokens and therefore computed sacrifice: Stroke of Midnight says 'Its controller creates a 1/1 white Human creature token', so the token goes to the opponent, not to you. The same text tags Beast Within, Generous Gift, Rapid Hybridization, Pongify and Ravenform, so token and sacrifice payoffs count them as support. (cards: Stroke of Midnight, Beast Within)
- C06 seed 990644 pick 10: The heroic rule (engine.js: /enchant creature/ on noncreature cards) tags debuff Auras as heroic. Slimebind ('Enchanted creature gets -4/-0'), So Tiny (-2/-0) and Chant of the Skifsang (-13/-0) go on the opponent's creature, so they do not target your own creature as the heroic definition says. (cards: Slimebind, So Tiny, Chant of the Skifsang, Bind the Monster)
- C06 seed 990644 pick 3: The opp-discard rule (/(target|each) (player|opponent)s? discards|opponent discards/) misses the common 'Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.' wording, so Gix's Caress and Visage of Dread get no opp-discard or interaction tag. (cards: Gix's Caress, Visage of Dread // Dread Osseosaur)

## Vocabulary proposals

- C02 seed 283353 pick 12: Threaten effects ('Gain control of target ... until end of turn') are tagged needs sacrifice, defined as 'Fodder to sacrifice or creatures dying', so token makers count as their support. A threaten actually needs a sacrifice outlet, and Lightless Evangel ('Whenever you sacrifice another creature or artifact') needs outlets too. Token makers support neither, and no tag names outlets. (cards: Sibling Rivalry, Lightless Evangel)
- C04 seed 189748 pick 7: Its need is casting on the opponent's turn ('Whenever you cast a spell during an opponent's turn'): instants and flash cards. The engine uses needs spells (instants and sorceries), which counts sorceries and was rated 83% supported by a pool that has 4 instants and no flash. (cards: Faerie Tauntings)
- C04 seed 669868 pick 7: No tag marks flicker sources. Photon ('exile up to one other target creature you control, then return that card') and Distinguished Conjurer carry needs etb, but a payoff that wants them (Preston, or any ETB creature) cannot ask for them. This supports the proposed 'flicker' tag already queued for Imperial Cosmographer. (cards: Preston, the Vanisher, Photon, Lady of Light, Distinguished Conjurer)
- C06 seed 197994 pick 5: 'Whenever you cast a red spell... Whenever you cast a white spell, remove a -1/-1 counter' wants spells of its colors, creatures included. No need says that: 'spells' means instants and sorceries and devotion means permanents in play, so it has no need and no gap (4). Dream Thief ('if you've cast another blue spell this turn') has the same need. (cards: Belligerent Hatchling)

## Praise: 12 notes
