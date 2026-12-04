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

## Reckless Imp
{2}{B} — Creature — Imp — 2/2 — common
Flying
This creature can't block.
Dash {1}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Corpse Appraiser
{U}{B}{R} — Creature — Vampire Rogue — 3/3 — uncommon
When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

## Cathar's Companion
{2}{W} — Creature — Dog — 3/1 — common
Whenever you cast a noncreature spell, this creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Ichor Slick
{2}{B} — Sorcery — common
Target creature gets -3/-3 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)
Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Vivien's Talent
{1}{G}{G} — Enchantment — Aura — rare
Enchant planeswalker
Enchanted planeswalker has "[+1]: Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order."
Whenever a nontoken creature you control enters, put a loyalty counter on enchanted planeswalker.

## Trostani's Judgment
{5}{W} — Instant — common
Exile target creature, then populate. (Create a token that's a copy of a creature token you control.)

## Moment of Valor
{2}{W} — Instant — common
Choose one —
• Untap target creature. It gets +1/+0 and gains indestructible until end of turn.
• Destroy target creature with power 4 or greater.

## Druid's Deliverance
{1}{G} — Instant — common
Prevent all combat damage that would be dealt to you this turn. Populate. (Create a token that's a copy of a creature token you control.)

## Kasmina, Enigmatic Mentor
{3}{U} — Legendary Planeswalker — Kasmina — uncommon
Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
−2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

## Bloodtracker
{3}{B} — Creature — Vampire Wizard — 2/2 — rare
Flying
{B}, Pay 2 life: Put a +1/+1 counter on this creature.
When this creature leaves the battlefield, draw a card for each +1/+1 counter on it.

## Fungal Shambler
{4}{B}{G}{U} — Creature — Fungus Beast — 6/4 — rare
Trample
Whenever this creature deals damage to an opponent, you draw a card and that opponent discards a card.

## Inordinate Rage
{1}{R} — Instant — common
Target creature gets +3/+2 until end of turn. Scry 1.

## Customs Depot
{1}{U} — Enchantment — uncommon
Whenever you cast a creature spell, you may pay {1}. If you do, draw a card, then discard a card.

## Skyshroud Condor
{1}{U} — Creature — Bird — 2/2 — uncommon
Cast this spell only if you've cast another spell this turn.
Flying

## Golden Guardian // Gold-Forge Garrison
{4} — Artifact Creature — Golem // Land — 4/4 — rare
Defender
{2}: This creature fights another target creature you control. When this creature dies this turn, return it to the battlefield transformed under your control. // (Transforms from Golden Guardian.)
{T}: Add two mana of any one color.
{4}, {T}: Create a 4/4 colorless Golem artifact creature token.

## Blazing Hope
{W} — Instant — uncommon
Exile target creature with power greater than or equal to your life total.

## Fate Unraveler
{3}{B} — Enchantment Creature — Hag — 3/4 — rare
Whenever an opponent draws a card, this creature deals 1 damage to that player.

## Horrid Vigor
{1}{G} — Instant — common
Target creature gains deathtouch and indestructible until end of turn.

## Frilled Sandwalla
{G} — Creature — Lizard — 1/1 — common
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Terra, Herald of Hope
{R}{W}{B} — Legendary Creature — Human Wizard Warrior — 3/3 — mythic
Trance — At the beginning of combat on your turn, mill two cards. Terra gains flying until end of turn.
Whenever Terra deals combat damage to a player, you may pay {2}. When you do, return target creature card with power 3 or less from your graveyard to the battlefield tapped.

## Mistform Mutant
{4}{U}{U} — Creature — Illusion Mutant — 3/4 — uncommon
{1}{U}: Choose a creature type other than Wall. Target creature becomes that type until end of turn.

## Avalanche Caller
{1}{U} — Snow Creature — Human Wizard — 1/3 — uncommon
{2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Candles of Leng
{2} — Artifact — rare
{4}, {T}: Reveal the top card of your library. If it has the same name as a card in your graveyard, put it into your graveyard. Otherwise, draw a card.

## Gaseous Anomaly
(no cost) — Land — uncommon
{T}: Add {C}.
{5}{U}, {T}, Sacrifice this land: Draw two cards. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Ogre Slumlord
{3}{B}{B} — Creature — Ogre Rogue — 3/3 — rare
Whenever another nontoken creature dies, you may create a 1/1 black Rat creature token.
Rats you control have deathtouch.

## Morgue Burst
{4}{B}{R} — Sorcery — common
Return target creature card from your graveyard to your hand. Morgue Burst deals damage to any target equal to the power of the card returned this way.

## Conceited Witch // Price of Beauty
{2}{B} // {B} — Creature — Human Warlock // Sorcery — Adventure — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.) // Create a Wicked Role token attached to target creature you control. (Then exile this card. You may cast the creature later from exile.)

## Slumbering Walker
{3}{W}{W} — Creature — Giant Warrior — 4/7 — rare
This creature enters with two -1/-1 counters on it.
At the beginning of your end step, you may remove a counter from this creature. When you do, return target creature card with power 2 or less from your graveyard to the battlefield.

## Sound the Trumpets
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell's mana value was 2 or less, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Daniels, Temporal Agent
{2}{B/G}{B/G} — Legendary Creature — Human Advisor — 3/1 — uncommon
When Daniels enters, return target creature card from your graveyard to your hand.
{2}, Put this card from your graveyard on the bottom of your library: You gain 2 life.

## Verix Bladewing
{2}{R}{R} — Legendary Creature — Dragon — 4/4 — mythic
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Flying
When Verix Bladewing enters, if it was kicked, create Karox Bladewing, a legendary 4/4 red Dragon creature token with flying.

## Highly Illogical
{1}{U} — Instant — uncommon
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Counter target spell with mana value 2 or less. If this spell was kicked, instead counter target spell.

## Curious Altisaur
{3}{G} — Creature — Dinosaur — 2/5 — rare
Reach, vigilance
Whenever a Dinosaur you control deals combat damage to a player, draw a card.

## Aven Courier
{1}{U} — Creature — Bird Advisor — 1/1 — rare
Flying
Whenever this creature attacks, choose a counter on a permanent you control. Put a counter of that kind on target permanent you control if it doesn't have a counter of that kind on it.

## Ledev Champion
{1}{G}{W} — Creature — Elf Knight — 2/2 — uncommon
Whenever this creature attacks, you may tap any number of untapped creatures you control. This creature gets +1/+1 until end of turn for each creature tapped this way.
{3}{G}{W}: Create a 1/1 white Soldier creature token with lifelink.

## Bulwark Ox
{1}{W} — Creature — Ox Mount — 2/2 — rare
Whenever this creature attacks while saddled, put a +1/+1 counter on target creature.
Sacrifice this creature: Creatures you control with counters on them gain hexproof and indestructible until end of turn.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Kalamax, the Stormsire
{1}{G}{U}{R} — Legendary Creature — Elemental Dinosaur — 4/4 — mythic
Whenever you cast your first instant spell each turn, if Kalamax is tapped, copy that spell. You may choose new targets for the copy.
Whenever you copy an instant spell, put a +1/+1 counter on Kalamax.

## Angrath, Captain of Chaos
{2}{B/R}{B/R} — Legendary Planeswalker — Angrath — uncommon
Creatures you control have menace.
−2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Scout the Borders
{2}{G} — Sorcery — common
Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

## Tatterkite
{3} — Artifact Creature — Scarecrow — 2/1 — uncommon
Flying
This creature can't have counters put on it.

## Fracture
{W}{B} — Instant — uncommon
Destroy target artifact, enchantment, or planeswalker.

## Heavenly Qilin
{2}{W} — Creature — Kirin — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature attacks, another target creature you control gains flying until end of turn.

## Kindly Stranger // Demon-Possessed Witch
{2}{B} — Creature — Human // Creature — Human Shaman — 2/3 — uncommon
Delirium — {2}{B}: Transform this creature. Activate only if there are four or more card types among cards in your graveyard. // When this creature transforms into Demon-Possessed Witch, you may destroy target creature.

## Soul Sculptor
{2}{W} — Creature — Human — 1/1 — rare
{1}{W}, {T}: Target creature becomes an enchantment and loses all abilities until a player casts a creature spell.

## Gilt-Leaf Archdruid
{3}{G}{G} — Creature — Elf Druid — 3/3 — rare
Whenever you cast a Druid spell, you may draw a card.
Tap seven untapped Druids you control: Gain control of all lands target player controls.

## Shadow Stinger
{2}{B} — Creature — Vampire Rogue — 1/4 — uncommon
Tap another untapped Rogue you control: This creature gains deathtouch until end of turn.
Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

## Hellion Crucible
(no cost) — Land — rare
{T}: Add {C}.
{1}{R}, {T}: Put a pressure counter on this land.
{1}{R}, {T}, Remove two pressure counters from this land and sacrifice it: Create a 4/4 red Hellion creature token with haste. (It can attack and {T} as soon as it comes under your control.)

## Scholar of the Ages
{5}{U}{U} — Creature — Human Wizard — 3/3 — uncommon
When this creature enters, return up to two target instant and/or sorcery cards from your graveyard to your hand.

## Liesa, Forgotten Archangel
{2}{W}{W}{B} — Legendary Creature — Angel — 4/5 — rare
Flying, lifelink
Whenever another nontoken creature you control dies, return that card to its owner's hand at the beginning of the next end step.
If a creature an opponent controls would die, exile it instead.

## Moonglove Extractor
{2}{B} — Creature — Elf Warlock — 2/1 — common
Whenever this creature attacks, you draw a card and lose 1 life.

## Fertilid
{2}{G} — Creature — Elemental — 0/0 — common
This creature enters with two +1/+1 counters on it.
{1}{G}, Remove a +1/+1 counter from this creature: Target player searches their library for a basic land card, puts it onto the battlefield tapped, then shuffles.

## Possessed Nomad
{2}{W}{W} — Creature — Human Nomad Horror — 3/3 — rare
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target white creature."

## Spelleater Wolverine
{2}{R} — Creature — Wolverine — 3/2 — common
This creature has double strike as long as there are three or more instant and/or sorcery cards in your graveyard.

## Twilight Diviner
{2}{B} — Creature — Elf Cleric — 3/3 — rare
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Whenever one or more other creatures you control enter, if they entered or were cast from a graveyard, create a token that's a copy of one of them. This ability triggers only once each turn.

## Closing Statement
{3}{W}{B} — Instant — uncommon
This spell costs {2} less to cast during your end step.
Destroy target creature or planeswalker you don't control. Put a +1/+1 counter on up to one target creature you control.

## Rishadan Airship
{2}{U} — Creature — Human Pirate — 3/1 — common
Flying
This creature can block only creatures with flying.

## Key to the City
{2} — Artifact — rare
{T}, Discard a card: Up to one target creature can't be blocked this turn.
Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

## Copperhoof Vorrac
{3}{G}{G} — Creature — Boar Beast — 2/2 — rare
This creature gets +1/+1 for each untapped permanent your opponents control.

## Greenseeker
{G} — Creature — Elf Spellshaper — 1/1 — common
{G}, {T}, Discard a card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Brilliant Wings
{1}{W} — Enchantment — Aura — rare
Flash
Enchant creature you control
Enchanted creature has flying and hexproof.
Whenever a creature you control enters, you may pay {1}. If you do, attach this Aura to that creature.

## Uncle Iroh
{1}{R/G}{R/G} — Legendary Creature — Human Noble Ally — 4/2 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Lesson spells you cast cost {1} less to cast.

## Overwhelm
{5}{G}{G} — Sorcery — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Creatures you control get +3/+3 until end of turn.

## Sphere of the Suns
{2} — Artifact — common
This artifact enters tapped and with three charge counters on it.
{T}, Remove a charge counter from this artifact: Add one mana of any color.

## Mark of Asylum
{1}{W} — Enchantment — rare
Prevent all noncombat damage that would be dealt to creatures you control.

## Calamity's Wake
{1}{W} — Instant — uncommon
Exile all graveyards. Players can't cast noncreature spells this turn. Exile Calamity's Wake.

## Genju of the Fields
{W} — Enchantment — Aura — uncommon
Enchant Plains
{2}: Until end of turn, enchanted Plains becomes a 2/5 white Spirit creature with "Whenever this creature deals damage, its controller gains that much life." It's still a land.
When enchanted Plains is put into a graveyard, you may return this card from your graveyard to your hand.

## Stand Together
{3}{G}{G} — Instant — uncommon
Put two +1/+1 counters on target creature and two +1/+1 counters on another target creature.

## Ghostly Changeling
{2}{B} — Creature — Shapeshifter — 2/2 — common
Changeling (This card is every creature type.)
{1}{B}: This creature gets +1/+1 until end of turn.

## Overlord of the Boilerbilges
{4}{R}{R} — Enchantment Creature — Avatar Horror — 5/5 — mythic
Impending 4—{2}{R}{R} (If you cast this spell for its impending cost, it enters with four time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
Whenever this permanent enters or attacks, it deals 4 damage to any target.

## Obscura Initiate
{2}{U} — Creature — Bird Citizen — 2/2 — common
Flying
{1}{W/B}: This creature gains lifelink until end of turn.

## Unfinished Business
{3}{W}{W} — Sorcery — rare
Return target creature card from your graveyard to the battlefield, then return up to two target Aura and/or Equipment cards from your graveyard to the battlefield attached to that creature. (If the Auras can't enchant that creature, they remain in your graveyard.)

## Magus of the Candelabra
{G} — Creature — Human Wizard — 1/2 — rare
{X}, {T}: Untap X target lands.

## Rathi Trapper
{1}{B} — Creature — Human Rebel Rogue — 1/2 — common
{B}, {T}: Tap target creature.

## Tramway Station
(no cost) — Land — common
This land enters tapped.
{T}: Add {B} or {R}.
{2}{B}{R}, {T}, Sacrifice this land: Draw a card.

## Downwind Ambusher
{3}{B} — Creature — Skunk Assassin — 4/2 — uncommon
Flash
When this creature enters, choose one —
• Target creature an opponent controls gets -1/-1 until end of turn.
• Destroy target creature an opponent controls that was dealt damage this turn.

## Kylox, Visionary Inventor
{5}{U}{R} — Legendary Creature — Lizard Artificer — 4/4 — rare
Menace, ward {2}, haste
Whenever Kylox attacks, sacrifice any number of other creatures, then exile the top X cards of your library, where X is their total power. You may cast any number of instant and/or sorcery spells from among the exiled cards without paying their mana costs.

## Thornmantle Striker
{4}{B} — Creature — Elf Rogue — 4/3 — uncommon
When this creature enters, choose one —
• Remove X counters from target permanent, where X is the number of Elves you control.
• Target creature an opponent controls gets -X/-X until end of turn, where X is the number of Elves you control.

## Malicious Affliction
{B}{B} — Instant — rare
Morbid — When you cast this spell, if a creature died this turn, you may copy Malicious Affliction and may choose a new target for the copy.
Destroy target nonblack creature.

## Radiant Scrollwielder
{2}{R}{W} — Creature — Dwarf Cleric — 2/4 — rare
Instant and sorcery spells you control have lifelink.
At the beginning of your upkeep, exile an instant or sorcery card at random from your graveyard. You may cast it this turn. If a spell cast this way would be put into your graveyard, exile it instead.

## Caldaia Strongarm
{4}{G} — Creature — Human Warrior — 2/3 — common
When this creature enters, put two +1/+1 counters on target creature.
Blitz {3}{G} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Tectonic Split
{4}{G}{G} — Enchantment — rare
As an additional cost to cast this spell, sacrifice half the lands you control, rounded up.
Hexproof
Lands you control have "{T}: Add three mana of any one color."

## Dirtwater Wraith
{3}{B} — Creature — Wraith — 1/3 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
{B}: This creature gets +1/+0 until end of turn.

## Allied Teamwork
{2}{W} — Enchantment — rare
When this enchantment enters, create a 1/1 white Ally creature token.
Allies you control get +1/+1.

## Tunneler Wurm
{6}{G}{G} — Creature — Wurm — 6/6 — uncommon
Discard a card: Regenerate this creature.

## Balm of Restoration
{2} — Artifact — rare
{1}, {T}, Sacrifice this artifact: Choose one —
• You gain 2 life.
• Prevent the next 2 damage that would be dealt to any target this turn.

## Tormenting Voice
{1}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards.

## Liege of the Hollows
{2}{G}{G} — Creature — Spirit — 3/4 — rare
When this creature dies, each player may pay any amount of mana. Then each player creates a number of 1/1 green Squirrel creature tokens equal to the amount of mana they paid this way.

## Sonar Strike
{1}{W} — Instant — common
Sonar Strike deals 4 damage to target attacking, blocking, or tapped creature. You gain 3 life if you control a Bat.

## Horde of Notions
{W}{U}{B}{R}{G} — Legendary Creature — Elemental — 5/5 — rare
Vigilance, trample, haste
{W}{U}{B}{R}{G}: You may play target Elemental card from your graveyard without paying its mana cost.

## Treacherous Vampire
{4}{B} — Creature — Vampire — 4/4 — uncommon
Flying
Whenever this creature attacks or blocks, sacrifice it unless you exile a card from your graveyard.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has "When this creature dies, you lose 6 life."

## Rapid Decay
{1}{B} — Instant — rare
Exile up to three target cards from a single graveyard.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Lier, Disciple of the Drowned
{3}{U}{U} — Legendary Creature — Human Wizard — 3/4 — mythic
Spells can't be countered.
Each instant and sorcery card in your graveyard has flashback. The flashback cost is equal to that card's mana cost.

## Bojuka Brigand
{1}{B} — Creature — Human Warrior Ally — 1/1 — common
This creature can't block.
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Echo of Eons
{4}{U}{U} — Sorcery — mythic
Each player shuffles their hand and graveyard into their library, then draws seven cards.
Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Seraphic Greatsword
{1}{W} — Artifact — Equipment — mythic
Equipped creature gets +2/+2.
Whenever equipped creature attacks the player with the most life or tied for most life, create a 4/4 white Angel creature token with flying that's tapped and attacking that player.
Equip {4}

## Treacherous Link
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
All damage that would be dealt to enchanted creature is dealt to its controller instead.

## Ray of Ruin
{4}{B} — Sorcery — common
Exile target creature, Vehicle, or nonbasic land. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Intrusive Packbeast
{4}{W} — Creature — Beast — 3/3 — common
Vigilance
When this creature enters, tap up to two target creatures your opponents control.

## Ruination Guide
{2}{U} — Creature — Eldrazi Drone — 3/2 — uncommon
Devoid (This card has no color.)
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
Other colorless creatures you control get +1/+0.

## Whiptongue Frog
{2}{U} — Creature — Frog — 1/3 — common
{U}: This creature gains flying until end of turn.

## Borborygmos Enraged
{4}{R}{R}{G}{G} — Legendary Creature — Cyclops — 7/6 — rare
Trample
Whenever Borborygmos Enraged deals combat damage to a player, reveal the top three cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.
Discard a land card: Borborygmos Enraged deals 3 damage to any target.

## Master Thief
{2}{U}{U} — Creature — Human Rogue — 2/2 — uncommon
When this creature enters, gain control of target artifact for as long as you control this creature.

## Epic Proportions
{4}{G}{G} — Enchantment — Aura — rare
Flash
Enchant creature
Enchanted creature gets +5/+5 and has trample.

## Beloved Princess
{W} — Creature — Human Noble — 1/1 — common
Lifelink
This creature can't be blocked by creatures with power 3 or greater.

## Library of Lat-Nam
{4}{U} — Sorcery — rare
An opponent chooses one —
• You draw three cards at the beginning of the next turn's upkeep.
• You search your library for a card, put that card into your hand, then shuffle.

## Atla Palani, Nest Tender
{1}{R}{G}{W} — Legendary Creature — Human Shaman — 2/3 — mythic
{2}, {T}: Create a 0/1 green Egg creature token with defender.
Whenever an Egg you control dies, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Sanguine Savior
{1}{W}{B} — Creature — Vampire Cleric — 2/1 — common
Flying, lifelink
Disguise {W/B}{W/B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, another target creature you control gains lifelink until end of turn.

## Black Mage's Rod
{1}{B} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+0, has "Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent," and is a Wizard in addition to its other types.
Equip {3}

## Bloodchief's Thirst
{B} — Sorcery — uncommon
Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
Destroy target creature or planeswalker with mana value 2 or less. If this spell was kicked, instead destroy target creature or planeswalker.

## Iridescent Drake
{3}{U} — Creature — Drake — 2/2 — uncommon
Flying
When this creature enters, put target Aura card from a graveyard onto the battlefield under your control attached to this creature.

## Midnight Ritual
{X}{2}{B} — Sorcery — rare
Exile X target creature cards from your graveyard. For each creature card exiled this way, create a 2/2 black Zombie creature token.

## Desperate Ritual
{1}{R} — Instant — Arcane — uncommon
Add {R}{R}{R}.
Splice onto Arcane {1}{R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Bösium Strip
{3} — Artifact — rare
{3}, {T}: Until end of turn, you may cast instant and sorcery spells from the top of your graveyard. If a spell cast this way would be put into a graveyard, exile it instead.

## Kotis, the Fangkeeper
{1}{B}{G}{U} — Legendary Creature — Zombie Warrior — 2/1 — rare
Indestructible
Whenever Kotis deals combat damage to a player, exile the top X cards of their library, where X is the amount of damage dealt. You may cast any number of spells with mana value X or less from among them without paying their mana costs.

## Aurelia, Exemplar of Justice
{2}{R}{W} — Legendary Creature — Angel — 2/5 — mythic
Flying
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
At the beginning of combat on your turn, choose up to one target creature you control. Until end of turn, that creature gets +2/+0, gains trample if it's red, and gains vigilance if it's white.

## Aphelia, Viper Whisperer
{1}{B} — Legendary Creature — Gorgon Assassin — 1/3 — mythic
Deathtouch
Whenever Aphelia attacks, you may pay {1}{B/G}. If you do, create a 1/1 black Snake creature token with deathtouch.
{4}{B}: Until end of turn, whenever one or more Gorgons and/or Snakes you control deal combat damage to a player, that player loses half their life, rounded up.

## Belbe's Percher
{2}{B} — Creature — Bird — 2/2 — common
Flying
This creature can block only creatures with flying.

## Kwende, Pride of Femeref
{3}{W} — Legendary Creature — Human Knight — 2/2 — uncommon
Double strike
Creatures you control with first strike have double strike.

## Return to Nature
{1}{G} — Instant — common
Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Exile target card from a graveyard.

## Into the Fire
{2}{R} — Sorcery — rare
Choose one —
• Into the Fire deals 2 damage to each creature, planeswalker, and battle.
• Put any number of cards from your hand on the bottom of your library, then draw that many cards plus one.

## Flameshadow Conjuring
{3}{R} — Enchantment — rare
Whenever a nontoken creature you control enters, you may pay {R}. If you do, create a token that's a copy of that creature. That token gains haste. Exile it at the beginning of the next end step.

## Crystal Golem
{4} — Artifact Creature — Golem — 3/3 — uncommon
At the beginning of your end step, this creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Hedron Detonator
{2}{R} — Creature — Goblin Artificer — 2/3 — rare
Whenever an artifact you control enters, this creature deals 1 damage to target opponent.
{T}, Sacrifice two artifacts: Exile the top card of your library. You may play that card this turn.

## Ghastlord of Fugue
{U/B}{U/B}{U/B}{U/B}{U/B} — Creature — Spirit Avatar — 4/4 — rare
This creature can't be blocked.
Whenever this creature deals combat damage to a player, that player reveals their hand. You choose a card from it. That player exiles that card.

## Flame On!
{4}{R} — Sorcery — rare
Put X +1/+1 counters on target creature, where X is the number of noncreature, nonland cards in your graveyard. It gains flying until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Eriette's Whisper
{3}{B} — Sorcery — common
Target opponent discards two cards. Create a Wicked Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Tasigur, the Golden Fang
{5}{B} — Legendary Creature — Human Shaman — 4/5 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
{2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

## Devoted Grafkeeper // Departed Soulkeeper
{W}{U} — Creature — Human Peasant // Creature — Spirit — 2/1 — uncommon
When this creature enters, mill two cards.
Whenever you cast a spell from your graveyard, tap target creature you don't control.
Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
This creature can block only creatures with flying.
If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

## Temporal Tribulation
{2}{U} — Instant — rare
Exile two target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.
Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Arnjlot's Ascent
{1}{U}{U} — Enchantment — common
Cumulative upkeep {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
{1}: Target creature gains flying until end of turn.

## Sudden Demise
{X}{R} — Sorcery — rare
Choose a color. Sudden Demise deals X damage to each creature of the chosen color.

## Graf Reaver
{1}{B} — Creature — Zombie Warrior — 3/3 — rare
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, destroy target planeswalker.
At the beginning of your upkeep, this creature deals 1 damage to you.

## Weldfast Wingsmith
{3}{U} — Creature — Human Artificer — 3/3 — common
Whenever an artifact you control enters, this creature gains flying until end of turn.

## Cloud Cover
{2}{W}{U} — Enchantment — rare
Whenever another permanent you control becomes the target of a spell or ability an opponent controls, you may return that permanent to its owner's hand.

## Phyrexian Processor
{4} — Artifact — rare
As this artifact enters, pay any amount of life.
{4}, {T}: Create an X/X black Phyrexian Minion creature token, where X is the life paid as this artifact entered.

## Malevolent Chandelier
{6} — Artifact Creature — Construct — 4/4 — common
Flying
{2}: Put target card from a graveyard on the bottom of its owner's library. Activate only as a sorcery.

## Rat King, Verminister
{1}{B} — Legendary Creature — Rat Avatar — 1/1 — rare
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Rat creature token and put a +1/+1 counter on Rat King.
{T}, Sacrifice three Rats: Return target creature card and all other cards with the same name as that card from your graveyard to the battlefield tapped.

## Leather Armor
{1} — Artifact — Equipment — common
Equipped creature gets +0/+1 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Equip {0}. Activate only once each turn.

## Mnemonic Wall
{4}{U} — Creature — Wall — 0/4 — common
Defender
When this creature enters, you may return target instant or sorcery card from your graveyard to your hand.

## Kyoshi Warrior Exemplars
{3}{G} — Creature — Human Warrior Ally — 4/3 — uncommon
Whenever this creature attacks, if you control eight or more lands, creatures you control get +2/+2 until end of turn.

## Cephalid Aristocrat
{4}{U} — Creature — Octopus Noble — 3/3 — common
Whenever this creature becomes the target of a spell or ability, mill two cards.

## Experiment Kraj
{2}{G}{G}{U}{U} — Legendary Creature — Ooze Mutant — 4/6 — rare
Experiment Kraj has all activated abilities of each other creature with a +1/+1 counter on it.
{T}: Put a +1/+1 counter on target creature.

## Krosan Warchief
{2}{G} — Creature — Beast — 2/2 — uncommon
Beast spells you cast cost {1} less to cast.
{1}{G}: Regenerate target Beast.

## Harsh Annotation
{1}{W} — Instant — uncommon
Destroy target creature. Its controller creates a 1/1 white and black Inkling creature token with flying.

## Deathbellow War Cry
{5}{R}{R}{R} — Sorcery — rare
Search your library for up to four Minotaur creature cards with different names, put them onto the battlefield, then shuffle.

## Federation Field Medic
{3}{W} — Creature — Human Doctor — 3/2 — common
Vigilance
When this creature enters, choose one —
• Put a +1/+1 counter on target creature. It gains vigilance until end of turn.
• Draw a card if you control a permanent with a counter on it.

## Bound // Determined
{3}{B}{G} // {G}{U} — Instant // Instant — rare
Sacrifice a creature. Return up to X cards from your graveyard to your hand, where X is the number of colors that creature was. Exile this card. // Other spells you control can't be countered this turn.
Draw a card.

## The Autonomous Furnace
(no cost) — Land — Sphere — common
This land enters tapped.
{T}: Add {R}.
{1}{R}, {T}, Sacrifice this land: Draw a card.

## Mycosynth Lattice
{6} — Artifact — mythic
All permanents are artifacts in addition to their other types.
All cards that aren't on the battlefield, spells, and permanents are colorless.
Players may spend mana as though it were mana of any color.

## Crushing Disappointment
{3}{B} — Instant — common
Each player loses 2 life. You draw two cards.

## Misty Mountains Raider
{4}{R} — Creature — Goblin Soldier — 4/4 — uncommon
Whenever you attack, amass Goblins 2. (Put two +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Heir of Falkenrath // Heir to the Night
{1}{B} — Creature — Vampire // Creature — Vampire Berserker — 2/1 — uncommon
Discard a card: Transform this creature. Activate only once each turn. // Flying

## Morkrut Necropod
{5}{B} — Creature — Slug Horror — 7/7 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks or blocks, sacrifice another creature or land.

## Rainbow Crow
{3}{U} — Creature — Bird — 2/2 — uncommon
Flying
{1}: This creature becomes the color of your choice until end of turn.

## Ashling's Prerogative
{1}{R} — Enchantment — rare
As this enchantment enters, choose odd or even. (Zero is even.)
Each creature with mana value of the chosen quality has haste.
Each creature without mana value of the chosen quality enters tapped.

## Pirate's Prize
{3}{U} — Sorcery — common
Draw two cards. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Embercleave
{4}{R}{R} — Legendary Artifact — Equipment — mythic
Flash
This spell costs {1} less to cast for each attacking creature you control.
When Embercleave enters, attach it to target creature you control.
Equipped creature gets +1/+1 and has double strike and trample.
Equip {3}

## Bennie Bracks, Zoologist
{3}{W} — Legendary Creature — Elf Druid — 3/2 — mythic
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
At the beginning of each end step, if you created a token this turn, draw a card.

## Roving Actuator
{3}{R} — Artifact Creature — Robot — 3/4 — uncommon
Void — When this creature enters, if a nonland permanent left the battlefield this turn or a spell was warped this turn, exile up to one target instant or sorcery card with mana value 2 or less from your graveyard. Copy it. You may cast the copy without paying its mana cost.

## Chief Montgomery Scott
{2}{G}{U} — Legendary Creature — Human Artificer — 3/3 — rare
Strange new worlds — {6}, {T}: You may put a creature or Spacecraft card from your hand onto the battlefield. It enters with X additional +1/+1 counters on it if it's a creature and X additional charge counters on it if it's a Spacecraft, where X is the number of differently named lands you control.

## Grim Monolith
{2} — Artifact — rare
This artifact doesn't untap during your untap step.
{T}: Add {C}{C}{C}.
{4}: Untap this artifact.

## Generous Plunderer
{1}{R} — Creature — Human Rogue — 2/2 — mythic
Menace
At the beginning of your upkeep, you may create a Treasure token. When you do, target opponent creates a tapped Treasure token.
Whenever this creature attacks, it deals damage to defending player equal to the number of artifacts they control.

## Storm Strike
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. Scry 1.

## Warleader's Call
{1}{R}{W} — Enchantment — rare
Creatures you control get +1/+1.
Whenever a creature you control enters, this enchantment deals 1 damage to each opponent.

## Kirtar's Desire
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack.
Threshold — Enchanted creature can't block as long as there are seven or more cards in your graveyard.

## Ghoulflesh
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/-1 and is a black Zombie in addition to its other colors and types.

## Silent Gravestone
{1} — Artifact — rare
Cards in graveyards can't be the targets of spells or abilities.
{4}, {T}: Exile this artifact and all cards from all graveyards. Draw a card.

## Wall of Brambles
{2}{G} — Creature — Plant Wall — 2/3 — uncommon
Defender (This creature can't attack.)
{G}: Regenerate this creature.

## Guildscorn Ward
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has protection from multicolored.

## Winterthorn Blessing
{G}{U} — Sorcery — uncommon
Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Demotion
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't block, and its activated abilities can't be activated.

## Sparring Construct
{1} — Artifact Creature — Construct — 1/1 — common
When this creature dies, put a +1/+1 counter on target creature you control.

## Dinosaur Stampede
{2}{R} — Instant — uncommon
Attacking creatures get +2/+0 until end of turn. Dinosaurs you control gain trample until end of turn.

## Hail Storm
{1}{G}{G} — Instant — special
Hail Storm deals 2 damage to each attacking creature and 1 damage to you and each creature you control.

## Blaring Recruiter
{3}{W} — Creature — Elf Warrior — 2/2 — uncommon
Partner with Blaring Captain (When this creature enters, target player may put Blaring Captain into their hand from their library, then shuffle.)
{2}{W}: Create a 1/1 white Warrior creature token.

## Iron-Shield Elf
{1}{B} — Creature — Elf Warrior — 3/1 — uncommon
Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

## Component Collector
{2}{U} — Creature — Homunculus — 1/4 — common
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, you may tap or untap target nonland permanent.

## Icefall
{2}{R}{R} — Sorcery — common
Destroy target artifact or land.
Recover {R}{R} (When a creature is put into your graveyard from the battlefield, you may pay {R}{R}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Staggering Insight
{W}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has lifelink and "Whenever this creature deals combat damage to a player, draw a card."

## Admonition Angel
{3}{W}{W}{W} — Creature — Angel — 6/6 — mythic
Flying
Landfall — Whenever a land you control enters, you may exile target nonland permanent other than this creature.
When this creature leaves the battlefield, return all cards exiled with it to the battlefield under their owners' control.

## Nezumi Bone-Reader
{1}{B} — Creature — Rat Shaman — 1/1 — uncommon
{B}, Sacrifice a creature: Target player discards a card. Activate only as a sorcery.

## Dire Fleet Ravager
{3}{B}{B} — Creature — Orc Pirate Wizard — 4/4 — mythic
Menace, deathtouch
When this creature enters, each player loses a third of their life, rounded up.

## Wildsear, Scouring Maw
{3}{R}{G} — Legendary Creature — Elemental Wolf — 6/6 — mythic
Trample
Enchantment spells you cast from your hand have cascade. (Whenever you cast an enchantment spell from your hand, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Farbog Boneflinger
{4}{B} — Creature — Zombie — 2/2 — uncommon
When this creature enters, target creature gets -2/-2 until end of turn.

## Linessa, Zephyr Mage
{3}{U} — Legendary Creature — Human Wizard — 3/3 — rare
{X}{U}{U}, {T}: Return target creature with mana value X to its owner's hand.
Grandeur — Discard another card named Linessa, Zephyr Mage: Target player returns a creature they control to its owner's hand, then repeats this process for an artifact, an enchantment, and a land.

## Zul Ashur, Lich Lord
{1}{B} — Legendary Creature — Zombie Warlock — 2/2 — rare
Ward—Pay 2 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 2 life.)
{T}: You may cast target Zombie creature card from your graveyard this turn.

## Alien Invasion
{1}{R}{R}{G} — Enchantment — rare
At the beginning of combat on your turn, create a 1/1 red Alien creature token with haste and "This token attacks each combat if able." Put a +1/+1 counter on it for each invasion counter on this enchantment, then put an invasion counter on this enchantment.

## Kashi-Tribe Reaver
{3}{G} — Creature — Snake Warrior — 3/2 — uncommon
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.
{1}{G}: Regenerate this creature.

## Haru, Hidden Talent
{1}{G} — Legendary Creature — Human Peasant Ally — 1/1 — uncommon
Whenever another Ally you control enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

## Spectral Gateguards
{4}{W} — Creature — Spirit Soldier — 2/5 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have vigilance.

## Fog of War
{2}{G} — Instant — common
You gain 1 life for each creature on the battlefield. Prevent all combat damage that would be dealt this turn by creatures with power 3 or less.

## Fog Patch
{1}{G} — Instant — common
Cast this spell only during the declare blockers step.
Attacking creatures become blocked. (This spell works on creatures that can't be blocked.)

## Guardian of New Benalia
{1}{W} — Creature — Human Soldier — 2/2 — rare
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
Whenever this creature enlists a creature, scry 2.
Discard a card: This creature gains indestructible until end of turn. Tap it.

## Suncleanser
{1}{W} — Creature — Human Cleric — 1/4 — rare
When this creature enters, choose one —
• Remove all counters from target creature. It can't have counters put on it for as long as this creature remains on the battlefield.
• Target opponent loses all counters. That player can't get counters for as long as this creature remains on the battlefield.

## Ashling, Rekindled // Ashling, Rimebound
{1}{R} — Legendary Creature — Elemental Sorcerer // Legendary Creature — Elemental Wizard — 1/3 — rare
Whenever this creature enters or transforms into Ashling, Rekindled, you may discard a card. If you do, draw a card.
At the beginning of your first main phase, you may pay {U}. If you do, transform Ashling. // Whenever this creature transforms into Ashling, Rimebound and at the beginning of your first main phase, add two mana of any one color. Spend this mana only to cast spells with mana value 4 or greater.
At the beginning of your first main phase, you may pay {R}. If you do, transform Ashling.

## Deputy of Acquittals
{W}{U} — Creature — Human Wizard — 2/2 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, you may return another target creature you control to its owner's hand.

## Rock Slide
{X}{R} — Instant — common
Rock Slide deals X damage divided as you choose among any number of target attacking or blocking creatures without flying.

## Bison Whistle
{1}{G} — Artifact — rare
{1}, {T}: Look at the top card of your library. If it's a Bison card, you may put it onto the battlefield. If it's a creature card, you may reveal it and put it into your hand. Otherwise, you may put it into your graveyard.

## Fire Sages
{1}{R} — Creature — Human Cleric — 2/2 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
{1}{R}{R}: Put a +1/+1 counter on this creature.

## Wary Watchdog
{1}{G} — Creature — Dog — 3/1 — common
When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Sultai Devotee
{1}{G} — Creature — Zombie Snake Druid — 2/1 — common
Deathtouch
{1}: Add {B}, {G}, or {U}. Activate only once each turn.

## Jiang Yanggu, Wildcrafter
{2}{G} — Legendary Planeswalker — Yanggu — uncommon
Each creature you control with a +1/+1 counter on it has "{T}: Add one mana of any color."
−1: Put a +1/+1 counter on target creature.

## Kor Bladewhirl
{1}{W} — Creature — Kor Soldier Ally — 2/2 — uncommon
Rally — Whenever this creature or another Ally you control enters, creatures you control gain first strike until end of turn.

## Nezumi Freewheeler // Hideous Fleshwheeler
{3}{B} — Creature — Rat Samurai // Creature — Phyrexian Rat — 3/3 — uncommon
Menace
When this creature enters, each player mills three cards. (To mill three cards, a player puts the top three cards of their library into their graveyard.)
{5}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)
When this creature transforms into Hideous Fleshwheeler, put target permanent card with mana value 2 or less from a graveyard onto the battlefield under your control.

## Staunch-Hearted Warrior
{3}{G} — Creature — Human Warrior — 2/2 — common
Heroic — Whenever you cast a spell that targets this creature, put two +1/+1 counters on this creature.

## Spiked Pit Trap
{1} — Artifact — common
Flash
{5}, {T}, Sacrifice this artifact: Choose target creature, then roll a d20.
1—9 | This artifact deals 5 damage to that creature.
10—20 | This artifact deals 5 damage to that creature. Create a Treasure token.

## Lampad of Death's Vigil
{1}{B} — Enchantment Creature — Nymph — 1/3 — common
{1}, Sacrifice a creature: Each opponent loses 1 life and you gain 1 life.

## Moodmark Painter
{2}{B}{B} — Creature — Human Shaman — 2/3 — common
Undergrowth — When this creature enters, target creature gains menace and gets +X/+0 until end of turn, where X is the number of creature cards in your graveyard. (It can't be blocked except by two or more creatures.)

## Intet, the Dreamer
{3}{G}{U}{R} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Intet deals combat damage to a player, you may pay {2}{U}. If you do, exile the top card of your library face down. You may look at that card for as long as it remains exiled. You may play that card without paying its mana cost for as long as Intet remains on the battlefield.

## Creative Technique
{4}{R} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it.)
Shuffle your library, then reveal cards from the top of it until you reveal a nonland card. Exile that card and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.

## Ballynock Cohort
{2}{W} — Creature — Kithkin Soldier — 2/2 — common
First strike
This creature gets +1/+1 as long as you control another white creature.

## Sailors' Bane
{7}{U}{U} — Creature — Dragon Turtle — 7/7 — uncommon
This spell costs {1} less to cast for each card you own in exile and in your graveyard that's an instant card, a sorcery card, or a card that has an Adventure.
Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)

## Widespread Panic
{2}{R} — Enchantment — rare
Whenever a spell or ability causes its controller to shuffle their library, that player puts a card from their hand on top of their library.

## Savai Thundermane
{R}{W} — Creature — Elemental Cat — 3/2 — uncommon
Whenever you cycle a card, you may pay {2}. When you do, this creature deals 2 damage to target creature and you gain 2 life.

## Underworld Hermit
{4}{B}{B} — Creature — Human Peasant — 3/3 — uncommon
When this creature enters, create a number of 1/1 green Squirrel creature tokens equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Merchant of the Vale // Haggle
{2}{R} // {R} — Creature — Human Peasant // Instant — Adventure — 2/3 — common
{2}{R}, Discard a card: Draw a card. // You may discard a card. If you do, draw a card. (Then exile this card. You may cast the creature later from exile.)

## Reiterating Bolt
{1}{R} — Sorcery — uncommon
Replicate—Pay {E}{E}{E}. (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Reiterating Bolt deals 3 damage to target creature or planeswalker.

## Assembly Specialist
{1}{W} — Artifact Creature — Borg — 1/1 — uncommon
When this creature enters, create a 1/1 colorless Borg artifact creature token.

## Chainflail Centipede
{2}{B} — Artifact Creature — Equipment Insect — 2/2 — common
Whenever this creature or equipped creature attacks, it gets +2/+0 until end of turn.
Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Swat
{1}{B}{B} — Instant — common
Destroy target creature with power 2 or less.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Ageless Sentinels
{3}{W} — Creature — Wall — 4/4 — rare
Defender (This creature can't attack.)
Flying
When this creature blocks, it becomes a Bird Giant, and it loses defender. (It's no longer a Wall. This effect lasts indefinitely.)

## Briarbridge Tracker
{2}{G} — Creature — Human Scout — 2/3 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
As long as you control a token, this creature gets +2/+0.

## Dovin, Grand Arbiter
{1}{W}{U} — Legendary Planeswalker — Dovin — mythic
+1: Until end of turn, whenever a creature you control deals combat damage to a player, put a loyalty counter on Dovin.
−1: Create a 1/1 colorless Thopter artifact creature token with flying. You gain 1 life.
−7: Look at the top ten cards of your library. Put three of them into your hand and the rest on the bottom of your library in a random order.

## Butch DeLoria, Tunnel Snake
{1}{B} — Legendary Creature — Human Rogue — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Tunnel Snakes Rule! — Whenever Butch DeLoria attacks, it gets +1/+1 until end of turn for each other Rogue and/or Snake you control.
{1}{B}: Put a menace counter on another target creature. It becomes a Rogue in addition to its other types.

## Pollen Remedy
{W} — Instant — common
Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
Prevent the next 3 damage that would be dealt this turn to any number of targets, divided as you choose. If this spell was kicked, prevent the next 6 damage this way instead.

## Body Double
{4}{U} — Creature — Shapeshifter — 0/0 — uncommon
You may have this creature enter as a copy of any creature card in a graveyard.

## Grave Servitude
{1}{B} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
Enchanted creature gets +3/-1 and is black.

## Misfortune
{1}{B}{R}{G} — Sorcery — rare
An opponent chooses one —
• You put a +1/+1 counter on each creature you control and gain 4 life.
• You put a -1/-1 counter on each creature that player controls and Misfortune deals 4 damage to that player.

## Mephidross Vampire
{4}{B}{B} — Creature — Vampire — 3/4 — rare
Flying
Each creature you control is a Vampire in addition to its other creature types and has "Whenever this creature deals damage to a creature, put a +1/+1 counter on this creature."

## Dungeon Geists
{2}{U}{U} — Creature — Spirit — 3/3 — rare
Flying
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's untap step for as long as you control this creature.

## Call to the Feast
{2}{W}{B} — Sorcery — common
Create three 1/1 white Vampire creature tokens with lifelink.

## Kilo, Apogee Mind
{U}{R}{W} — Legendary Artifact Creature — Robot Artificer — 3/3 — mythic
Haste
Whenever Kilo becomes tapped, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Blood Funnel
{1}{B} — Enchantment — rare
Noncreature spells you cast cost {2} less to cast.
Whenever you cast a noncreature spell, counter that spell unless you sacrifice a creature.

## Blessings of Nature
{4}{G} — Sorcery — uncommon
Distribute four +1/+1 counters among any number of target creatures.
Miracle {G} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Staff of Titania
{2} — Artifact — Equipment — rare
Equipped creature gets +X/+X, where X is the number of Forests you control.
Whenever equipped creature attacks, create a 1/1 green Forest Dryad land creature token. (It's affected by summoning sickness.)
Equip {3}

## Void Mirror
{2} — Artifact — rare
Whenever a player casts a spell, if no colored mana was spent to cast it, counter that spell.

## Ixalli's Diviner
{1}{G} — Creature — Human Druid — 0/3 — common
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Loxodon Stalwart
{3}{W}{W} — Creature — Elephant Soldier — 3/3 — uncommon
Vigilance
{W}: This creature gets +0/+1 until end of turn.

## Shifting Wall
{X} — Artifact Creature — Wall — 0/0 — uncommon
Defender (This creature can't attack.)
This creature enters with X +1/+1 counters on it.

## Nissa Revane
{2}{G}{G} — Legendary Planeswalker — Nissa — mythic
+1: Search your library for a card named Nissa's Chosen, put it onto the battlefield, then shuffle.
+1: You gain 2 life for each Elf you control.
−7: Search your library for any number of Elf creature cards, put them onto the battlefield, then shuffle.

## Code of Constraint
{2}{U} — Instant — uncommon
Target creature gets -4/-0 until end of turn.
Draw a card.
Addendum — If you cast this spell during your main phase, tap that creature and it doesn't untap during its controller's next untap step.

## Triskaidekaphobia
{3}{B} — Enchantment — uncommon
At the beginning of your upkeep, choose one —
• Each player with exactly 13 life loses the game, then each player gains 1 life.
• Each player with exactly 13 life loses the game, then each player loses 1 life.

## Zombie Cannibal
{B} — Creature — Zombie — 1/1 — common
Whenever this creature deals combat damage to a player, you may exile target card from that player's graveyard.

## Zagras, Thief of Heartbeats
{4}{B}{R} — Legendary Creature — Vampire Rogue — 4/4 — rare
This spell costs {1} less to cast for each creature in your party.
Flying, deathtouch, haste
Other creatures you control have deathtouch.
Whenever a creature you control deals combat damage to a planeswalker, destroy that planeswalker.

## Revel in Riches
{4}{B} — Enchantment — rare
Whenever a creature an opponent controls dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
At the beginning of your upkeep, if you control ten or more Treasures, you win the game.

## Banquet Guests
{X}{G}{W} — Creature — Halfling Citizen — 0/0 — rare
Affinity for Foods (This spell costs {1} less to cast for each Food you control.)
Trample
This creature enters with twice X +1/+1 counters on it.
{2}, Sacrifice a Food: This creature gains indestructible until end of turn.

## Boon of the Spirit Realm
{3}{W}{W} — Enchantment — rare
Constellation — Whenever this enchantment or another enchantment you control enters, put a blessing counter on this enchantment.
Creatures you control get +1/+1 for each blessing counter on this enchantment.

## Homestead Courage
{W} — Sorcery — common
Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Spectral Steel
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2.
{1}{W}, Exile this card from your graveyard: Return another target Aura or Equipment card from your graveyard to your hand.

## Festive Funeral
{4}{B} — Instant — common
Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.

## Skinrender
{2}{B}{B} — Creature — Phyrexian Zombie — 3/3 — uncommon
When this creature enters, put three -1/-1 counters on target creature.

## Stridehangar Automaton
{3} — Artifact Creature — Construct — 1/4 — rare
Thopters you control get +1/+1.
If one or more artifact tokens would be created under your control, those tokens plus an additional 1/1 colorless Thopter artifact creature token with flying are created instead.

## Nocturnal Hunger
{2}{B} — Instant — common
Gift a Food (You may promise an opponent a gift as you cast this spell. If you do, they create a Food token before its other effects. It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Destroy target creature. If the gift wasn't promised, you lose 2 life.

## Hurr Jackal
{R} — Creature — Jackal — 1/1 — rare
{T}: Target creature can't be regenerated this turn.

## Legion's Landing // Adanto, the First Fort
{W} — Legendary Enchantment // Legendary Land — rare
When Legion's Landing enters, create a 1/1 white Vampire creature token with lifelink.
When you attack with three or more creatures, transform Legion's Landing. // (Transforms from Legion's Landing.)
{T}: Add {W}.
{2}{W}, {T}: Create a 1/1 white Vampire creature token with lifelink.

## Spell Stutter
{1}{U} — Instant — common
Counter target spell unless its controller pays {2} plus an additional {1} for each Faerie you control.

## Charnel Serenade
{4}{B}{B} — Sorcery — rare
Surveil 3, then return a creature card from your graveyard to the battlefield with a finality counter on it. Exile Charnel Serenade with three time counters on it.
Suspend 3—{2}{B} (Rather than cast this card from your hand, you may pay {2}{B} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Expedition Diviner
{3}{U} — Creature — Merfolk Wizard — 3/2 — common
Flying
As long as you control another Wizard, this creature has "When this creature dies, draw a card."

## Sanguine Guard
{1}{B}{B} — Creature — Phyrexian Zombie Knight — 2/2 — uncommon
First strike
{1}{B}: Regenerate this creature.

## Gallows at Willow Hill
{3} — Artifact — rare
{3}, {T}, Tap three untapped Humans you control: Destroy target creature. Its controller creates a 1/1 white Spirit creature token with flying.

## Kagemaro, First to Suffer
{3}{B}{B} — Legendary Creature — Demon Spirit — */* — rare
Kagemaro's power and toughness are each equal to the number of cards in your hand.
{B}, Sacrifice Kagemaro: All creatures get -X/-X until end of turn, where X is the number of cards in your hand.

## Rank Rat
{1}{B} — Creature — Zombie Rat — 1/1 — common
When this creature enters, each opponent discards a card.

## Captain's Claws
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+0.
Whenever equipped creature attacks, create a 1/1 white Kor Ally creature token that's tapped and attacking.
Equip {1}

## The Chain Veil
{4} — Legendary Artifact — mythic
At the beginning of your end step, if you didn't activate a loyalty ability of a planeswalker this turn, you lose 2 life.
{4}, {T}: For each planeswalker you control, you may activate one of its loyalty abilities once this turn as though none of its loyalty abilities have been activated this turn.

## Fang Dragon // Forktail Sweep
{5}{R}{R} // {1}{R} — Creature — Dragon // Sorcery — Adventure — 6/3 — common
Flying // Forktail Sweep deals 1 damage to each creature you don't control. (Then exile this card. You may cast the creature later from exile.)

## Woodcutter's Grit
{2}{G} — Instant — common
Target creature you control gets +3/+3 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Unnatural Predation
{G} — Instant — common
Target creature gets +1/+1 and gains trample until end of turn.

## Gossip's Talent
{1}{U} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
Whenever a creature you control enters, surveil 1.
{1}{U}: Level 2
Whenever you attack, target attacking creature with power 3 or less can't be blocked this turn.
{3}{U}: Level 3
Whenever a creature you control deals combat damage to a player, you may exile it, then return it to the battlefield under its owner's control.

## Bereaved Survivor // Dauntless Avenger
{2}{W} — Creature — Human Peasant // Creature — Human Soldier — 2/1 — uncommon
When another creature you control dies, transform this creature. // Whenever this creature attacks, return target creature card with mana value 2 or less from your graveyard to the battlefield tapped and attacking.

## Petrified Field
(no cost) — Land — rare
{T}: Add {C}.
{T}, Sacrifice this land: Return target land card from your graveyard to your hand.

## Glorious Gale
{1}{U} — Instant — common
Counter target creature spell. If it was a legendary spell, the Ring tempts you.

## Sifter of Skulls
{3}{B} — Creature — Eldrazi — 4/3 — rare
Devoid (This card has no color.)
Whenever another nontoken creature you control dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

## Uncivil Unrest
{4}{R} — Enchantment — rare
Nontoken creatures you control have riot. (They enter with your choice of a +1/+1 counter or haste.)
If a creature you control with a +1/+1 counter on it would deal damage to a permanent or player, it deals double that damage instead.

## Kinsbaile Courier
{2}{W} — Creature — Kithkin Soldier — 2/1 — common
When this creature enters, put a +1/+1 counter on target creature.
Encore {2}{W} ({2}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Tribal Forcemage
{1}{G} — Creature — Elf Wizard — 1/1 — rare
Morph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, creatures of the creature type of your choice get +2/+2 and gain trample until end of turn.

## Repel Intruders
{3}{W/U} — Instant — uncommon
Create two 1/1 white Kithkin Soldier creature tokens if {W} was spent to cast this spell. Counter up to one target creature spell if {U} was spent to cast this spell. (Do both if {W}{U} was spent.)

## Belligerent Hatchling
{3}{R/W} — Creature — Elemental — 6/6 — uncommon
First strike
This creature enters with four -1/-1 counters on it.
Whenever you cast a red spell, remove a -1/-1 counter from this creature.
Whenever you cast a white spell, remove a -1/-1 counter from this creature.

## Beast Attack
{2}{G}{G}{G} — Instant — uncommon
Create a 4/4 green Beast creature token.
Flashback {2}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Perimeter Enforcer
{1}{W} — Creature — Human Detective — 1/1 — uncommon
Flying, lifelink
Whenever another Detective you control enters and whenever a Detective you control is turned face up, this creature gets +1/+1 until end of turn.

## Odric, Lunarch Marshal
{3}{W} — Legendary Creature — Human Soldier — 3/3 — rare
At the beginning of each combat, creatures you control gain first strike until end of turn if a creature you control has first strike. The same is true for flying, deathtouch, double strike, haste, hexproof, indestructible, lifelink, menace, reach, skulk, trample, and vigilance.

## Second Guess
{1}{U} — Instant — uncommon
Counter target spell that's the second spell cast this turn.

## Transcendent Envoy
{1}{W} — Enchantment Creature — Griffin — 1/2 — common
Flying
Aura spells you cast cost {1} less to cast.

## Krang, the All-Powerful
{4}{U} — Legendary Artifact Creature — Utrom Robot — 3/3 — rare
If a player drawing a card causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Whenever a player draws their second card each turn, put a +1/+1 counter on Krang.

## Baxter Stockman
{3}{U}{R} — Legendary Creature — Human Scientist — 3/3 — uncommon
When Baxter Stockman enters, create a 1/1 colorless Robot artifact creature token.
At the beginning of combat on your turn, target artifact creature you control gets +3/+0 and gains first strike and vigilance until end of turn.

## Marrow-Gnawer
{3}{B}{B} — Legendary Creature — Rat Rogue — 2/3 — rare
All Rats have fear.
{T}, Sacrifice a Rat: Create X 1/1 black Rat creature tokens, where X is the number of Rats you control.

## Fleeting Memories
{2}{U} — Enchantment — uncommon
When this enchantment enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, target player mills three cards.

## Helm of the Ghastlord
{3}{U/B} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is blue, it gets +1/+1 and has "Whenever this creature deals damage to an opponent, draw a card."
As long as enchanted creature is black, it gets +1/+1 and has "Whenever this creature deals damage to an opponent, that player discards a card."

## Chrome Host Seedshark
{2}{U} — Creature — Phyrexian Shark — 2/4 — rare
Flying
Whenever you cast a noncreature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Apothecary Geist
{3}{W} — Creature — Spirit — 2/3 — common
Flying
When this creature enters, if you control another Spirit, you gain 3 life.

## Dusk // Dawn
{2}{W}{W} // {3}{W}{W} — Sorcery // Sorcery — rare
Destroy all creatures with power 3 or greater. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Return all creature cards with power 2 or less from your graveyard to your hand.

## Powerful Broker
{2}{G} — Creature — Human Villain — 3/3 — common
{T}: For each kind of counter on target permanent or player, give that permanent or player another counter of that kind. Activate only as a sorcery.

## Sally Pride, Lioness Leader
{3}{W}{W} — Legendary Creature — Cat Mutant Rebel — 2/4 — rare
When Sally Pride enters, create X 2/2 red Mutant creature tokens, where X is the number of nontoken creatures you control.
Whenever Sally Pride attacks, put a +1/+1 counter on each creature you control.

## Dragon's Presence
{2}{W} — Instant — common
Dragon's Presence deals 5 damage to target attacking or blocking creature.

## Huatli's Final Strike
{2}{G} — Instant — common
Target creature you control gets +1/+0 until end of turn. It deals damage equal to its power to target creature an opponent controls.

## Qarsi Deceiver
{1}{U} — Creature — Snake Wizard — 0/4 — uncommon
{T}: Add {C}. Spend this mana only to cast a face-down creature spell, pay a mana cost to turn a manifested creature face up, or pay a morph cost. (A megamorph cost is a morph cost.)

## Rescue, Pepper Potts
{1}{U} — Legendary Artifact Creature — Human Hero — 2/1 — uncommon
Flash
Flying
When Rescue enters, return up to one other target artifact or creature you control to its owner's hand. If it was an artifact, put a +1/+1 counter on Rescue.

## Ghostly Touch
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever this creature attacks, you may tap or untap target permanent."

## Lunar Rejection
{1}{U} — Instant — uncommon
Cleave {3}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Return target [Wolf or Werewolf] creature to its owner's hand.
Draw a card.

## Vicious Clown
{2}{R} — Creature — Human Clown — 2/3 — common
Whenever another creature you control with power 2 or less enters, this creature gets +2/+0 until end of turn.

## Shredder's Revenge
{2}{B} — Sorcery — common
Choose one —
• Target player discards two cards.
• Target player draws two cards and loses 2 life.
