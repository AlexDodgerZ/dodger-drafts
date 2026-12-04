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

## Nessian Hornbeetle
{1}{G} — Creature — Insect — 2/2 — uncommon
At the beginning of combat on your turn, if you control another creature with power 4 or greater, put a +1/+1 counter on this creature.

## Stormscape Battlemage
{2}{U} — Creature — Metathran Wizard — 2/2 — uncommon
Kicker {W} and/or {2}{B} (You may pay an additional {W} and/or {2}{B} as you cast this spell.)
When this creature enters, if it was kicked with its {W} kicker, you gain 3 life.
When this creature enters, if it was kicked with its {2}{B} kicker, destroy target nonblack creature. That creature can't be regenerated.

## Garruk Wildspeaker
{2}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Untap two target lands.
−1: Create a 3/3 green Beast creature token.
−4: Creatures you control get +3/+3 and gain trample until end of turn.

## Deathrender
{4} — Artifact — Equipment — rare
Equipped creature gets +2/+2.
Whenever equipped creature dies, you may put a creature card from your hand onto the battlefield and attach this Equipment to it.
Equip {2}

## Barter in Blood
{2}{B}{B} — Sorcery — uncommon
Each player sacrifices two creatures of their choice.

## Cairn Wanderer
{4}{B} — Creature — Shapeshifter — 4/4 — rare
Changeling (This card is every creature type.)
As long as a creature card with flying is in a graveyard, this creature has flying. The same is true for fear, first strike, double strike, deathtouch, haste, landwalk, lifelink, protection, reach, trample, shroud, and vigilance.

## Venser, Shaper Savant
{2}{U}{U} — Legendary Creature — Human Wizard — 2/2 — rare
Flash (You may cast this spell any time you could cast an instant.)
When Venser enters, return target spell or permanent to its owner's hand.

## Dive Bomber
{3}{W} — Creature — Bird Soldier — 2/2 — common
Flying
{T}, Sacrifice this creature: It deals 2 damage to target attacking or blocking creature.

## Black Market
{3}{B}{B} — Enchantment — rare
Whenever a creature dies, put a charge counter on this enchantment.
At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

## Coati Scavenger
{2}{G} — Creature — Raccoon — 3/2 — uncommon
Descend 4 — When this creature enters, if there are four or more permanent cards in your graveyard, return target permanent card from your graveyard to your hand.

## Ancestral Katana
{1}{W} — Artifact — Equipment — common
Whenever a Samurai or Warrior you control attacks alone, you may pay {1}. When you do, attach this Equipment to it.
Equipped creature gets +2/+1.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Gisela, Blade of Goldnight
{4}{R}{W}{W} — Legendary Creature — Angel — 5/5 — mythic
Flying, first strike
If a source would deal damage to an opponent or a permanent an opponent controls, that source deals double that damage to that player or permanent instead.
If a source would deal damage to you or a permanent you control, prevent half that damage, rounded up.

## Cloudsteel Kirin
{2}{W} — Artifact Creature — Equipment Kirin — 3/2 — rare
Flying
Equipped creature has flying and "You can't lose the game and your opponents can't win the game."
Reconfigure {5} ({5}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Rev, Tithe Extractor
{3}{B} — Legendary Creature — Human Rogue — 3/3 — rare
Whenever you attack, target creature gains deathtouch until end of turn.
Whenever one or more creatures you control deal combat damage to a player, create a Treasure token, then look at the top card of that player's library and exile it face down. You may cast that card for as long as it remains exiled. (A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ygra, Eater of All
{3}{B}{G} — Legendary Creature — Elemental Cat — 6/6 — mythic
Ward—Sacrifice a Food.
Other creatures are Food artifacts in addition to their other types and have "{2}, {T}, Sacrifice this permanent: You gain 3 life."
Whenever a Food is put into a graveyard from the battlefield, put two +1/+1 counters on Ygra.

## Sun's Bounty
{1}{W} — Instant — common
You gain 4 life.
Recover {1}{W} (When a creature is put into your graveyard from the battlefield, you may pay {1}{W}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Thunderous Might
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, it gets +X/+0 until end of turn, where X is your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)

## Ring of the Lucii
{4} — Legendary Artifact — uncommon
{T}: Add {C}{C}.
{2}, {T}, Pay 1 life: Tap target nonland permanent.

## Merfolk Spy
{U} — Creature — Merfolk Rogue — 1/1 — common
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever this creature deals combat damage to a player, that player reveals a card at random from their hand.

## Hair-Strung Koto
{6} — Artifact — rare
Tap an untapped creature you control: Target player mills a card.

## Manticore Eternal
{3}{R}{R} — Creature — Zombie Manticore — 5/4 — uncommon
Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
This creature attacks each combat if able.

## Merfolk Wayfinder
{2}{U} — Creature — Merfolk Scout — 1/2 — uncommon
Flying
When this creature enters, reveal the top three cards of your library. Put all Island cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Kessig Prowler // Sinuous Predator
{G} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 2/1 — uncommon
{4}{G}: Transform this creature. // This creature can't be blocked by more than one creature.

## Vrestin, Menoptra Leader
{X}{G}{G}{W} — Legendary Creature — Alien Insect Scout — 0/0 — rare
Flying
Vrestin enters with X +1/+1 counters on it.
When Vrestin enters, create X 1/1 green and white Alien Insect creature tokens with flying.
Whenever you attack with one or more Insects, put a +1/+1 counter on each of them.

## Realmbreaker, the Invasion Tree
{3} — Legendary Artifact — rare
{2}, {T}: Target opponent mills three cards. Put a land card from their graveyard onto the battlefield tapped under your control. It gains "If this land would leave the battlefield, exile it instead of putting it anywhere else."
{10}, {T}, Sacrifice Realmbreaker: Search your library for any number of Praetor cards, put them onto the battlefield, then shuffle.

## Brokkos, Apex of Forever
{2}{B}{G}{U} — Legendary Creature — Nightmare Beast Elemental — 6/6 — mythic
Mutate {2}{U/B}{G}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Trample
You may cast this card from your graveyard using its mutate ability.

## Liliana's Specter
{1}{B}{B} — Creature — Specter — 2/1 — common
Flying
When this creature enters, each opponent discards a card.

## Roving Harper
{2}{W} — Creature — Elf Scout — 2/2 — common
When this creature enters, draw a card.

## Bramble Wurm
{6}{G} — Creature — Wurm — 7/6 — common
Reach, trample
When this creature enters, you gain 5 life.
{2}{G}, Exile this card from your graveyard: You gain 5 life.

## Skymarch Bloodletter
{2}{B} — Creature — Vampire Soldier — 2/2 — common
Flying
When this creature enters, target opponent loses 1 life and you gain 1 life.

## Bogbrew Witch
{3}{B} — Creature — Human Wizard — 1/3 — rare
{2}, {T}: Search your library for a card named Festering Newt or Bubbling Cauldron, put it onto the battlefield tapped, then shuffle.

## Ravenous Tyrannosaurus
{4}{R}{G} — Creature — Dinosaur — 6/6 — mythic
Devour 3 (As this creature enters, you may sacrifice any number of creatures. It enters with three times that many +1/+1 counters on it.)
Whenever this creature attacks, it deals damage equal to its power to up to one other target creature. Excess damage is dealt to that creature's controller instead.

## Accorder's Shield
{0} — Artifact — Equipment — uncommon
Equipped creature gets +0/+3 and has vigilance. (Attacking doesn't cause it to tap.)
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Escaped Shapeshifter
{3}{U}{U} — Creature — Shapeshifter — 3/4 — rare
As long as an opponent controls a creature with flying not named Escaped Shapeshifter, this creature has flying. The same is true for first strike, trample, and protection from any color.

## Inquisitive Glimmer
{W}{U} — Enchantment Creature — Fox Glimmer — 2/3 — uncommon
Enchantment spells you cast cost {1} less to cast.
Unlock costs you pay cost {1} less.

## Hymn of the Faller
{1}{B} — Sorcery — uncommon
Surveil 1, then you draw a card and lose 1 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
Void — If a nonland permanent left the battlefield this turn or a spell was warped this turn, draw another card.

## Haunted Cloak
{3} — Artifact — Equipment — common
Equipped creature has vigilance, trample, and haste.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Twilight Panther
{W} — Creature — Cat Spirit — 1/2 — common
{B}: This creature gains deathtouch until end of turn.

## Manic Scribe
{1}{U} — Creature — Human Wizard — 0/3 — uncommon
When this creature enters, each opponent mills three cards.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, that player mills three cards.

## Teferi, Mage of Zhalfir
{2}{U}{U}{U} — Legendary Creature — Human Wizard — 3/4 — mythic
Flash
Creature cards you own that aren't on the battlefield have flash.
Each opponent can cast spells only any time they could cast a sorcery.

## Mwonvuli Acid-Moss
{2}{G}{G} — Sorcery — common
Destroy target land. Search your library for a Forest card, put that card onto the battlefield tapped, then shuffle.

## Gone Missing
{4}{U} — Sorcery — common
Put target permanent on top of its owner's library.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Crystal Barricade
{1}{W} — Artifact Creature — Wall — 0/4 — rare
Defender (This creature can't attack.)
You have hexproof. (You can't be the target of spells or abilities your opponents control.)
Prevent all noncombat damage that would be dealt to other creatures you control.

## Edge Rover
{G} — Artifact Creature — Robot Scout — 2/2 — uncommon
Reach
When this creature dies, each player creates a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Lava Spike
{R} — Sorcery — Arcane — uncommon
Lava Spike deals 3 damage to target player or planeswalker.

## Eddie Brock // Venom, Lethal Protector
{2}{B} — Legendary Creature — Human Hero Villain // Legendary Creature — Symbiote Hero Villain — 3/3 — mythic
When Eddie Brock enters, return target creature card with mana value 1 or less from your graveyard to the battlefield.
{3}{B}{R}{G}: Transform Eddie Brock. Activate only as a sorcery. // Menace, trample, haste
Whenever Venom attacks, you may sacrifice another creature. If you do, draw X cards, then you may put a permanent card with mana value X or less from your hand onto the battlefield, where X is the sacrificed creature's mana value.

## Barrage of Expendables
{R} — Enchantment — uncommon
{R}, Sacrifice a creature: This enchantment deals 1 damage to any target.

## General Chang, Cold Warrior
{B} — Legendary Creature — Klingon Warrior Officer — 1/2 — rare
{1}, Sacrifice a creature: Put a +1/+1 counter on each Klingon you control.

## Restrain
{2}{W} — Instant — common
Prevent all combat damage that would be dealt by target attacking creature this turn.
Draw a card.

## Kindred Dominance
{5}{B}{B} — Sorcery — rare
Choose a creature type. Destroy all creatures that aren't of the chosen type.

## Skittering Skirge
{B}{B} — Creature — Phyrexian Imp — 3/2 — common
Flying
When you cast a creature spell, sacrifice this creature.

## Tuinvale Treefolk // Oaken Boon
{5}{G} // {3}{G} — Creature — Treefolk Druid // Sorcery — Adventure — 6/5 — common
// Put two +1/+1 counters on target creature. (Then exile this card. You may cast the creature later from exile.)

## Charismatic Vanguard
{2}{W} — Creature — Dwarf Soldier — 3/2 — common
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Curse of Thirst
{4}{B} — Enchantment — Aura Curse — uncommon
Enchant player
At the beginning of enchanted player's upkeep, this Aura deals damage to that player equal to the number of Curses attached to them.

## Earthshaker Giant
{4}{G}{G} — Creature — Giant Druid — 6/6 — mythic
Trample
When this creature enters, other creatures you control get +3/+3 and gain trample until end of turn.

## Crumb and Get It
{W} — Instant — common
Gift a Food (You may promise an opponent a gift as you cast this spell. If you do, they create a Food token before its other effects. It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Target creature you control gets +2/+2 until end of turn. If the gift was promised, that creature also gains indestructible until end of turn.

## Potioner's Trove
{3} — Artifact — common
{T}: Add one mana of any color.
{T}: You gain 2 life. Activate only if you've cast an instant or sorcery spell this turn.

## Artificer's Dragon
{6} — Artifact Creature — Dragon — 4/4 — rare
Flying
{R}: Artifact creatures you control get +1/+0 until end of turn.
Unearth {3}{R}{R} ({3}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Longhorn Firebeast
{2}{R} — Creature — Elemental Ox Beast — 3/2 — common
When this creature enters, any opponent may have it deal 5 damage to them. If a player does, sacrifice this creature.

## Mutiny
{R} — Sorcery — common
Target creature an opponent controls deals damage equal to its power to another target creature that player controls.

## Loyal Pegasus
{W} — Creature — Pegasus — 2/1 — uncommon
Flying
This creature can't attack or block alone.

## Searing Meditation
{1}{R}{W} — Enchantment — rare
Whenever you gain life, you may pay {2}. If you do, this enchantment deals 2 damage to any target.

## Pollen-Shield Hare // Hare Raising
{1}{W} // {G} — Creature — Rabbit // Sorcery — Adventure — 2/2 — rare
Creature tokens you control get +1/+1. // Target creature you control gains vigilance and gets +X/+X until end of turn, where X is the number of creatures you control.

## Illusion // Reality
{U} // {2}{G} — Instant // Instant — uncommon
Target spell or permanent becomes the color of your choice until end of turn. // Destroy target artifact.

## Polygraph Orb
{4}{B} — Artifact — uncommon
When this artifact enters, look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.
{2}, {T}, Collect evidence 3: Each opponent loses 3 life unless they discard a card or sacrifice a creature. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

## Unyaro Bees
{G}{G}{G} — Creature — Insect — 0/1 — rare
Flying
{G}: This creature gets +1/+1 until end of turn.
{3}{G}, Sacrifice this creature: It deals 2 damage to any target.

## Brave the Wilds
{G} — Sorcery — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
If this spell was bargained, target land you control becomes a 3/3 Elemental creature with haste that's still a land.
Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Llanowar Behemoth
{3}{G}{G} — Creature — Elemental — 4/4 — uncommon
Tap an untapped creature you control: This creature gets +1/+1 until end of turn.

## Skyserpent Seeker
{G}{U} — Creature — Snake — 1/1 — uncommon
Flying, deathtouch
Exhaust — {4}: Reveal cards from the top of your library until you reveal two land cards. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

## Whirlpool Rider
{1}{U} — Creature — Merfolk — 1/1 — common
When this creature enters, shuffle the cards from your hand into your library, then draw that many cards.

## Sorcerer's Strongbox
{4} — Artifact — uncommon
{2}, {T}: Flip a coin. If you win the flip, sacrifice this artifact and draw three cards.

## Flash Photography
{2}{U}{U} — Sorcery — rare
You may cast this spell as though it had flash if it targets a permanent you control.
Create a token that's a copy of target permanent.
Flashback {4}{U}{U}

## Roiling Canopy
(no cost) — Land — rare
This land enters tapped.
Whenever a Forest you control enters, if you control at least five other Forests, target creature you control gets +3/+3 until end of turn.
{T}: Add {G}.

## Act on Impulse
{2}{R} — Sorcery — uncommon
Exile the top three cards of your library. Until end of turn, you may play those cards. (If you cast a spell this way, you still pay its costs. You can play a land this way only if you have an available land play remaining.)

## Clash of the Eikons
{G} — Sorcery — uncommon
Choose one or more —
• Target creature you control fights target creature an opponent controls.
• Remove a lore counter from target Saga you control. (Removing lore counters doesn't cause chapter abilities to trigger.)
• Put a lore counter on target Saga you control.

## Psychic Whorl
{2}{B} — Sorcery — common
Target opponent discards two cards. Then if you control a Rat, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Bite Down
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control.

## Lava Hounds
{2}{R}{R} — Creature — Dog — 4/4 — rare
Haste
When this creature enters, it deals 4 damage to you.

## Back to Basics
{2}{U} — Enchantment — rare
Nonbasic lands don't untap during their controllers' untap steps.

## Might Makes Right
{5}{R} — Enchantment — uncommon
At the beginning of combat on your turn, if you control each creature on the battlefield with the greatest power, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

## Auriok Steelshaper
{1}{W} — Creature — Human Soldier — 1/1 — rare
Equip costs you pay cost {1} less.
As long as this creature is equipped, each creature you control that's a Soldier or a Knight gets +1/+1.

## Grafted Skullcap
{4} — Artifact — rare
At the beginning of your draw step, draw an additional card.
At the beginning of your end step, discard your hand.

## Hua Tuo, Honored Physician
{1}{G}{G} — Legendary Creature — Human — 1/2 — rare
{T}: Put target creature card from your graveyard on top of your library. Activate only during your turn, before attackers are declared.

## Oblivion's Hunger
{1}{B} — Instant — common
Target creature you control gains indestructible until end of turn. Draw a card if that creature has a +1/+1 counter on it. (Damage and effects that say "destroy" don't destroy the creature.)

## Crag Saurian
{R}{R}{R} — Creature — Lizard — 4/4 — rare
Whenever a source deals damage to this creature, that source's controller gains control of this creature.

## Shadow Sliver
{2}{U} — Creature — Sliver — 1/1 — common
All Sliver creatures have shadow. (They can block or be blocked by only creatures with shadow.)

## Cass, Hand of Vengeance
{2}{R}{W} — Legendary Creature — Human Ranger — 4/3 — rare
Vigilance
Whenever Cass or another creature you control dies, if it was enchanted or equipped, return any number of Aura cards that were attached to it from your graveyard to the battlefield attached to target creature, then attach any number of Equipment that were attached to it to that creature.

## Rank Officer
{3}{B} — Creature — Zombie Soldier — 3/1 — common
When this creature enters, you may discard a card. If you do, create a 2/2 black Zombie creature token.
{1}{B}, {T}, Exile a creature card from your graveyard: Each opponent loses 2 life.

## Teferi, Who Slows the Sunset
{2}{W}{U} — Legendary Planeswalker — Teferi — mythic
+1: Choose up to one target artifact, up to one target creature, and up to one target land. Untap the chosen permanents you control. Tap the chosen permanents you don't control. You gain 2 life.
−2: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
−7: You get an emblem with "Untap all permanents you control during each opponent's untap step" and "You draw a card during each opponent's draw step."

## Hixus, Prison Warden
{3}{W}{W} — Legendary Creature — Human Soldier — 4/4 — rare
Flash (You may cast this spell any time you could cast an instant.)
Whenever a creature deals combat damage to you, if Hixus entered this turn, exile that creature until Hixus leaves the battlefield. (That creature returns under its owner's control.)

## Stella Lee, Wild Card
{1}{U}{R} — Legendary Creature — Human Rogue — 2/4 — mythic
Whenever you cast your second spell each turn, exile the top card of your library. Until the end of your next turn, you may play that card.
{T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if you've cast three or more spells this turn.

## Blood Hustler
{1}{B} — Creature — Vampire Rogue — 1/1 — uncommon
Whenever you commit a crime, put a +1/+1 counter on this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
{3}{B}: Target opponent loses 1 life and you gain 1 life.

## Skeletal Swarming
{3}{B}{G} — Enchantment — rare
Each Skeleton you control has trample, attacks each combat if able, and gets +X/+0, where X is the number of other Skeletons you control.
At the beginning of your end step, create a tapped 1/1 black Skeleton creature token. If a creature died this turn, create two of those tokens instead.

## Towashi Guide-Bot
{4} — Artifact Creature — Construct — 2/1 — uncommon
When this creature enters, put a +1/+1 counter on target creature you control.
{4}, {T}: Draw a card. This ability costs {1} less to activate for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Telim'Tor's Edict
{R} — Instant — rare
Exile target permanent you own or control.
Draw a card at the beginning of the next turn's upkeep.

## Flora Colossus
{5}{G}{G} — Creature — Treefolk — */* — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Flora Colossus's power and toughness are each equal to the number of lands you control.

## Icecave Crasher
{3}{G} — Creature — Beast — 4/4 — common
Trample
Landfall — Whenever a land you control enters, this creature gets +1/+0 until end of turn.

## Nef-Crop Entangler
{1}{R} — Creature — Human Warrior — 2/1 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
You may exert this creature as it attacks. When you do, it gets +1/+2 until end of turn. (An exerted creature won't untap during your next untap step.)

## Mysterio, Master of Illusion
{3}{U} — Legendary Creature — Human Villain — 3/3 — rare
When Mysterio enters, create a 3/3 blue Illusion Villain creature token for each nontoken Villain you control. Exile those tokens when Mysterio leaves the battlefield.

## Root Sliver
{3}{G} — Creature — Sliver — 2/2 — uncommon
This spell can't be countered.
Sliver spells can't be countered.

## Geist of Saint Thalia
{1}{U} — Legendary Creature — Spirit Cleric — 1/2 — uncommon
Flying
Noncreature spells you cast cost {1} less to cast.

## White Glove Gourmand
{2}{W}{B} — Creature — Human Noble — 2/2 — uncommon
When this creature enters, create two 1/1 white Human Soldier creature tokens.
At the beginning of your end step, if another Human died under your control this turn, create a Food token.

## Brine Elemental
{4}{U}{U} — Creature — Elemental — 5/4 — uncommon
Morph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, each opponent skips their next untap step.

## Nacre Talisman
{2} — Artifact — uncommon
Whenever a player casts a white spell, you may pay {3}. If you do, untap target permanent.

## Leonin Vanguard
{W} — Creature — Cat Soldier — 1/1 — uncommon
At the beginning of combat on your turn, if you control three or more creatures, this creature gets +1/+1 until end of turn and you gain 1 life.

## Valeria Richards, Precocious
{3}{U} — Legendary Creature — Human Scientist Hero — 3/3 — rare
Noncreature spells you cast cost {1} less to cast.
Whenever you cast your first noncreature spell each turn, draw a card.

## Brackish Blunder
{1}{U} — Instant — common
Return target creature to its owner's hand. If it was tapped, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Inventive Wingsmith
{2}{W} — Creature — Dwarf Artificer — 2/4 — common
At the beginning of your end step, if you haven't cast a spell from your hand this turn and this creature doesn't have a flying counter on it, put a flying counter on it.

## Aftermath Analyst
{1}{G} — Creature — Elf Detective — 1/3 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
{3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

## Deny Reality
{3}{U}{B} — Sorcery — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Return target permanent to its owner's hand.

## Species Gorger
{3}{G}{U} — Creature — Frog Beast — 6/6 — uncommon
At the beginning of your upkeep, return a creature you control to its owner's hand.

## Boundless Realms
{6}{G} — Sorcery — rare
Search your library for up to X basic land cards, where X is the number of lands you control, put them onto the battlefield tapped, then shuffle.

## Caligo Skin-Witch
{1}{B} — Creature — Human Wizard — 1/3 — common
Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
When this creature enters, if it was kicked, each opponent discards two cards.

## The Last Agni Kai
{1}{R} — Instant — rare
Target creature you control fights target creature an opponent controls. If the creature the opponent controls is dealt excess damage this way, add that much {R}.
Until end of turn, you don't lose unspent red mana as steps and phases end.

## Skittish Valesk
{6}{R} — Creature — Beast — 5/5 — uncommon
At the beginning of your upkeep, flip a coin. If you lose the flip, turn this creature face down.
Morph {5}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Orchard Spirit
{2}{G} — Creature — Spirit — 2/2 — common
This creature can't be blocked except by creatures with flying or reach.

## Baldin, Century Herdmaster
{4}{W}{W} — Legendary Creature — Human Warrior — 0/7 — rare
During your turn, each creature assigns combat damage equal to its toughness rather than its power.
Whenever Baldin attacks, up to one hundred target creatures each get +0/+X until end of turn, where X is the number of cards in your hand.

## Seizan, Perverter of Truth
{3}{B}{B} — Legendary Creature — Demon Spirit — 6/5 — rare
At the beginning of each player's upkeep, that player loses 2 life and draws two cards.

## Noble Stand
{4}{W} — Enchantment — uncommon
Whenever a creature you control blocks, you gain 2 life.

## Silumgar Assassin
{1}{B} — Creature — Human Assassin — 2/1 — rare
Creatures with power greater than this creature's power can't block it.
Megamorph {2}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, destroy target creature with power 3 or less an opponent controls.

## Crawling Chorus
{W} — Creature — Phyrexian Horror — 1/1 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

## Lost in Thought
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated. Its controller may exile three cards from their graveyard for that player to ignore this effect until end of turn.

## Heartfire
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or planeswalker.
Heartfire deals 4 damage to any target.

## Singe
{R} — Instant — common
Singe deals 1 damage to target creature. That creature becomes black until end of turn.

## Iname as One
{8}{B}{B}{G}{G} — Legendary Creature — Spirit — 8/8 — rare
When Iname as One enters, if you cast it from your hand, you may search your library for a Spirit permanent card, put it onto the battlefield, then shuffle.
When Iname as One dies, you may exile it. If you do, return target Spirit permanent card from your graveyard to the battlefield.

## Spikefield Hazard // Spikefield Cave
{R} — Instant // Land — uncommon
Spikefield Hazard deals 1 damage to any target. If a permanent dealt damage this way would die this turn, exile it instead. // This land enters tapped.
{T}: Add {R}.

## Liliana Vess
{3}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Target player discards a card.
−2: Search your library for a card, then shuffle and put that card on top.
−8: Put all creature cards from all graveyards onto the battlefield under your control.

## About Face
{R} — Instant — common
Switch target creature's power and toughness until end of turn.

## Leech Bonder
{2}{U} — Creature — Merfolk Soldier — 3/3 — uncommon
This creature enters with two -1/-1 counters on it.
{U}, {Q}: Move a counter from target creature onto a second target creature. ({Q} is the untap symbol.)

## Explosive Welcome
{7}{R} — Instant — uncommon
Explosive Welcome deals 5 damage to any target and 3 damage to any other target. Add {R}{R}{R}.

## Bloodfire Colossus
{6}{R}{R} — Creature — Giant — 6/6 — rare
{R}, Sacrifice this creature: It deals 6 damage to each creature and each player.

## Adversary by Algorithm
{2}{G} — Sorcery — uncommon
Create a 3/3 colorless Illusion artifact creature token.
Beam me up {3}{G} (You may cast this card from your graveyard for {3}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Fountainport
(no cost) — Land — rare
{T}: Add {C}.
{2}, {T}, Sacrifice a token: Draw a card.
{3}, {T}, Pay 1 life: Create a 1/1 blue Fish creature token.
{4}, {T}: Create a Treasure token.

## Dewdrop Spy
{1}{U}{U} — Creature — Faerie Rogue — 2/2 — common
Flash
Flying
When this creature enters, look at the top card of target player's library.

## Dawnray Archer
{2}{U} — Creature — Human Archer — 1/1 — uncommon
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{W}, {T}: This creature deals 1 damage to target attacking or blocking creature.

## Scathing Shadelock // Venomous Words
{4}{B} // {B} — Creature — Snake Warlock // Sorcery — 4/6 — uncommon
At the beginning of your first main phase, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target creature you control gets +2/+0 and gains deathtouch until end of turn.

## Zur, Eternal Schemer
{W}{U}{B} — Legendary Creature — Human Wizard — 1/4 — mythic
Flying
Enchantment creatures you control have deathtouch, lifelink, and hexproof.
{1}{W}: Target non-Aura enchantment you control becomes a creature in addition to its other types and has base power and base toughness each equal to its mana value.

## Professional Wrestler
{3}{G} — Creature — Human Warrior Performer — 4/4 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
This creature can't be blocked by more than one creature.

## High Priest of Penance
{W}{B} — Creature — Human Cleric — 1/1 — rare
Whenever this creature is dealt damage, you may destroy target nonland permanent.

## Nyxborn Wolf
{2}{G} — Enchantment Creature — Wolf — 3/1 — common
Bestow {4}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +3/+1.

## Stunning Strike
{2}{U} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, tap enchanted creature and remove it from combat.
As long as enchanted creature isn't legendary, it doesn't untap during its controller's untap step.

## Grasping Scoundrel
{B} — Creature — Human Pirate — 1/1 — common
This creature gets +1/+0 as long as it's attacking.

## Ray of Distortion
{3}{W} — Instant — common
Destroy target artifact or enchantment.
Flashback {4}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Cyclops of Eternal Fury
{4}{R}{R} — Enchantment Creature — Cyclops — 5/3 — uncommon
Creatures you control have haste.

## Bribery
{3}{U}{U} — Sorcery — mythic
Search target opponent's library for a creature card and put that card onto the battlefield under your control. Then that player shuffles.

## Monstrous Rage
{R} — Instant — uncommon
Target creature gets +2/+0 until end of turn. Create a Monster Role token attached to it. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has trample.)

## Michelangelo, Weirdness to 11
{1}{G} — Legendary Creature — Mutant Ninja Turtle — 1/1 — rare
When Michelangelo enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.

## Rakavolver
{2}{R} — Creature — Volver — 2/2 — rare
Kicker {1}{W} and/or {U} (You may pay an additional {1}{W} and/or {U} as you cast this spell.)
If this creature was kicked with its {1}{W} kicker, it enters with two +1/+1 counters on it and with "Whenever this creature deals damage, you gain that much life."
If this creature was kicked with its {U} kicker, it enters with a +1/+1 counter on it and with flying.

## Ostrich-Horse
{2}{G} — Creature — Bird Horse — 3/1 — common
When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

## Semester Foreseer // Peer Review
{3}{U} // {2}{W/U} — Creature — Human Wizard // Sorcery — 3/4 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
When this creature enters, surveil 1. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

## Guardian Sunmare
{3}{W}{W} — Creature — Horse Mount — 5/5 — rare
Ward {2}
Whenever this creature attacks while saddled, search your library for a nonland permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.
Saddle 4

## Vodalian Mindsinger
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
Kicker {1}{R} and/or {1}{G}
This creature enters with two +1/+1 counters on it for each time it was kicked.
When this creature enters, gain control of target creature with power less than this creature's power for as long as you control this creature.

## Rags // Riches
{2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery — rare
All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Each opponent chooses a creature they control. You gain control of those creatures.

## Maulfist Doorbuster
{3}{R} — Creature — Human Warrior — 4/2 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}. If you do, target creature can't block this turn.

## Inside Out
{1}{U/R} — Instant — common
Switch target creature's power and toughness until end of turn.
Draw a card.

## Chancellor of the Annex
{4}{W}{W}{W} — Creature — Phyrexian Angel — 5/6 — rare
You may reveal this card from your opening hand. If you do, when each opponent casts their first spell of the game, counter that spell unless that player pays {1}.
Flying
Whenever an opponent casts a spell, counter it unless that player pays {1}.

## Scrapyard Salvo
{1}{R}{R} — Sorcery — common
Scrapyard Salvo deals damage to target player or planeswalker equal to the number of artifact cards in your graveyard.

## Jirina, Dauntless General
{W}{B} — Legendary Creature — Human Soldier — 2/2 — rare
When Jirina enters, exile target player's graveyard.
Sacrifice Jirina: Humans you control gain hexproof and indestructible until end of turn.

## Invader Parasite
{3}{R}{R} — Creature — Phyrexian Insect — 3/2 — rare
Imprint — When this creature enters, exile target land.
Whenever a land an opponent controls with the same name as the exiled card enters, this creature deals 2 damage to that player.

## Scarblade Elite
{B}{B} — Creature — Elf Assassin — 2/2 — rare
{T}, Exile an Assassin card from your graveyard: Destroy target creature.

## Warped Landscape
(no cost) — Land — common
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Enraged Ceratok
{2}{G}{G} — Creature — Rhino — 4/4 — uncommon
This creature can't be blocked by creatures with power 2 or less.

## Kindred Boon
{2}{W}{W} — Enchantment — rare
As this enchantment enters, choose a creature type.
{1}{W}: Put a divinity counter on target creature you control of the chosen type.
Each creature you control with a divinity counter on it has indestructible.

## Storm Skreelix
{3}{U}{R} — Creature — Drake Horror — 2/4 — uncommon
Flying
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Observant Alseid
{2}{W} — Enchantment Creature — Nymph — 2/2 — common
Bestow {4}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Vigilance
Enchanted creature gets +2/+2 and has vigilance.

## Divergent Growth
{G} — Instant — common
Until end of turn, lands you control gain "{T}: Add one mana of any color."

## Morbid Opportunist
{2}{B} — Creature — Human Rogue — 1/3 — uncommon
Whenever one or more other creatures die, draw a card. This ability triggers only once each turn.

## Smuggler's Buggy
{4} — Artifact — Vehicle — 5/5 — rare
Hideaway 4 (When this artifact enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
Whenever this Vehicle deals combat damage to a player, you may cast the exiled card without paying its mana cost. If you do, return this Vehicle to its owner's hand.
Crew 2

## Campus Renovation
{3}{R}{W} — Sorcery — uncommon
Return up to one target artifact or enchantment card from your graveyard to the battlefield. Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

## Cephalid Coliseum
(no cost) — Land — uncommon
{T}: Add {U}. This land deals 1 damage to you.
Threshold — {U}, {T}, Sacrifice this land: Target player draws three cards, then discards three cards. Activate only if there are seven or more cards in your graveyard.

## Frost Breath
{2}{U} — Instant — common
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Thran War Machine
{4} — Artifact Creature — Construct — 4/5 — uncommon
Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
This creature attacks each combat if able.

## Tormentor's Trident
{2} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0 and attacks each combat if able.
Equip {3}

## Rally the Forces
{2}{R} — Instant — common
Attacking creatures get +1/+0 and gain first strike until end of turn.

## Realmwright
{U} — Creature — Vedalken Wizard — 1/1 — rare
As this creature enters, choose a basic land type.
Lands you control are the chosen type in addition to their other types.

## Thragtusk
{4}{G} — Creature — Beast — 5/3 — rare
When this creature enters, you gain 5 life.
When this creature leaves the battlefield, create a 3/3 green Beast creature token.

## Shriek, Treblemaker
{2}{B/R} — Legendary Creature — Mutant Villain — 2/3 — uncommon
At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

## Duel Tactics
{R} — Sorcery — uncommon
Duel Tactics deals 1 damage to target creature. It can't block this turn.
Flashback {1}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Radiant Solar
{5}{W} — Creature — Angel — 3/6 — rare
Flying, lifelink
Whenever this creature or another nontoken creature you control enters, venture into the dungeon. (Enter the first room or advance to the next room.)
{W}, Discard this card: Venture into the dungeon and you gain 3 life.

## Delighted Halfling
{G} — Creature — Halfling Citizen — 1/2 — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast a legendary spell, and that spell can't be countered.

## Distant Melody
{3}{U} — Sorcery — common
Choose a creature type. Draw a card for each permanent you control of that type.

## Rangers of Ithilien
{2}{U}{U} — Creature — Human Ranger — 3/3 — rare
Vigilance
When this creature enters, gain control of up to one target creature with lesser power for as long as you control this creature. Then the Ring tempts you.

## Scourge of the Throne
{4}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
Whenever this creature attacks for the first time each turn, if it's attacking the player with the most life or tied for most life, untap all attacking creatures. After this phase, there is an additional combat phase.

## Ronom Serpent
{5}{U} — Snow Creature — Serpent — 5/6 — common
This creature can't attack unless defending player controls a snow land.
When you control no snow lands, sacrifice this creature.

## Inspirited Vanguard
{4}{G} — Creature — Human Soldier — 3/2 — uncommon
Whenever this creature enters or attacks, it endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

## Flametongue Yearling
{R}{R} — Creature — Kavu — 2/1 — uncommon
Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
This creature enters with a +1/+1 counter on it for each time it was kicked.
When this creature enters, it deals damage equal to its power to target creature.

## Sighted-Caste Sorcerer
{1}{W} — Creature — Human Wizard Sorcerer — 1/1 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Spreading Seas
{1}{U} — Enchantment — Aura — common
Enchant land
When this Aura enters, draw a card.
Enchanted land is an Island.

## Piper's Melody
{G} — Sorcery — uncommon
Shuffle any number of target creature cards from your graveyard into your library.

## Fetid Gargantua
{4}{B} — Creature — Horror — 4/4 — common
{2}{B}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Whenever one or more +1/+1 counters are put on this creature, you may draw two cards. If you do, you lose 2 life.

## Sarkhan's Dragonfire
{3}{R}{R} — Sorcery — rare
Sarkhan's Dragonfire deals 3 damage to any target.
Look at the top five cards of your library. You may reveal a red card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Springjack Shepherd
{3}{W} — Creature — Kithkin Wizard — 1/2 — uncommon
Chroma — When this creature enters, create a 0/1 white Goat creature token for each white mana symbol in the mana costs of permanents you control.

## Heliod's Pilgrim
{2}{W} — Creature — Human Cleric — 1/2 — common
When this creature enters, you may search your library for an Aura card, reveal it, put it into your hand, then shuffle.

## Aang's Journey
{2} — Sorcery — Lesson — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
You gain 2 life.

## Supply Caravan
{4}{W} — Creature — Camel — 3/5 — common
When this creature enters, if you control a tapped creature, create a 1/1 white Warrior creature token with vigilance.

## Great Goblin, Foul-Hearted
{3}{B}{R} — Legendary Creature — Goblin Noble — 3/3 — mythic
Whenever Great Goblin enters or attacks, amass Goblins 3. (Put three +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
Armies you control have trample.

## Geistblast
{2}{R} — Instant — uncommon
Geistblast deals 2 damage to any target.
{2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Skystreak Engineer
{1}{U} — Creature — Human Pilot — 1/3 — common
Flying
Exhaust — {4}{U}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Candy Trail
{1} — Artifact — Food Clue — common
When this artifact enters, scry 2.
{2}, {T}, Sacrifice this artifact: You gain 3 life and draw a card.

## Suppressor Skyguard
{2}{W}{U} — Creature — Human Knight — 2/4 — rare
Flying
Whenever a player attacks you, if that player has another opponent who isn't being attacked, prevent all combat damage that would be dealt to you this combat.

## Reckless Lackey
{R} — Creature — Goblin Pirate — 1/2 — common
First strike, haste
{2}{R}, Sacrifice this creature: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Animar, Soul of Elements
{G}{U}{R} — Legendary Creature — Elemental — 1/1 — mythic
Protection from white and from black
Whenever you cast a creature spell, put a +1/+1 counter on Animar.
Creature spells you cast cost {1} less to cast for each +1/+1 counter on Animar.

## Collector's Vault
{2} — Artifact — uncommon
{2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Gremlin Infestation
{3}{R} — Enchantment — Aura — uncommon
Enchant artifact
At the beginning of your end step, this Aura deals 2 damage to enchanted artifact's controller.
When enchanted artifact is put into a graveyard, create a 2/2 red Gremlin creature token.

## Jackalope Herd
{3}{G} — Creature — Rabbit Beast — 4/5 — common
When you cast a spell, return this creature to its owner's hand.

## Fallow Wurm
{2}{G} — Creature — Wurm — 4/4 — uncommon
When this creature enters, sacrifice it unless you discard a land card.

## Yotian Frontliner
{1} — Artifact Creature — Soldier — 1/1 — uncommon
Whenever this creature attacks, another target creature you control gets +1/+1 until end of turn.
Unearth {W} ({W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Shriekmaw
{4}{B} — Creature — Elemental — 3/2 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
When this creature enters, destroy target nonartifact, nonblack creature.
Evoke {1}{B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Diabolic Servitude
{3}{B} — Enchantment — uncommon
When this enchantment enters, return target creature card from your graveyard to the battlefield.
When the creature put onto the battlefield with this enchantment dies, exile it and return this enchantment to its owner's hand.
When this enchantment leaves the battlefield, exile the creature put onto the battlefield with this enchantment.

## Malefic Scythe
{1}{B} — Artifact — Equipment — uncommon
This Equipment enters with a soul counter on it.
Equipped creature gets +1/+1 for each soul counter on this Equipment.
Whenever equipped creature dies, put a soul counter on this Equipment.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Unstable Glyphbridge // Sandswirl Wanderglyph
{3}{W}{W} — Artifact // Artifact Creature — Golem — rare
When this artifact enters, if you cast it, for each player, choose a creature with power 2 or less that player controls. Then destroy all creatures except creatures chosen this way.
Craft with artifact {3}{W}{W} ({3}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Flying
Whenever an opponent casts a spell during their turn, they can't attack you or planeswalkers you control this turn.
Each opponent who attacked you or a planeswalker you control this turn can't cast spells.

## Fungal Plots
{1}{G} — Enchantment — uncommon
{1}{G}, Exile a creature card from your graveyard: Create a 1/1 green Saproling creature token.
Sacrifice two Saprolings: You gain 2 life and draw a card.

## Gigantomancer
{7}{G} — Creature — Human Shaman — 1/1 — rare
{1}: Target creature you control has base power and toughness 7/7 until end of turn.

## Fuel the Flames
{2}{R} — Instant — uncommon
Fuel the Flames deals 2 damage to each creature.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Colossus of the Blood Age
{4}{R}{W} — Artifact Creature — Construct — 6/6 — uncommon
When this creature enters, it deals 3 damage to each opponent and you gain 3 life.
When this creature dies, discard any number of cards, then draw that many cards plus one.

## Jaya, Venerated Firemage
{4}{R} — Legendary Planeswalker — Jaya — uncommon
If another red source you control would deal damage to a permanent or player, it deals that much damage plus 1 to that permanent or player instead.
−2: Jaya deals 2 damage to any target.

## Infestation Expert // Infested Werewolf
{4}{G} — Creature — Human Werewolf // Creature — Werewolf — 3/4 — uncommon
Whenever this creature enters or attacks, create a 1/1 green Insect creature token.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 1/1 green Insect creature tokens.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Cavalier of Night
{2}{B}{B}{B} — Creature — Elemental Knight — 4/5 — mythic
Lifelink
When this creature enters, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
When this creature dies, return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Kiyomaro, First to Stand
{3}{W}{W} — Legendary Creature — Spirit — */* — rare
Kiyomaro's power and toughness are each equal to the number of cards in your hand.
As long as you have four or more cards in hand, Kiyomaro has vigilance.
Whenever Kiyomaro deals damage, if you have seven or more cards in hand, you gain 7 life.

## Chief of the Wilds
{2}{B}{G} — Legendary Creature — Wolf — 4/4 — mythic
Menace
Whenever another Wolf you control enters, put two +1/+1 counters on Chief of the Wilds.
If a triggered ability of another Wolf or battle you control triggers, that ability triggers an additional time.

## Resounding Scream
{2}{B} — Sorcery — common
Target player discards a card at random.
Cycling {5}{U}{B}{R} ({5}{U}{B}{R}, Discard this card: Draw a card.)
When you cycle this card, target player discards two cards at random.

## Run Out of Town
{3}{U} — Instant — common
The owner of target nonland permanent puts it on their choice of the top or bottom of their library.

## Hateful Eidolon
{B} — Enchantment Creature — Spirit — 1/2 — uncommon
Lifelink
Whenever an enchanted creature dies, draw a card for each Aura you controlled that was attached to it.

## Sea's Claim
{U} — Enchantment — Aura — common
Enchant land (Target a land as you cast this. This card enters attached to that land.)
Enchanted land is an Island.

## Taste of Blood
{B} — Sorcery — common
Taste of Blood deals 1 damage to target player or planeswalker and you gain 1 life.

## Nessian Asp
{4}{G} — Creature — Snake — 4/5 — uncommon
Reach
{6}{G}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)

## Evolved Sleeper
{B} — Creature — Human — 1/1 — rare
{B}: This creature becomes a Human Cleric with base power and toughness 2/2.
{1}{B}: If this creature is a Cleric, put a deathtouch counter on it and it becomes a Phyrexian Human Cleric with base power and toughness 3/3.
{1}{B}{B}: If this creature is a Phyrexian, put a +1/+1 counter on it, then you draw a card and you lose 1 life.

## Stormclaw Rager
{1}{B}{R} — Creature — Ogre Warrior — 2/2 — uncommon
{1}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature and draw a card. Activate only as a sorcery.

## Sinew Dancer
{W} — Creature — Phyrexian Soldier — 1/1 — common
{3}{W}, {T}: Tap target creature.
Corrupted — {W}, {T}: Tap target creature. Activate only if an opponent has three or more poison counters.

## Spellseeker
{2}{U} — Creature — Human Wizard — 1/1 — mythic
When this creature enters, you may search your library for an instant or sorcery card with mana value 2 or less, reveal it, put it into your hand, then shuffle.

## Planewide Celebration
{5}{G}{G} — Sorcery — rare
Choose four. You may choose the same mode more than once.
• Create a 2/2 Citizen creature token that's all colors.
• Return target permanent card from your graveyard to your hand.
• Proliferate.
• You gain 4 life.

## Flare of Faith
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's a Human, instead it gets +3/+3 and gains indestructible until end of turn.

## Ravenous Gigamole
{3}{B} — Creature — Mole Horror — 2/3 — common
When this creature enters, mill three cards. You may put a creature card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

## Escape Tunnel
(no cost) — Land — common
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
{T}, Sacrifice this land: Target creature with power 2 or less can't be blocked this turn.

## Scorned Villager // Moonscarred Werewolf
{1}{G} — Creature — Human Werewolf // Creature — Werewolf — 1/1 — common
{T}: Add {G}.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Vigilance
{T}: Add {G}{G}.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Swift Kick
{3}{R} — Instant — common
Target creature you control gets +1/+0 until end of turn. It fights target creature you don't control.

## Curious Homunculus // Voracious Reader
{1}{U} — Creature — Homunculus // Creature — Eldrazi Homunculus — 1/1 — uncommon
{T}: Add {C}. Spend this mana only to cast an instant or sorcery spell.
At the beginning of your upkeep, if there are three or more instant and/or sorcery cards in your graveyard, transform this creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Instant and sorcery spells you cast cost {1} less to cast.

## Palani's Hatcher
{3}{R}{G} — Creature — Dinosaur — 5/3 — rare
Other Dinosaurs you control have haste.
When this creature enters, create two 0/1 green Dinosaur Egg creature tokens.
At the beginning of combat on your turn, if you control one or more Eggs, sacrifice an Egg, then create a 3/3 green Dinosaur creature token.

## Spinerock Tyrant
{3}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever you cast an instant or sorcery spell with a single target, you may copy it. If you do, those spells gain wither. You may choose new targets for the copy.

## Apprentice Necromancer
{1}{B} — Creature — Zombie Wizard — 1/1 — uncommon
{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice it.

## Soul Snuffers
{2}{B}{B} — Creature — Elemental Shaman — 3/3 — uncommon
When this creature enters, put a -1/-1 counter on each creature.

## Vexing Beetle
{4}{G} — Creature — Insect — 3/3 — rare
This spell can't be countered.
This creature gets +3/+3 as long as no opponent controls a creature.

## Dual-Sun Adepts
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
Double strike
{5}: Creatures you control get +1/+1 until end of turn.

## Tomb Robber
{2}{B} — Creature — Human Pirate — 1/1 — rare
Menace
{1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Shapesharer
{1}{U} — Creature — Shapeshifter — 1/1 — rare
Changeling (This card is every creature type.)
{2}{U}: Target Shapeshifter becomes a copy of target creature until your next turn.

## Blooming Stinger
{1}{G} — Creature — Plant Scorpion — 2/2 — common
Deathtouch
When this creature enters, another target creature you control gains deathtouch until end of turn.

## Sylvan Messenger
{3}{G} — Creature — Elf — 2/2 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, reveal the top four cards of your library. Put all Elf cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Omniscience
{7}{U}{U}{U} — Enchantment — mythic
You may cast spells from your hand without paying their mana costs.

## Resplendent Mentor
{4}{W} — Creature — Kithkin Cleric — 2/2 — uncommon
White creatures you control have "{T}: You gain 1 life."

## Gaea's Cradle
(no cost) — Legendary Land — rare
{T}: Add {G} for each creature you control.

## Lecturing Scornmage
{B} — Creature — Human Warlock — 1/1 — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.

## Rem Karolus, Stalwart Slayer
{1}{R}{W} — Legendary Creature — Human Knight — 2/3 — rare
Flying, haste
If a spell would deal damage to you or another permanent you control, prevent that damage.
If a spell would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Revenant Patriarch
{4}{B} — Creature — Spirit — 4/3 — uncommon
When this creature enters, if {W} was spent to cast it, target player skips their next combat phase.
This creature can't block.

## Renegade Wheelsmith
{1}{R}{W} — Creature — Dwarf Pilot — 3/2 — uncommon
Whenever this creature becomes tapped, target creature can't block this turn.

## Seismic Monstrosaur
{4}{R}{R} — Creature — Dinosaur — 6/5 — common
Trample
{2}{R}, Sacrifice a land: Draw a card.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Outlaws' Merriment
{1}{R}{W}{W} — Enchantment — mythic
At the beginning of your upkeep, choose one at random. Create a red and white creature token with those characteristics.
• 3/1 Human Warrior with trample and haste.
• 2/1 Human Cleric with lifelink and haste.
• 1/2 Human Rogue with haste and "When this token enters, it deals 1 damage to any target."

## Tangle Angler
{3}{G} — Creature — Phyrexian Horror — 1/5 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{G}: Target creature blocks this creature this turn if able.

## Kitsa, Otterball Elite
{1}{U} — Legendary Creature — Otter Wizard — 1/3 — mythic
Vigilance
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{T}: Draw a card, then discard a card.
{2}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if Kitsa's power is 3 or greater.

## Mortal's Ardor
{W} — Instant — common
Target creature gets +1/+1 and gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Gorilla Titan
{3}{G}{G} — Creature — Ape — 4/4 — uncommon
Trample
This creature gets +4/+4 as long as there are no cards in your graveyard.

## Runaway Carriage
{4} — Artifact Creature — Construct — 5/6 — uncommon
Trample
When this creature attacks or blocks, sacrifice it at end of combat.

## Basri's Lieutenant
{3}{W} — Creature — Human Knight — 3/4 — rare
Vigilance, protection from multicolored
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever this creature or another creature you control dies, if it had a +1/+1 counter on it, create a 2/2 white Knight creature token with vigilance.

## Foundry of the Consuls
(no cost) — Land — uncommon
{T}: Add {C}.
{5}, {T}, Sacrifice this land: Create two 1/1 colorless Thopter artifact creature tokens with flying.

## Track Down
{1}{G} — Sorcery — common
Scry 3, then reveal the top card of your library. If it's a creature or land card, draw a card. (To scry 3, look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Seething Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.
Cycling {U}{B}{R} ({U}{B}{R}, Discard this card: Draw a card.)

## Wargling
{1}{G} — Creature — Wolf — 2/2 — common
Ferocious — Whenever this creature attacks while you control a creature with power 4 or greater, until end of turn, this creature gets +1/+0 and creatures you control gain trample.

## Scent of Cinder
{1}{R} — Sorcery — common
Reveal any number of red cards in your hand. Scent of Cinder deals X damage to any target, where X is the number of cards revealed this way.

## Omnath, Locus of the Void
{7} — Legendary Creature — Elemental — 6/6 — rare
Omnath gets +1/+1 for each unspent mana you have.
If you would lose unspent mana, that mana becomes colorless instead.
Landfall — Whenever a land you control enters, add {C}{C}.

## Maro
{2}{G}{G} — Creature — Elemental — */* — rare
Maro's power and toughness are each equal to the number of cards in your hand.

## Contested Game Ball
{2} — Artifact — uncommon
Whenever you're dealt combat damage, the attacking player gains control of this artifact and untaps it.
{2}, {T}: Draw a card and put a point counter on this artifact. Then if it has five or more point counters on it, sacrifice it and create a Treasure token.

## Perilous Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Island, Mountain, or Plains card, put it onto the battlefield tapped, then shuffle.
Cycling {U}{R}{W} ({U}{R}{W}, Discard this card: Draw a card.)

## Choose Your Weapon
{2}{G} — Instant — uncommon
Choose one —
• Two-Weapon Fighting — Double target creature's power and toughness until end of turn.
• Archery — This spell deals 5 damage to target creature with flying.

## Sneaky Snacker
{U}{B} — Creature — Faerie Rogue — 2/1 — common
Flying
When you draw your third card in a turn, return this card from your graveyard to the battlefield tapped.

## Wild Growth
{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional {G}.

## Full Throttle
{4}{R}{R} — Sorcery — rare
After this main phase, there are two additional combat phases.
At the beginning of each combat this turn, untap all creatures that attacked this turn.

## Mulch
{1}{G} — Sorcery — common
Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

## Manabarbs
{3}{R} — Enchantment — rare
Whenever a player taps a land for mana, this enchantment deals 1 damage to that player.

## Staff of the Flame Magus
{3} — Artifact — uncommon
Whenever you cast a red spell or a Mountain you control enters, you gain 1 life.

## Racers' Scoreboard
{4} — Artifact — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this artifact enters, draw two cards, then discard a card.
Max speed — Spells you cast cost {1} less to cast.

## Scrapshooter
{1}{G}{G} — Creature — Raccoon Archer — 4/4 — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.)
Reach
When this creature enters, if the gift was promised, destroy target artifact or enchantment an opponent controls.

## Peerless Ropemaster
{4}{U} — Creature — Human Rogue — 4/4 — common
When this creature enters, return up to one target tapped creature to its owner's hand.

## Spider-Suit
{1} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2 and is a Spider Hero in addition to its other types.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Spreading Plague
{4}{B} — Enchantment — rare
Whenever a creature enters, destroy all other creatures that share a color with it. They can't be regenerated.

## Creeping Mold
{2}{G}{G} — Sorcery — uncommon
Destroy target artifact, enchantment, or land.

## Basilica Bell-Haunt
{W}{W}{B}{B} — Creature — Spirit — 3/4 — uncommon
When this creature enters, each opponent discards a card and you gain 3 life.

## Shard Volley
{R} — Instant — common
As an additional cost to cast this spell, sacrifice a land.
Shard Volley deals 3 damage to any target.

## Samwise Gamgee
{G}{W} — Legendary Creature — Halfling Peasant — 2/2 — rare
Whenever another nontoken creature you control enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Sacrifice three Foods: Return target historic card from your graveyard to your hand. (Artifacts, legendaries, and Sagas are historic.)

## Inviolability
{1}{W} — Enchantment — Aura — common
Enchant creature
Prevent all damage that would be dealt to enchanted creature.

## Heart of Kiran
{2} — Legendary Artifact — Vehicle — 4/4 — mythic
Flying, vigilance
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)
You may remove a loyalty counter from a planeswalker you control rather than pay Heart of Kiran's crew cost.

## Patriar's Seal
{3} — Artifact — uncommon
{T}: Add one mana of any color.
{1}, {T}: Untap target legendary creature you control.

## Break Asunder
{2}{G}{G} — Sorcery — common
Destroy target artifact or enchantment.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Spiraling Embers
{3}{R} — Sorcery — Arcane — common
Spiraling Embers deals damage to any target equal to the number of cards in your hand.

## Palisade Giant
{4}{W}{W} — Creature — Giant Soldier — 2/7 — rare
All damage that would be dealt to you and other permanents you control is dealt to this creature instead.

## Toothy, Imaginary Friend
{3}{U} — Legendary Creature — Illusion — 1/1 — rare
Partner with Pir, Imaginative Rascal (When this creature enters, target player may put Pir into their hand from their library, then shuffle.)
Whenever you draw a card, put a +1/+1 counter on Toothy.
When Toothy leaves the battlefield, draw a card for each +1/+1 counter on it.

## Stoic Sphinx
{2}{U}{U} — Creature — Sphinx — 5/3 — rare
Flash
Flying
This creature has hexproof as long as you haven't cast a spell this turn.

## Eradicate
{2}{B}{B} — Sorcery — uncommon
Exile target nonblack creature. Search its controller's graveyard, hand, and library for all cards with the same name as that creature and exile them. Then that player shuffles.

## Twinflame Tyrant
{3}{R}{R} — Creature — Dragon — 3/5 — mythic
Flying
If a source you control would deal damage to an opponent or a permanent an opponent controls, it deals double that damage instead.

## Consume Strength
{1}{B}{G} — Instant — common
Target creature gets +2/+2 until end of turn. Another target creature gets -2/-2 until end of turn.

## Emergent Sequence
{1}{G} — Sorcery — uncommon
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. That land becomes a 0/0 green and blue Fractal creature that's still a land. Put a +1/+1 counter on it for each land you had enter the battlefield under your control this turn.

## Ioreth of the Healing House
{2}{U} — Legendary Creature — Human Cleric — 1/4 — uncommon
{T}: Untap another target permanent.
{T}: Untap two other target legendary creatures.
