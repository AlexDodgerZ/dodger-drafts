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

## Renegade Rallier
{1}{G}{W} — Creature — Human Warrior — 3/2 — uncommon
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, return target permanent card with mana value 2 or less from your graveyard to the battlefield.

## Backdraft Hellkite
{3}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Whenever this creature attacks, each instant and sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost.

## Scepter of Insight
{1}{U}{U} — Artifact — rare
{3}{U}, {T}: Draw a card.

## Orator of Ojutai
{1}{W} — Creature — Bird Monk — 0/4 — uncommon
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
Defender, flying
When this creature enters, if you revealed a Dragon card or controlled a Dragon as you cast this spell, draw a card.

## Salvage
{G} — Sorcery — common
Put target card from your graveyard on top of your library.

## Lathliss, Dragon Queen
{4}{R}{R} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever another nontoken Dragon you control enters, create a 5/5 red Dragon creature token with flying.
{1}{R}: Dragons you control get +1/+0 until end of turn.

## Chasm Guide
{3}{R} — Creature — Goblin Scout Ally — 3/2 — uncommon
Rally — Whenever this creature or another Ally you control enters, creatures you control gain haste until end of turn.

## Tuskeri Firewalker
{2}{R} — Creature — Human Berserker — 3/2 — common
Boast — {1}: Exile the top card of your library. You may play that card this turn. (Activate only if this creature attacked this turn and only once each turn.)

## Reckless Blaze
{3}{R}{R} — Sorcery — Lesson — rare
Reckless Blaze deals 5 damage to each creature. Whenever a creature you control dealt damage this way dies this turn, add {R}.

## Makindi Patrol
{2}{W} — Creature — Human Knight Ally — 2/3 — common
Rally — Whenever this creature or another Ally you control enters, creatures you control gain vigilance until end of turn.

## Flourishing Strike
{1}{G} — Instant — common
Choose one —
• Flourishing Strike deals 5 damage to target creature with flying.
• Target creature gets +3/+3 until end of turn.
Entwine {2}{G} (Choose both if you pay the entwine cost.)

## You're Confronted by Robbers
{3}{W} — Instant — common
Choose one —
• Stall for Time — Tap up to three target creatures.
• Call for Aid — Create three 1/1 white Soldier creature tokens.

## Creeping Dread
{3}{B} — Enchantment — uncommon
At the beginning of your upkeep, each player discards a card. Each opponent who discarded a card that shares a card type with the card you discarded loses 3 life. (Players reveal the discarded cards simultaneously.)

## Laughing Mad
{2}{R} — Instant — common
As an additional cost to cast this spell, discard a card.
Draw two cards.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Unscrupulous Contractor
{2}{B} — Creature — Human Assassin — 3/2 — uncommon
When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Prayer of Binding
{3}{W} — Enchantment — uncommon
Flash
When this enchantment enters, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

## Gift of Orzhova
{1}{W/B}{W/B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flying and lifelink.

## Hidden Horror
{1}{B}{B} — Creature — Horror — 4/4 — uncommon
When this creature enters, sacrifice it unless you discard a creature card.

## Echocasting Symposium
{4}{U}{U} — Sorcery — Lesson — mythic
Target player creates a token that's a copy of target creature you control.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Raiders' Spoils
{3}{B} — Enchantment — uncommon
Creatures you control get +1/+0.
Whenever a Warrior you control deals combat damage to a player, you may pay 1 life. If you do, draw a card.

## Guinan, Ancient Advisor
{2}{W} — Legendary Creature — El-Aurian Advisor — 1/4 — rare
{1}, {T}: Put a +1/+1 counter on each creature you control that entered this turn. If you put two or more +1/+1 counters on creatures this way, draw a card.

## Sky Tether
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has defender and loses flying.

## The Chief Warg
{2}{B}{G} — Legendary Creature — Wolf — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Ferocious — Whenever you attack while you control a creature with power 4 or greater, you draw a card and lose 1 life.

## Groundswell
{G} — Instant — common
Target creature gets +2/+2 until end of turn.
Landfall — If you had a land enter the battlefield under your control this turn, that creature gets +4/+4 until end of turn instead.

## God-Eternal Bontu
{3}{B}{B} — Legendary Creature — Zombie God — 5/6 — mythic
Menace
When God-Eternal Bontu enters, sacrifice any number of other permanents, then draw that many cards.
When God-Eternal Bontu dies or is put into exile from the battlefield, you may put her into her owner's library third from the top.

## Soaring Sandwing
{4}{W}{W} — Creature — Dinosaur — 3/5 — common
Flying
When this creature enters, you gain 3 life.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Mog, Moogle Warrior
{1}{R}{W} — Legendary Creature — Moogle Warrior — 1/2 — rare
Lifelink
Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

## Curse of Vitality
{2}{W} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever enchanted player is attacked, you gain 2 life. Each opponent attacking that player does the same.

## Plunge into Winter
{1}{W} — Instant — common
Tap up to one target creature. Scry 1, then draw a card.

## Martyr of Spores
{G} — Creature — Human Shaman — 1/1 — common
{1}, Reveal X green cards from your hand, Sacrifice this creature: Target creature gets +X/+X until end of turn.

## Icatian Skirmishers
{3}{W} — Creature — Human Soldier — 1/1 — rare
First strike; banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
Whenever this creature attacks, all creatures banded with it gain first strike until end of turn.

## Frostwind Invoker
{4}{U} — Creature — Merfolk Wizard — 3/3 — common
Flying
{8}: Creatures you control gain flying until end of turn.

## Might Weaver
{1}{G} — Creature — Human Wizard — 2/1 — uncommon
{2}: Target red or white creature gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Hour of Revelation
{3}{W}{W}{W} — Sorcery — rare
This spell costs {3} less to cast if there are ten or more nonland permanents on the battlefield.
Destroy all nonland permanents.

## Joraga Bard
{3}{G} — Creature — Elf Rogue Bard Ally — 1/4 — common
Whenever this creature or another Ally you control enters, you may have Ally creatures you control gain vigilance until end of turn.

## Afterlife
{2}{W} — Instant — uncommon
Destroy target creature. It can't be regenerated. Its controller creates a 1/1 white Spirit creature token with flying.

## Dimir House Guard
{3}{B} — Creature — Skeleton — 2/3 — common
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Sacrifice a creature: Regenerate this creature.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Mirrormind Crown
{4} — Artifact — Equipment — rare
As long as this Equipment is attached to a creature, the first time you would create one or more tokens each turn, you may instead create that many tokens that are copies of equipped creature.
Equip {2}

## Shadowfax, Lord of Horses
{3}{R}{W} — Legendary Creature — Horse — 4/4 — uncommon
Horses you control have haste. (They can attack and {T} as soon as they come under your control.)
Whenever Shadowfax attacks, you may put a creature card with lesser power from your hand onto the battlefield tapped and attacking.

## Brilliance Unleashed
{4}{U}{R} — Sorcery — uncommon
Choose one or both —
• Brilliance Unleashed deals 5 damage to target creature.
• Choose target artifact card in your graveyard. Return it to the battlefield if it's an artifact creature card. Otherwise, return it to the battlefield and it's a 3/3 Robot artifact creature with flying.

## Ravening Warg
{1}{B} — Creature — Wolf — 2/2 — common
Deathtouch
Ferocious — Whenever this creature attacks while you control a creature with power 4 or greater, you gain 2 life.

## Shoving Match
{2}{U} — Instant — uncommon
Until end of turn, all creatures gain "{T}: Tap target creature."

## Artful Dodge
{U} — Sorcery — common
Target creature can't be blocked this turn.
Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Second Wind
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
{T}: Tap enchanted creature.
{T}: Untap enchanted creature.

## Shoreline Looter
{1}{U} — Creature — Rat Rogue — 1/1 — uncommon
This creature can't be blocked.
Threshold — Whenever this creature deals combat damage to a player, draw a card. Then discard a card unless there are seven or more cards in your graveyard.

## Laboratory Maniac
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
If you would draw a card while your library has no cards in it, you win the game instead.

## Grip of the Roil
{2}{U} — Instant — uncommon
Surge {1}{U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Tap target creature. It doesn't untap during its controller's next untap step.
Draw a card.

## Gila Courser
{2}{R} — Creature — Lizard Mount — 4/2 — uncommon
Whenever this creature attacks while saddled, exile the top card of your library. Until the end of your next turn, you may play that card.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Youthful Scholar
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature dies, draw two cards.

## Nature's Will
{2}{G}{G} — Enchantment — rare
Whenever one or more creatures you control deal combat damage to a player, tap all lands that player controls and untap all lands you control.

## Battlefield Thaumaturge
{1}{U} — Creature — Human Wizard — 2/1 — rare
Each instant and sorcery spell you cast costs {1} less to cast for each creature it targets.
Heroic — Whenever you cast a spell that targets this creature, this creature gains hexproof until end of turn.

## Illusionist's Bracers
{2} — Artifact — Equipment — rare
Whenever an ability of equipped creature is activated, if it isn't a mana ability, copy that ability. You may choose new targets for the copy.
Equip {3}

## Arabella, Abandoned Doll
{R}{W} — Legendary Artifact Creature — Toy — 1/3 — uncommon
Whenever Arabella attacks, it deals X damage to each opponent and you gain X life, where X is the number of creatures you control with power 2 or less.

## Dina, Soul Steeper
{B}{G} — Legendary Creature — Dryad Druid — 1/3 — uncommon
Whenever you gain life, each opponent loses 1 life.
{1}, Sacrifice another creature: Dina gets +X/+0 until end of turn, where X is the sacrificed creature's power.

## Kabuto Moth
{2}{W} — Creature — Spirit — 1/2 — common
Flying
{T}: Target creature gets +1/+2 until end of turn.

## Thistledown Liege
{1}{W/U}{W/U}{W/U} — Creature — Kithkin Knight — 1/3 — rare
Flash
Other white creatures you control get +1/+1.
Other blue creatures you control get +1/+1.

## Bonehoard
{4} — Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
Equip {2}

## Hurska Sweet-Tooth
{2}{G} — Legendary Creature — Bear — 3/3 — mythic
Whenever Hurska attacks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you gain life, you may pay {G/W}. When you do, target creature gets +X/+X until end of turn, where X is the amount of life you gained.

## Ghalta the Unstoppable
{8}{G} — Legendary Creature — Elder Dinosaur — 8/8 — uncommon
This spell costs {X} less to cast, where X is the greatest power among creatures you control.
Trample
Other creatures you control have trample.

## Connecting the Dots
{1}{R} — Enchantment — rare
Whenever a creature you control attacks, exile the top card of your library face down. (You can't look at it.)
{1}{R}, Discard your hand, Sacrifice this enchantment: Put all cards exiled with this enchantment into their owners' hands.

## Biting-Palm Ninja
{2}{B} — Creature — Human Ninja — 3/3 — rare
Ninjutsu {2}{B}
This creature enters with a menace counter on it.
Whenever this creature deals combat damage to a player, you may remove a menace counter from it. When you do, that player reveals their hand and you choose a nonland card from it. Exile that card.

## The Wandering Minstrel
{G}{U} — Legendary Creature — Human Bard — 1/3 — rare
Lands you control enter untapped.
The Minstrel's Ballad — At the beginning of combat on your turn, if you control five or more Towns, create a 2/2 Elemental creature token that's all colors.
{3}{W}{U}{B}{R}{G}: Other creatures you control get +X/+X until end of turn, where X is the number of Towns you control.

## Frostwielder
{2}{R}{R} — Creature — Human Shaman — 1/2 — common
If a creature dealt damage by this creature this turn would die, exile it instead.
{T}: This creature deals 1 damage to any target.

## Plargg and Nassari
{3}{R}{R} — Legendary Creature — Orc Efreet — 5/4 — rare
At the beginning of your upkeep, each player exiles cards from the top of their library until they exile a nonland card. An opponent chooses a nonland card exiled this way. You may cast up to two spells from among the other cards exiled this way without paying their mana costs.

## Sprite Dragon
{U}{R} — Creature — Faerie Dragon — 1/1 — uncommon
Flying, haste
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Ordruun Commando
{3}{R} — Creature — Minotaur Soldier — 4/1 — common
{W}: Prevent the next 1 damage that would be dealt to this creature this turn.

## Madame Hydra
{2}{B}{R} — Legendary Creature — Human Villain — 2/3 — uncommon
Whenever you cast a Villain spell, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Anowon, the Ruin Thief
{2}{U}{B} — Legendary Creature — Vampire Rogue — 2/4 — mythic
Other Rogues you control get +1/+1.
Whenever one or more Rogues you control deal combat damage to a player, that player mills a card for each 1 damage dealt to them. If the player mills at least one creature card this way, you draw a card. (To mill a card, a player puts the top card of their library into their graveyard.)

## Dragonlord Dromoka
{4}{G}{W} — Legendary Creature — Elder Dragon — 5/7 — mythic
This spell can't be countered.
Flying, lifelink
Your opponents can't cast spells during your turn.

## March of the Drowned
{B} — Sorcery — common
Choose one —
• Return target creature card from your graveyard to your hand.
• Return two target Pirate cards from your graveyard to your hand.

## Spreading Flames
{6}{R} — Instant — uncommon
Spreading Flames deals 6 damage divided as you choose among any number of target creatures.

## Shuri's Fabricator
{4} — Artifact — rare
When this artifact enters, create two tapped Vibranium tokens. (They're artifacts with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{6}, {T}: Return target artifact card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a permanent with a finality counter on it would be put into a graveyard, exile it instead.)

## Suurok-Class Science Vessel
{2}{U} — Artifact — Spacecraft — 3/2 — common
When this Spacecraft enters, draw a card.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 5+.)
5+ | Flying

## Supply Drop
{3} — Artifact — common
Flash
When this artifact enters, target creature you control gets +2/+2 until end of turn.
{4}, {T}, Sacrifice this artifact: Draw a card.

## Super-Skrull
{1}{B}{B}{B} — Legendary Creature — Skrull Shapeshifter Villain — 4/5 — rare
Flying
{2}{W}: Create a 0/4 colorless Wall creature token with defender.
{3}{G}: Super-Skrull gets +4/+4 until end of turn.
{4}{R}: Super-Skrull deals 4 damage to target creature.
{5}{U}: Target player draws four cards.

## Reaper from the Abyss
{3}{B}{B}{B} — Creature — Demon — 6/6 — mythic
Flying
Morbid — At the beginning of each end step, if a creature died this turn, destroy target non-Demon creature.

## Serra Paragon
{2}{W}{W} — Creature — Angel — 3/4 — mythic
Flying
Once during each of your turns, you may play a land from your graveyard or cast a permanent spell with mana value 3 or less from your graveyard. If you do, it gains "When this permanent is put into a graveyard from the battlefield, exile it and you gain 2 life."

## Furor of the Bitten
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and attacks each combat if able.

## Dual Shot
{R} — Instant — common
Dual Shot deals 1 damage to each of up to two target creatures.

## Mana Leech
{2}{B} — Creature — Leech — 1/1 — uncommon
You may choose not to untap this creature during your untap step.
{T}: Tap target land. It doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Pestilent Cauldron // Restorative Burst
{2}{B} — Artifact // Sorcery — rare
{T}, Discard a card: Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
{1}, {T}: Each opponent mills cards equal to the amount of life you gained this turn.
{4}, {T}: Exile four target cards from a single graveyard. Draw a card. // Return up to two target creature, land, and/or planeswalker cards from your graveyard to your hand. Each player gains 4 life. Exile Restorative Burst.

## Contested War Zone
(no cost) — Land — rare
Whenever a creature deals combat damage to you, that creature's controller gains control of this land.
{T}: Add {C}.
{1}, {T}: Attacking creatures get +1/+0 until end of turn.

## Mine Layer
{3}{R} — Creature — Dwarf — 1/1 — rare
{1}{R}, {T}: Put a mine counter on target land.
Whenever a land with a mine counter on it becomes tapped, destroy it.
When this creature leaves the battlefield, remove all mine counters from all lands.

## Master of Cruelties
{3}{B}{R} — Creature — Demon — 1/4 — mythic
First strike, deathtouch
This creature can only attack alone.
Whenever this creature attacks a player and isn't blocked, that player's life total becomes 1. This creature assigns no combat damage this combat.

## Territorial Bruntar
{4}{R}{R} — Creature — Beast — 6/6 — uncommon
Reach
Landfall — Whenever a land you control enters, exile cards from the top of your library until you exile a nonland card. You may cast that card this turn.

## Echo Mage
{1}{U}{U} — Creature — Human Wizard — 2/3 — rare
Level up {1}{U} ({1}{U}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-3
2/4
{U}{U}, {T}: Copy target instant or sorcery spell. You may choose new targets for the copy.
LEVEL 4+
2/5
{U}{U}, {T}: Copy target instant or sorcery spell twice. You may choose new targets for the copies.

## Vengeful Rebirth
{4}{R}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand. If you return a nonland card to your hand this way, Vengeful Rebirth deals damage equal to that card's mana value to any target.
Exile Vengeful Rebirth.

## Aerial Doombot
{U} — Artifact Creature — Robot Villain — 1/1 — common
Flying
Power-up — {5}{U}: Put three +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Magma Mine
{1} — Artifact — uncommon
{4}: Put a pressure counter on this artifact.
{T}, Sacrifice this artifact: It deals damage equal to the number of pressure counters on it to any target.

## Glowspore Shaman
{B}{G} — Creature — Elf Shaman — 3/1 — common
When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

## Charge of the Forever-Beast
{2}{G} — Sorcery — uncommon
As an additional cost to cast this spell, reveal a creature card from your hand.
Charge of the Forever-Beast deals damage to target creature or planeswalker equal to the revealed card's power.

## Nanoform Sentinel
{2}{U} — Artifact Creature — Robot — 3/2 — common
Whenever this creature becomes tapped, untap another target permanent. This ability triggers only once each turn.

## Phyrexian Censor
{2}{W} — Creature — Phyrexian Wizard — 3/3 — uncommon
Each player can't cast more than one non-Phyrexian spell each turn.
Non-Phyrexian creatures enter tapped.

## Journey to Nowhere
{1}{W} — Enchantment — common
When this enchantment enters, exile target creature.
When this enchantment leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Sythis, Harvest's Hand
{G}{W} — Legendary Enchantment Creature — Nymph — 1/2 — rare
Whenever you cast an enchantment spell, you gain 1 life and draw a card.

## Ironhoof Boar
{5}{R} — Artifact Creature — Boar — 5/4 — common
Trample, haste
Channel — {1}{R}, Discard this card: Target creature gets +3/+1 and gains trample until end of turn.

## Mantle of Webs
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3 and has reach. (It can block creatures with flying.)

## Aven Brigadier
{3}{W}{W}{W} — Creature — Bird Soldier — 3/5 — rare
Flying
Other Bird creatures get +1/+1.
Other Soldier creatures get +1/+1.

## Oketra the True
{3}{W} — Legendary Creature — God — 3/6 — mythic
Double strike, indestructible
Oketra can't attack or block unless you control at least three other creatures.
{3}{W}: Create a 1/1 white Warrior creature token with vigilance.

## Goblin Barrage
{3}{R} — Sorcery — uncommon
Kicker—Sacrifice an artifact or Goblin. (You may sacrifice an artifact or Goblin in addition to any other costs as you cast this spell.)
Goblin Barrage deals 4 damage to target creature. If this spell was kicked, it also deals 4 damage to target player or planeswalker.

## Memorial to Unity
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G}.
{2}{G}, {T}, Sacrifice this land: Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Then put the rest on the bottom of your library in a random order.

## Turn to Mist
{1}{W/U} — Instant — common
Exile target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Deny the Witch
{1}{W}{U}{B} — Instant — uncommon
Counter target spell, activated ability, or triggered ability. Its controller loses life equal to the number of creatures you control.

## Reptilian Recruiter
{3}{R}{R} — Creature — Lizard Warrior — 4/2 — uncommon
Trample
When this creature enters, choose target creature. If that creature's power is 2 or less or if you control another Lizard, gain control of that creature until end of turn, untap it, and it gains haste until end of turn.

## Drogskol Infantry // Drogskol Armaments
{1}{W} — Creature — Spirit Soldier // Enchantment — Aura — 2/2 — common
Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature gets +2/+2.
If Drogskol Armaments would be put into a graveyard from anywhere, exile it instead.

## Multiple Choice
{X}{U} — Sorcery — rare
If X is 1, scry 1, then draw a card.
If X is 2, you may choose a player. They return a creature they control to its owner's hand.
If X is 3, create a 4/4 blue and red Elemental creature token.
If X is 4 or more, do all of the above.

## Eel-Hounds
{3}{G} — Creature — Fish Dog — 4/2 — uncommon
Trample (This creature can deal excess combat damage to the player it's attacking.)
Whenever this creature attacks, another target creature you control gets +2/+2 and gains trample until end of turn.

## Morbid Bloom
{4}{B}{G} — Sorcery — uncommon
Exile target creature card from a graveyard, then create X 1/1 green Saproling creature tokens, where X is the exiled card's toughness.

## Lava Axe
{4}{R} — Sorcery — common
Lava Axe deals 5 damage to target player or planeswalker.

## Ayara, Widow of the Realm // Ayara, Furnace Queen
{1}{B}{B} — Legendary Creature — Elf Noble // Legendary Creature — Phyrexian Elf Noble — 3/3 — rare
{T}, Sacrifice another creature or artifact: Ayara deals X damage to target opponent or battle and you gain X life, where X is the sacrificed permanent's mana value.
{5}{R/P}: Transform Ayara. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // At the beginning of combat on your turn, return up to one target artifact or creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

## Jolting Merfolk
{2}{U}{U} — Creature — Merfolk — 2/2 — uncommon
Fading 4 (This creature enters with four fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this creature: Tap target creature.

## Nightscape Master
{2}{B}{B} — Creature — Zombie Wizard — 2/2 — rare
{U}{U}, {T}: Return target creature to its owner's hand.
{R}{R}, {T}: This creature deals 2 damage to target creature.

## Sudden Storm
{3}{U} — Instant — common
Tap up to two target creatures. Those creatures don't untap during their controllers' next untap steps. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Survey Mechan
{4} — Artifact Creature — Robot — 1/3 — uncommon
Flying
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
{10}, Sacrifice this creature: It deals 3 damage to any target. Target player draws three cards and gains 3 life. This ability costs {X} less to activate, where X is the number of differently named lands you control.

## Nourish
{G}{G} — Instant — common
You gain 6 life.

## River Herald Guide
{2}{G} — Creature — Merfolk Scout — 3/1 — common
Vigilance
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Minion Reflector
{5} — Artifact — rare
Whenever a nontoken creature you control enters, you may pay {2}. If you do, create a token that's a copy of that creature, except it has haste and "At the beginning of the end step, sacrifice this permanent."

## Rustspore Ram
{4} — Artifact Creature — Sheep — 1/3 — uncommon
When this creature enters, destroy target Equipment.

## Lush Growth
{G} — Enchantment — Aura — common
Enchant land
Enchanted land is a Mountain, Forest, and Plains.

## Core Prowler
{4} — Artifact Creature — Phyrexian Horror — 2/2 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Righteous Cause
{3}{W}{W} — Enchantment — uncommon
Whenever a creature attacks, you gain 1 life.

## Rakdos Trumpeter
{1}{B} — Creature — Human Shaman — 1/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
{3}{R}: This creature gets +2/+0 until end of turn.

## Screeching Scorchbeast
{4}{B}{B} — Creature — Bat Mutant — 5/5 — rare
Flying, menace
Whenever this creature attacks, each player gets two rad counters.
Whenever one or more nonland cards are milled, you may create that many 2/2 black Zombie Mutant creature tokens. Do this only once each turn.

## Hoarding Recluse
{3}{G} — Creature — Spider — 2/3 — common
Reach, deathtouch
When this creature dies, put up to one other target card from a graveyard on the bottom of its owner's library.

## Wispdrinker Vampire
{2}{W}{B} — Creature — Vampire Rogue — 2/4 — uncommon
Flying
Whenever another creature you control with power 2 or less enters, each opponent loses 1 life and you gain 1 life.
{5}{W}{B}: Creatures you control with power 2 or less gain deathtouch and lifelink until end of turn.

## Vampiric Link
{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals damage, you gain that much life.

## Ravenous Baboons
{3}{R} — Creature — Monkey — 2/2 — rare
When this creature enters, destroy target nonbasic land.

## Geth, Thane of Contracts
{1}{B}{B} — Legendary Creature — Phyrexian Zombie — 3/4 — rare
Other creatures you control get -1/-1.
{1}{B}{B}, {T}: Return target creature card from your graveyard to the battlefield. It gains "If this creature would leave the battlefield, exile it instead of putting it anywhere else." Activate only as a sorcery.

## Settle the Score
{2}{B}{B} — Sorcery — uncommon
Exile target creature. Put two loyalty counters on a planeswalker you control.

## Moira, Urborg Haunt
{2}{B} — Legendary Creature — Spirit Wizard — 3/2 — rare
Menace
Whenever Moira deals combat damage to a player, return to the battlefield target creature card in your graveyard that was put there from the battlefield this turn.

## Air Servant
{4}{U} — Creature — Elemental — 4/3 — uncommon
Flying
{2}{U}: Tap target creature with flying.

## Marshal of the Lost
{2}{W}{B} — Creature — Orc Warrior — 3/3 — uncommon
Deathtouch
Whenever you attack, target creature gets +X/+X until end of turn, where X is the number of attacking creatures.

## Proteus Machine
{3} — Artifact Creature — Shapeshifter — 2/2 — uncommon
Morph {0} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, it becomes the creature type of your choice. (This effect lasts indefinitely.)

## Bubbling Cauldron
{2} — Artifact — uncommon
{1}, {T}, Sacrifice a creature: You gain 4 life.
{1}, {T}, Sacrifice a creature named Festering Newt: Each opponent loses 4 life. You gain life equal to the life lost this way.

## Storm, Windrider
{1}{G}{W}{W} — Legendary Creature — Mutant Hero — 4/4 — rare
Flying
Creatures with flying can't attack you or block creatures you control.
Whenever you cast a spell that targets one or more creatures, those creatures gain flying until end of turn.

## Crosis, the Purger
{3}{U}{B}{R} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Crosis deals combat damage to a player, you may pay {2}{B}. If you do, choose a color, then that player reveals their hand and discards all cards of that color.

## Gnarlbark Elm
{2}{B} — Creature — Treefolk Warlock — 3/4 — uncommon
This creature enters with two -1/-1 counters on it.
{2}{B}, Remove two counters from this creature: Target creature gets -2/-2 until end of turn. Activate only as a sorcery.

## Oswald Fiddlebender
{1}{W} — Legendary Creature — Gnome Artificer — 2/2 — rare
Magical Tinkering — {W}, {T}, Sacrifice an artifact: Search your library for an artifact card with mana value equal to 1 plus the sacrificed artifact's mana value, put it onto the battlefield, then shuffle. Activate only as a sorcery.

## Jeskai Shrinekeeper
{2}{U}{R}{W} — Creature — Dragon — 3/3 — uncommon
Flying, haste
Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

## Glowrider
{2}{W} — Creature — Human Cleric — 2/1 — rare
Noncreature spells cost {1} more to cast.

## Love Song of Night and Day
{2}{W} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — You and target opponent each draw two cards.
II — Create a 1/1 white Bird creature token with flying.
III — Put a +1/+1 counter on each of up to two target creatures.

## Phyrexian Fleshgorger
{7} — Artifact Creature — Phyrexian Wurm — 7/5 — mythic
Prototype {1}{B}{B} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Menace, lifelink
Ward—Pay life equal to this creature's power.

## Iridescent Vinelasher
{B} — Creature — Lizard Assassin — 1/2 — rare
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Landfall — Whenever a land you control enters, this creature deals 1 damage to target opponent.

## Sealock Monster
{3}{U}{U} — Creature — Octopus — 5/5 — uncommon
This creature can't attack unless defending player controls an Island.
{5}{U}{U}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, target land becomes an Island in addition to its other types.

## Galazeth Prismari
{2}{U}{R} — Legendary Creature — Elder Dragon — 3/4 — mythic
Flying
When Galazeth Prismari enters, create a Treasure token.
Artifacts you control have "{T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell."

## Armory Automaton
{3} — Artifact Creature — Construct — 2/2 — rare
Whenever this creature enters or attacks, you may attach any number of target Equipment to it. (Control of the Equipment doesn't change.)

## Battlegrowth
{G} — Instant — common
Put a +1/+1 counter on target creature.

## Watchful Giant
{5}{W} — Creature — Giant Soldier — 3/6 — common
When this creature enters, create a 1/1 white Human creature token.

## Rocky Rebuke
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature an opponent controls.

## Assemble the Legion
{3}{R}{W} — Enchantment — rare
At the beginning of your upkeep, put a muster counter on this enchantment. Then create a 1/1 red and white Soldier creature token with haste for each muster counter on this enchantment.

## Tower Geist
{3}{U} — Creature — Spirit — 2/2 — common
Flying
When this creature enters, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Worship
{3}{W} — Enchantment — rare
If you control a creature, damage that would reduce your life total to less than 1 reduces it to 1 instead.

## Yathan Tombguard
{2}{B} — Creature — Human Warrior — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever a creature you control with a counter on it deals combat damage to a player, you draw a card and you lose 1 life.

## Serra's Blessing
{1}{W} — Enchantment — uncommon
Creatures you control have vigilance. (Attacking doesn't cause them to tap.)

## Mirkwood
(no cost) — Land — common
This land enters tapped.
{T}: Add {B} or {G}.
{2}{B}{G}, {T}, Sacrifice this land: Put two +1/+1 counters on target Bear, Spider, or Wolf you control. Activate only as a sorcery.

## Precision Bolt
{2}{R} — Sorcery — common
Precision Bolt deals 3 damage to any target.

## Trash the Town
{G} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {2} — Put two +1/+1 counters on target creature.
+ {1} — Target creature gains trample until end of turn.
+ {1} — Until end of turn, target creature gains "Whenever this creature deals combat damage to a player, draw two cards."

## Saheeli, Jewel of Avishkar
{2}{U}{R} — Legendary Creature — Human Artificer — 2/4 — uncommon
Thopters you control have haste.
Whenever you cast a noncreature spell, create a 1/1 colorless Thopter artifact creature token with flying.

## Arrogant Bloodlord
{1}{B}{B} — Creature — Vampire Knight — 4/4 — uncommon
Whenever this creature blocks or becomes blocked by a creature with power 1 or less, destroy this creature at end of combat.

## Greatbow Doyen
{4}{G} — Creature — Elf Archer — 2/4 — rare
Other Archer creatures you control get +1/+1.
Whenever an Archer you control deals damage to a creature, that Archer deals that much damage to that creature's controller.

## Selesnya Charm
{G}{W} — Instant — uncommon
Choose one —
• Target creature gets +2/+2 and gains trample until end of turn.
• Exile target creature with power 5 or greater.
• Create a 2/2 white Knight creature token with vigilance.

## Fractured Sanity
{U}{U}{U} — Sorcery — rare
Each opponent mills fourteen cards.
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
When you cycle this card, each opponent mills four cards.

## Bladebrand
{1}{B} — Instant — common
Target creature gains deathtouch until end of turn.
Draw a card.

## Teysa, Opulent Oligarch
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Deathtouch
At the beginning of your end step, investigate for each opponent who lost life this turn.
Whenever a Clue you control is put into a graveyard from the battlefield, create a 1/1 white and black Spirit creature token with flying. This ability triggers only once each turn.

## Emrakul, the Exigent Doom
{10} — Legendary Creature — Eldrazi — 12/12 — mythic
When you cast this spell, untap all lands you control.
Flying, trample
Ward—Sacrifice three permanents.
{3}, Exile this card from your hand: Target land gains "{T}: Add {C}{C}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Vulshok Replica
{3} — Artifact Creature — Berserker — 3/1 — common
{1}{R}, Sacrifice this creature: It deals 3 damage to target player or planeswalker.

## Grim Bounty
{2}{B}{B} — Sorcery — common
Destroy target creature or planeswalker. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ferrafor, Young Yew
{6}{G} — Legendary Creature — Treefolk Druid — 4/7 — rare
When Ferrafor enters, create a number of 1/1 green Saproling creature tokens equal to the number of counters among creatures target player controls.
{T}: Double the number of each kind of counter on target creature.

## Venat, Heart of Hydaelyn // Hydaelyn, the Mothercrystal
{1}{W}{W} — Legendary Creature — Elder Wizard // Legendary Creature — God — 3/3 — rare
Whenever you cast a legendary spell, draw a card. This ability triggers only once each turn.
Hero's Sundering — {7}, {T}: Exile target nonland permanent. Transform Venat. Activate only as a sorcery. // Indestructible
Blessing of Light — At the beginning of combat on your turn, put a +1/+1 counter on another target creature you control. Until your next turn, it gains indestructible. If that creature is legendary, draw a card.

## Join Shields
{3}{G}{W} — Instant — uncommon
Untap all creatures you control. They gain hexproof and indestructible until end of turn. (They can't be the targets of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy them.)

## Fleeting Spirit
{1}{W} — Creature — Spirit — 3/1 — uncommon
{W}, Exile three cards from your graveyard: This creature gains first strike until end of turn.
Discard a card: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Broadcast Takeover
{2}{R}{R}{R} — Sorcery — mythic
Gain control of all artifacts your opponents control until end of turn. Untap them. They gain haste until end of turn.

## Sword of Sinew and Steel
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from black and from red.
Whenever equipped creature deals combat damage to a player, destroy up to one target planeswalker and up to one target artifact.
Equip {2}

## Energybending
{2} — Instant — Lesson — uncommon
Lands you control gain all basic land types until end of turn.
Draw a card.

## Continue?
{1}{W} — Instant — rare
Choose up to four target creature cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield.

## Silverflame Ritual
{3}{W} — Sorcery — common
Put a +1/+1 counter on each creature you control.
Adamant — If at least three white mana was spent to cast this spell, creatures you control gain vigilance until end of turn.

## Expedition Map
{1} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for a land card, reveal it, put it into your hand, then shuffle.

## Oboro Breezecaller
{1}{U} — Creature — Moonfolk Wizard — 1/1 — common
Flying
{2}, Return a land you control to its owner's hand: Untap target land.

## Defensive Maneuvers
{3}{W} — Instant — common
Creatures of the creature type of your choice get +0/+4 until end of turn.

## Drudge Sentinel
{2}{B} — Creature — Skeleton Warrior — 2/1 — common
{3}: Tap this creature. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Cavalier of Gales
{2}{U}{U}{U} — Creature — Elemental Knight — 5/5 — mythic
Flying
When this creature enters, draw three cards, then put two cards from your hand on top of your library in any order.
When this creature dies, shuffle it into its owner's library, then scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Quistis Trepe
{2}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
Blue Magic — When Quistis Trepe enters, you may cast target instant or sorcery card from a graveyard, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead.

## Breaching Dragonstorm
{4}{R} — Enchantment — uncommon
When this enchantment enters, exile cards from the top of your library until you exile a nonland card. You may cast it without paying its mana cost if that spell's mana value is 8 or less. If you don't, put that card into your hand.
When a Dragon you control enters, return this enchantment to its owner's hand.

## Solar Blast
{3}{R} — Instant — common
Solar Blast deals 3 damage to any target.
Cycling {1}{R}{R} ({1}{R}{R}, Discard this card: Draw a card.)
When you cycle this card, you may have it deal 1 damage to any target.

## For the Common Good
{X}{X}{G} — Sorcery — rare
Create X tokens that are copies of target token you control. Then tokens you control gain indestructible until your next turn. You gain 1 life for each token you control.

## Tomb Trawler
{2} — Artifact Creature — Golem — 0/4 — uncommon
{2}: Put target card from your graveyard on the bottom of your library.

## Tamanoa
{R}{G}{W} — Creature — Spirit — 2/4 — rare
Whenever a noncreature source you control deals damage, you gain that much life.

## Burdened Stoneback
{1}{W} — Creature — Giant Warrior — 4/4 — uncommon
This creature enters with two -1/-1 counters on it.
{1}{W}, Remove a counter from this creature: Target creature gains indestructible until end of turn. Activate only as a sorcery. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

## Voyager Staff
{1} — Artifact — uncommon
{2}, Sacrifice this artifact: Exile target creature. Return the exiled card to the battlefield under its owner's control at the beginning of the next end step.

## Assaultron Dominator
{1}{R} — Artifact Creature — Robot — 2/2 — rare
When this creature enters, you get {E}{E} (two energy counters).
Whenever an artifact creature you control attacks, you may pay {E}. If you do, put your choice of a +1/+1, first strike, or trample counter on that creature.

## Nettle Guard
{1}{W} — Creature — Mouse Soldier — 3/1 — common
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, it gets +0/+2 until end of turn.
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Meticulous Excavation
{W} — Enchantment — uncommon
{2}{W}: Return target permanent you control to its owner's hand. If it has unearth, instead exile it, then return that card to its owner's hand. Activate only during your turn.

## Righteous Authority
{3}{W}{U} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +1/+1 for each card in its controller's hand.
At the beginning of the draw step of enchanted creature's controller, that player draws an additional card.

## Reap and Sow
{3}{G} — Sorcery — common
Choose one —
• Destroy target land.
• Search your library for a land card, put that card onto the battlefield, then shuffle.
Entwine {1}{G} (Choose both if you pay the entwine cost.)

## Pride Guardian
{W} — Creature — Cat Monk — 0/3 — common
Defender
Whenever this creature blocks, you gain 3 life.

## Grand Abolisher
{W}{W} — Creature — Human Cleric — 2/2 — mythic
During your turn, your opponents can't cast spells or activate abilities of artifacts, creatures, or enchantments.

## Djinn Illuminatus
{5}{U/R}{U/R} — Creature — Djinn — 3/5 — rare
({U/R} can be paid with either {U} or {R}.)
Flying
Each instant and sorcery spell you cast has replicate. The replicate cost is equal to its mana cost. (When you cast it, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)

## Yahenni's Expertise
{2}{B}{B} — Sorcery — rare
All creatures get -3/-3 until end of turn.
You may cast a spell with mana value 3 or less from your hand without paying its mana cost.

## Baleful Stare
{2}{U} — Sorcery — uncommon
Target opponent reveals their hand. You draw a card for each Mountain and red card in it.

## Spectral Lynx
{1}{W} — Creature — Cat Spirit — 2/1 — uncommon
Protection from green
{B}: Regenerate this creature.

## Chance-Met Elves
{2}{G} — Creature — Elf Warrior — 3/2 — common
Whenever you scry, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Grumgully, the Generous
{1}{R}{G} — Legendary Creature — Goblin Shaman — 3/3 — uncommon
Each other non-Human creature you control enters with an additional +1/+1 counter on it.

## Spontaneous Flight
{2}{W} — Instant — common
Target creature gets +2/+2 until end of turn. Put a flying counter on it.

## Deadly Cover-Up
{3}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, you may collect evidence 6.
Destroy all creatures. If evidence was collected, exile a card from an opponent's graveyard. Then search its owner's graveyard, hand, and library for any number of cards with that name and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Storied Veteran
{B} — Creature — Klingon Advisor — 2/1 — uncommon
This creature can't block.
You may cast this card from your graveyard. If you do, it enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Vine Mare
{2}{G}{G} — Creature — Elemental Horse — 5/3 — uncommon
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
This creature can't be blocked by black creatures.

## Charred Foyer // Warped Space
{3}{R} // {4}{R}{R} — Enchantment — Room // Enchantment — Room — mythic
At the beginning of your upkeep, exile the top card of your library. You may play it this turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Once each turn, you may pay {0} rather than pay the mana cost for a spell you cast from exile.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Legion Vanguard
{1}{B} — Creature — Vampire Soldier — 2/2 — common
{1}, Sacrifice another creature: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Moxite Refinery
{2} — Artifact — rare
{2}, {T}, Remove X counters from an artifact or creature you control: Choose one. Activate only as a sorcery.
• Put X charge counters on target artifact.
• Put X +1/+1 counters on target creature.

## Biblioplex Kraken
{4}{U} — Creature — Kraken — 4/5 — uncommon
When this creature enters, scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)
Whenever this creature attacks, you may return another creature you control to its owner's hand. If you do, this creature can't be blocked this turn.

## Grizzly Ghoul
{2}{B}{G} — Creature — Zombie Bear — 4/3 — uncommon
Trample
This creature enters with a +1/+1 counter on it for each creature that died this turn.

## Fires of Mount Doom
{2}{R} — Legendary Enchantment — rare
When Fires of Mount Doom enters, it deals 2 damage to target creature an opponent controls. Destroy all Equipment attached to that creature.
{2}{R}: Exile the top card of your library. You may play that card this turn. When you play a card this way, Fires of Mount Doom deals 2 damage to each player.

## Ionize
{1}{U}{R} — Instant — rare
Counter target spell. Ionize deals 2 damage to that spell's controller.

## Cleopatra, Exiled Pharaoh
{2}{B}{G} — Legendary Creature — Human Noble — 2/4 — mythic
Allies — At the beginning of your end step, put a +1/+1 counter on each of up to two other target legendary creatures.
Betrayal — Whenever a legendary creature with counters on it dies, draw a card for each counter on it. You lose 2 life.

## Turntimber Basilisk
{1}{G}{G} — Creature — Basilisk — 2/1 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Landfall — Whenever a land you control enters, you may have target creature block this creature this turn if able.

## Servo Schematic
{2} — Artifact — uncommon
When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Servo artifact creature token.

## Ainok Survivalist
{1}{G} — Creature — Dog Shaman — 2/1 — uncommon
Megamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, destroy target artifact or enchantment an opponent controls.

## Necromantic Thirst
{2}{B}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals combat damage to a player, you may return target creature card from your graveyard to your hand.

## Aegar, the Freezing Flame
{1}{U}{R} — Legendary Creature — Giant Wizard — 3/3 — uncommon
Whenever a creature or planeswalker an opponent controls is dealt excess damage, if a Giant, Wizard, or spell you controlled dealt damage to it this turn, draw a card.

## Tidal Warrior
{U} — Creature — Merfolk Warrior — 1/1 — common
{T}: Target land becomes an Island until end of turn.

## Molder Beast
{4}{G} — Creature — Beast — 5/3 — common
Trample
Whenever an artifact is put into a graveyard from the battlefield, this creature gets +2/+0 until end of turn.

## Homesickness
{4}{U}{U} — Instant — uncommon
Target player draws two cards. Tap up to two target creatures. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Altar of the Pantheon
{3} — Artifact — common
Your devotion to each color and each combination of colors is increased by one.
{T}: Add one mana of any color. If you control a God, a Demigod, or a legendary enchantment, you gain 1 life.

## Sapphire Drake
{5}{U} — Creature — Drake — 4/4 — uncommon
Flying
Each creature you control with a +1/+1 counter on it has flying.

## Indebted Spirit
{W} — Enchantment Creature — Spirit — 1/1 — uncommon
Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Afterlife 1 (When this permanent is put into a graveyard from the battlefield, create a 1/1 white and black Spirit creature token with flying.)
Enchanted creature gets +1/+1 and has afterlife 1.

## Nightmare's Thirst
{B} — Instant — uncommon
You gain 1 life. Target creature gets -X/-X until end of turn, where X is the amount of life you gained this turn.

## Rashka the Slayer
{3}{W}{W} — Legendary Creature — Human Archer — 3/3 — uncommon
Reach (This creature can block creatures with flying.)
Whenever Rashka blocks one or more black creatures, Rashka gets +1/+2 until end of turn.

## Hero of Iroas
{1}{W} — Creature — Human Soldier — 2/2 — uncommon
Aura spells you cast cost {1} less to cast.
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Projektor Inspector
{2}{U} — Creature — Human Detective — 3/2 — common
Whenever this creature or another Detective you control enters and whenever a Detective you control is turned face up, you may draw a card. If you do, discard a card.

## Jace, Memory Adept
{3}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Draw a card. Target player mills a card.
0: Target player mills ten cards.
−7: Any number of target players each draw twenty cards.

## Dungeon Map
{3} — Artifact — uncommon
{T}: Add {C}.
{3}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

## Goblin Turncoat
{1}{B} — Creature — Goblin Mercenary — 2/1 — common
Sacrifice a Goblin: Regenerate this creature.

## Impale
{2}{B}{B} — Sorcery — common
Destroy target creature.

## Incite Rebellion
{4}{R}{R} — Sorcery — rare
For each player, Incite Rebellion deals damage to that player and each creature that player controls equal to the number of creatures they control.

## Disempower
{1}{W} — Instant — common
Put target artifact or enchantment on top of its owner's library.

## Ruby Leech
{1}{R} — Creature — Leech — 2/2 — rare
First strike
Red spells you cast cost {R} more to cast.

## Quirion Druid
{2}{G} — Creature — Elf Druid — 1/2 — rare
{G}, {T}: Target land becomes a 2/2 green creature that's still a land. (This effect lasts indefinitely.)

## Night // Day
{B} // {2}{W} — Instant // Instant — uncommon
Target creature gets -1/-1 until end of turn. // Creatures target player controls get +1/+1 until end of turn.

## The Jolly Balloon Man
{1}{R}{W} — Legendary Creature — Human Clown — 1/4 — rare
Haste
{1}, {T}: Create a token that's a copy of another target creature you control, except it's a 1/1 red Balloon creature in addition to its other colors and types and it has flying and haste. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

## Spire Mangler
{2}{B} — Creature — Insect — 2/1 — uncommon
Flash
Flying
When this creature enters, target creature you control with flying gets +2/+0 until end of turn.

## Fabrication Foundry
{1}{W} — Artifact — rare
{T}: Add {W}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
{2}{W}, {T}, Exile one or more other artifacts you control with total mana value X: Return target artifact card with mana value X or less from your graveyard to the battlefield. Activate only as a sorcery.

## Goblin Snowman
{3}{R} — Creature — Goblin — 1/1 — special
Whenever this creature blocks, prevent all combat damage that would be dealt to and dealt by it this turn.
{T}: This creature deals 1 damage to target creature it's blocking.

## Soul of Magma
{3}{R}{R} — Creature — Spirit — 2/2 — common
Whenever you cast a Spirit or Arcane spell, this creature deals 1 damage to target creature.

## Mistform Wakecaster
{4}{U} — Creature — Illusion — 2/3 — uncommon
Flying
{1}: This creature becomes the creature type of your choice until end of turn.
{2}{U}{U}, {T}: Choose a creature type. Each creature you control becomes that type until end of turn.

## Elspeth Resplendent
{3}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+1: Choose up to one target creature. Put a +1/+1 counter and a counter from among flying, first strike, lifelink, or vigilance on it.
−3: Look at the top seven cards of your library. You may put a permanent card with mana value 3 or less from among them onto the battlefield with a shield counter on it. Put the rest on the bottom of your library in a random order.
−7: Create five 3/3 white Angel creature tokens with flying.

## Sway of Illusion
{1}{U} — Instant — uncommon
Any number of target creatures become the color of your choice until end of turn.
Draw a card.

## Soratami Cloudskater
{1}{U} — Creature — Moonfolk Rogue — 1/1 — common
Flying
{2}, Return a land you control to its owner's hand: Draw a card, then discard a card.

## Enshrined Memories
{X}{G} — Sorcery — rare
Reveal the top X cards of your library. Put all creature cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Combadge
{3} — Artifact — Communicator Equipment — uncommon
When you cast this spell, copy it. (The copy becomes a token.)
Equipped creature has "Whenever this creature attacks while you control another creature with a Communicator attached to it, this creature can't be blocked this turn."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Keeper of the Flame
{R}{R} — Creature — Human Wizard — 1/2 — uncommon
{R}, {T}: Choose target opponent who has more life than you do as you activate this ability. This creature deals 2 damage to that player.

## Spectral Force
{3}{G}{G} — Creature — Elemental Spirit — 8/8 — rare
Trample
Whenever this creature attacks, if defending player controls no black permanents, it doesn't untap during your next untap step.

## Primordial Gnawer
{4}{B} — Creature — Insect Horror — 5/2 — common
When this creature dies, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Enchanted Evening
{3}{W/U}{W/U} — Enchantment — rare
All permanents are enchantments in addition to their other types.

## Big Play
{1}{G} — Instant — common
Target creature gets +2/+2 and gains reach until end of turn. Put a +1/+1 counter on it. (A creature with reach can block creatures with flying.)

## Convenient Target
{R} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, suspect enchanted creature. (It has menace and can't block.)
Enchanted creature gets +1/+1.
{2}{R}: Return this card from your graveyard to your hand.

## Sweltering Suns
{1}{R}{R} — Sorcery — rare
Sweltering Suns deals 3 damage to each creature.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Giltgrove Stalker
{1}{G} — Creature — Merfolk Warrior — 2/1 — common
This creature can't be blocked by creatures with power 2 or less.

## Ajani, Outland Chaperone
{1}{W}{W} — Legendary Planeswalker — Ajani — mythic
+1: Create a 1/1 green and white Kithkin creature token.
−2: Ajani deals 4 damage to target tapped creature.
−8: Look at the top X cards of your library, where X is your life total. You may put any number of nonland permanent cards with mana value 3 or less from among them onto the battlefield. Then shuffle.

## Rolling Hamsphere
{7} — Artifact — Vehicle — 4/4 — rare
This Vehicle gets +1/+1 for each Hamster you control.
Whenever this Vehicle attacks, create three 1/1 red Hamster creature tokens, then it deals X damage to any target, where X is the number of Hamsters you control.
Crew 3

## Consul's Shieldguard
{3}{W} — Creature — Dwarf Soldier — 3/4 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}. If you do, another target attacking creature gains indestructible until end of turn.

## Living History
{1}{R} — Enchantment — uncommon
When this enchantment enters, create a 2/2 red and white Spirit creature token.
Whenever you attack, if a card left your graveyard this turn, target attacking creature gets +2/+0 until end of turn.

## Aether Vial
{1} — Artifact — rare
At the beginning of your upkeep, you may put a charge counter on this artifact.
{T}: You may put a creature card with mana value equal to the number of charge counters on this artifact from your hand onto the battlefield.

## Pack Mastiff
{1}{R} — Creature — Dog — 2/2 — common
{1}{R}: Each creature you control named Pack Mastiff gets +1/+0 until end of turn.

## Natural Emergence
{2}{R}{G} — Enchantment — rare
When this enchantment enters, return a red or green enchantment you control to its owner's hand.
Lands you control are 2/2 creatures with first strike. They're still lands.

## You See a Pair of Goblins
{2}{R} — Instant — uncommon
Choose one —
• Charge Them — Creatures you control get +2/+0 until end of turn.
• Befriend Them — Create two 1/1 red Goblin creature tokens.

## Destructor Dragon
{4}{G}{G} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature dies, destroy target noncreature permanent.

## Black Widow, Super Spy
{1}{B} — Legendary Creature — Human Spy Hero — 2/1 — mythic
Menace
Whenever Black Widow deals combat damage to a player, that player exiles cards from the top of their library until they exile a nonland card. You may put a +1/+1 counter on Black Widow. If you don't, you may cast the exiled nonland card until end of turn and mana of any type can be spent to cast that spell.

## Underworld Charger
{2}{B} — Creature — Nightmare Horse — 3/3 — common
This creature can't block.
Escape—{4}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with two +1/+1 counters on it.

## Long-Range Sensor
{2}{R} — Artifact — rare
Whenever you attack a player, put a charge counter on this artifact.
{1}, Remove two charge counters from this artifact: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Tectonic Hellion
{5}{R}{R} — Creature — Hellion — 8/5 — rare
Haste
Whenever this creature attacks, each player who controls the most lands sacrifices two lands of their choice.

## Bureau Headmaster
{R}{W} — Creature — Human Assassin — 2/2 — uncommon
Equipment spells you cast cost {1} less to cast.
Equip abilities you activate cost {1} less to activate.

## Graverobber Spider
{3}{G} — Creature — Spider — 2/4 — uncommon
Reach
{3}{B}: This creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard. Activate only once each turn.

## Bloodstoke Howler
{5}{R} — Creature — Beast — 3/4 — common
Morph {6}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, Beast creatures you control get +3/+0 until end of turn.

## Trazyn the Infinite
{4}{B}{B} — Legendary Artifact Creature — Necron — 4/6 — rare
Deathtouch
Prismatic Gallery — As long as Trazyn is on the battlefield, it has all activated abilities of all artifact cards in your graveyard.

## Scarland Thrinax
{B}{R}{G} — Creature — Lizard — 2/2 — uncommon
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Matter Reshaper
{2}{C} — Creature — Eldrazi — 3/2 — rare
({C} represents colorless mana.)
When this creature dies, reveal the top card of your library. You may put that card onto the battlefield if it's a permanent card with mana value 3 or less. Otherwise, put that card into your hand.

## Galepowder Mage
{3}{W} — Creature — Kithkin Wizard — 3/3 — rare
Flying
Whenever this creature attacks, exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Brineborn Cutthroat
{1}{U} — Creature — Merfolk Pirate — 2/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Whenever you cast a spell during an opponent's turn, put a +1/+1 counter on this creature.

## Journey to Eternity // Atzal, Cave of Eternity
{1}{B}{G} — Legendary Enchantment — Aura // Legendary Land — rare
Enchant creature you control
When enchanted creature dies, return it to the battlefield under your control, then return this card to the battlefield transformed under your control. // (Transforms from Journey to Eternity.)
{T}: Add one mana of any color.
{3}{B}{G}, {T}: Return target creature card from your graveyard to the battlefield.

## Arms Dealer
{2}{R} — Creature — Goblin Rogue — 1/1 — uncommon
{1}{R}, Sacrifice a Goblin: This creature deals 4 damage to target creature.

## Hemmer, Fixing What Is Broken
{W}{U} — Legendary Creature — Aenar Artificer — 2/3 — uncommon
During your turn, Spacecraft you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
Whenever Hemmer becomes tapped, draw a card, then discard a card.

## Druid of the Anima
{1}{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {R}, {G}, or {W}.

## Bristlebane Outrider
{3}{G} — Creature — Kithkin Knight — 3/5 — uncommon
This creature can't be blocked by creatures with power 2 or less.
As long as another creature entered the battlefield under your control this turn, this creature gets +2/+0.

## Eumidian Hatchery
(no cost) — Land — rare
{T}, Pay 1 life: Add {B}. Put a hatchling counter on this land.
When this land is put into a graveyard from the battlefield, for each hatchling counter on it, create a 1/1 black Insect creature token with flying.

## Grixis Charm
{U}{B}{R} — Instant — uncommon
Choose one —
• Return target permanent to its owner's hand.
• Target creature gets -4/-4 until end of turn.
• Creatures you control get +2/+0 until end of turn.

## Invasion of Kamigawa // Rooftop Saboteurs
{3}{U} — Battle — Siege // Creature — Moonfolk Ninja — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, tap target artifact or creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.) // Flying
Whenever this creature deals combat damage to a player or battle, draw a card.

## Spectral Shift
{1}{U} — Instant — rare
Choose one —
• Change the text of target spell or permanent by replacing all instances of one basic land type with another. (This effect lasts indefinitely.)
• Change the text of target spell or permanent by replacing all instances of one color word with another. (This effect lasts indefinitely.)
Entwine {2} (Choose both if you pay the entwine cost.)

## Citanul Flute
{5} — Artifact — rare
{X}, {T}: Search your library for a creature card with mana value X or less, reveal it, put it into your hand, then shuffle.

## Opal Lake Gatekeepers
{3}{U} — Creature — Vedalken Soldier — 2/4 — common
When this creature enters, if you control two or more Gates, you may draw a card.

## Incinerating Blast
{4}{R} — Sorcery — common
Incinerating Blast deals 6 damage to target creature.
You may discard a card. If you do, draw a card.

## Setessan Skirmisher
{1}{G} — Creature — Human Warrior — 2/1 — common
Constellation — Whenever an enchantment you control enters, this creature gets +1/+1 until end of turn.

## Kayla's Reconstruction
{X}{W}{W}{W} — Sorcery — rare
Look at the top seven cards of your library. Put up to X artifact and/or creature cards with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Thranduil the Strategist
{3}{G}{U} — Legendary Creature — Elf Noble — 4/4 — mythic
Other Elves you control have "{T}: Add {G} or {U}."
Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token.

## Voyage's End
{1}{U} — Instant — common
Return target creature to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Nest of Scarabs
{2}{B} — Enchantment — uncommon
Whenever you put one or more -1/-1 counters on a creature, create that many 1/1 black Insect creature tokens.

## Viashino Slaughtermaster
{1}{R} — Creature — Lizard Warrior — 1/1 — common
Double strike
{B}{G}: This creature gets +1/+1 until end of turn. Activate only once each turn.

## Brimstone Trebuchet
{2}{R} — Artifact Creature — Wall — 1/3 — common
Defender, reach
{T}: This creature deals 1 damage to each opponent.
Whenever a Knight you control enters, untap this creature.

## Vilespawn Spider
{G}{U} — Creature — Spider — 2/3 — uncommon
Reach
At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
{2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

## Traumatic Critique
{X}{U}{R} — Instant — rare
Traumatic Critique deals X damage to any target. Draw two cards, then discard a card.

## Saber Ants
{3}{G} — Creature — Insect — 2/3 — uncommon
Whenever this creature is dealt damage, you may create that many 1/1 green Insect creature tokens.
