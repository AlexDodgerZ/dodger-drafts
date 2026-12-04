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

## Protege's Awakening
{3}{U} — Sorcery — common
Empower Jace 6. (Put six loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Draw a card.

## Veteran's Sidearm
{2} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Silver Deputy
{2} — Artifact Creature — Mercenary — 1/2 — common
When this creature enters, you may search your library for a basic land card or a Desert card, reveal it, then shuffle and put it on top.
{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery.

## Subtle Strike
{1}{B} — Instant — common
Choose one or both —
• Target creature gets -1/-1 until end of turn.
• Put a +1/+1 counter on target creature.

## Jandor, Fortuned Traveler
{1}{R}{G}{W} — Legendary Creature — Human Citizen — 2/4 — rare
Each Beast, Camel, Horse, Elephant, and Wolf creature you control is a Mount in addition to its other types and has saddle 2. (Tap any number of other creatures you control with total power 2 or more: That Mount becomes saddled until end of turn. Saddle only as a sorcery.)
Whenever a saddled creature you control attacks, it gets +2/+2 until end of turn. Draw a card. Create a Food token.

## Cogwork Assembler
{3} — Artifact Creature — Assembly-Worker — 2/3 — uncommon
{7}: Create a token that's a copy of target artifact. That token gains haste. Exile it at the beginning of the next end step.

## Drekavac
{1}{B} — Creature — Beast — 3/3 — uncommon
When this creature enters, sacrifice it unless you discard a noncreature card.

## Iron Man, Armored Avenger
{3}{U} — Legendary Artifact Creature — Human Hero — 2/2 — rare
Flying
Whenever you draw a card, put a +1/+1 counter on target creature.
Whenever Iron Man attacks, other attacking modified creatures gain flying until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Tazeem Roilmage
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

## Ancient Cellarspawn
{1}{B}{B} — Enchantment Creature — Horror — 3/3 — rare
Each spell you cast that's a Demon, Horror, or Nightmare costs {1} less to cast.
Whenever you cast a spell, if the amount of mana spent to cast it was less than its mana value, target opponent loses life equal to the difference.

## Gandalf, Friend of the Shire
{3}{U} — Legendary Creature — Avatar Wizard — 2/4 — uncommon
Flash
You may cast sorcery spells as though they had flash.
Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

## Calamity of the Titans
{4}{C}{C} — Sorcery — rare
As an additional cost to cast this spell, reveal a colorless creature card from your hand.
Exile each creature and planeswalker with mana value less than the revealed card's mana value.

## Stomped by the Foot
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -5/-5 until end of turn instead.

## Wing Storm
{2}{G} — Sorcery — uncommon
Wing Storm deals damage to each player equal to twice the number of creatures that player controls with flying.

## Nahiri, the Harbinger
{2}{R}{W} — Legendary Planeswalker — Nahiri — mythic
+2: You may discard a card. If you do, draw a card.
−2: Exile target enchantment, tapped artifact, or tapped creature.
−8: Search your library for an artifact or creature card, put it onto the battlefield, then shuffle. It gains haste. Return it to your hand at the beginning of the next end step.

## Tolarian Winds
{1}{U} — Instant — common
Discard all the cards in your hand, then draw that many cards.

## Goldwarden's Helm
{2}{W} — Artifact — Equipment — common
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +0/+1.
Equip {1}{W} ({1}{W}: Attach to target creature you control. Equip only as a sorcery.)

## Siege Striker
{2}{W} — Creature — Human Soldier — 1/1 — uncommon
Double strike (This creature deals both first-strike and regular combat damage.)
Whenever this creature attacks, you may tap any number of untapped creatures you control. This creature gets +1/+1 until end of turn for each creature tapped this way.

## Saffi Eriksdotter
{G}{W} — Legendary Creature — Human Scout — 2/2 — rare
Sacrifice Saffi Eriksdotter: When target creature is put into your graveyard this turn, return that card to the battlefield.

## Knights of Dol Amroth
{3}{U} — Creature — Human Knight — 3/3 — common
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Prison Sentence
{2}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, scry 2.
Enchanted creature can't attack or block, and its activated abilities can't be activated.

## Thousand Winds
{4}{U}{U} — Creature — Elemental — 5/6 — rare
Flying
Morph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, return all other tapped creatures to their owners' hands.

## Tel-Jilad Stylus
{1} — Artifact — uncommon
{T}: Put target permanent you own on the bottom of your library.

## Elemental Resonance
{2}{G}{G} — Enchantment — Aura — rare
Enchant permanent
At the beginning of your first main phase, add mana equal to enchanted permanent's mana cost. (Mana cost includes color. If a mana symbol has multiple colors, choose one.)

## Foul-Tongue Invocation
{2}{B} — Instant — common
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
Target player sacrifices a creature of their choice. If you revealed a Dragon card or controlled a Dragon as you cast this spell, you gain 4 life.

## Genku, Future Shaper
{2}{W}{U} — Legendary Creature — Moonfolk Wizard — 2/5 — rare
Whenever another nontoken permanent you control leaves the battlefield, choose one that hasn't been chosen this turn. Create a creature token with those characteristics.
• 2/2 white Fox with vigilance.
• 1/2 blue Moonfolk with flying.
• 1/1 black Rat with lifelink.
{3}{W}{U}: Put a +1/+1 counter on each creature you control.

## Myconid Spore Tender
{3}{G} — Creature — Fungus — 4/1 — common
Infesting Spores — When this creature enters, destroy up to one target artifact or enchantment.

## Thassa's Oracle
{U}{U} — Creature — Merfolk Wizard — 1/3 — rare
When this creature enters, look at the top X cards of your library, where X is your devotion to blue. Put up to one of them on top of your library and the rest on the bottom of your library in a random order. If X is greater than or equal to the number of cards in your library, you win the game. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)

## Thran Foundry
{1} — Artifact — uncommon
{1}, {T}, Exile this artifact: Target player shuffles their graveyard into their library.

## Burning Earth
{3}{R} — Enchantment — rare
Whenever a player taps a nonbasic land for mana, this enchantment deals 1 damage to that player.

## Flatten
{3}{B} — Instant — common
Target creature gets -4/-4 until end of turn.

## Etali's Favor
{2}{R} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)
Enchanted creature gets +1/+1 and has trample.

## Grasp of the Hieromancer
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has "Whenever this creature attacks, tap target creature defending player controls."

## Cultivator of Blades
{3}{G}{G} — Creature — Elf Artificer — 1/1 — rare
Fabricate 2 (When this creature enters, put two +1/+1 counters on it or create two 1/1 colorless Servo artifact creature tokens.)
Whenever this creature attacks, you may have other attacking creatures get +X/+X until end of turn, where X is this creature's power.

## Azra Smokeshaper
{3}{B} — Creature — Azra Ninja — 3/3 — common
Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
When this creature enters, target creature you control gains indestructible until end of turn.

## The Wasp, Janet Van Dyne
{2}{W} — Legendary Creature — Human Hero — 1/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When The Wasp enters, she deals 4 damage to target tapped creature an opponent controls.

## Cleaver Skaab
{3}{U} — Creature — Zombie Horror — 2/4 — rare
{3}, {T}, Sacrifice another Zombie: Create two tokens that are copies of the sacrificed creature.

## Balduvian Shaman
{U} — Creature — Human Cleric Shaman — 1/1 — common
{T}: Change the text of target white enchantment you control that doesn't have cumulative upkeep by replacing all instances of one color word with another. (For example, you may change "black creatures can't attack" to "blue creatures can't attack.") That enchantment gains "Cumulative upkeep {1}." (At the beginning of its controller's upkeep, that player puts an age counter on it, then sacrifices it unless they pay its upkeep cost for each age counter on it.)

## Stalking Assassin
{1}{U}{B} — Creature — Human Assassin — 1/1 — rare
{3}{U}, {T}: Tap target creature.
{3}{B}, {T}: Destroy target tapped creature.

## Learn from the Past
{3}{U} — Instant — uncommon
Target player shuffles their graveyard into their library.
Draw a card.

## Shivan Fire
{R} — Instant — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Shivan Fire deals 2 damage to target creature. If this spell was kicked, it deals 4 damage instead.

## Geomancer's Gambit
{2}{R} — Sorcery — common
Destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield, then shuffle.
Draw a card.

## Sparring Regimen
{2}{W} — Enchantment — rare
When this enchantment enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
Whenever you attack, put a +1/+1 counter on target attacking creature and untap it.

## Child of Gaea
{3}{G}{G}{G} — Creature — Elemental — 7/7 — rare
Trample
At the beginning of your upkeep, sacrifice this creature unless you pay {G}{G}.
{1}{G}: Regenerate this creature.

## Sandsteppe War Riders
{3}{G} — Creature — Human Warrior — 4/4 — rare
Trample
At the beginning of combat on your turn, bolster X, where X is the number of differently named artifact tokens you control. (Choose a creature with the least toughness among creatures you control and put X +1/+1 counters on it.)

## Lightning, Security Sergeant
{2}{R} — Legendary Creature — Human Soldier — 2/3 — rare
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Lightning deals combat damage to a player, exile the top card of your library. You may play that card for as long as you control Lightning.

## Kamahl's Desire
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has first strike.
Threshold — Enchanted creature gets +3/+0 as long as there are seven or more cards in your graveyard.

## Veteran Survivor
{W} — Creature — Human Survivor — 2/1 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, exile up to one target card from a graveyard.
As long as there are three or more cards exiled with this creature, it gets +3/+3 and has hexproof. (It can't be the target of spells or abilities your opponents control.)

## Opportunistic Dragon
{2}{R}{R} — Creature — Dragon — 4/3 — rare
Flying
When this creature enters, choose target Human or artifact an opponent controls. For as long as this creature remains on the battlefield, gain control of that permanent, it loses all abilities, and it can't attack or block.

## God-Pharaoh's Statue
{6} — Legendary Artifact — uncommon
Spells your opponents cast cost {2} more to cast.
At the beginning of your end step, each opponent loses 1 life.

## Honored Crop-Captain
{R}{W} — Creature — Human Warrior — 3/2 — uncommon
Whenever this creature attacks, other attacking creatures get +1/+0 until end of turn.

## Celestial Purge
{1}{W} — Instant — uncommon
Exile target black or red permanent.

## Murder of Crows
{3}{U}{U} — Creature — Bird — 4/4 — uncommon
Flying
Whenever another creature dies, you may draw a card. If you do, discard a card.

## Canopy Baloth
{3}{G} — Creature — Beast — 4/3 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Brainwash
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack unless its controller pays {3}.

## Savage Stomp
{2}{G} — Sorcery — uncommon
This spell costs {2} less to cast if it targets a Dinosaur you control.
Put a +1/+1 counter on target creature you control. Then that creature fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Sami, Wildcat Captain
{4}{R}{W} — Legendary Creature — Human Artificer Rogue — 4/4 — mythic
Double strike, vigilance
Spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)

## Flourishing Bloom-Kin
{1}{G} — Creature — Plant Elemental — 0/0 — uncommon
This creature gets +1/+1 for each Forest you control.
Disguise {4}{G}
When this creature is turned face up, search your library for up to two Forest cards and reveal them. Put one of them onto the battlefield tapped and the other into your hand, then shuffle.

## Badgermole Cub
{1}{G} — Creature — Badger Mole — 2/2 — mythic
When this creature enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever you tap a creature for mana, add an additional {G}.

## Dread Presence
{3}{B} — Creature — Nightmare — 3/3 — rare
Whenever a Swamp you control enters, choose one —
• You draw a card and you lose 1 life.
• This creature deals 2 damage to any target and you gain 2 life.

## Auramancer's Guise
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 for each Aura attached to it and has vigilance.

## Flamebraider
{1}{R} — Creature — Elemental Bard — 2/2 — uncommon
{T}: Add two mana in any combination of colors. Spend this mana only to cast Elemental spells or activate abilities of Elemental sources.

## Cho-Arrim Bruiser
{5}{W} — Creature — Ogre Rebel — 3/4 — rare
Whenever this creature attacks, you may tap up to two target creatures.

## Momentary Blink
{1}{W} — Instant — common
Exile target creature you control, then return it to the battlefield under its owner's control.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Fell Horseman // Deathly Ride
{3}{B} // {1}{B} — Creature — Zombie Knight // Sorcery — Adventure — 3/3 — common
When this creature dies, put it on the bottom of its owner's library. // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the creature later from exile.)

## Desecrator Hag
{2}{B/G}{B/G} — Creature — Hag — 2/2 — common
When this creature enters, return to your hand the creature card in your graveyard with the greatest power. If two or more cards are tied for greatest power, you choose one of them.

## Claustrophobia
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Terramorphic Expanse
(no cost) — Land — common
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Call to Serve
{1}{W} — Enchantment — Aura — common
Enchant nonblack creature
Enchanted creature gets +1/+2, has flying, and is an Angel in addition to its other types.

## Splatter Technique
{1}{U}{U}{R}{R} — Sorcery — rare
Choose one —
• Draw four cards.
• Splatter Technique deals 4 damage to each creature and planeswalker.

## Titan of Industry
{4}{G}{G}{G} — Creature — Elemental — 7/7 — mythic
Reach, trample
When this creature enters, choose two —
• Destroy target artifact or enchantment.
• Target player gains 5 life.
• Create a 4/4 green Rhino Warrior creature token.
• Put a shield counter on a creature you control.

## Hidden Strings
{1}{U} — Sorcery — common
You may tap or untap target permanent, then you may tap or untap another target permanent.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Mazemind Tome
{2} — Artifact — Book — rare
{T}, Put a page counter on this artifact: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{2}, {T}, Put a page counter on this artifact: Draw a card.
When there are four or more page counters on this artifact, exile it. If you do, you gain 4 life.

## Kozilek's Channeler
{5} — Creature — Eldrazi — 4/4 — common
{T}: Add {C}{C}.

## Tigra, Feline Fury
{1}{G} — Legendary Creature — Cat Human Hero — 2/1 — uncommon
Flash
Trample
Whenever you gain life, put a +1/+1 counter on Tigra.

## Thraben Doomsayer
{1}{W}{W} — Creature — Human Cleric — 2/2 — rare
{T}: Create a 1/1 white Human creature token.
Fateful hour — As long as you have 5 or less life, other creatures you control get +2/+2.

## Raphael, Most Attitude
{3}{R} — Legendary Creature — Mutant Ninja Turtle — 4/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Alliance — Whenever another creature you control enters, you may exile the top card of your library.
Whenever Raphael attacks, until end of turn, you may play a card exiled with Raphael.

## Immortal Phoenix
{4}{R}{R} — Creature — Phoenix — 5/3 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature dies, return it to its owner's hand.

## Sigiled Sword of Valeron
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+0, has vigilance, and is a Knight in addition to its other types.
Whenever equipped creature attacks, create a 2/2 white Knight creature token with vigilance that's attacking.
Equip {3}

## Tanufel Rimespeaker
{3}{U} — Creature — Elemental Wizard — 2/4 — uncommon
Whenever you cast a spell with mana value 4 or greater, draw a card.

## Hollowborn Barghest
{5}{B}{B} — Creature — Demon Dog — 7/6 — rare
At the beginning of your upkeep, if you have no cards in hand, each opponent loses 2 life.
At the beginning of each opponent's upkeep, if that player has no cards in hand, they lose 2 life.

## Salt Road Packbeast
{5}{W} — Creature — Beast — 4/3 — common
Affinity for creatures (This spell costs {1} less to cast for each creature you control.)
When this creature enters, draw a card.

## Miles "Tails" Prower
{1}{W}{U} — Legendary Creature — Fox Artificer — 3/1 — mythic
Flash
Flying
Whenever a Vehicle you control enters, draw a card if it has flying. Otherwise, put a flying counter on it.

## Doom Reigns Supreme
{1}{B} — Enchantment — Plan — rare
Whenever a Villain you control enters, each opponent loses 1 life and you gain 1 life. Put a plan counter on this enchantment.
When the fifth plan counter is put on this enchantment, sacrifice it. When you do, target opponent exiles the top five cards of their library. You may cast up to two spells from among the exiled cards without paying their mana costs.

## Druid Class
{1}{G} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
Landfall — Whenever a land you control enters, you gain 1 life.
{2}{G}: Level 2
You may play an additional land on each of your turns.
{4}{G}: Level 3
When this Class becomes level 3, target land you control becomes a creature with haste and "This creature's power and toughness are each equal to the number of lands you control." It's still a land.

## The Destined Black Mage
{2}{B} — Legendary Creature — Human Wizard — 3/2 — rare
Deathtouch
{B}, {T}: Another target creature you control gains deathtouch until end of turn.
Whenever you cast a noncreature spell, The Destined Black Mage deals 1 damage to each opponent. If you have a full party, it deals 3 damage to each opponent instead.

## Peace Talks
{1}{W} — Sorcery — uncommon
This turn and next turn, creatures can't attack, and players and permanents can't be the targets of spells or activated abilities.

## Kaya, Bane of the Dead
{3}{W/B}{W/B}{W/B} — Legendary Planeswalker — Kaya — uncommon
Your opponents and permanents your opponents control with hexproof can be the targets of spells and abilities you control as though they didn't have hexproof.
−3: Exile target creature.

## Ruhan of the Fomori
{1}{U}{R}{W} — Legendary Creature — Giant Warrior — 7/7 — mythic
At the beginning of combat on your turn, choose an opponent at random. Ruhan attacks that player this combat if able.

## Nalfeshnee
{5}{R} — Creature — Beast Demon — 4/6 — rare
Flying
Whenever you cast a spell from exile, copy it. You may choose new targets for the copy. If it's a permanent spell, the copy gains haste and "At the beginning of the end step, sacrifice this permanent." (A copy of a permanent spell becomes a token.)

## Render Speechless
{2}{W}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Put two +1/+1 counters on up to one target creature.

## Aligned Hedron Network
{4} — Artifact — rare
When this artifact enters, exile all creatures with power 5 or greater until this artifact leaves the battlefield. (Those creatures return under their owners' control.)

## Tezzeret, Master of Metal
{4}{U}{B} — Legendary Planeswalker — Tezzeret — mythic
+1: Reveal cards from the top of your library until you reveal an artifact card. Put that card into your hand and the rest on the bottom of your library in a random order.
−3: Target opponent loses life equal to the number of artifacts you control.
−8: Gain control of all artifacts and creatures target opponent controls.

## Mind's Desire
{4}{U}{U} — Sorcery — rare
Shuffle your library. Then exile the top card of your library. Until end of turn, you may play that card without paying its mana cost.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Sunbird Standard // Sunbird Effigy
{3} — Artifact // Artifact Creature — Bird Construct — uncommon
{T}: Add one mana of any color.
Craft with one or more {5} ({5}, Exile this artifact, Exile one or more other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Flying, vigilance, haste
Sunbird Effigy's power and toughness are each equal to the number of colors among the exiled cards used to craft it.
{T}: For each color among the exiled cards used to craft this creature, add one mana of that color.

## Air Bladder
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Enchanted creature can block only creatures with flying.

## Mobile Garrison
{3} — Artifact — Vehicle — 3/4 — common
Whenever this Vehicle attacks, untap another target artifact or creature you control.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Remove
{U} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Return target attacking creature to its owner's hand.

## Angelic Purge
{2}{W} — Sorcery — common
As an additional cost to cast this spell, sacrifice a permanent.
Exile target artifact, creature, or enchantment.

## Whirlpool Drake
{3}{U} — Creature — Drake — 2/2 — uncommon
Flying
When this creature enters, shuffle the cards from your hand into your library, then draw that many cards.
When this creature dies, shuffle the cards from your hand into your library, then draw that many cards.

## Prime Speaker Zegana
{2}{G}{G}{U}{U} — Legendary Creature — Merfolk Wizard — 1/1 — rare
Prime Speaker Zegana enters with X +1/+1 counters on it, where X is the greatest power among other creatures you control.
When Prime Speaker Zegana enters, draw cards equal to its power.

## Frontline Heroism
{2}{R} — Enchantment — rare
When this enchantment enters, create a 1/1 red Soldier creature token with haste.
Whenever you cast a spell that targets only a single creature you control, create a 1/1 red Soldier creature token with haste, then copy that spell. The copy targets that token.

## Wild Beastmaster
{2}{G} — Creature — Human Shaman — 1/1 — rare
Whenever this creature attacks, each other creature you control gets +X/+X until end of turn, where X is this creature's power.

## Faerie Macabre
{1}{B}{B} — Creature — Faerie Rogue — 2/2 — common
Flying
Discard this card: Exile up to two target cards from graveyards.

## Desertion
{3}{U}{U} — Instant — rare
Counter target spell. If an artifact or creature spell is countered this way, put that card onto the battlefield under your control instead of into its owner's graveyard.

## Funeral Charm
{B} — Instant — special
Choose one —
• Target player discards a card.
• Target creature gets +2/-1 until end of turn.
• Target creature gains swampwalk until end of turn. (It can't be blocked as long as defending player controls a Swamp.)

## Mephitic Ooze
{4}{B} — Creature — Ooze — 0/5 — rare
This creature gets +1/+0 for each artifact you control.
Whenever this creature deals combat damage to a creature, destroy that creature. The creature can't be regenerated.

## Noble's Purse
{2} — Artifact — uncommon
This artifact enters tapped and with three coin counters on it.
{T}, Remove a coin counter from this artifact: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Treetop Scout
{G} — Creature — Elf Scout — 1/1 — common
This creature can't be blocked except by creatures with flying.

## Graceful Takedown
{1}{G} — Sorcery — uncommon
Any number of target enchanted creatures you control and up to one other target creature you control each deal damage equal to their power to target creature you don't control.

## Nephalia Smuggler
{U} — Creature — Human Rogue — 1/1 — uncommon
{3}{U}, {T}: Exile another target creature you control, then return that card to the battlefield under your control.

## Romantic Rendezvous
{1}{R} — Sorcery — common
Discard a card, then draw two cards.

## Chartooth Cougar
{5}{R} — Creature — Cat Beast — 4/4 — common
{R}: This creature gets +1/+0 until end of turn.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Sibsig Host
{4}{B} — Creature — Zombie — 2/6 — common
When this creature enters, each player mills three cards.

## Mental Discipline
{1}{U}{U} — Enchantment — common
{1}{U}, Discard a card: Draw a card.

## Command the Dreadhorde
{4}{B}{B} — Sorcery — rare
Choose any number of target creature and/or planeswalker cards in graveyards. Command the Dreadhorde deals damage to you equal to the total mana value of those cards. Put them onto the battlefield under your control.

## Scavenged Blade
{1}{R} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+0.
Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

## Melek, Izzet Paragon
{4}{U}{R} — Legendary Creature — Weird Wizard — 2/4 — uncommon
Play with the top card of your library revealed.
You may cast instant and sorcery spells from the top of your library.
Whenever you cast an instant or sorcery spell from your library, copy it. You may choose new targets for the copy.

## Seize the Spoils
{2}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Contingency Plan
{1}{U} — Sorcery — common
Surveil 5. (Look at the top five cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Armus, Skin of Evil
{5}{B}{B} — Legendary Creature — Ooze Horror — 6/6 — rare
Menace
At the beginning of your end step, target opponent discards two cards.
{2}{B}, Discard this card: Target creature gets -4/-4 until end of turn.

## Rehearsed Debater
{2}{W} — Creature — Djinn Bard — 3/3 — common
Vigilance
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gets +1/+1 until end of turn.

## Wash Out
{3}{U} — Sorcery — uncommon
Return all permanents of the color of your choice to their owners' hands.

## Booby Trap
{6} — Artifact — rare
As this artifact enters, choose an opponent and a card name other than a basic land card name.
The chosen player reveals each card they draw.
When the chosen player draws a card with the chosen name, sacrifice this artifact. If you do, this artifact deals 10 damage to that player.

## Captain's Hook
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+0, has menace, and is a Pirate in addition to its other creature types.
Whenever this Equipment becomes unattached from a permanent, destroy that permanent.
Equip {1}

## Shared Discovery
{U} — Sorcery — common
As an additional cost to cast this spell, tap four untapped creatures you control.
Draw three cards.

## Fallaji Dragon Engine
{8} — Artifact Creature — Dragon — 5/5 — uncommon
Prototype {2}{R} — 1/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Flying
{2}: This creature gets +1/+0 until end of turn.

## Jushi Apprentice // Tomoya the Revealer
{1}{U} — Creature — Human Wizard // Legendary Creature — Human Wizard — 1/2 — rare
{2}{U}, {T}: Draw a card. If you have nine or more cards in hand, flip this creature. // {3}{U}{U}, {T}: Target player draws X cards, where X is the number of cards in your hand.

## Galion, Elvenking's Butler
{2}{G}{G} — Legendary Creature — Elf Advisor — 4/4 — uncommon
Whenever Galion attacks, choose up to one other target creature you control. Its base power and toughness become equal to Galion's power and toughness until end of turn.

## Eye of Yawgmoth
{3} — Artifact — rare
{3}, {T}, Sacrifice a creature: Reveal a number of cards from the top of your library equal to the sacrificed creature's power. Put one into your hand and exile the rest.

## Bloodline Necromancer
{4}{B} — Creature — Vampire Wizard — 3/2 — uncommon
Lifelink
When this creature enters, you may return target Vampire or Wizard creature card from your graveyard to the battlefield.

## Maester Seymour
{2}{G} — Legendary Creature — Human Elf Cleric — 1/3 — rare
At the beginning of combat on your turn, put a number of +1/+1 counters equal to Maester Seymour's power on another target creature you control.
{3}{G}{G}: Monstrosity X, where X is the number of counters among creatures you control. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)

## Splinter, Aging Champion
{2}{W} — Legendary Creature — Mutant Ninja Rat — 2/2 — rare
When Splinter enters, destroy up to one target tapped creature.
When Splinter leaves the battlefield, you and another target player each draw a card.

## Union of the Third Path
{2}{W} — Instant — common
Draw a card, then you gain life equal to the number of cards in your hand.

## Tishana, Voice of Thunder
{5}{G}{U} — Legendary Creature — Merfolk Shaman — */* — mythic
Tishana's power and toughness are each equal to the number of cards in your hand.
You have no maximum hand size.
When Tishana enters, draw a card for each creature you control.

## Curious Pair // Treats to Share
{1}{G} // {G} — Creature — Human Peasant // Sorcery — Adventure — 1/3 — common
// Create a Food token. (Then exile this card. You may cast the creature later from exile. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Slimy Kavu
{2}{R} — Creature — Kavu — 2/2 — common
{T}: Target land becomes a Swamp until end of turn.

## Priest of Fell Rites
{W}{B} — Creature — Human Warlock — 2/2 — rare
{T}, Pay 3 life, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.
Unearth {3}{W}{B} ({3}{W}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Foul Presence
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -1/-1 and has "{T}: Target creature gets -1/-1 until end of turn."

## Unmake the Graves
{4}{B} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Return up to two target creature cards from your graveyard to your hand.

## Aurification
{2}{W}{W} — Enchantment — rare
Whenever a creature deals damage to you, put a gold counter on it.
Each creature with a gold counter on it is a Wall in addition to its other creature types and has defender. (Those creatures can't attack.)
When this enchantment leaves the battlefield, remove all gold counters from all creatures.

## Skyclave Sentinel
{3} — Artifact Creature — Gargoyle — 2/3 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Flying, defender
If this creature was kicked, it enters with two +1/+1 counters on it.
As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

## Sanctum of Calm Waters
{3}{U} — Legendary Enchantment — Shrine — uncommon
At the beginning of your first main phase, you may draw X cards, where X is the number of Shrines you control. If you do, discard a card.

## Celestial Enforcer
{2}{W} — Creature — Human Cleric — 2/3 — common
{1}{W}, {T}: Tap target creature. Activate only if you control a creature with flying.

## Thud
{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Thud deals damage equal to the sacrificed creature's power to any target.

## Undead Butler
{1}{B} — Creature — Zombie — 1/2 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
When this creature dies, you may exile it. When you do, return target creature card from your graveyard to your hand.

## Undead Augur
{B}{B} — Creature — Zombie Wizard — 2/2 — uncommon
Whenever this creature or another Zombie you control dies, you draw a card and lose 1 life.

## Limestone Golem
{6} — Artifact Creature — Golem — 3/4 — uncommon
{2}, Sacrifice this creature: Target player draws a card.

## Origin of the Avengers
{1}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Scry 2.
II — You may put a Hero creature card with mana value 3 or less from your hand onto the battlefield. If you don't, draw a card.
III — Put a +1/+1 counter on each creature you control.

## Mindless Conscription
{2}{B} — Enchantment — uncommon
When this enchantment enters and whenever you draw your third card each turn, amass Zombies 3. (Put three +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Kaldra Compleat
{7} — Legendary Artifact — Equipment — mythic
Living weapon
Indestructible
Equipped creature gets +5/+5 and has first strike, trample, indestructible, haste, and "Whenever this creature deals combat damage to a creature, exile that creature."
Equip {7}

## Necrogen Mists
{2}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player discards a card.

## Magus of the Arena
{4}{R}{R} — Creature — Human Wizard — 5/5 — rare
{3}, {T}: Tap target creature you control and target creature of an opponent's choice they control. Those creatures fight each other. (Each deals damage equal to its power to the other.)

## Empty the Warrens
{3}{R} — Sorcery — common
Create two 1/1 red Goblin creature tokens.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## The Coming of Galactus
{2}{B}{B}{G} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Destroy up to one target nonland permanent.
II, III — Each opponent loses 2 life.
IV — Create Galactus, a legendary 16/16 black Elder Alien creature token with flying, trample, and "Whenever Galactus attacks, destroy target land."

## Haunt of the Dead Marshes
{B} — Creature — Nightmare Elf — 1/1 — common
When this creature enters, scry 1.
{2}{B}: Return this card from your graveyard to the battlefield tapped. Activate only if you control a legendary creature.

## Quandrix Pledgemage
{1}{G/U}{G/U} — Creature — Merfolk Druid — 2/2 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on this creature.

## Silverblade Paladin
{1}{W}{W} — Creature — Human Knight — 2/2 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have double strike.

## Chasm Drake
{4}{U} — Creature — Drake — 3/3 — common
Flying
Whenever this creature attacks, target creature you control gains flying until end of turn.

## Prismite
{2} — Artifact Creature — Golem — 2/1 — common
{2}: Add one mana of any color.

## Spirited Companion
{1}{W} — Enchantment Creature — Dog — 1/1 — common
When this creature enters, draw a card.

## Knowledge and Power
{4}{R} — Enchantment — uncommon
Whenever you scry, you may pay {2}. If you do, this enchantment deals 2 damage to any target.

## The Fall of Lord Konda // Fragment of Konda
{2}{W} — Enchantment — Saga // Enchantment Creature — Human Noble — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — Exile target creature an opponent controls with mana value 4 or greater.
II — Each player gains control of all permanents they own.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Defender
When this creature dies, draw a card.

## Otter-Penguin
{1}{U} — Creature — Otter Bird — 2/1 — common
Whenever you draw your second card each turn, this creature gets +1/+2 until end of turn and can't be blocked this turn.

## Doc Aurlock, Grizzled Genius
{G}{U} — Legendary Creature — Bear Druid — 2/3 — uncommon
Spells you cast from your graveyard or from exile cost {2} less to cast.
Plotting cards from your hand costs {2} less.

## Breaking Wave
{2}{U}{U} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
Simultaneously untap all tapped creatures and tap all untapped creatures.

## Siren Reaver
{3}{U} — Creature — Siren Pirate — 3/2 — uncommon
Raid — This spell costs {1} less to cast if you attacked this turn.
Flying

## Urborg Syphon-Mage
{2}{B} — Creature — Human Spellshaper — 2/2 — common
{2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

## Toxic Iguanar
{R} — Creature — Lizard — 1/1 — common
This creature has deathtouch as long as you control a green permanent. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

## Joust Through
{W} — Instant — uncommon
Joust Through deals 3 damage to target attacking or blocking creature. You gain 1 life.

## Kothophed, Soul Hoarder
{4}{B}{B} — Legendary Creature — Demon — 6/6 — rare
Flying
Whenever a permanent owned by another player is put into a graveyard from the battlefield, you draw a card and you lose 1 life.

## Jeskai Monument
{2} — Artifact — uncommon
When this artifact enters, search your library for a basic Island, Mountain, or Plains card, reveal it, put it into your hand, then shuffle.
{1}{U}{R}{W}, {T}, Sacrifice this artifact: Create two 1/1 white Bird creature tokens with flying. Activate only as a sorcery.

## Goblin Bomb
{1}{R} — Enchantment — rare
At the beginning of your upkeep, you may flip a coin. If you win the flip, put a fuse counter on this enchantment. If you lose the flip, remove a fuse counter from this enchantment.
Remove five fuse counters from this enchantment and sacrifice it: It deals 20 damage to target player or planeswalker.

## Fathom Seer
{1}{U} — Creature — Illusion — 1/3 — common
Morph—Return two Islands you control to their owner's hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, draw two cards.

## Enemy of Enlightenment
{5}{B} — Enchantment Creature — Demon — 5/5 — uncommon
Flying
This creature gets -1/-1 for each card in your opponents' hands.
At the beginning of your upkeep, each player discards a card.

## Soul Nova
{3}{W}{W} — Instant — uncommon
Exile target attacking creature and all Equipment attached to it.

## The Legend of Kyoshi // Avatar Kyoshi
{4}{G}{G} — Enchantment — Saga // Legendary Creature — Avatar — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Draw cards equal to the greatest power among creatures you control.
II — Earthbend X, where X is the number of cards in your hand. That land becomes an Island in addition to its other types.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Lands you control have trample and hexproof.
{T}: Add X mana of any one color, where X is the greatest power among creatures you control.

## Moldgraf Monstrosity
{4}{G}{G}{G} — Creature — Insect — 8/8 — rare
Trample
When this creature dies, exile it, then return two creature cards at random from your graveyard to the battlefield.

## Fear of Death
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, mill two cards. (Put the top two cards of your library into your graveyard.)
Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

## Suffocating Fumes
{2}{B} — Instant — common
Creatures your opponents control get -1/-1 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Wirewood Pride
{G} — Instant — common
Target creature gets +X/+X until end of turn, where X is the number of Elves on the battlefield.

## Tel-Jilad Defiance
{1}{G} — Instant — common
Target creature gains protection from artifacts until end of turn.
Draw a card.

## Wild Mammoth
{2}{G} — Creature — Elephant — 3/4 — uncommon
At the beginning of your upkeep, if a player controls more creatures than each other player, the player who controls the most creatures gains control of this creature.

## Ronom Unicorn
{1}{W} — Creature — Unicorn — 2/2 — common
Sacrifice this creature: Destroy target enchantment.

## Presence of the Wise
{2}{W}{W} — Sorcery — uncommon
You gain 2 life for each card in your hand.

## Cataclysmic Gearhulk
{3}{W}{W} — Artifact Creature — Construct — 4/5 — mythic
Vigilance
When this creature enters, each player chooses an artifact, a creature, an enchantment, and a planeswalker from among the nonland permanents they control, then sacrifices the rest.

## Spider Climb
{G} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
Enchanted creature gets +0/+3 and has reach. (It can block creatures with flying.)

## O-Naginata
{1} — Artifact — Equipment — uncommon
This Equipment can be attached only to a creature with power 3 or greater.
Equipped creature gets +3/+0 and has trample.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Web of Life and Destiny
{6}{G}{G} — Enchantment — mythic
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
At the beginning of combat on your turn, look at the top five cards of your library. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Rust Elemental
{4} — Artifact Creature — Elemental — 4/4 — uncommon
Flying
At the beginning of your upkeep, sacrifice another artifact. If you can't, tap this creature and you lose 4 life.

## Bender's Waterskin
{3} — Artifact — common
Untap this artifact during each other player's untap step.
{T}: Add one mana of any color.

## Harsh Scrutiny
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a creature card from it. That player discards that card. Scry 1.

## Legate Lanius, Caesar's Ace
{2}{B}{R} — Legendary Creature — Human Soldier — 2/2 — uncommon
Decimate — When Legate Lanius enters, each opponent sacrifices a tenth of the creatures they control of their choice, rounded up.
Whenever an opponent sacrifices a creature, put a +1/+1 counter on Legate Lanius.

## Chrome Mox
{0} — Artifact — mythic
Imprint — When this artifact enters, you may exile a nonartifact, nonland card from your hand.
{T}: Add one mana of any of the exiled card's colors.

## Krang, Utrom Warlord
{9} — Legendary Artifact Creature — Utrom Robot — 9/9 — mythic
Flying, trample, indestructible, haste
Other artifact creatures you control have flying, trample, indestructible, and haste.

## Equestrian Skill
{3}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3.
As long as enchanted creature is a Human, it has trample.

## Encroach
{B} — Sorcery — uncommon
Target player reveals their hand. You choose a nonbasic land card from it. That player discards that card.

## Tattered Drake
{4}{U} — Creature — Zombie Drake — 2/2 — common
Flying
{B}: Regenerate this creature.

## Crash
{2}{R} — Instant — common
You may sacrifice a Mountain rather than pay this spell's mana cost.
Destroy target artifact.

## Quicksilver Fisher
{3}{U}{U} — Creature — Phyrexian Drake — 4/3 — common
Flying
When this creature enters, draw a card, then discard a card.

## Clinging Mists
{2}{G} — Instant — common
Prevent all combat damage that would be dealt this turn.
Fateful hour — If you have 5 or less life, tap all attacking creatures. Those creatures don't untap during their controller's next untap step.

## Kytheon's Tactics
{1}{W}{W} — Sorcery — common
Creatures you control get +2/+1 until end of turn.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, those creatures also gain vigilance until end of turn. (Attacking doesn't cause them to tap.)

## Faerie Fencing
{X}{B} — Instant — uncommon
Target creature gets -X/-X until end of turn. That creature gets an additional -3/-3 until end of turn if you controlled a Faerie as you cast this spell.

## Walking Desecration
{2}{B} — Creature — Zombie — 1/1 — uncommon
{B}, {T}: Creatures of the creature type of your choice attack this turn if able.

## Envoy of the Ancestors
{2}{W} — Creature — Human Cleric — 2/3 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Modified creatures you control have lifelink. (Equipment, Auras you control, and counters are modifications.)

## Deep Space Scan
{4}{U}{U} — Sorcery — rare
Strange new worlds — Draw X cards, where X is the number of differently named lands you control. You have no maximum hand size until your next turn.

## Nikya of the Old Ways
{3}{R}{G} — Legendary Creature — Centaur Druid — 5/5 — rare
You can't cast noncreature spells.
Whenever you tap a land for mana, add one mana of any type that land produced.

## Goblin Glory Chaser
{R} — Creature — Goblin Warrior — 1/1 — uncommon
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
As long as this creature is renowned, it has menace. (It can't be blocked except by two or more creatures.)

## Bloodpyre Elemental
{4}{R} — Creature — Elemental — 4/1 — common
Sacrifice this creature: It deals 4 damage to target creature. Activate only as a sorcery.

## Brazen Dwarf
{1}{R} — Creature — Dwarf Shaman — 1/3 — common
Whenever you roll one or more dice, this creature deals 1 damage to each opponent.

## Mechan Shieldmate
{1}{U} — Artifact Creature — Robot Soldier — 3/2 — common
Defender
As long as an artifact entered the battlefield under your control this turn, this creature can attack as though it didn't have defender.

## Recross the Paths
{2}{G} — Sorcery — uncommon
Reveal cards from the top of your library until you reveal a land card. Put that card onto the battlefield and the rest on the bottom of your library in any order. Clash with an opponent. If you win, return Recross the Paths to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Rulik Mons, Warren Chief
{1}{R}{G}{G} — Legendary Creature — Goblin — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Rulik Mons attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you didn't put a card onto the battlefield this way, create a 1/1 red Goblin creature token.

## White Widow, Yelena Belova
{1}{B} — Legendary Creature — Human Assassin Villain — 1/2 — uncommon
Deathtouch
Whenever a creature you control with deathtouch deals combat damage to a player, put a +1/+1 counter on it.

## Errand-Rider of Gondor
{2}{W} — Creature — Human Soldier — 3/2 — common
When this creature enters, draw a card. Then if you don't control a legendary creature, put a card from your hand on the bottom of your library.

## Scurry of Gremlins
{2}{R}{W} — Enchantment — uncommon
When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

## Goblin Traprunner
{3}{R} — Creature — Goblin — 4/2 — uncommon
Whenever this creature attacks, flip three coins. For each flip you win, create a 1/1 red Goblin creature token that's tapped and attacking.

## Slaughter the Strong
{1}{W}{W} — Sorcery — uncommon
Each player chooses any number of creatures they control with total power 4 or less, then sacrifices all other creatures they control.

## Your Fate Ends Here
{2}{W} — Instant — uncommon
Destroy target creature or planeswalker with mana value 3 or greater. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Rhovanion Rampager
{2}{B} — Creature — Wolf — 3/2 — rare
Whenever this creature attacks, you may sacrifice another creature. If you do, put a number of +1/+1 counters on this creature equal to the sacrificed creature's power.
When this creature dies, amass Goblins X, where X is this creature's power. (Put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Throne of Empires
{4} — Artifact — rare
{1}, {T}: Create a 1/1 white Soldier creature token. Create five of those tokens instead if you control artifacts named Crown of Empires and Scepter of Empires.

## Territory Forge
{4}{R} — Artifact — mythic
When this artifact enters, if you cast it, exile target artifact or land.
This artifact has all activated abilities of the exiled card.

## Expand the Sphere
{3}{G} — Sorcery — uncommon
Look at the top six cards of your library. Put up to two land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order. If you put fewer than two lands onto the battlefield this way, proliferate a number of times equal to the difference. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Firemind's Research
{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell, put a charge counter on this enchantment.
{1}{U}, Remove two charge counters from this enchantment: Draw a card.
{1}{R}, Remove five charge counters from this enchantment: It deals 5 damage to any target.

## Go for Blood
{1}{R} — Sorcery — common
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)
Cycling {1} ({1}, Discard this card: Draw a card.)

## Arvinox, the Mind Flail
{4}{B}{B}{B} — Legendary Enchantment Creature — Horror — 9/9 — mythic
Arvinox isn't a creature unless you control three or more permanents you don't own.
At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

## Fatehold Charm
{W}{U} — Instant — uncommon
Choose one —
• Draw a card. Empower Jace 2.
• Return target spell or creature to its owner's hand.
• Creatures you control get +1/+2 until end of turn.

## Tangled Florahedron // Tangled Vale
{1}{G} — Creature — Elemental // Land — 1/1 — uncommon
{T}: Add {G}. // This land enters tapped.
{T}: Add {G}.

## Sidequest: Raise a Chocobo // Black Chocobo
{1}{G} — Enchantment // Creature — Bird — uncommon
When this enchantment enters, create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
At the beginning of your first main phase, if you control four or more Birds, transform this enchantment. // When this permanent transforms into Black Chocobo, search your library for a land card, put it onto the battlefield tapped, then shuffle.
Landfall — Whenever a land you control enters, Birds you control get +1/+0 until end of turn.

## Foratog
{2}{G} — Creature — Atog — 1/2 — uncommon
{G}, Sacrifice a Forest: This creature gets +2/+2 until end of turn.

## Elegy Acolyte
{2}{B}{B} — Creature — Human Cleric — 4/4 — rare
Lifelink
Whenever one or more creatures you control deal combat damage to a player, you draw a card and lose 1 life.
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, create a 2/2 colorless Robot artifact creature token.

## Goblin Blast-Runner
{R} — Creature — Goblin — 1/2 — common
This creature gets +2/+0 and has menace as long as you sacrificed a permanent this turn.

## Jabari's Influence
{3}{W}{W} — Instant — rare
Cast this spell only after combat.
Gain control of target nonartifact, nonblack creature that attacked you this turn and put a -1/-0 counter on it.

## Shatter the Oath
{3}{B}{B} — Sorcery — common
Destroy target creature or enchantment. Create a Wicked Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Nim Lasher
{2}{B} — Creature — Zombie — 1/1 — common
This creature gets +1/+0 for each artifact you control.

## Crashing Wave
{U}{U} — Sorcery — uncommon
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Tap up to X target creatures, then distribute three stun counters among any number of tapped creatures your opponents control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Peer into the Abyss
{4}{B}{B}{B} — Sorcery — rare
Target player draws cards equal to half the number of cards in their library and loses half their life. Round up each time.

## Turn the Tide
{1}{U} — Instant — common
Creatures your opponents control get -2/-0 until end of turn.

## Spiteful Blow
{4}{B}{B} — Sorcery — uncommon
Destroy target creature and target land.

## Agadeem's Awakening // Agadeem, the Undercrypt
{X}{B}{B}{B} — Sorcery // Land — mythic
Return from your graveyard to the battlefield any number of target creature cards that each have a different mana value X or less. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {B}.

## Bond Beetle
{G} — Creature — Insect — 0/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Executioner's Swing
{W}{B} — Instant — common
Target creature that dealt damage this turn gets -5/-5 until end of turn.

## Liturgy of Blood
{3}{B}{B} — Sorcery — common
Destroy target creature. Add {B}{B}{B}.

## Answered Prayers
{1}{W}{W} — Enchantment — common
Whenever a creature you control enters, you gain 1 life. If this enchantment isn't a creature, it becomes a 3/3 Angel creature with flying in addition to its other types until end of turn.

## Kopala, Warden of Waves
{1}{U}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Spells your opponents cast that target a Merfolk you control cost {2} more to cast.
Abilities your opponents activate that target a Merfolk you control cost {2} more to activate.

## Unlicensed Disintegration
{1}{B}{R} — Instant — uncommon
Destroy target creature. If you control an artifact, Unlicensed Disintegration deals 3 damage to that creature's controller.

## Llanowar Elves
{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {G}.

## Black Widow, Intel Expert
{2}{W} — Legendary Creature — Human Spy Hero — 3/3 — rare
First strike
Whenever Black Widow deals combat damage to an opponent, you and that player each draw two cards.

## Qasali Ambusher
{1}{G}{W} — Creature — Cat Warrior — 2/3 — uncommon
Reach
If a creature is attacking you and you control a Forest and a Plains, you may cast this creature without paying its mana cost and as though it had flash.

## Steelbane Hydra
{X}{G}{G} — Creature — Turtle Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it.
{2}{G}, Remove a +1/+1 counter from this creature: Destroy target artifact or enchantment.

## Angrath's Marauders
{5}{R}{R} — Creature — Human Pirate — 4/4 — rare
If a source you control would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## Elvish Scout
{G} — Creature — Elf Scout — 1/1 — common
{G}, {T}: Untap target attacking creature you control. Prevent all combat damage that would be dealt to and dealt by it this turn.

## Spirit of the Labyrinth
{1}{W} — Enchantment Creature — Spirit — 3/1 — rare
Each player can't draw more than one card each turn.

## Lifted by Clouds
{2}{U} — Instant — Arcane — common
Target creature gains flying until end of turn.
Splice onto Arcane {1}{U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Twin Blades
{2}{R} — Artifact — Equipment — uncommon
Flash
When this Equipment enters, attach it to target creature you control. That creature gains double strike until end of turn.
Equipped creature gets +1/+1.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Zebra Unicorn
{2}{G}{W} — Creature — Unicorn — 2/2 — uncommon
Whenever this creature deals damage, you gain that much life.

## Unhinge
{2}{B} — Sorcery — common
Target player discards a card.
Draw a card.

## Pothole Mole
{2}{G} — Creature — Mole — 2/3 — common
When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

## Hardened Tactician
{1}{W}{B} — Creature — Human Warrior — 2/4 — uncommon
{1}, Sacrifice a token: Draw a card.

## Reconnaissance Mission
{2}{U}{U} — Enchantment — uncommon
Whenever a creature you control deals combat damage to a player, you may draw a card.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Boulderfall
{6}{R}{R} — Instant — common
Boulderfall deals 5 damage divided as you choose among any number of targets.

## Rebellious Captives
{1}{G} — Creature — Human Peasant Ally — 2/2 — common
Exhaust — {6}: Put two +1/+1 counters on this creature, then earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

## Jolt
{2}{U} — Instant — common
You may tap or untap target artifact, creature, or land.
Draw a card at the beginning of the next turn's upkeep.

## Elven Passage
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. You may behold an Elf. If you do, untap that land. (To behold an Elf, choose an Elf you control or reveal an Elf card from your hand.)

## Glen Elendra Guardian
{2}{U} — Creature — Faerie Wizard — 3/4 — rare
Flash
Flying
This creature enters with a -1/-1 counter on it.
{1}{U}, Remove a counter from this creature: Counter target noncreature spell. Its controller draws a card.

## Guardian Naga // Banishing Coils
{5}{W}{W} // {2}{W} — Creature — Snake // Instant — Adventure — 5/6 — common
Vigilance
During your turn, prevent all damage that would be dealt to this creature. // Exile target artifact or enchantment. (Then exile this card. You may cast the creature later from exile.)

## Rabid Rats
{1}{B} — Creature — Rat — 1/1 — common
{T}: Target blocking creature gets -1/-1 until end of turn.

## Crown of Convergence
{2} — Artifact — rare
Play with the top card of your library revealed.
As long as the top card of your library is a creature card, creatures you control that share a color with that card get +1/+1.
{G}{W}: Put the top card of your library on the bottom of your library.

## Shredder's Armor
{1}{B} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
When this Equipment enters, attach it to target creature you control.
Equip—Sacrifice another nonland permanent. Activate only once each turn.

## Samurai of the Pale Curtain
{W}{W} — Creature — Fox Samurai — 2/2 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
If a permanent would be put into a graveyard, exile it instead.

## Fever Charm
{R} — Instant — common
Choose one —
• Target creature gains haste until end of turn.
• Target creature gets +2/+0 until end of turn.
• Fever Charm deals 3 damage to target Wizard creature.

## Exemplar of Light
{2}{W}{W} — Creature — Angel — 3/3 — rare
Flying
Whenever you gain life, put a +1/+1 counter on this creature.
Whenever you put one or more +1/+1 counters on this creature, draw a card. This ability triggers only once each turn.

## Hog-Monkey
{2}{B} — Creature — Boar Monkey — 3/2 — common
At the beginning of combat on your turn, target creature you control with a +1/+1 counter on it gains menace until end of turn. (It can't be blocked except by two or more creatures.)
Exhaust — {5}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Sarcatog
{1}{B}{R} — Creature — Atog — 1/2 — uncommon
Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
Sacrifice an artifact: This creature gets +1/+1 until end of turn.

## Novel Nunchaku
{2}{G} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control. When you do, equipped creature fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
Equipped creature gets +1/+1 and has trample.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Goblin Offensive
{X}{1}{R}{R} — Sorcery — uncommon
Create X 1/1 red Goblin creature tokens.

## Prompto Argentum
{1}{R} — Legendary Creature — Human Scout — 2/2 — uncommon
Haste
Selfie Shot — Whenever you cast a noncreature spell, if at least four mana was spent to cast it, create a Treasure token.

## The Dominion Bracelet
{2} — Legendary Artifact — Equipment — mythic
Equipped creature gets +1/+1 and has "{15}, Exile The Dominion Bracelet: You control target opponent during their next turn. This ability costs {X} less to activate, where X is this creature's power. Activate only as a sorcery." (You see all cards that player could see and make all decisions for them.)
Equip {1}

## Myr Convert
{2} — Artifact Creature — Phyrexian Myr — 2/1 — uncommon
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
{T}, Pay 2 life: Add one mana of any color.

## Inferno Hellion
{3}{R} — Creature — Hellion — 7/3 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
At the beginning of each end step, if this creature attacked or blocked this turn, its owner shuffles it into their library.

## Virulent Swipe
{B} — Instant — common
Target creature gets +2/+0 and gains deathtouch until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Fire Nation Salvagers
{3}{B}{B} — Creature — Human Soldier — 3/3 — rare
Menace
When this creature enters, put a +1/+1 counter on target creature or Vehicle you control.
Whenever one or more creatures you control with counters on them deal combat damage to a player, put target creature or Vehicle card from that player's graveyard onto the battlefield under your control.

## Croaking Counterpart
{1}{G}{U} — Sorcery — rare
Create a token that's a copy of target non-Frog creature, except it's a 1/1 green Frog.
Flashback {3}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Brokers Confluence
{2}{G}{W}{U} — Instant — rare
Choose three. You may choose the same mode more than once.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
• Target creature phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)
• Counter target activated or triggered ability.

## Voldaren Pariah // Abolisher of Bloodlines
{3}{B}{B} — Creature — Vampire Horror // Creature — Eldrazi Vampire — 3/3 — rare
Flying
Sacrifice three other creatures: Transform this creature.
Madness {B}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.) // Flying
When this creature transforms into Abolisher of Bloodlines, target opponent sacrifices three creatures of their choice.

## Dogged Hunter
{2}{W} — Creature — Human Nomad — 1/1 — rare
{T}: Destroy target creature token.

## Axis of Mortality
{4}{W}{W} — Enchantment — mythic
At the beginning of your upkeep, you may have two target players exchange life totals.

## Saruli Caretaker
{G} — Creature — Dryad — 0/3 — common
Defender
{T}, Tap an untapped creature you control: Add one mana of any color.

## Bellowing Bruiser // Beat a Path
{4}{R} // {2}{R} — Creature — Ogre // Sorcery — Adventure — 4/4 — common
Haste // Up to two target creatures can't block this turn. (Then exile this card. You may cast the creature later from exile.)

## Gwaihir, Greatest of the Eagles
{4}{W} — Legendary Creature — Bird Noble — 5/5 — rare
Flying
Whenever Gwaihir attacks, target attacking creature gains flying until end of turn.
At the beginning of each end step, if you gained 3 or more life this turn, create a 3/3 white Bird creature token with flying and "Whenever this token attacks, target attacking creature gains flying until end of turn."

## Exorcise
{1}{W} — Sorcery — uncommon
Exile target artifact, enchantment, or creature with power 4 or greater.

## Prowcatcher Specialist
{1}{R} — Creature — Goblin Warrior — 2/1 — common
Haste
Exhaust — {3}{R}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Brightfield Mustang
{3}{W} — Creature — Horse Mount — 3/3 — common
Whenever this creature attacks while saddled, untap it and put a +1/+1 counter on it.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Walking Bulwark
{1} — Artifact Creature — Golem — 0/3 — uncommon
Defender
{2}: Until end of turn, target creature with defender gains haste, can attack as though it didn't have defender, and assigns combat damage equal to its toughness rather than its power. Activate only as a sorcery.

## Charge
{W} — Instant — common
Creatures you control get +1/+1 until end of turn.

## Fireglass Mentor
{B}{R} — Creature — Lizard Warlock — 2/1 — uncommon
At the beginning of your second main phase, if an opponent lost life this turn, exile the top two cards of your library. Choose one of them. Until end of turn, you may play that card.

## Victimize
{2}{B} — Sorcery — uncommon
Choose two target creature cards in your graveyard. Sacrifice a creature. If you do, return the chosen cards to the battlefield tapped.

## Hope Tender
{1}{G} — Creature — Human Druid — 2/2 — uncommon
{1}, {T}: Untap target land.
{1}, {T}, Exert this creature: Untap two target lands. (An exerted creature won't untap during your next untap step.)

## Ashnod's Intervention
{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies or is put into exile from the battlefield, return it to its owner's hand."

## Public Enemy
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
All creatures attack enchanted creature's controller each combat if able.
When enchanted creature dies, draw a card.
