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

## Trigon of Thought
{5} — Artifact — uncommon
This artifact enters with three charge counters on it.
{U}{U}, {T}: Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Draw a card.

## Master of the Feast
{1}{B}{B} — Enchantment Creature — Demon — 5/5 — rare
Flying
At the beginning of your upkeep, each opponent draws a card.

## Unseal the Necropolis
{2}{B} — Instant — common
Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

## Sigil of Sleep
{U} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals damage to a player, return target creature that player controls to its owner's hand.

## Nimbus Naiad
{2}{U} — Enchantment Creature — Nymph — 2/2 — common
Bestow {4}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Flying
Enchanted creature gets +2/+2 and has flying.

## Belle of the Brawl
{2}{B} — Creature — Human Knight — 3/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, other Knights you control get +1/+0 until end of turn.

## Phyrexian Obliterator
{B}{B}{B}{B} — Creature — Phyrexian Horror — 5/5 — mythic
Trample
Whenever a source deals damage to this creature, that source's controller sacrifices that many permanents of their choice.

## Inferno Project
{6}{R} — Creature — Elemental — 0/0 — rare
Trample
This creature enters with X +1/+1 counters on it, where X is the total mana value of instant and sorcery cards in your graveyard.

## Dogged Pursuit
{3}{B} — Enchantment — common
At the beginning of your end step, each opponent loses 1 life and you gain 1 life.

## Wild Unraveling
{U}{U} — Instant — common
As an additional cost to cast this spell, blight 2 or pay {1}. (To blight 2, put two -1/-1 counters on a creature you control.)
Counter target spell.

## Mysterious Stranger
{2}{R}{R} — Creature — Human Rogue — 3/2 — rare
Flash
When this creature enters, for each graveyard with an instant or sorcery card in it, exile target instant or sorcery card from that graveyard. If two or more cards are exiled this way, choose one of them at random and copy it. You may cast the copy without paying its mana cost.

## Aurelia's Fury
{X}{R}{W} — Instant — mythic
Aurelia's Fury deals X damage divided as you choose among any number of targets. Tap each creature dealt damage this way. Players dealt damage this way can't cast noncreature spells this turn.

## The Lady of Otaria
{3}{R}{G} — Legendary Creature — Avatar — 5/5 — mythic
You may tap three untapped Dwarves you control rather than pay this spell's mana cost.
At the beginning of each end step, if a land you controlled was put into a graveyard from the battlefield this turn, reveal the top four cards of your library. You may put any number of Dwarf cards from among them into your hand. Put the rest on the bottom of your library in a random order.

## Bloodspore Thrinax
{2}{G}{G} — Creature — Lizard — 2/2 — rare
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
Each other creature you control enters with an additional X +1/+1 counters on it, where X is the number of +1/+1 counters on this creature.

## Sin, Spira's Punishment
{4}{B}{G}{U} — Legendary Creature — Leviathan Avatar — 7/7 — rare
Flying
Whenever Sin enters or attacks, exile a permanent card from your graveyard at random, then create a tapped token that's a copy of that card. If the exiled card is a land card, repeat this process.

## Tajic, Blade of the Legion
{2}{R}{W} — Legendary Creature — Human Soldier — 2/2 — rare
Indestructible
Battalion — Whenever Tajic and at least two other creatures attack, Tajic gets +5/+5 until end of turn.

## Rally Maneuver
{2}{W} — Instant — uncommon
Target creature gets +2/+0 and gains first strike until end of turn. Up to one other target creature gets +0/+2 and gains lifelink until end of turn.

## Tablet of Discovery
{2}{R} — Artifact — uncommon
When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
{T}: Add {R}.
{T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

## Basri's Aegis
{2}{W}{W} — Sorcery — rare
Put a +1/+1 counter on each of up to two target creatures. You may search your library and/or graveyard for a card named Basri, Devoted Paladin, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Bejeweled Warg
{1}{G} — Creature — Wolf — 3/2 — rare
Trample
Whenever this creature deals combat damage to a player, choose one —
• Put a +1/+1 counter on target Wolf you control.
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ethersworn Shieldmage
{1}{W}{U} — Artifact Creature — Vedalken Wizard — 2/2 — common
Flash
When this creature enters, prevent all damage that would be dealt to artifact creatures this turn.

## Tome Raider
{2}{U} — Creature — Faerie — 1/1 — common
Flying
When this creature enters, draw a card.

## Hulkling, Burgeoning Bruiser
{2}{G} — Legendary Creature — Kree Skrull Hero — 2/3 — uncommon
Vigilance
Whenever another creature you control enters, if it has greater power or toughness than Hulkling, put a +1/+1 counter on Hulkling.

## Soul Scourge
{4}{B} — Creature — Nightmare Horror — 3/2 — common
Flying
When this creature enters, target player loses 3 life.
When this creature leaves the battlefield, that player gains 3 life.

## Chrome Steed
{4} — Artifact Creature — Horse — 2/2 — common
Metalcraft — This creature gets +2/+2 as long as you control three or more artifacts.

## Thalia and The Gitrog Monster
{1}{W}{B}{G} — Legendary Creature — Human Frog Horror — 4/4 — mythic
First strike, deathtouch
You may play an additional land on each of your turns.
Creatures and nonbasic lands your opponents control enter tapped.
Whenever Thalia and The Gitrog Monster attacks, sacrifice a creature or land, then draw a card.

## The Last Ronin
{4}{B}{G} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy all creatures.
II — Mill four cards. When you do, return target creature card from your graveyard to your hand.
III — Whenever a creature you control attacks alone this turn, put three +1/+1 counters on it. It gains trample, lifelink, and indestructible until end of turn.

## Sanitation Automaton
{2} — Artifact Creature — Construct — 2/1 — common
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Repeated Reverberation
{2}{R}{R} — Instant — rare
When you next cast an instant spell, cast a sorcery spell, or activate a loyalty ability this turn, copy that spell or ability twice. You may choose new targets for the copies.

## Monstrous War-Leech
{3}{B} — Creature — Leech Horror — */* — uncommon
Kicker {U} (You may pay an additional {U} as you cast this spell.)
As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

## Decisive Denial
{G}{U} — Instant — uncommon
Choose one —
• Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)
• Counter target noncreature spell unless its controller pays {3}.

## War Effort
{3}{R} — Enchantment — uncommon
Creatures you control get +1/+0.
Whenever you attack, create a 1/1 red Warrior creature token that's tapped and attacking. Sacrifice it at the beginning of the next end step.

## Ooze Flux
{3}{G} — Enchantment — rare
{1}{G}, Remove one or more +1/+1 counters from among creatures you control: Create an X/X green Ooze creature token, where X is the number of +1/+1 counters removed this way.

## Kraul Swarm
{4}{B} — Creature — Insect Warrior — 4/1 — uncommon
Flying
{2}{B}, Discard a creature card: Return this card from your graveyard to your hand.

## Angrath's Fury
{3}{B}{R} — Sorcery — rare
Destroy target creature. Angrath's Fury deals 3 damage to target player or planeswalker. You may search your library and/or graveyard for a card named Angrath, Minotaur Pirate, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Spider-Man India
{3}{G}{W} — Legendary Creature — Spider Human Hero — 4/4 — uncommon
Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
Pavitr's Sevā — Whenever you cast a creature spell, put a +1/+1 counter on target creature you control. It gains flying until end of turn.

## Rubblebelt Braggart
{4}{R} — Creature — Lizard Warrior — 5/5 — common
Whenever this creature attacks, if it's not suspected, you may suspect it. (A suspected creature has menace and can't block.)

## Selective Obliteration
{3}{C}{C} — Sorcery — rare
Each player chooses a color. Then exile each permanent unless it's colorless or it's only the color its controller chose.

## Gaea's Bounty
{2}{G} — Sorcery — common
Search your library for up to two Forest cards, reveal those cards, put them into your hand, then shuffle.

## Chaplain's Blessing
{W} — Sorcery — common
You gain 5 life.

## Saurian Symbiote
{3}{G} — Creature — Fungus Dinosaur — 2/3 — common
Reach (This creature can block creatures with flying.)
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Create a 1/1 green Saproling creature token.

## Ruination
{3}{R} — Sorcery — rare
Destroy all nonbasic lands.

## Ironheart, Clever Champion
{4}{U} — Legendary Artifact Creature — Human Hero — 3/4 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Flying
Noncreature spells you cast have improvise.

## Fallaji Chaindancer
{3}{R} — Creature — Human Soldier — 2/4 — common
{2}: This creature gains double strike until end of turn.

## You Find Some Prisoners
{1}{R} — Instant — uncommon
Choose one —
• Break Their Chains — Destroy target artifact.
• Interrogate Them — Exile the top three cards of target opponent's library. Choose one of them. Until the end of your next turn, you may play that card, and you may spend mana as though it were mana of any color to cast it.

## Urza's Incubator
{3} — Artifact — rare
As this artifact enters, choose a creature type.
Creature spells of the chosen type cost {2} less to cast.

## Debt to the Kami
{2}{B} — Instant — common
Choose one —
• Target opponent exiles a creature they control.
• Target opponent exiles an enchantment they control.

## Steel Sabotage
{U} — Instant — common
Choose one —
• Counter target artifact spell.
• Return target artifact to its owner's hand.

## Guardian of the Great Door
{W}{W} — Creature — Angel — 4/4 — uncommon
As an additional cost to cast this spell, tap four untapped artifacts, creatures, and/or lands you control.
Flying

## Cruel Alliance
{2}{B} — Sorcery — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Exile target creature with mana value 3 or less. If this spell was cast using teamwork, instead exile target creature and you gain 3 life.

## Make Obsolete
{2}{B} — Instant — uncommon
Creatures your opponents control get -1/-1 until end of turn.

## Bloodthorn Taunter
{1}{R} — Creature — Human Scout — 1/1 — common
Haste
{T}: Target creature with power 5 or greater gains haste until end of turn.

## Teferi, Timebender
{4}{W}{U} — Legendary Planeswalker — Teferi — mythic
+2: Untap up to one target artifact or creature.
−3: You gain 2 life and draw two cards.
−9: Take an extra turn after this one.

## Blistering Dieflyn
{3}{R} — Creature — Imp — 0/1 — common
Flying
{B/R}: This creature gets +1/+0 until end of turn.

## Molting Snakeskin
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0 and has "{2}{B}: Regenerate this creature."

## Tarpan
{G} — Creature — Horse — 1/1 — common
When this creature dies, you gain 1 life.

## Garnet, Princess of Alexandria
{G}{W} — Legendary Creature — Human Noble Cleric — 2/2 — uncommon
Lifelink
Whenever Garnet attacks, you may remove a lore counter from each of any number of Sagas you control. Put a +1/+1 counter on Garnet for each lore counter removed this way.

## Memory's Journey
{1}{U} — Instant — uncommon
Target player shuffles up to three target cards from their graveyard into their library.
Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Blistercoil Weird
{U/R} — Creature — Weird — 1/1 — uncommon
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. Untap it.

## Darksteel Monolith
{8} — Artifact — rare
Indestructible
Once each turn, you may pay {0} rather than pay the mana cost for a colorless spell you cast from your hand.

## Eastfarthing Farmer
{2}{W} — Creature — Halfling Peasant — 2/3 — common
When this creature enters, create a Food token. When you do, target creature you control gets +1/+1 until end of turn for each Food you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Idyllic Tutor
{2}{W} — Sorcery — rare
Search your library for an enchantment card, reveal it, put it into your hand, then shuffle.

## Tarfire
{R} — Kindred Instant — Goblin — common
Tarfire deals 2 damage to any target.

## T'Pol, Vulcan Representative
{4}{U} — Legendary Creature — Vulcan Scientist — 4/3 — uncommon
When T'Pol enters, tap target creature an opponent controls and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Phyrexian Atlas
{3} — Artifact — common
{T}: Add one mana of any color.
Corrupted — Whenever this artifact becomes tapped, each opponent who has three or more poison counters loses 1 life.

## Ardyn, the Usurper
{5}{B}{B}{B} — Legendary Creature — Elder Human Noble — 4/4 — rare
Demons you control have menace, lifelink, and haste.
Starscourge — At the beginning of combat on your turn, exile up to one target creature card from a graveyard. If you exiled a card this way, create a token that's a copy of that card, except it's a 5/5 black Demon.

## Tormented Soul
{B} — Creature — Spirit — 1/1 — common
This creature can't block and can't be blocked.

## Aragorn, Company Leader
{1}{G}{W} — Legendary Creature — Human Ranger — 3/3 — rare
Whenever the Ring tempts you, if you chose a creature other than Aragorn as your Ring-bearer, put your choice of a counter from among first strike, vigilance, deathtouch, and lifelink on Aragorn.
Whenever you put one or more counters on Aragorn, put one of each of those kinds of counters on up to one other target creature.

## Pathway Arrows
{1} — Artifact — Equipment — uncommon
Equipped creature has "{2}, {T}: This creature deals 1 damage to target creature. If a colorless creature is dealt damage this way, tap it."
Equip {2}

## Elder of Laurels
{2}{G} — Creature — Human Advisor — 2/3 — rare
{3}{G}: Target creature gets +X/+X until end of turn, where X is the number of creatures you control.

## Garza's Assassin
{B}{B}{B} — Creature — Human Assassin — 2/2 — rare
Sacrifice this creature: Destroy target nonblack creature.
Recover—Pay half your life, rounded up. (When another creature is put into your graveyard from the battlefield, you may pay half your life, rounded up. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Altar of Shadows
{7} — Artifact — rare
At the beginning of your first main phase, add {B} for each charge counter on this artifact.
{7}, {T}: Destroy target creature. Then put a charge counter on this artifact.

## Arcus Acolyte
{G}{W} — Creature — Human Cleric Archer — 2/2 — uncommon
Reach, lifelink
Outlast {G/W} ({G/W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each other creature you control without a +1/+1 counter on it has outlast {G/W}.

## Edward Kenway
{2}{U}{B}{R} — Legendary Creature — Human Assassin Pirate — 5/5 — mythic
At the beginning of your end step, create a Treasure token for each tapped Assassin, Pirate, and/or Vehicle you control.
Whenever a Vehicle you control deals combat damage to a player, look at the top card of that player's library, then exile it face down. You may play that card for as long as it remains exiled.

## Bold Impaler
{R} — Creature — Vampire Knight — 1/2 — common
{2}{R}: This creature gets +2/+0 until end of turn.

## Venerable Warsinger
{1}{R}{W} — Creature — Spirit Cleric — 3/3 — rare
Vigilance, trample
Whenever this creature deals combat damage to a player, you may return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of damage this creature dealt to that player.

## Fight with Fire
{2}{R} — Sorcery — uncommon
Kicker {5}{R} (You may pay an additional {5}{R} as you cast this spell.)
Fight with Fire deals 5 damage to target creature. If this spell was kicked, it deals 10 damage divided as you choose among any number of targets instead. (Those targets can include players and planeswalkers.)

## Surtland Elementalist
{5}{U}{U} — Creature — Giant Wizard — 8/8 — rare
As an additional cost to cast this spell, reveal a Giant card from your hand or pay {2}.
Whenever this creature attacks, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Heavenly Blademaster
{5}{W} — Creature — Angel — 3/6 — rare
Flying, double strike
When this creature enters, you may attach any number of Auras and Equipment you control to it.
Other creatures you control get +1/+1 for each Aura and Equipment attached to this creature.

## Ground Seal
{1}{G} — Enchantment — rare
When this enchantment enters, draw a card.
Cards in graveyards can't be the targets of spells or abilities.

## Dreadwurm
{4}{B} — Creature — Wurm Horror — 5/4 — common
Landfall — Whenever a land you control enters, this creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Deadly Dispute
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Woodland Wanderer
{3}{G} — Creature — Elemental — 2/2 — rare
Vigilance, trample
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

## Mind Games
{U} — Instant — common
Buyback {2}{U} (You may pay an additional {2}{U} as you cast this spell. If you do, put this card into your hand as it resolves.)
Tap target artifact, creature, or land.

## Scrounge
{2}{B} — Sorcery — uncommon
Target opponent chooses an artifact card in their graveyard. Put that card onto the battlefield under your control.

## Seal of the Guildpact
{5} — Artifact — rare
As this artifact enters, choose two colors.
Each spell you cast costs {1} less to cast for each of the chosen colors it is.

## Arbor Elf
{G} — Creature — Elf Druid — 1/1 — common
{T}: Untap target Forest.

## Kang Prime
{3}{U}{B} — Legendary Creature — Human Villain — 3/5 — rare
Flying
Whenever Kang Prime enters or attacks, exile cards from the top of your library until you exile a nonland card. Put two time counters on that card. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

## Sky Diamond
{2} — Artifact — common
This artifact enters tapped.
{T}: Add {U}.

## Pestilence
{2}{B}{B} — Enchantment — uncommon
At the beginning of the end step, if no creatures are on the battlefield, sacrifice this enchantment.
{B}: This enchantment deals 1 damage to each creature and each player.

## Siegebreaker Giant
{3}{R}{R} — Creature — Giant Warrior — 6/3 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
{3}{R}: Target creature can't block this turn.

## Polluted Cistern // Dim Oubliette
{1}{B} // {4}{B} — Enchantment — Room // Enchantment — Room — rare
Whenever one or more cards are put into your graveyard from your library, each opponent loses 1 life for each card type among those cards.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill three cards, then return a creature card from your graveyard to the battlefield.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Gwyllion Hedge-Mage
{2}{W/B} — Creature — Hag Wizard — 2/2 — uncommon
When this creature enters, if you control two or more Plains, you may create a 1/1 white Kithkin Soldier creature token.
When this creature enters, if you control two or more Swamps, you may put a -1/-1 counter on target creature.

## Reckless Air Strike
{R} — Sorcery — common
Choose one —
• Reckless Air Strike deals 3 damage to target creature with flying.
• Destroy target artifact.

## Orzhov Pontiff
{1}{W}{B} — Creature — Human Cleric — 1/1 — uncommon
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, choose one —
• Creatures you control get +1/+1 until end of turn.
• Creatures you don't control get -1/-1 until end of turn.

## Blossoming Wreath
{G} — Instant — common
You gain life equal to the number of creature cards in your graveyard.

## Nim Replica
{3} — Artifact Creature — Zombie — 3/1 — common
{2}{B}, Sacrifice this creature: Target creature gets -1/-1 until end of turn.

## Hotshot Investigators
{5}{U} — Creature — Vedalken Detective — 4/4 — common
When this creature enters, return up to one other target creature to its owner's hand. If you controlled it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Vazi, Keen Negotiator
{2}{B}{R}{G} — Legendary Creature — Human Advisor — 3/3 — rare
Haste
{T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

## Army of the Damned
{5}{B}{B}{B} — Sorcery — mythic
Create thirteen tapped 2/2 black Zombie creature tokens.
Flashback {7}{B}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Malfunctioning Holodeck
{2}{W} — Artifact — common
Ward {2} (Whenever this artifact becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this artifact enters, exile target nonland permanent an opponent controls until this artifact leaves the battlefield.

## Owlin Historian
{2}{W} — Creature — Bird Cleric — 2/3 — common
Flying
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Whenever one or more cards leave your graveyard, this creature gets +1/+1 until end of turn.

## Goldnight Redeemer
{4}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, you gain 2 life for each other creature you control.

## Second Chance
{2}{U} — Enchantment — rare
At the beginning of your upkeep, if you have 5 or less life, sacrifice this enchantment and take an extra turn after this one.

## Village Rites
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Loxodon Mystic
{3}{W}{W} — Creature — Elephant Cleric — 3/3 — common
{W}, {T}: Tap target creature.

## Darksteel Pendant
{2} — Artifact — common
Indestructible (Effects that say "destroy" don't destroy this artifact.)
{1}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Dukhara Peafowl
{4} — Artifact Creature — Bird — 2/4 — common
{U}: This creature gains flying until end of turn.

## Captain Marvel, Shooting Star
{5}{W}{W} — Legendary Creature — Human Kree Hero — 6/6 — mythic
Flying
Whenever Captain Marvel enters or attacks, exile up to one target creature. That creature's controller gains life equal to its power.
Whenever a creature other than Captain Marvel is exiled from the battlefield, you gain life equal to its power.

## Mistform Dreamer
{2}{U} — Creature — Illusion — 2/1 — common
Flying
{1}: This creature becomes the creature type of your choice until end of turn.

## Jeong Jeong's Deserters
{1}{W} — Creature — Human Rebel Ally — 1/2 — common
When this creature enters, put a +1/+1 counter on target creature.

## Archdruid's Charm
{G}{G}{G} — Instant — rare
Choose one —
• Search your library for a creature or land card and reveal it. Put it onto the battlefield tapped if it's a land card. Otherwise, put it into your hand. Then shuffle.
• Put a +1/+1 counter on target creature you control. It deals damage equal to its power to target creature you don't control.
• Exile target artifact or enchantment.

## Mycosynth Golem
{11} — Artifact Creature — Golem — 4/5 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Artifact creature spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)

## Chromatic Sphere
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: Add one mana of any color. Draw a card. (Activate only as an instant.)

## Auger Spree
{1}{B}{R} — Instant — common
Target creature gets +4/-4 until end of turn.

## Sengir Vampire
{3}{B}{B} — Creature — Vampire — 4/4 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Turnabout
{2}{U}{U} — Instant — uncommon
Choose artifact, creature, or land. Tap all untapped permanents of the chosen type target player controls, or untap all tapped permanents of that type that player controls.

## Pearl Lake Ancient
{5}{U}{U} — Creature — Leviathan — 6/7 — mythic
Flash
This spell can't be countered.
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Return three lands you control to their owner's hand: Return this creature to its owner's hand.

## Ink-Eyes, Servant of Oni
{4}{B}{B} — Legendary Creature — Rat Ninja — 5/4 — rare
Ninjutsu {3}{B}{B} ({3}{B}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever Ink-Eyes deals combat damage to a player, you may put target creature card from that player's graveyard onto the battlefield under your control.
{1}{B}: Regenerate Ink-Eyes.

## Triple Triad
{3}{R}{R}{R} — Enchantment — rare
At the beginning of your upkeep, each player exiles the top card of their library. Until end of turn, you may play the card you own exiled this way and each other card exiled this way with lesser mana value than it without paying their mana costs.

## Wight
{1}{B} — Creature — Zombie Soldier — 3/2 — rare
This creature enters tapped.
Life Drain — Whenever a creature dealt damage by this creature this turn dies, create a tapped 2/2 black Zombie creature token and exile that card.

## Opt
{U} — Instant — common
Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
Draw a card.

## Ox of Agonas
{3}{R}{R} — Creature — Ox — 4/2 — mythic
When this creature enters, discard your hand, then draw three cards.
Escape—{R}{R}, Exile eight other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with a +1/+1 counter on it.

## Novice Occultist
{1}{B} — Creature — Human Wizard — 1/2 — common
When this creature dies, you draw a card and you lose 1 life.

## Chakra Meditation
{2}{U} — Enchantment — rare
When this enchantment enters, return up to one target instant or sorcery card from your graveyard to your hand.
Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless there are three or more Lesson cards in your graveyard.

## Porcelain Zealot
{3}{W} — Creature — Phyrexian Soldier — 2/3 — uncommon
At the beginning of combat on your turn, target creature you control gets +1/+1 until end of turn. If that creature has toxic, instead it gets +2/+2 until end of turn.

## Proper Burial
{3}{W} — Enchantment — rare
Whenever a creature you control dies, you gain life equal to that creature's toughness.

## Jiang Yanggu, Never Alone
{3}{G} — Legendary Creature — Human Druid — 2/2 — uncommon
When Jiang Yanggu enters, create Mowu, a legendary 3/3 green Dog creature token.
At the beginning of your end step, untap all tokens you control.

## Cloud Elemental
{2}{U} — Creature — Elemental — 2/3 — common
Flying
This creature can block only creatures with flying.

## Killmonger, Scourge of Wakanda
{2}{B}{G} — Legendary Creature — Human Mercenary Villain — 3/3 — uncommon
When Killmonger enters, you may sacrifice another creature. When you do, destroy target nonland permanent an opponent controls.
As long as there are two or more creature cards in your graveyard, Killmonger gets +2/+1.

## Dark Deed
{1}{B} — Instant — uncommon
Target creature gets -4/-4 until end of turn.

## Temperamental Oozewagg
{3}{G} — Creature — Ooze Brushwagg — 4/4 — common
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)

## Plasma Bolt
{R} — Sorcery — common
Plasma Bolt deals 2 damage to any target.
Void — Plasma Bolt deals 3 damage instead if a nonland permanent left the battlefield this turn or a spell was warped this turn.

## Niblis of the Mist
{2}{W} — Creature — Spirit — 2/1 — common
Flying
When this creature enters, you may tap target creature.

## Tocasia's Welcome
{2}{W} — Enchantment — rare
Whenever one or more creatures you control with mana value 3 or less enter, draw a card. This ability triggers only once each turn.

## Keep Watch
{2}{U} — Instant — common
Draw a card for each attacking creature.

## Ravenous Slime
{2}{G} — Creature — Ooze — 1/1 — rare
This creature can't be blocked by creatures with power 2 or less.
If a creature an opponent controls would die, instead exile it and put a number of +1/+1 counters equal to that creature's power on this creature.

## Aerial Modification
{4}{W} — Enchantment — Aura — uncommon
Enchant creature or Vehicle
As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
Enchanted creature gets +2/+2 and has flying.

## Avian Oddity
{3}{U} — Creature — Bird — 2/4 — uncommon
Flying
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)
When you cycle this card, put a flying counter on target creature you control.

## Voice of Resurgence
{G}{W} — Creature — Elemental — 2/2 — rare
Whenever an opponent casts a spell during your turn and when this creature dies, create a green and white Elemental creature token with "This token's power and toughness are each equal to the number of creatures you control."

## Arcee, Sharpshooter // Arcee, Acrobatic Coupe
{1}{R}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 2/2 — mythic
More Than Meets the Eye {R}{W} (You may cast this card converted for {R}{W}.)
First strike
{1}, Remove one or more +1/+1 counters from Arcee: It deals that much damage to target creature. Convert Arcee. // Living metal (During your turn, this Vehicle is also a creature.)
Whenever you cast a spell that targets one or more creatures or Vehicles you control, put that many +1/+1 counters on Arcee. Convert Arcee.

## Undersea Invader
{4}{U}{U} — Creature — Giant Rogue — 5/6 — common
Flash (You may cast this spell any time you could cast an instant.)
This creature enters tapped.

## Leonardo, Leader in Blue
{W} — Legendary Creature — Mutant Ninja Turtle — 2/1 — uncommon
Sneak {3}{W}{W} (You may cast this spell for {3}{W}{W} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
When Leonardo enters, if his sneak cost was paid, creatures you control get +2/+0 until end of turn.
{1}{W}: Leonardo gains first strike until end of turn.

## Heroic Return
{5}{W} — Instant — rare
This spell costs {2} less to cast if a creature is attacking you.
Return target creature card from your graveyard to the battlefield. If a Hero enters this way, it enters with two additional +1/+1 counters on it.

## Germinate Recruits
{2}{W} — Instant — rare
Create X 2/2 colorless Wizard Soldier creature tokens named Cadet, where X is the amount of life you gained this turn.

## Gollum the Abandoned
{1}{B} — Legendary Creature — Halfling Horror — 2/2 — uncommon
Gollum can't block.
When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
{2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Abstract Performance
{5}{U} — Sorcery — rare
Exile the top four cards of your library in a face-down pile, then exile the top four cards of your library in a face-up pile. An opponent chooses one of those piles. Put that pile into your graveyard. Look at the cards in the other pile. You may cast a spell from among them without paying its mana cost. Put the rest into your hand.

## Song of Inspiration
{3}{G}{G} — Instant — rare
Choose up to two target permanent cards in your graveyard. Roll a d20 and add the total mana value of those cards.
1—14 | Return those cards to your hand.
15+ | Return those cards to your hand. You gain life equal to their total mana value.

## Fyndhorn Druid
{2}{G} — Creature — Elf Druid — 2/2 — common
When this creature dies, if it was blocked this turn, you gain 4 life.

## Ecstatic Beauty
{2}{R} — Sorcery — rare
Exile the top three cards of your library. You may play those cards until end of turn. Put four time counters on each of those cards that has suspend.
Suspend 4—{R}

## Parallectric Feedback
{3}{R} — Instant — rare
Parallectric Feedback deals damage to target spell's controller equal to that spell's mana value.

## Hall of Triumph
{3} — Legendary Artifact — rare
As Hall of Triumph enters, choose a color.
Creatures you control of the chosen color get +1/+1.

## Frozen Shade
{2}{B} — Creature — Shade — 0/1 — common
{B}: This creature gets +1/+1 until end of turn.

## Trusty Packbeast
{2}{W} — Creature — Beast — 2/3 — common
When this creature enters, return target artifact card from your graveyard to your hand.

## Sage's Knowledge
{2}{U} — Sorcery — common
Return target sorcery card from your graveyard to your hand.

## Sylvok Battle-Chair
{4}{G}{G} — Artifact — Equipment — uncommon
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +4/+4 and has trample.
Equip {5}{G}{G}

## Throatseeker
{2}{B} — Creature — Vampire Ninja — 3/2 — uncommon
Unblocked attacking Ninjas you control have lifelink.

## Steel of the Godhead
{2}{W/U} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is white, it gets +1/+1 and has lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)
As long as enchanted creature is blue, it gets +1/+1 and can't be blocked.

## Edric, Spymaster of Trest
{1}{G}{U} — Legendary Creature — Elf Rogue — 2/2 — rare
Whenever a creature deals combat damage to one of your opponents, its controller may draw a card.

## Dead Weight
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -2/-2.

## Rules of Acquisition
{3}{U}{U} — Sorcery — uncommon
Choose one —
• Follow the 3rd Rule — Gain control of target nonland permanent an opponent controls. That opponent draws three cards.
• Follow the 98th Rule — Target opponent gains control of target nonland permanent you control. If they do, you draw three cards.

## Thoughtweft Imbuer
{3}{W} — Creature — Kithkin Advisor — 0/5 — uncommon
Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of Kithkin you control.

## Sulu, Space Swashbuckler
{1}{W} — Legendary Creature — Human Pilot — 2/2 — rare
First strike
Whenever Sulu becomes tapped, if an Equipment or Spacecraft entered the battlefield under your control this turn, draw a card.

## Guiltfeeder
{3}{B}{B} — Creature — Horror — 0/4 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature attacks and isn't blocked, defending player loses 1 life for each card in their graveyard.

## Zarichi Tiger
{3}{W} — Creature — Cat — 2/3 — common
{1}{W}, {T}: You gain 2 life.

## Souldrinker
{3}{B} — Creature — Spirit — 2/2 — uncommon
Pay 3 life: Put a +1/+1 counter on this creature.

## Unexpected Assistance
{3}{U}{U} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Draw three cards, then discard a card.

## Rising of the Day
{2}{R} — Enchantment — uncommon
Creatures you control have haste.
Legendary creatures you control get +1/+0.

## Rodeo Pyromancers
{3}{R} — Creature — Human Mercenary — 3/4 — common
Whenever you cast your first spell each turn, add {R}{R}.

## Worldwalker Helm
{2}{U} — Artifact — mythic
If you would create one or more artifact tokens, instead create those tokens plus an additional Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")
{1}{U}, {T}: Create a token that's a copy of target artifact token you control.

## Firmament Sage
{3}{U} — Creature — Human Wizard — 2/3 — uncommon
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, draw a card.

## Wildfire Eternal
{3}{R} — Creature — Zombie Jackal Cleric — 1/4 — rare
Afflict 4 (Whenever this creature becomes blocked, defending player loses 4 life.)
Whenever this creature attacks and isn't blocked, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Tarnation Vista
(no cost) — Land — mythic
This land enters tapped. As it enters, choose a color.
{T}: Add one mana of the chosen color.
{1}, {T}: For each color among monocolored permanents you control, add one mana of that color.

## Horned Helm
{2} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has trample.
{G}{G}: Attach this Equipment to target creature you control.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Velvetwing Butterflies // Gaze in Wonder
{2}{W} // {1}{W} — Creature — Insect // Instant — Adventure — 2/2 — common
Flying // Tap one or two target creatures. (Then exile this card. You may cast the creature later from exile.)

## Shielding Plax
{2}{G/U} — Enchantment — Aura — common
({G/U} can be paid with either {G} or {U}.)
Enchant creature
When this Aura enters, draw a card.
Enchanted creature can't be the target of spells or abilities your opponents control.

## Split-Tail Miko
{1}{W} — Creature — Fox Cleric — 1/1 — common
{W}, {T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Phenax, God of Deception
{3}{U}{B} — Legendary Enchantment Creature — God — 4/7 — mythic
Indestructible
As long as your devotion to blue and black is less than seven, Phenax isn't a creature.
Creatures you control have "{T}: Target player mills X cards, where X is this creature's toughness."

## Saheeli's Lattice // Mastercraft Raptor
{1}{R} — Artifact // Artifact Creature — Dinosaur — uncommon
When this artifact enters, you may discard a card. If you do, draw two cards.
Craft with one or more Dinosaurs {4}{R} ({4}{R}, Exile this artifact, Exile one or more Dinosaurs you control and/or Dinosaur cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Mastercraft Raptor's power is equal to the total power of the exiled cards used to craft it.

## Here Comes a New Hero!
{X}{2}{U} — Sorcery — rare
Target player draws X cards. Create a token that's a copy of up to one target creature with mana value X or less.

## Shigeki, Jukai Visionary
{1}{G} — Legendary Enchantment Creature — Snake Druid — 1/3 — rare
{1}{G}, {T}, Return Shigeki to its owner's hand: Reveal the top four cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest into your graveyard.
Channel — {X}{X}{G}{G}, Discard this card: Return X target nonlegendary cards from your graveyard to your hand.

## Tato Farmer
{2}{G} — Creature — Zombie Mutant Peasant — 1/4 — rare
Landfall — Whenever a land you control enters, you may get two rad counters.
{T}: Put target land card in a graveyard that was milled this turn onto the battlefield tapped under your control.

## Gaddock Teeg
{G}{W} — Legendary Creature — Kithkin Advisor — 2/2 — rare
Noncreature spells with mana value 4 or greater can't be cast.
Noncreature spells with {X} in their mana costs can't be cast.

## Marchesa's Infiltrator
{2}{U} — Creature — Human Rogue — 1/1 — uncommon
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
Whenever this creature deals combat damage to a player, draw a card.

## Mogg Flunkies
{1}{R} — Creature — Goblin — 3/3 — common
This creature can't attack or block alone.

## Skybridge Towers
(no cost) — Land — common
This land enters tapped.
{T}: Add {W} or {U}.
{2}{W}{U}, {T}, Sacrifice this land: Draw a card.

## Famished Worldsire
{5}{G}{G}{G} — Creature — Leviathan — 0/0 — mythic
Ward {3}
Devour land 3 (As this creature enters, you may sacrifice any number of lands. It enters with three times that many +1/+1 counters on it.)
When this creature enters, look at the top X cards of your library, where X is this creature's power. Put any number of land cards from among them onto the battlefield tapped, then shuffle.

## Despoiler of Souls
{B}{B} — Creature — Horror — 3/1 — rare
This creature can't block.
{B}{B}, Exile two other creature cards from your graveyard: Return this card from your graveyard to the battlefield.

## Malignus
{3}{R}{R} — Creature — Elemental Spirit — */* — mythic
Malignus's power and toughness are each equal to half the highest life total among your opponents, rounded up.
Damage that would be dealt by this creature can't be prevented.

## Sokka's Charge
{3}{W} — Enchantment — rare
During your turn, Allies you control have double strike and lifelink.

## Bramblewood Paragon
{1}{G} — Creature — Elf Warrior — 2/2 — uncommon
Each other Warrior creature you control enters with an additional +1/+1 counter on it.
Each creature you control with a +1/+1 counter on it has trample.

## Aid the Fallen
{1}{B} — Sorcery — common
Choose one or both —
• Return target creature card from your graveyard to your hand.
• Return target planeswalker card from your graveyard to your hand.

## Springmantle Cleric
{4}{G} — Creature — Elf Cleric — 2/3 — uncommon
This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

## Sensational Spider-Man
{1}{W}{U} — Legendary Creature — Spider Human Hero — 3/3 — rare
Whenever Sensational Spider-Man attacks, tap target creature defending player controls and put a stun counter on it. Then you may remove up to three stun counters from among all permanents. Draw cards equal to the number of stun counters removed this way.

## Burning Anger
{4}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: This creature deals damage equal to its power to any target."

## Healing Leaves
{G} — Instant — common
Choose one —
• Target player gains 3 life.
• Prevent the next 3 damage that would be dealt to any target this turn.

## Quina, Qu Gourmet
{2}{G} — Legendary Creature — Qu — 2/3 — uncommon
If one or more tokens would be created under your control, those tokens plus a 1/1 green Frog creature token are created instead.
{2}, Sacrifice a Frog: Put a +1/+1 counter on Quina.

## Garruk, Savage Herald
{4}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Reveal the top card of your library. If it's a creature card, put it into your hand. Otherwise, put it on the bottom of your library.
−2: Target creature you control deals damage equal to its power to another target creature.
−7: Until end of turn, creatures you control gain "You may have this creature assign its combat damage as though it weren't blocked."

## Storage Matrix
{3} — Artifact — rare
As long as this artifact is untapped, each player chooses artifact, creature, or land during their untap step. That player can untap only permanents of the chosen type this step.

## Prodigy's Prototype
{1}{W}{U} — Artifact — Vehicle — 3/4 — uncommon
Whenever one or more Vehicles you control attack, create a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Wire Surgeons
{4}{B}{B} — Creature — Human Artificer — 6/5 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Each artifact creature card in your graveyard has encore. Its encore cost is equal to its mana cost. (Exile it and pay its mana cost: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Echoing Truth
{1}{U} — Instant — common
Return target nonland permanent and all other permanents with the same name as that permanent to their owners' hands.

## Abzan Beastmaster
{2}{G} — Creature — Dog Shaman — 2/1 — uncommon
At the beginning of your upkeep, draw a card if you control the creature with the greatest toughness or tied for the greatest toughness.

## Arnim Zola, Bio-Fanatic
{2}{B} — Legendary Artifact Creature — Scientist Villain — 2/3 — uncommon
{3}, {T}: Create a tapped 2/1 black Villain creature token with menace. Activate only if there are two or more creature cards in your graveyard. (It can't be blocked except by two or more creatures.)

## Valor Made Real
{W} — Instant — common
Target creature can block any number of creatures this turn.

## Etched Slith
{1}{B} — Artifact Creature — Phyrexian Slith — 1/1 — uncommon
Menace
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. When you do, you may remove a counter from another target permanent or opponent.

## Spoils of Blood
{B} — Instant — rare
Create an X/X black Horror creature token, where X is the number of creatures that died this turn.

## Mirror Room // Fractured Realm
{2}{U} // {5}{U}{U} — Enchantment — Room // Enchantment — Room — mythic
When you unlock this door, create a token that's a copy of target creature you control, except it's a Reflection in addition to its other creature types.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // If a triggered ability of a permanent you control triggers, that ability triggers an additional time.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Pestilent Souleater
{5} — Artifact Creature — Phyrexian Insect — 3/3 — common
{B/P}: This creature gains infect until end of turn. ({B/P} can be paid with either {B} or 2 life. A creature with infect deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Tower of Eons
{4} — Artifact — rare
{8}, {T}: You gain 10 life.

## Strategic Betrayal
{1}{B} — Sorcery — uncommon
Target opponent exiles a creature they control and their graveyard.

## Valor's Flagship
{4}{W}{W}{W} — Legendary Artifact — Vehicle — 7/7 — mythic
Flying, first strike, lifelink
Crew 3
Cycling {X}{2}{W} ({X}{2}{W}, Discard this card: Draw a card.)
When you cycle this card, create X 1/1 colorless Pilot creature tokens with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

## Consign // Oblivion
{1}{U} // {4}{B} — Instant // Sorcery — uncommon
Return target nonland permanent to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Target opponent discards two cards.

## Isperia's Skywatch
{5}{U} — Creature — Vedalken Knight — 3/3 — common
Flying
When this creature enters, detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)

## Blur
{2}{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control.
Draw a card.

## Nyota Uhura, Communications
{2}{U} — Legendary Creature — Human Officer — 2/4 — rare
Hailing Frequencies — As Nyota Uhura enters, choose a number between 0 and 10.
Open a Channel — Whenever an opponent casts a spell with mana value equal to the chosen number, you draw a card.

## Merrow Harbinger
{3}{U} — Creature — Merfolk Wizard — 2/3 — uncommon
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
When this creature enters, you may search your library for a Merfolk card, reveal it, then shuffle and put that card on top.

## Shifting Grift
{U}{U} — Sorcery — uncommon
Spree (Choose one or more additional costs.)
+ {2} — Exchange control of two target creatures.
+ {1} — Exchange control of two target artifacts.
+ {1} — Exchange control of two target enchantments.

## Demonic Rising
{3}{B}{B} — Enchantment — rare
At the beginning of your end step, if you control exactly one creature, create a 5/5 black Demon creature token with flying.

## Foulmire Knight // Profane Insight
{B} // {2}{B} — Creature — Zombie Knight // Instant — Adventure — 1/1 — uncommon
Deathtouch // You draw a card and you lose 1 life. (Then exile this card. You may cast the creature later from exile.)

## Goblin Skycutter
{1}{R} — Creature — Goblin Warrior — 2/1 — common
Sacrifice this creature: It deals 2 damage to target creature with flying. That creature loses flying until end of turn.

## Fear of Impostors
{1}{U}{U} — Enchantment Creature — Nightmare — 3/2 — uncommon
Flash
When this creature enters, counter target spell. Its controller manifests dread. (That player looks at the top two cards of their library, then puts one onto the battlefield face down as a 2/2 creature and the other into their graveyard. If it's a creature card, it can be turned face up any time for its mana cost.)

## Rack and Ruin
{2}{R} — Instant — uncommon
Destroy two target artifacts.

## Temple Altisaur
{4}{W} — Creature — Dinosaur — 3/4 — rare
If a source would deal damage to another Dinosaur you control, prevent all but 1 of that damage.

## Eclipsed Merrow
{W/U}{W/U}{W/U} — Creature — Merfolk Scout — 2/3 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a Merfolk, Plains, or Island card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Mold Demon
{5}{B}{B} — Creature — Fungus Demon — 6/6 — rare
When this creature enters, sacrifice it unless you sacrifice two Swamps.

## Kami's Flare
{1}{R} — Instant — common
Kami's Flare deals 3 damage to target creature or planeswalker. Kami's Flare also deals 2 damage to that permanent's controller if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

## Death Baron
{1}{B}{B} — Creature — Zombie Wizard — 2/2 — rare
Skeletons you control and other Zombies you control get +1/+1 and have deathtouch. (Any amount of damage they deal to a creature is enough to destroy it.)

## Gigantoad
{3}{G} — Creature — Frog — 4/4 — common
As long as you control seven or more lands, this creature gets +2/+2.

## Watchful Radstag
{2}{G} — Creature — Elk Mutant — 2/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever this creature evolves, create a token that's a copy of it.

## Marble Gargoyle
{2}{W} — Artifact Creature — Gargoyle — 2/2 — common
Flying
{W}: This creature gets +0/+1 until end of turn.

## Skybeast Tracker
{3}{G} — Creature — Giant Archer — 2/4 — common
Reach
Whenever you cast a spell with mana value 5 or greater, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Skalla Wolf
{3}{G}{G} — Creature — Wolf Spirit — 3/3 — rare
When this creature enters, look at the top five cards of your library. You may reveal a green card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Defang
{1}{W} — Enchantment — Aura — common
Enchant creature
Prevent all damage that would be dealt by enchanted creature.

## Mirari
{5} — Legendary Artifact — rare
Whenever you cast an instant or sorcery spell, you may pay {3}. If you do, copy that spell. You may choose new targets for the copy.

## Covert Cutpurse // Covetous Geist
{2}{B} — Creature — Human Rogue // Creature — Spirit Rogue — 2/1 — uncommon
When this creature enters, destroy target creature you don't control that was dealt damage this turn.
Disturb {4}{B} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, deathtouch
If Covetous Geist would be put into a graveyard from anywhere, exile it instead.

## Liminal Hold
{3}{W} — Enchantment — common
When this enchantment enters, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

## Rhystic Lightning
{2}{R} — Instant — common
Rhystic Lightning deals 4 damage to any target unless that permanent's controller or that player pays {2}. If they do, Rhystic Lightning deals 2 damage to the permanent or player.

## Bitterbloom Bearer
{B}{B} — Creature — Faerie Rogue — 1/1 — mythic
Flash
Flying
At the beginning of your upkeep, you lose 1 life and create a 1/1 blue and black Faerie creature token with flying.

## Turn to Dust
{G} — Instant — common
Destroy target Equipment. Add {G}.

## G'raha Tia, Scion Reborn
{W}{U}{B} — Legendary Creature — Cat Wizard — 2/3 — mythic
Lifelink
Throw Wide the Gates — Whenever you cast a noncreature spell, you may pay X life, where X is that spell's mana value. If you do, create a 1/1 colorless Hero creature token and put X +1/+1 counters on it. Do this only once each turn.

## Hungry for More
{B}{R} — Sorcery — uncommon
Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Carom
{1}{W} — Instant — common
The next 1 damage that would be dealt to target creature this turn is dealt to another target creature instead.
Draw a card.

## Tatyova, Steward of Tides
{G}{G}{U} — Legendary Creature — Merfolk Druid — 3/3 — uncommon
Land creatures you control have flying.
Whenever a land you control enters, if you control seven or more lands, up to one target land you control becomes a 3/3 Elemental creature with haste. It's still a land.

## Curse of Chains
{1}{W/U} — Enchantment — Aura — common
Enchant creature
At the beginning of each upkeep, tap enchanted creature.

## Gorion, Wise Mentor
{G}{W}{U} — Legendary Creature — Human Wizard — 3/4 — rare
Vigilance
Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

## Patrolling Peacemaker
{2}{W} — Artifact Creature — Robot Soldier — 0/0 — rare
This creature enters with two +1/+1 counters on it.
Whenever an opponent commits a crime, proliferate. (They commit a crime if they target an opponent, anything an opponent controls, and/or cards in an opponent's graveyard. To proliferate, you choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Scatter to the Winds
{1}{U}{U} — Instant — rare
Counter target spell.
Awaken 3—{4}{U}{U} (If you cast this spell for {4}{U}{U}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Blacksmith's Talent
{R} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a colorless Equipment artifact token named Sword with "Equipped creature gets +1/+1" and equip {2}.
{2}{R}: Level 2
At the beginning of combat on your turn, attach target Equipment you control to up to one target creature you control.
{3}{R}: Level 3
During your turn, equipped creatures you control have double strike and haste.

## Midnight Covenant
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{B}: This creature gets +1/+1 until end of turn."

## Morgue Thrull
{2}{B} — Creature — Thrull — 2/2 — common
Sacrifice this creature: Mill three cards.

## HULK SMASH!
{1}{R} — Instant — common
Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
Choose one. If this spell was cast using teamwork, choose both instead.
• Destroy target noncreature artifact.
• Target creature you control deals damage equal to its power to target creature an opponent controls.

## Huatli's Spurring
{R} — Instant — uncommon
Target creature gets +2/+0 until end of turn. If you control a Huatli planeswalker, that creature gets +4/+0 until end of turn instead.

## Volrath the Fallen
{3}{B}{B}{B} — Legendary Creature — Phyrexian Shapeshifter — 6/4 — rare
{1}{B}, Discard a creature card: Volrath gets +X/+X until end of turn, where X is the discarded card's mana value.

## Athreos, God of Passage
{1}{W}{B} — Legendary Enchantment Creature — God — 5/4 — mythic
Indestructible
As long as your devotion to white and black is less than seven, Athreos isn't a creature.
Whenever another creature you own dies, return it to your hand unless target opponent pays 3 life.

## Starry-Eyed Skyrider
{2}{W} — Creature — Human Scout — 1/3 — uncommon
Flying
Whenever this creature attacks, another target creature you control gains flying until end of turn.
Attacking tokens you control have flying.

## Atomize
{2}{B}{G} — Instant — rare
Destroy target nonland permanent. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Hire a Crew
{2}{R} — Instant — common
Create a 2/1 black Villain creature token with menace, then creatures you control get +1/+0 until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Cephalid Looter
{2}{U} — Creature — Octopus Rogue — 2/1 — common
{T}: Target player draws a card, then discards a card.

## Returned Reveler
{1}{B} — Creature — Zombie Satyr — 1/3 — common
When this creature dies, each player mills three cards.

## Claim of Erebos
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{1}{B}, {T}: Target player loses 2 life."

## Freed from the Real
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
{U}: Tap enchanted creature.
{U}: Untap enchanted creature.

## Sizzling Changeling
{2}{R} — Creature — Shapeshifter — 3/2 — uncommon
Changeling (This card is every creature type.)
When this creature dies, exile the top card of your library. Until the end of your next turn, you may play that card.

## Everything Pizza
{2} — Artifact — Food — uncommon
When this artifact enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{2}{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Target player gains 3 life and draws a card. Each of your opponents discards a card. This artifact deals 3 damage to any target. Put three +1/+1 counters on up to one target creature.

## Hopeful Eidolon
{W} — Enchantment Creature — Spirit — 1/1 — common
Bestow {3}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Enchanted creature gets +1/+1 and has lifelink.

## Troubled Healer
{2}{W} — Creature — Human Cleric — 1/2 — common
Sacrifice a land: Prevent the next 2 damage that would be dealt to any target this turn.

## Mad Dog
{1}{R} — Creature — Dog — 2/2 — common
At the beginning of your end step, if this creature didn't attack or come under your control this turn, sacrifice it.

## Blood on the Snow
{4}{B}{B} — Snow Sorcery — rare
Choose one —
• Destroy all creatures.
• Destroy all planeswalkers.
Then return a creature or planeswalker card with mana value X or less from your graveyard to the battlefield, where X is the amount of {S} spent to cast this spell. ({S} is mana from a snow source.)

## Axgard Cavalry
{1}{R} — Creature — Dwarf Berserker — 2/2 — common
{T}: Target creature gains haste until end of turn. (It can attack and {T} this turn.)

## Atarka's Command
{R}{G} — Instant — rare
Choose two —
• Your opponents can't gain life this turn.
• Atarka's Command deals 3 damage to each opponent.
• You may put a land card from your hand onto the battlefield.
• Creatures you control get +1/+1 and gain reach until end of turn.

## Gloom Ripper
{3}{B}{B} — Creature — Elf Assassin — 4/4 — rare
When this creature enters, target creature you control gets +X/+0 until end of turn and up to one target creature an opponent controls gets -0/-X until end of turn, where X is the number of Elves you control plus the number of Elf cards in your graveyard.

## Morbid Curiosity
{1}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw cards equal to the mana value of the sacrificed permanent.

## Lash of the Balrog
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or pay {4}.
Destroy target creature.

## Captured Sunlight
{2}{G}{W} — Sorcery — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
You gain 4 life.

## Cabal Shrine
{1}{B}{B} — Enchantment — rare
Whenever a player casts a spell, that player discards X cards, where X is the number of cards in all graveyards with the same name as that spell.

## Cha'DIch Investigator
{4}{B} — Creature — Klingon Warrior — 4/4 — common
When this creature enters, create a 2/1 red Klingon Warrior creature token with haste.

## Spindrift Drake
{U} — Creature — Drake — 2/1 — common
Flying
At the beginning of your upkeep, sacrifice this creature unless you pay {U}.

## Vaultbreaker
{3}{R} — Creature — Orc Rogue — 4/2 — uncommon
Whenever this creature attacks, you may discard a card. If you do, draw a card.
Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Frenzied Rage
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

## Bulette
{3}{G} — Creature — Beast — 3/3 — common
At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Bearscape
{1}{G}{G} — Enchantment — rare
{1}{G}, Exile two cards from your graveyard: Create a 2/2 green Bear creature token.

## Subterfuge
{4}{U} — Creature — Elemental Incarnation — 3/5 — rare
When this creature enters, target creature gains flying and "Whenever this creature deals combat damage to a player, draw that many cards" until end of turn.
Encore {7}{U}{U} ({7}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Dralnu's Crusade
{1}{B}{R} — Enchantment — uncommon
All Goblins get +1/+1.
All Goblins are black and are Zombies in addition to their other creature types.

## People of the Woods
{G}{G} — Creature — Human — 1/* — uncommon
People of the Woods's toughness is equal to the number of Forests you control.

## Hylda's Crown of Winter
{3} — Legendary Artifact — rare
{1}, {T}: Tap target creature. This ability costs {1} less to activate during your turn.
{3}, Sacrifice Hylda's Crown of Winter: Draw a card for each tapped creature your opponents control.

## Den Protector
{1}{G} — Creature — Human Warrior — 2/1 — rare
Creatures with power less than this creature's power can't block it.
Megamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, return target card from your graveyard to your hand.

## Mothers Yamazaki
{2}{R}{W} — Legendary Creature — Human Samurai — 2/2 — rare
Partner with itself (When this enters, target player may put Mothers Yamazaki into their hand from their library, then shuffle. A Commander deck can include two of this card, and they can be your commanders.)
As long as you control exactly two permanents named Mothers Yamazaki, the "legend rule" doesn't apply to them, and Samurai you control get +2/+2 and have vigilance and haste.

## Fade from Memory
{B} — Instant — uncommon
Exile target card from a graveyard.
Cycling {B} ({B}, Discard this card: Draw a card.)

## Drogskol Shieldmate
{2}{W} — Creature — Spirit Soldier — 2/3 — common
Flash
When this creature enters, other creatures you control get +0/+1 until end of turn.

## Krark-Clan Engineers
{3}{R} — Creature — Goblin Artificer — 2/2 — uncommon
{R}, Sacrifice two artifacts: Destroy target artifact.

## Casualties of War
{2}{B}{B}{G}{G} — Sorcery — rare
Choose one or more —
• Destroy target artifact.
• Destroy target creature.
• Destroy target enchantment.
• Destroy target land.
• Destroy target planeswalker.

## Arbalest Elite
{2}{W}{W} — Creature — Human Archer — 2/3 — uncommon
{2}{W}, {T}: This creature deals 3 damage to target attacking or blocking creature. This creature doesn't untap during your next untap step.

## Chronic Flooding
{1}{U} — Enchantment — Aura — common
Enchant land
Whenever enchanted land becomes tapped, its controller mills three cards.

## Mentor's Guidance
{2}{U} — Sorcery — uncommon
When you cast this spell, copy it if you control a planeswalker, Cleric, Druid, Shaman, Warlock, or Wizard.
Scry 1, then draw a card.

## Ghastly Gloomhunter
{1}{B} — Creature — Zombie Bat — 1/1 — common
Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
Flying, lifelink
If this creature was kicked, it enters with two +1/+1 counters on it.

## Flood of Tears
{4}{U}{U} — Sorcery — rare
Return all nonland permanents to their owners' hands. If you return four or more nontoken permanents you control this way, you may put a permanent card from your hand onto the battlefield.

## Braids, Cabal Minion
{2}{B}{B} — Legendary Creature — Human Minion — 2/2 — rare
At the beginning of each player's upkeep, that player sacrifices an artifact, creature, or land of their choice.

## Watchful Naga
{2}{G} — Creature — Snake Wizard — 2/2 — uncommon
You may exert this creature as it attacks. When you do, draw a card. (An exerted creature won't untap during your next untap step.)

## Mirozel
{3}{U} — Creature — Illusion — 2/3 — uncommon
Flying
When this creature becomes the target of a spell or ability, return this creature to its owner's hand.

## Imposing Sovereign
{1}{W} — Creature — Human Noble — 2/1 — rare
Creatures your opponents control enter tapped.
