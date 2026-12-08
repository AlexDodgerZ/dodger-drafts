# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

- `tokens`: Creature tokens (a wide board, creatures to sacrifice).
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
- `scry`: Scry sources, for payoffs that trigger on scry.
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
- `auras`: Auras: cards that count, fetch or reward Auras (computed from the type line).
- `cycling`: Cycling cards (payoffs for cycling or discarding them).
- `treasure`: Treasure makers (cards that count or spend Treasures).
- `defender`: Creatures with defender (payoffs that count them or let them attack).
- `gold`: Multicolored cards (payoffs for casting or controlling them).
- `colorless`: Colorless spells and creatures ("colorless spells you cast", "another colorless creature").
- `untap`: Ways to untap it (inspired, "whenever this becomes untapped").
- `flash`: Instants and flash cards ("whenever you cast a spell during an opponent's turn").
- `activated-ability`: Creatures with activated abilities (cost reducers, "whenever you activate an ability").
- `dice`: Cards that roll dice ("whenever you roll one or more dice").
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
- `time-counters`: Moves time counters on other things (Rift Elemental, Timecrafting, Jhoira's Timebug): wants cards that carry them.
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `removal`: Removal that kills ("whenever a creature an opponent controls dies"); supplied by the removal role.
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Spellshock
{2}{R} — Enchantment — uncommon
Whenever a player casts a spell, this enchantment deals 2 damage to that player.

## Ritual of the Machine
{2}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Gain control of target nonartifact, nonblack creature.

## Moat
{2}{W}{W} — Enchantment — rare
Creatures without flying can't attack.

## Anarchist
{4}{R} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may return target sorcery card from your graveyard to your hand.

## Balduvian Trading Post
(no cost) — Land — rare
If this land would enter, sacrifice an untapped Mountain instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {C}{R}.
{1}, {T}: This land deals 1 damage to target attacking creature.

## Warrior en-Kor
{W}{W} — Creature — Kor Warrior Knight — 2/2 — uncommon
{0}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature you control instead.

## Benalish Trapper
{1}{W} — Creature — Human Soldier — 1/2 — common
{W}, {T}: Tap target creature.

## Lion's Eye Diamond
{0} — Artifact — rare
Discard your hand, Sacrifice this artifact: Add three mana of any one color. Activate only as an instant.

## Spitting Hydra
{3}{R}{R} — Creature — Hydra — 0/0 — rare
This creature enters with four +1/+1 counters on it.
{1}{R}, Remove a +1/+1 counter from this creature: It deals 1 damage to target creature.

## Seething Anger
{R} — Sorcery — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target creature gets +3/+0 until end of turn.

## Orim, Samite Healer
{1}{W}{W} — Legendary Creature — Human Cleric — 1/3 — rare
{T}: Prevent the next 3 damage that would be dealt to any target this turn.

## Basal Thrull
{B}{B} — Creature — Thrull — 1/2 — common
{T}, Sacrifice this creature: Add {B}{B}.

## Mind Twist
{X}{B} — Sorcery — rare
Target player discards X cards at random.

## Yawgmoth's Bargain
{4}{B}{B} — Enchantment — rare
Skip your draw step.
Pay 1 life: Draw a card.

## Triangle of War
{1} — Artifact — rare
{2}, Sacrifice this artifact: Target creature you control fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Saproling Burst
{4}{G} — Enchantment — rare
Fading 7 (This enchantment enters with seven fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this enchantment: Create a green Saproling creature token. It has "This token's power and toughness are each equal to the number of fade counters on Saproling Burst."
When this enchantment leaves the battlefield, destroy all tokens created with this enchantment. They can't be regenerated.

## Acidic Sliver
{B}{R} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{2}, Sacrifice this permanent: This permanent deals 2 damage to any target."

## Pain // Suffering
{B} // {3}{R} — Sorcery // Sorcery — uncommon
Target player discards a card. // Destroy target land.

## Cabal Ritual
{1}{B} — Instant — common
Add {B}{B}{B}.
Threshold — Add {B}{B}{B}{B}{B} instead if there are seven or more cards in your graveyard.

## Lurking Evil
{B}{B}{B} — Enchantment — rare
Pay half your life, rounded up: This enchantment becomes a 4/4 Phyrexian Horror creature with flying.

## Cursed Scroll
{1} — Artifact — rare
{3}, {T}: Choose a card name, then reveal a card at random from your hand. If that card has the chosen name, this artifact deals 2 damage to any target.

## Time Walk
{1}{U} — Sorcery — rare
Take an extra turn after this one.

## Psychatog
{1}{U}{B} — Creature — Atog — 1/2 — uncommon
Discard a card: This creature gets +1/+1 until end of turn.
Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

## Avenging Angel
{3}{W}{W} — Creature — Angel — 3/3 — rare
Flying
When this creature dies, you may put it on top of its owner's library.

## Mawcor
{3}{U}{U} — Creature — Beast — 3/3 — rare
Flying
{T}: This creature deals 1 damage to any target.

## Stoic Champion
{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Whenever a player cycles a card, this creature gets +2/+2 until end of turn.

## Mox Pearl
{0} — Artifact — rare
{T}: Add {W}.

## Manabond
{G} — Enchantment — rare
At the beginning of your end step, you may reveal your hand and put all land cards from it onto the battlefield. If you do, discard your hand.

## Tolarian Academy
(no cost) — Legendary Land — rare
{T}: Add {U} for each artifact you control.

## Victual Sliver
{G}{W} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{2}, Sacrifice this permanent: You gain 4 life."

## Urza's Bauble
{0} — Artifact — uncommon
{T}, Sacrifice this artifact: Look at a card at random in target player's hand. You draw a card at the beginning of the next turn's upkeep.

## Gerrard's Battle Cry
{W} — Enchantment — rare
{2}{W}: Creatures you control get +1/+1 until end of turn.

## Pegasus Stampede
{1}{W} — Sorcery — uncommon
Buyback—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Create a 1/1 white Pegasus creature token with flying.

## Juzám Djinn
{2}{B}{B} — Creature — Djinn — 5/5 — rare
At the beginning of your upkeep, this creature deals 1 damage to you.

## Tendrils of Agony
{2}{B}{B} — Sorcery — uncommon
Target player loses 2 life and you gain 2 life.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Ancestral Recall
{U} — Instant — rare
Target player draws three cards.

## Mox Jet
{0} — Artifact — rare
{T}: Add {B}.

## Mogg Conscripts
{R} — Creature — Goblin — 2/2 — common
This creature can't attack unless you've cast a creature spell this turn.

## Boomerang
{U}{U} — Instant — common
Return target permanent to its owner's hand.

## Spirit en-Kor
{3}{W} — Creature — Kor Spirit — 2/2 — common
Flying
{0}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature you control instead.

## Sinkhole
{B}{B} — Sorcery — common
Destroy target land.

## Provoke
{1}{G} — Instant — common
Untap target creature you don't control. That creature blocks this turn if able.
Draw a card.

## All Hallow's Eve
{2}{B}{B} — Sorcery — rare
Exile All Hallow's Eve with two scream counters on it.
At the beginning of your upkeep, if this card is exiled with a scream counter on it, remove a scream counter from it. If there are no more scream counters on it, put it into your graveyard and each player returns all creature cards from their graveyard to the battlefield.

## Fanning the Flames
{X}{R}{R} — Sorcery — uncommon
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Fanning the Flames deals X damage to any target.

## Annul
{U} — Instant — uncommon
Counter target artifact or enchantment spell.

## Wood Sage
{G}{U} — Creature — Human Druid — 1/1 — rare
{T}: Choose a creature card name. Reveal the top four cards of your library and put all of them with that name into your hand. Put the rest into your graveyard.

## Anoint
{W} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Prevent the next 3 damage that would be dealt to target creature this turn.

## Palinchron
{5}{U}{U} — Creature — Illusion — 4/5 — rare
Flying
When this creature enters, untap up to seven lands.
{2}{U}{U}: Return this creature to its owner's hand.

## Tormod's Crypt
{0} — Artifact — uncommon
{T}, Sacrifice this artifact: Exile target player's graveyard.

## Mogg Infestation
{3}{R}{R} — Sorcery — rare
Destroy all creatures target player controls. For each creature that died this way, that player creates two 1/1 red Goblin creature tokens.

## Commander Greven il-Vec
{3}{B}{B}{B} — Legendary Creature — Phyrexian Human Warrior — 7/5 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
When Commander Greven il-Vec enters, sacrifice a creature.

## Ebon Stronghold
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B}.
{T}, Sacrifice this land: Add {B}{B}.

## Death's Duet
{2}{B} — Sorcery — common
Return two target creature cards from your graveyard to your hand.

## Soltari Emissary
{1}{W} — Creature — Soltari Soldier — 2/1 — rare
{W}: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

## Scrivener
{4}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, you may return target instant card from your graveyard to your hand.

## Recurring Nightmare
{2}{B} — Enchantment — rare
Sacrifice a creature, Return this enchantment to its owner's hand: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Claws of Wirewood
{3}{G} — Sorcery — uncommon
Claws of Wirewood deals 3 damage to each creature with flying and each player.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Astral Slide
{2}{W} — Enchantment — uncommon
Whenever a player cycles a card, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.

## Brain Freeze
{1}{U} — Instant — uncommon
Target player mills three cards.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Blazing Specter
{2}{B}{R} — Creature — Specter — 2/2 — rare
Flying, haste
Whenever this creature deals combat damage to a player, that player discards a card.

## Sandstone Warrior
{2}{R}{R} — Creature — Human Soldier Warrior — 1/3 — common
First strike (This creature deals combat damage before creatures without first strike.)
{R}: This creature gets +1/+0 until end of turn.

## Verdant Touch
{1}{G} — Sorcery — rare
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target land becomes a 2/2 creature that's still a land. (This effect lasts indefinitely.)

## Thalakos Seer
{U}{U} — Creature — Thalakos Wizard — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
When this creature leaves the battlefield, draw a card.

## Cataclysm
{2}{W}{W} — Sorcery — rare
Each player chooses from among the permanents they control an artifact, a creature, an enchantment, and a land, then sacrifices the rest.

## Karn, Silver Golem
{5} — Legendary Artifact Creature — Golem — 4/4 — rare
Whenever Karn blocks or becomes blocked, it gets -4/+4 until end of turn.
{1}: Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn.

## Knight of Stromgald
{B}{B} — Creature — Human Knight — 2/1 — uncommon
Protection from white
{B}: This creature gains first strike until end of turn.
{B}{B}: This creature gets +1/+0 until end of turn.

## Adun Oakenshield
{B}{R}{G} — Legendary Creature — Human Knight — 1/2 — rare
{B}{R}{G}, {T}: Return target creature card from your graveyard to your hand.

## Balduvian Conjurer
{1}{U} — Creature — Human Wizard — 0/2 — uncommon
{T}: Target snow land becomes a 2/2 creature until end of turn. It's still a land.

## Fork
{R}{R} — Instant — rare
Copy target instant or sorcery spell, except that the copy is red. You may choose new targets for the copy.

## Yawgmoth's Will
{2}{B} — Sorcery — rare
Until end of turn, you may play lands and cast spells from your graveyard.
If a card would be put into your graveyard from anywhere this turn, exile that card instead.

## Forbid
{1}{U}{U} — Instant — uncommon
Buyback—Discard two cards. (You may discard two cards in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Counter target spell.

## Fumarole
{3}{B}{R} — Sorcery — uncommon
As an additional cost to cast this spell, pay 3 life.
Destroy target creature and target land.

## Angus Mackenzie
{G}{W}{U} — Legendary Creature — Human Cleric — 2/2 — rare
{G}{W}{U}, {T}: Prevent all combat damage that would be dealt this turn. Activate only before the combat damage step.

## Thopter Squadron
{5} — Artifact Creature — Thopter — 0/0 — rare
Flying
This creature enters with three +1/+1 counters on it.
{1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only as a sorcery.
{1}, Sacrifice another Thopter: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Wheel of Fortune
{2}{R} — Sorcery — rare
Each player discards their hand, then draws seven cards.

## Lightning Blast
{3}{R} — Instant — uncommon
Lightning Blast deals 4 damage to any target.

## Winds of Change
{R} — Sorcery — uncommon
Each player shuffles the cards from their hand into their library, then draws that many cards.

## Mana Flare
{2}{R} — Enchantment — rare
Whenever a player taps a land for mana, that player adds one mana of any type that land produced.

## Kjeldoran Outpost
(no cost) — Land — rare
If this land would enter, sacrifice a Plains instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {W}.
{1}{W}, {T}: Create a 1/1 white Soldier creature token.

## Carnophage
{B} — Creature — Zombie — 2/2 — common
At the beginning of your upkeep, tap this creature unless you pay 1 life.

## Ring of Gix
{3} — Artifact — rare
Echo {3} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{1}, {T}: Tap target artifact, creature, or land.

## Glacial Chasm
(no cost) — Land — uncommon
Cumulative upkeep—Pay 2 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this land enters, sacrifice a land.
Creatures you control can't attack.
Prevent all damage that would be dealt to you.

## Donate
{2}{U} — Sorcery — rare
Target player gains control of target permanent you control.

## Farrel's Zealot
{1}{W}{W} — Creature — Human — 2/2 — common
Whenever this creature attacks and isn't blocked, you may have it deal 3 damage to target creature. If you do, this creature assigns no combat damage this turn.

## Parallax Wave
{2}{W}{W} — Enchantment — rare
Fading 5 (This enchantment enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this enchantment: Exile target creature.
When this enchantment leaves the battlefield, each player returns to the battlefield all cards they own exiled with it.

## Repel
{3}{U} — Instant — common
Put target creature on top of its owner's library.

## Death Wish
{1}{B}{B} — Sorcery — rare
You may put a card you own from outside the game into your hand. You lose half your life, rounded up. Exile Death Wish.

## Sidar Jabari
{3}{W} — Legendary Creature — Human Knight — 2/2 — rare
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
Whenever Sidar Jabari attacks, tap target creature defending player controls.

## Vesuvan Doppelganger
{3}{U}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it doesn't copy that creature's color and it has "At the beginning of your upkeep, you may have this creature become a copy of target creature, except it doesn't copy that creature's color and it has this ability."

## Time Elemental
{2}{U} — Creature — Elemental — 0/2 — rare
When this creature attacks or blocks, at end of combat, sacrifice it and it deals 5 damage to you.
{2}{U}{U}, {T}: Return target permanent that isn't enchanted to its owner's hand.

## Recycle
{4}{G}{G} — Enchantment — rare
Skip your draw step.
Whenever you play a card, draw a card.
Your maximum hand size is two.

## Demonic Consultation
{B} — Instant — uncommon
Choose a card name. Exile the top six cards of your library, then reveal cards from the top of your library until you reveal a card with the chosen name. Put that card into your hand and exile all other cards revealed this way.

## Sphere of Resistance
{2} — Artifact — rare
Spells cost {1} more to cast.

## Intuition
{2}{U} — Instant — rare
Search your library for three cards and reveal them. Target opponent chooses one. Put that card into your hand and the rest into your graveyard. Then shuffle.

## Zuran Spellcaster
{2}{U} — Creature — Human Wizard — 1/1 — common
{T}: This creature deals 1 damage to any target.

## Spike Feeder
{1}{G}{G} — Creature — Spike — 0/0 — special
This creature enters with two +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
Remove a +1/+1 counter from this creature: You gain 2 life.

## Sacrifice
{B} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Add an amount of {B} equal to the sacrificed creature's mana value.

## Dauthi Mercenary
{2}{B} — Creature — Dauthi Knight Mercenary — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
{1}{B}: This creature gets +1/+0 until end of turn.

## Lightning Dragon
{2}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Echo {2}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{R}: This creature gets +1/+0 until end of turn.

## Reprocess
{2}{B}{B} — Sorcery — rare
Sacrifice any number of artifacts, creatures, and/or lands. Draw a card for each permanent sacrificed this way.

## Dracoplasm
{U}{R} — Creature — Shapeshifter — 0/0 — rare
Flying
As this creature enters, sacrifice any number of creatures. This creature's power becomes the total power of those creatures and its toughness becomes their total toughness.
{R}: This creature gets +1/+0 until end of turn.

## Wake of Destruction
{3}{R}{R}{R} — Sorcery — rare
Destroy target land and all other lands with the same name as that land.

## Fugue
{3}{B}{B} — Sorcery — uncommon
Target player discards three cards.

## Kjeldoran Dead
{B} — Creature — Skeleton — 3/1 — common
When this creature enters, sacrifice a creature.
{B}: Regenerate this creature.

## Dungeon Shade
{3}{B} — Creature — Shade Spirit — 1/1 — common
Flying
{B}: This creature gets +1/+1 until end of turn.

## Phyrexian Defiler
{2}{B}{B} — Creature — Phyrexian Carrier — 3/3 — uncommon
{T}, Sacrifice this creature: Target creature gets -3/-3 until end of turn.

## Candelabra of Tawnos
{1} — Artifact — rare
{X}, {T}: Untap X target lands.

## Masticore
{4} — Artifact Creature — Masticore — 4/4 — rare
At the beginning of your upkeep, sacrifice this creature unless you discard a card.
{2}: This creature deals 1 damage to target creature.
{2}: Regenerate this creature.

## Orcish Cannoneers
{1}{R}{R} — Creature — Orc Warrior — 1/3 — uncommon
{T}: This creature deals 2 damage to any target and 3 damage to you.

## Mana Breach
{2}{U} — Enchantment — uncommon
Whenever a player casts a spell, that player returns a land they control to its owner's hand.

## Empyrial Armor
{1}{W}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 for each card in your hand.

## Silver Wyvern
{3}{U}{U} — Creature — Drake — 4/3 — rare
Flying
{U}: Change the target of target spell or ability that targets only this creature. The new target must be a creature.

## Icatian Scout
{W} — Creature — Human Soldier Scout — 1/1 — common
{1}, {T}: Target creature gains first strike until end of turn.

## Selenia, Dark Angel
{3}{W}{B} — Legendary Creature — Phyrexian Angel — 3/3 — rare
Flying
Pay 2 life: Return Selenia to its owner's hand.

## Deftblade Elite
{W} — Creature — Human Soldier — 1/1 — common
Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)
{1}{W}: Prevent all combat damage that would be dealt to and dealt by this creature this turn.

## Ivory Tower
{1} — Artifact — uncommon
At the beginning of your upkeep, you gain X life, where X is the number of cards in your hand minus 4.

## Shield Sphere
{0} — Artifact Creature — Wall — 0/6 — uncommon
Defender
Whenever this creature blocks, put a -0/-1 counter on it.

## Fledgling Djinn
{1}{B} — Creature — Djinn — 2/2 — common
Flying
At the beginning of your upkeep, this creature deals 1 damage to you.

## Hecatomb
{1}{B}{B} — Enchantment — rare
When this enchantment enters, sacrifice this enchantment unless you sacrifice four creatures.
Tap an untapped Swamp you control: This enchantment deals 1 damage to any target.

## Muscle Sliver
{1}{G} — Creature — Sliver — 1/1 — common
All Sliver creatures get +1/+1.

## Keldon Necropolis
(no cost) — Legendary Land — rare
{T}: Add {C}.
{4}{R}, {T}, Sacrifice a creature: Keldon Necropolis deals 2 damage to any target.

## Krakilin
{X}{G}{G} — Creature — Beast — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
{1}{G}: Regenerate this creature.

## Phantom Nomad
{1}{W} — Creature — Spirit Nomad — 0/0 — common
This creature enters with two +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## Cloud Spirit
{2}{U} — Creature — Spirit — 3/1 — common
Flying
This creature can block only creatures with flying.

## Capsize
{1}{U}{U} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Return target permanent to its owner's hand.

## Rescind
{1}{U}{U} — Instant — common
Return target permanent to its owner's hand.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Crashing Boars
{3}{G}{G} — Creature — Boar — 4/4 — uncommon
Whenever this creature attacks, defending player chooses an untapped creature they control. That creature blocks this creature this turn if able.

## Mox Sapphire
{0} — Artifact — rare
{T}: Add {U}.

## Smokestack
{4} — Artifact — rare
At the beginning of your upkeep, you may put a soot counter on this artifact.
At the beginning of each player's upkeep, that player sacrifices a permanent of their choice for each soot counter on this artifact.

## Death Pits of Rath
{3}{B}{B} — Enchantment — rare
Whenever a creature is dealt damage, destroy it. It can't be regenerated.

## Mnemonic Sliver
{2}{U} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{2}, Sacrifice this permanent: Draw a card."

## Timetwister
{2}{U} — Sorcery — rare
Each player shuffles their hand and graveyard into their library, then draws seven cards. (Then put Timetwister into its owner's graveyard.)

## Tradewind Rider
{3}{U} — Creature — Spirit — 1/4 — rare
Flying
{T}, Tap two untapped creatures you control: Return target permanent to its owner's hand.

## Soldevi Machinist
{1}{U} — Creature — Human Wizard Artificer — 1/1 — uncommon
{T}: Add {C}{C}. Spend this mana only to activate abilities of artifacts.

## Ankh of Mishra
{2} — Artifact — rare
Whenever a land enters, this artifact deals 2 damage to that land's controller.

## Story Circle
{1}{W}{W} — Enchantment — rare
As this enchantment enters, choose a color.
{W}: The next time a source of your choice of the chosen color would deal damage to you this turn, prevent that damage.

## Flame Wave
{3}{R}{R}{R}{R} — Sorcery — uncommon
Flame Wave deals 4 damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.

## Choking Sands
{1}{B}{B} — Sorcery — common
Destroy target non-Swamp land. If that land was nonbasic, Choking Sands deals 2 damage to the land's controller.

## Zhalfirin Crusader
{1}{W}{W} — Creature — Human Knight — 2/2 — rare
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{1}{W}: The next 1 damage that would be dealt to this creature this turn is dealt to any target instead.

## Intruder Alarm
{2}{U} — Enchantment — rare
Creatures don't untap during their controllers' untap steps.
Whenever a creature enters, untap all creatures.

## Soltari Trooper
{1}{W} — Creature — Soltari Soldier — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature attacks, it gets +1/+1 until end of turn.

## Sarcomancy
{B} — Enchantment — rare
When this enchantment enters, create a 2/2 black Zombie creature token.
At the beginning of your upkeep, if there are no Zombies on the battlefield, this enchantment deals 1 damage to you.

## Skyshroud Vampire
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
Flying
Discard a creature card: This creature gets +2/+2 until end of turn.

## Zombie Master
{1}{B}{B} — Creature — Zombie — 2/3 — rare
Other Zombie creatures have swampwalk. (They can't be blocked as long as defending player controls a Swamp.)
Other Zombies have "{B}: Regenerate this permanent."

## Whispers of the Muse
{U} — Instant — special
Buyback {5} (You may pay an additional {5} as you cast this spell. If you do, put this card into your hand as it resolves.)
Draw a card.

## Remove Soul
{1}{U} — Instant — common
Counter target creature spell.

## Living Wish
{1}{G} — Sorcery — rare
You may reveal a creature or land card you own from outside the game and put it into your hand. Exile Living Wish.

## Wall of Essence
{1}{W} — Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
Whenever this creature is dealt combat damage, you gain that much life.

## Drop of Honey
{G} — Enchantment — rare
At the beginning of your upkeep, destroy the creature with the least power. It can't be regenerated. If two or more creatures are tied for least power, you choose one of them.
When there are no creatures on the battlefield, sacrifice this enchantment.

## Soltari Champion
{2}{W} — Creature — Soltari Soldier — 2/2 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature attacks, other creatures you control get +1/+1 until end of turn.

## Phyrexian Portal
{3} — Artifact — rare
{3}: If your library has ten or more cards in it, target opponent looks at the top ten cards of your library and separates them into two face-down piles. Exile one of those piles. Search the other pile for a card, put it into your hand, then shuffle the rest of that pile into your library.

## Ogre Shaman
{3}{R}{R} — Creature — Ogre Shaman — 3/3 — rare
{2}, Discard a card at random: This creature deals 2 damage to any target.

## Order of the White Shield
{W}{W} — Creature — Human Knight — 2/1 — uncommon
Protection from black
{W}: This creature gains first strike until end of turn.
{W}{W}: This creature gets +1/+0 until end of turn.

## Chimeric Idol
{3} — Artifact — uncommon
{0}: Tap all lands you control. This artifact becomes a 3/3 Turtle artifact creature until end of turn.

## Mogg Maniac
{1}{R} — Creature — Goblin — 1/1 — uncommon
Whenever this creature is dealt damage, it deals that much damage to target opponent or planeswalker.

## Meditate
{2}{U} — Instant — rare
Draw four cards. You skip your next turn.

## Crovax the Cursed
{2}{B}{B} — Legendary Creature — Vampire Noble — 0/0 — rare
Crovax enters with four +1/+1 counters on it.
At the beginning of your upkeep, you may sacrifice a creature. If you do, put a +1/+1 counter on Crovax. If you don't, remove a +1/+1 counter from Crovax.
{B}: Crovax gains flying until end of turn.

## Putrid Imp
{B} — Creature — Zombie Imp — 1/1 — common
Discard a card: This creature gains flying until end of turn.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and can't block.

## Aether Mutation
{3}{G}{U} — Sorcery — uncommon
Return target creature to its owner's hand. Create X 1/1 green Saproling creature tokens, where X is that creature's mana value.

## Humility
{2}{W}{W} — Enchantment — rare
All creatures lose all abilities and have base power and toughness 1/1.

## Lake of the Dead
(no cost) — Land — rare
If this land would enter, sacrifice a Swamp instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {B}.
{T}, Sacrifice a Swamp: Add {B}{B}{B}{B}.

## Order of Leitbur
{W}{W} — Creature — Human Cleric Knight — 2/1 — common
Protection from black
{W}: This creature gains first strike until end of turn.
{W}{W}: This creature gets +1/+0 until end of turn.

## Carnassid
{4}{G}{G} — Creature — Beast — 5/4 — rare
Trample
{1}{G}: Regenerate this creature.

## Atog
{1}{R} — Creature — Atog — 1/2 — uncommon
Sacrifice an artifact: This creature gets +2/+2 until end of turn.

## Searing Touch
{R} — Instant — uncommon
Buyback {4} (You may pay an additional {4} as you cast this spell. If you do, put this card into your hand as it resolves.)
Searing Touch deals 1 damage to any target.

## Deadshot
{3}{R} — Sorcery — rare
Tap target creature. It deals damage equal to its power to another target creature.

## Soltari Guerrillas
{2}{R}{W} — Creature — Soltari Soldier — 3/2 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
{0}: The next time this creature would deal combat damage to an opponent this turn, it deals that damage to target creature instead.

## Goblin Lackey
{R} — Creature — Goblin — 1/1 — uncommon
Whenever this creature deals damage to a player, you may put a Goblin permanent card from your hand onto the battlefield.

## Mindstab Thrull
{1}{B}{B} — Creature — Thrull — 2/2 — common
Whenever this creature attacks and isn't blocked, you may sacrifice it. If you do, defending player discards three cards.

## Grizzly Fate
{3}{G}{G} — Sorcery — uncommon
Create two 2/2 green Bear creature tokens.
Threshold — Create four 2/2 green Bear creature tokens instead if there are seven or more cards in your graveyard.
Flashback {5}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Flowstone Wyvern
{3}{R}{R} — Creature — Drake — 3/3 — rare
Flying
{R}: This creature gets +2/-2 until end of turn.

## Stronghold Assassin
{1}{B}{B} — Creature — Phyrexian Zombie Assassin — 2/1 — rare
{T}, Sacrifice a creature: Destroy target nonblack creature.

## Illusions of Grandeur
{3}{U} — Enchantment — rare
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this enchantment enters, you gain 20 life.
When this enchantment leaves the battlefield, you lose 20 life.

## Kaervek's Torch
{X}{R} — Sorcery — common
As long as Kaervek's Torch is on the stack, spells that target it cost {2} more to cast.
Kaervek's Torch deals X damage to any target.

## Shadow Rift
{U} — Instant — common
Target creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)
Draw a card.

## Copy Artifact
{1}{U} — Enchantment — rare
You may have this enchantment enter as a copy of any artifact on the battlefield, except it's an enchantment in addition to its other types.

## Wall of Souls
{1}{B} — Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
Whenever this creature is dealt combat damage, it deals that much damage to target opponent or planeswalker.

## Gallantry
{1}{W} — Instant — uncommon
Target blocking creature gets +4/+4 until end of turn.
Draw a card.

## Lotus Petal
{0} — Artifact — common
{T}, Sacrifice this artifact: Add one mana of any color.

## Mox Diamond
{0} — Artifact — rare
If this artifact would enter, you may discard a land card instead. If you do, put this artifact onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add one mana of any color.

## Exile
{2}{W} — Instant — rare
Exile target nonwhite attacking creature. You gain life equal to its toughness.

## Mox Emerald
{0} — Artifact — rare
{T}: Add {G}.

## Rathi Dragon
{2}{R}{R} — Creature — Dragon — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, sacrifice it unless you sacrifice two Mountains.

## Dauthi Slayer
{B}{B} — Creature — Dauthi Soldier — 2/2 — special
Shadow (This creature can block or be blocked by only creatures with shadow.)
This creature attacks each combat if able.

## Black Vise
{1} — Artifact — uncommon
As this artifact enters, choose an opponent.
At the beginning of the chosen player's upkeep, this artifact deals X damage to that player, where X is the number of cards in their hand minus 4.

## Erratic Portal
{4} — Artifact — rare
{1}, {T}: Return target creature to its owner's hand unless its controller pays {1}.

## Tinder Wall
{G} — Creature — Plant Wall — 0/3 — common
Defender (This creature can't attack.)
Sacrifice this creature: Add {R}{R}.
{R}, Sacrifice this creature: It deals 2 damage to target creature it's blocking.

## Survival of the Fittest
{1}{G} — Enchantment — rare
{G}, Discard a creature card: Search your library for a creature card, reveal that card, put it into your hand, then shuffle.

## Legacy's Allure
{U}{U} — Enchantment — uncommon
At the beginning of your upkeep, you may put a treasure counter on this enchantment.
Sacrifice this enchantment: Gain control of target creature with power less than or equal to the number of treasure counters on this enchantment. (This effect lasts indefinitely.)

## Pandemonium
{3}{R} — Enchantment — special
Whenever a creature enters, that creature's controller may have it deal damage equal to its power to any target of their choice.

## Mox Ruby
{0} — Artifact — rare
{T}: Add {R}.

## Soldevi Excavations
(no cost) — Land — rare
If this land would enter, sacrifice an untapped Island instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {C}{U}.
{1}, {T}: Scry 1.

## Order of the Ebon Hand
{B}{B} — Creature — Cleric Knight — 2/1 — common
Protection from white
{B}: This creature gains first strike until end of turn.
{B}{B}: This creature gets +1/+0 until end of turn.

## Heart of Yavimaya
(no cost) — Land — rare
If this land would enter, sacrifice a Forest instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {G}.
{T}: Target creature gets +1/+1 until end of turn.

## Osai Vultures
{1}{W} — Creature — Bird — 1/1 — common
Flying
At the beginning of each end step, if a creature died this turn, put a carrion counter on this creature.
Remove two carrion counters from this creature: This creature gets +1/+1 until end of turn.

## Armor of Thorns
{1}{G} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant nonblack creature
Enchanted creature gets +2/+2.

## Expunge
{2}{B} — Instant — common
Destroy target nonartifact, nonblack creature. It can't be regenerated.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sliver Queen
{W}{U}{B}{R}{G} — Legendary Creature — Sliver — 7/7 — rare
{2}: Create a 1/1 colorless Sliver creature token.

## Waterfront Bouncer
{1}{U} — Creature — Merfolk Spellshaper — 1/1 — common
{U}, {T}, Discard a card: Return target creature to its owner's hand.

## Magmasaur
{3}{R}{R} — Creature — Elemental Dinosaur — 0/0 — rare
This creature enters with five +1/+1 counters on it.
At the beginning of your upkeep, you may remove a +1/+1 counter from this creature. If you don't, sacrifice this creature and it deals damage equal to the number of +1/+1 counters on it to each creature without flying and each player.

## Wind Dancer
{1}{U} — Creature — Faerie — 1/1 — uncommon
Flying
{T}: Target creature gains flying until end of turn.

## Lat-Nam's Legacy
{1}{U} — Instant — common
Shuffle a card from your hand into your library. If you do, draw two cards at the beginning of the next turn's upkeep.

## Kismet
{3}{W} — Enchantment — uncommon
Artifacts, creatures, and lands your opponents control enter tapped.

## Mirror Universe
{6} — Artifact — rare
{T}, Sacrifice this artifact: Exchange life totals with target opponent. Activate only during your upkeep.

## Ali from Cairo
{2}{R}{R} — Creature — Human — 0/1 — rare
Damage that would reduce your life total to less than 1 reduces it to 1 instead.

## Time Ebb
{2}{U} — Sorcery — common
Put target creature on top of its owner's library.

## Symbiotic Wurm
{5}{G}{G}{G} — Creature — Wurm — 7/7 — rare
When this creature dies, create seven 1/1 green Insect creature tokens.

## Dream Halls
{3}{U}{U} — Enchantment — rare
Rather than pay the mana cost for a spell, its controller may discard a card that shares a color with that spell.

## Akroma's Blessing
{2}{W} — Instant — uncommon
Choose a color. Creatures you control gain protection from the chosen color until end of turn.
Cycling {W} ({W}, Discard this card: Draw a card.)

## Smite
{W} — Instant — common
Destroy target blocked creature.

## Black Lotus
{0} — Artifact — rare
{T}, Sacrifice this artifact: Add three mana of any one color.

## Memory Jar
{5} — Artifact — rare
{T}, Sacrifice this artifact: Each player exiles all cards from their hand face down and draws seven cards. At the beginning of the next end step, each player discards their hand and returns to their hand each card they exiled this way.

## Ruins of Trokair
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W}.
{T}, Sacrifice this land: Add {W}{W}.

## Teroh's Faithful
{3}{W} — Creature — Human Cleric — 1/4 — common
When this creature enters, you gain 4 life.

## Tangle
{1}{G} — Instant — uncommon
Prevent all combat damage that would be dealt this turn.
Each attacking creature doesn't untap during its controller's next untap step.

## Lieutenant Kirtar
{1}{W}{W} — Legendary Creature — Bird Soldier — 2/2 — rare
Flying
{1}{W}, Sacrifice Lieutenant Kirtar: Exile target attacking creature.

## Morphling
{3}{U}{U} — Creature — Shapeshifter — 3/3 — rare
{U}: Untap this creature.
{U}: This creature gains flying until end of turn.
{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
{1}: This creature gets +1/-1 until end of turn.
{1}: This creature gets -1/+1 until end of turn.

## Deranged Hermit
{3}{G}{G} — Creature — Elf — 1/1 — rare
Echo {3}{G}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, create four 1/1 green Squirrel creature tokens.
Squirrel creatures get +1/+1.

## Nostalgic Dreams
{G}{G} — Sorcery — rare
As an additional cost to cast this spell, discard X cards.
Return X target cards from your graveyard to your hand. Exile Nostalgic Dreams.

## City of Traitors
(no cost) — Land — rare
When you play another land, sacrifice this land.
{T}: Add {C}{C}.

## Orcish Lumberjack
{R} — Creature — Orc — 1/1 — common
{T}, Sacrifice a Forest: Add three mana in any combination of {R} and/or {G}.

## Shivan Wurm
{3}{R}{G} — Creature — Wurm — 7/7 — rare
Trample
When this creature enters, return a red or green creature you control to its owner's hand.

## Jinxed Idol
{2} — Artifact — rare
At the beginning of your upkeep, this artifact deals 2 damage to you.
Sacrifice a creature: Target opponent gains control of this artifact.

## Krosan Vorine
{3}{G} — Creature — Cat Beast — 3/2 — common
Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)
This creature can't be blocked by more than one creature.

## Fastbond
{G} — Enchantment — rare
You may play any number of lands on each of your turns.
Whenever you play a land, if it wasn't the first land you played this turn, this enchantment deals 1 damage to you.

## Bandage
{W} — Instant — common
Prevent the next 1 damage that would be dealt to any target this turn.
Draw a card.

## Golden Wish
{3}{W}{W} — Sorcery — rare
You may reveal an artifact or enchantment card you own from outside the game and put it into your hand. Exile Golden Wish.

## Lab Rats
{B} — Sorcery — common
Buyback {4} (You may pay an additional {4} as you cast this spell. If you do, put this card into your hand as it resolves.)
Create a 1/1 black Rat creature token.

## Helm of Obedience
{4} — Artifact — rare
{X}, {T}: Target opponent mills a card, then repeats this process until a creature card or X cards have been put into their graveyard this way, whichever comes first. If one or more creature cards were put into that graveyard this way, sacrifice this artifact and put one of them onto the battlefield under your control. X can't be 0.

## Spined Sliver
{R}{G} — Creature — Sliver — 2/2 — special
Whenever a Sliver becomes blocked, that Sliver gets +1/+1 until end of turn for each creature blocking it.

## Dauthi Jackal
{2}{B} — Creature — Dauthi Jackal — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
{B}{B}, Sacrifice this creature: Destroy target blocking creature.

## Lure of Prey
{2}{G}{G} — Instant — rare
Cast this spell only if an opponent cast a creature spell this turn.
You may put a green creature card from your hand onto the battlefield.

## Kor Chant
{2}{W} — Instant — common
All damage that would be dealt this turn to target creature you control by a source of your choice is dealt to another target creature instead.

## Brilliant Halo
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+2.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Strip Mine
(no cost) — Land — rare
{T}: Add {C}.
{T}, Sacrifice this land: Destroy target land.

## Dwarven Ruins
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R}.
{T}, Sacrifice this land: Add {R}{R}.

## The Abyss
{3}{B} — World Enchantment — rare
At the beginning of each player's upkeep, destroy target nonartifact creature that player controls of their choice. It can't be regenerated.

## Aluren
{2}{G}{G} — Enchantment — rare
Any player may cast creature spells with mana value 3 or less without paying their mana costs and as though they had flash.

## Su-Chi
{4} — Artifact Creature — Construct — 4/4 — uncommon
When this creature dies, add {C}{C}{C}{C}.

## Fallen Askari
{1}{B} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
This creature can't block.

## Vhati il-Dal
{2}{B}{G} — Legendary Creature — Human Warrior — 3/3 — special
{T}: Until end of turn, target creature has base power 1 or base toughness 1.

## Svyelunite Temple
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U}.
{T}, Sacrifice this land: Add {U}{U}.

## Nether Void
{3}{B} — World Enchantment — rare
Whenever a player casts a spell, counter it unless that player pays {3}.

## Armor Sliver
{2}{W} — Creature — Sliver — 2/2 — uncommon
All Sliver creatures have "{2}: This creature gets +0/+1 until end of turn."

## Cunning Wish
{2}{U} — Instant — rare
You may reveal an instant card you own from outside the game and put it into your hand. Exile Cunning Wish.

## Coffin Queen
{2}{B} — Creature — Zombie Wizard — 1/1 — rare
You may choose not to untap this creature during your untap step.
{2}{B}, {T}: Put target creature card from a graveyard onto the battlefield under your control. When this creature becomes untapped or you lose control of this creature, exile that creature.

## Gaea's Embrace
{2}{G}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3 and has trample.
{G}: Regenerate enchanted creature.

## Symbiotic Elf
{3}{G} — Creature — Elf — 2/2 — common
When this creature dies, create two 1/1 green Insect creature tokens.

## Radiant, Archangel
{3}{W}{W} — Legendary Creature — Angel — 3/3 — rare
Flying, vigilance
Radiant gets +1/+1 for each other creature on the battlefield with flying.

## Shard Phoenix
{4}{R} — Creature — Phoenix — 2/2 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Sacrifice this creature: It deals 2 damage to each creature without flying.
{R}{R}{R}: Return this card from your graveyard to your hand. Activate only during your upkeep.

## Burning Wish
{1}{R} — Sorcery — rare
You may reveal a sorcery card you own from outside the game and put it into your hand. Exile Burning Wish.

## Solitary Confinement
{2}{W} — Enchantment — rare
At the beginning of your upkeep, sacrifice this enchantment unless you discard a card.
Skip your draw step.
You have shroud. (You can't be the target of spells or abilities.)
Prevent all damage that would be dealt to you.

## Erhnam Djinn
{3}{G} — Creature — Djinn — 4/5 — rare
At the beginning of your upkeep, target non-Wall creature an opponent controls gains forestwalk until your next upkeep. (It can't be blocked as long as defending player controls a Forest.)

## Shaman en-Kor
{1}{W} — Creature — Kor Cleric Shaman — 1/2 — rare
{0}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature you control instead.
{1}{W}: The next time a source of your choice would deal damage to target creature this turn, that damage is dealt to this creature instead.

## Power Sink
{X}{U} — Instant — common
Counter target spell unless its controller pays {X}. If that player doesn't, they tap all lands with mana abilities they control and lose all unspent mana.

## Preacher
{1}{W}{W} — Creature — Human Cleric — 1/1 — rare
You may choose not to untap this creature during your untap step.
{T}: For as long as this creature remains tapped, gain control of target creature of an opponent's choice they control.

## Grindstone
{1} — Artifact — rare
{3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

## Horned Sliver
{2}{G} — Creature — Sliver — 2/2 — uncommon
All Sliver creatures have trample.

## Time Vault
{2} — Artifact — rare
This artifact enters tapped.
This artifact doesn't untap during your untap step.
If you would begin your turn while this artifact is tapped, you may skip that turn instead. If you do, untap this artifact.
{T}: Take an extra turn after this one.

## Aftershock
{2}{R}{R} — Sorcery — common
Destroy target artifact, creature, or land. Aftershock deals 3 damage to you.

## Stasis
{1}{U} — Enchantment — rare
Players skip their untap steps.
At the beginning of your upkeep, sacrifice this enchantment unless you pay {U}.

## Master Decoy
{1}{W} — Creature — Human Soldier — 1/2 — common
{W}, {T}: Tap target creature.

## Rofellos, Llanowar Emissary
{G}{G} — Legendary Creature — Elf Druid — 2/1 — rare
{T}: Add {G} for each Forest you control.

## Old Man of the Sea
{1}{U}{U} — Creature — Djinn — 2/3 — rare
You may choose not to untap this creature during your untap step.
{T}: Gain control of target creature with power less than or equal to this creature's power for as long as this creature remains tapped and that creature's power remains less than or equal to this creature's power.
