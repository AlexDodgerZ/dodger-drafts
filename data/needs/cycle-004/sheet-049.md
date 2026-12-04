# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

- `tokens`: Tokens.
- `counters`: +1/+1 counters.
- `graveyard`: A full graveyard.
- `artifacts`: Artifacts.
- `enchantments`: Enchantments.
- `lifegain`: Life gain.
- `spells`: Instants and sorceries (prowess-style, flurry, magecraft).
- `equipment`: Equipment.
- `vehicles`: Vehicles to crew.
- `snow`: Snow permanents or snow mana.
- `discard`: Discard outlets (madness and similar).
- `poison`: Infect/toxic/poison-counter cards (computed from text). Need: corrupted and poison payoffs.
- `venture`: Venture into the dungeon / initiative (computed). Need: dungeon-completion payoffs.
- `morph`: Face-down cards: morph, megamorph, disguise, manifest, cloak (computed). Need: face-down/turned-face-up payoffs.
- `scry`: Scry/surveil sources (computed). Need: payoffs that trigger on scry or surveil.
- `kicker`: Kicker cards (computed). Need: kicked-spell payoffs.
- `explore`: Explore cards (computed). Need: explore payoffs.
- `adventure`: Adventure cards (computed). Need: adventure payoffs.
- `reanimation`: Effects that put creature cards from a graveyard onto the battlefield (computed). Need: self-entomb/discard-a-fatty payoffs that want reanimation.
- `minus-counters`: Cards that put -1/-1 counters (computed). Need: -1/-1 counter payoffs (not +1/+1 counters).
- `heroic`: Noncreature spells/Auras that target or enchant your own creature (computed). Need: heroic / 'becomes the target' payoffs.
- `energy`: Energy producers (computed). Need: energy spenders.
- `lessons`: Lesson cards (computed). Need: learn payoffs.
- `x-spells`: Spells with {X} in their cost (computed). Need: X-spell payoffs.
- `oil`: Oil-counter cards (computed). Need: oil payoffs.
- `connive`: Connive cards (computed). Need: connive payoffs.
- `planeswalkers`: Planeswalker cards (computed). Need: planeswalker payoffs.
- `second-spell`: Cheap instants/sorceries, MV 2 or less (computed). Need: second-spell-each-turn payoffs.
- `colorless-mana`: Sources of {C}: lands/rocks producing colorless, Eldrazi Spawn/Scion makers (computed). Need: cards with {C} in the cost.
- `high-toughness`: Creatures with toughness greater than power (computed). Need: Doran-style payoffs.
- `fliers`: Creatures with flying (computed). Need: flier payoffs.
- `mill`: Cards that mill (computed). Need: payoffs for cards in graveyards from milling.
- `interaction`: Wants cards that are 'interaction' (see the is-tag).
- `bounce`: Wants cards that are 'bounce' (see the is-tag).
- `tapper`: Taps a target permanent (computed).
- `opp-discard`: Effects that make the opponent discard (payoffs trigger on it or want an empty hand).
- `tap-ability`: Untap effects want creatures with tap abilities (see the is-tag).
- `attack-trigger`: Wants cards that are 'attack-trigger' (see the is-tag).
- `etb`: Flicker, self-bounce and copy effects that want permanents with enters triggers.
- `transform`: Wants cards that are 'transform' (see the is-tag).
- `crime`: Wants cards that are 'crime' (see the is-tag).
- `wincon`: Wants cards that are 'wincon' (see the is-tag).
- `steal`: Effects that take the opponent's permanents (cards that count permanents you don't own).
- `sac-outlet`: A way to sacrifice your own creatures on demand (temporary steal effects keep the creature this way).
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
- `speed`: Other speed cards (and a deck that makes the opponent lose life every turn).
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that work
- `evasion-granting`: Ways to give a creature evasion (saboteurs without evasion of their own want them).
- `saboteur`: Creatures that pay off for hitting the player (evasion-granters want them).
- `buff`: Makes your creatures bigger, for a turn or for good: pump, +1/+1 counters on another creature, anthems.
- `death-trigger`: Creatures that leave value behind when they die (sacrifice outlets want them).
- `opp-exile`: Cards that exile the opponent's cards (processors spend them).
- `proliferate`: Proliferates: adds one more of each counter already there.
- `plot`: Has Plot or cares about plotted cards. Plot cards want each other.
- `food`: Food makers (cards that sacrifice or count Foods).
- `ring`: "The Ring tempts you" cards and Ring-bearer payoffs. They want each other.
- `cast-from-exile`: Ways to play cards from exile (payoffs for casting from exile or from outside your hand).
- `sacrifice`: Fodder to sacrifice or creatures dying.
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
- `big-creatures`: Creatures with power 4 or more.
- `card-draw`: Drawing extra cards.
- `burn`: Direct damage sources.
- `multicolor`: Three or more colors in the deck.
- `lands`: Lands (always satisfied).
- `ramp`: Real ramp build-arounds only (X spells, mana sinks, cards that barely function without extra mana). Never on a card just because it is expensive.
- `legendary`: Legendary cards (legendary sorceries, legend payoffs).
- `devotion-W`: White permanents (devotion). Same for devotion-U, devotion-B, devotion-R, devotion-G.
- `devotion-U`: Permanents of that color (devotion).
- `devotion-R`: Permanents of that color (devotion).
- `devotion-G`: Permanents of that color (devotion).
- `devotion-B`: Black permanents (devotion). Same for devotion-U, devotion-B, devotion-R, devotion-G.
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Myr Moonvessel
{1} — Artifact Creature — Myr — 1/1 — common
When this creature dies, add {C}.

## Blind Creeper
{1}{B} — Creature — Zombie Beast — 3/3 — common
Whenever a player casts a spell, this creature gets -1/-1 until end of turn.

## Viashino Heretic
{2}{R} — Creature — Lizard — 1/3 — uncommon
{1}{R}, {T}: Destroy target artifact. This creature deals damage to that artifact's controller equal to the artifact's mana value.

## Mistbind Clique
{3}{U} — Creature — Faerie Wizard — 4/4 — rare
Flash
Flying
Champion a Faerie (When this enters, sacrifice it unless you exile another Faerie you control. When this leaves the battlefield, that card returns to the battlefield.)
When a Faerie is championed with this creature, tap all lands target player controls.

## Riveteers Overlook
(no cost) — Land — common
When this land enters, sacrifice it. When you do, search your library for a basic Swamp, Mountain, or Forest card, put it onto the battlefield tapped, then shuffle and you gain 1 life.

## Death Grasp
{X}{W}{B} — Sorcery — rare
Death Grasp deals X damage to any target. You gain X life.

## The Unagi of Kyoshi Island
{3}{U}{U} — Legendary Creature — Serpent — 5/5 — rare
Flash
Ward—Waterbend {4}. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}. They can tap their artifacts and creatures to help. Each one pays for {1}.)
Whenever an opponent draws their second card each turn, you draw two cards.

## Nirkana Revenant
{4}{B}{B} — Creature — Vampire Shade — 4/4 — mythic
Whenever you tap a Swamp for mana, add an additional {B}.
{B}: This creature gets +1/+1 until end of turn.

## Wormfang Behemoth
{3}{U}{U} — Creature — Nightmare Fish Beast — 5/5 — rare
When this creature enters, exile all cards from your hand.
When this creature leaves the battlefield, return the exiled cards to their owner's hand.

## Iron Man Armor
{3} — Artifact — Equipment — mythic
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+1 and has flying.
{2}: If this Equipment isn't a creature, it becomes a 0/0 Construct Hero artifact creature with flying and "This creature gets +1/+1 for each artifact you control" until end of turn.
Equip {2}

## Morgul-Knife Wound
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-0 and has "At the beginning of your upkeep, exile this creature unless you pay 2 life."

## Eiganjo Dynastorian // Replenish
{2}{W} // {3}{W} — Creature — Fox Advisor // Sorcery — 2/3 — rare
Vigilance
Whenever you attack with two or more creatures, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Return all enchantment cards from your graveyard to the battlefield.

## Lionheart Maverick
{W} — Creature — Human Knight — 1/1 — common
Vigilance
{4}{W}: This creature gets +1/+2 until end of turn.

## Spinal Centipede
{2}{B} — Creature — Insect — 3/2 — common
When this creature dies, put a +1/+1 counter on target creature you control.

## Fiendslayer Paladin
{1}{W}{W} — Creature — Human Knight — 2/2 — rare
First strike (This creature deals combat damage before creatures without first strike.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
This creature can't be the target of black or red spells your opponents control.

## Cathedral of War
(no cost) — Land — rare
This land enters tapped.
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{T}: Add {C}.

## Dire Wolf Prowler
{2}{G} — Creature — Wolf — 2/2 — common
{1}{G}: This creature gets +2/+2 and gains haste until end of turn. Activate only once each turn.

## Odylic Wraith
{3}{B} — Creature — Wraith — 2/2 — uncommon
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
Whenever this creature deals damage to a player, that player discards a card.

## Aethersphere Harvester
{3} — Artifact — Vehicle — 3/5 — rare
Flying
When this Vehicle enters, you get {E}{E} (two energy counters).
Pay {E}: This Vehicle gains lifelink until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Overgrown Arch
{1}{G} — Creature — Plant Wall — 0/4 — uncommon
Defender
{T}: You gain 1 life.
{2}, Sacrifice this creature: Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Righteous Charge
{1}{W}{W} — Sorcery — uncommon
Creatures you control get +2/+2 until end of turn.

## Trusted Pegasus
{2}{W} — Creature — Pegasus — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

## Bespoke Bō
{2}{U} — Artifact — Equipment — uncommon
When this Equipment enters, return up to one other target nonland permanent to its owner's hand.
Equipped creature gets +2/+1 and has vigilance.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Barrowgoyf
{2}{B} — Creature — Lhurgoyf — */1+* — rare
Deathtouch, lifelink
Barrowgoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
Whenever this creature deals combat damage to a player, you may mill that many cards. If you do, you may put a creature card from among them into your hand.

## Throwing Knife
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature attacks, you may sacrifice this Equipment. If you do, this Equipment deals 2 damage to any target.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Spellbinding Soprano
{1}{R} — Creature — Human Bard — 2/2 — rare
Whenever this creature attacks, instant and sorcery spells you cast this turn cost {1} less to cast.
Encore {3}{R} ({3}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Simic Ragworm
{3}{G} — Creature — Worm — 3/3 — common
{U}: Untap this creature.

## Jewel-Eyed Cobra
{2}{G} — Creature — Snake — 3/1 — common
Deathtouch
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Isao, Enlightened Bushi
{2}{G} — Legendary Creature — Human Samurai — 2/1 — rare
This spell can't be countered.
Bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)
{2}: Regenerate target Samurai.

## Archmage Ascension
{2}{U} — Enchantment — rare
At the beginning of each end step, if you drew two or more cards this turn, you may put a quest counter on this enchantment.
As long as this enchantment has six or more quest counters on it, if you would draw a card, you may instead search your library for a card, put that card into your hand, then shuffle.

## Seismic Strike
{2}{R} — Instant — common
Seismic Strike deals damage to target creature equal to the number of Mountains you control.

## Get Out
{U}{U} — Instant — uncommon
Choose one —
• Counter target creature or enchantment spell.
• Return one or two target creatures and/or enchantments you own to your hand.

## Ghalta, Primal Hunger
{10}{G}{G} — Legendary Creature — Elder Dinosaur — 12/12 — rare
This spell costs {X} less to cast, where X is the total power of creatures you control.
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

## Raging Swordtooth
{3}{R}{G} — Creature — Dinosaur — 5/5 — uncommon
Trample
When this creature enters, it deals 1 damage to each other creature.

## Vexing Sphinx
{1}{U}{U} — Creature — Sphinx — 4/4 — rare
Flying
Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this creature dies, draw a card for each age counter on it.

## Armed Assailant
{2}{B} — Creature — Human Villain — 1/3 — common
Deathtouch
As long as this creature is equipped, it gets +2/+0 and has menace. (It can't be blocked except by two or more creatures.)

## Avatar of Woe
{6}{B}{B} — Creature — Avatar — 6/5 — rare
If there are ten or more creature cards total in all graveyards, this spell costs {6} less to cast.
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{T}: Destroy target creature. It can't be regenerated.

## Double Cleave
{1}{R/W} — Instant — common
Target creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Workshop Warchief
{3}{G}{G} — Creature — Rhino Warrior — 5/3 — rare
Trample
When this creature enters, you gain 3 life.
When this creature dies, create a 4/4 green Rhino Warrior creature token.
Blitz {4}{G}{G} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Akki Lavarunner // Tok-Tok, Volcano Born
{3}{R} — Creature — Goblin Warrior // Legendary Creature — Goblin Shaman — 1/1 — rare
Haste
Whenever this creature deals damage to an opponent, flip it. // Protection from red
If a red source would deal damage to a player, it deals that much damage plus 1 to that player instead.

## Duelists' Convocation International
{2}{U} — Enchantment — rare
When Duelists' Convocation International enters the battlefield, choose a 10-digit number at random and write it down.
Whenever you play a land or cast a spell, if it shares a mana value with one or more uncrossed digits in the chosen number, cross out one of those digits and draw a card. Then if all ten digits are crossed out, you win the game.

## Ridgeline Rager
{2}{R} — Creature — Beast — 1/2 — common
{R}: This creature gets +1/+0 until end of turn.

## Dusk Legion Duelist
{1}{W} — Creature — Vampire Soldier — 2/2 — rare
Vigilance
Whenever one or more +1/+1 counters are put on this creature, draw a card. This ability triggers only once each turn.

## Crystallization
{G/U}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
When enchanted creature becomes the target of a spell or ability, exile that creature.

## Mordenkainen
{4}{U}{U} — Legendary Planeswalker — Mordenkainen — mythic
+2: Draw two cards, then put a card from your hand on the bottom of your library.
−2: Create a blue Dog Illusion creature token with "This token's power and toughness are each equal to twice the number of cards in your hand."
−10: Exchange your hand and library, then shuffle. You get an emblem with "You have no maximum hand size."

## Pillar of Flame
{R} — Sorcery — common
Pillar of Flame deals 2 damage to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Naya Charm
{R}{G}{W} — Instant — uncommon
Choose one —
• Naya Charm deals 3 damage to target creature.
• Return target card from a graveyard to its owner's hand.
• Tap all creatures target player controls.

## Headless Specter
{1}{B}{B} — Creature — Specter — 2/2 — common
Flying
Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards a card at random.

## Geist-Fueled Scarecrow
{4} — Artifact Creature — Scarecrow — 4/4 — uncommon
Creature spells you cast cost {1} more to cast.

## Yuffie, Materia Hunter
{2}{R} — Legendary Creature — Human Ninja — 3/3 — rare
Ninjutsu {1}{R} ({1}{R}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
When Yuffie enters, gain control of target noncreature artifact for as long as you control Yuffie. Then you may attach an Equipment you control to Yuffie.

## Watertrap Weaver
{2}{U} — Creature — Merfolk Wizard — 2/2 — common
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Rushing River
{2}{U} — Instant — common
Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

## Zulaport Enforcer
{B} — Creature — Human Warrior — 1/1 — common
Level up {4} ({4}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-2
3/3
LEVEL 3+
5/5
This creature can't be blocked except by black creatures.

## Zhur-Taa Ancient
{3}{R}{G} — Creature — Beast — 7/5 — rare
Whenever a player taps a land for mana, that player adds one mana of any type that land produced.

## Invasion of Tolvada // The Broken Sky
{3}{W}{B} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, return target nonbattle permanent card from your graveyard to the battlefield. // Creature tokens you control get +1/+0 and have lifelink.
At the beginning of your end step, create a 1/1 white and black Spirit creature token with flying.

## Hate Mirage
{3}{R} — Sorcery — uncommon
Choose up to two target creatures you don't control. For each of those creatures, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

## Diviner of Mist
{4}{U} — Creature — Dragon — 4/5 — rare
Flying
Whenever this creature attacks, mill four cards. You may cast an instant or sorcery spell from your graveyard with mana value 4 or less without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Evereth, Viceroy of Plunder
{2}{B} — Legendary Creature — Vampire Soldier — 2/2 — rare
Flying
Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

## Hammer Mage
{1}{R} — Creature — Human Spellshaper — 1/1 — uncommon
{X}{R}, {T}, Discard a card: Destroy all artifacts with mana value X or less.

## Adventurous Impulse
{G} — Sorcery — common
Look at the top three cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Retreat to Emeria
{3}{W} — Enchantment — uncommon
Landfall — Whenever a land you control enters, choose one —
• Create a 1/1 white Kor Ally creature token.
• Creatures you control get +1/+1 until end of turn.

## Raff Capashen, Ship's Mage
{2}{W}{U} — Legendary Creature — Human Wizard — 3/3 — uncommon
Flash
Flying
You may cast historic spells as though they had flash. (Artifacts, legendaries, and Sagas are historic.)

## The Darkhold
{1}{B}{B} — Legendary Artifact — Book — mythic
{T}: Put a sin counter on The Darkhold. Draw a card for each sin counter on it, then you lose 1 life for each card in your hand.
{6}{B}{B}, {T}: Each player's life total becomes the lowest life total among all players. Activate only as a sorcery.

## Thornscape Familiar
{1}{G} — Creature — Insect — 2/1 — common
Red spells and white spells you cast cost {1} less to cast.

## Quest for the Goblin Lord
{R} — Enchantment — uncommon
Whenever a Goblin you control enters, you may put a quest counter on this enchantment.
As long as this enchantment has five or more quest counters on it, creatures you control get +2/+0.

## Emblem of the Warmind
{1}{R} — Enchantment — Aura — uncommon
Enchant creature you control
Creatures you control have haste.

## Gideon, Ally of Zendikar
{2}{W}{W} — Legendary Planeswalker — Gideon — mythic
+1: Until end of turn, Gideon becomes a 5/5 Human Soldier Ally creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
0: Create a 2/2 white Knight Ally creature token.
−4: You get an emblem with "Creatures you control get +1/+1."

## Dreamwinder
{3}{U} — Creature — Serpent — 4/3 — common
This creature can't attack unless defending player controls an Island.
{U}, Sacrifice an Island: Target land becomes an Island until end of turn.

## Decree of Justice
{X}{X}{2}{W}{W} — Sorcery — uncommon
Create X 4/4 white Angel creature tokens with flying.
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)
When you cycle this card, you may pay {X}. If you do, create X 1/1 white Soldier creature tokens.

## Chameleon Spirit
{3}{U} — Creature — Illusion Spirit — */* — uncommon
As this creature enters, choose a color.
Chameleon Spirit's power and toughness are each equal to the number of permanents of the chosen color your opponents control.

## Congregation at Dawn
{G}{G}{W} — Instant — uncommon
Search your library for up to three creature cards, reveal them, then shuffle and put those cards on top in any order.

## Ribtruss Roaster
{4}{G} — Creature — Troll Druid — 3/3 — rare
Devour 1 (As this creature enters, you may sacrifice any number of creatures. This creature enters with that many +1/+1 counters on it.)
At the beginning of your end step, create a number of 1/1 black and green Pest creature tokens equal to the number of +1/+1 counters on this creature. They have "When this token dies, you gain 1 life."

## Dominus of Fealty
{U/R}{U/R}{U/R}{U/R}{U/R} — Creature — Spirit Avatar — 4/4 — rare
Flying
At the beginning of your upkeep, you may gain control of target permanent until end of turn. If you do, untap it and it gains haste until end of turn.

## Dark Revenant
{3}{B} — Creature — Spirit — 2/2 — uncommon
Flying
When this creature dies, put it on top of its owner's library.

## Mana Tithe
{W} — Instant — common
Counter target spell unless its controller pays {1}.

## Waves of Aggression
{3}{R/W}{R/W} — Sorcery — rare
Untap all creatures that attacked this turn. After this main phase, there is an additional combat phase followed by an additional main phase.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Sage Owl
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, look at the top four cards of your library, then put them back in any order.

## Emrakul's Evangel
{2}{G} — Creature — Human Horror — 3/2 — rare
{T}, Sacrifice this creature and any number of other non-Eldrazi creatures: Create a 3/2 colorless Eldrazi Horror creature token for each creature sacrificed this way.

## Dusk Urchins
{2}{B} — Creature — Ouphe — 4/3 — rare
Whenever this creature attacks or blocks, put a -1/-1 counter on it.
When this creature dies, draw a card for each -1/-1 counter on it.

## Diabolic Tutor
{2}{B}{B} — Sorcery — uncommon
Search your library for a card, put that card into your hand, then shuffle.

## Refurbished Familiar
{3}{B} — Artifact Creature — Zombie Rat — 2/1 — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
When this creature enters, each opponent discards a card. For each opponent who can't, you draw a card.

## Sky Swallower
{3}{U}{U} — Creature — Leviathan — 8/8 — rare
Flying
When this creature enters, target opponent gains control of all other permanents you control.

## Hellkite Charger
{4}{R}{R} — Creature — Dragon — 5/5 — rare
Flying, haste
Whenever this creature attacks, you may pay {5}{R}{R}. If you do, untap all attacking creatures and after this phase, there is an additional combat phase.

## Wolfbriar Elemental
{2}{G}{G} — Creature — Elemental — 4/4 — rare
Multikicker {G} (You may pay an additional {G} any number of times as you cast this spell.)
When this creature enters, create a 2/2 green Wolf creature token for each time it was kicked.

## Fiddlehead Kami
{4}{G} — Creature — Spirit — 3/3 — common
Whenever you cast a Spirit or Arcane spell, regenerate this creature.

## Goryo's Vengeance
{1}{B} — Instant — Arcane — rare
Return target legendary creature card from your graveyard to the battlefield. That creature gains haste. Exile it at the beginning of the next end step.
Splice onto Arcane {2}{B} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Eyeblight's Ending
{2}{B} — Kindred Instant — Elf — common
Destroy target non-Elf creature.

## Helpful Hunter
{1}{W} — Creature — Cat — 1/1 — common
When this creature enters, draw a card.

## Traveling Chocobo
{2}{G} — Creature — Bird — 3/2 — mythic
You may look at the top card of your library any time.
You may play lands and cast Bird spells from the top of your library.
If a land or Bird you control entering the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Bramble Creeper
{4}{G} — Creature — Elemental — 0/3 — common
Whenever this creature attacks, it gets +5/+0 until end of turn.

## Sky-Eel School
{3}{U}{U} — Creature — Fish — 3/3 — common
Flying
When this creature enters, draw a card, then discard a card.

## Rod of Absorption
{2}{U} — Artifact — rare
Whenever a player casts an instant or sorcery spell, exile it instead of putting it into a graveyard as it resolves.
{X}, {T}, Sacrifice this artifact: You may cast any number of spells from among cards exiled with this artifact with total mana value X or less without paying their mana costs.

## Narset Transcendent
{2}{W}{U} — Legendary Planeswalker — Narset — mythic
+1: Look at the top card of your library. If it's a noncreature, nonland card, you may reveal it and put it into your hand.
−2: When you next cast an instant or sorcery spell from your hand this turn, it gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)
−9: You get an emblem with "Your opponents can't cast noncreature spells."

## Dependable Quinjet
{3} — Artifact — Vehicle — 3/3 — common
Flying
{T}: Add one mana of any color.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

## Lagomos, Hand of Hatred
{1}{B}{R} — Legendary Creature — Human Shaman — 1/3 — uncommon
At the beginning of combat on your turn, create a 2/1 red Elemental creature token with trample and haste. Sacrifice it at the beginning of the next end step.
{T}: Search your library for a card, put it into your hand, then shuffle. Activate only if five or more creatures died this turn.

## Orcish Hellraiser
{1}{R} — Creature — Orc Warrior — 3/2 — common
Echo {R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature dies, it deals 2 damage to target player or planeswalker.

## Anointer Priest
{1}{W} — Creature — Human Cleric — 1/3 — common
Whenever a creature token you control enters, you gain 1 life.
Embalm {3}{W} ({3}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Human Cleric with no mana cost. Embalm only as a sorcery.)

## Phantom Wurm
{4}{G}{G} — Creature — Wurm Spirit — 2/0 — uncommon
This creature enters with four +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## Arni, Renowned Champion
{3}{R} — Legendary Creature — Human Berserker — 1/5 — uncommon
Trample
Whenever another creature you control enters, Arni gets +X/+0 until end of turn, where X is that creature's power.

## Quag Vampires
{B} — Creature — Vampire Rogue — 1/1 — common
Multikicker {1}{B} (You may pay an additional {1}{B} any number of times as you cast this spell.)
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
This creature enters with a +1/+1 counter on it for each time it was kicked.

## Hexing Squelcher
{1}{R} — Creature — Goblin Sorcerer — 2/2 — rare
This spell can't be countered.
Ward—Pay 2 life.
Spells you control can't be countered.
Other creatures you control have "Ward—Pay 2 life."

## Smoldering Egg // Ashmouth Dragon
{1}{R} — Creature — Dragon Egg // Creature — Dragon — 0/4 — rare
Defender
Whenever you cast an instant or sorcery spell, put a number of ember counters on this creature equal to the amount of mana spent to cast that spell. Then if this creature has seven or more ember counters on it, remove them and transform this creature. // Flying
Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.

## Borg Incursion
{2}{W} — Instant — rare
Create two 1/1 colorless Borg artifact creature tokens, then artifact creatures you control gain protection from the color of your choice until end of turn. (They can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that color.)

## Clamavus
{4}{G} — Creature — Human Tyranid Artificer — 3/3 — rare
Proclamator Hailer — Each creature you control gets +1/+1 for each +1/+1 counter on it.

## Grim Bauble
{B} — Artifact — common
When this artifact enters, target creature an opponent controls gets -2/-2 until end of turn.
{2}{B}, {T}, Sacrifice this artifact: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Vigil for the Lost
{3}{W} — Enchantment — uncommon
Whenever a creature you control dies, you may pay {X}. If you do, you gain X life.

## Filth
{3}{B} — Creature — Incarnation — 2/2 — uncommon
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
As long as this card is in your graveyard and you control a Swamp, creatures you control have swampwalk.

## Voracious Tome-Skimmer
{U/B}{U/B}{U/B} — Creature — Faerie Rogue — 2/3 — uncommon
Flying
Whenever you cast a spell during an opponent's turn, you may pay 1 life. If you do, draw a card.

## Storm Fleet Sprinter
{1}{U}{R} — Creature — Human Pirate — 2/2 — uncommon
Haste
This creature can't be blocked.

## Vengeance
{3}{W} — Sorcery — uncommon
Destroy target tapped creature.

## Splinter Twin
{2}{R}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{T}: Create a token that's a copy of this creature, except it has haste. Exile that token at the beginning of the next end step."

## Herald of the Pantheon
{1}{G} — Creature — Centaur Shaman — 2/2 — rare
Enchantment spells you cast cost {1} less to cast.
Whenever you cast an enchantment spell, you gain 1 life.

## Aether Tradewinds
{2}{U} — Instant — common
Return target permanent you control and target permanent you don't control to their owners' hands.

## Momentous Fall
{2}{G}{G} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature.
You draw cards equal to the sacrificed creature's power, then you gain life equal to its toughness.

## Terminate
{B}{R} — Instant — common
Destroy target creature. It can't be regenerated.

## Treasure Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may search your library for an artifact card with mana value 6 or greater, reveal it, put it into your hand, then shuffle.

## Cacophony Scamp
{R} — Creature — Phyrexian Goblin Warrior — 1/1 — uncommon
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
When this creature dies, it deals damage equal to its power to any target.

## Bog Naughty
{3}{B}{B} — Creature — Faerie — 3/3 — uncommon
Flying
{2}{B}, Sacrifice a Food: Target creature gets -3/-3 until end of turn.

## Primeval Bounty
{5}{G} — Enchantment — mythic
Whenever you cast a creature spell, create a 3/3 green Beast creature token.
Whenever you cast a noncreature spell, put three +1/+1 counters on target creature you control.
Landfall — Whenever a land you control enters, you gain 3 life.

## Medusa, Inhuman Queen
{2}{G} — Legendary Creature — Inhuman Noble Hero — 2/2 — rare
Reach, vigilance
Whenever a player casts a noncreature spell, put a +1/+1 counter on Medusa.

## Sunlance
{W} — Sorcery — common
Sunlance deals 3 damage to target nonwhite creature.

## Palantír of Orthanc
{3} — Legendary Artifact — mythic
At the beginning of your end step, put an influence counter on Palantír of Orthanc and scry 2. Then target opponent may have you draw a card. If that player doesn't, you mill X cards, where X is the number of influence counters on Palantír of Orthanc, and that player loses life equal to the total mana value of those cards.

## Junktroller
{4} — Artifact Creature — Golem — 0/6 — uncommon
Defender
{T}: Put target card from a graveyard on the bottom of its owner's library.

## Indoraptor, the Perfect Hybrid
{1}{B/G}{R} — Legendary Creature — Dinosaur Mutant — 3/1 — rare
Bloodthirst X (This creature enters with X +1/+1 counters on it, where X is the damage dealt to your opponents this turn.)
Menace
Enrage — Whenever Indoraptor is dealt damage, choose an opponent at random. Indoraptor deals damage equal to its power to that player unless they sacrifice a nontoken creature of their choice.

## Dwarven Mattock
{2} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target Dwarf you control.
Equipped creature gets +2/+2 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Hinterland Hermit // Hinterland Scourge
{1}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/1 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // This creature must be blocked if able.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Veiled Sentry
{U} — Enchantment — uncommon
When an opponent casts a spell, if this permanent is an enchantment, it becomes an Illusion creature with power and toughness each equal to that spell's mana value.

## Leonin Warleader
{2}{W}{W} — Creature — Cat Soldier — 4/4 — rare
Whenever this creature attacks, create two 1/1 white Cat creature tokens with lifelink that are tapped and attacking.

## Viashino Lashclaw
{1}{R} — Creature — Lizard Warrior — 2/2 — common
{T}, Discard a card: Creatures you control gain haste until end of turn.

## Esperzoa
{2}{U} — Artifact Creature — Jellyfish — 4/3 — uncommon
Flying
At the beginning of your upkeep, return an artifact you control to its owner's hand.

## Rage Thrower
{5}{R} — Creature — Human Shaman — 4/2 — uncommon
Whenever another creature dies, this creature deals 2 damage to target player or planeswalker.

## Akroma, Angel of Fury
{5}{R}{R}{R} — Legendary Creature — Angel — 6/6 — mythic
This spell can't be countered.
Flying, trample, protection from white and from blue
{R}: Akroma gets +1/+0 until end of turn.
Morph {3}{R}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn her face up any time for her morph cost.)

## Anticipate
{1}{U} — Instant — common
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Blessed Respite
{1}{G} — Instant — uncommon
Target player shuffles their graveyard into their library. Prevent all combat damage that would be dealt this turn.

## Burning-Tree Vandal
{2}{R} — Creature — Human Rogue — 2/1 — common
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Whenever this creature attacks, you may discard a card. If you do, draw a card.

## Order of the Golden Cricket
{1}{W} — Creature — Kithkin Knight — 2/2 — common
Whenever this creature attacks, you may pay {W}. If you do, it gains flying until end of turn.

## Samite Ministration
{1}{W} — Instant — uncommon
Prevent all damage that would be dealt to you this turn by a source of your choice. Whenever damage from a black or red source is prevented this way this turn, you gain that much life.

## Prismatic Boon
{X}{W}{U} — Instant — uncommon
Choose a color. X target creatures gain protection from the chosen color until end of turn.

## The War Doctor
{2}{R}{W} — Legendary Creature — Time Lord Doctor — 3/5 — rare
Whenever one or more other permanents phase out and whenever one or more other cards are put into exile from anywhere, put a time counter on The War Doctor.
Whenever The War Doctor attacks, it deals damage equal to the number of time counters on it to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Auriok Champion
{W}{W} — Creature — Human Cleric — 1/1 — rare
Protection from black and from red
Whenever another creature enters, you may gain 1 life.

## Cult Conscript
{B} — Creature — Skeleton Warrior — 2/1 — uncommon
This creature enters tapped.
{1}{B}: Return this card from your graveyard to the battlefield. Activate only if a non-Skeleton creature died under your control this turn.

## Grey Knight Paragon
{4}{W} — Creature — Astartes Knight — 4/4 — uncommon
Flash
Rites of Banishment — When this creature enters, destroy target attacking creature. If that creature is a Demon, exile it instead.

## Disturbing Mirth
{B}{R} — Enchantment — uncommon
When this enchantment enters, you may sacrifice another enchantment or creature. If you do, draw two cards.
When you sacrifice this enchantment, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Resounding Roar
{1}{G} — Instant — common
Target creature gets +3/+3 until end of turn.
Cycling {5}{R}{G}{W} ({5}{R}{G}{W}, Discard this card: Draw a card.)
When you cycle this card, target creature gets +6/+6 until end of turn.

## Galvanic Blast
{R} — Instant — uncommon
Galvanic Blast deals 2 damage to any target.
Metalcraft — Galvanic Blast deals 4 damage instead if you control three or more artifacts.

## Skyboon Evangelist
{4}{W} — Creature — Bird Advisor — 3/3 — rare
Flying
When this creature enters, support 6. (Put a +1/+1 counter on each of up to six other target creatures.)
Whenever a creature with a counter on it attacks one of your opponents, that creature gains flying until end of turn.

## Military Discipline
{W} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains first strike until end of turn.
Enchanted creature gets +1/+0.

## Mathise, Surge Channeler
{2}{U} — Legendary Creature — Human Elf Shaman Sorcerer — 1/1 — rare
Whenever you cast an instant or sorcery spell with mana value 3 or greater, roll a d20.
1-9 | Each player draws a card.
10-19 | You draw a card.
20 | Copy that spell. You may choose new targets for the copy.

## Bear Trap
{1} — Artifact — common
Flash
{3}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

## Magda, Brazen Outlaw
{1}{R} — Legendary Creature — Dwarf Berserker — 2/1 — rare
Other Dwarves you control get +1/+0.
Whenever a Dwarf you control becomes tapped, create a Treasure token.
Sacrifice five Treasures: Search your library for an artifact or Dragon card, put that card onto the battlefield, then shuffle.

## Fix What's Broken
{2}{W}{B} — Sorcery — rare
As an additional cost to cast this spell, pay X life.
Return each artifact and creature card with mana value X from your graveyard to the battlefield.

## Desynchronization
{2}{U}{U} — Instant — rare
Return each nonland permanent that's not historic to its owner's hand. (Artifacts, legendaries, and Sagas are historic.)

## Archers' Parapet
{1}{G} — Creature — Wall — 0/5 — common
Defender
{1}{B}, {T}: Each opponent loses 1 life.

## Swampbenders
{4}{G}{G} — Creature — Human Druid Ally — */* — rare
Swampbenders's power and toughness are each equal to the number of Swamps on the battlefield.
Lands you control are Swamps in addition to their other types.

## Increasing Savagery
{2}{G}{G} — Sorcery — rare
Put five +1/+1 counters on target creature. If this spell was cast from a graveyard, put ten +1/+1 counters on that creature instead.
Flashback {5}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Glorious Sunrise
{3}{G}{G} — Enchantment — rare
At the beginning of combat on your turn, choose one —
• Creatures you control get +1/+1 and gain trample until end of turn.
• Target land gains "{T}: Add {G}{G}{G}" until end of turn.
• Draw a card if you control a creature with power 3 or greater.
• You gain 3 life.

## Eye of Ojer Taq // Apex Observatory
{3} — Artifact // Artifact — mythic
{T}: Add one mana of any color.
Craft with two that share a card type {6} ({6}, Exile this artifact, Exile the two from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // This artifact enters tapped. As it enters, choose a card type shared among two exiled cards used to craft it.
{T}: The next spell you cast this turn of the chosen type can be cast without paying its mana cost.

## Order of Midnight // Alter Fate
{1}{B} // {1}{B} — Creature — Human Knight // Sorcery — Adventure — 2/2 — uncommon
Flying
This creature can't block. // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the creature later from exile.)

## Alabaster Mage
{1}{W} — Creature — Human Wizard — 2/1 — common
{1}{W}: Target creature you control gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Dukhara Scavenger
{5}{B} — Creature — Crocodile — 4/6 — common
When this creature enters, you may put target artifact or creature card from your graveyard on top of your library.

## City of Death
{2}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after VI.)
I — Create a Treasure token.
II, III, IV, V, VI — Create a token that's a copy of target non-Saga token you control.

## Brain Pry
{1}{B} — Sorcery — uncommon
Choose a nonland card name. Target player reveals their hand. That player discards a card with that name. If they can't, you draw a card.

## Stoneshaker Shaman
{2}{R} — Creature — Human Shaman — 1/1 — uncommon
At the beginning of each player's end step, that player sacrifices an untapped land of their choice.

## Mr. Spock, Science Officer
{2}{U}{U} — Legendary Creature — Vulcan Human Scientist — 2/4 — mythic
If you would draw a card, draw two cards instead.

## Chittering Harvester
{5}{B} — Creature — Nightmare — 4/6 — uncommon
Mutate {4}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, each opponent sacrifices a creature of their choice.

## Oubliette
{1}{B}{B} — Enchantment — uncommon
When this enchantment enters, target creature phases out until this enchantment leaves the battlefield. Tap that creature as it phases in this way. (Auras and Equipment phase out with it. While permanents are phased out, they're treated as though they don't exist.)

## Krosan Verge
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Search your library for a Forest card and a Plains card, put them onto the battlefield tapped, then shuffle.

## Crooked Scales
{4} — Artifact — rare
{4}, {T}: Flip a coin. If you win the flip, destroy target creature an opponent controls. If you lose the flip, destroy target creature you control unless you pay {3} and repeat this process.

## Departed Deckhand
{1}{U} — Creature — Spirit Pirate — 2/2 — uncommon
When this creature becomes the target of a spell, sacrifice it.
This creature can't be blocked except by Spirits.
{3}{U}: Another target creature you control can't be blocked this turn except by Spirits.

## Wolf Strike
{2}{G} — Instant — common
Target creature you control gets +2/+0 until end of turn if it's night. Then it deals damage equal to its power to target creature you don't control.

## Winter, Misanthropic Guide
{1}{B}{R}{G} — Legendary Creature — Human Warlock — 3/4 — rare
Ward {2}
At the beginning of your upkeep, each player draws two cards.
Delirium — As long as there are four or more card types among cards in your graveyard, each opponent's maximum hand size is equal to seven minus the number of those card types.

## Vintara Snapper
{G}{G} — Creature — Turtle — 2/2 — uncommon
This creature has shroud as long as you control no untapped lands. (It can't be the target of spells or abilities.)

## Join the Maestros
{4}{B} — Sorcery — common
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell.)
Create a 4/3 black Ogre Warrior creature token.

## To the Slaughter
{2}{B} — Instant — rare
Target player sacrifices a creature or planeswalker of their choice.
Delirium — If there are four or more card types among cards in your graveyard, instead that player sacrifices a creature and a planeswalker of their choice.

## Iona, Shield of Emeria
{6}{W}{W}{W} — Legendary Creature — Angel — 7/7 — mythic
Flying
As Iona enters, choose a color.
Your opponents can't cast spells of the chosen color.

## Craven Knight
{1}{B} — Creature — Human Knight — 2/2 — common
This creature can't block.

## Samut, Hazoret's Champion
{1}{R} — Legendary Creature — Human Warrior Cleric — 2/2 — rare
Creatures you control have haste.

## Vivien Reid
{3}{G}{G} — Legendary Planeswalker — Vivien — mythic
+1: Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
−3: Destroy target artifact, enchantment, or creature with flying.
−8: You get an emblem with "Creatures you control get +2/+2 and have vigilance, trample, and indestructible."

## Vodalian Arcanist
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {C}. Spend this mana only to cast an instant or sorcery spell.

## Kogla and Yidaro
{2}{R}{R}{G}{G} — Legendary Creature — Ape Dinosaur Turtle — 7/7 — rare
When Kogla and Yidaro enters, choose one —
• It gains trample and haste until end of turn.
• It fights target creature you don't control.
{2}{R}{G}, Discard this card: Destroy up to one target artifact or enchantment. Shuffle this card into your library from your graveyard, then draw a card.

## Wail of the Forgotten
{U}{B} — Sorcery — rare
Descend 8 — Choose one. If there are eight or more permanent cards in your graveyard as you cast this spell, choose one or more instead.
• Return target nonland permanent to its owner's hand.
• Target opponent discards a card.
• Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Words of Wisdom
{1}{U} — Instant — common
You draw two cards, then each other player draws a card.

## Gremlin Tamer
{W}{U} — Creature — Human Scout — 2/2 — uncommon
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, create a 1/1 red Gremlin creature token.

## Karplusan Hound
{3}{R} — Creature — Dog — 3/3 — uncommon
Whenever this creature attacks, if you control a Chandra planeswalker, this creature deals 2 damage to any target.

## Xathrid Demon
{3}{B}{B}{B} — Creature — Demon — 7/7 — mythic
Flying, trample
At the beginning of your upkeep, sacrifice a creature other than this creature, then each opponent loses life equal to the sacrificed creature's power. If you can't sacrifice a creature, tap this creature and you lose 7 life.

## Microscope
{2} — Artifact — rare
{T}: Surveil 1.
{T}: Target permanent card in a graveyard becomes a 0/0 black Germ creature in addition to its other colors and types until end of turn. (This effect ends if it leaves the graveyard.)

## Board the Weatherlight
{1}{W} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal a historic card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. (Artifacts, legendaries, and Sagas are historic.)

## Malamet Scythe
{2}{G} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+2.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Reckless Pyrosurfer
{1}{R} — Creature — Human Scout — 2/2 — uncommon
Haste
Landfall — Whenever a land you control enters, this creature gains battle cry until end of turn. (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn. Each instance of battle cry triggers separately.)

## Stimulus Package
{2}{R}{G} — Enchantment — uncommon
When this enchantment enters, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
Sacrifice a Treasure: Create a 1/1 green and white Citizen creature token.

## Tributary Instructor
{3}{G} — Creature — Merfolk Shaman — 4/4 — rare
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Unscrupulous Agent
{1}{B} — Creature — Elf Detective — 1/1 — common
When this creature enters, target opponent exiles a card from their hand.

## Borderland Ranger
{2}{G} — Creature — Human Scout Ranger — 2/2 — common
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Kami of Fire's Roar
{3}{R} — Creature — Spirit — 2/3 — common
Whenever you cast a Spirit or Arcane spell, target creature can't block this turn.

## Pulse of the Forge
{1}{R}{R} — Instant — rare
Pulse of the Forge deals 4 damage to target player or planeswalker. Then if that player or that planeswalker's controller has more life than you, return Pulse of the Forge to its owner's hand.

## Woe Strider
{2}{B} — Creature — Horror — 3/2 — rare
When this creature enters, create a 0/1 white Goat creature token.
Sacrifice another creature: Scry 1.
Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with two +1/+1 counters on it.

## Primal Adversary
{2}{G} — Creature — Wolf — 4/3 — mythic
Trample
When this creature enters, you may pay {1}{G} any number of times. When you pay this cost one or more times, put that many +1/+1 counters on this creature, then up to that many target lands you control become 3/3 Wolf creatures with haste that are still lands.

## Hourglass of the Lost
{2}{W} — Artifact — rare
{T}: Add {W}. Put a time counter on this artifact.
{T}, Remove X time counters from this artifact and exile it: Return each nonland permanent card with mana value X from your graveyard to the battlefield. Activate only as a sorcery.

## Price of Loyalty
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If mana from a Treasure was spent to cast this spell, that creature gets +2/+0 until end of turn.

## Deep Forest Hermit
{3}{G}{G} — Creature — Elf Druid — 1/1 — rare
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature enters, create four 1/1 green Squirrel creature tokens.
Squirrels you control get +1/+1.

## Wiretapping
{4}{U} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
Whenever you draw your first card during each of your draw steps, draw a card. Then if you have nine or more cards in hand, you may play the exiled card without paying its mana cost.

## Tectonic Instability
{2}{R} — Enchantment — rare
Whenever a land enters, tap all lands its controller controls.

## Venom, Evil Unleashed
{4}{B} — Legendary Creature — Symbiote Villain — 4/5 — common
Deathtouch
{2}{B}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. It gains deathtouch until end of turn. Activate only as a sorcery.

## The Wedding of River Song
{2}{W} — Sorcery — rare
Draw two cards, then you may exile a nonland card from your hand with a number of time counters on it equal to its mana value. Then target opponent does the same. Cards exiled this way that don't have suspend gain suspend.
Time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)

## Xun Yu, Wei Advisor
{1}{B}{B} — Legendary Creature — Human Advisor — 1/1 — rare
{T}: Target creature you control gets +2/+0 until end of turn. Activate only during your turn, before attackers are declared.

## Lifespark Spellbomb
{1} — Artifact — common
{G}, Sacrifice this artifact: Until end of turn, target land becomes a 3/3 creature that's still a land.
{1}, Sacrifice this artifact: Draw a card.

## Radiant Purge
{1}{W} — Instant — rare
Exile target multicolored creature or multicolored enchantment.

## Smoke Spirits' Aid
{X}{R} — Sorcery — rare
For each of up to X target creatures, create a red Aura enchantment token named Smoke Blessing attached to that creature. Those tokens have enchant creature and "When enchanted creature dies, it deals 1 damage to its controller and you create a Treasure token."

## Mind Raker
{3}{B} — Creature — Eldrazi Processor — 3/3 — common
Devoid (This card has no color.)
When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, each opponent discards a card.

## Yes Man, Personal Securitron
{2}{W} — Legendary Artifact Creature — Robot — 2/2 — rare
{T}: Target opponent gains control of Yes Man. When they do, you draw two cards and put a quest counter on Yes Man. Activate only during your turn.
Wild Card — When Yes Man leaves the battlefield, its owner creates a tapped 1/1 white Soldier creature token for each quest counter on it.

## Hush
{3}{G} — Sorcery — common
Destroy all enchantments.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Beasts of Bogardan
{4}{R} — Creature — Beast — 3/3 — uncommon
Protection from red
This creature gets +1/+1 as long as an opponent controls a nontoken white permanent.

## Feral Appetite
{2}{G} — Enchantment — rare
Attacking Pests you control get +1/+0 and have deathtouch.
{1}{G}: Exile target card from a graveyard. If a creature card is exiled this way, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Syphon Mind
{3}{B} — Sorcery — common
Each other player discards a card. You draw a card for each card discarded this way.

## Sword of Truth and Justice
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from white and from blue.
Whenever equipped creature deals combat damage to a player, put a +1/+1 counter on a creature you control, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Equip {2}

## Sickbay
{5} — Artifact — uncommon
Whenever a creature you control enters, you gain 1 life.
At the beginning of combat on your turn, put X +1/+1 counters on target creature you control, where X is one plus the amount of life you gained this turn.

## Blood for Bones
{3}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Return a creature card from your graveyard to the battlefield, then return another creature card from your graveyard to your hand.

## Novablast Wurm
{3}{G}{G}{W}{W} — Creature — Wurm — 7/7 — mythic
Whenever this creature attacks, destroy all other creatures.

## Pride of the Perfect
{3}{B} — Enchantment — uncommon
Elves you control get +2/+0.

## Dementia Sliver
{3}{U}{B} — Creature — Sliver — 3/3 — uncommon
All Slivers have "{T}: Choose a card name. Target opponent reveals a card at random from their hand. If that card has the chosen name, that player discards it. Activate only during your turn."

## Release the Gremlins
{X}{X}{R} — Sorcery — rare
Destroy X target artifacts. Create X 2/2 red Gremlin creature tokens.

## Teleportation Circle
{3}{W} — Enchantment — rare
At the beginning of your end step, exile up to one target artifact or creature you control, then return that card to the battlefield under its owner's control.

## Port of Karfell
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U}.
{3}{U}{B}{B}, {T}, Sacrifice this land: Mill four cards, then return a creature card from your graveyard to the battlefield tapped. (To mill a card, put the top card of your library into your graveyard.)

## Nature's Spiral
{1}{G} — Sorcery — uncommon
Return target permanent card from your graveyard to your hand.

## Pia's Revolution
{2}{R} — Enchantment — rare
Whenever a nontoken artifact is put into your graveyard from the battlefield, return that card to your hand unless target opponent has this enchantment deal 3 damage to them.

## Doomsday Confluence
{X}{X}{B} — Sorcery — rare
Choose X. You may choose the same mode more than once.
• Each player sacrifices a nonartifact creature of their choice.
• Create a 3/3 black Dalek artifact creature token with menace.
• Each opponent discards a card.

## Sunshower Druid
{G} — Creature — Frog Druid — 0/2 — common
When this creature enters, put a +1/+1 counter on target creature and you gain 1 life.

## Cosmogrand Zenith
{2}{W} — Creature — Human Soldier — 2/4 — mythic
Whenever you cast your second spell each turn, choose one —
• Create two 1/1 white Human Soldier creature tokens.
• Put a +1/+1 counter on each creature you control.

## Cybernetic Specialist
{2} — Artifact Creature — Human Scientist — 2/1 — common
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{1}, {T}: Put target card from your graveyard on the bottom of your library.

## Guiding Voice
{W} — Sorcery — common
Put a +1/+1 counter on target creature.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Cyberman Patrol
{2} — Artifact Creature — Cyberman — 2/2 — uncommon
Artifact creatures you control have afflict 3. (Whenever a creature with afflict 3 becomes blocked, defending player loses 3 life.)

## Feather of Flight
{1}{W} — Enchantment — Aura — uncommon
Flash
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +1/+0 and has flying.

## Portent Tracker
{1}{G} — Creature — Satyr Scout — 1/1 — common
{T}: Untap target land.
{T}: Choose target battle. If an opponent protects it, remove a defense counter from it. Otherwise, put a defense counter on it. Activate only as a sorcery.

## Imperial Recovery Unit
{2}{W} — Artifact — Vehicle — 3/4 — uncommon
Whenever this Vehicle attacks, return target creature or Vehicle card with mana value 2 or less from your graveyard to your hand.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Glamerdye
{1}{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one color word with another.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Gatewatch Beacon
{2}{W} — Artifact — rare
This artifact enters with three loyalty counters on it.
{T}: Add {W}.
Whenever a planeswalker you control enters, if this artifact has loyalty counters on it, you may move a loyalty counter from this artifact onto that planeswalker.

## Wilfred Mott
{3}{W} — Legendary Creature — Human Soldier — 2/4 — rare
Look to the Stars — At the beginning of your upkeep, put a time counter on Wilfred Mott. Then look at the top X cards of your library, where X is the number of time counters on Wilfred Mott. You may put a nonland permanent card with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Consign to Memory
{U} — Instant — uncommon
Replicate {1} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Counter target triggered ability or colorless spell.

## Replicating Ring
{3} — Snow Artifact — uncommon
{T}: Add one mana of any color.
At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

## Flameborn Hellion
{5}{R} — Creature — Hellion — 5/4 — common
Haste
This creature attacks each combat if able.

## Garna, the Bloodflame
{3}{B}{R} — Legendary Creature — Human Warrior — 3/3 — uncommon
Flash
When Garna enters, return to your hand all creature cards in your graveyard that were put there from anywhere this turn.
Other creatures you control have haste.

## Stun Sniper
{R}{W} — Creature — Human Archer — 1/1 — uncommon
{1}, {T}: This creature deals 1 damage to target creature. Tap that creature.

## Locked in the Cemetery
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, if there are five or more cards in your graveyard, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Wormfang Newt
{1}{U} — Creature — Nightmare Salamander Beast — 2/2 — common
When this creature enters, exile a land you control.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Argivian Avenger
{6} — Artifact Creature — Shapeshifter — 5/5 — uncommon
{1}: Until end of turn, this creature gets -1/-1 and gains your choice of flying, vigilance, deathtouch, or haste.

## Paupers' Cage
{3} — Artifact — rare
At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this artifact deals 2 damage to that player.

## Marcus, Mutant Mayor
{3}{G}{U} — Legendary Creature — Mutant Advisor — 4/4 — rare
Vigilance, trample
Whenever a creature you control deals combat damage to a player, draw a card if that creature has a +1/+1 counter on it. If it doesn't, put a +1/+1 counter on it.

## Dread Tiller
{1}{B}{G} — Artifact Creature — Scarecrow — 2/4 — rare
When this creature enters, put a -1/-1 counter on target creature.
Whenever a creature with a -1/-1 counter on it dies, you may put a land card from your hand or graveyard onto the battlefield tapped.

## Frontier Seeker
{1}{W} — Creature — Human Scout — 2/1 — uncommon
When this creature enters, look at the top five cards of your library. You may reveal a Mount creature card or a Plains card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Gimbal, Gremlin Prodigy
{2}{G}{U}{R} — Legendary Creature — Gremlin Artificer — 4/4 — mythic
Artifact creatures you control have trample.
At the beginning of your end step, create a 0/0 red Gremlin artifact creature token. Put X +1/+1 counters on it, where X is the number of differently named artifact tokens you control.

## Thopter Spy Network
{2}{U}{U} — Enchantment — rare
At the beginning of your upkeep, if you control an artifact, create a 1/1 colorless Thopter artifact creature token with flying.
Whenever one or more artifact creatures you control deal combat damage to a player, draw a card.

## Screaming Nemesis
{2}{R} — Creature — Spirit — 3/3 — mythic
Haste
Whenever this creature is dealt damage, it deals that much damage to any other target. If a player is dealt damage this way, they can't gain life for the rest of the game.

## Search for Azcanta // Azcanta, the Sunken Ruin
{1}{U} — Legendary Enchantment // Legendary Land — rare
At the beginning of your upkeep, surveil 1. Then if you have seven or more cards in your graveyard, you may transform Search for Azcanta. (Look at the top card of your library. You may put that card into your graveyard.) // (Transforms from Search for Azcanta.)
{T}: Add {U}.
{2}{U}, {T}: Look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Hinata, Dawn-Crowned
{1}{U}{R}{W} — Legendary Creature — Kirin Spirit — 4/4 — rare
Flying, trample
Spells you cast cost {1} less to cast for each target.
Spells your opponents cast cost {1} more to cast for each target.

## Underworld Breach
{1}{R} — Enchantment — rare
Each nonland card in your graveyard has escape. The escape cost is equal to the card's mana cost plus exile three other cards from your graveyard. (You may cast cards from your graveyard for their escape cost.)
At the beginning of the end step, sacrifice this enchantment.

## Strongarm Tactics
{1}{B} — Sorcery — rare
Each player discards a card. Then each player who didn't discard a creature card this way loses 4 life.

## Moonstone Harbinger
{2}{B} — Creature — Bat Warrior — 1/3 — uncommon
Flying, deathtouch
Whenever you gain or lose life during your turn, Bats you control get +1/+0 and gain deathtouch until end of turn. This ability triggers only once each turn.

## Everglades
(no cost) — Land — uncommon
This land enters tapped.
When this land enters, sacrifice it unless you return an untapped Swamp you control to its owner's hand.
{T}: Add {C}{B}.

## Aerial Surveyor
{2}{W} — Artifact — Vehicle — 3/4 — rare
Flying
Whenever this Vehicle attacks, if defending player controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.
Crew 2

## Dragonologist
{2}{U} — Creature — Human Wizard — 1/3 — rare
When this creature enters, look at the top six cards of your library. You may reveal an instant, sorcery, or Dragon card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Untapped Dragons you control have hexproof.

## Silicate Surveyor
{4}{R} — Creature — Tholian Scout — 4/4 — common
Reach
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

## Blood Servitor
{3} — Artifact Creature — Construct — 2/2 — common
When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Illusionary Terrain
{U}{U} — Enchantment — uncommon
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
As this enchantment enters, choose two basic land types.
Basic lands of the first chosen type are the second chosen type.

## Sungrass Egg
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Add {G}{W}. Draw a card. (Activate only as an instant.)

## Stormwild Capridor
{2}{W} — Creature — Bird Goat — 1/3 — uncommon
Flying
If noncombat damage would be dealt to this creature, prevent that damage. Put a +1/+1 counter on this creature for each 1 damage prevented this way.

## Dark Bargain
{3}{B} — Instant — common
Look at the top three cards of your library. Put two of them into your hand and the other into your graveyard. Dark Bargain deals 2 damage to you.

## Murkfiend Liege
{2}{G/U}{G/U}{G/U} — Creature — Horror — 4/4 — rare
Other green creatures you control get +1/+1.
Other blue creatures you control get +1/+1.
Untap all green and/or blue creatures you control during each other player's untap step.

## Fear, Fire, Foes!
{X}{R} — Sorcery — uncommon
Damage can't be prevented this turn. Fear, Fire, Foes! deals X damage to target creature and 1 damage to each other creature with the same controller.

## Tectonic Reformation
{1}{R} — Enchantment — rare
Each land card in your hand has cycling {R}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Tempered Sliver
{2}{G} — Creature — Sliver — 2/2 — uncommon
Sliver creatures you control have "Whenever this creature deals combat damage to a player, put a +1/+1 counter on it."

## Territorial Witchstalker
{1}{G} — Creature — Wolf — 2/3 — common
Defender
At the beginning of combat on your turn, if you control a creature with power 4 or greater, this creature gets +1/+0 until end of turn and can attack this turn as though it didn't have defender.

## A Tale for the Ages
{1}{W} — Enchantment — rare
Enchanted creatures you control get +2/+2.

## Looming Hoverguard
{4}{U}{U} — Creature — Drone — 3/3 — uncommon
Flying
When this creature enters, put target artifact on top of its owner's library.

## Channeled Dragonfire
{R} — Sorcery — uncommon
Channeled Dragonfire deals 2 damage to any target.
Harmonize {5}{R}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Divine Congregation
{3}{W} — Sorcery — common
You gain 2 life for each creature target player controls.
Suspend 5—{1}{W} (Rather than cast this card from your hand, you may pay {1}{W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Gallant Cavalry
{3}{W} — Creature — Human Knight — 2/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, create a 2/2 white Knight creature token with vigilance.

## Bayek of Siwa
{3}{R}{W} — Legendary Creature — Human Assassin — 3/4 — rare
Double strike
During your turn, other historic creatures you control have double strike.
Disguise {1}{R}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Ellivere of the Wild Court
{2}{G}{W} — Legendary Creature — Human Knight — 4/4 — mythic
Whenever Ellivere enters or attacks, create a Virtuous Role token attached to another target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 for each enchantment you control.)
Whenever an enchanted creature you control deals combat damage to a player, draw a card.

## Arcane Adaptation
{2}{U} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures you control are the chosen type in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.

## Demoralize
{2}{R} — Instant — common
All creatures gain menace until end of turn. (They can't be blocked except by two or more creatures.)
Threshold — If there are seven or more cards in your graveyard, creatures can't block this turn.

## Captain Marvel, Apex Avenger
{5}{R}{W} — Legendary Creature — Human Kree Hero — 4/4 — rare
Flying, double strike, indestructible
Whenever you put one or more counters on another creature, if it's not a Kree, you may put the same number and kind of counters on Captain Marvel.

## Deny Existence
{2}{U} — Instant — common
Counter target creature spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Cruel Grimnarch
{5}{B} — Creature — Phyrexian Cleric — 5/5 — common
Deathtouch
When this creature enters, each opponent discards a card. For each opponent who can't, you gain 4 life.

## Outmuscle
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control, then it fights target creature you don't control. (Each deals damage equal to its power to the other.)
Adamant — If at least three green mana was spent to cast this spell, the creature you control gains indestructible until end of turn.

## Valor Singer
{2}{R} — Creature — Tiefling Bard — 2/3 — common
Combat Inspiration — At the beginning of combat on your turn, target creature you control gets +1/+0 until end of turn.

## Thalia, Guardian of Thraben
{1}{W} — Legendary Creature — Human Soldier — 2/1 — rare
First strike
Noncreature spells cost {1} more to cast.

## Ardenvale Paladin
{3}{W} — Creature — Human Knight — 2/5 — common
Adamant — If at least three white mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.

## Tezzeret, Betrayer of Flesh
{2}{U}{U} — Legendary Planeswalker — Tezzeret — mythic
The first activated ability of an artifact you activate each turn costs {2} less to activate.
+1: Draw two cards. Then discard two cards unless you discard an artifact card.
−2: Target artifact becomes an artifact creature. If it isn't a Vehicle, it has base power and toughness 4/4.
−6: You get an emblem with "Whenever an artifact you control becomes tapped, draw a card."

## Evolving Adaptive
{G} — Creature — Phyrexian Warrior — 0/0 — uncommon
This creature enters with an oil counter on it.
This creature gets +1/+1 for each oil counter on it.
Whenever another creature you control enters, if that creature has greater power or toughness than this creature, put an oil counter on this creature.

## Offender at Large
{4}{R} — Creature — Giant Rogue — 5/4 — common
Disguise {4}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature enters or is turned face up, up to one target creature gets +2/+0 until end of turn.

## Slithering Shade
{B} — Creature — Shade — 0/1 — uncommon
Defender (This creature can't attack.)
{B}: This creature gets +1/+1 until end of turn.
Hellbent — This creature can attack as though it didn't have defender as long as you have no cards in hand.

## Earth Rumble
{3}{G} — Sorcery — uncommon
Earthbend 2. When you do, up to one target creature you control fights target creature an opponent controls. (To earthbend 2, target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Creatures that fight each deal damage equal to their power to the other.)

## Thoughtseize
{B} — Sorcery — rare
Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.

## Incubator Drone
{3}{U} — Creature — Eldrazi Drone — 2/3 — common
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Burgeoning
{G} — Enchantment — rare
Whenever an opponent plays a land, you may put a land card from your hand onto the battlefield.

## Rebuild
{2}{U} — Instant — uncommon
Return all artifacts to their owners' hands.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Crime // Punishment
{3}{W}{B} // {X}{B}{G} — Sorcery // Sorcery — rare
Put target creature or enchantment card from an opponent's graveyard onto the battlefield under your control. // Destroy each artifact, creature, and enchantment with mana value X.

## Forum Familiar
{W} — Creature — Cat — 1/1 — uncommon
Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, return another target permanent you control to its owner's hand and put a +1/+1 counter on this creature.

## Seeker of the Way
{1}{W} — Creature — Human Warrior — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, this creature gains lifelink until end of turn.

## Haru-Onna
{3}{G} — Creature — Spirit — 2/1 — uncommon
When this creature enters, draw a card.
Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.
