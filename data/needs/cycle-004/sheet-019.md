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

## Call a Surprise Witness
{1}{W} — Sorcery — uncommon
Return target creature card with mana value 3 or less from your graveyard to the battlefield. Put a flying counter on it. It's a Spirit in addition to its other types.

## Misguided Rage
{2}{R} — Sorcery — common
Target player sacrifices a permanent of their choice.

## Mausoleum Turnkey
{3}{B} — Creature — Ogre Rogue — 3/2 — uncommon
When this creature enters, return target creature card of an opponent's choice from your graveyard to your hand.

## Lifesmith
{1}{G} — Creature — Human Artificer — 2/1 — uncommon
Whenever you cast an artifact spell, you may pay {1}. If you do, you gain 3 life.

## Peregrine Mask
{1} — Artifact — Equipment — uncommon
Equipped creature has defender, flying, and first strike.
Equip {2}

## Evin, Waterdeep Opportunist
{3}{B} — Legendary Creature — Human Rogue — 2/4 — rare
Menace
Ward—Sacrifice a creature.
Evin gets +2/+0 for each Treasure you control.
Whenever one or more players sacrifice one or more creatures, you create a tapped Treasure token. This ability triggers only once each turn.

## Harbor Guardian
{2}{W}{U} — Creature — Gargoyle — 3/4 — uncommon
Reach (This creature can block creatures with flying.)
Whenever this creature attacks, defending player may draw a card.

## Chandra's Ignition
{3}{R}{R} — Sorcery — rare
Target creature you control deals damage equal to its power to each other creature and each opponent.

## Invoke Despair
{1}{B}{B}{B}{B} — Sorcery — rare
Target opponent sacrifices a creature of their choice. If they can't, they lose 2 life and you draw a card. Then repeat this process for an enchantment and a planeswalker.

## Triton Tactics
{U} — Instant — uncommon
Up to two target creatures each get +0/+3 until end of turn. Untap those creatures. At this turn's next end of combat, tap each creature that was blocked by one of those creatures this turn and it doesn't untap during its controller's next untap step.

## Hurl Through Hell
{2}{B}{R} — Instant — rare
Exile target creature. Until the end of your next turn, you may cast that card and you may spend mana as though it were mana of any color to cast that spell.

## Nether Traitor
{B}{B} — Creature — Spirit — 1/1 — rare
Haste
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever another creature is put into your graveyard from the battlefield, you may pay {B}. If you do, return this card from your graveyard to the battlefield.

## Rotating Fireplace
{3} — Artifact — rare
This artifact enters tapped with a time counter on it.
{T}: Add an amount of {C} equal to the number of time counters on this artifact.
{4}, {T}: Time travel. Activate only as a sorcery. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)

## Heliod's Emissary
{3}{W} — Enchantment Creature — Elk — 3/3 — uncommon
Bestow {6}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Whenever this creature or enchanted creature attacks, tap target creature an opponent controls.
Enchanted creature gets +3/+3.

## Chronicler of Heroes
{1}{G}{W} — Creature — Centaur Wizard — 3/3 — common
When this creature enters, draw a card if you control a creature with a +1/+1 counter on it.

## Suspicious Stowaway // Seafaring Werewolf
{1}{U} — Creature — Human Rogue Werewolf // Creature — Werewolf — 1/1 — rare
This creature can't be blocked.
Whenever this creature deals combat damage to a player, draw a card, then discard a card.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature can't be blocked.
Whenever this creature deals combat damage to a player, draw a card.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Metathran Soldier
{1}{U} — Creature — Metathran Soldier — 1/1 — common
This creature can't be blocked.

## Elvish Scrapper
{G} — Creature — Elf — 1/1 — uncommon
{G}, {T}, Sacrifice this creature: Destroy target artifact.

## Verdant Command
{1}{G} — Instant — rare
Choose two —
• Target player creates two tapped 1/1 green Squirrel creature tokens.
• Counter target loyalty ability of a planeswalker.
• Exile target card from a graveyard.
• Target player gains 3 life.

## Behold the Unspeakable // Vision of the Unspeakable
{3}{U}{U} — Enchantment — Saga // Enchantment Creature — Spirit — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — Creatures you don't control get -2/-0 until your next turn.
II — If you have one or fewer cards in hand, draw four cards. Otherwise, scry 2, then draw two cards.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, trample
This creature gets +1/+1 for each card in your hand.

## Thelonite Hermit
{3}{G} — Creature — Elf Shaman — 1/1 — rare
All Saprolings get +1/+1.
Morph {3}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, create four 1/1 green Saproling creature tokens.

## Hand of the Praetors
{3}{B} — Creature — Phyrexian Zombie — 3/2 — rare
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
Other creatures you control with infect get +1/+1.
Whenever you cast a creature spell with infect, target player gets a poison counter.

## Cyberdrive Awakener
{5}{U} — Artifact Creature — Construct — 4/4 — rare
Flying
Other artifact creatures you control have flying.
When this creature enters, each noncreature artifact you control becomes a 4/4 artifact creature until end of turn.

## The Reaper, King No More
{2/B}{2/R}{2/G} — Legendary Artifact Creature — Scarecrow — 3/3 — mythic
When The Reaper enters, put a -1/-1 counter on each of up to two target creatures.
Whenever a creature an opponent controls with a -1/-1 counter on it dies, you may put that card onto the battlefield under your control. Do this only once each turn.

## Shefet Archfiend
{5}{B}{B} — Creature — Demon — 5/5 — uncommon
Flying
When this creature enters, all other creatures get -2/-2 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Flameblast Dragon
{4}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
Whenever this creature attacks, you may pay {X}{R}. If you do, it deals X damage to any target.

## Cargo Ship
{1}{U} — Artifact — Vehicle — 2/3 — uncommon
Flying, vigilance
{T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Serra Ascendant
{W} — Creature — Human Monk — 1/1 — rare
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
As long as you have 30 or more life, this creature gets +5/+5 and has flying.

## Wiccan, Young Avenger
{3}{R} — Legendary Creature — Mutant Warlock Hero — 3/3 — uncommon
Whenever you cast a noncreature spell, exile the top card of your library. Until your next end step, you may play that card.

## Hugs, Grisly Guardian
{X}{R}{R}{G}{G} — Legendary Creature — Badger Warrior — 5/5 — mythic
Trample
When Hugs enters, exile the top X cards of your library. Until the end of your next turn, you may play those cards.
You may play an additional land on each of your turns.

## Ambulatory Reactor
{3}{U} — Artifact Creature — Borg — 2/5 — rare
Artifact creatures you control have "{T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source."

## Seton's Desire
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Threshold — As long as there are seven or more cards in your graveyard, all creatures able to block enchanted creature do so.

## Tifa Lockhart
{1}{G} — Legendary Creature — Human Monk — 1/2 — rare
Trample
Landfall — Whenever a land you control enters, double Tifa Lockhart's power until end of turn.

## Springheart Nantuko
{1}{G} — Enchantment Creature — Insect Monk — 1/1 — rare
Bestow {1}{G}
Enchanted creature gets +1/+1.
Landfall — Whenever a land you control enters, you may pay {1}{G} if this permanent is attached to a creature you control. If you do, create a token that's a copy of that creature. If you didn't create a token this way, create a 1/1 green Insect creature token.

## Avarax
{3}{R}{R} — Creature — Beast — 3/3 — common
Haste
When this creature enters, you may search your library for a card named Avarax, reveal it, put it into your hand, then shuffle.
{1}{R}: This creature gets +1/+0 until end of turn.

## Deathbloom Thallid
{2}{B} — Creature — Fungus — 3/2 — common
When this creature dies, create a 1/1 green Saproling creature token.

## Flycatcher Giraffid
{4}{G} — Creature — Antelope Lizard — 3/5 — common
This creature enters with your choice of a reach counter or a vigilance counter on it.

## Riptide Chronologist
{3}{U}{U} — Creature — Human Wizard — 1/3 — uncommon
{U}, Sacrifice this creature: Untap all creatures of the creature type of your choice.

## Archangel's Light
{7}{W} — Sorcery — mythic
You gain 2 life for each card in your graveyard, then shuffle your graveyard into your library.

## Frazzle
{3}{U} — Instant — uncommon
Counter target nonblue spell.

## Hopeless Nightmare
{B} — Enchantment — common
When this enchantment enters, each opponent discards a card and loses 2 life.
When this enchantment is put into a graveyard from the battlefield, scry 2.
{2}{B}: Sacrifice this enchantment.

## Close Encounter
{1}{G} — Instant — uncommon
As an additional cost to cast this spell, choose a creature you control or a warped creature card you own in exile.
Close Encounter deals damage equal to the power of the chosen creature or card to target creature.

## Flesh Duplicate
{U}{U} — Creature — Shapeshifter Rebel — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has vanishing 3 if that creature doesn't have vanishing. (A permanent with vanishing 3 enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)

## Vizkopa Guildmage
{W}{B} — Creature — Human Wizard — 2/2 — uncommon
{1}{W}{B}: Target creature gains lifelink until end of turn.
{1}{W}{B}: Whenever you gain life this turn, each opponent loses that much life.

## Rhystic Tutor
{2}{B} — Sorcery — rare
Unless any player pays {2}, search your library for a card, put that card into your hand, then shuffle.

## Improvisation Capstone
{5}{R}{R} — Sorcery — Lesson — mythic
Exile cards from the top of your library until you exile cards with total mana value 4 or greater. You may cast any number of spells from among them without paying their mana costs.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Behemoth's Herald
{G} — Creature — Elf Shaman — 1/1 — uncommon
{2}{G}, {T}, Sacrifice a red creature, a green creature, and a white creature: Search your library for a card named Godsire, put it onto the battlefield, then shuffle.

## Phyrexian Colossus
{7} — Artifact Creature — Phyrexian Golem — 8/8 — rare
This creature doesn't untap during your untap step.
Pay 8 life: Untap this creature.
This creature can't be blocked except by three or more creatures.

## Viashino Cutthroat
{2}{R}{R} — Creature — Lizard — 5/3 — uncommon
Haste
At the beginning of the end step, return this creature to its owner's hand.

## Skyclave Aerialist // Skyclave Invader
{1}{U} — Creature — Merfolk Scout // Creature — Phyrexian Merfolk Scout — 2/1 — uncommon
Flying
{4}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // Flying
When this creature transforms into Skyclave Invader, look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

## Malakir Blood-Priest
{1}{B} — Creature — Vampire Cleric — 2/1 — common
When this creature enters, each opponent loses X life and you gain X life, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Pygmy Hippo
{G}{U} — Creature — Hippo — 2/2 — rare
Whenever this creature attacks and isn't blocked, you may have defending player activate a mana ability of each land they control and lose all unspent mana. If you do, this creature assigns no combat damage this turn and at the beginning of your next main phase this turn, you add an amount of {C} equal to the amount of mana that player lost this way.

## Crater Elemental
{2}{R} — Creature — Elemental — 0/6 — rare
{R}, {T}, Sacrifice this creature: It deals 4 damage to target creature.
Formidable — {2}{R}: This creature has base power 8 until end of turn. Activate only if creatures you control have total power 8 or greater.

## Tymaret Calls the Dead
{2}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Mill three cards. Then you may exile a creature or enchantment card from your graveyard. If you do, create a 2/2 black Zombie creature token.
III — You gain X life and scry X, where X is the number of Zombies you control.

## Aethertow
{3}{W/U} — Instant — common
Put target attacking or blocking creature on top of its owner's library.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Stinging Licid
{1}{U} — Creature — Licid — 1/1 — uncommon
{1}{U}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {U} to end this effect.
Whenever enchanted creature becomes tapped, this creature deals 2 damage to that creature's controller.

## Rimewind Taskmage
{1}{U} — Creature — Human Wizard — 1/2 — common
{1}, {T}: You may tap or untap target permanent. Activate only if you control four or more snow permanents.

## Roil Cartographer
{1}{U} — Creature — Merfolk Rogue — 1/3 — uncommon
Landfall — Whenever a land you control enters, you get {E} (an energy counter).
{T}, Pay six {E}: Draw three cards.

## Dominator Drone
{2}{B} — Creature — Eldrazi Drone — 3/2 — common
Devoid (This card has no color.)
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
When this creature enters, if you control another colorless creature, each opponent loses 2 life.

## Time Stretch
{8}{U}{U} — Sorcery — mythic
Target player takes two extra turns after this one.

## Goblin Dirigible
{6} — Artifact Creature — Construct — 4/4 — uncommon
Flying
This creature doesn't untap during your untap step.
At the beginning of your upkeep, you may pay {4}. If you do, untap this creature.

## Culling the Weak
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Add {B}{B}{B}{B}.

## Summon: Bahamut
{9} — Enchantment Creature — Saga Dragon — 9/9 — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II — Destroy up to one target nonland permanent.
III — Draw two cards.
IV — Mega Flare — This creature deals damage equal to the total mana value of other permanents you control to each opponent.
Flying

## Mondo Gecko
{1}{U}{U} — Legendary Creature — Lizard Mutant — 2/3 — mythic
{1}, Discard a card: Until end of turn, Mondo Gecko becomes the color of your choice and gains hexproof from that color.
Whenever Mondo Gecko deals combat damage to a player, draw a card for each color among permanents you control.

## Seeds of Strength
{G}{W} — Instant — common
Target creature gets +1/+1 until end of turn.
Target creature gets +1/+1 until end of turn.
Target creature gets +1/+1 until end of turn.

## Burning-Fist Minotaur
{1}{R} — Creature — Minotaur Wizard — 2/1 — uncommon
First strike
{1}{R}, Discard a card: This creature gets +2/+0 until end of turn.

## Ulamog's Despoiler
{6} — Creature — Eldrazi Processor — 5/5 — uncommon
As this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, this creature enters with four +1/+1 counters on it.

## Coiling Rebirth
{3}{B}{B} — Sorcery — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Return target creature card from your graveyard to the battlefield. Then if the gift was promised and that creature isn't legendary, create a token that's a copy of that creature, except it's 1/1.

## Dr. Leonard "Bones" McCoy
{1}{G}{G} — Legendary Creature — Human Doctor — 3/2 — rare
Flash
When Dr. McCoy enters, choose one —
• Return target non-Doctor permanent card from your graveyard to your hand.
• Choose up to one other target creature. When it dies this turn, return that card to the battlefield under its owner's control with a +1/+1 counter on it at the beginning of the next end step.

## Raul, Trouble Shooter
{1}{U}{B} — Legendary Creature — Zombie Mutant Rogue — 1/4 — uncommon
Once during each of your turns, you may cast a spell from among cards in your graveyard that were milled this turn.
{T}: Each player mills a card. (They each put the top card of their library into their graveyard.)

## Ordered Migration
{3}{W}{U} — Sorcery — uncommon
Domain — Create a 1/1 blue Bird creature token with flying for each basic land type among lands you control.

## Marshal of Zhalfir
{W}{U} — Creature — Human Knight — 2/2 — uncommon
Other Knights you control get +1/+1.
{W}{U}, {T}: Tap another target creature.

## Resolute Blademaster
{3}{R}{W} — Creature — Human Soldier Ally — 2/2 — uncommon
Rally — Whenever this creature or another Ally you control enters, creatures you control gain double strike until end of turn.

## Viral Drake
{3}{U} — Creature — Phyrexian Drake — 1/4 — uncommon
Flying
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Chain of Plasma
{1}{R} — Instant — uncommon
Chain of Plasma deals 3 damage to any target. Then that player or that permanent's controller may discard a card. If the player does, they may copy this spell and may choose a new target for that copy.

## Anticognition
{1}{U} — Instant — common
Counter target creature or planeswalker spell unless its controller pays {2}. If an opponent has eight or more cards in their graveyard, instead counter that spell, then scry 2.

## Golden Argosy
{4} — Legendary Artifact — Vehicle — 3/6 — rare
Whenever Golden Argosy attacks, exile each creature that crewed it this turn. Return them to the battlefield tapped under their owner's control at the beginning of the next end step.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Phyrexian Denouncer
{1}{B} — Creature — Phyrexian Carrier — 1/1 — common
{T}, Sacrifice this creature: Target creature gets -1/-1 until end of turn.

## Qarsi High Priest
{B} — Creature — Human Cleric — 0/2 — uncommon
{1}{B}, {T}, Sacrifice another creature: Manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Vraska's Stoneglare
{4}{B}{G} — Sorcery — rare
Destroy target creature. You gain life equal to its toughness. You may search your library and/or graveyard for a card named Vraska, Regal Gorgon, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Surgical Extraction
{B/P} — Instant — rare
({B/P} can be paid with either {B} or 2 life.)
Choose target card in a graveyard other than a basic land card. Search its owner's graveyard, hand, and library for any number of cards with the same name as that card and exile them. Then that player shuffles.

## Pah-Wraith
{5}{R}{R} — Creature — Wraith — 4/4 — rare
First strike, haste
Strange new worlds — Whenever this creature attacks, creatures you control get +X/+0 until end of turn, where X is the number of differently named lands you control.

## Phyrexian Vivisector
{1}{B} — Creature — Phyrexian Human — 2/2 — common
Whenever a creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Warrior's Sword
{3}{R} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +3/+2 and is a Warrior in addition to its other types.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Ashiok, Dream Render
{1}{U/B}{U/B} — Legendary Planeswalker — Ashiok — uncommon
Spells and abilities your opponents control can't cause their controller to search their library.
−1: Target player mills four cards. Then exile each opponent's graveyard.

## Bronze Cudgels
{1} — Artifact — Equipment — uncommon
{2}: Until end of turn, equipped creature gets +X/+0, where X is the number of times this ability has resolved this turn.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Heraldic Banner
{3} — Artifact — uncommon
As this artifact enters, choose a color.
Creatures you control of the chosen color get +1/+0.
{T}: Add one mana of the chosen color.

## Sumala Woodshaper
{2}{G}{W} — Creature — Elf Druid — 2/1 — common
When this creature enters, look at the top four cards of your library. You may reveal a creature or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Ashiok, Nightmare Muse
{3}{U}{B} — Legendary Planeswalker — Ashiok — mythic
+1: Create a 2/3 blue and black Nightmare creature token with "Whenever this token attacks or blocks, each opponent exiles the top two cards of their library."
−3: Return target nonland permanent to its owner's hand, then that player exiles a card from their hand.
−7: You may cast up to three spells from among face-up cards your opponents own from exile without paying their mana costs.

## Rampaging Spiketail
{4}{B}{B} — Creature — Dinosaur — 5/6 — common
When this creature enters, target creature you control gets +2/+0 and gains indestructible until end of turn.
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Chromanticore
{W}{U}{B}{R}{G} — Enchantment Creature — Manticore — 4/4 — mythic
Bestow {2}{W}{U}{B}{R}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Flying, first strike, vigilance, trample, lifelink
Enchanted creature gets +4/+4 and has flying, first strike, vigilance, trample, and lifelink.

## Dauntless Unity
{1}{W} — Instant — common
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
Creatures you control get +1/+1 until end of turn. If this spell was kicked, those creatures get +2/+1 until end of turn instead.

## Stingblade Assassin
{3}{B} — Creature — Faerie Assassin — 3/1 — common
Flash
Flying
When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

## Requiem Monolith
{2}{B} — Artifact — rare
{T}: Until end of turn, target creature gains "Whenever this creature is dealt damage, you draw that many cards and lose that much life." That creature's controller may have this artifact deal 1 damage to it. Activate only as a sorcery.

## Infinite Obliteration
{1}{B}{B} — Sorcery — rare
Choose a creature card name. Search target opponent's graveyard, hand, and library for any number of cards with that name and exile them. Then that player shuffles.

## Molten Man, Inferno Incarnate
{2}{R} — Legendary Creature — Elemental Villain — 0/0 — uncommon
When Molten Man enters, search your library for a basic Mountain card, put it onto the battlefield tapped, then shuffle.
Molten Man gets +1/+1 for each Mountain you control.
When Molten Man leaves the battlefield, sacrifice a land.

## Overabundance
{1}{R}{G} — Enchantment — rare
Whenever a player taps a land for mana, that player adds one mana of any type that land produced, and this enchantment deals 1 damage to the player.

## Acererak the Archlich
{2}{B} — Legendary Creature — Zombie Wizard — 5/5 — mythic
When Acererak enters, if you haven't completed Tomb of Annihilation, return Acererak to its owner's hand and venture into the dungeon.
Whenever Acererak attacks, for each opponent, you create a 2/2 black Zombie creature token unless that player sacrifices a creature of their choice.

## Splinter, Radical Rat
{1}{W/B}{W/B} — Legendary Creature — Mutant Ninja Rat — 2/4 — rare
If a triggered ability of a Ninja creature you control triggers, that ability triggers an additional time.
{1}{U}: Target Ninja can't be blocked this turn.

## Golgari Findbroker
{B}{B}{G}{G} — Creature — Elf Shaman — 3/4 — uncommon
When this creature enters, return target permanent card from your graveyard to your hand.

## Winter Sky
{R} — Sorcery — rare
Flip a coin. If you win the flip, Winter Sky deals 1 damage to each creature and each player. If you lose the flip, each player draws a card.

## Reaping the Rewards
{W} — Instant — common
Buyback—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
You gain 2 life.

## Cultivator's Caravan
{3} — Artifact — Vehicle — 5/5 — rare
{T}: Add one mana of any color.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Scourge Wolf
{R}{R} — Creature — Wolf Horror — 2/2 — rare
First strike
Delirium — This creature has double strike as long as there are four or more card types among cards in your graveyard.

## Reprisal
{1}{W} — Instant — uncommon
Destroy target creature with power 4 or greater. It can't be regenerated.

## Dread Wanderer
{B} — Creature — Zombie Jackal — 2/1 — rare
This creature enters tapped.
{2}{B}: Return this card from your graveyard to the battlefield. Activate only as a sorcery and only if you have one or fewer cards in hand.

## Astrologian's Planisphere
{1}{U} — Artifact — Equipment — rare
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature is a Wizard in addition to its other types and has "Whenever you cast a noncreature spell and whenever you draw your third card each turn, put a +1/+1 counter on this creature."
Diana — Equip {2}

## Tamiyo, Field Researcher
{1}{G}{W}{U} — Legendary Planeswalker — Tamiyo — mythic
+1: Choose up to two target creatures. Until your next turn, whenever either of those creatures deals combat damage, you draw a card.
−2: Tap up to two target nonland permanents. They don't untap during their controller's next untap step.
−7: Draw three cards. You get an emblem with "You may cast spells from your hand without paying their mana costs."

## Jaws, Relentless Predator
{3}{R}{R} — Legendary Creature — Shark — 5/5 — mythic
Trample, haste
Whenever Jaws deals combat damage to a player, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever a noncreature artifact is sacrificed or destroyed, Jaws deals 1 damage to each opponent.

## Kellogg, Dangerous Mind
{1}{B}{R} — Legendary Creature — Human Mercenary — 3/2 — rare
First strike, haste
Whenever Kellogg attacks, create a Treasure token.
Sacrifice five Treasures: Gain control of target creature for as long as you control Kellogg. Activate only as a sorcery.

## Goblin Trashmaster
{2}{R}{R} — Creature — Goblin Warrior — 3/3 — rare
Other Goblins you control get +1/+1.
Sacrifice a Goblin: Destroy target artifact.

## Circu, Dimir Lobotomist
{2}{U}{B} — Legendary Creature — Human Wizard — 2/3 — rare
Whenever you cast a blue spell, exile the top card of target player's library.
Whenever you cast a black spell, exile the top card of target player's library.
Your opponents can't cast spells with the same name as a card exiled with Circu.

## Brambleguard Veteran
{1}{G}{G} — Creature — Raccoon Warrior — 3/4 — uncommon
Whenever you expend 4, Raccoons you control get +1/+1 and gain vigilance until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Moldervine Reclamation
{3}{B}{G} — Enchantment — uncommon
Whenever a creature you control dies, you gain 1 life and draw a card.

## Kozilek, Butcher of Truth
{10} — Legendary Creature — Eldrazi — 12/12 — mythic
When you cast this spell, draw four cards.
Annihilator 4 (Whenever this creature attacks, defending player sacrifices four permanents of their choice.)
When Kozilek is put into a graveyard from anywhere, its owner shuffles their graveyard into their library.

## Raging Kronch
{2}{R} — Creature — Beast — 4/3 — common
This creature can't attack alone.

## Eye Gouge
{B} — Instant — common
Target creature gets -1/-1 until end of turn. If it's a Cyclops, destroy it.

## Constricting Sliver
{5}{W} — Creature — Sliver — 3/3 — uncommon
Sliver creatures you control have "When this creature enters, you may exile target creature an opponent controls until this creature leaves the battlefield."

## Silverquill, the Disputant
{2}{W}{B} — Legendary Creature — Elder Dragon — 4/4 — mythic
Flying, vigilance
Each instant and sorcery spell you cast has casualty 1. (As you cast that spell, you may sacrifice a creature with power 1 or greater. When you do, copy the spell and you may choose new targets for the copy.)

## Rotten Reunion
{B} — Instant — common
Exile up to one target card from a graveyard. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Iron-Barb Hellion
{5}{R} — Creature — Hellion Beast — 5/4 — uncommon
Haste
This creature can't block.

## Calamity, Galloping Inferno
{4}{R}{R} — Legendary Creature — Horse Mount — 4/6 — rare
Haste
Whenever Calamity attacks while saddled, choose a nonlegendary creature that saddled it this turn and create a tapped and attacking token that's a copy of it. Sacrifice that token at the beginning of the next end step. Repeat this process once.
Saddle 1

## Maximize Velocity
{R} — Sorcery — common
Target creature gets +1/+1 and gains haste until end of turn.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Crackling Spellslinger
{3}{R}{R} — Creature — Human Wizard — 2/2 — rare
Flash
When this creature enters, if you cast it, the next instant or sorcery spell you cast this turn has storm. (When you cast that spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Thunder Brute
{4}{R}{R} — Creature — Cyclops — 5/5 — uncommon
Trample
Tribute 3 (As this creature enters, an opponent of your choice may put three +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, it gains haste until end of turn.

## Riftwing Cloudskate
{3}{U}{U} — Creature — Illusion — 2/2 — uncommon
Flying
When this creature enters, return target permanent to its owner's hand.
Suspend 3—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Living Artifact
{G} — Enchantment — Aura — rare
Enchant artifact
Whenever you're dealt damage, put that many vitality counters on this Aura.
At the beginning of your upkeep, you may remove a vitality counter from this Aura. If you do, you gain 1 life.

## Windgrace Acolyte
{4}{B} — Creature — Cat Warrior — 3/2 — common
Flying
When this creature enters, mill three cards and you gain 3 life.

## Baral, Chief of Compliance
{1}{U} — Legendary Creature — Human Wizard — 1/3 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever a spell or ability you control counters a spell, you may draw a card. If you do, discard a card.

## Loxodon Hierarch
{2}{G}{W} — Creature — Elephant Cleric — 4/4 — rare
When this creature enters, you gain 4 life.
{G}{W}, Sacrifice this creature: Regenerate each creature you control.

## Rising Miasma
{3}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn.
Awaken 3—{5}{B}{B} (If you cast this spell for {5}{B}{B}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Maximum Overdrive
{1}{B} — Instant — common
Put a +1/+1 counter on target creature. It gains deathtouch and indestructible until end of turn.

## Public Execution
{5}{B} — Instant — uncommon
Destroy target creature an opponent controls. Each other creature that player controls gets -2/-0 until end of turn.

## Tezzeret the Seeker
{3}{U}{U} — Legendary Planeswalker — Tezzeret — mythic
+1: Untap up to two target artifacts.
−X: Search your library for an artifact card with mana value X or less, put it onto the battlefield, then shuffle.
−5: Artifacts you control become artifact creatures with base power and toughness 5/5 until end of turn.

## Treason of Isengard
{2}{U} — Sorcery — common
Put up to one target instant or sorcery card from your graveyard on top of your library.
Amass Orcs 2. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Harried Spearguard
{R} — Creature — Human Soldier — 1/1 — common
Haste
When this creature dies, create a 1/1 black Rat creature token with "This token can't block."

## Éowyn, Fearless Knight
{2}{R}{W} — Legendary Creature — Human Knight — 3/4 — rare
Haste
When Éowyn enters, exile target creature an opponent controls with greater power. Legendary creatures you control gain protection from each of that creature's colors until end of turn.

## Night Soil
{G}{G} — Enchantment — common
{1}, Exile two creature cards from a single graveyard: Create a 1/1 green Saproling creature token.

## Charging Bandits
{4}{B} — Creature — Human Rogue — 3/3 — uncommon
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Advent of the Wurm
{1}{G}{G}{W} — Instant — rare
Create a 5/5 green Wurm creature token with trample.

## Foggy Swamp Vinebender
{3}{G} — Creature — Human Plant Ally — 4/3 — common
This creature can't be blocked by creatures with power 2 or less.
Waterbend {5}: Put a +1/+1 counter on this creature. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## March from Velis Vel
{2}{U} — Sorcery — rare
Choose a nonbasic land type. Each land you control of that type becomes a copy of target creature you control until end of turn and gains haste until end of turn.
Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Purraj of Urborg
{3}{B}{B} — Legendary Creature — Cat Warrior — 2/3 — rare
Purraj has first strike as long as it's attacking.
Whenever a player casts a black spell, you may pay {B}. If you do, put a +1/+1 counter on Purraj.

## Finishing Blow
{4}{B} — Instant — common
Destroy target creature or planeswalker.

## Firemane Commando
{3}{W} — Creature — Angel Soldier — 4/3 — rare
Flying
Whenever you attack with two or more creatures, draw a card.
Whenever another player attacks with two or more creatures, they draw a card if none of those creatures attacked you.

## Falcon, Joaquin Torres
{2}{W} — Legendary Creature — Bird Human Hero — 2/2 — uncommon
Flying, lifelink
Battalion — Whenever Falcon and at least two other creatures attack, put a +1/+1 counter on him and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Salvaging Station
{6} — Artifact — rare
{T}: Return target noncreature artifact card with mana value 1 or less from your graveyard to the battlefield.
Whenever a creature dies, you may untap this artifact.

## Dark Prophecy
{B}{B}{B} — Enchantment — rare
Whenever a creature you control dies, you draw a card and you lose 1 life.

## Niv-Mizzet Reborn
{W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar — 6/6 — mythic
Flying
When Niv-Mizzet enters, reveal the top ten cards of your library. For each color pair, choose a card that's exactly those colors from among them. Put the chosen cards into your hand and the rest on the bottom of your library in a random order.

## Kor Skyfisher
{1}{W} — Creature — Kor Soldier — 2/3 — common
Flying
When this creature enters, return a permanent you control to its owner's hand.

## Firebrand Archer
{1}{R} — Creature — Human Archer — 2/1 — common
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Searing Spear
{1}{R} — Instant — common
Searing Spear deals 3 damage to any target.

## Ebon Drake
{2}{B} — Creature — Drake — 3/3 — uncommon
Flying
Whenever a player casts a spell, you lose 1 life.

## Rakshasa Vizier
{2}{B}{G}{U} — Creature — Demon — 4/4 — rare
Whenever one or more cards are put into exile from your graveyard, put that many +1/+1 counters on this creature.

## Whisperwood Elemental
{3}{G}{G} — Creature — Elemental — 4/4 — mythic
At the beginning of your end step, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Sacrifice this creature: Until end of turn, face-up nontoken creatures you control gain "When this creature dies, manifest the top card of your library."

## Zog, Triceraton Castaway
{4}{R} — Legendary Creature — Dinosaur Soldier — 5/4 — common
Reach, trample
When Zog enters, target creature can't block this turn.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Mistford River Turtle
{3}{U} — Creature — Turtle — 1/5 — common
Whenever this creature attacks, another target attacking non-Human creature can't be blocked this turn.

## Nullhide Ferox
{2}{G}{G} — Creature — Beast — 6/6 — mythic
Hexproof
You can't cast noncreature spells.
{2}: This creature loses all abilities until end of turn. Any player may activate this ability.
If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

## Case of the Burning Masks
{1}{R}{R} — Enchantment — Case — uncommon
When this Case enters, it deals 3 damage to target creature an opponent controls.
To solve — Three or more sources you controlled dealt damage this turn. (If unsolved, solve at the beginning of your end step.)
Solved — Sacrifice this Case: Exile the top three cards of your library. Choose one of them. You may play that card this turn.

## Eternal of Harsh Truths
{2}{U} — Creature — Zombie Cleric — 1/3 — uncommon
Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
Whenever this creature attacks and isn't blocked, draw a card.

## Nivix Cyclops
{1}{U}{R} — Creature — Cyclops — 1/4 — common
Defender
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn and can attack this turn as though it didn't have defender.

## Serah Farron // Crystallized Serah
{1}{G}{W} — Legendary Creature — Human Citizen // Legendary Artifact — 2/2 — rare
The first legendary creature spell you cast each turn costs {2} less to cast.
At the beginning of combat on your turn, if you control two or more other legendary creatures, you may transform Serah Farron. // The first legendary creature spell you cast each turn costs {2} less to cast.
Legendary creatures you control get +2/+2.

## General Traag, Heart of Stone
{3}{R}{R} — Legendary Artifact Creature — Elemental Soldier — 4/3 — uncommon
Trample
When General Traag enters, you may sacrifice another artifact. When you do, General Traag deals 4 damage to target creature.

## Fallen Angel
{3}{B}{B} — Creature — Angel — 3/3 — uncommon
Flying
Sacrifice a creature: This creature gets +2/+1 until end of turn.

## Blood Operative
{1}{B}{B} — Creature — Vampire Assassin — 3/1 — rare
Lifelink
When this creature enters, you may exile target card from a graveyard.
Whenever you surveil, if this card is in your graveyard, you may pay 3 life. If you do, return this card to your hand.

## Ramosian Captain
{1}{W}{W} — Creature — Human Rebel — 2/2 — uncommon
First strike
{5}, {T}: Search your library for a Rebel permanent card with mana value 4 or less, put it onto the battlefield, then shuffle.

## Duskfang Mentor
{2}{B} — Creature — Human Cleric — 1/3 — uncommon
When this creature enters, put a lifelink counter on target non-Human creature you control.
{1}{B}, {T}: Put a +1/+1 counter on each creature you control with lifelink.

## Unctus, Grand Metatect
{1}{U}{U} — Legendary Artifact Creature — Phyrexian Vedalken — 2/4 — rare
Other blue creatures you control have "Whenever this creature becomes tapped, draw a card, then discard a card."
Other artifact creatures you control get +1/+1.
{U/P}: Until end of turn, target creature you control becomes a blue artifact in addition to its other colors and types. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.)

## Cabal Therapy
{B} — Sorcery — uncommon
Choose a nonland card name. Target player reveals their hand and discards all cards with that name.
Flashback—Sacrifice a creature. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Boggart Prankster
{1}{B} — Creature — Goblin Warrior — 1/3 — common
Whenever you attack, target attacking Goblin you control gets +1/+0 until end of turn.

## Kjeldoran Gargoyle
{5}{W} — Creature — Gargoyle — 3/3 — common
Flying, first strike
Whenever this creature deals damage, you gain that much life.

## Loam Lion
{W} — Creature — Cat — 1/1 — uncommon
This creature gets +1/+2 as long as you control a Forest.

## Shard of Broken Glass
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0.
Whenever equipped creature attacks, you may mill two cards.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Mist-Cloaked Herald
{U} — Creature — Merfolk Warrior — 1/1 — common
This creature can't be blocked.

## Ashling the Pilgrim
{1}{R} — Legendary Creature — Elemental Shaman — 1/1 — rare
{1}{R}: Put a +1/+1 counter on Ashling. If this is the third time this ability has resolved this turn, remove all +1/+1 counters from Ashling, and it deals that much damage to each creature and each player.

## Fodder Cannon
{4} — Artifact — uncommon
{4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

## Iraxxa, Empress of Mars
{2}{R}{R} — Legendary Creature — Alien Warrior — 5/4 — uncommon
Trample
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

## Nebelgast Intruder
{2}{U} — Creature — Spirit — 2/1 — uncommon
Flash
Flying
When this creature enters, up to one target creature an opponent controls gets -2/-0 until end of turn.

## Absorb
{W}{U}{U} — Instant — rare
Counter target spell. You gain 3 life.

## Mystic Might
{U} — Enchantment — Aura — rare
Enchant land you control
Cumulative upkeep {1}{U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Enchanted land has "{T}: Target creature gets +2/+2 until end of turn."

## Spiderwig Boggart
{2}{B} — Creature — Goblin Shaman — 2/2 — common
When this creature enters, target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Thalisse, Reverent Medium
{3}{W}{B} — Legendary Creature — Human Cleric — 3/4 — uncommon
At the beginning of each end step, create X 1/1 white Spirit creature tokens with flying, where X is the number of tokens you created this turn.

## Invoke the Divine
{2}{W} — Instant — common
Destroy target artifact or enchantment. You gain 4 life.

## Rubblehulk
{4}{R}{G} — Creature — Elemental — */* — rare
Rubblehulk's power and toughness are each equal to the number of lands you control.
Bloodrush — {1}{R}{G}, Discard this card: Target attacking creature gets +X/+X until end of turn, where X is the number of lands you control.

## Spoils of Adventure
{4}{W}{U} — Instant — uncommon
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
You gain 3 life and draw three cards.

## Immolating Glare
{1}{W} — Instant — uncommon
Destroy target attacking creature.

## Malleable Impostor
{3}{U} — Creature — Faerie Shapeshifter — 0/0 — rare
Flash
Flying
You may have this creature enter as a copy of a creature an opponent controls, except it's a Faerie Shapeshifter in addition to its other types and it has flying.

## Borrowed Time
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Zimone, Mystery Unraveler
{2}{G}{U} — Legendary Creature — Human Wizard — 3/3 — mythic
Landfall — Whenever a land you control enters, manifest dread if this is the first time this ability has resolved this turn. Otherwise, you may turn a permanent you control face up. (To manifest dread, look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Serum Tank
{3} — Artifact — uncommon
Whenever this artifact or another artifact enters, put a charge counter on this artifact.
{3}, {T}, Remove a charge counter from this artifact: Draw a card.

## Dark Impostor
{2}{B} — Creature — Vampire Assassin — 2/2 — rare
{4}{B}{B}: Exile target creature and put a +1/+1 counter on this creature.
This creature has all activated abilities of all creature cards exiled with it.

## Mask of Griselbrand
{1}{B}{B} — Legendary Artifact — Equipment — rare
Equipped creature has flying and lifelink.
Whenever equipped creature dies, you may pay X life, where X is its power. If you do, draw X cards.
Equip {3}

## Azorius Guildmage
{W/U}{W/U} — Creature — Vedalken Wizard — 2/2 — uncommon
{2}{W}: Tap target creature.
{2}{U}: Counter target activated ability. (Mana abilities can't be targeted.)

## Voldaren Epicure
{R} — Creature — Vampire — 1/1 — common
When this creature enters, it deals 1 damage to each opponent. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Sylvan Basilisk
{3}{G}{G} — Creature — Basilisk — 2/4 — uncommon
Whenever this creature becomes blocked by a creature, destroy that creature.

## Blind Seer
{2}{U}{U} — Legendary Creature — Human Wizard — 3/3 — rare
{1}{U}: Target spell or permanent becomes the color of your choice until end of turn.

## Vorosh, the Hunter
{3}{B}{G}{U} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Vorosh deals combat damage to a player, you may pay {2}{G}. If you do, put six +1/+1 counters on Vorosh.

## Primal Rage
{1}{G} — Enchantment — uncommon
Creatures you control have trample. (A creature with trample can deal excess combat damage to the player or planeswalker it's attacking.)

## Crookclaw Transmuter
{3}{U} — Creature — Bird Wizard — 3/1 — common
Flash
Flying
When this creature enters, switch target creature's power and toughness until end of turn.

## Hellhole Rats
{2}{B}{R} — Creature — Rat — 2/2 — uncommon
Haste
When this creature enters, target player discards a card. This creature deals damage to that player equal to that card's mana value.

## Bramblesnap
{1}{G} — Creature — Elemental — 1/1 — uncommon
Trample
Tap an untapped creature you control: This creature gets +1/+1 until end of turn.

## Hatchery Spider
{5}{G}{G} — Creature — Spider — 5/7 — rare
Reach
Undergrowth — When you cast this spell, reveal the top X cards of your library, where X is the number of creature cards in your graveyard. You may put a green permanent card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Shattered Acolyte
{1}{W} — Creature — Dwarf Warlock — 2/2 — common
Lifelink
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Daring Saboteur
{1}{U} — Creature — Human Pirate — 2/1 — uncommon
{2}{U}: This creature can't be blocked this turn.
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

## Ravenous Baloth
{2}{G}{G} — Creature — Beast — 4/4 — rare
Sacrifice a Beast: You gain 4 life.

## Fieldmist Borderpost
{1}{W}{U} — Artifact — common
You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
This artifact enters tapped.
{T}: Add {W} or {U}.

## Stone by Sunlight
{1}{W} — Instant — uncommon
Choose one —
• Destroy target creature with power 4 or greater.
• Until end of turn, target creature becomes an artifact in addition to its other types and gains indestructible. (Damage and effects that say "destroy" don't destroy it.)

## Searing Barb
{2}{R} — Sorcery — common
Searing Barb deals 2 damage to any target. If it's a creature, it can't block this turn. Incubate 1. (Create an Incubator token with a +1/+1 counter on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Sadistic Hypnotist
{3}{B}{B} — Creature — Human Minion — 2/2 — uncommon
Sacrifice a creature: Target player discards two cards. Activate only as a sorcery.

## Kamiz, Obscura Oculus
{1}{W}{U}{B} — Legendary Creature — Octopus Rogue — 2/4 — mythic
Whenever you attack, target attacking creature can't be blocked this turn. It connives. Then choose another attacking creature with lesser power. That creature gains double strike until end of turn. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Assassin's Blade
{1}{B} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Destroy target nonblack attacking creature.

## Fleet Captain Christopher Pike
{2}{U} — Legendary Creature — Human Officer — 0/6 — rare
Yes — {1}, {T}: Untap two other target creatures.
No — {2}, {T}: Tap two other target creatures.

## Fall of the First Civilization
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You and target opponent each draw two cards.
II — Exile target artifact an opponent controls.
III — Each player chooses three nonland permanents they control. Destroy all other nonland permanents.

## Kick in the Door
{R} — Sorcery — common
Put a +1/+1 counter on target creature. That creature gains haste until end of turn and can't be blocked by Walls this turn. Venture into the dungeon. (Enter the first room or advance to the next room.)

## Cinderslash Ravager
{4}{R}{G} — Creature — Phyrexian Warrior — 5/5 — uncommon
This spell costs {1} less to cast for each permanent you control with oil counters on it.
Vigilance
When this creature enters, it deals 1 damage to each creature your opponents control.

## Sidequest: Card Collection // Magicked Card
{3}{U} — Enchantment // Artifact — Vehicle — uncommon
When this enchantment enters, draw three cards, then discard two cards.
At the beginning of your end step, if eight or more cards are in your graveyard, transform this enchantment. // Flying
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Ruric Thar, Biomagus
{4}{U}{U} — Legendary Creature — Ogre Crab Wizard — 4/6 — uncommon
Flying
Prowess, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn twice.)
Whenever Ruric Thar becomes the target of a spell or ability an opponent controls, draw a card.

## Favor of Jukai
{3}{G} — Enchantment — Aura — common
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets +3/+3 and has reach.
Channel — {1}{G}, Discard this card: Target creature gets +3/+3 and gains reach until end of turn.

## Quag Sickness
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/-1 for each Swamp you control.

## Dog Walker
{R}{W} — Creature — Human Citizen — 3/1 — common
Vigilance
Disguise {R/W}{R/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, create two tapped 1/1 white Dog creature tokens.

## Fade Away
{2}{U} — Sorcery — common
For each creature, its controller sacrifices a permanent of their choice unless they pay {1}.

## Doorkeeper Thrull
{1}{W} — Creature — Thrull — 1/2 — rare
Flash
Flying
Artifacts and creatures entering don't cause abilities to trigger.

## Advocate of the Beast
{2}{G} — Creature — Elf Shaman — 2/3 — common
At the beginning of your end step, put a +1/+1 counter on target Beast creature you control.

## Wings of Velis Vel
{1}{U} — Kindred Instant — Shapeshifter — common
Changeling (This card is every creature type.)
Until end of turn, target creature has base power and toughness 4/4, gains all creature types, and gains flying.

## Ravager Wurm
{3}{R}{G}{G} — Creature — Wurm — 4/5 — mythic
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
When this creature enters, choose up to one —
• This creature fights target creature you don't control.
• Destroy target land with an activated ability that isn't a mana ability.

## Ancient Silverback
{4}{G}{G} — Creature — Ape — 6/5 — uncommon
{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Ranger's Firebrand
{R} — Sorcery — uncommon
Ranger's Firebrand deals 2 damage to any target. The Ring tempts you.

## Alacrian Armory
{3}{W} — Artifact — uncommon
Creatures you control get +0/+1 and have vigilance.
At the beginning of combat on your turn, choose up to one target Mount or Vehicle you control. Until end of turn, that permanent becomes saddled if it's a Mount and becomes an artifact creature if it's a Vehicle.

## Nessian Boar
{3}{G}{G} — Creature — Boar — 10/6 — rare
All creatures able to block this creature do so.
Whenever this creature becomes blocked by a creature, that creature's controller draws a card.

## Serpent's Pass
(no cost) — Land — common
This land enters tapped.
{T}: Add {U} or {B}.
{4}, {T}, Sacrifice this land: Draw a card.

## Heroes of the Revel
{4}{R} — Creature — Satyr Soldier — 4/4 — uncommon
When this creature enters, create a 1/1 red Satyr creature token with "This token can't block."
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

## Muraganda Eldrazi
{4}{W} — Creature — Eldrazi Dinosaur — 6/5 — rare
Devoid (This card has no color.)
Deworded (This creature counts as having no abilities.)
When you cast this spell, put a primeval counter on target creature. (A creature with a primeval counter loses all abilities and can't gain abilities.)

## Hidden Blade
{2} — Artifact — Equipment — uncommon
Flash
When this Equipment enters, attach it to target creature you control. If that creature is an Assassin, it gains deathtouch until end of turn.
Equipped creature gets +1/+0 and has first strike.
Equip {2}

## Scuzzback Scrounger
{1}{R} — Creature — Goblin Warrior — 3/2 — rare
At the beginning of your first main phase, you may blight 1. If you do, create a Treasure token. (To blight 1, put a -1/-1 counter on a creature you control. A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Floodtide Serpent
{4}{U} — Creature — Serpent — 4/4 — common
This creature can't attack unless you return an enchantment you control to its owner's hand. (This cost is paid as attackers are declared.)

## Anger of the Gods
{1}{R}{R} — Sorcery — rare
Anger of the Gods deals 3 damage to each creature. If a creature dealt damage this way would die this turn, exile it instead.

## Archaeomender
{2}{U} — Creature — Human Wizard — 2/3 — common
When this creature enters, return target artifact card from your graveyard to your hand.

## Beseech the Queen
{2/B}{2/B}{2/B} — Sorcery — uncommon
({2/B} can be paid with any two mana or with {B}. This card's mana value is 6.)
Search your library for a card with mana value less than or equal to the number of lands you control, reveal it, put it into your hand, then shuffle.

## Corrupt Official
{4}{B} — Creature — Human Minion — 3/1 — rare
{2}{B}: Regenerate this creature.
Whenever this creature becomes blocked, defending player discards a card at random.

## Savaen Elves
{G} — Creature — Elf — 1/1 — common
{G}{G}, {T}: Destroy target Aura attached to a land.

## Fathom Fleet Swordjack
{3}{R} — Creature — Orc Pirate — 4/3 — uncommon
Whenever this creature attacks, it deals damage to the player or planeswalker it's attacking equal to the number of artifacts you control.
Encore {5}{R} ({5}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Herald of Kozilek
{1}{U}{R} — Creature — Eldrazi Drone — 2/4 — uncommon
Devoid (This card has no color.)
Colorless spells you cast cost {1} less to cast.

## Vault Skyward
{U} — Instant — common
Target creature gains flying until end of turn. Untap it.

## Vital Splicer
{3}{G} — Creature — Phyrexian Human Artificer — 1/1 — uncommon
When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
{1}: Regenerate target Golem you control.

## Nicol Bolas, the Ravager // Nicol Bolas, the Arisen
{1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas — 4/4 — mythic
Flying
When Nicol Bolas enters, each opponent discards a card.
{4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
−3: Nicol Bolas deals 10 damage to target creature or planeswalker.
−4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
−12: Exile all but the bottom card of target player's library.

## Nahiri, the Unforgiving
{1}{R}{R/W/P}{W} — Legendary Planeswalker — Nahiri — mythic
Compleated ({R/W/P} can be paid with {R}, {W}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Until your next turn, up to one target creature attacks a player each combat if able.
+1: Discard a card, then draw a card.
0: Exile target creature or Equipment card with mana value less than Nahiri's loyalty from your graveyard. Create a token that's a copy of it. That token gains haste. Exile it at the beginning of the next end step.

## Draconic Roar
{1}{R} — Instant — uncommon
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
Draconic Roar deals 3 damage to target creature. If you revealed a Dragon card or controlled a Dragon as you cast this spell, Draconic Roar deals 3 damage to that creature's controller.

## Bog-Strider Ash
{3}{G} — Creature — Treefolk Shaman — 2/4 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
Whenever a player casts a Goblin spell, you may pay {G}. If you do, you gain 2 life.

## Rot-Curse Rakshasa
{1}{B} — Creature — Demon — 5/5 — mythic
Trample
Decayed (This creature can't block. When it attacks, sacrifice it at end of combat.)
Renew — {X}{B}{B}, Exile this card from your graveyard: Put a decayed counter on each of X target creatures. Activate only as a sorcery.

## Reverent Howl
{2}{B} — Instant — common
Choose one —
• Target player draws two cards and loses 2 life.
• Target creature gets +2/+2 and gains lifelink until end of turn.

## Kaervek, the Punisher
{1}{B}{B} — Legendary Creature — Human Warlock — 3/3 — rare
Whenever you commit a crime, exile up to one target black card from your graveyard and copy it. You may cast the copy. If you do, you lose 2 life. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime. Copies of permanent spells become tokens.)

## Uktabi Faerie
{1}{G} — Creature — Faerie — 1/1 — common
Flying
{3}{G}, Sacrifice this creature: Destroy target artifact.

## Jadecraft Artisan
{3}{G} — Creature — Merfolk Shaman — 3/3 — common
When this creature enters, target creature gets +2/+2 until end of turn.

## Unrooted Ancestor
{2}{B} — Creature — Spirit Cleric — 3/2 — uncommon
Flash
{1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

## Rime Transfusion
{1}{B} — Snow Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+1 and has "{S}: This creature can't be blocked this turn except by snow creatures." ({S} can be paid with one mana from a snow source.)

## Grateful Apparition
{1}{W} — Creature — Spirit — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Starnheim Aspirant
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
Angel spells you cast cost {2} less to cast.

## Falkenrath Pit Fighter
{R} — Creature — Vampire Warrior — 2/1 — rare
{1}{R}, Discard a card, Sacrifice a Vampire: Draw two cards. Activate only if an opponent lost life this turn.

## Rakshasa's Disdain
{2}{U} — Instant — common
Counter target spell unless its controller pays {1} for each card in your graveyard.

## Peggy Carter, Secret Agent
{1}{W} — Legendary Creature — Human Spy Hero — 2/1 — uncommon
Whenever a creature you control attacks alone, it gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Carrion Thrash
{2}{B}{R}{G} — Creature — Lizard Warrior — 4/4 — common
When this creature dies, you may pay {2}. If you do, return another target creature card from your graveyard to your hand.

## Approach of the Second Sun
{6}{W} — Sorcery — rare
If this spell was cast from your hand and you've cast another spell named Approach of the Second Sun this game, you win the game. Otherwise, put Approach of the Second Sun into its owner's library seventh from the top and you gain 7 life.

## Fool's Tome
{4} — Artifact — Book — rare
{2}, {T}: Draw a card. Activate only if you have no cards in hand.

## Second Sunrise
{1}{W}{W} — Instant — rare
Each player returns to the battlefield all artifact, creature, enchantment, and land cards in their graveyard that were put there from the battlefield this turn.

## Hagra Diabolist
{4}{B} — Creature — Ogre Shaman Ally — 3/2 — uncommon
Whenever this creature or another Ally you control enters, you may have target player lose life equal to the number of Allies you control.

## Thornwind Faeries
{1}{U}{U} — Creature — Faerie — 1/1 — common
Flying
{T}: This creature deals 1 damage to any target.

## Highway Robber
{2}{B}{B} — Creature — Human Mercenary — 2/2 — common
When this creature enters, target opponent loses 2 life and you gain 2 life.

## Iron Apprentice
{1} — Artifact Creature — Construct — 0/0 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, if it had counters on it, put those counters on target creature you control.

## Ghired, Mirror of the Wilds
{R}{G}{W} — Legendary Creature — Human Shaman — 3/3 — mythic
Haste
Nontoken creatures you control have "{T}: Create a token that's a copy of target token you control that entered this turn."

## Cloudchaser Kestrel
{1}{W}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, destroy target enchantment.
{W}: Target permanent becomes white until end of turn.

## Indomitable Archangel
{2}{W}{W} — Creature — Angel — 4/4 — mythic
Flying
Metalcraft — Artifacts you control have shroud as long as you control three or more artifacts. (An artifact with shroud can't be the target of spells or abilities.)

## Arboreal Alliance
{X}{G}{G} — Enchantment — rare
When this enchantment enters, create an X/X green Treefolk creature token.
Whenever you attack with one or more Elves, populate. (Create a token that's a copy of a creature token you control.)

## Liliana's Influence
{4}{B}{B} — Sorcery — rare
Put a -1/-1 counter on each creature you don't control. You may search your library and/or graveyard for a card named Liliana, Death Wielder, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Damping Sphere
{2} — Artifact — uncommon
If a land is tapped for two or more mana, it produces {C} instead of any other type and amount.
Each spell a player casts costs {1} more to cast for each other spell that player has cast this turn.

## Klothys, God of Destiny
{1}{R}{G} — Legendary Enchantment Creature — God — 4/5 — mythic
Indestructible
As long as your devotion to red and green is less than seven, Klothys isn't a creature.
At the beginning of your first main phase, exile target card from a graveyard. If it was a land card, add {R} or {G}. Otherwise, you gain 2 life and Klothys deals 2 damage to each opponent.

## U.S.S. Defiant, Tough Little Ship
{6} — Legendary Artifact — Spacecraft — 7/4 — rare
When U.S.S. Defiant enters, destroy up to one target artifact or enchantment.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 5+.)
5+ | Flying, hexproof

## Mortality Spear
{2}{B}{G} — Instant — uncommon
This spell costs {2} less to cast if you gained life this turn.
Destroy target nonland permanent.

## Cheeky House-Mouse // Squeak By
{W} // {W} — Creature — Mouse // Sorcery — Adventure — 2/1 — uncommon
// Target creature you control gets +1/+1 until end of turn. It can't be blocked by creatures with power 3 or greater this turn.

## Vanguard Suppressor
{3}{U} — Creature — Astartes Warrior — 3/2 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
Flying
Suppressing Fire — Whenever this creature deals combat damage to a player, draw a card.

## Martial Glory
{R}{W} — Instant — common
Target creature gets +3/+0 until end of turn.
Target creature gets +0/+3 until end of turn.

## Tenacious Pup
{G} — Creature — Wolf — 1/2 — uncommon
When this creature enters, you gain 1 life. You get a one-time boon with "When you cast a creature spell, that creature enters with an additional +1/+1 counter, trample counter, and vigilance counter on it."

## Gridlock
{X}{U} — Instant — uncommon
Tap X target nonland permanents.

## Karakyk Guardian
{3}{G}{U}{R} — Creature — Dragon — 6/5 — uncommon
Flying, vigilance, trample
This creature has hexproof as long as it hasn't dealt damage yet. (It can't be the target of spells or abilities your opponents control.)

## War Elemental
{R}{R}{R} — Creature — Elemental — 1/1 — rare
When this creature enters, sacrifice it unless an opponent was dealt damage this turn.
Whenever an opponent is dealt damage, put that many +1/+1 counters on this creature.

## Threaten
{2}{R} — Sorcery — uncommon
Untap target creature and gain control of it until end of turn. That creature gains haste until end of turn. (It can attack and {T} this turn.)

## Furnace Celebration
{1}{R}{R} — Enchantment — uncommon
Whenever you sacrifice another permanent, you may pay {2}. If you do, this enchantment deals 2 damage to any target.

## Geist of Saint Traft
{1}{W}{U} — Legendary Creature — Spirit Cleric — 2/2 — mythic
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever Geist of Saint Traft attacks, create a 4/4 white Angel creature token with flying that's tapped and attacking. Exile that token at end of combat.

## Death's Approach
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -X/-X, where X is the number of creature cards in its controller's graveyard.

## Demilich
{U}{U}{U}{U} — Creature — Skeleton Wizard — 4/3 — mythic
This spell costs {U} less to cast for each instant and sorcery spell you've cast this turn.
Whenever this creature attacks, exile up to one target instant or sorcery card from your graveyard. Copy it. You may cast the copy.
You may cast this card from your graveyard by exiling four instant and/or sorcery cards from your graveyard in addition to paying its other costs.

## Shefet Monitor
{5}{G} — Creature — Lizard — 6/5 — uncommon
Cycling {3}{G} ({3}{G}, Discard this card: Draw a card.)
When you cycle this card, you may search your library for a basic land card or a Desert card, put it onto the battlefield, then shuffle. (Do this before you draw.)

## Biting Tether
{4}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
At the beginning of your upkeep, put a -1/-1 counter on enchanted creature.

## Abyssal Specter
{2}{B}{B} — Creature — Specter — 2/3 — uncommon
Flying
Whenever this creature deals damage to a player, that player discards a card.

## Evincar's Justice
{2}{B}{B} — Sorcery — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Evincar's Justice deals 2 damage to each creature and each player.

## Duergar Assailant
{R/W} — Creature — Dwarf Soldier — 1/1 — common
Sacrifice this creature: It deals 1 damage to target attacking or blocking creature.

## Fire Diamond
{2} — Artifact — common
This artifact enters tapped.
{T}: Add {R}.

## Excavator
{2} — Artifact — uncommon
{T}, Sacrifice a basic land: Target creature gains landwalk of each of the land types of the sacrificed land until end of turn. (It can't be blocked as long as defending player controls a land of any of those types.)

## Argentum Masticore
{5} — Artifact Creature — Phyrexian Masticore — 5/5 — rare
First strike, protection from multicolored
At the beginning of your upkeep, sacrifice this creature unless you discard a card. When you discard a card this way, destroy target nonland permanent an opponent controls with mana value less than or equal to the mana value of the discarded card.

## Hero of Precinct One
{1}{W} — Creature — Human Warrior — 2/2 — rare
Whenever you cast a multicolored spell, create a 1/1 white Human creature token.

## Nucklavee
{4}{U/R}{U/R} — Creature — Beast — 4/4 — uncommon
When this creature enters, you may return target red sorcery card from your graveyard to your hand.
When this creature enters, you may return target blue instant card from your graveyard to your hand.

## Skillful Lunge
{1}{W} — Instant — common
Target creature gets +2/+0 and gains first strike until end of turn.
