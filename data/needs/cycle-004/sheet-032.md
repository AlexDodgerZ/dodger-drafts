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

## Magic Missile
{1}{R}{R} — Sorcery — uncommon
This spell can't be countered.
Magic Missile deals 3 damage divided as you choose among one, two, or three targets.

## Refresh
{2}{G} — Instant — common
Regenerate target creature.
Draw a card.

## Shalai and Hallar
{1}{R}{G}{W} — Legendary Creature — Angel Elf — 3/3 — mythic
Flying, vigilance
Whenever one or more +1/+1 counters are put on a creature you control, Shalai and Hallar deals that much damage to target opponent.

## Tormentor Exarch
{3}{R} — Creature — Phyrexian Cleric — 2/2 — uncommon
When this creature enters, choose one —
• Target creature gets +2/+0 until end of turn.
• Target creature gets -0/-2 until end of turn.

## Professor's Warning
{B} — Instant — common
Choose one —
• Put a +1/+1 counter on target creature.
• Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Flickerform
{1}{W} — Enchantment — Aura — rare
Enchant creature
{2}{W}{W}: Exile enchanted creature and all Auras attached to it. At the beginning of the next end step, return that card to the battlefield under its owner's control. If you do, return the other cards exiled this way to the battlefield under their owners' control attached to that creature.

## Chimeric Coils
{1} — Artifact — uncommon
{X}{1}: This artifact becomes an X/X Construct artifact creature. Sacrifice it at the beginning of the next end step.

## Bladed Bracers
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
As long as equipped creature is a Human or an Angel, it has vigilance.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Fear of Sleep Paralysis
{5}{U} — Enchantment Creature — Nightmare — 6/6 — rare
Flying
Eerie — Whenever this creature or another enchantment you control enters and whenever you fully unlock a Room, tap up to one target creature and put a stun counter on it.
Stun counters can't be removed from permanents your opponents control. (They won't untap if they have stun counters.)

## Bubble Smuggler
{1}{U} — Creature — Octopus Fish — 2/1 — common
Disguise {5}{U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
As this creature is turned face up, put four +1/+1 counters on it.

## Saheeli's Artistry
{4}{U}{U} — Sorcery — rare
Choose one or both —
• Create a token that's a copy of target artifact.
• Create a token that's a copy of target creature, except it's an artifact in addition to its other types.

## Tourach, Dread Cantor
{1}{B} — Legendary Creature — Human Cleric — 2/1 — mythic
Kicker {B}{B} (You may pay an additional {B}{B} as you cast this spell.)
Protection from white
Whenever an opponent discards a card, put a +1/+1 counter on Tourach.
When Tourach enters, if it was kicked, target opponent discards two cards at random.

## Desolation of Smaug
{2}{R}{R} — Sorcery — rare
Desolation of Smaug deals 3 damage to each non-Dragon creature.
Add four mana in any combination of colors. Spend this mana only to cast Dragon spells.

## Kavu Chameleon
{3}{G}{G} — Creature — Kavu — 4/4 — uncommon
This spell can't be countered.
{G}: This creature becomes the color of your choice until end of turn.

## Sterling Keykeeper
{1}{W} — Creature — Human Mercenary — 2/2 — common
{2}, {T}: Tap target non-Mount creature.

## Qarsi Sadist
{1}{B} — Creature — Human Cleric — 1/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target opponent loses 2 life and you gain 2 life.

## Catastrophe
{4}{W}{W} — Sorcery — rare
Destroy all lands or all creatures. Creatures destroyed this way can't be regenerated.

## Otherworldly Escort
{3}{W} — Creature — Human Detective — 4/3 — rare
Flash
When this creature dies, if it's not a Spirit, return it to the battlefield under its owner's control with four charge counters on it. It's a Spirit Detective. (It's no longer a Human.)
{1}{W}, {T}, Remove a charge counter from this creature: Destroy target creature that dealt damage to you this turn.

## Laughing Jasper Flint
{1}{B}{R} — Legendary Creature — Lizard Rogue — 4/3 — rare
Creatures you control but don't own are Mercenaries in addition to their other types.
At the beginning of your upkeep, exile the top X cards of target opponent's library, where X is the number of outlaws you control. Until end of turn, you may cast spells from among those cards, and mana of any type can be spent to cast those spells.

## Kefnet's Last Word
{2}{U}{U} — Sorcery — rare
Gain control of target artifact, creature, or enchantment. Lands you control don't untap during your next untap step.

## Goblin Maskmaker
{R} — Creature — Goblin Citizen — 1/2 — common
Whenever this creature attacks, face-down spells you cast this turn cost {1} less to cast.

## Fa'adiyah Seer
{1}{G} — Creature — Human Shaman — 1/1 — common
{T}: Draw a card and reveal it. If it isn't a land card, discard it.

## Centaur Veteran
{5}{G} — Creature — Centaur — 3/3 — common
Trample
{G}, Discard a card: Regenerate this creature.

## Transcendent Dragon
{4}{U}{U} — Creature — Dragon — 4/3 — rare
Flash
Flying
When this creature enters, if you cast it, counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard, then you may cast it without paying its mana cost.

## Penumbra Wurm
{5}{G}{G} — Creature — Wurm — 6/6 — uncommon
Trample
When this creature dies, create a 6/6 black Wurm creature token with trample.

## Terminus
{4}{W}{W} — Sorcery — rare
Put all creatures on the bottom of their owners' libraries.
Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Sleep-Cursed Faerie
{U} — Creature — Faerie Wizard — 3/3 — rare
Flying, ward {2}
This creature enters tapped with three stun counters on it. (If it would become untapped, remove a stun counter from it instead.)
{1}{U}: Untap this creature.

## Undead Slayer
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
{W}, {T}: Exile target Skeleton, Vampire, or Zombie.

## Door to Nothingness
{5} — Artifact — rare
This artifact enters tapped.
{W}{W}{U}{U}{B}{B}{R}{R}{G}{G}, {T}, Sacrifice this artifact: Target player loses the game.

## Golgari Keyrune
{3} — Artifact — uncommon
{T}: Add {B} or {G}.
{B}{G}: This artifact becomes a 2/2 black and green Insect artifact creature with deathtouch until end of turn.

## Yurlok of Scorch Thrash
{1}{B}{R}{G} — Legendary Creature — Lizard Shaman — 4/4 — rare
Vigilance
A player losing unspent mana causes that player to lose that much life.
{1}, {T}: Each player adds {B}{R}{G}.

## Broodcaller Scourge
{5}{G}{G} — Creature — Dragon — 5/7 — rare
Flying
Whenever one or more Dragons you control deal combat damage to a player, you may put a permanent card with mana value less than or equal to that damage from your hand onto the battlefield.

## Erebos's Intervention
{X}{B} — Instant — rare
Choose one —
• Target creature gets -X/-X until end of turn. You gain X life.
• Exile up to twice X target cards from graveyards.

## Viashino Skeleton
{3}{R} — Creature — Lizard Skeleton — 2/1 — common
{1}{B}, Discard a card: Regenerate this creature.

## Spider-UK
{3}{W} — Legendary Creature — Spider Human Hero — 3/4 — uncommon
Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.)
At the beginning of your end step, if two or more creatures entered the battlefield under your control this turn, you draw a card and gain 2 life.

## Obzedat, Ghost Council
{1}{W}{W}{B}{B} — Legendary Creature — Spirit Advisor — 5/5 — rare
When Obzedat enters, target opponent loses 2 life and you gain 2 life.
At the beginning of your end step, you may exile Obzedat. If you do, return it to the battlefield under its owner's control at the beginning of your next upkeep. It gains haste.

## Dark Ritual
{B} — Instant — uncommon
Add {B}{B}{B}.

## Gray and Adira, Forever Joined
{2}{U/R}{U/R} — Legendary Creature — Trill Human Officer — 2/3 — uncommon
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a token that's a copy of target creature you control, except it isn't legendary. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Cabal Inquisitor
{1}{B} — Creature — Human Minion — 1/1 — common
Threshold — {1}{B}, {T}, Exile two cards from your graveyard: Target player discards a card. Activate only as a sorcery and only if there are seven or more cards in your graveyard.

## Acquisitions Expert
{1}{B} — Creature — Human Rogue — 1/2 — uncommon
When this creature enters, target opponent reveals a number of cards from their hand equal to the number of creatures in your party. You choose one of those cards. That player discards that card. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Conspiracy Unraveler
{5}{U}{U} — Creature — Sphinx Detective — 6/6 — mythic
Flying
You may collect evidence 10 rather than pay the mana cost for spells you cast. (To collect evidence 10, exile cards with total mana value 10 or greater from your graveyard.)

## Surging Aether
{3}{U} — Instant — common
Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)
Return target permanent to its owner's hand.

## Avizoa
{3}{U} — Creature — Jellyfish — 2/2 — rare
Flying
{0}: This creature gets +2/+2 until end of turn. You skip your next untap step. Activate only once each turn.

## Waterspout Djinn
{2}{U}{U} — Creature — Djinn — 4/4 — uncommon
Flying
At the beginning of your upkeep, sacrifice this creature unless you return an untapped Island you control to its owner's hand.

## Pipsqueak, Rebel Strongarm
{2}{W} — Legendary Creature — Human Rebel Ally — 4/4 — uncommon
Pipsqueak can't attack alone unless he has a +1/+1 counter on him.

## Bontu's Last Reckoning
{1}{B}{B} — Sorcery — rare
Destroy all creatures. Lands you control don't untap during your next untap step.

## Shisato, Whispering Hunter
{3}{G} — Legendary Creature — Snake Warrior — 2/2 — rare
At the beginning of your upkeep, sacrifice a Snake.
Whenever Shisato deals combat damage to a player, that player skips their next untap step.

## Disorder in the Court
{X}{W}{U} — Instant — rare
Exile X target creatures, then investigate X times. Return the exiled cards to the battlefield tapped under their owners' control at the beginning of the next end step. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Silver Raven
{U} — Artifact Creature — Bird — 1/1 — common
Flying
When this creature enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Naban, Dean of Iteration
{1}{U} — Legendary Creature — Human Wizard — 2/1 — rare
If a Wizard you control entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Meatsqueak, Hoard Lord
{2}{G} — Legendary Creature — Squirrel — 2/3 — rare
Whenever another creature dies, create a Food token. This ability triggers only once each turn. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
For every seven Foods you control, Squirrels you control get +3/+3.

## Keiga, the Tide Star
{5}{U} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying
When Keiga dies, gain control of target creature.

## Dauthi Voidwalker
{B}{B} — Creature — Dauthi Rogue — 3/2 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
If a card would be put into an opponent's graveyard from anywhere, instead exile it with a void counter on it.
{T}, Sacrifice this creature: Choose an exiled card an opponent owns with a void counter on it. You may play it this turn without paying its mana cost.

## Huatli, Warrior Poet
{3}{R}{W} — Legendary Planeswalker — Huatli — mythic
+2: You gain life equal to the greatest power among creatures you control.
0: Create a 3/3 green Dinosaur creature token with trample.
−X: Huatli deals X damage divided as you choose among any number of target creatures. Creatures dealt damage this way can't block this turn.

## Slaying Fire
{2}{R} — Instant — uncommon
Slaying Fire deals 3 damage to any target.
Adamant — If at least three red mana was spent to cast this spell, it deals 4 damage instead.

## Traveler's Amulet
{1} — Artifact — common
{1}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Soulsworn Spirit
{3}{U} — Creature — Spirit — 2/1 — uncommon
This creature can't be blocked.
When this creature enters, detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)

## Kaya, Spirits' Justice
{2}{W}{B} — Legendary Planeswalker — Kaya — mythic
Whenever one or more creatures you control and/or creature cards in your graveyard are put into exile, you may choose a creature card from among them. Until end of turn, target token you control becomes a copy of it, except it has flying.
+2: Surveil 2, then exile a card from a graveyard.
+1: Create a 1/1 white and black Spirit creature token with flying.
−2: Exile target creature you control. For each other player, exile up to one target creature that player controls.

## Waste Management
{2}{B} — Instant — rare
Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
Exile up to two target cards from a single graveyard. If this spell was kicked, instead exile target player's graveyard. Create a 2/2 black Rogue creature token for each creature card exiled this way.

## Gruul Locket
{3} — Artifact — common
{T}: Add {R} or {G}.
{R/G}{R/G}{R/G}{R/G}, {T}, Sacrifice this artifact: Draw two cards.

## Gossamer Chains
{W}{W} — Enchantment — common
Return this enchantment to its owner's hand: Prevent all combat damage that would be dealt by target unblocked creature this turn.

## Urza's Tome
{2} — Artifact — Book — uncommon
{3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

## Personal Tutor
{U} — Sorcery — rare
Search your library for a sorcery card, reveal it, then shuffle and put that card on top.

## Necrogoyf
{3}{B}{B} — Creature — Lhurgoyf — */4 — rare
Necrogoyf's power is equal to the number of creature cards in all graveyards.
At the beginning of each player's upkeep, that player discards a card.
Madness {1}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Reclaim
{G} — Instant — common
Put target card from your graveyard on top of your library.

## Swordsman, Sharp Scoundrel
{1}{B} — Legendary Creature — Human Hero Villain — 2/2 — uncommon
Whenever another Villain you control enters, attach up to one target Equipment you control to target creature you control.
Whenever an equipped creature you control attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Mockingbird, Bobbi Morse
{3}{W} — Legendary Creature — Human Hero — 3/3 — common
Whenever Mockingbird is dealt damage, put a +1/+1 counter on her. (She must survive the damage to get the counter.)

## Orochi Hatchery
{X}{X} — Artifact — rare
This artifact enters with X charge counters on it.
{5}, {T}: Create a 1/1 green Snake creature token for each charge counter on this artifact.

## Carrionette
{1}{B} — Creature — Skeleton — 1/1 — rare
{2}{B}{B}: Exile this card and target creature unless that creature's controller pays {2}. Activate only if this card is in your graveyard.

## Kimoyo Beads
{4} — Artifact — rare
At the beginning of your end step, choose one that hasn't been chosen —
• AV Bead — Draw a card.
• Communication Bead — Create two 1/1 white Soldier creature tokens.
• Prime Bead — You gain 3 life. Exile this artifact, then return it to the battlefield under its owner's control.

## Shrieking Grotesque
{2}{W} — Creature — Gargoyle — 2/1 — common
Flying
When this creature enters, if {B} was spent to cast it, target player discards a card.

## Aerial Maneuver
{1}{W} — Instant — common
Target creature gets +1/+1 and gains flying and first strike until end of turn.

## Veteran's Reflexes
{W} — Instant — common
Target creature gets +1/+1 until end of turn. Untap that creature.

## Warlord's Fury
{R} — Sorcery — common
Creatures you control gain first strike until end of turn.
Draw a card.

## Nut Collector
{5}{G} — Creature — Human Druid — 1/1 — mythic
At the beginning of your upkeep, you may create a 1/1 green Squirrel creature token.
Threshold — All Squirrels get +2/+2 as long as there are seven or more cards in your graveyard.

## Warchanter of Mogis
{3}{B}{B} — Creature — Minotaur Shaman — 3/3 — common
Inspired — Whenever this creature becomes untapped, target creature you control gains intimidate until end of turn. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Wardens of the Cycle
{1}{B}{G}{G} — Creature — Elf Warlock — 3/4 — uncommon
Morbid — At the beginning of your end step, if a creature died this turn, choose one —
• You gain 2 life.
• You draw a card and you lose 1 life.

## Colossal Might
{R}{G} — Instant — common
Target creature gets +4/+2 and gains trample until end of turn.

## Luck Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

## Mistform Ultimus
{3}{U} — Legendary Creature — Illusion — 3/3 — special
Mistform Ultimus is every creature type (even if this card isn't on the battlefield).

## Etherium Sculptor
{1}{U} — Artifact Creature — Vedalken Artificer — 1/2 — common
Artifact spells you cast cost {1} less to cast.

## Emperor Mihail II
{1}{U}{U} — Legendary Creature — Merfolk Noble — 3/3 — rare
You may look at the top card of your library any time.
You may cast Merfolk spells from the top of your library.
Whenever you cast a Merfolk spell, you may pay {1}. If you do, create a 1/1 blue Merfolk creature token.

## Urgent Necropsy
{2}{B}{G} — Instant — mythic
As an additional cost to cast this spell, collect evidence X, where X is the total mana value of the permanents this spell targets.
Destroy up to one target artifact, up to one target creature, up to one target enchantment, and up to one target planeswalker.

## Poison the Cup
{1}{B}{B} — Instant — uncommon
Destroy target creature. If this spell was foretold, scry 2.
Foretell {1}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Wurmweaver Coil
{4}{G}{G} — Enchantment — Aura — uncommon
Enchant green creature
Enchanted creature gets +6/+6.
{G}{G}{G}, Sacrifice this Aura: Create a 6/6 green Wurm creature token.

## Benalish Lancer
{2}{W} — Creature — Human Knight — 2/2 — common
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it and with first strike.

## Bloodshed Fever
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature attacks each combat if able.

## Mindwrack Liege
{3}{U/R}{U/R}{U/R} — Creature — Horror — 4/4 — rare
Other blue creatures you control get +1/+1.
Other red creatures you control get +1/+1.
{U/R}{U/R}{U/R}{U/R}: You may put a blue or red creature card from your hand onto the battlefield.

## Altered Ego
{X}{2}{G}{U} — Creature — Shapeshifter — 0/0 — rare
This spell can't be countered.
You may have this creature enter as a copy of any creature on the battlefield, except it enters with X additional +1/+1 counters on it.

## Jem Lightfoote, Sky Explorer
{2}{W}{U} — Legendary Creature — Human Scout — 3/3 — uncommon
Flying, vigilance
At the beginning of your end step, if you haven't cast a spell from your hand this turn, draw a card.

## Vivien, Nature's Avenger
{4}{G}{G} — Legendary Planeswalker — Vivien — mythic
+1: Put three +1/+1 counters on up to one target creature.
−1: Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.
−6: Target creature gets +10/+10 and gains trample until end of turn.

## Mossfire Egg
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Add {R}{G}. Draw a card. (Activate only as an instant.)

## Ore-Scale Guardian
{5}{R}{R} — Creature — Dragon — 4/4 — uncommon
This spell costs {1} less to cast for each land card in your graveyard.
Flying, haste

## Dark Triumph
{4}{B} — Instant — uncommon
If you control a Swamp, you may sacrifice a creature rather than pay this spell's mana cost.
Creatures you control get +2/+0 until end of turn.

## Read the Bones
{2}{B} — Sorcery — common
Scry 2, then draw two cards. You lose 2 life. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Reality Smasher
{4}{C} — Creature — Eldrazi — 5/5 — rare
({C} represents colorless mana.)
Trample, haste
Whenever this creature becomes the target of a spell an opponent controls, counter that spell unless its controller discards a card.

## Screeching Silcaw
{1}{U} — Creature — Bird — 1/2 — common
Flying
Metalcraft — Whenever this creature deals combat damage to a player, if you control three or more artifacts, that player mills four cards.

## Baxter, Fly in the Ointment
{3}{U} — Legendary Creature — Insect Mutant Scientist — 2/2 — rare
Whenever Baxter enters or attacks, each creature you control with a counter on it gains flying until end of turn.
Whenever you draw a card, put a +1/+1 counter on Baxter.

## Test of Faith
{1}{W} — Instant — common
Prevent the next 3 damage that would be dealt to target creature this turn. For each 1 damage prevented this way, put a +1/+1 counter on that creature.

## Torch the Tower
{R} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Torch the Tower deals 2 damage to target creature or planeswalker. If this spell was bargained, instead it deals 3 damage to that permanent and you scry 1.
If a permanent dealt damage by Torch the Tower would die this turn, exile it instead.

## Surly Badgersaur
{3}{R} — Creature — Badger Dinosaur — 3/3 — rare
Whenever you discard a creature card, put a +1/+1 counter on this creature.
Whenever you discard a land card, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever you discard a noncreature, nonland card, this creature fights up to one target creature you don't control.

## Soldier of the Pantheon
{W} — Creature — Human Soldier — 2/1 — rare
Protection from multicolored
Whenever an opponent casts a multicolored spell, you gain 1 life.

## Emptiness
{4}{W/B}{W/B} — Creature — Elemental Incarnation — 3/5 — mythic
When this creature enters, if {W}{W} was spent to cast it, return target creature card with mana value 3 or less from your graveyard to the battlefield.
When this creature enters, if {B}{B} was spent to cast it, put three -1/-1 counters on up to one target creature.
Evoke {W/B}{W/B}

## Hythonia the Cruel
{4}{B}{B} — Legendary Creature — Gorgon — 4/6 — mythic
Deathtouch
{6}{B}{B}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When Hythonia becomes monstrous, destroy all non-Gorgon creatures.

## Carmen, Cruel Skymarcher
{3}{W}{B} — Legendary Creature — Vampire Soldier — 2/2 — mythic
Flying
Whenever a player sacrifices a permanent, put a +1/+1 counter on Carmen and you gain 1 life.
Whenever Carmen attacks, return up to one target permanent card with mana value less than or equal to Carmen's power from your graveyard to the battlefield.

## Balance
{1}{W} — Sorcery — mythic
Each player chooses a number of lands they control equal to the number of lands controlled by the player who controls the fewest, then sacrifices the rest. Players discard cards and sacrifice creatures the same way.

## Liliana, Untouched by Death
{2}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Mill three cards. If at least one Zombie card is milled this way, each opponent loses 2 life and you gain 2 life.
−2: Target creature gets -X/-X until end of turn, where X is the number of Zombies you control.
−3: You may cast Zombie spells from your graveyard this turn.

## Make an Example
{3}{B} — Sorcery — rare
Each opponent separates the creatures they control into two piles. For each opponent, you choose one of their piles. Each opponent sacrifices the creatures in their chosen pile. (Piles can be empty.)

## Goblin Researcher
{3}{R} — Creature — Goblin Wizard — 3/3 — common
When this creature enters, exile the top card of your library. During any turn you attacked with this creature, you may play that card.

## Lantern Spirit
{2}{U} — Creature — Spirit — 2/1 — uncommon
Flying
{U}: Return this creature to its owner's hand.

## Leaden Fists
{2}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +3/+3 and doesn't untap during its controller's untap step.

## Planar Atlas
{2} — Artifact — uncommon
This artifact enters tapped.
When this artifact enters, you may look at the top four cards of your library. If you do, reveal up to one land card from among them, then put that card on top of your library and the rest on the bottom in a random order.
{T}: Add {C}.

## Aurora Griffin
{3}{W} — Creature — Griffin — 2/2 — common
Flying
{W}: Target permanent becomes white until end of turn.

## Elder Arthur Maxson
{1}{W}{B} — Legendary Creature — Human Knight — 4/2 — rare
Creature tokens you control have training. (Whenever a creature token you control attacks with another creature with greater power, put a +1/+1 counter on that token.)
Blind Betrayal — Sacrifice another creature: Elder Arthur Maxson gains indestructible until end of turn.

## Hyperion, Supreme Hero
{4}{W}{W}{W} — Legendary Creature — Eternal Hero — 7/7 — mythic
Flash
Flying
If a source would deal damage to you or a Hero you control, prevent all but 1 of that damage.

## Mirrodin Avenged
{B} — Instant — common
Destroy target creature that was dealt damage this turn.
Draw a card.

## Drogskol Cavalry
{5}{W}{W} — Creature — Spirit Knight — 4/4 — rare
Flying
Whenever another Spirit you control enters, you gain 2 life.
{3}{W}: Create a 1/1 white Spirit creature token with flying.

## High-Speed Hoverbike
{2} — Artifact — Vehicle — 2/2 — uncommon
Flash
Flying
When this Vehicle enters, tap up to one target creature.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Felling Blow
{2}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature an opponent controls.

## Rook Turret
{3}{U} — Artifact Creature — Construct — 3/3 — common
Flying
Whenever another artifact you control enters, you may draw a card. If you do, discard a card.

## Witness the Future
{2}{U} — Sorcery — uncommon
Target player shuffles up to four target cards from their graveyard into their library. You look at the top four cards of your library, then put one of those cards into your hand and the rest on the bottom of your library in a random order.

## Aetherspouts
{3}{U}{U} — Instant — rare
For each attacking creature, its owner puts it on their choice of the top or bottom of their library.

## Spinebiter
{4}{G}{G} — Creature — Phyrexian Beast — 3/4 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
You may have this creature assign its combat damage as though it weren't blocked.

## Peregrin Took
{2}{G} — Legendary Creature — Halfling Citizen — 2/3 — uncommon
If one or more tokens would be created under your control, those tokens plus an additional Food token are created instead. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Sacrifice three Foods: Draw a card.

## Sleeper's Robe
{U}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
Whenever enchanted creature deals combat damage to an opponent, you may draw a card.

## Boltwave
{R} — Sorcery — uncommon
Boltwave deals 3 damage to each opponent.

## Guardian of Cloverdell
{5}{G}{G} — Creature — Treefolk Shaman — 4/5 — uncommon
When this creature enters, create three 1/1 white Kithkin Soldier creature tokens.
{G}, Sacrifice a Kithkin: You gain 1 life.

## Phyresis Outbreak
{2}{B} — Sorcery — rare
Each opponent gets a poison counter. Then each creature your opponents control gets -1/-1 until end of turn for each poison counter its controller has.

## Moon-Vigil Adherents
{2}{G}{G} — Creature — Elf Druid — 0/0 — uncommon
Trample
This creature gets +1/+1 for each creature you control and each creature card in your graveyard.

## Everything Comes to Dust
{7}{W}{W}{W} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Exile all creatures except those that share a creature type with a creature that convoked this spell, all artifacts, and all enchantments.

## Mask of Avacyn
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+2 and has hexproof. (It can't be the target of spells or abilities your opponents control.)
Equip {3}

## Unholy Annex // Ritual Chamber
{2}{B} // {3}{B}{B} — Enchantment — Room // Enchantment — Room — rare
At the beginning of your end step, draw a card. If you control a Demon, each opponent loses 2 life and you gain 2 life. Otherwise, you lose 2 life.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, create a 6/6 black Demon creature token with flying.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Mirror Image
{2}{U} — Creature — Shapeshifter — 0/0 — uncommon
You may have this creature enter as a copy of a creature you control.

## Masterwork of Ingenuity
{1} — Artifact — Equipment — rare
You may have this Equipment enter as a copy of any Equipment on the battlefield.

## Call of the Wild
{2}{G}{G} — Enchantment — rare
{2}{G}{G}: Reveal the top card of your library. If it's a creature card, put it onto the battlefield. Otherwise, put it into your graveyard.

## Talisman of Creativity
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {U} or {R}. This artifact deals 1 damage to you.

## Skirk Commando
{1}{R}{R} — Creature — Goblin — 2/1 — common
Whenever this creature deals combat damage to a player, you may have it deal 2 damage to target creature that player controls.
Morph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Mindscour Dragon
{4}{U}{U} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever this creature deals combat damage to an opponent, target player mills four cards.

## Loyal Tutor
{W} — Instant — rare
Search your library for a planeswalker card, reveal it, then shuffle and put that card on top.

## Licia, Sanguine Tribune
{5}{R}{W}{B} — Legendary Creature — Vampire Soldier — 4/4 — mythic
This spell costs {1} less to cast for each 1 life you gained this turn.
First strike, lifelink
Pay 5 life: Put three +1/+1 counters on Licia. Activate only during your turn and only once each turn.

## Ezrim, Agency Chief
{1}{W}{W}{U}{U} — Legendary Creature — Archon Detective — 5/5 — rare
Flying
When Ezrim enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{1}, Sacrifice an artifact: Ezrim gains your choice of vigilance, lifelink, or hexproof until end of turn.

## Gaea's Will
(no cost) — Sorcery — rare
Suspend 4—{G}
Until end of turn, you may play lands and cast spells from your graveyard.
If a card would be put into your graveyard from anywhere this turn, exile that card instead.

## Loki, God of Lies
{1}{R}{R} — Legendary Creature — God Sorcerer Villain — 3/3 — rare
Whenever you cast a spell that targets only a single creature, gain control of that creature until end of turn. If it's your turn, untap that creature and it gains haste until end of turn.

## Alpha Deathclaw
{4}{B}{G} — Creature — Lizard Mutant — 6/6 — rare
Menace, trample
When this creature enters or becomes monstrous, destroy target permanent.
{5}{B}{G}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)

## Wretched Throng
{1}{U} — Creature — Zombie Horror — 2/1 — common
When this creature dies, you may search your library for a card named Wretched Throng, reveal it, put it into your hand, then shuffle.

## Fluttershy
{1}{G}{W} — Legendary Creature — Pegasus — 0/4 — mythic
Defender, flying
{1}, {T}: Put a +1/+1 counter on each creature with a tail target player controls. Stare down up to one target creature until end of turn. (It can't attack or block as long as you're looking directly at it.)

## Aetherborn Marauder
{3}{B} — Creature — Aetherborn Rogue — 2/2 — uncommon
Flying, lifelink
When this creature enters, move any number of +1/+1 counters from other permanents you control onto this creature.

## Slip Out the Back
{U} — Instant — uncommon
Put a +1/+1 counter on target creature. It phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)

## Honor Troll
{2}{G} — Creature — Troll Druid — 2/3 — uncommon
Vigilance
If you would gain life, you gain that much life plus 1 instead.
This creature gets +2/+1 as long as you have 25 or more life.

## Feldon's Cane
{1} — Artifact — uncommon
{T}, Exile this artifact: Shuffle your graveyard into your library.

## Glittering Frost
{2}{G} — Snow Enchantment — Aura — common
Enchant land
Enchanted land is snow.
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Chivalric Alliance
{1}{W} — Enchantment — rare
Whenever you attack with two or more creatures, draw a card.
{2}, Discard a card: Create a 2/2 white and blue Knight creature token with vigilance.

## Thriving Grubs
{1}{R} — Creature — Gremlin — 2/1 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Vengeful Townsfolk
{2}{W} — Creature — Human Citizen — 3/3 — common
Whenever one or more other creatures you control die, put a +1/+1 counter on this creature.

## The Balrog, Flame of Udûn
{3}{B}{R} — Legendary Creature — Avatar Demon — 7/7 — rare
Trample
When a legendary creature an opponent controls dies, put The Balrog on the bottom of its owner's library.

## Rootwater Alligator
{3}{G} — Creature — Crocodile — 3/2 — common
Sacrifice a Forest: Regenerate this creature.

## Scrying Glass
{2} — Artifact — rare
{3}, {T}: Choose a number greater than 0 and a color. Target opponent reveals their hand. If that opponent reveals exactly the chosen number of cards of the chosen color, you draw a card.

## Walk with the Ancestors
{4}{G} — Sorcery — common
Return up to one target permanent card from your graveyard to your hand. Discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Nomad Decoy
{2}{W} — Creature — Human Nomad — 1/2 — common
{W}, {T}: Tap target creature.
Threshold — {W}{W}, {T}: Tap two target creatures. Activate only if there are seven or more cards in your graveyard.

## Hero of the Dunes
{3}{W}{B} — Creature — Human Soldier — 3/2 — uncommon
When this creature enters, return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.
Creatures you control with mana value 3 or less get +1/+0.

## Apex Altisaur
{7}{G}{G} — Creature — Dinosaur — 10/10 — rare
When this creature enters, it fights up to one target creature you don't control.
Enrage — Whenever this creature is dealt damage, it fights up to one target creature you don't control.

## Pinnacle Starcage
{1}{W}{W} — Artifact — rare
When this artifact enters, exile all artifacts and creatures with mana value 2 or less until this artifact leaves the battlefield.
{6}{W}{W}: Put each card exiled with this artifact into its owner's graveyard, then create a 2/2 colorless Robot artifact creature token for each card put into a graveyard this way. Sacrifice this artifact.

## Valakut Awakening // Valakut Stoneforge
{2}{R} — Instant // Land — rare
Put any number of cards from your hand on the bottom of your library, then draw that many cards plus one. // This land enters tapped.
{T}: Add {R}.

## Insatiable Gorgers
{2}{R}{R} — Creature — Vampire Berserker — 5/3 — uncommon
This creature attacks each combat if able.
Madness {3}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mirage Mirror
{3} — Artifact — rare
{2}: This artifact becomes a copy of target artifact, creature, enchantment, or land until end of turn.

## Dina, Essence Brewer
{1}{B}{G} — Legendary Creature — Dryad Druid — 2/3 — mythic
Whenever you sacrifice a creature, draw a card. This ability triggers only once each turn.
{2}, {T}, Sacrifice another creature: You gain X life and put X +1/+1 counters on target creature you control, where X is the sacrificed creature's power.

## Iroh, Dragon of the West
{2}{R}{R} — Legendary Creature — Human Noble Ally — 4/4 — rare
Haste
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
At the beginning of combat on your turn, each creature you control with a counter on it gains firebending 2 until end of turn. (Whenever it attacks, add {R}{R}. This mana lasts until end of combat.)

## Kazuul Warlord
{4}{R} — Creature — Minotaur Warrior Ally — 3/3 — rare
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on each Ally creature you control.

## Tortoise Formation
{3}{U} — Instant — common
Creatures you control gain shroud until end of turn. (They can't be the targets of spells or abilities.)

## Brotherhood's End
{1}{R}{R} — Sorcery — rare
Choose one —
• Brotherhood's End deals 3 damage to each creature and each planeswalker.
• Destroy all artifacts with mana value 3 or less.

## Stand // Deliver
{W} // {2}{U} — Instant // Instant — uncommon
Prevent the next 2 damage that would be dealt to target creature this turn. // Return target permanent to its owner's hand.

## Griptide
{3}{U} — Instant — common
Put target creature on top of its owner's library.

## Mogis's Marauder
{2}{B} — Creature — Human Berserker — 2/2 — uncommon
When this creature enters, up to X target creatures each gain intimidate and haste until end of turn, where X is your devotion to black. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it. Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Dementia Bat
{4}{B} — Creature — Phyrexian Bat — 2/2 — common
Flying
{4}{B}, Sacrifice this creature: Target player discards two cards.

## Risen Executioner
{2}{B}{B} — Creature — Zombie Warrior — 4/3 — mythic
This creature can't block.
Other Zombie creatures you control get +1/+1.
You may cast this creature from your graveyard if you pay {1} more to cast it for each other creature card in your graveyard.

## Skylasher
{1}{G} — Creature — Insect — 2/2 — rare
Flash
This spell can't be countered.
Reach, protection from blue

## Worthy Knight
{1}{W} — Creature — Human Knight — 2/2 — rare
Whenever you cast a Knight spell, create a 1/1 white Human creature token.

## Aether Charge
{4}{R} — Enchantment — uncommon
Whenever a Beast you control enters, you may have it deal 4 damage to target opponent or planeswalker.

## Scotty, Chief Engineer
{3}{U} — Legendary Creature — Human Artificer — 3/4 — rare
Tap an untapped artifact you control: Target creature can't be blocked this turn.

## Otharri, Suns' Glory
{3}{R}{W} — Legendary Creature — Phoenix — 3/3 — mythic
Flying, lifelink, haste
Whenever Otharri attacks, you get an experience counter. Then create a 2/2 red Rebel creature token that's tapped and attacking for each experience counter you have.
{2}{R}{W}, Tap an untapped Rebel you control: Return this card from your graveyard to the battlefield tapped.

## Hermitic Nautilus
{1}{U} — Artifact Creature — Nautilus — 1/4 — uncommon
Vigilance
{1}{U}: This creature gets +3/-3 until end of turn.

## Looming Shade
{2}{B} — Creature — Shade — 1/1 — common
{B}: This creature gets +1/+1 until end of turn.

## Heap Doll
{1} — Artifact Creature — Scarecrow — 1/1 — uncommon
Sacrifice this creature: Exile target card from a graveyard.

## Herald of Hadar
{4}{B} — Creature — Human Warlock — 4/4 — common
Circle of Death — {5}{B}: Roll a d20.
1—9 | Each opponent loses 2 life.
10—19 | Each opponent loses 2 life and you gain 2 life.
20 | Each opponent loses 2 life and you gain 2 life. Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Sheltering Light
{W} — Instant — uncommon
Target creature gains indestructible until end of turn. Scry 1. (Damage and effects that say "destroy" don't destroy the creature.)

## Master of the Hunt
{2}{G}{G} — Creature — Human — 2/2 — rare
{2}{G}{G}: Create a 1/1 green Wolf creature token named Wolves of the Hunt. It has "bands with other creatures named Wolves of the Hunt." (Any creatures named Wolves of the Hunt can attack in a band as long as at least one has "bands with other creatures named Wolves of the Hunt." Bands are blocked as a group. If at least two creatures named Wolves of the Hunt you control, one of which has "bands with other creatures named Wolves of the Hunt," are blocking or being blocked by the same creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Esper Panorama
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic Plains, Island, or Swamp card, put it onto the battlefield tapped, then shuffle.

## Angelic Chorus
{3}{W}{W} — Enchantment — rare
Whenever a creature you control enters, you gain life equal to its toughness.

## Vile Deacon
{2}{B}{B} — Creature — Human Cleric — 2/2 — common
Whenever this creature attacks, it gets +X/+X until end of turn, where X is the number of Clerics on the battlefield.

## Primal Might
{X}{G} — Sorcery — rare
Target creature you control gets +X/+X until end of turn. Then it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

## Jolrael's Favor
{1}{G} — Enchantment — Aura — common
Flash
Enchant creature
{1}{G}: Regenerate enchanted creature.

## U.S.S. Reliant, From Hell's Heart
{2}{B}{B} — Legendary Artifact — Spacecraft — 4/3 — rare
Whenever U.S.S. Reliant enters or deals combat damage to a player, return target creature card with mana value 4 or less from your graveyard to the battlefield with a finality counter on it.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
10+ | Flying

## Elven Warhounds
{3}{G} — Creature — Dog — 2/2 — rare
Whenever this creature becomes blocked by a creature, put that creature on top of its owner's library.

## Leafcrown Dryad
{1}{G} — Enchantment Creature — Nymph Dryad — 2/2 — common
Bestow {3}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Reach
Enchanted creature gets +2/+2 and has reach.

## Chronosavant
{5}{W} — Creature — Giant — 5/5 — rare
{1}{W}: Return this card from your graveyard to the battlefield tapped. You skip your next turn.

## Dragon Blood
{3} — Artifact — uncommon
{3}, {T}: Put a +1/+1 counter on target creature.

## Akki Drillmaster
{2}{R} — Creature — Goblin Shaman — 2/2 — common
{T}: Target creature gains haste until end of turn.

## Outrider en-Kor
{2}{W} — Creature — Kor Rebel Knight — 2/2 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{0}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature you control instead.

## Felidar Umbra
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has lifelink.
{1}{W}: Attach this Aura to target creature you control.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Reduce to Ashes
{4}{R} — Sorcery — common
Reduce to Ashes deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Conduit of Storms // Conduit of Emrakul
{2}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 2/3 — common
Whenever this creature attacks, add {R} at the beginning of your next main phase this turn.
{3}{R}{R}: Transform this creature. // Whenever this creature attacks, add {C}{C} at the beginning of your next main phase this turn.

## Trouble in Pairs
{2}{W}{W} — Enchantment — rare
If an opponent would begin an extra turn, that player skips that turn instead.
Whenever an opponent attacks you with two or more creatures, draws their second card each turn, or casts their second spell each turn, you draw a card.

## Breach
{2}{B} — Instant — common
Target creature gets +2/+0 and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Razorfin Hunter
{U}{R} — Creature — Merfolk Goblin — 1/1 — common
{T}: This creature deals 1 damage to any target.

## Hydromorph Gull
{3}{U}{U} — Creature — Elemental Bird — 3/3 — uncommon
Flying
{U}, Sacrifice this creature: Counter target spell that targets a creature you control.

## Void Stalker
{1}{U} — Creature — Elemental — 2/1 — rare
{2}{U}, {T}: Put this creature and target creature on top of their owners' libraries, then those players shuffle their libraries.

## Zombie Cutthroat
{3}{B}{B} — Creature — Zombie — 3/4 — common
Morph—Pay 5 life. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Nyxborn Shieldmate
{W} — Enchantment Creature — Human Soldier — 1/2 — common
Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +1/+2.

## Runaway Trash-Bot
{3} — Artifact Creature — Construct — 0/4 — uncommon
Trample
This creature gets +1/+0 for each artifact and/or enchantment card in your graveyard.

## Thought Shucker
{1}{U} — Creature — Rat Rogue — 1/3 — common
Threshold — {1}{U}: Put a +1/+1 counter on this creature and draw a card. Activate only if there are seven or more cards in your graveyard and only once.

## Insatiable Appetite
{1}{G} — Instant — common
You may sacrifice a Food. If you do, target creature gets +5/+5 until end of turn. Otherwise, that creature gets +3/+3 until end of turn.

## Tolsimir, Friend to Wolves
{2}{G}{G}{W} — Legendary Creature — Elf Scout — 3/3 — rare
When Tolsimir enters, create Voja, Friend to Elves, a legendary 3/3 green and white Wolf creature token.
Whenever a Wolf you control enters, you gain 3 life and that creature fights up to one target creature you don't control.

## Meditation Pools
(no cost) — Land — common
This land enters tapped.
{T}: Add {G} or {U}.
{4}, {T}, Sacrifice this land: Draw a card.

## Supernatural Rescue
{3}{W} — Enchantment — Aura — common
This spell has flash as long as you control a Spirit.
When you cast this spell, tap up to two target creatures you don't control.
Enchant creature you control
Enchanted creature gets +1/+2.

## Reprieve
{1}{W} — Instant — uncommon
Return target spell to its owner's hand.
Draw a card.

## Angel of Vitality
{2}{W} — Creature — Angel — 2/2 — uncommon
Flying
If you would gain life, you gain that much life plus 1 instead.
This creature gets +2/+2 as long as you have 25 or more life.

## United Battlefront
{3}{W} — Sorcery — rare
Look at the top seven cards of your library. Put up to two noncreature, nonland permanent cards with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Melded Moxite
{1}{R} — Artifact — common
When this artifact enters, you may discard a card. If you do, draw two cards.
{3}, Sacrifice this artifact: Create a tapped 2/2 colorless Robot artifact creature token.

## Drooling Ogre
{1}{R} — Creature — Ogre — 3/3 — common
Whenever a player casts an artifact spell, that player gains control of this creature. (This effect lasts indefinitely.)

## Loan Shark
{3}{U} — Creature — Shark Rogue — 3/4 — common
When this creature enters, if you've cast two or more spells this turn, draw a card.
Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Nezumi Shadow-Watcher
{B} — Creature — Rat Warrior — 1/1 — uncommon
Sacrifice this creature: Destroy target Ninja.

## Kragma Warcaller
{3}{B}{R} — Creature — Minotaur Warrior — 2/3 — uncommon
Minotaur creatures you control have haste.
Whenever a Minotaur you control attacks, it gets +2/+0 until end of turn.

## Runed Stalactite
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1 and is every creature type.
Equip {2}

## Tersa Lightshatter
{2}{R} — Legendary Creature — Orc Wizard — 3/3 — rare
Haste
When Tersa Lightshatter enters, discard up to two cards, then draw that many cards.
Whenever Tersa Lightshatter attacks, if there are seven or more cards in your graveyard, exile a card at random from your graveyard. You may play that card this turn.

## Distinguished Conjurer
{1}{W} — Creature — Human Wizard — 1/2 — uncommon
Whenever another creature you control enters, you gain 1 life.
{4}{W}, {T}: Exile another target creature you control, then return it to the battlefield under its owner's control.

## Rockcaster Platoon
{5}{W}{W} — Creature — Rhino Soldier — 5/7 — uncommon
{4}{G}: This creature deals 2 damage to each creature with flying and each player.

## Bloom Hulk
{3}{G} — Creature — Plant Elemental — 4/4 — common
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Joyful Stormsculptor
{3}{U}{R} — Creature — Human Shaman — 2/3 — uncommon
When this creature enters, create two 1/1 blue and red Elemental creature tokens.
Whenever you cast a spell that has convoke, this creature deals 1 damage to each opponent and each battle they protect.

## Kor Firewalker
{W}{W} — Creature — Kor Soldier — 2/2 — uncommon
Protection from red
Whenever a player casts a red spell, you may gain 1 life.

## Quandrix Charm
{G}{U} — Instant — uncommon
Choose one —
• Counter target spell unless its controller pays {2}.
• Destroy target enchantment.
• Target creature has base power and toughness 5/5 until end of turn.

## Twisted Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Swamp, Mountain, or Forest card, put it onto the battlefield tapped, then shuffle.
Cycling {B}{R}{G} ({B}{R}{G}, Discard this card: Draw a card.)

## Black Widow, Double Agent
{1}{W}{B} — Legendary Creature — Human Hero Villain — 3/2 — uncommon
Deathtouch
Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

## Dragon Mage
{5}{R}{R} — Creature — Dragon Wizard — 5/5 — uncommon
Flying
Whenever this creature deals combat damage to a player, each player discards their hand, then draws seven cards.

## Synod Centurion
{4} — Artifact Creature — Construct — 4/4 — uncommon
When you control no other artifacts, sacrifice this creature.

## Dragonshift
{1}{U}{R} — Instant — rare
Until end of turn, target creature you control becomes a blue and red Dragon with base power and toughness 4/4, loses all abilities, and gains flying.
Overload {3}{U}{U}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Nav Squad Commandos
{4}{W} — Creature — Human Soldier — 3/5 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gets +1/+1 until end of turn. Untap it.

## Gimli, Counter of Kills
{3}{R} — Legendary Creature — Dwarf Warrior — 4/3 — uncommon
Trample
Whenever a creature an opponent controls dies, Gimli deals 1 damage to that creature's controller.

## Amphibian Downpour
{2}{U} — Enchantment — Aura — rare
Flash
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies. Copies become tokens.)
Enchant creature
Enchanted creature loses all abilities and is a blue Frog creature with base power and toughness 1/1.

## Death's Presence
{5}{G} — Enchantment — rare
Whenever a creature you control dies, put X +1/+1 counters on target creature you control, where X is the power of the creature that died.

## Planar Collapse
{1}{W} — Enchantment — rare
At the beginning of your upkeep, if there are four or more creatures on the battlefield, sacrifice this enchantment and destroy all creatures. They can't be regenerated.

## Memorial to Folly
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B}.
{2}{B}, {T}, Sacrifice this land: Return target creature card from your graveyard to your hand.

## Hawkeye, Young Avenger
{3}{R} — Legendary Creature — Human Archer Hero — 2/4 — uncommon
Reach
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, instead it deals that much damage plus X, where X is Hawkeye's power.

## Conduit of Worlds
{2}{G}{G} — Artifact — rare
You may play lands from your graveyard.
{T}: Choose target nonland permanent card in your graveyard. If you haven't cast a spell this turn, you may cast that card. If you do, you can't cast additional spells this turn. Activate only as a sorcery.

## Vihaan, Goldwaker
{R}{W}{B} — Legendary Creature — Dwarf Warlock — 3/3 — mythic
Other outlaws you control have vigilance and haste. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
At the beginning of combat on your turn, you may have Treasures you control become 3/3 Construct Assassin artifact creatures in addition to their other types until end of turn.

## Stampede Rider
{2}{R} — Creature — Satyr — 2/3 — common
Trample
At the beginning of each combat, if you control a creature with power 4 or greater, this creature gets +1/+1 until end of turn.

## Silk Net
{G} — Instant — common
Target creature gets +1/+1 and gains reach until end of turn. (It can block creatures with flying.)

## Flare of Cultivation
{1}{G}{G} — Sorcery — rare
You may sacrifice a nontoken green creature rather than pay this spell's mana cost.
Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

## Pierce Strider
{4} — Artifact Creature — Phyrexian Construct — 3/3 — common
When this creature enters, target opponent loses 3 life.

## Blue Mage's Cane
{2}{U} — Artifact — Equipment — rare
Job select
Equipped creature gets +0/+2, is a Wizard in addition to its other types, and has "Whenever this creature attacks, exile up to one target instant or sorcery card from defending player's graveyard. If you do, copy it. You may cast the copy by paying {3} rather than paying its mana cost."
Spirit of the Whalaqee — Equip {2}

## Troublesome Spirit
{2}{U}{U} — Creature — Spirit — 3/4 — rare
Flying
At the beginning of your end step, tap all lands you control.

## Snow Devil
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Enchanted creature has first strike as long as it's blocking and you control a snow land.

## Ramosian Revivalist
{3}{W} — Creature — Human Rebel Cleric — 2/2 — uncommon
{6}, {T}: Return target Rebel permanent card with mana value 5 or less from your graveyard to the battlefield.

## Sacred Mesa
{2}{W} — Enchantment — rare
At the beginning of your upkeep, sacrifice this enchantment unless you sacrifice a Pegasus.
{1}{W}: Create a 1/1 white Pegasus creature token with flying.

## Idris, Soul of the TARDIS
{1}{U}{R} — Legendary Creature — Human Incarnation — 3/3 — rare
Vanishing 3
Imprint — When Idris enters, exile another artifact you control until Idris leaves the battlefield.
Idris has all activated and triggered abilities of the exiled card and gets +X/+X, where X is the exiled card's mana value.

## Eyeblight Assassin
{2}{B} — Creature — Elf Assassin — 2/2 — common
When this creature enters, target creature an opponent controls gets -1/-1 until end of turn.

## Cut the Tethers
{2}{U}{U} — Sorcery — uncommon
For each Spirit, return it to its owner's hand unless that player pays {3}.

## Corpse Connoisseur
{4}{B} — Creature — Zombie Wizard — 3/3 — uncommon
When this creature enters, you may search your library for a creature card, put that card into your graveyard, then shuffle.
Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Goblin Artillery
{1}{R}{R} — Creature — Goblin Warrior — 1/3 — uncommon
{T}: This creature deals 2 damage to any target and 3 damage to you.

## Comet Storm
{X}{R}{R} — Instant — mythic
Multikicker {1} (You may pay an additional {1} any number of times as you cast this spell.)
Choose any target, then choose another target for each time this spell was kicked. Comet Storm deals X damage to each of them.

## Najal, the Storm Runner
{2}{U}{U}{R} — Legendary Creature — Efreet Wizard — 5/4 — uncommon
You may cast sorcery spells as though they had flash.
Whenever Najal attacks, you may pay {2}. If you do, when you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.

## Lessons from Life
{2}{G}{U} — Sorcery — uncommon
Draw three cards. You may put a land card from your hand onto the battlefield tapped.

## Tunnel Tipster
{1}{G} — Creature — Mole Scout — 1/1 — common
At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
{T}: Add {G}.

## Bolg of the North
{3}{B}{R} — Legendary Creature — Goblin Soldier — 5/5 — uncommon
When Bolg enters, you may sacrifice another creature. When you do, Bolg deals damage equal to that creature's power to another target creature. If excess damage was dealt this way, amass Goblins X, where X is that excess damage. (Put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Gloryheath Lynx
{1}{W} — Creature — Cat Mount — 2/3 — uncommon
Lifelink
Whenever this creature attacks while saddled, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Demon's Herald
{B} — Creature — Human Wizard — 1/1 — uncommon
{2}{B}, {T}, Sacrifice a blue creature, a black creature, and a red creature: Search your library for a card named Prince of Thralls, put it onto the battlefield, then shuffle.

## Abomination, Terrifying Titan
{3}{R/G} — Legendary Creature — Gamma Villain — 4/4 — uncommon
Trample
Power-up — {5}{R/G}{R/G}: Put a +1/+1 counter on Abomination. He fights up to one target creature an opponent controls. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Storyweave
{2}{G} — Instant — uncommon
Choose one —
• Put two +1/+1 counters on target creature you control.
• Put two lore counters on target Saga you control. The next time one or more enchantment creatures you control enter this turn, each enters with two additional +1/+1 counters on it.

## Spiteful Bully
{1}{B} — Creature — Phyrexian Zombie Mercenary — 3/3 — common
At the beginning of your upkeep, this creature deals 3 damage to target creature you control.

## Stinging Hivemaster
{2}{B} — Creature — Phyrexian Warlock — 3/2 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

## Walking Archive
{3} — Artifact Creature — Golem — 1/1 — rare
Defender (This creature can't attack.)
This creature enters with a +1/+1 counter on it.
At the beginning of each player's upkeep, that player draws a card for each +1/+1 counter on this creature.
{2}{W}{U}: Put a +1/+1 counter on this creature.

## Salvager of Secrets
{3}{U}{U} — Creature — Merfolk Wizard — 2/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Slogurk, the Overslime
{1}{G}{U} — Legendary Creature — Ooze — 3/3 — rare
Trample
Whenever a land card is put into your graveyard from anywhere, put a +1/+1 counter on Slogurk.
Remove three +1/+1 counters from Slogurk: Return it to its owner's hand.
When Slogurk leaves the battlefield, return up to three target land cards from your graveyard to your hand.

## Craterclaw Colossus
{4}{R}{R}{R} — Artifact Creature — Beast Construct — 5/5 — mythic
Haste
When this creature enters, creatures you control gain trample and get +X/+0 until end of turn, where X is the number of artifacts you control.

## Transmogrant's Crown
{2} — Artifact — Equipment — rare
Equipped creature gets +2/+0.
Whenever equipped creature dies, draw a card.
Equip {2} or {B}

## Torrent of Fire
{3}{R}{R} — Sorcery — common
Torrent of Fire deals damage to any target equal to the greatest mana value among permanents you control.

## Bishop of Binding
{3}{W} — Creature — Vampire Cleric — 1/1 — rare
When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield.
Whenever this creature attacks, target Vampire gets +X/+X until end of turn, where X is the power of the exiled card.

## Tyrranax
{4}{G}{G} — Creature — Dinosaur Beast — 5/4 — common
{1}{G}: This creature gets -1/+1 until end of turn.

## Live Fast
{2}{B} — Sorcery — common
You draw two cards, lose 2 life, and get {E}{E} (two energy counters).

## Rootha, Mercurial Artist
{1}{U}{R} — Legendary Creature — Orc Shaman — 1/4 — uncommon
{2}, Return Rootha to its owner's hand: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Narset of the Ancient Way
{1}{U}{R}{W} — Legendary Planeswalker — Narset — mythic
+1: You gain 2 life. Add {U}, {R}, or {W}. Spend this mana only to cast a noncreature spell.
−2: Draw a card, then you may discard a card. When you discard a nonland card this way, Narset deals damage equal to that card's mana value to target creature or planeswalker.
−6: You get an emblem with "Whenever you cast a noncreature spell, this emblem deals 2 damage to any target."

## Blessed Ghoul
{W/B} — Creature — Zombie Cleric — 1/1 — common
Lifelink
{2}{W/B}: Return this card from your graveyard to your hand.

## Cruelclaw's Heist
{B}{B} — Sorcery — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the gift was promised, you may cast that card for as long as it remains exiled, and mana of any type can be spent to cast it.

## Sawblade Scamp
{R} — Creature — Phyrexian Beast — 1/1 — common
Haste
Whenever you cast a noncreature spell, put an oil counter on this creature.
{T}, Remove an oil counter from this creature: It deals 1 damage to each opponent.

## Weather the Storm
{1}{G} — Instant — common
You gain 3 life.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Voldaren Stinger
{R} — Creature — Vampire Warrior — 1/1 — common
This creature has first strike as long as it's attacking.
{2}{R}: This creature gets +2/+0 until end of turn.

## Nekusar, the Mindrazer
{2}{U}{B}{R} — Legendary Creature — Zombie Wizard — 2/4 — rare
At the beginning of each player's draw step, that player draws an additional card.
Whenever an opponent draws a card, Nekusar deals 1 damage to that player.

## Ice Cage
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.
When enchanted creature becomes the target of a spell or ability, destroy this Aura.

## Root Elemental
{4}{G}{G} — Creature — Elemental — 6/5 — rare
Morph {5}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may put a creature card from your hand onto the battlefield.

## Insight Engine
{2}{U} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact, then draw a card for each charge counter on it.

## Furious Assault
{2}{R} — Enchantment — common
Whenever you cast a creature spell, this enchantment deals 1 damage to target player or planeswalker.

## Trained Cheetah
{2}{G} — Creature — Cat — 2/2 — uncommon
Whenever this creature becomes blocked, it gets +1/+1 until end of turn.

## Thornscape Battlemage
{2}{G} — Creature — Elf Wizard — 2/2 — uncommon
Kicker {R} and/or {W} (You may pay an additional {R} and/or {W} as you cast this spell.)
When this creature enters, if it was kicked with its {R} kicker, it deals 2 damage to any target.
When this creature enters, if it was kicked with its {W} kicker, destroy target artifact.

## Amarant Coral
{2}{R}{G} — Legendary Creature — Human Monk — 5/4 — rare
Trample
Amarant Coral attacks each combat if able.
No Mercy — Whenever Amarant Coral deals combat damage to an opponent, it deals that much damage to each other opponent.

## Blood Hound
{2}{R} — Creature — Dog — 1/1 — rare
Whenever you're dealt damage, you may put that many +1/+1 counters on this creature.
At the beginning of your end step, remove all +1/+1 counters from this creature.

## Slipstream Serpent
{7}{U} — Creature — Serpent — 6/6 — common
This creature can't attack unless defending player controls an Island.
When you control no Islands, sacrifice this creature.
Morph {5}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Erebos's Titan
{1}{B}{B}{B} — Creature — Giant — 5/5 — mythic
As long as your opponents control no creatures, this creature has indestructible. (Damage and effects that say "destroy" don't destroy it.)
Whenever a creature card leaves an opponent's graveyard, you may discard a card. If you do, return this card from your graveyard to your hand.

## Captain's Call
{3}{W} — Sorcery — common
Create three 1/1 white Soldier creature tokens.

## Amareth, the Lustrous
{3}{G}{W}{U} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever another permanent you control enters, look at the top card of your library. If it shares a card type with that permanent, you may reveal that card and put it into your hand.

## Kiora of Fire and Ashes
{4}{R}{R} — Legendary Creature — Merfolk Noble — 2/2 — uncommon
When Kiora enters, create a 5/5 red Dragon creature token with flying.
{8}: Create a 5/5 red Dragon creature token with flying.

## Bountiful Harvest
{4}{G} — Sorcery — common
You gain 1 life for each land you control.
