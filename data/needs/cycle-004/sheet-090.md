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

## Kolaghan, the Storm's Fury
{3}{B}{R} — Legendary Creature — Dragon — 4/5 — rare
Flying
Whenever a Dragon you control attacks, creatures you control get +1/+0 until end of turn.
Dash {3}{B}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## The Scarab God
{3}{U}{B} — Legendary Creature — God — 5/5 — mythic
At the beginning of your upkeep, each opponent loses X life and you scry X, where X is the number of Zombies you control.
{2}{U}{B}: Exile target creature card from a graveyard. Create a token that's a copy of it, except it's a 4/4 black Zombie.
When The Scarab God dies, return it to its owner's hand at the beginning of the next end step.

## Great Ugly-Looking Goblin // Clap! Snap!
{5}{B} // {1}{B} — Creature — Goblin Soldier // Sorcery — Adventure — 4/4 — uncommon
Each creature you control with a +1/+1 counter on it has menace. (It can't be blocked except by two or more creatures.) // Amass Goblins 2. (Then exile this card. You may cast the creature later from exile.)

## Hada Spy Patrol
{1}{U} — Creature — Human Rogue — 1/1 — uncommon
Level up {2}{U} ({2}{U}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-2
2/2
This creature can't be blocked.
LEVEL 3+
3/3
Shroud (This creature can't be the target of spells or abilities.)
This creature can't be blocked.

## Boom Box
{2} — Artifact — uncommon
{6}, {T}, Sacrifice this artifact: Destroy up to one target artifact, up to one target creature, and up to one target land.

## Feedback Bolt
{4}{R} — Instant — uncommon
Feedback Bolt deals damage to target player or planeswalker equal to the number of artifacts you control.

## Alabaster Leech
{W} — Creature — Leech — 1/3 — rare
White spells you cast cost {W} more to cast.

## Briarpack Alpha
{3}{G} — Creature — Wolf — 3/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, target creature gets +2/+2 until end of turn.

## Windborn Muse
{3}{W} — Creature — Spirit — 2/3 — rare
Flying
Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

## Iron Hills Stalwart
{4}{R} — Creature — Dwarf Warrior — 4/5 — common
Reach, trample
When this creature enters, attach target Equipment you control to up to one target creature you control.

## White Tiger, Amulet Keeper
{1}{G} — Legendary Creature — Human Hero — 3/1 — uncommon
{3}{G}, Exile this card from your graveyard: Draw a card. You may put a land card from your hand onto the battlefield.

## Mark of the Vampire
{3}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has lifelink.

## Flameblade Angel
{4}{R}{R} — Creature — Angel — 4/4 — rare
Flying
Whenever a source an opponent controls deals damage to you or a permanent you control, you may have this creature deal 1 damage to that source's controller.

## Heritage Reclamation
{1}{G} — Instant — common
Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Exile up to one target card from a graveyard. Draw a card.

## Sylvan Scrying
{1}{G} — Sorcery — uncommon
Search your library for a land card, reveal it, put it into your hand, then shuffle.

## Legolas, Counter of Kills
{2}{G}{U} — Legendary Creature — Elf Archer — 2/3 — uncommon
Reach
Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

## Sacred Fire
{R}{W} — Instant — uncommon
Sacred Fire deals 2 damage to any target and you gain 2 life.
Flashback {4}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Hand to Hand
{2}{R} — Enchantment — rare
During combat, players can't cast instant spells or activate abilities that aren't mana abilities.

## Call to the Kindred
{3}{U} — Enchantment — Aura — rare
Enchant creature
At the beginning of your upkeep, you may look at the top five cards of your library. If you do, you may put a creature card that shares a creature type with enchanted creature from among them onto the battlefield, then you put the rest of those cards on the bottom of your library in any order.

## Curse of the Pierced Heart
{1}{R} — Enchantment — Aura Curse — common
Enchant player
At the beginning of enchanted player's upkeep, this Aura deals 1 damage to that player or a planeswalker that player controls.

## Hunter's Insight
{2}{G} — Instant — uncommon
Choose target creature you control. Whenever that creature deals combat damage to a player or planeswalker this turn, draw that many cards.

## Sanguine Indulgence
{3}{B} — Sorcery — common
This spell costs {3} less to cast if you've gained 3 or more life this turn.
Return up to two target creature cards from your graveyard to your hand.

## Mine Bearer
{2}{W} — Creature — Human Soldier — 1/1 — common
{T}, Sacrifice this creature: Destroy target attacking creature.

## Dirgur Focusmage // Braingeyser
{2}{U} // {X}{U}{U} — Creature — Djinn Monk // Sorcery — 1/4 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell with mana value 5 or greater from your hand, this creature becomes prepared. // Target player draws X cards.

## Spawnbinder Mage
{3}{W} — Creature — Human Wizard Ally — 2/4 — common
Cohort — {T}, Tap an untapped Ally you control: Tap target creature.

## Kazandu Stomper
{5}{G} — Creature — Beast — 6/5 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, return up to two lands you control to their owner's hand.

## Gosta Dirk
{3}{W}{W}{U}{U} — Legendary Creature — Human Warrior — 4/4 — rare
First strike
Creatures with islandwalk can be blocked as though they didn't have islandwalk.

## Twinmaw Stormbrood // Charring Bite
{5}{W} // {1}{R} — Creature — Dragon // Sorcery — Omen — 5/4 — uncommon
Flying
When this creature enters, you gain 5 life. // Charring Bite deals 5 damage to target creature without flying. (Then shuffle this card into its owner's library.)

## Flowstone Channeler
{2}{R} — Creature — Human Spellshaper — 2/2 — common
{1}{R}, {T}, Discard a card: Target creature gets +1/-1 and gains haste until end of turn.

## Unnatural Aggression
{2}{G} — Instant — common
Devoid (This card has no color.)
Target creature you control fights target creature an opponent controls. If the creature an opponent controls would die this turn, exile it instead.

## Favored of Iroas
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
Constellation — Whenever an enchantment you control enters, this creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Mire's Grasp
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-3.

## Grazilaxx, Illithid Scholar
{1}{U}{U} — Legendary Creature — Horror — 3/2 — rare
Whenever a creature you control becomes blocked, you may return it to its owner's hand.
Whenever one or more creatures you control deal combat damage to a player, draw a card.

## Dáin of the Ancient Halls
{3}{R}{W} — Legendary Creature — Dwarf Noble — 4/5 — mythic
Vigilance, haste
Whenever Dáin attacks, he deals damage equal to the number of Dwarves you control to each opponent.

## Bedlam Reveler
{6}{R}{R} — Creature — Devil Horror — 3/4 — rare
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, discard your hand, then draw three cards.

## Sickleslicer
{3} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +2/+2.
Equip {4}

## Ghosthelm Courier
{2}{U} — Creature — Human Wizard — 2/1 — uncommon
You may choose not to untap this creature during your untap step.
{2}{U}, {T}: Target Wizard creature gets +2/+2 and has shroud for as long as this creature remains tapped. (It can't be the target of spells or abilities.)

## Greenbelt Rampager
{G} — Creature — Elephant — 3/4 — rare
When this creature enters, pay {E}{E} (two energy counters). If you can't, return this creature to its owner's hand and you get {E}.

## Turtleshell Changeling
{3}{U} — Creature — Shapeshifter — 1/4 — uncommon
Changeling (This card is every creature type.)
{1}{U}: Switch this creature's power and toughness until end of turn.

## Clash of Titans
{3}{R}{R} — Instant — uncommon
Target creature fights another target creature. (Each deals damage equal to its power to the other.)

## Andúril, Narsil Reforged
{2} — Legendary Artifact — Equipment — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever equipped creature attacks, put a +1/+1 counter on each creature you control. If you have the city's blessing, put two +1/+1 counters on each creature you control instead.
Equip {3}

## Ajani's Welcome
{W} — Enchantment — uncommon
Whenever a creature you control enters, you gain 1 life.

## Nantuko Shrine
{1}{G}{G} — Enchantment — rare
Whenever a player casts a spell, that player creates X 1/1 green Squirrel creature tokens, where X is the number of cards in all graveyards with the same name as that spell.

## Overgrown Battlement
{1}{G} — Creature — Wall — 0/4 — uncommon
Defender
{T}: Add {G} for each creature you control with defender.

## Rishadan Footpad
{3}{U} — Creature — Human Pirate — 2/2 — uncommon
When this creature enters, each opponent sacrifices a permanent of their choice unless they pay {2}.

## Psychic Miasma
{1}{B} — Sorcery — common
Target player discards a card. If a land card is discarded this way, return Psychic Miasma to its owner's hand.

## Overgrowth
{2}{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional {G}{G}.

## Waterlogged Teachings // Inundated Archive
{3}{U/B} — Instant // Land — uncommon
Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle. // This land enters tapped.
{T}: Add {U} or {B}.

## Buzz Bots
{1}{U} — Artifact Creature — Robot Insect — 1/1 — common
Flying, vigilance
When this creature dies, draw a card.

## Karn's Temporal Sundering
{4}{U}{U} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Target player takes an extra turn after this one. Return up to one target nonland permanent to its owner's hand. Exile Karn's Temporal Sundering.

## Arahbo, the First Fang
{2}{W} — Legendary Creature — Cat Avatar — 2/2 — rare
Other Cats you control get +1/+1.
Whenever Arahbo or another nontoken Cat you control enters, create a 1/1 white Cat creature token.

## Hazard of the Dunes
{3}{G} — Creature — Wurm — 4/4 — common
Reach, trample
Exhaust — {6}{G}: Put three +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Illuminate
{X}{R} — Sorcery — uncommon
Kicker {2}{R} and/or {3}{U} (You may pay an additional {2}{R} and/or {3}{U} as you cast this spell.)
Illuminate deals X damage to target creature. If this spell was kicked with its {2}{R} kicker, it deals X damage to that creature's controller. If this spell was kicked with its {3}{U} kicker, you draw X cards.

## Verdant Embrace
{3}{G}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +3/+3 and has "At the beginning of each upkeep, create a 1/1 green Saproling creature token."

## Moonstone, Harsh Mistress
{3}{B} — Legendary Creature — Human Doctor Villain — 2/4 — uncommon
Flying
Whenever you discard a card, you may exile that card from your graveyard. If you do, until the end of your next turn, you may play that card.

## Lazotep Reaver
{1}{B} — Creature — Zombie Beast — 1/2 — common
When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Magus of the Mind
{4}{U}{U} — Creature — Human Wizard — 4/5 — rare
{U}, {T}, Sacrifice this creature: Shuffle your library, then exile the top X cards, where X is one plus the number of spells cast this turn. Until end of turn, you may play lands and cast spells from among cards exiled this way without paying their mana costs.

## Stone Drake
{3}{U}{B} — Creature — Drake — 4/4 — rare
Flying
When Stone Drake enters the battlefield, choose one —
• Distract — Tap target land. Draw a card.
• Enthrall — Target player discards a card for each spell you've cast this turn.

## Hour of Promise
{4}{G} — Sorcery — rare
Search your library for up to two land cards, put them onto the battlefield tapped, then shuffle. Then if you control three or more Deserts, create two 2/2 black Zombie creature tokens.

## Dragonlair Spider
{2}{R}{R}{G}{G} — Creature — Spider — 5/6 — rare
Reach
Whenever an opponent casts a spell, create a 1/1 green Insect creature token.

## Incubation Sac
{G} — Artifact — uncommon
This artifact enters with three oil counters on it.
{4}, {T}, Remove an oil counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

## Elenda, the Dusk Rose
{2}{W}{B} — Legendary Creature — Vampire Knight — 1/1 — mythic
Lifelink
Whenever another creature dies, put a +1/+1 counter on Elenda.
When Elenda dies, create X 1/1 white Vampire creature tokens with lifelink, where X is Elenda's power.

## Chameleon, Master of Disguise
{3}{U} — Legendary Creature — Human Shapeshifter Villain — 2/3 — uncommon
You may have Chameleon enter as a copy of a creature you control, except his name is Chameleon, Master of Disguise.
Mayhem {2}{U} (You may cast this card from your graveyard for {2}{U} if you discarded it this turn. Timing rules still apply.)

## Firja's Retribution
{1}{W}{W}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 4/4 white Angel Warrior creature token with flying and vigilance.
II — Until end of turn, Angels you control gain "{T}: Destroy target creature with power less than this creature's power."
III — Angels you control gain double strike until end of turn.

## Inventory Management
{R}{W} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
For each Aura and Equipment you control, you may attach it to a creature you control.

## Octopus Umbra
{3}{U}{U} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has base power and toughness 8/8 and has "Whenever this creature attacks, you may tap target creature with power 8 or less."
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Break Down the Door
{2}{G} — Instant — uncommon
Choose one —
• Exile target artifact.
• Exile target enchantment.
• Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Kang, Temporal Tyrant
{2}{U}{B} — Legendary Creature — Human Villain — 3/4 — uncommon
Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

## First Responder
{3}{G} — Creature — Ogre Citizen — 3/3 — rare
Vigilance
At the beginning of your end step, you may return another creature you control to its owner's hand, then put a number of +1/+1 counters equal to that creature's power on this creature.

## Bravado
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 for each other creature you control.

## Omega, Heartless Evolution
{5}{G}{U} — Legendary Artifact Creature — Robot — 8/8 — uncommon
Wave Cannon — When Omega enters, for each opponent, tap up to one target nonland permanent that opponent controls. Put X stun counters on each of those permanents and you gain X life, where X is the number of nonbasic lands you control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Syr Armont, the Redeemer
{3}{G}{W} — Legendary Creature — Human Knight — 4/4 — uncommon
When Syr Armont enters, create a Monster Role token attached to another target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has trample.)
Enchanted creatures you control get +1/+1.

## Damning Verdict
{3}{W}{W} — Sorcery — rare
Destroy all creatures with no counters on them.

## Repulsor Rays
{R} — Sorcery — common
Repulsor Rays deals 3 damage to target creature.

## Unsubtle Mockery
{2}{R} — Instant — common
Unsubtle Mockery deals 4 damage to target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Selfless Glyphweaver // Deadly Vanity
{2}{W} — Creature — Human Cleric // Sorcery — 2/3 — rare
Exile this creature: Creatures you control gain indestructible until end of turn. // Choose a creature or planeswalker, then destroy all other creatures and planeswalkers.

## Executioner's Hood
{2} — Artifact — Equipment — common
Equipped creature has intimidate. (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Cabal Interrogator
{1}{B} — Creature — Zombie Wizard — 1/1 — uncommon
{X}{B}, {T}: Target player reveals X cards from their hand and you choose one of them. That player discards that card. Activate only as a sorcery.

## Exuberant Firestoker
{2}{R} — Creature — Human Druid Shaman — 1/1 — uncommon
At the beginning of your end step, if you control a creature with power 5 or greater, you may have this creature deal 2 damage to target player or planeswalker.
{T}: Add {C}.

## Massacre Girl
{3}{B}{B} — Legendary Creature — Human Assassin — 4/4 — rare
Menace
When Massacre Girl enters, each other creature gets -1/-1 until end of turn. Whenever a creature dies this turn, each creature other than Massacre Girl gets -1/-1 until end of turn.

## Tweeze
{2}{R} — Instant — common
Tweeze deals 3 damage to any target. You may discard a card. If you do, draw a card.

## Skyclave Apparition
{1}{W}{W} — Creature — Kor Spirit — 2/2 — rare
When this creature enters, exile up to one target nonland, nontoken permanent you don't control with mana value 4 or less.
When this creature leaves the battlefield, the exiled card's owner creates an X/X blue Illusion creature token, where X is the mana value of the exiled card.

## Rashmi, Eternities Crafter
{2}{G}{U} — Legendary Creature — Elf Druid — 2/3 — mythic
Whenever you cast your first spell each turn, reveal the top card of your library. You may cast it without paying its mana cost if it's a spell with lesser mana value. If you don't cast it, put it into your hand.

## Vic Fontaine, One Night Only
{1}{R}{W} — Legendary Artifact Creature — Illusion Performer — 3/3 — rare
Seek out — Whenever you draw your second card each turn, one or two target creatures each get +2/+0 and gain lifelink until end of turn.

## Boilerbilges Ripper
{4}{R} — Creature — Human Assassin — 4/4 — common
When this creature enters, you may sacrifice another creature or enchantment. When you do, this creature deals 2 damage to any target.

## Shadowborn Apostle
{B} — Creature — Human Cleric — 1/1 — common
A deck can have any number of cards named Shadowborn Apostle.
{B}, Sacrifice six creatures named Shadowborn Apostle: Search your library for a Demon creature card, put it onto the battlefield, then shuffle.

## Incubation Druid
{1}{G} — Creature — Elf Druid — 0/2 — rare
{T}: Add one mana of any type that a land you control could produce. If this creature has a +1/+1 counter on it, add three mana of that type instead.
{3}{G}{G}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)

## Rammas Echor, Ancient Shield
{3}{W} — Legendary Artifact — rare
Whenever you cast your second spell each turn, draw a card, then create a 0/3 white Wall creature token with defender.
At the beginning of combat on your turn, creatures you control with defender gain exalted until end of turn. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Rampaging Soulrager
{2}{R} — Creature — Spirit — 1/4 — common
This creature gets +3/+0 as long as there are two or more unlocked doors among Rooms you control.

## Silent Skimmer
{3}{B} — Creature — Eldrazi Drone — 0/4 — common
Devoid (This card has no color.)
Flying
Whenever this creature attacks, defending player loses 2 life.

## Tragic Banshee
{4}{B} — Creature — Spirit — 5/3 — uncommon
Morbid — When this creature enters, target creature an opponent controls gets -1/-1 until end of turn. If a creature died this turn, that creature gets -13/-13 until end of turn instead.

## Ruinous Intrusion
{3}{G} — Instant — rare
Exile target artifact or enchantment. Put X +1/+1 counters on target creature you control, where X is the mana value of the permanent exiled this way.

## Renata, Called to the Hunt
{2}{G}{G} — Legendary Enchantment Creature — Demigod — */3 — uncommon
Renata's power is equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)
Each other creature you control enters with an additional +1/+1 counter on it.

## Withercrown
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has base power 0 and has "At the beginning of your upkeep, you lose 1 life unless you sacrifice this creature."

## Kalastria Highborn
{B}{B} — Creature — Vampire Shaman — 2/2 — rare
Whenever this creature or another Vampire you control dies, you may pay {B}. If you do, target player loses 2 life and you gain 2 life.

## Deadly Visit
{3}{B}{B} — Sorcery — common
Destroy target creature.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Pawpatch Formation
{1}{G} — Instant — uncommon
Choose one —
• Destroy target creature with flying.
• Destroy target enchantment.
• Draw a card. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Tanazir Quandrix
{3}{G}{U} — Legendary Creature — Elder Dragon — 4/4 — mythic
Flying, trample
When Tanazir Quandrix enters, double the number of +1/+1 counters on target creature you control.
Whenever Tanazir Quandrix attacks, you may have the base power and toughness of other creatures you control become equal to Tanazir Quandrix's power and toughness until end of turn.

## Deathbringer Regent
{5}{B}{B} — Creature — Dragon — 5/6 — rare
Flying
When this creature enters, if you cast it from your hand and there are five or more other creatures on the battlefield, destroy all other creatures.

## Hammer of Nazahn
{4} — Legendary Artifact — Equipment — rare
Whenever Hammer of Nazahn or another Equipment you control enters, you may attach that Equipment to target creature you control.
Equipped creature gets +2/+0 and has indestructible.
Equip {4}

## Decaying Time Loop
{3}{R} — Instant — uncommon
Discard all the cards in your hand, then draw that many cards.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Twilight Shepherd
{3}{W}{W}{W} — Creature — Angel — 5/5 — rare
Flying, vigilance
When this creature enters, return to your hand all cards in your graveyard that were put there from the battlefield this turn.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Dominaria's Judgment
{2}{W} — Instant — rare
Until end of turn, creatures you control gain protection from white if you control a Plains, from blue if you control an Island, from black if you control a Swamp, from red if you control a Mountain, and from green if you control a Forest.

## Spell Rupture
{1}{U} — Instant — common
Counter target spell unless its controller pays {X}, where X is the greatest power among creatures you control.

## Oathsworn Knight
{1}{B}{B} — Creature — Human Knight — 0/0 — rare
This creature enters with four +1/+1 counters on it.
This creature attacks each combat if able.
If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove a +1/+1 counter from it.

## Mage-Ring Network
(no cost) — Land — uncommon
{T}: Add {C}.
{1}, {T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {C} for each storage counter removed this way.

## Manaform Hellkite
{2}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
Whenever you cast a noncreature spell, create an X/X red Dragon Illusion creature token with flying and haste, where X is the amount of mana spent to cast that spell. Exile that token at the beginning of the next end step.

## Boreal Elemental
{4}{U} — Creature — Elemental — 3/4 — common
Flying
Spells your opponents cast that target this creature cost {2} more to cast.

## Thornbite Staff
{2} — Kindred Artifact — Shaman Equipment — uncommon
Equipped creature has "{2}, {T}: This creature deals 1 damage to any target" and "Whenever a creature dies, untap this creature."
Whenever a Shaman creature enters, you may attach this Equipment to it.
Equip {4}

## Riot Ringleader
{2}{R} — Creature — Human Warrior — 2/2 — common
Whenever this creature attacks, Human creatures you control get +1/+0 until end of turn.

## Speakeasy Server
{4}{W} — Creature — Bird Citizen — 3/3 — common
Flying
When this creature enters, you gain 1 life for each other creature you control.

## Squirrel Nest
{1}{G}{G} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Create a 1/1 green Squirrel creature token."

## Nullstone Gargoyle
{9} — Artifact Creature — Gargoyle — 4/5 — rare
Flying
Whenever the first noncreature spell of a turn is cast, counter that spell.

## Beza, the Bounding Spring
{2}{W}{W} — Legendary Creature — Elemental Elk — 4/5 — mythic
When Beza enters, create a Treasure token if an opponent controls more lands than you. You gain 4 life if an opponent has more life than you. Create two 1/1 blue Fish creature tokens if an opponent controls more creatures than you. Draw a card if an opponent has more cards in hand than you.

## Thaumatog
{1}{G}{W} — Creature — Atog — 1/2 — uncommon
Sacrifice a land: This creature gets +1/+1 until end of turn.
Sacrifice an enchantment: This creature gets +1/+1 until end of turn.

## Stitch in Time
{1}{U}{R} — Sorcery — rare
Flip a coin. If you win the flip, take an extra turn after this one.

## Psychotrope Thallid
{2}{G} — Creature — Fungus — 1/1 — uncommon
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
{1}, Sacrifice a Saproling: Draw a card.

## Bilbo, Retired Burglar
{1}{U}{R} — Legendary Creature — Halfling Rogue — 1/3 — uncommon
When Bilbo enters or leaves the battlefield, the Ring tempts you.
Whenever Bilbo deals combat damage to a player, create a Treasure token.

## Naya Hushblade
{R/W}{G} — Creature — Elf Rogue — 2/1 — common
As long as you control another multicolored permanent, this creature gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)

## Mascot Interception
{3}{R} — Sorcery — uncommon
This spell costs {3} less to cast if it targets a creature token.
Gain control of target creature until end of turn. Untap that creature. It gets +2/+0 and gains haste until end of turn.

## Dr. Pulaski, Cynical Clinician
{1}{W} — Legendary Creature — Human Doctor — 2/2 — rare
Seek out — Whenever you draw your second card each turn, you gain 4 life.

## Rosnakht, Heir of Rohgahh
{R} — Legendary Creature — Kobold Warrior — 0/1 — rare
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Heroic — Whenever you cast a spell that targets Rosnakht, create a 0/1 red Kobold creature token named Kobolds of Kher Keep.

## Wingshield Agent
{2}{U} — Creature — Human Soldier — 2/3 — uncommon
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever this creature attacks, up to one other target creature gains flying until end of turn.

## Cathartic Pyre
{1}{R} — Instant — uncommon
Choose one —
• Cathartic Pyre deals 3 damage to target creature or planeswalker.
• Discard up to two cards, then draw that many cards.

## Thraben Gargoyle // Stonewing Antagonizer
{1} — Artifact Creature — Gargoyle // Artifact Creature — Gargoyle Horror — 2/2 — uncommon
Defender
{6}: Transform this creature. // Flying

## Ravenous Sailback
{4}{G} — Creature — Dinosaur — 3/4 — uncommon
When this creature enters, choose one —
• This creature gains haste until end of turn.
• Destroy target artifact or enchantment.

## Warp Speed
{2}{G} — Enchantment — uncommon
Lands you control enter untapped.
When this enchantment enters, search your library for a basic land card or Planet card, reveal it, put it into your hand, then shuffle.
Strange new worlds — {7}{U}{U}, Sacrifice this enchantment: Draw two cards. This ability costs {X} less to activate, where X is the number of differently named lands you control.

## Hero of the Games
{2}{R} — Creature — Human Soldier — 3/2 — common
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

## Urborg Elf
{1}{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {B}, {G}, or {U}.

## Lizard, Connors's Curse
{2}{G}{G} — Legendary Creature — Lizard Villain — 5/5 — rare
Trample
Lizard Formula — When Lizard, Connors's Curse enters, up to one other target creature loses all abilities and becomes a green Lizard creature with base power and toughness 4/4.

## Mistmeadow Witch
{1}{W/U} — Creature — Kithkin Wizard — 1/1 — uncommon
{2}{W}{U}: Exile target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Dwarven Confluencer
{2}{R} — Creature — Dwarf — 1/1 — rare
{T}: Destroy target nontoken land. Its controller creates a Mana Confluence token. (It's a land with "{T}, Pay 1 life: Add one mana of any color.")

## Blessed Wine
{1}{W} — Instant — common
You gain 1 life.
Draw a card at the beginning of the next turn's upkeep.

## Tiger-Dillo
{1}{R} — Creature — Cat Armadillo — 4/3 — uncommon
This creature can't attack or block unless you control another creature with power 4 or greater.

## Genji Glove
{5} — Artifact — Equipment — rare
Equipped creature has double strike.
Whenever equipped creature attacks, if it's the first combat phase of the turn, untap it. After this phase, there is an additional combat phase.
Equip {3}

## Rites of Reaping
{4}{B}{G} — Sorcery — uncommon
Target creature gets +3/+3 until end of turn. Another target creature gets -3/-3 until end of turn.

## Carrion Cruiser
{2}{B} — Artifact — Vehicle — 3/2 — uncommon
When this Vehicle enters, mill two cards. Then return a creature or Vehicle card from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Dramatic Rescue
{W}{U} — Instant — common
Return target creature to its owner's hand. You gain 2 life.

## Cease // Desist
{1}{B/G} // {4}{G/W}{G/W} — Instant // Sorcery — uncommon
Exile up to two target cards from a single graveyard. Target player gains 2 life and draws a card. // Destroy all artifacts and enchantments.

## Guardian Gladewalker
{1}{G} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
When this creature enters, put a +1/+1 counter on target creature.

## Grove Rumbler
{2}{R}{G} — Creature — Elemental — 3/3 — uncommon
Trample
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Run Afoul
{G} — Instant — common
Target opponent sacrifices a creature of their choice with flying.

## Stonehorn Chanter
{5}{W} — Creature — Rhino Cleric — 4/4 — uncommon
{5}{W}: This creature gains vigilance and lifelink until end of turn. (Attacking doesn't cause it to tap. Damage dealt by it also causes you to gain that much life.)

## Necropanther
{1}{W}{B} — Creature — Cat Nightmare — 3/3 — uncommon
Mutate {2}{W/B}{W/B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Beetleform Mage
{1}{G}{U} — Creature — Human Insect Wizard — 2/2 — common
{G}{U}: This creature gets +2/+2 and gains flying until end of turn. Activate only once each turn.

## Planebound Accomplice
{2}{R} — Creature — Human Wizard — 1/3 — rare
{R}: You may put a planeswalker card from your hand onto the battlefield. Sacrifice it at the beginning of the next end step.

## Gideon's Phalanx
{5}{W}{W} — Instant — rare
Create four 2/2 white Knight creature tokens with vigilance.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, creatures you control gain indestructible until end of turn.

## Assemble the Players
{1}{W} — Enchantment — rare
You may look at the top card of your library any time.
Once each turn, you may cast a creature spell with power 2 or less from the top of your library.

## Kjeldoran Javelineer
{W} — Creature — Human Soldier — 1/2 — common
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
{T}: This creature deals damage equal to the number of age counters on it to target attacking or blocking creature.

## Depopulate
{2}{W}{W} — Sorcery — rare
Each player who controls a multicolored creature draws a card. Then destroy all creatures.

## Enchanted Carriage
{5} — Artifact — Vehicle — 4/4 — uncommon
When this Vehicle enters, create two 1/1 white Mouse creature tokens.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Gwenna, Eyes of Gaea
{2}{G} — Legendary Creature — Elf Druid Scout — 2/3 — rare
{T}: Add two mana in any combination of colors. Spend this mana only to cast creature spells or activate abilities of creature sources.
Whenever you cast a creature spell with power 5 or greater, put a +1/+1 counter on Gwenna and untap it.

## Rush of Vitality
{1}{B} — Instant — common
Target creature gets +1/+0 and gains lifelink and indestructible until end of turn. (Damage dealt by that creature also causes its controller to gain that much life, and it can't be destroyed by damage or effects that say "destroy.")

## Diluvian Primordial
{5}{U}{U} — Creature — Avatar — 5/5 — rare
Flying
When this creature enters, for each opponent, you may cast up to one target instant or sorcery card from that player's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

## Aya of Alexandria
{2}{R}{W} — Legendary Creature — Human Assassin — 4/3 — rare
Menace, lifelink
Whenever a historic creature you control deals combat damage to a player, create a 1/1 black Assassin creature token with menace. (Artifacts, legendaries, and Sagas are historic.)

## Child of the Volcano
{3}{R} — Creature — Elemental — 3/3 — common
Trample
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)

## Petrified Plating
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Suspend 2—{G} (Rather than cast this card from your hand, you may pay {G} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Boltwing Marauder
{3}{B}{R} — Creature — Dragon — 5/4 — rare
Flying
Whenever another creature you control enters, target creature gets +2/+0 until end of turn.

## Ricochet Trap
{3}{R} — Instant — Trap — uncommon
If an opponent cast a blue spell this turn, you may pay {R} rather than pay this spell's mana cost.
Change the target of target spell with a single target.

## Barishi
{2}{G}{G} — Creature — Elemental — 4/3 — uncommon
When this creature dies, exile it, then shuffle all creature cards from your graveyard into your library.

## Vulturous Aven
{3}{B} — Creature — Bird Shaman — 2/3 — common
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, you draw two cards and you lose 2 life.

## Embermouth Sentinel
{2} — Artifact Creature — Chimera — 2/1 — common
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top. If you control a Dragon, put that card onto the battlefield tapped instead.

## Thrasta, Tempest's Roar
{10}{G}{G} — Legendary Creature — Dinosaur — 7/7 — mythic
This spell costs {3} less to cast for each other spell cast this turn.
Trample, haste
Trample over planeswalkers (This creature can deal excess combat damage to the controller of the planeswalker it's attacking.)
Thrasta has hexproof as long as it entered this turn.

## Firedrinker Satyr
{R} — Creature — Satyr Shaman — 2/1 — rare
Whenever this creature is dealt damage, it deals that much damage to you.
{1}{R}: This creature gets +1/+0 until end of turn and deals 1 damage to you.

## Sparkcaster
{2}{R}{G} — Creature — Kavu — 5/3 — uncommon
When this creature enters, return a red or green creature you control to its owner's hand.
When this creature enters, it deals 1 damage to target player or planeswalker.

## Aetherworks Marvel
{4} — Legendary Artifact — mythic
Whenever a permanent you control is put into a graveyard, you get {E} (an energy counter).
{T}, Pay six {E}: Look at the top six cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Liliana's Elite
{2}{B} — Creature — Zombie — 1/1 — common
This creature gets +1/+1 for each creature card in your graveyard.

## Primary Unimatrix Adjunct
{3}{W} — Artifact Creature — Borg — 2/3 — rare
Artifact creatures you control have double strike.

## Gleaming Overseer
{1}{U}{B} — Creature — Zombie Wizard — 1/4 — uncommon
When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
Zombie tokens you control have hexproof and menace.

## Bloodthirster
{5}{R} — Creature — Demon — 6/6 — rare
Flying, trample
Whenever this creature deals combat damage to a player, untap it. After this phase, there is an additional combat phase.
This creature can't attack a player it has already attacked this turn.

## Judith, the Scourge Diva
{1}{B}{R} — Legendary Creature — Human Shaman — 2/2 — uncommon
Other creatures you control get +1/+0.
Whenever a nontoken creature you control dies, Judith deals 1 damage to any target.

## Helping Hand
{W} — Sorcery — uncommon
Return target creature card with mana value 3 or less from your graveyard to the battlefield tapped.

## Steam Frigate
{2}{U} — Creature — Human Pirate — 3/3 — common
This creature can't attack unless defending player controls an Island.

## Swirling Spriggan
{2}{G}{G} — Creature — Goblin Shaman — 3/3 — uncommon
{G/U}{G/U}: Target creature you control becomes the color or colors of your choice until end of turn.

## Arrester's Admonition
{2}{U} — Instant — common
Return target creature to its owner's hand.
Addendum — If you cast this spell during your main phase, draw a card.

## Infantry Shield
{2}{R} — Artifact — Equipment — rare
Equipped creature has menace and mobilize X, where X is its power. (Whenever it attacks, create X tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
Equip {2}

## The Balrog of Moria
{4}{B}{B}{R} — Legendary Creature — Avatar Demon — 8/8 — rare
Trample, haste
When The Balrog of Moria dies, you may exile it. When you do, for each opponent, exile up to one target creature that player controls.
Cycling {3}{R} ({3}{R}, Discard this card: Draw a card.)
When you cycle this card, create two Treasure tokens.

## Heartfire Hero
{R} — Creature — Mouse Soldier — 1/1 — uncommon
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on it.
When this creature dies, it deals damage equal to its power to each opponent.

## Imperial Cosmographer
{2}{U} — Creature — Kree Scientist — 2/3 — uncommon
Vigilance
Whenever another creature you control leaves the battlefield without dying, put two +1/+1 counters on this creature.

## Wirewood Savage
{2}{G} — Creature — Elf — 2/2 — common
Whenever a Beast enters, you may draw a card.

## Tyrannical Pitlord
{4}{B}{B} — Creature — Demon — 6/6 — rare
Flying, trample
As this creature enters, choose another creature you control.
The chosen creature gets +3/+3 and has flying.
When this creature leaves the battlefield, sacrifice the chosen creature.

## Ghostly Keybearer
{3}{U} — Creature — Spirit — 3/3 — uncommon
Flying
Whenever this creature deals combat damage to a player, unlock a locked door of up to one target Room you control.

## Bad River
(no cost) — Land — uncommon
This land enters tapped.
{T}, Sacrifice this land: Search your library for an Island or Swamp card, put it onto the battlefield, then shuffle.

## Battlefield Scavenger
{1}{R} — Creature — Jackal Rogue — 2/2 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.)
Whenever you exert a creature, you may discard a card. If you do, draw a card.

## Elvish Mystic
{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {G}.

## Combat Calligrapher
{3}{W} — Creature — Bird Cleric — 3/3 — rare
Flying
Inklings can't attack you or planeswalkers you control.
Whenever a player attacks one of your opponents, that attacking player creates a tapped 2/1 white and black Inkling creature token with flying that's attacking that opponent.

## Against All Odds
{3}{W} — Sorcery — uncommon
Choose one or both —
• Exile target artifact or creature you control, then return it to the battlefield under its owner's control.
• Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.

## Scrap Trawler
{3} — Artifact Creature — Construct — 3/2 — rare
Whenever this creature dies or another artifact you control is put into a graveyard from the battlefield, return to your hand target artifact card in your graveyard with lesser mana value.

## Mischievous Quanar
{4}{U} — Creature — Beast — 3/3 — rare
{3}{U}{U}: Turn this creature face down.
Morph {1}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, copy target instant or sorcery spell. You may choose new targets for that copy.

## Alloy Animist
{G} — Creature — Human Druid — 1/1 — uncommon
{2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.

## Leeching Sliver
{1}{B} — Creature — Sliver — 1/1 — uncommon
Whenever a Sliver you control attacks, defending player loses 1 life.

## Chilling Apparition
{2}{B} — Creature — Spirit — 1/1 — uncommon
{B}: Regenerate this creature.
Whenever this creature deals combat damage to a player, that player discards a card.

## Shreds of Sanity
{2}{R} — Sorcery — uncommon
Return up to one target instant card and up to one target sorcery card from your graveyard to your hand, then discard a card. Exile Shreds of Sanity.

## Mother Bear
{1}{G} — Creature — Bear — 2/2 — common
{3}{G}{G}, Exile this card from your graveyard: Create two 2/2 green Bear creature tokens. Activate only as a sorcery.

## Unyaro Griffin
{3}{W} — Creature — Griffin — 2/2 — uncommon
Flying
Sacrifice this creature: Counter target red instant or sorcery spell.

## Glimmerbell
{1}{U} — Creature — Elemental Jellyfish — 1/3 — common
Flying
{1}{U}: Untap this creature.

## Chocobo Camp
(no cost) — Land — rare
This land enters tapped unless you control a legendary creature.
{T}: Add {G}. When you next cast a Bird creature spell this turn, it enters with an additional +1/+1 counter on it.
{2}{G}{G}, {T}: Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."

## Blasphemous Act
{8}{R} — Sorcery — rare
This spell costs {1} less to cast for each creature on the battlefield.
Blasphemous Act deals 13 damage to each creature.

## Graceful Restoration
{3}{W}{B} — Sorcery — uncommon
Choose one —
• Return target creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.
• Return up to two target creature cards with power 2 or less from your graveyard to the battlefield.

## Foolish Fate
{2}{B} — Instant — uncommon
Destroy target creature.
Infusion — If you gained life this turn, that creature's controller loses 3 life.

## Ice-Fang Coatl
{G}{U} — Snow Creature — Snake — 1/1 — rare
Flash
Flying
When this creature enters, draw a card.
This creature has deathtouch as long as you control at least three other snow permanents.

## Thallid Soothsayer
{3}{B} — Creature — Fungus — 2/3 — uncommon
{2}, Sacrifice a creature: Draw a card.

## Iridian Maelstrom
{W}{U}{B}{R}{G} — Sorcery — rare
Destroy each creature that isn't all colors.

## Toxrill, the Corrosive
{5}{B}{B} — Legendary Creature — Slug Horror — 7/7 — mythic
At the beginning of each end step, put a slime counter on each creature you don't control.
Creatures you don't control get -1/-1 for each slime counter on them.
Whenever a creature you don't control with a slime counter on it dies, create a 1/1 black Slug creature token.
{U}{B}, Sacrifice a Slug: Draw a card.

## Magus of the Abyss
{3}{B} — Creature — Human Wizard — 4/3 — rare
At the beginning of each player's upkeep, destroy target nonartifact creature that player controls of their choice. It can't be regenerated.

## Summon: Fenrir
{2}{G} — Enchantment Creature — Saga Wolf — 3/2 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Crescent Fang — Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
II — Heavenward Howl — When you next cast a creature spell this turn, that creature enters with an additional +1/+1 counter on it.
III — Ecliptic Growl — Draw a card if you control the creature with the greatest power or tied for the greatest power.

## Rouse
{1}{B} — Instant — common
If you control a Swamp, you may pay 2 life rather than pay this spell's mana cost.
Target creature gets +2/+0 until end of turn.

## Dreamcatcher
{U} — Creature — Spirit — 1/1 — common
Whenever you cast a Spirit or Arcane spell, you may sacrifice this creature. If you do, draw a card.

## Constable of the Realm
{4}{W} — Creature — Giant Soldier — 3/3 — uncommon
Renown 2 (When this creature deals combat damage to a player, if it isn't renowned, put two +1/+1 counters on it and it becomes renowned.)
Whenever one or more +1/+1 counters are put on this creature, exile up to one other target nonland permanent until this creature leaves the battlefield.

## War Machine, James Rhodes
{3}{W/U} — Legendary Artifact Creature — Human Hero — 3/2 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever War Machine attacks, tap up to one target creature.

## Kor Sanctifiers
{2}{W} — Creature — Kor Cleric — 2/3 — common
Kicker {W} (You may pay an additional {W} as you cast this spell.)
When this creature enters, if it was kicked, destroy target artifact or enchantment.

## Mechanized Warfare
{1}{R}{R} — Enchantment — rare
If a red or artifact source you control would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Terminal Moraine
(no cost) — Land — common
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Ulasht, the Hate Seed
{2}{R}{G} — Legendary Creature — Hellion Hydra — 0/0 — rare
Ulasht enters with a +1/+1 counter on it for each other red creature you control and a +1/+1 counter on it for each other green creature you control.
{1}, Remove a +1/+1 counter from Ulasht: Choose one —
• Ulasht deals 1 damage to target creature.
• Create a 1/1 green Saproling creature token.

## Darkheart Sliver
{B}{G} — Creature — Sliver — 2/2 — uncommon
All Slivers have "Sacrifice this permanent: You gain 3 life."

## Keening Banshee
{2}{B}{B} — Creature — Spirit — 2/2 — uncommon
Flying
When this creature enters, target creature gets -2/-2 until end of turn.

## Sandbender Scavengers
{W}{B} — Creature — Human Rogue — 1/1 — rare
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.
When this creature dies, you may exile it. When you do, return target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

## Silverclad Ferocidons
{5}{R}{R} — Creature — Dinosaur — 8/5 — rare
Enrage — Whenever this creature is dealt damage, each opponent sacrifices a permanent of their choice.

## Forsaken Drifters
{3}{B} — Creature — Zombie — 4/2 — common
When this creature dies, mill four cards.

## Consuming Blob
{3}{G}{G} — Creature — Ooze — */*+1 — mythic
Consuming Blob's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
At the beginning of your end step, create a green Ooze creature token with "This token's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1."

## Kraven the Hunter
{1}{B}{G} — Legendary Creature — Human Warrior Villain — 4/3 — rare
Trample
Whenever a creature an opponent controls with the greatest power among creatures that player controls dies, draw a card and put a +1/+1 counter on Kraven the Hunter.

## Trelasarra, Moon Dancer
{G}{W} — Legendary Creature — Elf Cleric — 2/2 — uncommon
Whenever you gain life, put a +1/+1 counter on Trelasarra and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Mishra's Helix
{5} — Artifact — rare
{X}, {T}: Tap X target lands.

## Leonin Elder
{W} — Creature — Cat Cleric — 1/1 — common
Whenever an artifact enters, you may gain 1 life.

## Patron Wizard
{U}{U}{U} — Creature — Human Wizard — 2/2 — rare
Tap an untapped Wizard you control: Counter target spell unless its controller pays {1}.

## Wildcall
{X}{G}{G} — Sorcery — rare
Manifest the top card of your library, then put X +1/+1 counters on it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Thousand-Faced Shadow
{U} — Creature — Human Ninja — 1/1 — rare
Ninjutsu {2}{U}{U} ({2}{U}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Flying
When this creature enters from your hand, if it's attacking, create a token that's a copy of another target attacking creature. The token enters tapped and attacking.

## Talisman of Unity
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {G} or {W}. This artifact deals 1 damage to you.

## Skittering Crustacean
{2}{U} — Creature — Crab — 2/3 — common
{6}{U}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has hexproof. (It can't be the target of spells or abilities your opponents control.)

## Devout Harpist
{W} — Creature — Human — 1/1 — common
{T}: Destroy target Aura attached to a creature.

## Generator Servant
{1}{R} — Creature — Elemental — 2/1 — common
{T}, Sacrifice this creature: Add {C}{C}. If any of that mana is spent on a creature spell, it gains haste until end of turn. (That creature can attack and {T} as soon as it comes under your control.)

## Observed Stasis
{3}{U} — Enchantment — Aura — rare
Flash
Enchant creature an opponent controls
When this Aura enters, remove enchanted creature from combat. Then draw a card for each tapped creature its controller controls.
Enchanted creature loses all abilities and can't attack or block.

## Ripchain Razorkin
{3}{R} — Creature — Human Berserker — 5/3 — common
Reach
{2}{R}, Sacrifice a land: Draw a card.

## Sizzle
{2}{R} — Sorcery — common
Sizzle deals 3 damage to each opponent.

## Captain Benjamin Sisko
{1}{W} — Legendary Creature — Human Officer — 2/2 — rare
At the beginning of your end step, create a 1/1 red Officer creature token for each dilemma you've faced this turn.
{2}{W}{U}{B}{R}{G}, {T}: Exile the top five cards of your library. You may cast any number of spells with mana value less than or equal to the number of Officers you control from among those cards without paying their mana costs.

## Spellskite
{2} — Artifact Creature — Phyrexian Horror — 0/4 — rare
{U/P}: Change a target of target spell or ability to this creature. ({U/P} can be paid with either {U} or 2 life.)

## Gaze of Adamaro
{2}{R}{R} — Instant — Arcane — uncommon
Gaze of Adamaro deals damage to target player equal to the number of cards in that player's hand.

## Daily Bugle Reporters
{3}{W} — Creature — Human Citizen — 2/3 — common
When this creature enters, choose one —
• Puff Piece — Put a +1/+1 counter on each of up to two target creatures.
• Investigative Journalism — Return target creature card with mana value 2 or less from your graveyard to your hand.

## Yavimaya Kavu
{2}{R}{G} — Creature — Kavu — */* — uncommon
Yavimaya Kavu's power is equal to the number of red creatures on the battlefield.
Yavimaya Kavu's toughness is equal to the number of green creatures on the battlefield.

## Sire of Seven Deaths
{7} — Creature — Eldrazi — 7/7 — mythic
Reach, first strike
Vigilance, menace
Trample, lifelink
Ward—Pay 7 life.

## Parhelion II
{6}{W}{W} — Legendary Artifact — Vehicle — 5/5 — rare
Flying, first strike, vigilance
Whenever Parhelion II attacks, create two 4/4 white Angel creature tokens with flying and vigilance that are attacking.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

## Inspired Insurgent
{1}{W} — Creature — Human Peasant Ally — 2/2 — common
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Root-Kin Ally
{4}{G}{G} — Creature — Elemental Warrior — 3/3 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Tap two untapped creatures you control: This creature gets +2/+2 until end of turn.

## Cloudchaser Eagle
{3}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, destroy target enchantment.

## Mind Slash
{1}{B}{B} — Enchantment — uncommon
{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

## Wormfang Drake
{2}{U} — Creature — Nightmare Drake — 3/4 — common
Flying
When this creature enters, sacrifice it unless you exile a creature you control other than this creature.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Wirewood Herald
{1}{G} — Creature — Elf — 1/1 — common
When this creature dies, you may search your library for an Elf card, reveal that card, put it into your hand, then shuffle.

## Defend the Celestus
{2}{G}{G} — Instant — uncommon
Distribute three +1/+1 counters among one, two, or three target creatures you control.

## Dream Spoilers
{3}{B} — Creature — Faerie Warlock — 2/2 — uncommon
Flying
Whenever you cast a spell during an opponent's turn, up to one target creature an opponent controls gets -1/-1 until end of turn.

## Kemuri-Onna
{4}{B} — Creature — Spirit — 3/3 — uncommon
When this creature enters, target player discards a card.
Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

## Veteran of the Depths
{3}{W} — Creature — Merfolk Soldier — 2/2 — uncommon
Whenever this creature becomes tapped, you may put a +1/+1 counter on it.

## Forget
{U}{U} — Sorcery — rare
Target player discards two cards, then draws as many cards as they discarded this way.

## Sibsig Muckdraggers
{8}{B} — Creature — Zombie — 3/6 — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
When this creature enters, return target creature card from your graveyard to your hand.

## Desdemona, Freedom's Edge
{2}{R}{W} — Legendary Creature — Human Rogue — 3/4 — rare
Vigilance
Whenever Desdemona attacks, target creature card in your graveyard that's an artifact or that has mana value 3 or less gains escape until end of turn. The escape cost is equal to its mana cost plus exile two other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

## Myrkul's Invoker
{2}{B} — Creature — Cat Rogue — 2/3 — common
Psychic Blades — {8}: Creatures you control get +2/+0 and gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Corridor Monitor
{1}{U} — Artifact Creature — Construct — 1/4 — common
When this creature enters, untap target artifact or creature you control.

## Mistcutter Hydra
{X}{G} — Creature — Hydra — 0/0 — rare
This spell can't be countered.
Haste, protection from blue
This creature enters with X +1/+1 counters on it.

## Sif's Spearmaster
{2}{R} — Creature — God Warrior Hero — 1/4 — common
{T}: This creature deals damage equal to its power to target opponent.

## Green Mana Battery
{4} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact.
{T}, Remove any number of charge counters from this artifact: Add {G}, then add an additional {G} for each charge counter removed this way.

## True-Name Nemesis
{1}{U}{U} — Creature — Merfolk Rogue — 3/1 — mythic
As this creature enters, choose a player.
This creature has protection from the chosen player.

## Glider Staff
{2}{W} — Artifact — Equipment — uncommon
When this Equipment enters, airbend up to one target creature. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Equipped creature gets +1/+1 and has flying.
Equip {2}

## Collective Unconscious
{4}{G}{G} — Sorcery — rare
Draw a card for each creature you control.

## Hunt the Weak
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. Then that creature fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Llanowar Scout
{1}{G} — Creature — Elf Scout — 1/3 — common
{T}: You may put a land card from your hand onto the battlefield.

## Sword of the Animist
{2} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1.
Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Equip {2}

## Sarkhan's Unsealing
{3}{R} — Enchantment — rare
Whenever you cast a creature spell with power 4, 5, or 6, this enchantment deals 4 damage to any target.
Whenever you cast a creature spell with power 7 or greater, this enchantment deals 4 damage to each opponent and each creature and planeswalker they control.

## Debt of Loyalty
{1}{W}{W} — Instant — rare
Regenerate target creature. You gain control of that creature if it regenerates this way.

## Falkenrath Aristocrat
{2}{B}{R} — Creature — Vampire Noble — 4/1 — rare
Flying, haste
Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

## Ahn-Crop Champion
{2}{G}{W} — Creature — Human Warrior — 4/4 — uncommon
You may exert this creature as it attacks. When you do, untap all other creatures you control. (An exerted creature won't untap during your next untap step.)

## Arcane Amphisbaena
{1}{G} — Creature — Snake — 1/1 — common
Deathtouch
When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Nim Shambler
{2}{B}{B} — Creature — Zombie — 2/1 — uncommon
This creature gets +1/+0 for each artifact you control.
Sacrifice a creature: Regenerate this creature.

## Mythos of Vadrok
{2}{R}{R} — Sorcery — rare
Mythos of Vadrok deals 5 damage divided as you choose among any number of target creatures and/or planeswalkers. If {W}{U} was spent to cast this spell, until your next turn, those permanents can't attack or block and their activated abilities can't be activated.

## Divine Arrow
{1}{W} — Instant — common
Divine Arrow deals 4 damage to target attacking or blocking creature.

## Might of the Masses
{G} — Instant — uncommon
Target creature gets +1/+1 until end of turn for each creature you control.

## Canopy Surge
{1}{G} — Sorcery — uncommon
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Canopy Surge deals 1 damage to each creature with flying and each player. If this spell was kicked, it deals 4 damage to each creature with flying and each player instead.

## Hydro-Channeler
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to cast an instant or sorcery spell.
{1}, {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.

## Lawmage's Binding
{1}{W}{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.

## Minas Tirith Garrison
{3}{U} — Creature — Human Soldier — */5 — rare
Minas Tirith Garrison's power is equal to the number of cards in your hand.
Whenever this creature attacks, you may tap any number of untapped Humans you control. Draw a card for each Human tapped this way.

## Silver Drake
{1}{W}{U} — Creature — Drake — 3/3 — common
Flying
When this creature enters, return a white or blue creature you control to its owner's hand.

## Hero in Training
{2}{W} — Creature — Human Hero — 2/2 — common
When this creature enters, draw a card. If you control another Hero, you gain 2 life.

## Roar of Resistance
{1}{R} — Enchantment — rare
Creature tokens you control have haste.
Whenever one or more creatures attack, you may pay {1}{R}. If you do, creatures attacking your opponents and/or planeswalkers they control get +2/+0 until end of turn.

## Soratami Seer
{4}{U} — Creature — Moonfolk Wizard — 2/3 — uncommon
Flying
{4}, Return two lands you control to their owner's hand: Discard all the cards in your hand, then draw that many cards.

## Trigon of Rage
{2} — Artifact — uncommon
This artifact enters with three charge counters on it.
{R}{R}, {T}: Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Target creature gets +3/+0 until end of turn.

## Chrome Courier
{1}{W}{U} — Artifact Creature — Thopter — 1/1 — common
Flying
When this creature enters, reveal the top two cards of your library. Put one of them into your hand and the other into your graveyard. If you put an artifact card into your hand this way, you gain 3 life.

## Frostpeak Yeti
{3}{U} — Snow Creature — Yeti — 3/3 — common
{1}{S}: This creature can't be blocked this turn. ({S} can be paid with one mana from a snow source.)

## Pyroclasm
{1}{R} — Sorcery — uncommon
Pyroclasm deals 2 damage to each creature.

## Wear // Tear
{1}{R} // {W} — Instant // Instant — uncommon
Destroy target artifact.
Fuse (You may cast one or both halves of this card from your hand.) // Destroy target enchantment.
Fuse (You may cast one or both halves of this card from your hand.)

## Skyclave Pick-Axe
{G} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Landfall — Whenever a land you control enters, equipped creature gets +2/+2 until end of turn.
Equip {2}{G} ({2}{G}: Attach to target creature you control. Equip only as a sorcery.)

## Dromar's Charm
{W}{U}{B} — Instant — uncommon
Choose one —
• You gain 5 life.
• Counter target spell.
• Target creature gets -2/-2 until end of turn.

## Shattered Wings
{2}{G} — Sorcery — common
Destroy target artifact, enchantment, or creature with flying. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Conformer Shuriken
{2} — Legendary Artifact — Equipment — rare
Equipped creature has "Whenever this creature attacks, tap target creature defending player controls. If that creature has greater power than this creature, put a number of +1/+1 counters on this creature equal to the difference."
Equip {2}

## King Suleiman
{1}{W} — Creature — Human Noble — 1/1 — rare
{T}: Destroy target Djinn or Efreet.

## Goblin Dark-Dwellers
{3}{R}{R} — Creature — Goblin — 4/4 — rare
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, you may cast target instant or sorcery card with mana value 3 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Nissa, Worldsoul Speaker
{3}{G} — Legendary Creature — Elf Druid — 3/3 — rare
Landfall — Whenever a land you control enters, you get {E}{E} (two energy counters).
You may pay eight {E} rather than pay the mana cost for permanent spells you cast.

## Ancestor Dragon
{4}{W}{W} — Creature — Dragon — 5/6 — rare
Flying
Whenever one or more creatures you control attack, you gain 1 life for each attacking creature.

## Stormfist Crusader
{B}{R} — Creature — Human Knight — 2/2 — rare
Menace
At the beginning of your upkeep, each player draws a card and loses 1 life.

## Share the Spoils
{1}{R} — Enchantment — rare
When this enchantment enters and whenever an opponent loses the game, exile the top card of each player's library.
During each player's turn, that player may play a land or cast a spell from among cards exiled with this enchantment, and they may spend mana as though it were mana of any color to cast that spell. When they do, exile the top card of their library.

## Cloud, Planet's Champion
{3}{R}{W} — Legendary Creature — Human Soldier Mercenary — 4/4 — mythic
During your turn, as long as Cloud is equipped, it has double strike and indestructible. (This creature deals both first-strike and regular combat damage. Damage and effects that say "destroy" don't destroy this creature.)
Equip abilities you activate that target Cloud cost {2} less to activate.

## Ordeal of Heliod
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
When you sacrifice this Aura, you gain 10 life.

## Malicious Malfunction
{1}{B}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn. If a creature would die this turn, exile it instead.
