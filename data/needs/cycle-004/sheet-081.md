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

## Wolf of Devil's Breach
{3}{R}{R} — Creature — Elemental Wolf — 5/5 — mythic
Whenever this creature attacks, you may pay {1}{R} and discard a card. If you do, this creature deals damage to target creature or planeswalker equal to the discarded card's mana value.

## Font of Ire
{1}{R} — Enchantment — common
{3}{R}, Sacrifice this enchantment: It deals 5 damage to target player or planeswalker.

## Rig for War
{1}{R} — Instant — common
Target creature gets +3/+0 and gains reach and first strike until end of turn.

## Snapdax, Apex of the Hunt
{1}{R}{W}{B} — Legendary Creature — Dinosaur Cat Nightmare — 3/5 — mythic
Mutate {2}{B/R}{W}{W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Double strike
Whenever this creature mutates, it deals 4 damage to target creature or planeswalker an opponent controls and you gain 4 life.

## Red Sun's Twilight
{X}{R}{R} — Sorcery — rare
Destroy up to X target artifacts. If X is 5 or more, for each artifact destroyed this way, create a token that's a copy of it. Those tokens gain haste. Exile them at the beginning of the next end step.

## Sword of the Chosen
{2} — Legendary Artifact — rare
{T}: Target legendary creature gets +2/+2 until end of turn.

## Thirst for Meaning
{2}{U} — Instant — common
Draw three cards. Then discard two cards unless you discard an enchantment card.

## Explosive Derailment
{R} — Instant — common
Spree (Choose one or more additional costs.)
+ {2} — Explosive Derailment deals 4 damage to target creature.
+ {2} — Destroy target artifact.

## Searing Blaze
{R}{R} — Instant — common
Searing Blaze deals 1 damage to target player or planeswalker and 1 damage to target creature that player or that planeswalker's controller controls.
Landfall — If you had a land enter the battlefield under your control this turn, Searing Blaze deals 3 damage to that player or planeswalker and 3 damage to that creature instead.

## Rafter Demon
{2}{B}{R} — Creature — Demon — 4/2 — common
Spectacle {3}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
When this creature enters, if its spectacle cost was paid, each opponent discards a card.

## Havoc Sower
{3}{B} — Creature — Eldrazi Drone — 3/3 — uncommon
Devoid (This card has no color.)
{1}{C}: This creature gets +2/+1 until end of turn. ({C} represents colorless mana.)

## Enchanter's Bane
{1}{R} — Enchantment — rare
At the beginning of your end step, target enchantment deals damage equal to its mana value to its controller unless that player sacrifices it.

## Conch Horn
{2} — Artifact — rare
{1}, {T}, Sacrifice this artifact: Draw two cards, then put a card from your hand on top of your library.

## Instigator Gang // Wildblood Pack
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — rare
Attacking creatures you control get +1/+0.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Trample
Attacking creatures you control get +3/+0.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Mounted Dreadknight
{4}{R} — Creature — Vampire Knight — 5/4 — common
Trample
This creature enters with a +1/+1 counter on it if an opponent lost life this turn.

## Foot Ninjas
{4}{W/B}{W/B} — Creature — Human Ninja — 5/5 — common
Sneak {3}{W/B} (You may cast this spell for {3}{W/B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
When this creature enters, you gain 3 life.

## Rosa, Resolute White Mage
{3}{W} — Legendary Creature — Human Noble Cleric — 2/3 — rare
Reach (This creature can block creatures with flying.)
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. It gains lifelink until end of turn. (Damage dealt by the creature also causes you to gain that much life.)

## Isolinear Processor
{2} — Artifact — uncommon
{T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
{2}, {T}: Draw a card, then discard a card.

## Electrozoa
{2}{U} — Creature — Jellyfish — 3/1 — common
Flash
Flying
When this creature enters, you get {E}{E} (two energy counters).
At the beginning of your first main phase, tap this creature unless you pay {E}.

## Interdimensional Web Watch
{4} — Artifact — rare
When this artifact enters, exile the top two cards of your library. Until the end of your next turn, you may play those cards.
{T}: Add two mana in any combination of colors. Spend this mana only to cast spells from exile.

## Omnath, Locus of the Roil
{1}{G}{U}{R} — Legendary Creature — Elemental — 3/3 — mythic
When Omnath enters, it deals damage to any target equal to the number of Elementals you control.
Landfall — Whenever a land you control enters, put a +1/+1 counter on target Elemental you control. If you control eight or more lands, draw a card.

## Hedgewitch's Mask
{W} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equipped creature can't be blocked by creatures with power 4 or greater.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Alquist Proft, Master Sleuth
{1}{W}{U} — Legendary Creature — Human Detective — 3/3 — mythic
Vigilance
When Alquist Proft enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{X}{W}{U}{U}, {T}, Sacrifice a Clue: You draw X cards and gain X life.

## Ogre Battlecaster
{2}{R} — Creature — Ogre Shaman — 3/3 — rare
First strike
Whenever this creature attacks, you may cast target instant or sorcery card from your graveyard by paying {R}{R} in addition to its other costs. If that spell would be put into a graveyard, exile it instead. When you cast that spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

## Master Splicer
{3}{W} — Creature — Phyrexian Human Artificer — 1/1 — uncommon
When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
Golems you control get +1/+1.

## Consuming Vortex
{1}{U} — Instant — Arcane — common
Return target creature to its owner's hand.
Splice onto Arcane {3}{U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Relentless Skaabs
{3}{U}{U} — Creature — Zombie — 4/4 — uncommon
As an additional cost to cast this spell, exile a creature card from your graveyard.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Simic Basilisk
{4}{G}{G} — Creature — Basilisk Mutant — 0/0 — uncommon
Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}{G}: Until end of turn, target creature with a +1/+1 counter on it gains "Whenever this creature deals combat damage to a creature, destroy that creature at end of combat."

## Psionic Snoop
{2}{U} — Creature — Human Rogue — 0/3 — common
Flash
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Rubblebelt Maaka
{3}{R} — Creature — Cat — 3/3 — common
Bloodrush — {R}, Discard this card: Target attacking creature gets +3/+3 until end of turn.

## Fall of the Impostor
{1}{G}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Put a +1/+1 counter on up to one target creature.
III — Exile a creature with the greatest power among creatures target opponent controls.

## Savageborn Hydra
{X}{R}{G} — Creature — Hydra — 0/0 — rare
Double strike
This creature enters with X +1/+1 counters on it.
{1}{R/G}: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Blinding Souleater
{3} — Artifact Creature — Phyrexian Cleric — 1/3 — common
{W/P}, {T}: Tap target creature. ({W/P} can be paid with either {W} or 2 life.)

## Hired Muscle // Scarmaker
{1}{B}{B} — Creature — Human Warrior // Legendary Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Remove a ki counter from Scarmaker: Target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Nephalia Moondrakes
{5}{U}{U} — Creature — Drake — 5/5 — rare
Flying
When this creature enters, target creature gains flying until end of turn.
{4}{U}{U}, Exile this card from your graveyard: Creatures you control gain flying until end of turn.

## Skorpekh Lord
{2}{B} — Artifact Creature — Necron Noble — 3/2 — rare
Menace
Command Protocols — Other artifact creatures you control get +1/+0 and have menace.
Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Silverglade Elemental
{4}{G} — Creature — Elemental — 4/4 — common
When this creature enters, you may search your library for a Forest card, put that card onto the battlefield, then shuffle.

## Klingon Strike Force
{3}{R}{R} — Creature — Klingon Warrior — 5/5 — rare
Trample (This creature can deal excess combat damage to the player it's attacking.)
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature dies, it deals 2 damage to each opponent.

## Smaug the Magnificent
{2}{R}{R} — Legendary Creature — Dragon — 4/3 — mythic
Flying, haste
Whenever Smaug attacks, he deals damage equal to the number of Treasures you control to any target.
At the beginning of your upkeep, create a Treasure token.

## Ravager's Mace
{1}{B}{R} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+0 for each creature in your party and has menace. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
Equip {2}{B}{R}

## Lu Xun, Scholar General
{2}{U}{U} — Legendary Creature — Human Soldier — 1/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Whenever Lu Xun deals damage to an opponent, you may draw a card.

## Donatello's Technique
{2}{U} — Sorcery — uncommon
Sneak {U} (You may cast this spell for {U} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Draw two cards.

## Gideon's Memorial
{1}{W} — Legendary Artifact — rare
Creature tokens you control get +1/+0 and have vigilance.
{T}: Add one mana of any color. Spend this mana only to cast a planeswalker spell.
{1}{W}, Discard this card: It deals 4 damage to target attacking or blocking creature.

## Eel Umbra
{1}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +1/+1.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Reject
{1}{U} — Instant — common
Counter target creature or planeswalker spell unless its controller pays {3}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Mortarion, Daemon Primarch
{5}{B} — Legendary Creature — Demon Primarch — 5/6 — rare
Flying
Primarch of the Death Guard — At the beginning of your end step, you may pay {X}. If you do, create X 2/2 black Astartes Warrior creature tokens with menace. X can't be greater than the amount of life you lost this turn.

## Meltdown
{X}{R} — Sorcery — uncommon
Destroy each artifact with mana value X or less.

## Shadow of the Grave
{1}{B} — Instant — rare
Return to your hand all cards in your graveyard that you cycled or discarded this turn.

## Ornamental Courage
{G} — Instant — common
Untap target creature. It gets +1/+3 until end of turn.

## Captivating Crew
{3}{R} — Creature — Human Pirate — 4/3 — rare
{3}{R}: Gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn. Activate only as a sorcery.

## Brainbite
{2}{U}{B} — Sorcery — common
Target opponent reveals their hand. You choose a card from it. That player discards that card.
Draw a card.

## New Generation's Technique
{3}{G} — Sorcery — uncommon
Sneak {2}{G} (You may cast this spell for {2}{G} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Hydromorph Guardian
{2}{U} — Creature — Elemental — 2/2 — common
{U}, Sacrifice this creature: Counter target spell that targets a creature you control.

## Mouser Foundry
{1}{R} — Artifact — common
When this artifact enters or leaves the battlefield, create a 1/1 colorless Robot artifact creature token.
{4}{R}, Sacrifice this artifact: It deals 3 damage to target creature.

## Roadkill Rodney
{2} — Artifact Creature — Robot — 2/1 — rare
Squad {3} (As an additional cost to cast this spell, you may pay {3} any number of times. When this creature enters, create that many tokens that are copies of it.)
Deathtouch
Whenever this creature deals combat damage to a player, create a Mutagen token.

## Luminarch Aspirant
{1}{W} — Creature — Human Cleric — 1/1 — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.

## Death or Glory
{4}{W} — Sorcery — rare
Separate all creature cards in your graveyard into two piles. Exile the pile of an opponent's choice and return the other to the battlefield.

## Scapeshift
{2}{G}{G} — Sorcery — mythic
Sacrifice any number of lands. Search your library for up to that many land cards, put them onto the battlefield tapped, then shuffle.

## Harpoon Sniper
{2}{W} — Creature — Merfolk Archer — 2/2 — uncommon
{W}, {T}: This creature deals X damage to target attacking or blocking creature, where X is the number of Merfolk you control.

## Rupture
{2}{R} — Sorcery — uncommon
Sacrifice a creature. Rupture deals damage equal to that creature's power to each creature without flying and each player.

## Frog Butler
{1}{G} — Creature — Frog Spirit — 1/1 — common
Deathtouch
{T}: Add one mana of any color.
{2}: This creature gains reach until end of turn.

## Sun-Spider, Nimble Webber
{3}{W/U} — Legendary Creature — Spider Human Hero — 3/2 — uncommon
During your turn, Sun-Spider has flying.
When Sun-Spider enters, search your library for an Aura or Equipment card, reveal it, put it into your hand, then shuffle.

## Cabal Surgeon
{2}{B}{B} — Creature — Human Minion — 2/1 — common
{2}{B}{B}, {T}, Exile two cards from your graveyard: Return target creature card from your graveyard to your hand.

## Jodah, Archmage Eternal
{1}{U}{R}{W} — Legendary Creature — Human Wizard — 4/3 — rare
Flying
You may pay {W}{U}{B}{R}{G} rather than pay the mana cost for spells you cast.

## Soulblade Renewer
{4}{G} — Creature — Elf Warrior — 2/2 — uncommon
Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.)
When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Tyvar, the Pummeler
{1}{G}{G} — Legendary Creature — Elf Warrior — 3/3 — mythic
Tap another untapped creature you control: Tyvar gains indestructible until end of turn. Tap it.
{3}{G}{G}: Creatures you control get +X/+X until end of turn, where X is the greatest power among creatures you control.

## Banish to Another Universe
{4}{W} — Enchantment — uncommon
Affinity for historic permanents (This spell costs {1} less to cast for each artifact, legendary, and/or Saga permanent you control.)
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Orzhov Locket
{3} — Artifact — common
{T}: Add {W} or {B}.
{W/B}{W/B}{W/B}{W/B}, {T}, Sacrifice this artifact: Draw two cards.

## Manacles of Decay
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack.
{B}: Enchanted creature gets -1/-1 until end of turn.
{R}: Enchanted creature can't block this turn.

## Electrolyze
{1}{U}{R} — Instant — uncommon
Electrolyze deals 2 damage divided as you choose among one or two targets.
Draw a card.

## Ballad of the Black Flag
{1}{U}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Mill three cards. You may put a historic card from among them into your hand. (Artifacts, legendaries, and Sagas are historic.)
IV — Historic spells you cast this turn cost {2} less to cast.

## Wormfang Turtle
{2}{U} — Creature — Nightmare Turtle Beast — 2/4 — uncommon
When this creature enters, exile a land you control.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Dire Fleet Poisoner
{1}{B} — Creature — Human Pirate — 2/2 — rare
Flash
Deathtouch
When this creature enters, target attacking Pirate you control gets +1/+1 and gains deathtouch until end of turn.

## War Balloon
{2}{R} — Artifact — Vehicle — 4/3 — uncommon
Flying
{1}: Put a fire counter on this Vehicle.
As long as this Vehicle has three or more fire counters on it, it's an artifact creature.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Storm's Wrath
{2}{R}{R} — Sorcery — rare
Storm's Wrath deals 4 damage to each creature and each planeswalker.

## Plea for Guidance
{5}{W} — Sorcery — rare
Search your library for up to two enchantment cards, reveal them, put them into your hand, then shuffle.

## Soul of Windgrace
{1}{B}{R}{G} — Legendary Creature — Cat Avatar — 5/4 — mythic
Whenever Soul of Windgrace enters or attacks, you may put a land card from a graveyard onto the battlefield tapped under your control.
{G}, Discard a land card: You gain 3 life.
{1}{R}, Discard a land card: Draw a card.
{2}{B}, Discard a land card: Soul of Windgrace gains indestructible until end of turn. Tap it.

## Olivia's Attendants
{4}{R}{R} — Creature — Vampire — 6/6 — rare
Menace
Whenever this creature deals damage, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{2}{R}: This creature deals 1 damage to any target.

## Arcane Epiphany
{3}{U}{U} — Instant — uncommon
This spell costs {1} less to cast if you control a Wizard.
Draw three cards.

## Ragemonger
{1}{B}{R} — Creature — Minotaur Shaman — 2/3 — uncommon
Minotaur spells you cast cost {B}{R} less to cast. This effect reduces only the amount of colored mana you pay. (For example, if you cast a Minotaur spell with mana cost {2}{R}, it costs {2} to cast.)

## Sisterhood of Karn
{1}{G} — Creature — Cleric — 0/0 — rare
This creature enters with a +1/+1 counter on it.
Paradox — Whenever you cast a spell from anywhere other than your hand, double the number of +1/+1 counters on this creature.

## Tromokratis
{5}{U}{U} — Legendary Creature — Kraken — 8/8 — uncommon
Tromokratis has hexproof unless it's attacking or blocking.
Tromokratis can't be blocked unless all creatures defending player controls block it. (If any creature that player controls doesn't block this creature, it can't be blocked.)

## Prosperity
{X}{U} — Sorcery — uncommon
Each player draws X cards.

## Sage of the Fang
{2}{G} — Creature — Human Druid — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Renew — {3}{G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature. Activate only as a sorcery.

## Valkyrie Aerial Unit
{5}{U}{U} — Artifact Creature — Construct — 5/4 — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Fell Specter
{3}{B} — Creature — Specter — 1/3 — uncommon
Flying
When this creature enters, target opponent discards a card.
Whenever an opponent discards a card, that player loses 2 life.

## Hard-Won Jitte
{1}{R} — Artifact — Equipment — uncommon
Equipped creature has double strike.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Tyranid Prime
{1}{G}{U} — Creature — Tyranid — 0/4 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Synapse Creature — Other creatures you control have evolve.

## Vibrance
{3}{R/G}{R/G} — Creature — Elemental Incarnation — 4/4 — mythic
When this creature enters, if {R}{R} was spent to cast it, this creature deals 3 damage to any target.
When this creature enters, if {G}{G} was spent to cast it, search your library for a land card, reveal it, put it into your hand, then shuffle. You gain 2 life.
Evoke {R/G}{R/G}

## Wingcrafter
{U} — Creature — Human Wizard — 1/1 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have flying.

## Charge Through
{G} — Instant — common
Target creature gains trample until end of turn.
Draw a card.

## Cry of Contrition
{B} — Sorcery — common
Target player discards a card.
Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.)
When the creature this card haunts dies, target player discards a card.

## Topple the Statue
{2}{W} — Instant — uncommon
Tap target permanent. If it's an artifact, destroy it.
Draw a card.

## High Tide
{U} — Instant — uncommon
Until end of turn, whenever a player taps an Island for mana, that player adds an additional {U}.

## Goblin Tomb Raider
{R} — Creature — Goblin Pirate — 1/2 — common
As long as you control an artifact, this creature gets +1/+0 and has haste.

## Data, Professor of Humanities
{3}{U} — Legendary Artifact Creature — Android Scientist — 3/4 — rare
Seek out — Whenever you draw your second card each turn, create two 1/1 blue Faerie creature tokens with flying.

## Spin Out
{1}{B}{B} — Instant — common
Destroy target creature or Vehicle.

## Naya Battlemage
{2}{G} — Creature — Human Shaman — 2/2 — uncommon
{R}, {T}: Target creature gets +2/+0 until end of turn.
{W}, {T}: Tap target creature.

## Endless Whispers
{2}{B}{B} — Enchantment — rare
Each creature has "When this creature dies, choose target opponent. That player puts this card from its owner's graveyard onto the battlefield under their control at the beginning of the next end step."

## Thought Prison
{5} — Artifact — uncommon
Imprint — When this artifact enters, you may have target player reveal their hand. If you do, choose a nonland card from it and exile that card.
Whenever a player casts a spell that shares a color or mana value with the exiled card, this artifact deals 2 damage to that player.

## Cream of the Crop
{1}{G} — Enchantment — rare
Whenever a creature you control enters, you may look at the top X cards of your library, where X is that creature's power. If you do, put one of those cards on top of your library and the rest on the bottom of your library in any order.

## Weaselback Redcap
{R} — Creature — Goblin Knight — 1/1 — common
{1}{R}: This creature gets +2/+0 until end of turn.

## Crystal Dragon // Rob the Hoard
{4}{W}{W} // {1}{W} — Creature — Dragon // Sorcery — Adventure — 4/4 — uncommon
Flying, vigilance // Return target artifact, enchantment, or legendary card from your graveyard to your hand. (Then exile this card. You may cast the creature later from exile.)

## Martyr of Bones
{B} — Creature — Human Wizard — 1/1 — common
{1}, Reveal X black cards from your hand, Sacrifice this creature: Exile up to X target cards from a single graveyard.

## Moonblade Shinobi
{3}{U} — Creature — Human Ninja — 3/2 — common
Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

## Bounty of the Luxa
{2}{G}{U} — Enchantment — uncommon
At the beginning of your first main phase, remove all flood counters from this enchantment. If no counters were removed this way, put a flood counter on this enchantment and draw a card. Otherwise, add {C}{G}{U}.

## Behold the Beyond
{5}{B}{B} — Sorcery — mythic
Discard your hand. Search your library for three cards, put them into your hand, then shuffle.

## Whispersilk Cloak
{3} — Artifact — Equipment — uncommon
Equipped creature can't be blocked and has shroud. (It can't be the target of spells or abilities.)
Equip {2}

## Boromir, Gondor's Hope
{2}{W}{U} — Legendary Creature — Human Warrior — 3/4 — rare
Whenever Boromir enters or attacks, look at the top six cards of your library. You may reveal a Human or artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Kinjalli's Sunwing
{2}{W} — Creature — Dinosaur — 2/3 — rare
Flying
Creatures your opponents control enter tapped.

## Archway Commons
(no cost) — Land — common
This land enters tapped.
When this land enters, sacrifice it unless you pay {1}.
{T}: Add one mana of any color.

## Repulse
{2}{U} — Instant — common
Return target creature to its owner's hand.
Draw a card.

## Aven Windreader
{3}{U}{U} — Creature — Bird Soldier Wizard — 3/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
{1}{U}: Target player reveals the top card of their library.

## Zanarkand, Ancient Metropolis // Lasting Fayth
{4}{G}{G} — Land — Town // Sorcery — Adventure — rare
This land enters tapped.
{T}: Add {G}. // Create a 1/1 colorless Hero creature token. Put a +1/+1 counter on it for each land you control. (Then exile this card. You may play the land later from exile.)

## Jarvis, Earth's Mightiest Butler
{2}{U} — Legendary Creature — Human Advisor — 1/4 — rare
Whenever you cast a Hero spell, draw a card.

## Crookclaw Elder
{5}{U} — Creature — Bird Wizard — 3/2 — uncommon
Flying
Tap two untapped Birds you control: Draw a card.
Tap two untapped Wizards you control: Target creature gains flying until end of turn.

## Johann, Apprentice Sorcerer
{2}{U}{R} — Legendary Creature — Human Wizard Sorcerer — 2/5 — uncommon
You may look at the top card of your library any time.
Once each turn, you may cast an instant or sorcery spell from the top of your library. (You still pay its costs. Timing rules still apply.)

## Giant Ankheg
{6}{G}{G} — Creature — Insect — 8/8 — uncommon
Trample
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Other creatures you control have trample and ward {2}.

## Gandalf the Grey
{3}{U}{R} — Legendary Creature — Avatar Wizard — 3/4 — rare
Whenever you cast an instant or sorcery spell, choose one that hasn't been chosen —
• You may tap or untap target permanent.
• Gandalf deals 3 damage to each opponent.
• Copy target instant or sorcery spell you control. You may choose new targets for the copy.
• Put Gandalf on top of its owner's library.

## Seafloor Oracle
{2}{U}{U} — Creature — Merfolk Wizard — 2/3 — rare
Whenever a Merfolk you control deals combat damage to a player, draw a card.

## Virtue of Knowledge // Vantress Visions
{4}{U} // {1}{U} — Enchantment // Instant — Adventure — mythic
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time. // Copy target activated or triggered ability you control. You may choose new targets for the copy.

## Accelerated Mutation
{3}{G}{G} — Instant — common
Target creature gets +X/+X until end of turn, where X is the greatest mana value among permanents you control.

## Ertai, the Corrupted
{2}{W}{U}{B} — Legendary Creature — Phyrexian Human Wizard — 3/4 — rare
{U}, {T}, Sacrifice a creature or enchantment: Counter target spell.

## Book Devourer
{5}{R} — Creature — Beast — 4/5 — uncommon
Trample
Whenever this creature deals combat damage to a player, you may discard all the cards in your hand. If you do, draw that many cards.

## Talon of Pain
{4} — Artifact — uncommon
Whenever a source you control other than this artifact deals damage to an opponent, put a charge counter on this artifact.
{X}, {T}, Remove X charge counters from this artifact: It deals X damage to any target.

## Myojin of Cleansing Fire
{5}{W}{W}{W} — Legendary Creature — Spirit — 4/6 — rare
Myojin of Cleansing Fire enters with a divinity counter on it if you cast it from your hand.
Myojin of Cleansing Fire has indestructible as long as it has a divinity counter on it.
Remove a divinity counter from Myojin of Cleansing Fire: Destroy all other creatures.

## Vengeful Tracker
{1}{R} — Creature — Human Detective — 2/2 — uncommon
Whenever an opponent sacrifices an artifact, this creature deals 2 damage to them.

## Thirst for Identity
{2}{U} — Instant — uncommon
Draw three cards. Then discard two cards unless you discard a creature card.

## Predictive Preparations
{1}{W} — Sorcery — common
Put a +1/+1 counter on each of one or two target creatures.
Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kozilek's Command
{X}{C}{C} — Kindred Instant — Eldrazi — rare
Choose two —
• Target player creates X 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
• Target player scries X, then draws a card.
• Exile target creature with mana value X or less.
• Exile up to X target cards from graveyards.

## Mushroom Watchdogs
{1}{G} — Creature — Dog — 2/2 — common
Sacrifice a Food: Put a +1/+1 counter on this creature. It gains vigilance until end of turn. Activate only as a sorcery.

## Inkrise Infiltrator
{1}{B} — Creature — Human Ninja — 1/2 — common
Flying
{3}{B}: This creature gets +2/+2 until end of turn.

## Sek'Kuar, Deathkeeper
{2}{B}{R}{G} — Legendary Creature — Orc Shaman — 4/3 — rare
Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

## Electropotence
{2}{R} — Enchantment — rare
Whenever a creature you control enters, you may pay {2}{R}. If you do, that creature deals damage equal to its power to any target.

## Hallowed Burial
{3}{W}{W} — Sorcery — rare
Put all creatures on the bottom of their owners' libraries.

## Dire Flail // Dire Blunderbuss
{R} — Artifact — Equipment // Artifact — Equipment — rare
Equipped creature gets +2/+0.
Equip {1}
Craft with artifact {3}{R}{R} ({3}{R}{R}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Equipped creature gets +3/+0 and has "Whenever this creature attacks, you may sacrifice an artifact other than Dire Blunderbuss. When you do, this creature deals damage equal to its power to target creature."
Equip {1}

## Arcane Bombardment
{4}{R}{R} — Enchantment — mythic
Whenever you cast your first instant or sorcery spell each turn, exile an instant or sorcery card at random from your graveyard. Then copy each card exiled with this enchantment. You may cast any number of the copies without paying their mana costs.

## Arcanis the Omnipotent
{3}{U}{U}{U} — Legendary Creature — Wizard — 3/4 — rare
{T}: Draw three cards.
{2}{U}{U}: Return Arcanis to its owner's hand.

## Firecat Blitz
{X}{R}{R} — Sorcery — uncommon
Create X 1/1 red Elemental Cat creature tokens with haste. Exile them at the beginning of the next end step.
Flashback—{R}{R}, Sacrifice X Mountains. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Awakener Druid
{2}{G} — Creature — Human Druid — 1/1 — uncommon
When this creature enters, target Forest becomes a 4/5 green Treefolk creature for as long as this creature remains on the battlefield. It's still a land.

## Olivia's Wrath
{4}{B} — Sorcery — rare
Each non-Vampire creature gets -X/-X until end of turn, where X is the number of Vampires you control.

## Powerbalance
{R}{R} — Enchantment — rare
Whenever an opponent casts a spell, you may reveal the top card of your library. If you do, you may cast that card without paying its mana cost if the two spells have the same mana value.

## Roofstalker Wight
{1}{B} — Creature — Zombie — 2/1 — common
{1}{U}: This creature gains flying until end of turn.

## Arena Rector
{3}{W} — Creature — Human Cleric — 1/2 — mythic
When this creature dies, you may exile it. If you do, search your library for a planeswalker card, put it onto the battlefield, then shuffle.

## Captain America, Skybound
{3}{W}{W} — Legendary Creature — Human Soldier Hero — 3/5 — rare
Flying, vigilance
Battalion — Whenever Captain America and at least two other creatures attack, put a +1/+1 counter on each attacking creature. They gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Evil Presence
{B} — Enchantment — Aura — common
Enchant land
Enchanted land is a Swamp.

## Hardened Escort
{2}{W} — Creature — Human Soldier — 2/4 — common
Whenever this creature attacks, another target creature you control gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Valki, God of Lies // Tibalt, Cosmic Impostor
{1}{B} — Legendary Creature — God // Legendary Planeswalker — Tibalt — 2/1 — mythic
When Valki enters, each opponent reveals their hand. For each opponent, exile a creature card they revealed this way until Valki leaves the battlefield.
{X}: Choose a creature card exiled with Valki with mana value X. Valki becomes a copy of that card. // As Tibalt enters, you get an emblem with "You may play cards exiled with Tibalt, Cosmic Impostor, and you may spend mana as though it were mana of any color to cast those spells."
+2: Exile the top card of each player's library.
−3: Exile target artifact or creature.
−8: Exile all graveyards. Add {R}{R}{R}.

## Delirium
{1}{B}{R} — Instant — uncommon
Cast this spell only during an opponent's turn.
Tap target creature that player controls. That creature deals damage equal to its power to the player. Prevent all combat damage that would be dealt to and dealt by the creature this turn.

## Leonin Scimitar
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Anafenza, Unyielding Lineage
{2}{W} — Legendary Creature — Spirit Soldier — 2/2 — rare
Flash
First strike
Whenever another nontoken creature you control dies, Anafenza endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

## Hinder
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell is countered this way, put that card on your choice of the top or bottom of its owner's library instead of into that player's graveyard.

## Amrou Seekers
{2}{W} — Creature — Kithkin Rebel — 2/2 — common
This creature can't be blocked except by artifact creatures and/or white creatures.

## Striking Sliver
{R} — Creature — Sliver — 1/1 — common
Sliver creatures you control have first strike. (They deal combat damage before creatures without first strike.)

## Lingering Souls
{2}{W} — Sorcery — uncommon
Create two 1/1 white Spirit creature tokens with flying.
Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Found Footage
{1} — Artifact — Clue — common
You may look at face-down creatures your opponents control any time.
{2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Tel-Jilad Exile
{3}{G} — Creature — Troll Warrior — 2/3 — common
{1}{G}: Regenerate this creature.

## Darkstar Augur
{2}{B} — Creature — Bat Warlock — 2/3 — rare
Offspring {B} (You may pay an additional {B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Flying
At the beginning of your upkeep, reveal the top card of your library and put that card into your hand. You lose life equal to its mana value.

## Blood Fountain
{B} — Artifact — common
When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{3}{B}, {T}, Sacrifice this artifact: Return up to two target creature cards from your graveyard to your hand.

## Necrogen Communion
{1}{B} — Enchantment — Aura — uncommon
Enchant creature you control
Enchanted creature has toxic 2. (Players dealt combat damage by it also get two poison counters.)
When enchanted creature dies, return that card to the battlefield under your control.

## Cloudform
{1}{U}{U} — Enchantment — uncommon
When this enchantment enters, it becomes an Aura with enchant creature. Manifest the top card of your library and attach this enchantment to it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Enchanted creature has flying and hexproof.

## Overwhelming Victory
{4}{R} — Instant — Lesson — rare
Overwhelming Victory deals 5 damage to target creature. Each creature you control gains trample and gets +X/+0 until end of turn, where X is the amount of excess damage dealt this way.

## Hallowed Moonlight
{1}{W} — Instant — rare
Until end of turn, if a creature would enter and it wasn't cast, exile it instead.
Draw a card.

## Radical Idea
{1}{U} — Instant — common
Draw a card.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Oliphaunt
{5}{R} — Creature — Elephant — 6/4 — common
Trample
Whenever this creature attacks, another target creature you control gets +2/+0 and gains trample until end of turn.
Mountaincycling {1} ({1}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## HYDRA Troopers
{2}{B} — Creature — Human Soldier Villain — 3/2 — common
When this creature enters, create a tapped 2/1 black Villain creature token with menace if there are two or more creature cards in your graveyard. Otherwise, mill two cards. (Put the top two cards of your library into your graveyard.)

## Faithful Pikemaster
{3}{W} — Creature — Rhino Monk Soldier — 3/4 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
As long as it's your turn, this creature has first strike.

## Celestial Mantle
{3}{W}{W}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +3/+3.
Whenever enchanted creature deals combat damage to a player, double its controller's life total.

## Fierce Empath
{2}{G} — Creature — Elf — 1/1 — common
When this creature enters, you may search your library for a creature card with mana value 6 or greater, reveal it, put it into your hand, then shuffle.

## Virtuous Charge
{2}{W} — Sorcery — common
Creatures you control get +1/+1 until end of turn.

## Kamahl's Druidic Vow
{X}{G}{G} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Look at the top X cards of your library. You may put any number of land and/or legendary permanent cards with mana value X or less from among them onto the battlefield. Put the rest into your graveyard.

## Masterful Replication
{5}{U} — Instant — rare
Choose one —
• Create two 3/3 colorless Golem artifact creature tokens.
• Choose target artifact you control. Each other artifact you control becomes a copy of that artifact until end of turn.

## Lucy MacLean, Positively Armed
{4}{W} — Legendary Creature — Human Survivor — 3/5 — mythic
Golden Rule — Whenever a token enters, you may have target player other than its controller create a token that's a copy of it, then you draw a card if an opponent created a token this way. Do this only once each turn.

## The Destined Thief
{2}{U} — Legendary Creature — Human Rogue — 2/2 — rare
The Destined Thief can't be blocked.
{U}, {T}: Another target creature you control can't be blocked this turn.
Whenever one or more creatures you control deal combat damage to one or more players, draw a card, then discard a card. If you have a full party, instead draw three cards.

## Veil of Summer
{G} — Instant — uncommon
Draw a card if an opponent has cast a blue or black spell this turn. Spells you control can't be countered this turn. You and permanents you control gain hexproof from blue and from black until end of turn. (You and they can't be the targets of blue or black spells or abilities your opponents control.)

## Paleontologist's Pick-Axe // Dinosaur Headdress
{2} — Artifact — Equipment // Artifact — Equipment — mythic
Whenever equipped creature attacks, draw a card, then discard a card.
Equip {1}
Craft with one or more creatures {5} ({5}, Exile this artifact, Exile one or more creatures you control and/or creature cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
As this Equipment becomes attached to a creature, choose an exiled creature card used to craft this Equipment.
Equipped creature is a copy of the last chosen card.
Equip {2}

## Wastescape Battlemage
{1}{C} — Creature — Eldrazi Wizard — 2/2 — uncommon
Kicker {G} and/or {1}{U}
When you cast this spell, if it was kicked with its {G} kicker, exile target artifact or enchantment an opponent controls.
When you cast this spell, if it was kicked with its {1}{U} kicker, return target creature an opponent controls to its owner's hand.

## Shifting Loyalties
{5}{U} — Sorcery — uncommon
Exchange control of two target permanents that share a card type. (Artifact, creature, enchantment, land, and planeswalker are card types.)

## Shuriken
{1} — Artifact — Equipment — uncommon
Equipped creature has "{T}, Unattach Shuriken: Shuriken deals 2 damage to target creature. That creature's controller gains control of Shuriken unless it was unattached from a Ninja."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Farhaven Elf
{2}{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Elspeth, Sun's Champion
{4}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+1: Create three 1/1 white Soldier creature tokens.
−3: Destroy all creatures with power 4 or greater.
−7: You get an emblem with "Creatures you control get +2/+2 and have flying."

## Avacynian Missionaries // Lunarch Inquisitors
{3}{W} — Creature — Human Cleric // Creature — Human Cleric — 3/3 — uncommon
At the beginning of your end step, if this creature is equipped, transform it. // When this creature transforms into Lunarch Inquisitors, you may exile another target creature until this creature leaves the battlefield.

## Composite Golem
{6} — Artifact Creature — Golem — 4/4 — uncommon
Sacrifice this creature: Add {W}{U}{B}{R}{G}.

## Heat of Battle
{1}{R} — Enchantment — uncommon
Whenever a creature blocks, this enchantment deals 1 damage to that creature's controller.

## Filigree Fracture
{2}{G} — Instant — uncommon
Destroy target artifact or enchantment. If that permanent was blue or black, draw a card.

## Cloak and Dagger
{2} — Kindred Artifact — Rogue Equipment — uncommon
Equipped creature gets +2/+0 and has shroud. (It can't be the target of spells or abilities.)
Whenever a Rogue creature enters, you may attach this Equipment to it.
Equip {3}

## The Final Days
{2}{B}{B} — Sorcery — uncommon
Create two tapped 2/2 black Horror creature tokens. If this spell was cast from a graveyard, instead create X of those tokens, where X is the number of creature cards in your graveyard.
Flashback {4}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## She-Hulk, Jennifer Walters
{3}{R} — Legendary Creature — Gamma Berserker Hero — 4/4 — uncommon
Trample (This creature can deal excess combat damage to the player she's attacking.)
{2}{R}, Sacrifice a land: Draw a card and put a +1/+1 counter on She-Hulk.

## Dawnhart Wardens
{1}{G}{W} — Creature — Human Warlock — 3/3 — uncommon
Vigilance
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, creatures you control get +1/+0 until end of turn.

## Lutri, Pauper Otter
{3}{U/R}{U/R} — Legendary Creature — Elemental Otter — 3/4 — rare
Companion — Your starting deck contains no cards with a silver, gold, orange, or purple expansion symbol. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
When Lutri, Pauper Otter enters the battlefield, discard your hand, then draw three cards.

## Hard Evidence
{U} — Sorcery — common
Create a 0/3 blue Crab creature token.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Specimen Freighter
{5}{U} — Artifact — Spacecraft — 4/7 — uncommon
When this Spacecraft enters, return up to two target non-Spacecraft creatures to their owners' hands.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 9+.)
9+ | Flying
Whenever this Spacecraft attacks, defending player mills four cards.

## Consuming Corruption
{B}{B} — Instant — uncommon
Consuming Corruption deals X damage to target creature or planeswalker and you gain X life, where X is the number of Swamps you control.

## Adamaro, First to Desire
{1}{R}{R} — Legendary Creature — Spirit — */* — rare
Adamaro's power and toughness are each equal to the number of cards in the hand of the opponent with the most cards in hand.

## Harvest Mage
{G} — Creature — Human Spellshaper — 1/1 — common
{G}, {T}, Discard a card: Until end of turn, if you tap a land for mana, it produces one mana of a color of your choice instead of any other type and amount.

## Night's Whisper
{1}{B} — Sorcery — common
You draw two cards and lose 2 life.

## Sleeper Agent
{B} — Creature — Phyrexian Minion — 3/3 — rare
When this creature enters, target opponent gains control of it.
At the beginning of your upkeep, this creature deals 2 damage to you.

## Cryptex
{2} — Artifact — rare
{T}, Collect evidence 3: Add one mana of any color. Put an unlock counter on this artifact. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)
Sacrifice this artifact: Surveil 3, then draw three cards. Activate only if this artifact has five or more unlock counters on it.

## Karvanista, Loyal Lupari // Lupari Shield
{4}{G} // {1}{G} — Legendary Creature — Alien Dog Soldier // Sorcery — Adventure — 5/5 — rare
Vigilance, trample, haste
Whenever Karvanista attacks, put a +1/+1 counter on each Human you control. // Humans you control gain indestructible until your next turn. (Then exile this card. You may cast the creature later from exile.)

## Bard, Heir of Girion
{2}{W}{U} — Legendary Creature — Human Archer — 4/4 — mythic
Reach, vigilance
Other creatures you control get +1/+1.
Whenever you attack, draw a card.

## Venser, Fervent Forger
{4}{R}{R} — Legendary Creature — Human Sorcerer — 5/3 — rare
Flash
When Venser enters, choose one —
• Copy target instant or sorcery spell an opponent controls twice. You may choose new targets for the copies.
• Create two tokens that are copies of target permanent an opponent controls. They gain haste. At the beginning of the next end step, sacrifice them.

## Felothar, Dawn of the Abzan
{W}{B}{G} — Legendary Creature — Human Warrior — 3/3 — rare
Trample
Whenever Felothar enters or attacks, you may sacrifice a nonland permanent. When you do, put a +1/+1 counter on each creature you control.

## Bloodcrazed Hoplite
{1}{B} — Creature — Human Soldier — 2/1 — common
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on it.
Whenever a +1/+1 counter is put on this creature, remove a +1/+1 counter from target creature an opponent controls.

## Spellbook Seeker // Careful Study
{3}{U} // {U} — Creature — Bird Wizard // Sorcery — 3/3 — common
Flying
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw two cards, then discard two cards.

## Solve for Disappointment
{1}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland permanent card from it. That player discards that card.
Empower Jace 1. (Put a loyalty counter on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Inspiring Paladin
{2}{W} — Creature — Human Knight — 3/3 — common
During your turn, this creature has first strike. (It deals combat damage before creatures without first strike.)
During your turn, creatures you control with +1/+1 counters on them have first strike.

## Primevals' Glorious Rebirth
{5}{W}{B} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Return all legendary permanent cards from your graveyard to the battlefield.

## Gristle Grinner
{4}{B} — Creature — Zombie — 3/3 — uncommon
Whenever a creature dies, this creature gets +2/+2 until end of turn.

## Ravaging Riftwurm
{1}{G}{G} — Creature — Wurm — 6/6 — uncommon
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
If this creature was kicked, it enters with three additional time counters on it.

## Mindleecher
{4}{B}{B} — Creature — Nightmare — 5/5 — rare
Mutate {4}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying
Whenever this creature mutates, exile the top card of each opponent's library face down. You may look at and play those cards for as long as they remain exiled.

## Dark Intimations
{2}{U}{B}{R} — Sorcery — rare
Each opponent sacrifices a creature or planeswalker of their choice, then discards a card. You return a creature or planeswalker card from your graveyard to your hand, then draw a card.
When you cast a Bolas planeswalker spell, exile this card from your graveyard. That planeswalker enters with an additional loyalty counter on it.

## Guac & Marshmallow Pizza
{G} — Artifact — Food — common
Flash
When this artifact enters, target creature gets +2/+2 until end of turn. Untap it.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Needletooth Raptor
{3}{R} — Creature — Dinosaur — 2/2 — uncommon
Enrage — Whenever this creature is dealt damage, it deals 5 damage to target creature an opponent controls.

## Lust for War
{2}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature becomes tapped, this Aura deals 3 damage to that creature's controller.
Enchanted creature attacks each combat if able.

## Icehide Troll
{2}{G} — Snow Creature — Troll Warrior — 2/3 — common
{S}{S}: This creature gets +2/+0 and gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. {S} can be paid with one mana from a snow source.)

## Goblin Rabblemaster
{2}{R} — Creature — Goblin Warrior — 2/2 — rare
Other Goblin creatures you control attack each combat if able.
At the beginning of combat on your turn, create a 1/1 red Goblin creature token with haste.
Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Goblin.

## Tablet of the Guilds
{2} — Artifact — uncommon
As this artifact enters, choose two colors.
Whenever you cast a spell, if it's at least one of the chosen colors, you gain 1 life for each of the chosen colors it is.

## Reckless Abandon
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Reckless Abandon deals 4 damage to any target.

## Descent of the Dragons
{4}{R}{R} — Sorcery — mythic
Destroy any number of target creatures. For each creature destroyed this way, its controller creates a 4/4 red Dragon creature token with flying.

## Starved Rusalka
{G} — Creature — Spirit — 1/1 — uncommon
{G}, Sacrifice a creature: You gain 1 life.

## Gnarlid Pack
{1}{G} — Creature — Beast — 2/2 — common
Multikicker {1}{G} (You may pay an additional {1}{G} any number of times as you cast this spell.)
This creature enters with a +1/+1 counter on it for each time it was kicked.

## Steelform Sliver
{2}{W} — Creature — Sliver — 2/2 — uncommon
Sliver creatures you control get +0/+1.

## Gaea's Courser
{4}{G} — Creature — Centaur Soldier — 4/5 — uncommon
Whenever this creature attacks, if there are three or more creature cards in your graveyard, draw a card.

## Akroan Phalanx
{3}{W} — Creature — Human Soldier — 3/3 — uncommon
Vigilance
{2}{R}: Creatures you control get +1/+0 until end of turn.

## Eviscerator
{3}{B}{B} — Creature — Phyrexian Horror — 5/5 — rare
Protection from white
When this creature enters, you lose 5 life.

## Engulfing Flames
{R} — Instant — uncommon
Engulfing Flames deals 1 damage to target creature. It can't be regenerated this turn.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Angel of Indemnity
{5}{W} — Creature — Angel Warrior — 5/5 — rare
Flying, lifelink
When this creature enters, return target permanent card with mana value 4 or less from your graveyard to the battlefield.
Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Spectral Sailor
{U} — Creature — Spirit Pirate — 1/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
{3}{U}: Draw a card.

## The Haunt of Hightower
{4}{B}{B} — Legendary Creature — Vampire — 3/3 — mythic
Flying, lifelink
Whenever The Haunt of Hightower attacks, defending player discards a card.
Whenever a card is put into an opponent's graveyard from anywhere, put a +1/+1 counter on The Haunt of Hightower.

## Effortless Master
{2}{U}{R} — Creature — Orc Monk — 4/3 — uncommon
Vigilance
Menace (This creature can't be blocked except by two or more creatures.)
This creature enters with two +1/+1 counters on it if you've cast two or more spells this turn.

## Pursue the Past
{R}{W} — Sorcery — common
You gain 2 life. You may discard a card. If you do, draw two cards.
Flashback {2}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Scavenger Regent // Exude Toxin
{3}{B} // {X}{B}{B} — Creature — Dragon // Sorcery — Omen — 4/4 — rare
Flying
Ward—Discard a card. // Each non-Dragon creature gets -X/-X until end of turn. (Then shuffle this card into its owner's library.)

## Earth Kingdom Protectors
{W} — Creature — Human Soldier Ally — 1/1 — uncommon
Vigilance
Sacrifice this creature: Another target Ally you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Spirit Weaver
{1}{W} — Creature — Human Wizard — 2/1 — uncommon
{2}: Target green or blue creature gets +0/+1 until end of turn.

## Whelming Wave
{2}{U}{U} — Sorcery — rare
Return all creatures to their owners' hands except for Krakens, Leviathans, Octopuses, and Serpents.

## Konda's Hatamoto
{1}{W} — Creature — Human Samurai — 1/2 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
As long as you control a legendary Samurai, this creature gets +1/+2 and has vigilance. (Attacking doesn't cause this creature to tap.)

## Arni Brokenbrow
{2}{R} — Legendary Creature — Human Berserker — 3/3 — rare
Haste
Boast — {1}: You may have Arni's base power become 1 plus the greatest power among other creatures you control until end of turn. (Activate only if this creature attacked this turn and only once each turn.)

## Yathan Roadwatcher
{1}{W}{B}{G} — Creature — Human Scout — 3/3 — rare
When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Forsaken Monument
{5} — Legendary Artifact — mythic
Colorless creatures you control get +2/+2.
Whenever you tap a permanent for {C}, add an additional {C}.
Whenever you cast a colorless spell, you gain 2 life.

## Shifting Shadow
{2}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has haste and "At the beginning of your upkeep, destroy this creature. Reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield and attach Shifting Shadow to it, then put all other cards revealed this way on the bottom of your library in a random order."

## Ulalek, Fused Atrocity
{C/W}{C/U}{C/B}{C/R}{C/G} — Legendary Creature — Eldrazi — 2/5 — mythic
Devoid (This card has no color.)
Whenever you cast an Eldrazi spell, you may pay {C}{C}. If you do, copy all spells you control, then copy all other activated and triggered abilities you control. You may choose new targets for the copies. (Mana abilities can't be copied.)

## Barbed Shocker
{3}{R} — Creature — Insect — 2/2 — uncommon
Trample, haste
Whenever this creature deals damage to a player, that player discards all the cards in their hand, then draws that many cards.

## Brudiclad, Telchor Engineer
{4}{U}{R} — Legendary Artifact Creature — Phyrexian Artificer — 4/4 — mythic
Creature tokens you control have haste.
At the beginning of combat on your turn, create a 2/1 blue Phyrexian Myr artifact creature token. Then you may choose a token you control. If you do, each other token you control becomes a copy of that token.

## Redcap Thief
{2}{R} — Creature — Goblin Rogue — 2/3 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Archon of Absolution
{3}{W} — Creature — Archon — 3/2 — uncommon
Flying
Protection from white (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything white.)
Creatures can't attack you or planeswalkers you control unless their controller pays {1} for each of those creatures.

## Vine Gecko
{1}{G} — Creature — Elemental Lizard — 2/2 — uncommon
The first kicked spell you cast each turn costs {1} less to cast.
Whenever you cast a kicked spell, put a +1/+1 counter on this creature.

## Dire Tactics
{W}{B} — Instant — uncommon
Exile target creature. If you don't control a Human, you lose life equal to that creature's toughness.

## Tideshaper Mystic
{U} — Creature — Merfolk Wizard — 1/1 — common
{T}: Target land becomes the basic land type of your choice until end of turn. Activate only during your turn.

## Distortion Strike
{U} — Sorcery — uncommon
Target creature gets +1/+0 until end of turn and can't be blocked this turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Canopy Claws
{G} — Instant — common
Target creature loses flying until end of turn.
Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Don Andres, the Renegade
{1}{U}{B}{R} — Legendary Creature — Vampire Pirate — 4/3 — mythic
Each creature you control but don't own gets +2/+2, has menace and deathtouch, and is a Pirate in addition to its other types.
Whenever you cast a noncreature spell you don't own, create two tapped Treasure tokens.

## Riptide Chimera
{2}{U} — Enchantment Creature — Chimera — 3/4 — uncommon
Flying
At the beginning of your upkeep, return an enchantment you control to its owner's hand.

## Phoenix of Ash
{1}{R}{R} — Creature — Phoenix — 2/2 — rare
Flying, haste
{2}{R}: This creature gets +2/+0 until end of turn.
Escape—{2}{R}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with a +1/+1 counter on it.

## Fishing Pole
{1} — Artifact — Equipment — uncommon
Equipped creature has "{1}, {T}, Tap Fishing Pole: Put a bait counter on Fishing Pole."
Whenever equipped creature becomes untapped, remove a bait counter from this Equipment. If you do, create a 1/1 blue Fish creature token.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Horizon Spellbomb
{1} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
When this artifact is put into a graveyard from the battlefield, you may pay {G}. If you do, draw a card.

## Choking Tethers
{3}{U} — Instant — common
Tap up to four target creatures.
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
When you cycle this card, you may tap target creature.

## Pallid Mycoderm
{3}{W} — Creature — Fungus — 2/4 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Each creature you control that's a Fungus or a Saproling gets +1/+1 until end of turn.

## Chandra, Pyrogenius
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+2: Chandra deals 2 damage to each opponent.
−3: Chandra deals 4 damage to target creature.
−10: Chandra deals 6 damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.

## Eriette, the Beguiler
{1}{W}{U}{B} — Legendary Creature — Human Warlock — 4/4 — rare
Lifelink
Whenever an Aura you control becomes attached to a nonland permanent an opponent controls with mana value less than or equal to that Aura's mana value, gain control of that permanent for as long as that Aura is attached to it.

## Chatterstorm
{1}{G} — Sorcery — common
Create a 1/1 green Squirrel creature token.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Venus, Torn Between Worlds
{4}{G} — Legendary Creature — Mutant Frog Turtle — 5/5 — uncommon
Whenever Venus is dealt damage, put that many +1/+1 counters on her. (She must survive the damage to get the counters.)
Whenever a creature you control with a counter on it deals combat damage to a player, you may pay {U}. If you do, draw a card.

## Flowstone Crusher
{3}{R}{R} — Creature — Beast — 4/4 — uncommon
{R}: This creature gets +1/-1 until end of turn.

## Tear Asunder
{1}{G} — Instant — uncommon
Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
Exile target artifact or enchantment. If this spell was kicked, exile target nonland permanent instead.

## Gaea's Revenge
{5}{G}{G} — Creature — Elemental — 8/5 — rare
This spell can't be countered.
Haste
This creature can't be the target of nongreen spells or abilities from nongreen sources.

## Trostani, Selesnya's Voice
{G}{G}{W}{W} — Legendary Creature — Dryad — 2/5 — mythic
Whenever another creature you control enters, you gain life equal to that creature's toughness.
{1}{G}{W}, {T}: Populate. (Create a token that's a copy of a creature token you control.)

## Huatli's Raptor
{G}{W} — Creature — Dinosaur — 2/3 — uncommon
Vigilance
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Flash Counter
{1}{U} — Instant — common
Counter target instant spell.

## Starport Security
{W} — Artifact Creature — Robot Soldier — 1/1 — common
{3}{W}, {T}: Tap another target creature. This ability costs {2} less to activate if you control a creature with a +1/+1 counter on it.

## Atrocious Experiment
{2}{B} — Sorcery — common
Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

## Cathartic Parting
{1}{G} — Sorcery — uncommon
The owner of target artifact or enchantment an opponent controls shuffles it into their library. You may shuffle up to four target cards from your graveyard into your library.

## Celes, Rune Knight
{1}{R}{W}{B} — Legendary Creature — Human Wizard Knight — 4/4 — mythic
When Celes enters, discard any number of cards, then draw that many cards plus one.
Whenever one or more other creatures you control enter, if one or more of them entered from a graveyard or was cast from a graveyard, put a +1/+1 counter on each creature you control.

## Ensoul Artifact
{1}{U} — Enchantment — Aura — uncommon
Enchant artifact
Enchanted artifact is a creature with base power and toughness 5/5 in addition to its other types.

## Boarded Window
{3} — Artifact — uncommon
Creatures attacking you get -1/-0.
At the beginning of each end step, if you were dealt 4 or more damage this turn, exile this artifact.

## Ambition's Cost
{3}{B} — Sorcery — uncommon
You draw three cards and lose 3 life.

## Cavern Thoctar
{5}{G} — Creature — Beast — 5/5 — common
{1}{R}: This creature gets +1/+0 until end of turn.

## Kumano, Master Yamabushi
{3}{R}{R} — Legendary Creature — Human Shaman — 4/4 — rare
{1}{R}: Kumano deals 1 damage to any target.
If a creature dealt damage by Kumano this turn would die, exile it instead.

## Borrowing the East Wind
{X}{G}{G} — Sorcery — rare
Borrowing the East Wind deals X damage to each creature with horsemanship and each player.

## Castle
{3}{W} — Enchantment — uncommon
Untapped creatures you control get +0/+2.

## Midnight Pathlighter
{2}{W}{U} — Creature — Human Wizard — 2/3 — rare
Creatures you control can't be blocked except by legendary creatures.
Whenever one or more creatures you control deal combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

## Diversionary Tactics
{3}{W} — Enchantment — uncommon
Tap two untapped creatures you control: Tap target creature.

## Thundering Ceratok
{4}{G} — Creature — Rhino — 4/5 — common
Trample
When this creature enters, other creatures you control gain trample until end of turn.

## Vraska's Contempt
{2}{B}{B} — Instant — rare
Exile target creature or planeswalker. You gain 2 life.

## Lotus Bloom
(no cost) — Artifact — rare
Suspend 3—{0} (Rather than cast this card from your hand, pay {0} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
{T}, Sacrifice this artifact: Add three mana of any one color.

## Azula, Ruthless Firebender
{2}{B} — Legendary Creature — Human Noble — 3/3 — mythic
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Whenever Azula attacks, you may discard a card. Then you get an experience counter for each player who discarded a card this turn.
{2}{B}: Until end of turn, Azula gets +1/+1 for each experience counter you have and gains menace.

## Faithful Mending
{W}{U} — Instant — uncommon
You gain 2 life, draw two cards, then discard two cards.
Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Fear of Immobility
{4}{W} — Enchantment Creature — Nightmare — 4/4 — common
When this creature enters, tap up to one target creature. If an opponent controls that creature, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Gutter Skulker // Gutter Shortcut
{3}{U} — Creature — Spirit // Enchantment — Aura — 3/3 — uncommon
This creature can't be blocked as long as it's attacking alone.
Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature can't be blocked as long as it's attacking alone.
If Gutter Shortcut would be put into a graveyard from anywhere, exile it instead.

## Dovin, Hand of Control
{2}{W/U} — Legendary Planeswalker — Dovin — uncommon
Artifact, instant, and sorcery spells your opponents cast cost {1} more to cast.
−1: Until your next turn, prevent all damage that would be dealt to and dealt by target permanent an opponent controls.

## Aven Liberator
{2}{W}{W} — Creature — Bird Soldier — 2/3 — common
Flying
Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature you control gains protection from the color of your choice until end of turn.

## Synchronized Spellcraft
{4}{R} — Instant — common
Synchronized Spellcraft deals 4 damage to target creature and X damage to that creature's controller, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Wan Shi Tong, All-Knowing
{3}{U}{U} — Legendary Creature — Bird Spirit — 4/4 — mythic
Flying
When Wan Shi Tong enters, target nonland permanent's owner puts it into their library second from the top or on the bottom.
Whenever one or more cards are put into a library from anywhere, create two 1/1 colorless Spirit creature tokens with "This token can't block or be blocked by non-Spirit creatures."

## Felidar Guardian
{3}{W} — Creature — Cat Beast — 1/4 — uncommon
When this creature enters, you may exile another target permanent you control, then return that card to the battlefield under its owner's control.

## Llawan, Cephalid Empress
{3}{U} — Legendary Creature — Octopus Noble — 2/3 — rare
When Llawan enters, return all blue creatures your opponents control to their owners' hands.
Your opponents can't cast blue creature spells.

## Never // Return
{1}{B}{B} // {3}{B} — Sorcery // Sorcery — rare
Destroy target creature or planeswalker. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Exile target card from a graveyard. Create a 2/2 black Zombie creature token.

## Apex Witchstalker
{4}{B}{B} — Creature — Wolf — 6/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters or dies, you gain 2 life.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Harbinger of the Hunt
{3}{R}{G} — Creature — Dragon — 5/3 — rare
Flying
{2}{R}: This creature deals 1 damage to each creature without flying.
{2}{G}: This creature deals 1 damage to each other creature with flying.

## Galloping Lizrog
{3}{G}{U} — Creature — Frog Lizard — 3/3 — uncommon
Trample
When this creature enters, you may remove any number of +1/+1 counters from among creatures you control. If you do, put twice that many +1/+1 counters on this creature.

## Blacksmith's Skill
{W} — Instant — common
Target permanent gains hexproof and indestructible until end of turn. If it's an artifact creature, it gets +2/+2 until end of turn.

## Blood of the Martyr
{W}{W}{W} — Instant — uncommon
Until end of turn, if damage would be dealt to any creature, you may have that damage dealt to you instead.

## Consecrated Sphinx
{4}{U}{U} — Creature — Sphinx — 4/6 — mythic
Flying
Whenever an opponent draws a card, you may draw two cards.
