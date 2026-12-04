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

## Llanowar Mentor
{G} — Creature — Elf Spellshaper — 1/1 — uncommon
{G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

## Veteran Armorsmith
{W}{W} — Creature — Human Soldier — 2/3 — common
Other Soldier creatures you control get +0/+1.

## Neheb, Dreadhorde Champion
{2}{R}{R} — Legendary Creature — Zombie Minotaur Warrior — 5/4 — rare
Trample
Whenever Neheb deals combat damage to a player or planeswalker, you may discard any number of cards. If you do, draw that many cards and add that much {R}. Until end of turn, you don't lose this mana as steps and phases end.

## Saberclaw Golem
{5} — Artifact Creature — Golem — 4/2 — common
{R}: This creature gains first strike until end of turn.

## Kalemne's Captain
{3}{W}{W} — Creature — Giant Soldier — 5/5 — rare
Vigilance
{5}{W}{W}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, exile all artifacts and enchantments.

## Emergent Ultimatum
{B}{B}{G}{G}{G}{U}{U} — Sorcery — rare
Search your library for up to three monocolored cards with different names and exile them. An opponent chooses one of those cards. Shuffle that card into your library. You may cast the other cards without paying their mana costs. Exile Emergent Ultimatum.

## Aetherling
{4}{U}{U} — Creature — Shapeshifter — 4/5 — rare
{U}: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
{U}: This creature can't be blocked this turn.
{1}: This creature gets +1/-1 until end of turn.
{1}: This creature gets -1/+1 until end of turn.

## Eject the Warp Core
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Spider-Man 2099
{U}{R} — Legendary Creature — Spider Human Hero — 2/3 — rare
From the Future — You can't cast Spider-Man 2099 during your first, second, or third turns of the game.
Double strike, vigilance
At the beginning of your end step, if you've played a land or cast a spell this turn from anywhere other than your hand, Spider-Man 2099 deals damage equal to his power to any target.

## Nurturing Licid
{1}{G} — Creature — Licid — 1/1 — uncommon
{G}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {G} to end this effect.
{G}: Regenerate enchanted creature.

## Organic Avulsion Unit
{2}{B} — Artifact Creature — Borg — 2/3 — uncommon
{2}: Artifact creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Narfi, Betrayer King
{3}{U}{B} — Legendary Snow Creature — Zombie Wizard — 4/3 — uncommon
Other snow and Zombie creatures you control get +1/+1.
{S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

## Shriekgeist
{1}{U} — Creature — Spirit — 1/1 — common
Flying
Whenever this creature deals combat damage to a player, that player mills two cards.

## Honden of Night's Reach
{3}{B} — Legendary Enchantment — Shrine — uncommon
At the beginning of your upkeep, target opponent discards a card for each Shrine you control.

## Armament Master
{W}{W} — Creature — Kor Soldier — 2/2 — rare
Other Kor creatures you control get +2/+2 for each Equipment attached to this creature.

## Drudge Skeletons
{1}{B} — Creature — Skeleton — 1/1 — common
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Emmessi Tome
{4} — Artifact — Book — uncommon
{5}, {T}: Draw two cards, then discard a card.

## Great Whale
{5}{U}{U} — Creature — Whale — 5/5 — rare
When this creature enters, untap up to seven lands.

## Goblin Spy
{R} — Creature — Goblin Rogue — 1/1 — uncommon
Play with the top card of your library revealed.

## Corrosive Gale
{X}{G/P} — Sorcery — uncommon
({G/P} can be paid with either {G} or 2 life.)
Corrosive Gale deals X damage to each creature with flying.

## Cliffhaven Vampire
{2}{W}{B} — Creature — Vampire Warrior Ally — 2/4 — uncommon
Flying
Whenever you gain life, each opponent loses 1 life.

## Sibsig Appraiser
{2}{U} — Creature — Zombie Advisor — 2/1 — common
When this creature enters, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Urborg Panther
{2}{B} — Creature — Nightstalker Cat — 2/2 — common
{B}, Sacrifice this creature: Destroy target creature blocking it.
Sacrifice a creature named Feral Shadow, a creature named Breathstealer, and this creature: Search your library for a card named Spirit of the Night, put that card onto the battlefield, then shuffle.

## Audacious Thief
{2}{B} — Creature — Human Rogue — 2/2 — common
Whenever this creature attacks, you draw a card and you lose 1 life.

## Phelia, Exuberant Shepherd
{1}{W} — Legendary Creature — Dog — 2/2 — rare
Flash
Whenever Phelia attacks, exile up to one other target nonland permanent. At the beginning of the next end step, return that card to the battlefield under its owner's control. If it entered under your control, put a +1/+1 counter on Phelia.

## Nim Devourer
{3}{B}{B} — Creature — Zombie — 4/1 — rare
This creature gets +1/+0 for each artifact you control.
{B}{B}: Return this card from your graveyard to the battlefield, then sacrifice a creature. Activate only during your upkeep.

## Mass Appeal
{2}{U} — Sorcery — uncommon
Draw a card for each Human you control.

## Printlifter Ooze
{1}{G} — Creature — Ooze — 2/2 — rare
Deathtouch
Whenever this creature or another creature you control is turned face up, create a 0/0 green Ooze creature token with trample. The token enters with X +1/+1 counters on it, where X is the number of other creatures you control.
Disguise {3}{G}

## Soulshriek
{B} — Instant — common
Target creature you control gets +X/+0 until end of turn, where X is the number of creature cards in your graveyard. Sacrifice that creature at the beginning of the next end step.

## Mnemonic Betrayal
{1}{U}{B} — Sorcery — mythic
Exile all opponents' graveyards. You may cast spells from among those cards this turn, and mana of any type can be spent to cast them. At the beginning of the next end step, if any of those cards remain exiled, return them to their owners' graveyards.
Exile Mnemonic Betrayal.

## Zur's Weirding
{3}{U} — Enchantment — rare
Players play with their hands revealed.
If a player would draw a card, they reveal it instead. Then any other player may pay 2 life. If a player does, put that card into its owner's graveyard. Otherwise, that player draws a card.

## Eriette's Tempting Apple
{4} — Legendary Artifact — Food — uncommon
When Eriette's Tempting Apple enters, gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
{2}, {T}, Sacrifice Eriette's Tempting Apple: You gain 3 life.
{2}, {T}, Sacrifice Eriette's Tempting Apple: Target opponent loses 3 life.

## Aura Graft
{1}{U} — Instant — uncommon
Gain control of target Aura that's attached to a permanent. Attach it to another permanent it can enchant.

## Stocking the Pantry
{G} — Enchantment — uncommon
Whenever you put one or more +1/+1 counters on a creature you control, put a supply counter on this enchantment.
{2}, Remove a supply counter from this enchantment: Draw a card.

## Split the Spoils
{2}{G} — Sorcery — uncommon
Exile up to five target permanent cards from your graveyard and separate them into two piles. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard. (Piles can be empty.)

## Master Warcraft
{2}{R/W}{R/W} — Instant — rare
Cast this spell only before attackers are declared.
You choose which creatures attack this turn.
You choose which creatures block this turn and how those creatures block.

## Contagion Engine
{6} — Artifact — rare
When this artifact enters, put a -1/-1 counter on each creature target player controls.
{4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

## Slippery Scoundrel
{2}{U} — Creature — Human Pirate — 2/2 — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
As long as you have the city's blessing, this creature has hexproof and can't be blocked.

## Maraleaf Rider
{1}{G} — Creature — Elf Knight — 3/1 — common
Sacrifice a Food: Target creature blocks this creature this turn if able.

## Mindlock Orb
{3}{U} — Artifact — rare
Players can't search libraries.

## Makeshift Munitions
{1}{R} — Enchantment — common
{1}, Sacrifice an artifact or creature: This enchantment deals 1 damage to any target.

## Slaughter Specialist
{1}{B} — Creature — Vampire Warrior — 3/3 — rare
When this creature enters, each opponent creates a 1/1 white Human creature token.
Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

## Spirespine
{2}{G} — Enchantment Creature — Beast — 4/1 — uncommon
Bestow {4}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature blocks each combat if able.
Enchanted creature gets +4/+1 and blocks each combat if able.

## Cobalt Golem
{4} — Artifact Creature — Golem — 2/3 — common
{1}{U}: This creature gains flying until end of turn.

## Flock Impostor
{2}{W} — Creature — Shapeshifter — 2/2 — uncommon
Changeling (This card is every creature type.)
Flash
Flying
When this creature enters, return up to one other target creature you control to its owner's hand.

## Nylea's Colossus
{6}{G} — Enchantment Creature — Giant — 6/6 — rare
Constellation — Whenever this creature or another enchantment you control enters, double target creature's power and toughness until end of turn.

## Zealous Conscripts
{4}{R} — Creature — Human Warrior — 3/3 — rare
Haste
When this creature enters, gain control of target permanent until end of turn. Untap that permanent. It gains haste until end of turn.

## Pull Through the Weft
{3}{G}{G} — Sorcery — uncommon
Return up to two target nonland permanent cards from your graveyard to your hand, then return up to two target land cards from your graveyard to the battlefield tapped.

## Magma Pummeler
{X}{R}{R} — Creature — Elemental — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it. When one or more counters are removed from this creature this way, it deals that much damage to any target.

## Sigil of the Nayan Gods
{1}{G}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 for each creature you control.
Cycling {G/W} ({G/W}, Discard this card: Draw a card.)

## Resounding Silence
{3}{W} — Instant — common
Exile target attacking creature.
Cycling {5}{G}{W}{U} ({5}{G}{W}{U}, Discard this card: Draw a card.)
When you cycle this card, exile up to two target attacking creatures.

## Elvish Archdruid
{1}{G}{G} — Creature — Elf Druid — 2/2 — rare
Other Elf creatures you control get +1/+1.
{T}: Add {G} for each Elf you control.

## Invert Polarity
{U}{U}{R} — Instant — rare
Choose target spell, then flip a coin. If you win the flip, gain control of that spell and you may choose new targets for it. If you lose the flip, counter that spell.

## Liliana, Death Wielder
{5}{B}{B} — Legendary Planeswalker — Liliana — mythic
+2: Put a -1/-1 counter on up to one target creature.
−3: Destroy target creature with a -1/-1 counter on it.
−10: Return all creature cards from your graveyard to the battlefield.

## Sling-Gang Lieutenant
{3}{B} — Creature — Goblin — 1/1 — uncommon
When this creature enters, create two 1/1 red Goblin creature tokens.
Sacrifice a Goblin: Target player loses 1 life and you gain 1 life.

## Giant Beaver
{3}{G} — Creature — Beaver Mount — 4/4 — common
Vigilance
Whenever this creature attacks while saddled, put a +1/+1 counter on target creature that saddled it this turn.
Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Technodrome
{2} — Artifact Creature — Construct — 3/3 — mythic
Reach, trample
This creature can't attack or block unless its power is 6 or greater.
{T}, Sacrifice another artifact: Draw a card. Put a +1/+1 counter on this creature.

## Clay-Fired Bricks // Cosmium Kiln
{1}{W} — Artifact // Artifact — uncommon
When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
Creatures you control get +1/+1.

## Drover of the Mighty
{1}{G} — Creature — Human Druid — 1/1 — uncommon
This creature gets +2/+2 as long as you control a Dinosaur.
{T}: Add one mana of any color.

## Contract Hero
{2}{R} — Creature — Human Mercenary Hero — 2/3 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

## Claim the Firstborn
{R} — Sorcery — uncommon
Gain control of target creature with mana value 3 or less until end of turn. Untap that creature. It gains haste until end of turn.

## Methods of the Mighty
{3}{W} — Instant — rare
Choose one or more —
• Destroy target artifact.
• Destroy target tapped creature.
• Put a +1/+1 counter on each creature you control.

## Vildin-Pack Outcast // Dronepack Kindred
{4}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 4/4 — common
Trample
{R}: This creature gets +1/-1 until end of turn.
{5}{R}{R}: Transform this creature. // Trample
{1}: This creature gets +1/+0 until end of turn.

## Spring-Loaded Sawblades // Bladewheel Chariot
{1}{W} — Artifact // Artifact — Vehicle — uncommon
Flash
When this artifact enters, it deals 5 damage to target tapped creature an opponent controls.
Craft with artifact {3}{W} ({3}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Tap two other untapped artifacts you control: This Vehicle becomes an artifact creature until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Veteran Motorist
{R}{W} — Creature — Dwarf Pilot — 3/1 — uncommon
When this creature enters, scry 2.
Whenever this creature crews a Vehicle, that Vehicle gets +1/+1 until end of turn.

## Malakir Rebirth // Malakir Mire
{B} — Instant // Land — uncommon
Choose target creature. You lose 2 life. Until end of turn, that creature gains "When this creature dies, return it to the battlefield tapped under its owner's control." // This land enters tapped.
{T}: Add {B}.

## Stonework Packbeast
{2} — Artifact Creature — Beast — 2/1 — common
Stonework Packbeast is also a Cleric, Rogue, Warrior, and Wizard.
{2}: Add one mana of any color.

## Carrion Wall
{1}{B}{B} — Creature — Wall — 3/2 — uncommon
Defender (This creature can't attack.)
{1}{B}: Regenerate this creature.

## Pick Up the Pace
{1}{R} — Enchantment — rare
Whenever a creature you control that entered this turn attacks, exile the top card of your library.
You may play cards exiled with this enchantment as long as you attacked this turn.

## Lightform
{1}{W}{W} — Enchantment — uncommon
When this enchantment enters, it becomes an Aura with enchant creature. Manifest the top card of your library and attach this enchantment to it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Enchanted creature has flying and lifelink.

## Veteran Warleader
{1}{G}{W} — Creature — Human Soldier Ally — */* — rare
Veteran Warleader's power and toughness are each equal to the number of creatures you control.
Tap another untapped Ally you control: This creature gains your choice of first strike, vigilance, or trample until end of turn.

## Stallion of Ashmouth
{3}{B} — Creature — Nightmare Horse — 3/3 — common
Delirium — {1}{B}: This creature gets +1/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

## Omen Machine
{6} — Artifact — rare
Players can't draw cards.
At the beginning of each player's draw step, that player exiles the top card of their library. If it's a land card, the player puts it onto the battlefield. Otherwise, the player casts it without paying its mana cost if able.

## Fire Nation Sentinels
{3}{B}{B} — Creature — Human Soldier — 4/4 — rare
Whenever a nontoken creature an opponent controls dies, put a +1/+1 counter on each creature you control.

## Planetarium of Wan Shi Tong
{6} — Legendary Artifact — mythic
{1}, {T}: Scry 2.
Whenever you scry or surveil, look at the top card of your library. You may cast that card without paying its mana cost. Do this only once each turn. (Look at the card after you scry or surveil.)

## Sword of the Paruns
{4} — Artifact — Equipment — rare
As long as equipped creature is tapped, tapped creatures you control get +2/+0.
As long as equipped creature is untapped, untapped creatures you control get +0/+2.
{3}: You may tap or untap equipped creature.
Equip {3}

## Great Hall of the Biblioplex
(no cost) — Land — rare
{T}: Add {C}.
{T}, Pay 1 life: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
{5}: If this land isn't a creature, it becomes a 2/4 Wizard creature with "Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn." It's still a land.

## Dr. McCoy, Surly Surgeon
{2}{W}{W} — Legendary Creature — Human Doctor — 2/2 — uncommon
When Dr. McCoy enters, put a +1/+1 counter on another target creature you control.
If another creature you control with a +1/+1 counter on it would be destroyed, instead remove all +1/+1 counters from it and all damage already dealt to it is healed.

## Stench of Decay
{1}{B}{B} — Instant — common
Nonartifact creatures get -1/-1 until end of turn.

## Patron of the Kitsune
{4}{W}{W} — Legendary Creature — Spirit — 5/6 — rare
Fox offering (You may cast this spell any time you could cast an instant by sacrificing a Fox and paying the difference in mana costs between this and the sacrificed Fox. Mana cost includes color.)
Whenever a creature attacks, you may gain 1 life.

## Munitions Expert
{B}{R} — Creature — Goblin — 1/1 — uncommon
Flash
When this creature enters, you may have it deal damage to target creature or planeswalker equal to the number of Goblins you control.

## Magitek Armor
{3}{W} — Artifact — Vehicle — 4/4 — uncommon
When this Vehicle enters, create a 1/1 colorless Hero creature token.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Basalt Golem
{5} — Artifact Creature — Golem — 2/4 — uncommon
This creature can't be blocked by artifact creatures.
Whenever this creature becomes blocked by a creature, that creature's controller sacrifices it at end of combat. If the player does, they create a 0/2 colorless Wall artifact creature token with defender.

## Guardian Automaton
{4} — Artifact Creature — Construct — 3/3 — common
When this creature dies, you gain 3 life.

## Armory Paladin
{1}{R}{W} — Creature — Human Knight — 3/3 — rare
Trample
Whenever you cast an Aura or Equipment spell, exile the top card of your library. You may play that card until the end of your next turn.

## Mob
{4}{B} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target creature.

## Glissa Sunslayer
{1}{B}{G} — Legendary Creature — Phyrexian Zombie Elf — 3/3 — rare
First strike, deathtouch
Whenever Glissa Sunslayer deals combat damage to a player, choose one —
• You draw a card and lose 1 life.
• Destroy target enchantment.
• Remove up to three counters from target permanent.

## Dauntless Aven
{2}{W} — Creature — Bird Warrior — 2/1 — common
Flying
Whenever this creature attacks, untap target creature you control.

## Warden of the Eye
{2}{U}{R}{W} — Creature — Djinn Wizard — 3/3 — uncommon
When this creature enters, return target noncreature, nonland card from your graveyard to your hand.

## Lazav, the Multifarious
{U}{B} — Legendary Creature — Shapeshifter — 1/3 — mythic
When Lazav enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{X}: Lazav becomes a copy of target creature card in your graveyard with mana value X, except its name is Lazav, the Multifarious, it's legendary in addition to its other types, and it has this ability.

## Invasion of Ergamon // Truga Cliffcharger
{R}{G} — Battle — Siege // Creature — Rhino — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

## Benevolent Hydra
{X}{G}{G} — Creature — Hydra — 1/1 — rare
This creature enters with X +1/+1 counters on it.
If one or more +1/+1 counters would be put on another creature you control, that many plus one +1/+1 counters are put on it instead.
{T}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on another target creature you control.

## Hanweir Watchkeep // Bane of Hanweir
{2}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf — 1/5 — common
Defender
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // This creature attacks each combat if able.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Battlewing Mystic
{1}{U} — Creature — Bird Wizard — 2/1 — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Flying
When this creature enters, if it was kicked, discard your hand, then draw two cards.

## Coiling Woodworm
{2}{G} — Creature — Insect Worm — */1 — uncommon
Coiling Woodworm's power is equal to the number of Forests on the battlefield.

## Centaur Chieftain
{3}{G} — Creature — Centaur — 3/3 — uncommon
Haste
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, creatures you control get +1/+1 and gain trample until end of turn."

## Oroku Saki, Shredder Rising
{2}{B} — Legendary Creature — Human Ninja — 3/1 — common
Sneak {1}{B} (You may cast this spell for {1}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Whenever Oroku Saki deals combat damage to a player, you draw a card and lose 1 life.

## Overwhelmed Archivist // Archive Haunt
{2}{U} — Creature — Human Wizard // Creature — Spirit Wizard — 3/2 — uncommon
When this creature enters, draw a card, then discard a card.
Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
Whenever this creature attacks, draw a card, then discard a card.
If Archive Haunt would be put into a graveyard from anywhere, exile it instead.

## Endless Foot Assault
{2}{W} — Enchantment — rare
Squad {1}{W} (As an additional cost to cast this spell, you may pay {1}{W} any number of times. When this enchantment enters, create that many tokens that are copies of it.)
Whenever you attack, for each opponent, create a 1/1 black Ninja creature token that's tapped and attacking that player.

## Skystrike Officer
{2}{U} — Creature — Human Soldier — 2/3 — rare
Flying
Whenever this creature attacks, create a 1/1 colorless Soldier artifact creature token.
Tap three untapped Soldiers you control: Draw a card.

## Band Together
{2}{G} — Instant — common
Up to two target creatures you control each deal damage equal to their power to another target creature.

## Gravestone Strider
{2} — Artifact Creature — Golem — 1/3 — common
{1}: Add one mana of any color. Activate only once each turn.
{2}, Exile this card from your graveyard: Exile target card from a graveyard.

## Can't Stay Away
{W}{B} — Sorcery — rare
Return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains "If this creature would die, exile it instead."
Flashback {3}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Migrating Ketradon
{4}{G}{G} — Creature — Dinosaur — 6/6 — common
Reach
When this creature enters, you gain 4 life.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Rakdos Cluestone
{3} — Artifact — common
{T}: Add {B} or {R}.
{B}{R}, {T}, Sacrifice this artifact: Draw a card.

## Faerie Dreamthief
{B} — Creature — Faerie Warlock — 1/1 — uncommon
Flying
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{2}{B}, Exile this card from your graveyard: You draw a card and you lose 1 life.

## Coerced Confession
{4}{U/B} — Sorcery — uncommon
Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

## Questing Druid // Seek the Beast
{1}{G} // {1}{R} — Creature — Human Druid // Instant — Adventure — 1/1 — rare
Whenever you cast a spell that's white, blue, black, or red, put a +1/+1 counter on this creature. // Exile the top two cards of your library. Until your next end step, you may play those cards.

## Defense of the Heart
{3}{G} — Enchantment — rare
At the beginning of your upkeep, if an opponent controls three or more creatures, sacrifice this enchantment, search your library for up to two creature cards, put those cards onto the battlefield, then shuffle.

## Slobad, Goblin Tinkerer
{1}{R} — Legendary Creature — Goblin Artificer — 1/2 — rare
Sacrifice an artifact: Target artifact gains indestructible until end of turn.

## Wreak Havoc
{2}{R}{G} — Sorcery — uncommon
This spell can't be countered.
Destroy target artifact or land.

## Sunforger
{3} — Artifact — Equipment — rare
Equipped creature gets +4/+0.
{R}{W}, Unattach this Equipment: Search your library for a red or white instant card with mana value 4 or less and cast that card without paying its mana cost. Then shuffle.
Equip {3}

## Nahiri's Lithoforming
{X}{R}{R} — Sorcery — rare
Sacrifice X lands. For each land sacrificed this way, draw a card. You may play X additional lands this turn. Lands you control enter tapped this turn.

## Rakdos, Lord of Riots
{B}{B}{R}{R} — Legendary Creature — Demon — 6/6 — mythic
You can't cast Rakdos unless an opponent lost life this turn.
Flying, trample
Creature spells you cast cost {1} less to cast for each 1 life your opponents have lost this turn.

## Assimilation Aegis
{1}{W}{U} — Artifact — Equipment — mythic
When this Equipment enters, exile up to one target creature until this Equipment leaves the battlefield.
Whenever this Equipment becomes attached to a creature, for as long as this Equipment remains attached to it, that creature becomes a copy of a creature card exiled with this Equipment.
Equip {2}

## Leovold, Emissary of Trest
{B}{G}{U} — Legendary Creature — Elf Advisor — 3/3 — mythic
Each opponent can't draw more than one card each turn.
Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card.

## Royal Treatment
{G} — Instant — uncommon
Target creature you control gains hexproof until end of turn. Create a Royal Role token attached to that creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has ward {1}.)

## Sight of the Scalelords
{4}{G} — Enchantment — uncommon
At the beginning of combat on your turn, creatures you control with toughness 4 or greater get +2/+2 and gain vigilance until end of turn.

## Finest Hour
{2}{G}{W}{U} — Enchantment — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever a creature you control attacks alone, if it's the first combat phase of the turn, untap that creature. After this phase, there is an additional combat phase.

## Planetary Patrol
{1}{R} — Creature — Scout — 2/2 — common
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Vampire Gourmand
{1}{B} — Creature — Vampire — 2/2 — uncommon
Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card and this creature can't be blocked this turn.

## Academic Probation
{1}{W} — Sorcery — Lesson — rare
Choose one —
• Choose a nonland card name. Opponents can't cast spells with the chosen name until your next turn.
• Choose target nonland permanent. Until your next turn, it can't attack or block, and its activated abilities can't be activated.

## Sixth Sense
{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever this creature deals combat damage to a player, you may draw a card."

## Wingmantle Chaplain
{3}{W} — Creature — Human Cleric — 0/3 — uncommon
Defender
When this creature enters, create a 1/1 white Bird creature token with flying for each creature with defender you control.
Whenever another creature you control with defender enters, create a 1/1 white Bird creature token with flying.

## Gang Up
{X}{B} — Instant — uncommon
Assist (Another player can pay up to {X} of this spell's cost. You choose the value of X.)
Destroy target creature with power X or less.

## Brawn
{3}{G} — Creature — Incarnation — 3/3 — uncommon
Trample
As long as this card is in your graveyard and you control a Forest, creatures you control have trample.

## Hinterland Sanctifier
{W} — Creature — Rabbit Cleric — 1/2 — common
Whenever another creature you control enters, you gain 1 life.

## Rabbit Battery
{R} — Artifact Creature — Equipment Rabbit — 1/1 — uncommon
Haste
Equipped creature gets +1/+1 and has haste.
Reconfigure {R} ({R}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Obelisk of Naya
{3} — Artifact — common
{T}: Add {R}, {G}, or {W}.

## Emergence Zone
(no cost) — Land — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this land: You may cast spells this turn as though they had flash.

## Reptil, Dinomorpher
{G} — Legendary Creature — Human Hero — 1/2 — uncommon
Brontosaurus — {3}: Until end of turn, Reptil becomes a Dinosaur Hero with base power and toughness 3/5 and gains reach and vigilance.
Tyrannosaurus Rex — {6}: Until end of turn, Reptil becomes a Dinosaur Hero with base power and toughness 6/6 and gains trample.

## Tunnel Ignus
{1}{R} — Creature — Elemental — 2/1 — rare
Whenever a land enters under an opponent's control, if that player had another land enter the battlefield under their control this turn, this creature deals 3 damage to that player.

## Rampaging Aetherhood
{4}{G} — Creature — Snake Hydra — 4/4 — rare
Trample, ward {2}
At the beginning of your upkeep, you get an amount of {E} (energy counters) equal to this creature's power. Then you may pay one or more {E}. If you do, put that many +1/+1 counters on this creature.

## Wildborn Preserver
{1}{G} — Creature — Elf Archer — 2/2 — rare
Flash (You may cast this spell any time you could cast an instant.)
Reach (This creature can block creatures with flying.)
Whenever another non-Human creature you control enters, you may pay {X}. When you do, put X +1/+1 counters on this creature.

## Patriot, Shield Wielder
{1}{W} — Legendary Creature — Human Hero — 2/2 — uncommon
{2}, {T}: Another target creature you control gets +2/+0 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Tawnos, Urza's Apprentice
{U}{R} — Legendary Creature — Human Artificer — 1/3 — mythic
Haste
{U}{R}, {T}: Copy target activated or triggered ability you control from an artifact source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

## Into Thin Air
{5}{U} — Instant — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Return target artifact to its owner's hand.

## Fifty Feet of Rope
{1} — Artifact — uncommon
Climb Over — {T}: Target Wall can't block this turn.
Tie Up — {3}, {T}: Target creature doesn't untap during its controller's next untap step.
Rappel Down — {4}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

## Count Nefaria
{6}{B} — Legendary Creature — Human Villain — 6/6 — uncommon
This spell costs {3} less to cast if you've sacrificed a permanent this turn.
Flying

## Strength of Isolation
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+2 and has protection from black.
Madness {W} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Aegis of the Heavens
{1}{W} — Instant — uncommon
Target creature gets +1/+7 until end of turn.

## Urtet, Remnant of Memnarch
{3} — Legendary Artifact Creature — Myr — 2/2 — mythic
Whenever you cast a Myr spell, create a 1/1 colorless Myr artifact creature token.
At the beginning of combat on your turn, untap each Myr you control.
{W}{U}{B}{R}{G}, {T}: Put three +1/+1 counters on each Myr you control. Activate only during your turn.

## Street Spasm
{X}{R} — Instant — uncommon
Street Spasm deals X damage to target creature without flying you don't control.
Overload {X}{X}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Falkenrath Noble
{3}{B} — Creature — Vampire Noble — 2/2 — uncommon
Flying
Whenever this creature or another creature dies, target player loses 1 life and you gain 1 life.

## Parch
{1}{R} — Instant — common
Choose one —
• Parch deals 2 damage to any target.
• Parch deals 4 damage to target blue creature.

## Shatterwing Pegasus
{2}{W} — Creature — Pegasus — 2/3 — common
Flying
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Errant Doomsayers
{1}{W} — Creature — Human Rebel — 1/1 — common
{T}: Tap target creature with toughness 2 or less.

## Yew Spirit
{4}{G} — Creature — Spirit Treefolk — 3/3 — uncommon
{2}{G}{G}: This creature gets +X/+X until end of turn, where X is its power.

## Curse of Stalked Prey
{1}{R} — Enchantment — Aura Curse — rare
Enchant player
Whenever a creature deals combat damage to enchanted player, put a +1/+1 counter on that creature.

## Flare
{2}{R} — Instant — common
Flare deals 1 damage to any target.
Draw a card at the beginning of the next turn's upkeep.

## Unbridled Growth
{G} — Enchantment — Aura — common
Enchant land
Enchanted land has "{T}: Add one mana of any color."
Sacrifice this Aura: Draw a card.

## Growing Ranks
{2}{G/W}{G/W} — Enchantment — rare
At the beginning of your upkeep, populate. (Create a token that's a copy of a creature token you control.)

## Show of Valor
{1}{W} — Instant — common
Target creature gets +2/+4 until end of turn.

## Assemble the Entmoot
{3}{G} — Enchantment — rare
Creatures you control have reach.
Sacrifice this enchantment: Create three tapped X/X green Treefolk creature tokens, where X is the amount of life you gained this turn. Put a reach counter on each of them.

## Surestrike Trident
{2} — Artifact — Equipment — uncommon
Equipped creature has first strike and "{T}, Unattach Surestrike Trident: This creature deals damage equal to its power to target player or planeswalker."
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Servo Exhibition
{1}{W} — Sorcery — uncommon
Create two 1/1 colorless Servo artifact creature tokens.

## Sosuke's Summons
{2}{G} — Sorcery — uncommon
Create two 1/1 green Snake creature tokens.
Whenever a nontoken Snake you control enters, you may return this card from your graveyard to your hand.

## Aether Gust
{1}{U} — Instant — uncommon
Choose target spell or permanent that's red or green. Its owner puts it on their choice of the top or bottom of their library.

## Mystical Dispute
{2}{U} — Instant — uncommon
This spell costs {2} less to cast if it targets a blue spell.
Counter target spell unless its controller pays {3}.

## Atogatog
{W}{U}{B}{R}{G} — Legendary Creature — Atog — 5/5 — rare
Sacrifice an Atog creature: Atogatog gets +X/+X until end of turn, where X is the sacrificed creature's power.

## Earthbind
{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, if enchanted creature has flying, this Aura deals 2 damage to that creature and this Aura gains "Enchanted creature loses flying."

## Vitality Hunter
{3}{W} — Creature — Nightmare — 3/4 — rare
Lifelink
{X}{W}{W}: Monstrosity X. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, put a lifelink counter on each of up to X target creatures.

## Mister Hyde, Monster Within
{2}{G} — Legendary Creature — Human Villain — 2/2 — uncommon
At the beginning of your upkeep, choose one —
• Put a +1/+1 counter on Mister Hyde.
• Remove a counter from a creature you control. If you do, draw a card.

## Grisly Sigil
{B} — Sorcery — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Choose target creature or planeswalker. If it was dealt noncombat damage this turn, Grisly Sigil deals 3 damage to it and you gain 3 life. Otherwise, Grisly Sigil deals 1 damage to it and you gain 1 life.

## Forever Young
{1}{B} — Sorcery — common
Put any number of target creature cards from your graveyard on top of your library.
Draw a card.

## Jake Sisko, War Correspondent
{1}{G} — Legendary Creature — Human Citizen — 2/2 — uncommon
Landfall — Whenever a land you control enters, you gain 1 life. If this is the second time this ability has resolved this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Thaumaturge's Familiar
{3} — Artifact Creature — Bird — 1/3 — common
Flying
When this creature enters, scry 1.

## Goreclaw, Terror of Qal Sisma
{3}{G} — Legendary Creature — Bear — 4/3 — uncommon
Creature spells you cast with power 4 or greater cost {2} less to cast.
Whenever Goreclaw attacks, each creature you control with power 4 or greater gets +1/+1 and gains trample until end of turn.

## Rusted Sentinel
{4} — Artifact Creature — Golem — 3/4 — uncommon
This creature enters tapped.

## Case of the Gateway Express
{1}{W} — Enchantment — Case — uncommon
When this Case enters, choose target creature you don't control. Each creature you control deals 1 damage to that creature.
To solve — Three or more creatures attacked this turn. (If unsolved, solve at the beginning of your end step.)
Solved — Creatures you control get +1/+0.

## Arbaaz Mir
{R}{W} — Legendary Creature — Human Assassin — 2/2 — uncommon
Whenever Arbaaz Mir or another nontoken historic permanent you control enters, Arbaaz Mir deals 1 damage to each opponent and you gain 1 life. (Artifacts, legendaries, and Sagas are historic.)

## Oran-Rief Survivalist
{1}{G} — Creature — Human Warrior Ally — 1/1 — common
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Nylea's Huntmaster
{3}{G} — Creature — Centaur Shaman — 4/3 — common
When this creature enters, target creature you control gets +X/+0 until end of turn, where X is your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Obsidian Battle-Axe
{3} — Kindred Artifact — Warrior Equipment — uncommon
Equipped creature gets +2/+1 and has haste.
Whenever a Warrior creature enters, you may attach this Equipment to it.
Equip {3}

## Restless Vents
(no cost) — Land — rare
This land enters tapped.
{T}: Add {B} or {R}.
{1}{B}{R}: Until end of turn, this land becomes a 2/3 black and red Insect creature with menace. It's still a land.
Whenever this land attacks, you may discard a card. If you do, draw a card.

## Powerstone Fracture
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or planeswalker.

## Nettle Sentinel
{G} — Creature — Elf Warrior — 2/2 — common
This creature doesn't untap during your untap step.
Whenever you cast a green spell, you may untap this creature.

## Totem-Guide Hartebeest
{4}{W} — Creature — Antelope — 2/5 — uncommon
When this creature enters, you may search your library for an Aura card, reveal it, put it into your hand, then shuffle.

## Wrack with Madness
{3}{R} — Sorcery — common
Target creature deals damage to itself equal to its power.

## Junktown
(no cost) — Land — rare
{T}: Add {C}.
{4}{R}, {T}, Sacrifice this land: Create three Junk tokens. (They're artifacts with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Manifold Mouse
{1}{R} — Creature — Mouse Soldier — 1/2 — rare
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
At the beginning of combat on your turn, target Mouse you control gains your choice of double strike or trample until end of turn.

## Dreamtail Heron
{4}{U} — Creature — Elemental Bird — 3/4 — common
Mutate {3}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying
Whenever this creature mutates, draw a card.

## Dennick, Pious Apprentice // Dennick, Pious Apparition
{W}{U} — Legendary Creature — Human Soldier // Legendary Creature — Spirit Soldier — 2/3 — rare
Lifelink
Cards in graveyards can't be the targets of spells or abilities.
Disturb {2}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
Whenever one or more creature cards are put into graveyards from anywhere, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
If Dennick would be put into a graveyard from anywhere, exile it instead.

## Recurring Insight
{4}{U}{U} — Sorcery — rare
Draw cards equal to the number of cards in target opponent's hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Zahid, Djinn of the Lamp
{4}{U}{U} — Legendary Creature — Djinn — 5/6 — uncommon
You may pay {3}{U} and tap an untapped artifact you control rather than pay this spell's mana cost.
Flying

## Light of Promise
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever you gain life, put that many +1/+1 counters on this creature."

## Risky Research
{2}{B} — Sorcery — common
Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Grotesque Demise
{2}{B} — Instant — common
Exile target creature with power 3 or less.

## Donnie & April, Adorkable Duo
{4}{U} — Legendary Creature — Mutant Ninja Human Turtle — 3/3 — rare
When Donnie & April enter, choose one or both. Each mode must target a different player.
• Target player draws two cards.
• Target player returns an artifact, instant, or sorcery card from their graveyard to their hand.

## Feeling of Dread
{1}{W} — Instant — common
Tap up to two target creatures.
Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Riptide Replicator
{X}{4} — Artifact — rare
As this artifact enters, choose a color and a creature type.
This artifact enters with X charge counters on it.
{4}, {T}: Create an X/X creature token of the chosen color and type, where X is the number of charge counters on this artifact.

## Knight of the Reliquary
{1}{G}{W} — Creature — Human Knight — 2/2 — rare
This creature gets +1/+1 for each land card in your graveyard.
{T}, Sacrifice a Forest or Plains: Search your library for a land card, put it onto the battlefield, then shuffle.

## Host of the Hereafter
{2}{B}{G} — Creature — Zombie Warlock — 2/2 — uncommon
This creature enters with two +1/+1 counters on it.
Whenever this creature or another creature you control dies, if it had counters on it, put its counters on up to one target creature you control.

## Dimir Infiltrator
{U}{B} — Creature — Spirit — 1/3 — common
This creature can't be blocked.
Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Thornbow Archer
{B} — Creature — Elf Archer — 1/2 — common
Whenever this creature attacks, each opponent who doesn't control an Elf loses 1 life.

## Aggression
{2}{R} — Enchantment — Aura — uncommon
Enchant non-Wall creature
Enchanted creature has first strike and trample.
At the beginning of the end step of enchanted creature's controller, destroy that creature if it didn't attack this turn.

## The Goose Mother
{X}{G}{U} — Legendary Creature — Bird Hydra — 2/2 — rare
Flying
The Goose Mother enters with X +1/+1 counters on it.
When The Goose Mother enters, create half X Food tokens, rounded up.
Whenever The Goose Mother attacks, you may sacrifice a Food. If you do, draw a card.

## Floriferous Vinewall
{1}{G} — Creature — Plant Wall — 0/2 — common
Defender
When this creature enters, look at the top six cards of your library. You may reveal a land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Cartouche of Ambition
{2}{B} — Enchantment — Aura Cartouche — common
Enchant creature you control
When this Aura enters, you may put a -1/-1 counter on target creature.
Enchanted creature gets +1/+1 and has lifelink.

## Flametongue Kavu
{3}{R} — Creature — Kavu — 4/2 — uncommon
When this creature enters, it deals 4 damage to target creature.

## Jackdaw
{1}{U}{R} — Legendary Artifact — Vehicle — 4/4 — rare
Whenever Jackdaw deals combat damage to a player, you may discard your hand. If you do, draw a card for each artifact you control.
Crew 3

## Chromatic Armor
{1}{W}{U} — Enchantment — Aura — rare
Enchant creature
As this Aura enters, choose a color.
This Aura enters with a sleight counter on it.
Prevent all damage that would be dealt to enchanted creature by sources of the last chosen color.
{X}: Put a sleight counter on this Aura and choose a color. X is the number of sleight counters on this Aura.

## Fatal Frenzy
{2}{R} — Instant — rare
Until end of turn, target creature you control gains trample and gets +X/+0, where X is its power. Sacrifice it at the beginning of the next end step.

## Steelgaze Griffin
{4}{U} — Creature — Griffin — 2/4 — common
Flying
Whenever you draw your second card each turn, this creature gets +2/+0 until end of turn.

## Decimator of the Provinces
{10} — Creature — Eldrazi Boar — 7/7 — rare
Emerge {6}{G}{G}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, creatures you control get +2/+2 and gain trample until end of turn.
Trample, haste

## Calamitous Tide
{4}{U}{U} — Sorcery — uncommon
Return up to two target creatures to their owners' hands. Draw two cards, then discard a card.

## Selvala, Heart of the Wilds
{1}{G}{G} — Legendary Creature — Elf Scout — 2/3 — mythic
Whenever another creature enters, its controller may draw a card if its power is greater than each other creature's power.
{G}, {T}: Add X mana in any combination of colors, where X is the greatest power among creatures you control.

## Soul of Shandalar
{4}{R}{R} — Creature — Avatar — 6/6 — mythic
First strike
{3}{R}{R}: This creature deals 3 damage to target player or planeswalker and 3 damage to up to one target creature that player or that planeswalker's controller controls.
{3}{R}{R}, Exile this card from your graveyard: It deals 3 damage to target player or planeswalker and 3 damage to up to one target creature that player or that planeswalker's controller controls.

## G'raha Tia
{4}{W} — Legendary Creature — Cat Archer — 3/5 — uncommon
Reach
The Allagan Eye — Whenever one or more other creatures and/or artifacts you control die, draw a card. This ability triggers only once each turn.

## Goblin War Strike
{R} — Sorcery — common
Goblin War Strike deals damage to target player or planeswalker equal to the number of Goblins you control.

## Havi, the All-Father
{3}{R}{G}{W} — Legendary Creature — God Warrior — 6/6 — rare
Havi has indestructible as long as there are four or more historic cards in your graveyard. (Artifacts, legendaries, and Sagas are historic.)
Sage Project — Whenever Havi or another legendary creature you control dies, return target legendary creature card with lesser mana value from your graveyard to the battlefield tapped.

## Netcaster Spider
{2}{G} — Creature — Spider — 2/3 — common
Reach (This creature can block creatures with flying.)
Whenever this creature blocks a creature with flying, this creature gets +2/+0 until end of turn.

## Dragonlord Silumgar
{4}{U}{B} — Legendary Creature — Elder Dragon — 3/5 — mythic
Flying, deathtouch
When Dragonlord Silumgar enters, gain control of target creature or planeswalker for as long as you control Dragonlord Silumgar.

## Ancient Brass Dragon
{5}{B}{B} — Creature — Elder Dragon — 7/6 — mythic
Flying
Whenever this creature deals combat damage to a player, roll a d20. When you do, put any number of target creature cards with total mana value X or less from graveyards onto the battlefield under your control, where X is the result.

## Go Forth
{G} — Instant — common
Choose one —
• Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
• Target creature gets +2/+2 until end of turn.

## Anurid Swarmsnapper
{2}{G} — Creature — Frog Beast — 1/4 — uncommon
Reach (This creature can block creatures with flying.)
{1}{G}: This creature can block an additional creature this turn.

## Biblioplex Assistant
{4} — Artifact Creature — Gargoyle — 2/1 — common
Flying
When this creature enters, put up to one target instant or sorcery card from your graveyard on top of your library.

## Spearpoint Oread
{2}{R} — Enchantment Creature — Nymph — 2/2 — common
Bestow {5}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
First strike
Enchanted creature gets +2/+2 and has first strike.

## Meltstrider Eulogist
{2}{G} — Creature — Insect Soldier — 3/3 — uncommon
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Steam Vines
{1}{R}{R} — Enchantment — Aura — uncommon
Enchant land
When enchanted land becomes tapped, destroy it and this Aura deals 1 damage to that land's controller. That player attaches this Aura to a land of their choice.

## Judoon Enforcers
{5}{R}{W} — Creature — Alien Rhino Soldier — 8/8 — uncommon
Trample
No more than one creature can attack you each combat.
Suspend 6—{1}{R}{W} (Rather than cast this card from your hand, you may pay {1}{R}{W} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Jinnie Fay, Jetmir's Second
{R/G}{G}{G/W} — Legendary Creature — Elf Druid — 3/3 — rare
If you would create one or more tokens, you may instead create that many 2/2 green Cat creature tokens with haste or that many 3/1 green Dog creature tokens with vigilance.

## Herd Baloth
{3}{G}{G} — Creature — Beast — 4/4 — uncommon
Whenever one or more +1/+1 counters are put on this creature, you may create a 4/4 green Beast creature token.

## Tar Fiend
{5}{B} — Creature — Elemental — 4/4 — rare
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
When this creature enters, target player discards a card for each creature it devoured.

## Patagia Golem
{4} — Artifact Creature — Golem — 2/3 — uncommon
{3}: This creature gains flying until end of turn.

## Loyal Inventor
{2}{U} — Creature — Human Artificer — 2/3 — uncommon
Vigilance
When this creature enters, you may search your library for an artifact card, reveal it, then shuffle. Put that card into your hand if you control an Assassin. Otherwise, put that card on top of your library.

## Fettergeist
{2}{U} — Creature — Spirit — 3/4 — uncommon
Flying
At the beginning of your upkeep, sacrifice this creature unless you pay {1} for each other creature you control.

## Tainted Well
{2}{B} — Enchantment — Aura — common
Enchant land
When this Aura enters, draw a card.
Enchanted land is a Swamp.

## Kaervek the Merciless
{5}{B}{R} — Legendary Creature — Human Shaman — 5/4 — rare
Whenever an opponent casts a spell, Kaervek deals damage equal to that spell's mana value to any target.

## Plaguebearer
{1}{B} — Creature — Zombie — 1/1 — rare
{X}{X}{B}: Destroy target nonblack creature with mana value X.

## Dazzling Sphinx
{3}{U}{U} — Creature — Sphinx — 4/5 — rare
Flying
Whenever this creature deals combat damage to a player, that player exiles cards from the top of their library until they exile an instant or sorcery card. You may cast that card without paying its mana cost. Then that player puts the exiled cards that weren't cast this way on the bottom of their library in a random order.

## Invasion of Xerex // Vertex Paladin
{2}{W}{U} — Battle — Siege // Creature — Angel Knight — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, return up to one target creature to its owner's hand. // Flying
Vertex Paladin's power and toughness are each equal to the number of creatures you control.

## Nearheath Pilgrim
{1}{W} — Creature — Human Cleric — 2/1 — uncommon
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have lifelink.

## Deadeye Navigator
{4}{U}{U} — Creature — Spirit — 5/5 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Deadeye Navigator is paired with another creature, each of those creatures has "{1}{U}: Exile this creature, then return it to the battlefield under your control."

## Barrow Ghoul
{1}{B} — Creature — Zombie — 4/4 — common
At the beginning of your upkeep, sacrifice this creature unless you exile the top creature card of your graveyard.

## Enduring Sliver
{1}{W} — Creature — Sliver — 2/2 — common
Outlast {2} ({2}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Other Sliver creatures you control have outlast {2}.

## Tattered Apparition
{3}{B} — Creature — Shade — 2/2 — common
Flying
{1}{B}: This creature gets +1/+1 until end of turn.

## Pili-Pala
{2} — Artifact Creature — Scarecrow — 1/1 — common
Flying
{2}, {Q}: Add one mana of any color. ({Q} is the untap symbol.)

## Arborea Pegasus
{3}{W} — Creature — Pegasus — 2/3 — common
Flying
When this creature enters, target creature gets +1/+1 and gains flying until end of turn.

## Stag Beetle
{3}{G}{G} — Creature — Insect — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the number of other creatures on the battlefield.

## Apocalypse Runner
{2}{B}{R} — Artifact — Vehicle — 6/5 — uncommon
{T}: Target creature you control with power 2 or less gains lifelink until end of turn and can't be blocked this turn.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Saheeli's Silverwing
{4} — Artifact Creature — Drake — 2/3 — common
Flying
When this creature enters, look at the top card of target opponent's library.

## Genesis of the Daleks
{4}{B}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Create a 3/3 black Dalek artifact creature token with menace for each lore counter on Genesis of the Daleks.
IV — Target opponent faces a villainous choice — Destroy all Dalek creatures and each of your opponents loses life equal to the total power of Daleks that died this turn, or destroy all non-Dalek creatures.

## Shambling Shell
{1}{B}{G} — Creature — Plant Zombie — 3/1 — common
Sacrifice this creature: Put a +1/+1 counter on target creature.
Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

## Rally the Galadhrim
{2}{G}{U} — Sorcery — rare
Create a token that's a copy of target creature you control.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Hylda of the Icy Crown
{2}{W}{U} — Legendary Creature — Human Warlock — 3/4 — mythic
Whenever you tap an untapped creature an opponent controls, you may pay {1}. When you do, choose one —
• Create a 4/4 white and blue Elemental creature token.
• Put a +1/+1 counter on each creature you control.
• Scry 2, then draw a card.

## Worldly Tutor
{G} — Instant — rare
Search your library for a creature card, reveal it, then shuffle and put the card on top.

## Fae Offering
{2}{G} — Enchantment — uncommon
At the beginning of each end step, if you've cast both a creature spell and a noncreature spell this turn, create a Clue token, a Food token, and a Treasure token.

## Hazezon, Shaper of Sand
{R}{G}{W} — Legendary Creature — Human Warrior — 3/3 — rare
Desertwalk (This creature can't be blocked as long as defending player controls a Desert.)
You may play Desert lands from your graveyard.
Whenever a Desert you control enters, create two 1/1 red, green, and white Sand Warrior creature tokens.

## Hunting Drake
{4}{U} — Creature — Drake — 2/2 — common
Flying
When this creature enters, put target red or green creature on top of its owner's library.

## Wandermare
{1}{G}{W} — Creature — Horse — 3/3 — uncommon
Whenever you cast a creature spell that has an Adventure, put a +1/+1 counter on this creature. (It doesn't need to have gone on the adventure first.)

## Structural Assault
{3}{R}{R} — Sorcery — rare
Destroy all artifacts, then Structural Assault deals damage to each creature equal to the number of artifacts that were put into graveyards from the battlefield this turn.

## Vampiric Tutor
{B} — Instant — mythic
Search your library for a card, then shuffle and put that card on top. You lose 2 life.

## Weaver of Lies
{5}{U}{U} — Creature — Beast — 4/4 — rare
Morph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, turn any number of target creatures with morph abilities other than this creature face down.

## Total War
{3}{R} — Enchantment — rare
Whenever a player attacks with one or more creatures, destroy all untapped non-Wall creatures that player controls that didn't attack, except for creatures the player hasn't controlled continuously since the beginning of the turn.

## Dregs of Sorrow
{X}{4}{B} — Sorcery — rare
Destroy X target nonblack creatures. Draw X cards.

## Cherished Hatchling
{1}{G} — Creature — Dinosaur — 2/1 — uncommon
When this creature dies, you may cast Dinosaur spells this turn as though they had flash, and whenever you cast a Dinosaur spell this turn, it gains "When this creature enters, you may have it fight another target creature."

## Elusive Spellfist
{1}{U} — Creature — Human Monk — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Bridgeworks Battle // Tanglespan Bridgeworks
{2}{G} — Sorcery // Land — uncommon
Target creature you control gets +2/+2 until end of turn. It fights up to one target creature you don't control. (Each deals damage equal to its power to the other.) // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {G}.

## Vanguard of the Rose
{1}{W} — Creature — Vampire Knight — 3/1 — uncommon
{1}, Sacrifice another creature or artifact: This creature gains indestructible until end of turn. Tap it.

## Vampiric Touch
{2}{B} — Sorcery — common
Vampiric Touch deals 2 damage to target opponent or planeswalker and you gain 2 life.

## Whip Sergeant
{2}{R} — Creature — Human Soldier — 2/1 — uncommon
{R}: Target creature gains haste until end of turn. (It can attack this turn.)

## Emeritus of Conflict // Lightning Bolt
{1}{R} // {R} — Creature — Human Wizard // Instant — 2/2 — mythic
First strike
Whenever you cast your third spell each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Lightning Bolt deals 3 damage to any target.

## Mishra's Bauble
{0} — Artifact — uncommon
{T}, Sacrifice this artifact: Look at the top card of target player's library. Draw a card at the beginning of the next turn's upkeep.

## Demon of Catastrophes
{2}{B}{B} — Creature — Demon — 6/6 — rare
As an additional cost to cast this spell, sacrifice a creature.
Flying, trample

## Serra Disciple
{1}{W} — Creature — Bird Cleric — 1/1 — common
Flying, first strike
Whenever you cast a historic spell, this creature gets +1/+1 until end of turn. (Artifacts, legendaries, and Sagas are historic.)

## Formation Breaker
{1}{G} — Creature — Beast — 2/1 — uncommon
Creatures with power less than this creature's power can't block it.
As long as you control a creature with a counter on it, this creature gets +1/+2.

## Mirror-Shield Hoplite
{R}{W} — Creature — Human Soldier — 2/2 — uncommon
Vigilance
Whenever a creature you control becomes the target of a backup ability, copy that ability. You may choose new targets for the copy. This ability triggers only once each turn.

## Infinite Authority
{W}{W}{W} — Enchantment — Aura — rare
Enchant creature
Whenever enchanted creature blocks or becomes blocked by a creature with toughness 3 or less, destroy the other creature at end of combat. At the beginning of the next end step, if that creature was destroyed this way, put a +1/+1 counter on the first creature.

## Magical Hack
{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one basic land type with another. (For example, you may change "swampwalk" to "plainswalk." This effect lasts indefinitely.)

## Dragonloft Idol
{4} — Artifact Creature — Gargoyle — 3/3 — uncommon
As long as you control a Dragon, this creature gets +1/+1 and has flying and trample.

## Nyxborn Unicorn
{1}{W} — Enchantment Creature — Unicorn — 2/2 — common
Bestow {3}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Enchanted creature gets +2/+2 and has mentor.

## Final Act
{4}{B}{B} — Sorcery — rare
Choose one or more —
• Destroy all creatures.
• Destroy all planeswalkers.
• Destroy all battles.
• Exile all graveyards.
• Each opponent loses all counters.

## Rob the Archives
{1}{R} — Sorcery — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Exile the top two cards of your library. You may play those cards this turn.

## Amphin Pathmage
{3}{U} — Creature — Salamander Wizard — 3/2 — common
{2}{U}: Target creature can't be blocked this turn.

## Bubbling Beebles
{4}{U} — Creature — Beeble — 3/3 — common
This creature can't be blocked as long as defending player controls an enchantment.

## Elderfang Disciple
{1}{B} — Creature — Elf Cleric — 1/1 — common
When this creature enters, each opponent discards a card.

## Sprite Noble
{1}{U}{U} — Creature — Faerie Noble — 2/2 — rare
Flying
Other creatures you control with flying get +0/+1.
{T}: Other creatures you control with flying get +1/+0 until end of turn.

## Revelation of Power
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it has a counter on it, it also gains flying and lifelink until end of turn.

## Whippoorwill
{G} — Creature — Bird — 1/1 — uncommon
{G}{G}, {T}: Target creature can't be regenerated this turn. Damage that would be dealt to that creature this turn can't be prevented or dealt instead to another permanent or player. When the creature dies this turn, exile the creature.

## Petals of Insight
{4}{U} — Sorcery — Arcane — common
Look at the top three cards of your library. You may put those cards on the bottom of your library in any order. If you do, return Petals of Insight to its owner's hand. Otherwise, draw three cards.

## Scab-Clan Giant
{4}{R}{G} — Creature — Giant Warrior — 4/5 — uncommon
When this creature enters, it fights target creature an opponent controls chosen at random.

## Play of the Game
{6}{W}{W} — Sorcery — rare
Assist (Another player can pay up to {6} of this spell's cost.)
Exile all nonland permanents.

## Blind Zealot
{1}{B}{B} — Creature — Phyrexian Human Cleric — 2/2 — common
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, destroy target creature that player controls.

## Aberrant Return
{4}{B}{B} — Sorcery — rare
Put one, two, or three target creature cards from graveyards onto the battlefield under your control. Each of them enters with an additional -1/-1 counter on it.

## Vizier of Remedies
{1}{W} — Creature — Human Cleric — 2/1 — uncommon
If one or more -1/-1 counters would be put on a creature you control, that many -1/-1 counters minus one are put on it instead.

## Meren of Clan Nel Toth
{2}{B}{G} — Legendary Creature — Human Shaman — 3/4 — mythic
Whenever another creature you control dies, you get an experience counter.
At the beginning of your end step, choose target creature card in your graveyard. If that card's mana value is less than or equal to the number of experience counters you have, return it to the battlefield. Otherwise, put it into your hand.

## Dutiful Knowledge Seeker
{2}{U} — Creature — Fox Spirit — 2/2 — uncommon
Whenever one or more cards are put into a library from anywhere, put a +1/+1 counter on this creature.
{3}: Put target card from a graveyard on the bottom of its owner's library.

## Doom Foretold
{2}{W}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player sacrifices a nonland, nontoken permanent of their choice. If that player can't, they discard a card, they lose 2 life, you draw a card, you gain 2 life, you create a 2/2 white Knight creature token with vigilance, then you sacrifice this enchantment.

## Livewire Lash
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has "Whenever this creature becomes the target of a spell, this creature deals 2 damage to any target."
Equip {2}

## Epic Experiment
{X}{U}{R} — Sorcery — mythic
Exile the top X cards of your library. You may cast instant and sorcery spells with mana value X or less from among them without paying their mana costs. Then put all cards exiled this way that weren't cast into your graveyard.

## Riverwheel Sweep
{2/U}{2/R}{2/W} — Sorcery — uncommon
Tap target creature. Put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.

## Boon of Boseiju
{1}{G} — Instant — uncommon
Target creature gets +X/+X until end of turn, where X is the greatest mana value among permanents you control. Untap it.

## So Shiny
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, if you control a token, tap enchanted creature, then scry 2.
Enchanted creature doesn't untap during its controller's untap step.

## Cloudseeder
{1}{U} — Creature — Faerie Spellshaper — 1/1 — uncommon
Flying
{U}, {T}, Discard a card: Create a 1/1 blue Faerie creature token named Cloud Sprite. It has flying and "This token can block only creatures with flying."

## Kiln Walker
{3} — Artifact Creature — Phyrexian Construct — 0/3 — uncommon
Whenever this creature attacks, it gets +3/+0 until end of turn.

## Scrapyard Steelbreaker
{3}{R} — Artifact Creature — Human Warrior — 3/4 — common
{1}, Sacrifice another artifact: This creature gets +2/+1 until end of turn.

## Sphinx of the Chimes
{4}{U}{U} — Creature — Sphinx — 5/6 — rare
Flying
Discard two nonland cards with the same name: Draw four cards.

## Dawnhart Rejuvenator
{3}{G} — Creature — Human Warlock — 2/4 — common
When this creature enters, you gain 3 life.
{T}: Add one mana of any color.

## Florian, Voldaren Scion
{1}{B}{R} — Legendary Creature — Vampire Noble — 3/3 — rare
First strike
At the beginning of each of your postcombat main phases, look at the top X cards of your library, where X is the total amount of life your opponents lost this turn. Exile one of those cards and put the rest on the bottom of your library in a random order. You may play the exiled card this turn.
