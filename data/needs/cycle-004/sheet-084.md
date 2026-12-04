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

## Stall Out
{1}{U} — Sorcery — common
Tap target creature or Vehicle, then put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Cycling {2} ({2}, Discard this card: Draw a card.)

## Lightfoot Rogue
{1}{B} — Creature — Halfling Rogue — 2/1 — uncommon
Sneak Attack — Whenever this creature attacks, roll a d20.
1—9 | This creature gains deathtouch until end of turn.
10—19 | It gets +1/+0 and gains deathtouch until end of turn.
20 | It gets +3/+0 and gains first strike and deathtouch until end of turn.

## Phylath, World Sculptor
{4}{R}{G} — Legendary Creature — Elemental — 5/5 — rare
When Phylath enters, create a 0/1 green Plant creature token for each basic land you control.
Landfall — Whenever a land you control enters, put four +1/+1 counters on target Plant you control.

## Rollick of Abandon
{3}{R}{R} — Sorcery — uncommon
All creatures get +2/-2 until end of turn.

## Orgg
{3}{R}{R} — Creature — Orgg — 6/6 — special
Trample
This creature can't attack if defending player controls an untapped creature with power 3 or greater.
This creature can't block creatures with power 3 or greater.

## Zuo Ci, the Mocking Sage
{1}{G}{G} — Legendary Creature — Human Advisor — 1/2 — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Zuo Ci can't be blocked by creatures with horsemanship.

## Thieves' Tools
{1}{B} — Artifact — Equipment — common
When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equipped creature can't be blocked as long as its power is 3 or less.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Intrepid Ace
{R} — Creature — Human Pilot — 2/1 — uncommon
This creature gets +2/+0 as long as it isn't attacking or blocking.

## Starling, Aerial Ally
{4}{W} — Legendary Creature — Human Hero — 3/4 — common
Flying
When Starling enters, another target creature you control gains flying until end of turn.

## Syncopate
{X}{U} — Instant — common
Counter target spell unless its controller pays {X}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Blighted Cataract
(no cost) — Land — uncommon
{T}: Add {C}.
{5}{U}, {T}, Sacrifice this land: Draw two cards.

## Survey the Wreckage
{4}{R} — Sorcery — common
Destroy target land. Create a 1/1 red Goblin creature token.

## Eldrazi Obligator
{2}{R} — Creature — Eldrazi — 3/1 — rare
Devoid (This card has no color.)
When you cast this spell, you may pay {1}{C}. If you do, gain control of target creature until end of turn, untap that creature, and it gains haste until end of turn. ({C} represents colorless mana.)
Haste

## Budoka Pupil // Ichiga, Who Topples Oaks
{1}{G}{G} — Creature — Human Monk // Legendary Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Trample
Remove a ki counter from Ichiga: Target creature gets +2/+2 until end of turn.

## Fruit of Tizerus
{B} — Sorcery — common
Target player loses 2 life.
Escape—{3}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Psychic Strike
{1}{U}{B} — Instant — common
Counter target spell. Its controller mills two cards.

## Fire Nation Occupation
{2}{B} — Enchantment — rare
When this enchantment enters, create a 2/2 red Soldier creature token with firebending 1. (Whenever it attacks, add {R}. This mana lasts until end of combat.)
Whenever you cast a spell during an opponent's turn, create a 2/2 red Soldier creature token with firebending 1.

## Wall of Hope
{W} — Creature — Wall — 0/3 — common
Defender (This creature can't attack.)
Whenever this creature is dealt damage, you gain that much life.

## Distorted Curiosity
{2}{U} — Sorcery — uncommon
Corrupted — This spell costs {2} less to cast if an opponent has three or more poison counters.
Draw two cards.

## Namazu Trader
{3}{B} — Creature — Fish Citizen — 3/4 — common
When this creature enters, you lose 1 life and create a Treasure token.
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Surrak, Elusive Hunter
{2}{G} — Legendary Creature — Human Warrior — 4/3 — rare
This spell can't be countered.
Trample
Whenever a creature you control or a creature spell you control becomes the target of a spell or ability an opponent controls, draw a card.

## Aboroth
{4}{G}{G} — Creature — Elemental — 9/9 — rare
Cumulative upkeep—Put a -1/-1 counter on this creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Victor Mancha, Runaway
{5} — Legendary Artifact Creature — Human Hero — 4/4 — uncommon
When Victor Mancha enters, exile target card from your graveyard. You may play it for as long as you control Victor Mancha.

## Elgaud Inquisitor
{3}{W} — Creature — Human Cleric — 2/2 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature dies, create a 1/1 white Spirit creature token with flying.

## Greenwarden of Murasa
{4}{G}{G} — Creature — Elemental — 5/4 — mythic
When this creature enters, you may return target card from your graveyard to your hand.
When this creature dies, you may exile it. If you do, return target card from your graveyard to your hand.

## Mana Maze
{1}{U} — Enchantment — rare
Players can't cast spells that share a color with the spell most recently cast this turn.

## Exquisite Firecraft
{1}{R}{R} — Sorcery — rare
Exquisite Firecraft deals 4 damage to any target.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, this spell can't be countered.

## Bloodbond March
{2}{B}{G} — Enchantment — rare
Whenever a player casts a creature spell, each player returns all cards with the same name as that spell from their graveyard to the battlefield.

## Overburden
{1}{U} — Enchantment — rare
Whenever a player puts a nontoken creature onto the battlefield, that player returns a land they control to its owner's hand.

## Guardian's Magemark
{2}{W} — Enchantment — Aura — common
Flash
Enchant creature
Creatures you control that are enchanted get +1/+1.

## Greel's Caress
{1}{B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets -3/-0.

## Imperiosaur
{2}{G}{G} — Creature — Dinosaur — 5/5 — uncommon
Spend only mana produced by basic lands to cast this spell.

## Hope Charm
{W} — Instant — common
Choose one —
• Target creature gains first strike until end of turn.
• Target player gains 2 life.
• Destroy target Aura.

## Spellbreaker Behemoth
{1}{R}{G}{G} — Creature — Beast — 5/5 — rare
This spell can't be countered.
Creature spells you control with power 5 or greater can't be countered.

## Noble Quarry
{2}{G} — Enchantment Creature — Unicorn — 1/1 — uncommon
Bestow {5}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
All creatures able to block this creature or enchanted creature do so.
Enchanted creature gets +1/+1.

## Stronghold Taskmaster
{2}{B}{B} — Creature — Giant Minion — 4/3 — uncommon
Other black creatures get -1/-1.

## Conclave Guildmage
{G}{W} — Creature — Elf Cleric — 2/2 — uncommon
{G}, {T}: Creatures you control gain trample until end of turn.
{5}{W}, {T}: Create a 2/2 green and white Elf Knight creature token with vigilance.

## Vraska, the Cutting Glare
{B}{B}{G} — Legendary Creature — Gorgon Assassin — 4/4 — rare
Deathtouch
When Vraska enters, if you control six or more lands, destroy target permanent an opponent controls. They create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Bicycle Elemental
{2}{U} — Artifact Creature — Elemental — 2/2 — rare
As this creature enters, choose a word.
Each card in your hand with the chosen word in its name, type line, and/or rules text has cycling {2}. ({2}, Discard that card: Draw a card.)
Whenever you cycle a card, put a +1/+1 counter on this creature.

## Web-Shooters
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has reach and "Whenever this creature attacks, tap target creature an opponent controls."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Igneous Golem
{5} — Artifact Creature — Golem — 3/4 — uncommon
{2}: This creature gains trample until end of turn.

## Nevermaker
{3}{U} — Creature — Elemental — 2/3 — uncommon
Flying
When this creature leaves the battlefield, put target nonland permanent on top of its owner's library.
Evoke {3}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Vraska's Scorn
{2}{B}{B} — Sorcery — rare
Target opponent loses 4 life. You may search your library and/or graveyard for a card named Vraska, Scheming Gorgon, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Guy in the Chair
{2}{G} — Creature — Human Advisor — 2/3 — common
{T}: Add one mana of any color.
Web Support — {2}{G}, {T}: Put a +1/+1 counter on target Spider. Activate only as a sorcery.

## Wildfire Emissary
{3}{R} — Creature — Efreet — 2/4 — common
Protection from white
{1}{R}: This creature gets +1/+0 until end of turn.

## Grip of Amnesia
{1}{U} — Instant — common
Counter target spell unless its controller exiles all cards from their graveyard.
Draw a card.

## Shepherd of Rot
{1}{B} — Creature — Zombie Cleric — 1/1 — common
{T}: Each player loses 1 life for each Zombie on the battlefield.

## Saving Grace
{1}{W} — Enchantment — Aura — uncommon
Flash
Enchant creature you control
When this Aura enters, all damage that would be dealt this turn to you and permanents you control is dealt to enchanted creature instead.
Enchanted creature gets +0/+3.

## Sprout
{G} — Instant — common
Create a 1/1 green Saproling creature token.

## Cleaver Blow
{1}{B} — Instant — rare
Multicleave {1} (You may pay an additional {1} any number of times as you cast this spell. For each time you do, choose a paired set of square brackets and remove the words in between.)
Destroy target [nonblack] creature [with mana value 3 or less] [an opponent controls]. You [and its controller each] draw a card [and lose 2 life]. Create a [tapped] 1/1 white Spirit creature token with flying.

## Delivery Moogle
{3}{W} — Creature — Moogle — 3/2 — uncommon
Flying
When this creature enters, search your library and/or graveyard for an artifact card with mana value 2 or less, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Impossible Inferno
{4}{R} — Instant — common
Impossible Inferno deals 6 damage to target creature.
Delirium — If there are four or more card types among cards in your graveyard, exile the top card of your library. You may play it until the end of your next turn.

## Foggy Bottom Swamp
(no cost) — Land — common
This land enters tapped.
{T}: Add {B} or {G}.
{4}, {T}, Sacrifice this land: Draw a card.

## Aven Surveyor
{3}{U}{U} — Creature — Bird Scout — 2/2 — common
Flying
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Return target creature to its owner's hand.

## Owen Grady, Raptor Trainer
{1}{R}{G} — Legendary Creature — Human Soldier Scientist — 3/2 — rare
Partner with Blue, Loyal Raptor
{T}: Put your choice of a reach, menace, trample, or haste counter on target Dinosaur. Activate only as a sorcery.

## Radiant Kavu
{R}{G}{W} — Creature — Kavu — 3/3 — rare
{R}{G}{W}: Prevent all combat damage blue creatures and black creatures would deal this turn.

## Misleading Signpost
{2}{U} — Artifact — rare
Flash
When this artifact enters during the declare attackers step, you may reselect which player or permanent target attacking creature is attacking. (It can't attack its controller or their permanents.)
{T}: Add {U}.

## Perimeter Sergeant
{2}{W} — Creature — Human Soldier — 3/2 — common
Whenever this creature attacks, other Humans you control get +1/+0 until end of turn.

## Emissary of the Sleepless
{4}{W} — Creature — Spirit — 2/4 — common
Flying
When this creature enters, if a creature died this turn, create a 1/1 white Spirit creature token with flying.

## Mass Diminish
{1}{U} — Sorcery — rare
Until your next turn, creatures target player controls have base power and toughness 1/1.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Geistflame
{R} — Instant — common
Geistflame deals 1 damage to any target.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Clan Defiance
{X}{R}{G} — Sorcery — rare
Choose one or more —
• Clan Defiance deals X damage to target creature with flying.
• Clan Defiance deals X damage to target creature without flying.
• Clan Defiance deals X damage to target player or planeswalker.

## Enlightened Tutor
{W} — Instant — rare
Search your library for an artifact or enchantment card, reveal it, then shuffle and put that card on top.

## Goblin Surprise
{2}{R} — Instant — common
Choose one —
• Creatures you control get +2/+0 until end of turn.
• Create two 1/1 red Goblin creature tokens.

## Starfield of Nyx
{4}{W} — Enchantment — mythic
At the beginning of your upkeep, you may return target enchantment card from your graveyard to the battlefield.
As long as you control five or more enchantments, each other non-Aura enchantment you control is a creature in addition to its other types and has base power and base toughness each equal to its mana value.

## Manamorphose
{1}{R/G} — Instant — uncommon
Add two mana in any combination of colors.
Draw a card.

## Returned Phalanx
{1}{B} — Creature — Zombie Soldier — 3/3 — common
Defender
{1}{U}: This creature can attack this turn as though it didn't have defender.

## Soul Tithe
{1}{W} — Enchantment — Aura — uncommon
Enchant nonland permanent
At the beginning of the upkeep of enchanted permanent's controller, that player sacrifices it unless they pay {X}, where X is its mana value.

## Ojutai Exemplars
{2}{W}{W} — Creature — Human Monk — 4/4 — mythic
Whenever you cast a noncreature spell, choose one —
• Tap target creature.
• This creature gains first strike and lifelink until end of turn.
• Exile this creature, then return it to the battlefield tapped under its owner's control.

## Rootwater Thief
{1}{U} — Creature — Merfolk Rogue — 1/2 — rare
{U}: This creature gains flying until end of turn.
Whenever this creature deals combat damage to a player, you may pay {2}. If you do, search that player's library for a card and exile it, then the player shuffles.

## Primal Frenzy
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature has trample.

## Moldervine Cloak
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3.
Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

## Ceremonial Groundbreaker
{1}{G}{W} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1 and has trample.
Equip Citizen {1}
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Bringer of the Last Gift
{6}{B}{B} — Creature — Vampire Demon — 6/6 — rare
Flying
When this creature enters, if you cast it, each player sacrifices all other creatures they control. Then each player returns all creature cards from their graveyard that weren't put there this way to the battlefield.

## Alchemist's Talent
{3}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create two tapped Treasure tokens.
{1}{R}: Level 2
Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."
{4}{R}: Level 3
Whenever you cast a spell, if mana from a Treasure was spent to cast it, this Class deals damage equal to that spell's mana value to each opponent.

## Enchanted Being
{1}{W}{W} — Creature — Human — 2/2 — common
Prevent all combat damage that would be dealt to this creature by enchanted creatures.

## Spellshift
{3}{U} — Instant — rare
Counter target instant or sorcery spell. Its controller reveals cards from the top of their library until they reveal an instant or sorcery card. That player may cast that card without paying its mana cost. Then the player shuffles.

## Geist-Honored Monk
{3}{W}{W} — Creature — Human Monk — */* — rare
Vigilance
Geist-Honored Monk's power and toughness are each equal to the number of creatures you control.
When this creature enters, create two 1/1 white Spirit creature tokens with flying.

## Punish the Enemy
{4}{R} — Instant — common
Punish the Enemy deals 3 damage to target player or planeswalker and 3 damage to target creature.

## Void Attendant
{2}{G} — Creature — Eldrazi Processor — 2/3 — uncommon
Devoid (This card has no color.)
{1}{G}, Put a card an opponent owns from exile into that player's graveyard: Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Scorch the Fields
{4}{R} — Sorcery — common
Destroy target land. Scorch the Fields deals 1 damage to each Human creature.

## Okiba Salvage
{4}{B} — Sorcery — uncommon
Return target creature or Vehicle card from your graveyard to the battlefield. Then put two +1/+1 counters on that permanent if you control an artifact and an enchantment.

## Spider Manifestation
{1}{R/G} — Creature — Spider Avatar — 2/2 — common
Reach
{T}: Add {R} or {G}.
Whenever you cast a spell with mana value 4 or greater, untap this creature.

## Combat Research
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
As long as enchanted creature is legendary, it gets +1/+1 and has ward {1}. (Whenever enchanted creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Genju of the Cedars
{G} — Enchantment — Aura — uncommon
Enchant Forest
{2}: Enchanted Forest becomes a 4/4 green Spirit creature until end of turn. It's still a land.
When enchanted Forest is put into a graveyard, you may return this card from your graveyard to your hand.

## Bold Plagiarist
{3}{B} — Creature — Vampire Rogue — 2/2 — rare
Flash
Whenever an opponent puts one or more counters on a creature they control, they put the same number and kind of counters on this creature.

## Petradon
{6}{R}{R} — Creature — Nightmare Beast — 5/6 — rare
When this creature enters, exile two target lands.
When this creature leaves the battlefield, return the exiled cards to the battlefield under their owners' control.
{R}: This creature gets +1/+0 until end of turn.

## Malamet Veteran
{4}{G} — Creature — Cat Warrior — 5/4 — common
Trample
Descend 4 — Whenever this creature attacks, if there are four or more permanent cards in your graveyard, put a +1/+1 counter on target creature.

## Pharika, God of Affliction
{1}{B}{G} — Legendary Enchantment Creature — God — 5/5 — mythic
Indestructible
As long as your devotion to black and green is less than seven, Pharika isn't a creature.
{B}{G}: Exile target creature card from a graveyard. Its owner creates a 1/1 black and green Snake enchantment creature token with deathtouch.

## Rith, Liberated Primeval
{2}{R}{G}{W} — Legendary Creature — Dragon — 5/5 — mythic
Flying, ward {2}
Other Dragons you control have ward {2}.
At the beginning of your end step, if a creature or planeswalker an opponent controlled was dealt excess damage this turn, create a 4/4 red Dragon creature token with flying.

## Riveteers Ascendancy
{B}{R}{G} — Enchantment — rare
Whenever you sacrifice a creature, you may return target creature card with lesser mana value from your graveyard to the battlefield tapped. Do this only once each turn.

## Psychic Puppetry
{1}{U} — Instant — Arcane — common
You may tap or untap target permanent.
Splice onto Arcane {U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Engulfing Slagwurm
{5}{G}{G} — Creature — Wurm — 7/7 — rare
Whenever this creature blocks or becomes blocked by a creature, destroy that creature. You gain life equal to that creature's toughness.

## Victor Timely, Wily Tycoon
{4}{U} — Legendary Creature — Human Artificer Villain — 3/4 — uncommon
When Victor Timely enters, you may cast target artifact, instant, or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Majestic Myriarch
{4}{G} — Creature — Chimera — */* — mythic
Majestic Myriarch's power and toughness are each equal to twice the number of creatures you control.
At the beginning of each combat, this creature gains flying until end of turn if you control a creature with flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance.

## Yennett, Cryptic Sovereign
{2}{W}{U}{B} — Legendary Creature — Sphinx — 3/5 — rare
Flying, vigilance, menace
Whenever Yennett attacks, reveal the top card of your library. You may cast it without paying its mana cost if its mana value is odd. If you don't cast it, draw a card.

## Simic Ascendancy
{G}{U} — Enchantment — rare
{1}{G}{U}: Put a +1/+1 counter on target creature you control.
Whenever one or more +1/+1 counters are put on a creature you control, put that many growth counters on this enchantment.
At the beginning of your upkeep, if this enchantment has twenty or more growth counters on it, you win the game.

## Finale of Eternity
{X}{B}{B} — Sorcery — mythic
Destroy up to three target creatures with toughness X or less. If X is 10 or more, return all creature cards from your graveyard to the battlefield.

## Nykthos Paragon
{4}{W}{W} — Enchantment Creature — Human Soldier — 4/6 — rare
Whenever you gain life, you may put that many +1/+1 counters on each creature you control. Do this only once each turn.

## Contaminated Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Plains, Island, or Swamp card, put it onto the battlefield tapped, then shuffle.
Cycling {W}{U}{B} ({W}{U}{B}, Discard this card: Draw a card.)

## Clockwork Condor
{4} — Artifact Creature — Bird — 0/0 — common
Flying
This creature enters with three +1/+1 counters on it.
Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.

## Lux Cannon
{4} — Artifact — rare
{T}: Put a charge counter on this artifact.
{T}, Remove three charge counters from this artifact: Destroy target permanent.

## Rhystic Study
{2}{U} — Enchantment — rare
Whenever an opponent casts a spell, you may draw a card unless that player pays {1}.

## Labyrinth Guardian
{1}{U} — Creature — Illusion Warrior — 2/3 — uncommon
When this creature becomes the target of a spell, sacrifice it.
Embalm {3}{U} ({3}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Illusion Warrior with no mana cost. Embalm only as a sorcery.)

## Paradox Surveyor
{G}{G/U}{U} — Creature — Elf Druid — 3/3 — uncommon
Reach
When this creature enters, look at the top five cards of your library. You may reveal a land card or a card with {X} in its mana cost from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Goatnapper
{2}{R} — Creature — Goblin Rogue — 2/2 — uncommon
When this creature enters, untap target Goat and gain control of it until end of turn. It gains haste until end of turn.

## Rix Maadi Guildmage
{B}{R} — Creature — Human Shaman — 2/2 — uncommon
{B}{R}: Target blocking creature gets -1/-1 until end of turn.
{B}{R}: Target player who lost life this turn loses 1 life.

## Heartlash Cinder
{1}{R} — Creature — Elemental Warrior — 1/1 — common
Haste
Chroma — When this creature enters, it gets +X/+0 until end of turn, where X is the number of red mana symbols in the mana costs of permanents you control.

## Bloodflow Connoisseur
{2}{B} — Creature — Vampire — 1/1 — common
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Vindictive Vampire
{3}{B} — Creature — Vampire — 2/3 — uncommon
Whenever another creature you control dies, this creature deals 1 damage to each opponent and you gain 1 life.

## Bloodghast
{B}{B} — Creature — Vampire Spirit — 2/1 — rare
This creature can't block.
This creature has haste as long as an opponent has 10 or less life.
Landfall — Whenever a land you control enters, you may return this card from your graveyard to the battlefield.

## Flood the Engine
{2}{U} — Enchantment — Aura — common
Enchant creature or Vehicle
When this Aura enters, tap enchanted permanent.
Enchanted permanent loses all abilities and doesn't untap during its controller's untap step.

## Dark Inquiry
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.

## Tetsuo, Imperial Champion
{U}{B}{R} — Legendary Creature — Human Samurai — 3/3 — mythic
Whenever Tetsuo attacks, if it's equipped, choose one —
• Tetsuo deals damage equal to the greatest mana value among Equipment attached to it to any target.
• You may cast an instant or sorcery spell from your hand with mana value less than or equal to the greatest mana value among Equipment attached to Tetsuo without paying its mana cost.

## Coalborn Entity
{4}{R} — Creature — Elemental — 4/4 — uncommon
{2}{R}: This creature deals 1 damage to target creature token, player, or planeswalker.

## Baron Strucker, HYDRA Overlord
{2}{B} — Legendary Creature — Human Villain — 2/2 — uncommon
Villain spells you cast cost {1} less to cast.
Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Teferi, Time Raveler
{1}{W}{U} — Legendary Planeswalker — Teferi — mythic
Each opponent can cast spells only any time they could cast a sorcery.
+1: Until your next turn, you may cast sorcery spells as though they had flash.
−3: Return up to one target artifact, creature, or enchantment to its owner's hand. Draw a card.

## Chandra's Spitfire
{2}{R} — Creature — Elemental — 1/3 — uncommon
Flying
Whenever an opponent is dealt noncombat damage, this creature gets +3/+0 until end of turn.

## Pippin's Bravery
{G} — Instant — common
You may sacrifice a Food. If you do, target creature gets +4/+4 until end of turn. Otherwise, that creature gets +2/+2 until end of turn.

## Dreamshackle Geist
{1}{U}{U} — Creature — Spirit — 3/1 — rare
Flying
At the beginning of combat on your turn, choose up to one —
• Tap target creature.
• Target creature doesn't untap during its controller's next untap step.

## Sungold Sentinel
{1}{W} — Creature — Human Soldier — 3/2 — rare
Whenever this creature enters or attacks, exile up to one target card from a graveyard.
Coven — {1}{W}: Choose a color. This creature gains hexproof from that color until end of turn and can't be blocked by creatures of that color this turn. Activate only if you control three or more creatures with different powers.

## Armored Galleon
{4}{U} — Creature — Human Pirate — 5/4 — uncommon
This creature can't attack unless defending player controls an Island.

## Fountainport Bell
{1} — Artifact — common
When this artifact enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.
{1}, Sacrifice this artifact: Draw a card.

## Ajani's Anguish
{X}{R} — Enchantment — rare
When this enchantment enters, it deals X damage to any target.
Creatures you control have trample.

## Guided Strike
{1}{W} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn.
Draw a card.

## Hammer of Ruin
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature deals combat damage to a player, you may destroy target Equipment that player controls.
Equip {2}

## Crown of the Ages
{2} — Artifact — rare
{4}, {T}: Attach target Aura attached to a creature to another creature.

## Earthlore
{G} — Enchantment — Aura — common
Enchant land you control
Tap enchanted land: Target blocking creature gets +1/+2 until end of turn. Activate only if enchanted land is untapped.

## Regenerations Restored
{W}{U} — Enchantment — rare
Vanishing 12 (This enchantment enters with twelve time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
Whenever one or more time counters are removed from this enchantment, scry 1 and you gain 1 life. Then if this enchantment has no time counters on it, exile it. When you do, take an extra turn after this one.

## Impact Tremors
{1}{R} — Enchantment — common
Whenever a creature you control enters, this enchantment deals 1 damage to each opponent.

## Divert
{U} — Instant — rare
Change the target of target spell with a single target unless that spell's controller pays {2}.

## Twisted Abomination
{5}{B} — Creature — Zombie Mutant — 5/3 — common
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Massimo, the Magician
{U}{R}{W} — Legendary Creature — Cat Wizard — 3/2 — rare
Whenever Massimo or another creature you control enters, exile up to one target instant or sorcery card with mana value 1 from your graveyard. If a card is exiled this way, that creature gains "Whenever this creature deals combat damage to a player, copy the exiled card. You may cast the copy without paying its mana cost."

## Sacred Rites
{W} — Instant — common
Discard any number of cards. Creatures you control get +0/+1 until end of turn for each card discarded this way.

## The Deck of Many Things
{5} — Legendary Artifact — mythic
{2}, {T}: Roll a d20 and subtract the number of cards in your hand. If the result is 0 or less, discard your hand.
1—9 | Return a card at random from your graveyard to your hand.
10—19 | Draw two cards.
20 | Put a creature card from any graveyard onto the battlefield under your control. When that creature dies, its owner loses the game.

## Maul Splicer
{6}{G} — Creature — Phyrexian Human Artificer — 1/1 — common
When this creature enters, create two 3/3 colorless Phyrexian Golem artifact creature tokens.
Golem creatures you control have trample.

## Angelic Renewal
{1}{W} — Enchantment — common
Whenever a creature is put into your graveyard from the battlefield, you may sacrifice this enchantment. If you do, return that card to the battlefield.

## Swarm Guildmage
{B}{G} — Creature — Elf Shaman — 2/2 — uncommon
{4}{B}, {T}: Creatures you control get +1/+0 and gain menace until end of turn. (They can't be blocked except by two or more creatures.)
{1}{G}, {T}: You gain 2 life.

## Phantom Carriage
{4}{U}{U} — Creature — Spirit — 4/4 — uncommon
Flying
When this creature enters, you may search your library for a card with flashback or disturb, put it into your graveyard, then shuffle.

## Jacob Frye
{2}{B} — Legendary Creature — Human Assassin — 3/2 — rare
Partner with Evie Frye (When this creature enters, target player may put Evie into their hand from their library, then shuffle.)
Whenever one or more Assassins you control deal combat damage to a player, exile up to one target Assassin card or card with freerunning from your graveyard. If you do, copy it. You may cast the copy.

## Skyshroud Cutter
{3}{G} — Creature — Beast — 2/2 — common
If you control a Forest, rather than pay this spell's mana cost, you may have each other player gain 5 life.

## Bismuth Mindrender
{3}{B} — Creature — Eldrazi — 4/3 — rare
Devoid (This card has no color.)
Menace
Whenever this creature deals combat damage to a player, that player exiles cards from the top of their library until they exile a nonland card. You may cast that card by paying life equal to the spell's mana value rather than paying its mana cost.

## Banewhip Punisher
{2}{B} — Creature — Human Warrior — 2/2 — uncommon
When this creature enters, you may put a -1/-1 counter on target creature.
{B}, Sacrifice this creature: Destroy target creature that has a -1/-1 counter on it.

## Soul Feast
{3}{B}{B} — Sorcery — uncommon
Target player loses 4 life and you gain 4 life.

## The Great Aurora
{6}{G}{G}{G} — Sorcery — mythic
Each player shuffles all cards from their hand and all permanents they own into their library, then draws that many cards. Each player may put any number of land cards from their hand onto the battlefield. Exile The Great Aurora.

## Invasion of Innistrad // Deluge of the Dead
{2}{B}{B} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
Flash
When this Siege enters, target creature an opponent controls gets -13/-13 until end of turn. // When this enchantment enters, create two 2/2 black Zombie creature tokens.
{2}{B}: Exile target card from a graveyard. If it was a creature card, create a 2/2 black Zombie creature token.

## Kindlespark Duo
{2}{R} — Creature — Lizard Otter — 1/3 — common
{T}: This creature deals 1 damage to target opponent.
Whenever you cast a noncreature spell, untap this creature.

## Skyline Scout
{1}{W} — Creature — Human Scout — 2/1 — common
Whenever this creature attacks, you may pay {1}{W}. If you do, it gains flying until end of turn.

## Curse of Bloodletting
{3}{R}{R} — Enchantment — Aura Curse — rare
Enchant player
If a source would deal damage to enchanted player, it deals double that damage to that player instead.

## Joiner Adept
{1}{G} — Creature — Elf Druid — 2/1 — rare
Lands you control have "{T}: Add one mana of any color."

## Scientist Supreme of A.I.M.
{U}{B} — Legendary Creature — Human Scientist Villain — 2/2 — rare
Pay 2 life: Copy target activated or triggered ability you control from an artifact source. You may choose new targets for the copy. Activate only during your turn and only once each turn. (Mana abilities can't be targeted.)

## Senator Peacock
{3}{U}{U} — Legendary Creature — Human Advisor — 3/4 — rare
Artifacts you control are Clues in addition to their other types and have "{2}, Sacrifice this artifact: Draw a card."
Whenever you sacrifice a Clue, target creature can't be blocked this turn.

## Niv-Mizzet, Parun
{U}{U}{U}{R}{R}{R} — Legendary Creature — Dragon Wizard — 5/5 — rare
This spell can't be countered.
Flying
Whenever you draw a card, Niv-Mizzet deals 1 damage to any target.
Whenever a player casts an instant or sorcery spell, you draw a card.

## Warden of the Wall
{3} — Artifact — uncommon
This artifact enters tapped.
{T}: Add {C}.
During turns other than yours, this artifact is a 2/3 Gargoyle artifact creature with flying.

## Mizzium Tank
{1}{R}{R} — Artifact — Vehicle — 3/2 — rare
Trample
Whenever you cast a noncreature spell, this Vehicle becomes an artifact creature and gets +1/+1 until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Broodrage Mycoid
{3}{B} — Creature — Fungus — 4/3 — common
At the beginning of your end step, if you descended this turn, create a 1/1 black Fungus creature token with "This token can't block." (You descended if a permanent card was put into your graveyard from anywhere.)

## Amazing Acrobatics
{1}{U}{U} — Instant — common
Choose one or both —
• Counter target spell.
• Tap one or two target creatures.

## Mayael the Anima
{R}{G}{W} — Legendary Creature — Elf Shaman — 2/3 — mythic
{3}{R}{G}{W}, {T}: Look at the top five cards of your library. You may put a creature card with power 5 or greater from among them onto the battlefield. Put the rest on the bottom of your library in any order.

## Pantlaza, Sun-Favored
{2}{R}{G}{W} — Legendary Creature — Dinosaur — 4/4 — mythic
Whenever Pantlaza or another Dinosaur you control enters, you may discover X, where X is that creature's toughness. Do this only once each turn. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Specter's Shroud
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0.
Whenever equipped creature deals combat damage to a player, that player discards a card.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Obsessive Skinner
{1}{G} — Creature — Human Rogue — 1/1 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, put a +1/+1 counter on target creature.

## Elvish Herder
{G} — Creature — Elf — 1/1 — common
{G}: Target creature gains trample until end of turn.

## Flaring Cinder
{1}{U/R}{U/R} — Creature — Elemental Sorcerer — 3/2 — common
When this creature enters and whenever you cast a spell with mana value 4 or greater, you may discard a card. If you do, draw a card.

## Unwilling Recruit
{X}{R}{R}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gets +X/+0 and gains haste until end of turn.

## T-45 Power Armor
{2} — Artifact — Equipment — rare
When this Equipment enters, you get {E}{E} (two energy counters).
Equipped creature gets +3/+3 and doesn't untap during its controller's untap step.
At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it.
Equip {3}

## Shelob, Dread Weaver
{3}{B} — Legendary Creature — Spider Demon — 3/3 — rare
Whenever a nontoken creature an opponent controls dies, exile it.
{2}{B}, Put a creature card exiled with Shelob into its owner's graveyard: Put two +1/+1 counters on Shelob. Draw a card.
{X}{1}{B}: Put target creature card with mana value X exiled with Shelob onto the battlefield tapped under your control.

## Lulu, Stern Guardian
{2}{U} — Legendary Creature — Human Wizard — 2/3 — rare
Whenever an opponent attacks you, choose target creature attacking you. Put a stun counter on that creature.
{3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Kav Landseeker
{3}{R} — Creature — Kavu Soldier — 4/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, create a Lander token. At the beginning of the end step on your next turn, sacrifice that token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Sizzling Barrage
{1}{R} — Instant — common
Sizzling Barrage deals 4 damage to target creature that blocked this turn.

## Tidal Barracuda
{3}{U} — Creature — Fish — 3/4 — rare
Any player may cast spells as though they had flash.
Your opponents can't cast spells during your turn.

## Occult Epiphany
{X}{U} — Instant — rare
Draw X cards, then discard X cards. Create a 1/1 white Spirit creature token with flying for each card type among cards discarded this way.

## Anax and Cymede & Kynaios and Tiro
{1}{R}{G}{W}{U} — Legendary Creature — Human Soldier — 3/8 — rare
First strike, vigilance
Heroic — Whenever you cast a spell that targets Anax and Cymede & Kynaios and Tiro, draw a card. Each player may put a land card from their hand onto the battlefield, then each opponent who didn't draws a card.

## Tunneling Geopede
{2}{R} — Creature — Insect — 3/2 — uncommon
Landfall — Whenever a land you control enters, this creature deals 1 damage to each opponent.

## Prowling Geistcatcher
{3}{B} — Creature — Human Rogue — 2/4 — rare
Whenever you sacrifice another creature, exile it. If that creature was a token, put a +1/+1 counter on this creature.
When this creature leaves the battlefield, return each card exiled with it to the battlefield under your control.

## Bile-Vial Boggart
{B} — Creature — Goblin Assassin — 1/1 — common
When this creature dies, put a -1/-1 counter on up to one target creature.

## Tezzeret, Artifice Master
{3}{U}{U} — Legendary Planeswalker — Tezzeret — mythic
+1: Create a 1/1 colorless Thopter artifact creature token with flying.
0: Draw a card. If you control three or more artifacts, draw two cards instead.
−9: You get an emblem with "At the beginning of your end step, search your library for a permanent card, put it onto the battlefield, then shuffle."

## Lt. Cmdr. Geordi La Forge
{2}{U} — Legendary Creature — Human Artificer — 3/2 — rare
If you would put one or more charge counters on an artifact you control, put twice that many charge counters on that artifact instead.

## Sun Warriors
{2}{R}{W} — Creature — Human Warrior Ally — 3/5 — uncommon
Firebending X, where X is the number of creatures you control. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)
{5}: Create a 1/1 white Ally creature token.

## Warped Researcher
{4}{U} — Creature — Human Wizard Mutant — 3/4 — uncommon
Whenever a player cycles a card, this creature gains flying and shroud until end of turn. (It can't be the target of spells or abilities.)

## Kid Loki
{U} — Legendary Creature — God Hero Villain — 1/1 — uncommon
Each creature you control that you've put one or more +1/+1 counters on this turn has hexproof.
Whenever you draw your second card each turn, put a +1/+1 counter on Kid Loki.

## Kaboom!
{4}{R} — Sorcery — rare
Choose any number of target players or planeswalkers. For each of them, reveal cards from the top of your library until you reveal a nonland card, Kaboom! deals damage equal to that card's mana value to that player or planeswalker, then you put the revealed cards on the bottom of your library in any order.

## Deadeye Duelist
{1}{R} — Creature — Human Assassin — 1/3 — common
Reach
{1}, {T}: This creature deals 1 damage to target opponent.

## Safewright Cavalry
{3}{G} — Creature — Elf Warrior — 4/4 — common
This creature can't be blocked by more than one creature.
{5}: Target Elf you control gets +2/+2 until end of turn.

## Boneknitter
{1}{B} — Creature — Zombie Cleric — 1/1 — uncommon
{1}{B}: Regenerate target Zombie.
Morph {2}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Stitched Mangler
{2}{U} — Creature — Zombie Horror — 2/3 — common
This creature enters tapped.
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Green Goblin, Back for More
{3}{B}{B} — Legendary Creature — Goblin Human Villain — 4/4 — rare
Flying, menace
At the beginning of combat on your turn, you may discard a card. If you do, each opponent discards a card.
Mayhem {3}{B}{B} (You may cast this card from your graveyard for {3}{B}{B} if you discarded it this turn. Timing rules still apply.)

## Szarel, Genesis Shepherd
{2}{B}{R}{G} — Legendary Creature — Insect Druid — 2/5 — mythic
Flying
You may play lands from your graveyard.
Whenever you sacrifice another nontoken permanent during your turn, put a number of +1/+1 counters equal to Szarel's power on up to one other target creature.

## Warden of the Grove
{2}{G} — Creature — Hydra — 2/2 — rare
At the beginning of your end step, put a +1/+1 counter on this creature.
Whenever another nontoken creature you control enters, it endures X, where X is the number of counters on this creature. (Put X +1/+1 counters on the creature that entered or create an X/X white Spirit creature token.)

## Seismic Spike
{2}{R}{R} — Sorcery — common
Destroy target land. Add {R}{R}.

## Blue Sun's Twilight
{X}{U}{U} — Sorcery — rare
Gain control of target creature with mana value X or less. If X is 5 or more, create a token that's a copy of that creature.

## Angelic Exaltation
{3}{W} — Enchantment — uncommon
Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of creatures you control.

## Corpsehatch
{3}{B}{B} — Sorcery — uncommon
Destroy target nonblack creature. Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Jean-Luc, Mon Capitaine
{2}{U}{R}{W} — Legendary Creature — Human Officer — 5/3 — rare
Flying
Federation — Faeries you control enter with an additional +1/+1 counter on them for each creature type among non-Borg creatures you already control.

## Riptide Mangler
{1}{U} — Creature — Beast — 0/3 — rare
{1}{U}: This creature's base power becomes equal to target creature's power. (This effect lasts indefinitely.)

## Valgavoth's Faithful
{B} — Creature — Human Cleric — 1/1 — uncommon
{3}{B}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Kumena's Awakening
{2}{U}{U} — Enchantment — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
At the beginning of your upkeep, each player draws a card. If you have the city's blessing, instead only you draw a card.

## Fain, the Broker
{2}{B} — Legendary Creature — Human Warlock — 3/3 — rare
{T}, Sacrifice a creature: Put two +1/+1 counters on target creature.
{T}, Remove a counter from a creature you control: Create a Treasure token.
{T}, Sacrifice an artifact: Create a 2/1 white and black Inkling creature token with flying.
{3}{B}: Untap Fain.

## Inquisitor's Ox
{3}{W} — Creature — Ox — 2/5 — common
Delirium — This creature gets +1/+0 and has vigilance as long as there are four or more card types among cards in your graveyard.

## Mudbutton Clanger
{R} — Creature — Goblin Warrior — 1/1 — common
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, this creature gets +1/+1 until end of turn.

## Maw of the Mire
{4}{B} — Sorcery — common
Destroy target land. You gain 4 life.

## Symbiotic Beast
{4}{G}{G} — Creature — Insect Beast — 4/4 — common
When this creature dies, create four 1/1 green Insect creature tokens.

## Panicked Altisaur
{4}{R} — Creature — Dinosaur — 4/5 — common
Reach
{T}: This creature deals 2 damage to each opponent.

## Mongoose Lizard
{4}{R}{R} — Creature — Mongoose Lizard — 5/6 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, it deals 1 damage to any target.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Molten Psyche
{1}{R}{R} — Sorcery — rare
Each player shuffles the cards from their hand into their library, then draws that many cards.
Metalcraft — If you control three or more artifacts, Molten Psyche deals damage to each opponent equal to the number of cards that player has drawn this turn.

## Tivadar of Thorn
{1}{W}{W} — Legendary Creature — Human Knight — 2/2 — rare
First strike, protection from red
When Tivadar enters, destroy target Goblin.

## Carrion Grub
{3}{B} — Creature — Insect — 0/5 — uncommon
This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

## Crypt Incursion
{2}{B} — Instant — common
Exile all creature cards from target player's graveyard. You gain 3 life for each card exiled this way.

## Deicide
{1}{W} — Instant — rare
Exile target enchantment. If the exiled card is a God card, search its controller's graveyard, hand, and library for any number of cards with the same name as that card and exile them. Then that player shuffles.

## Narrow Escape
{2}{W} — Instant — common
Return target permanent you control to its owner's hand. You gain 4 life.

## Keeper of the Accord
{3}{W} — Creature — Human Soldier — 3/4 — rare
At the beginning of each opponent's end step, if that player controls more creatures than you, create a 1/1 white Soldier creature token.
At the beginning of each opponent's end step, if that player controls more lands than you, you may search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.

## Wand of Orcus
{2}{B} — Legendary Artifact — Equipment — rare
Whenever equipped creature attacks or blocks, it and Zombies you control gain deathtouch until end of turn.
Whenever equipped creature deals combat damage to a player, create that many 2/2 black Zombie creature tokens.
Equip {3}

## Dwarven Lieutenant
{R}{R} — Creature — Dwarf Soldier — 1/2 — uncommon
{1}{R}: Target Dwarf creature gets +1/+0 until end of turn.

## Lumra, Bellow of the Woods
{4}{G}{G} — Legendary Creature — Elemental Bear — */* — mythic
Reach, vigilance
Lumra's power and toughness are each equal to the number of lands you control.
When Lumra enters, mill four cards. Then return all land cards from your graveyard to the battlefield tapped.

## Taranika, Akroan Veteran
{1}{W}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Vigilance
Whenever Taranika attacks, untap another target creature you control. Until end of turn, that creature has base power and toughness 4/4 and gains indestructible.

## Mindseeker Oculus
{2}{U} — Creature — Homunculus — 2/1 — common
When this creature enters, empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Harness the Storm
{2}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell from your hand, you may cast target card with the same name as that spell from your graveyard. (You still pay its costs.)

## The Thanos-Copter
{6} — Legendary Artifact — Vehicle — 5/5 — rare
Flying, haste
When The Thanos-Copter enters, Vehicles you control become artifact creatures until end of turn.
Whenever a Vehicle you control deals combat damage to a player, draw a card.
Crew 2

## Rackling
{4} — Artifact Creature — Phyrexian Construct — 2/2 — uncommon
At the beginning of each opponent's upkeep, this creature deals X damage to that player, where X is 3 minus the number of cards in their hand.

## Howlpack Resurgence
{2}{G} — Enchantment — uncommon
Flash
Each creature you control that's a Wolf or a Werewolf gets +1/+1 and has trample.

## Tam, Mindful First-Year
{1}{G/U} — Legendary Creature — Gorgon Wizard — 2/2 — rare
Each other creature you control has hexproof from each of its colors.
{T}: Target creature you control becomes all colors until end of turn.

## Quicksilver Dragon
{4}{U}{U} — Creature — Dragon — 5/5 — rare
Flying
{U}: If target spell has only one target and that target is this creature, change that spell's target to another creature.
Morph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Putrid Raptor
{4}{B}{B} — Creature — Zombie Dinosaur Beast — 4/4 — uncommon
Morph—Discard a Zombie card. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Infested Thrinax
{3}{B}{G} — Creature — Lizard — 4/4 — rare
Flash
When this creature enters, until end of turn, whenever a nontoken creature you control dies, create a number of 1/1 green Saproling creature tokens equal to that creature's power.

## Veiled Ascension
{3}{W} — Enchantment — rare
When this enchantment enters, put a flying counter on each face-down creature you control.
Face-down creatures you control enter with a flying counter on them.
At the beginning of your upkeep, you may cloak the top card of your library.

## Sage of the Falls
{4}{U} — Creature — Merfolk Wizard — 2/5 — uncommon
Whenever this creature or another non-Human creature you control enters, you may draw a card. If you do, discard a card.

## Talas Explorer
{1}{U} — Creature — Human Pirate Scout — 1/1 — common
Flying
When this creature enters, look at target opponent's hand.

## Bumbleflower's Sharepot
{2} — Artifact — common
When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{5}, {T}, Sacrifice this artifact: Destroy target nonland permanent. Activate only as a sorcery.

## Arbiter of Knollridge
{6}{W} — Creature — Giant Wizard — 5/5 — rare
Vigilance
When this creature enters, each player's life total becomes the highest life total among all players.

## Jolrael, Mwonvuli Recluse
{1}{G} — Legendary Creature — Human Druid — 1/2 — rare
Whenever you draw your second card each turn, create a 2/2 green Cat creature token.
{4}{G}{G}: Until end of turn, creatures you control have base power and toughness X/X, where X is the number of cards in your hand.

## Cackling Counterpart
{1}{U}{U} — Instant — uncommon
Create a token that's a copy of target creature you control.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Catapult Master
{3}{W}{W} — Creature — Human Soldier — 3/3 — rare
Tap five untapped Soldiers you control: Exile target creature.

## Golem Foundry
{3} — Artifact — common
Whenever you cast an artifact spell, you may put a charge counter on this artifact.
Remove three charge counters from this artifact: Create a 3/3 colorless Golem artifact creature token.

## Demonic Junker
{6}{B} — Artifact — Vehicle — 4/3 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
When this Vehicle enters, for each player, destroy up to one target creature that player controls. If a creature you controlled was destroyed this way, put two +1/+1 counters on this Vehicle.
Crew 2

## Shield Mare
{1}{W}{W} — Creature — Horse — 2/3 — uncommon
This creature can't be blocked by red creatures.
When this creature enters or becomes the target of a spell or ability an opponent controls, you gain 3 life.

## Ninja Teen
{2}{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever a creature you control leaves the battlefield, each opponent loses 1 life.
{1}{B}: Level 2
Creatures you control get +1/+0 and have menace.
{B}: Level 3
Creature cards in your graveyard have sneak {3}{B}.
You may cast creature spells from your graveyard using their sneak abilities.

## Demonic Vigor
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
When enchanted creature dies, return that card to its owner's hand.

## Blinking Spirit
{3}{W} — Creature — Spirit — 2/2 — rare
{0}: Return this creature to its owner's hand.

## Flying Crane Technique
{3}{U}{R}{W} — Instant — rare
Untap all creatures you control. They gain flying and double strike until end of turn.

## Vexing Bauble
{1} — Artifact — uncommon
Whenever a player casts a spell, if no mana was spent to cast it, counter that spell.
{1}, {T}, Sacrifice this artifact: Draw a card.

## Sceptre of Eternal Glory
{4} — Legendary Artifact — rare
{T}: Add one mana of any color.
{T}: Add three mana of any one color. Activate only if you control three or more lands with the same name.

## Lavaball Trap
{6}{R}{R} — Instant — Trap — rare
If an opponent had two or more lands enter the battlefield under their control this turn, you may pay {3}{R}{R} rather than pay this spell's mana cost.
Destroy two target lands. Lavaball Trap deals 4 damage to each creature.

## Wicked Akuba
{B}{B} — Creature — Spirit — 2/2 — common
{B}: Target player dealt damage by this creature this turn loses 1 life.

## Spider-Punk
{1}{R} — Legendary Creature — Spider Human Hero — 2/1 — rare
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Other Spiders you control have riot.
Spells and abilities can't be countered.
Damage can't be prevented.

## Astrid Peth
{1}{W} — Legendary Creature — Human — 2/2 — rare
Whenever Astrid Peth enters or attacks, create a Food token.
Brand-new Sky — Whenever you sacrifice a Clue or Food, Astrid Peth explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Ritual of Soot
{2}{B}{B} — Sorcery — rare
Destroy all creatures with mana value 3 or less.

## Kellan, the Fae-Blooded // Birthright Boon
{2}{R} // {1}{W} — Legendary Creature — Human Faerie // Sorcery — Adventure — 2/2 — mythic
Double strike
Other creatures you control get +1/+0 for each Aura and Equipment attached to Kellan. // Search your library for an Aura or Equipment card, reveal it, put it into your hand, then shuffle.

## Jaya's Greeting
{1}{R} — Instant — common
Jaya's Greeting deals 3 damage to target creature. Scry 1.

## Relic Putrescence
{2}{B} — Enchantment — Aura — common
Enchant artifact
Whenever enchanted artifact becomes tapped, its controller gets a poison counter.

## Smaug's Fury
{1}{R} — Instant — common
Target creature gets +3/+0 and gains reach and first strike until end of turn.

## Herald of Hoofbeats
{3}{U} — Creature — Human Knight — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Other Knights you control have horsemanship.

## Cankerbloom
{1}{G} — Creature — Phyrexian Fungus — 3/2 — uncommon
{1}, Sacrifice this creature: Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Phyrexian Driver
{2}{B} — Creature — Phyrexian Zombie Mercenary — 1/1 — common
When this creature enters, other Mercenary creatures get +1/+1 until end of turn.

## Coral Reef
{U}{U} — Enchantment — common
This enchantment enters with four polyp counters on it.
Sacrifice an Island: Put two polyp counters on this enchantment.
{U}, Tap an untapped blue creature you control, Remove a polyp counter from this enchantment: Put a +0/+1 counter on target creature.

## Excalibur II
{1} — Legendary Artifact — Equipment — rare
Whenever you gain life, put a charge counter on Excalibur II.
Equipped creature gets +1/+1 for each charge counter on Excalibur II.
Equip {3}

## Ogre Siegebreaker
{2}{B}{R} — Creature — Ogre Berserker — 4/3 — uncommon
{2}{B}{R}: Destroy target creature that was dealt damage this turn.

## Manipulate Fate
{1}{U} — Sorcery — uncommon
Search your library for three cards, exile them, then shuffle.
Draw a card.

## Pollenbright Druid
{1}{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, choose one —
• Put a +1/+1 counter on target creature.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Starfleet Security
{R} — Creature — Human Officer — 1/1 — common
Haste
When this creature dies during your turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Savage Summoning
{G} — Instant — rare
This spell can't be countered.
The next creature spell you cast this turn can be cast as though it had flash. That spell can't be countered. That creature enters with an additional +1/+1 counter on it.

## Darien, King of Kjeldor
{4}{W}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever you're dealt damage, you may create that many 1/1 white Soldier creature tokens.

## Weakstone's Subjugation
{U} — Enchantment — Aura — common
Enchant artifact or creature
When this Aura enters, you may pay {3}. If you do, tap enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step.

## Sadistic Augermage
{2}{B} — Creature — Human Wizard — 3/1 — common
When this creature dies, each player puts a card from their hand on top of their library.

## Mizzium Mortars
{1}{R} — Sorcery — rare
Mizzium Mortars deals 4 damage to target creature you don't control.
Overload {3}{R}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Sadistic Skymarcher
{2}{B} — Creature — Vampire Soldier — 2/2 — uncommon
As an additional cost to cast this spell, reveal a Vampire card from your hand or pay {1}.
Flying, lifelink

## Starforged Sword
{4} — Artifact — Equipment — uncommon
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they create a tapped 1/1 blue Fish creature token.)
When this Equipment enters, if the gift was promised, attach this Equipment to target creature you control.
Equipped creature gets +3/+3 and loses flying.
Equip {3}

## Teleportal
{U}{R} — Sorcery — uncommon
Target creature you control gets +1/+0 until end of turn and can't be blocked this turn.
Overload {3}{U}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Inherited Envelope
{3} — Artifact — common
When this artifact enters, the Ring tempts you.
{T}: Add one mana of any color.

## Inspiring Cleric
{2}{W} — Creature — Vampire Cleric — 3/2 — uncommon
When this creature enters, you gain 4 life.

## Duty Beyond Death
{1}{W} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Creatures you control gain indestructible until end of turn. Put a +1/+1 counter on each creature you control. (Damage and effects that say "destroy" don't destroy those creatures.)

## Case of the Stashed Skeleton
{1}{B} — Enchantment — Case — rare
When this Case enters, create a 2/1 black Skeleton creature token and suspect it. (It has menace and can't block.)
To solve — You control no suspected Skeletons. (If unsolved, solve at the beginning of your end step.)
Solved — {1}{B}, Sacrifice this Case: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

## Chandra, Chill of Compliance
{1}{U}{U} — Legendary Planeswalker — Chandra — mythic
+1: Surveil 1. If you put a noncreature, nonland card into your graveyard this way, put that card into your hand.
+1: Add {U}. Spend this mana only to cast a noncreature spell.
−X: Tap target artifact or creature. Put X stun counters on it.
−6: You get an emblem with "Whenever you cast a spell, draw a card."

## Power Boost
{2}{R} — Enchantment — uncommon
Creatures you control get +1/+0.

## Cult Guildmage
{B}{R} — Creature — Human Shaman — 2/2 — uncommon
{3}{B}, {T}: Target player discards a card. Activate only as a sorcery.
{R}, {T}: This creature deals 1 damage to target opponent or planeswalker.

## Oversold Cemetery
{1}{B} — Enchantment — rare
At the beginning of your upkeep, if you have four or more creature cards in your graveyard, you may return target creature card from your graveyard to your hand.

## Volatile Stormdrake
{1}{U} — Creature — Drake — 3/2 — rare
Flying, hexproof from activated and triggered abilities
When this creature enters, exchange control of this creature and target creature an opponent controls. If you do, you get {E}{E}{E}{E}, then sacrifice that creature unless you pay an amount of {E} equal to its mana value.

## Ray of Erasure
{U} — Instant — common
Target player mills a card.
Draw a card at the beginning of the next turn's upkeep.

## Plargg, Dean of Chaos // Augusta, Dean of Order
{1}{R} — Legendary Creature — Orc Shaman // Legendary Creature — Human Cleric — 2/2 — rare
{T}, Discard a card: Draw a card.
{4}{R}, {T}: Reveal cards from the top of your library until you reveal a nonlegendary, nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order. // Other tapped creatures you control get +1/+0.
Other untapped creatures you control get +0/+1.
Whenever you attack, untap each creature you control, then tap any number of creatures you control.

## Hot Dog Cart
{3} — Artifact — common
When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{T}: Add one mana of any color.

## Embermaw Hellion
{3}{R}{R} — Creature — Hellion — 4/5 — rare
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
If another red source you control would deal damage to a permanent or player, it deals that much damage plus 1 to that permanent or player instead.

## Alexi, Zephyr Mage
{3}{U}{U} — Legendary Creature — Human Spellshaper — 3/3 — rare
{X}{U}, {T}, Discard two cards: Return X target creatures to their owners' hands.

## Mechan Navigator
{1}{U} — Artifact Creature — Robot Pilot — 2/1 — uncommon
Whenever this creature becomes tapped, draw a card, then discard a card.

## Snort
{3}{R} — Sorcery — rare
Each player may discard their hand and draw five cards. Then Snort deals 5 damage to each opponent who discarded their hand this way.
Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Sultai Monument
{2} — Artifact — uncommon
When this artifact enters, search your library for a basic Swamp, Forest, or Island card, reveal it, put it into your hand, then shuffle.
{2}{B}{G}{U}, {T}, Sacrifice this artifact: Create two 2/2 black Zombie Druid creature tokens. Activate only as a sorcery.

## Sculptor of Winter
{1}{G} — Snow Creature — Elf Rogue — 2/2 — common
{T}: Untap target snow land.

## Shifting Borders
{3}{U} — Instant — Arcane — uncommon
Exchange control of two target lands.
Splice onto Arcane {3}{U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Long List of the Ents
{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after VI.)
I, II, III, IV, V, VI — Note a creature type that hasn't been noted for this Saga. When you next cast a creature spell of that type this turn, that creature enters with an additional +1/+1 counter on it.

## Sorin's Guide
{3}{B}{B} — Creature — Vampire — 4/2 — rare
When this creature enters, you may search your library and/or graveyard for a card named Sorin, Vampire Lord, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Riverwalk Technique
{3}{U} — Instant — common
Choose one —
• The owner of target nonland permanent puts it on their choice of the top or bottom of their library.
• Counter target noncreature spell.

## Weathered Wayfarer
{W} — Creature — Human Nomad Cleric — 1/1 — rare
{W}, {T}: Search your library for a land card, reveal it, put it into your hand, then shuffle. Activate only if an opponent controls more lands than you.

## Wayward Servant
{W}{B} — Creature — Zombie — 2/2 — uncommon
Whenever another Zombie you control enters, each opponent loses 1 life and you gain 1 life.

## Ancient Excavation
{2}{U}{B} — Instant — uncommon
Draw cards equal to the number of cards in your hand, then discard a card for each card drawn this way.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Era of Enlightenment // Hand of Enlightenment
{1}{W} — Enchantment — Saga // Enchantment Creature — Human Monk — common
(As this Saga enters and after your draw step, add a lore counter.)
I — Scry 2.
II — You gain 2 life.
III — Exile this Saga, then return it to the battlefield transformed under your control. // First strike

## Doctor Doom
{4}{B}{B} — Legendary Creature — Human Scientist Villain — 3/3 — mythic
When Doctor Doom enters, create two 3/3 colorless Robot Villain artifact creature tokens named Doombot.
As long as you control an artifact creature or a Plan, Doctor Doom has indestructible.
At the beginning of your end step, you draw a card and lose 1 life.

## Champion of the Weird
{3}{B} — Creature — Goblin Berserker — 5/5 — rare
As an additional cost to cast this spell, behold a Goblin and exile it. (Exile a Goblin you control or a Goblin card from your hand.)
Pay 1 life, Blight 2: Target opponent blights 2. Activate only as a sorcery.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Amok Time
{2}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Target creature you control fights up to one target creature an opponent controls.
II — You gain 3 life.
III — Return target creature card from your graveyard to your hand.

## Aziza, Mage Tower Captain
{R}{W} — Legendary Creature — Djinn Sorcerer — 2/2 — rare
Whenever you cast an instant or sorcery spell, you may tap three untapped creatures you control. If you do, copy that spell. You may choose new targets for the copy.

## Pilfering Hawk
{1}{U} — Snow Creature — Bird — 1/2 — common
Flying
{S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

## Zhur-Taa Swine
{3}{R}{G} — Creature — Boar — 5/4 — common
Bloodrush — {1}{R}{G}, Discard this card: Target attacking creature gets +5/+4 until end of turn.

## Ancient Hellkite
{4}{R}{R}{R} — Creature — Dragon — 6/6 — rare
Flying
{R}: This creature deals 1 damage to target creature defending player controls. Activate only if this creature is attacking.

## Mercadian Bazaar
(no cost) — Land — uncommon
This land enters tapped.
{T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {R} for each storage counter removed this way.
