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

## Capashen Standard
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
{2}, Sacrifice this Aura: Draw a card.

## Zhalfirin Lancer
{2}{W} — Creature — Human Knight — 3/3 — uncommon
Whenever another Knight you control enters, this creature gets +1/+1 and gains vigilance until end of turn.

## Damnable Pact
{X}{B}{B} — Sorcery — rare
Target player draws X cards and loses X life.

## Aven Shrine
{1}{W}{W} — Enchantment — rare
Whenever a player casts a spell, that player gains X life, where X is the number of cards in all graveyards with the same name as that spell.

## Old Man Willow
{2}{B}{G} — Legendary Creature — Treefolk — */* — uncommon
Old Man Willow's power and toughness are each equal to the number of lands you control.
Whenever Old Man Willow attacks, you may sacrifice another creature or a token. When you do, target creature an opponent controls gets -2/-2 until end of turn.

## Rabble-Rouser
{3}{R} — Creature — Goblin Shaman — 1/1 — uncommon
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
{R}, {T}: Attacking creatures get +X/+0 until end of turn, where X is this creature's power.

## Chancellor of the Spires
{4}{U}{U}{U} — Creature — Phyrexian Sphinx — 5/7 — rare
You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, each opponent mills seven cards.
Flying
When this creature enters, you may cast target instant or sorcery card from an opponent's graveyard without paying its mana cost.

## Breath Weapon
{2}{R} — Instant — common
Breath Weapon deals 2 damage to each non-Dragon creature.

## Springing Tiger
{3}{G} — Creature — Cat — 3/3 — common
Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

## Drana's Chosen
{3}{B} — Creature — Vampire Shaman Ally — 2/2 — rare
Cohort — {T}, Tap an untapped Ally you control: Create a tapped 2/2 black Zombie creature token.

## Kellan Joins Up
{G}{W}{U} — Legendary Enchantment — rare
When Kellan Joins Up enters, you may exile a nonland card with mana value 3 or less from your hand. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)
Whenever a legendary creature you control enters, put a +1/+1 counter on each creature you control.

## Soul-Guide Lantern
{1} — Artifact — uncommon
When this artifact enters, exile target card from a graveyard.
{T}, Sacrifice this artifact: Exile each opponent's graveyard.
{1}, {T}, Sacrifice this artifact: Draw a card.

## Withdraw
{U}{U} — Instant — common
Return target creature to its owner's hand. Then return another target creature to its owner's hand unless its controller pays {1}.

## King of the Pride
{2}{W} — Creature — Cat — 2/1 — uncommon
Other Cats you control get +2/+1.

## Goblin Cohort
{R} — Creature — Goblin Warrior — 2/2 — common
This creature can't attack unless you've cast a creature spell this turn.

## When We Were Young
{3}{W} — Instant — uncommon
Up to two target creatures each get +2/+2 until end of turn. If you control an artifact and an enchantment, those creatures also gain lifelink until end of turn.

## Wei Assassins
{3}{B}{B} — Creature — Human Soldier Assassin — 3/2 — uncommon
When this creature enters, target opponent chooses a creature they control. Destroy that creature.

## Wild Shape
{G} — Instant — uncommon
Choose one. Until end of turn, target creature you control has that base power and toughness, becomes that creature type, and gains that ability.
• 1/3 Turtle with hexproof.
• 1/5 Spider with reach.
• 3/3 Elephant with trample.

## Tariel, Reckoner of Souls
{4}{R}{W}{B} — Legendary Creature — Angel — 4/7 — rare
Flying, vigilance
{T}: Choose a creature card at random from target opponent's graveyard. Put that card onto the battlefield under your control.

## Resolute Watchdog
{W} — Creature — Dog — 1/3 — uncommon
Defender
{1}, Sacrifice this creature: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Cultural Exchange
{4}{U}{U} — Sorcery — rare
Choose any number of creatures target player controls. Choose the same number of creatures another target player controls. Those players exchange control of those creatures. (This effect lasts indefinitely.)

## Two-Headed Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Menace (This creature can't be blocked except by two or more creatures.)
This creature can block an additional creature each combat.
{1}{R}: This creature gets +2/+0 until end of turn.

## Terra Ravager
{2}{R}{R} — Creature — Elemental Beast — 0/4 — uncommon
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of lands defending player controls.

## Seraph of New Capenna // Seraph of New Phyrexia
{2}{W} — Creature — Angel Soldier // Creature — Phyrexian Angel — 2/2 — uncommon
Flying
{4}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // Flying
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gets +2/+1 until end of turn.

## Cat-Owl
{3}{W/U} — Creature — Cat Bird — 3/3 — common
Flying
Whenever this creature attacks, untap target artifact or creature.

## Velukan Dragon
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
Whenever this creature attacks or blocks, roll a six-sided die. This creature gets +X/+0 until end of turn, where X is the result minus 1.

## Energizer
{4} — Artifact Creature — Juggernaut — 2/2 — rare
{2}, {T}: Put a +1/+1 counter on this creature.

## Damping Matrix
{3} — Artifact — rare
Activated abilities of artifacts and creatures can't be activated unless they're mana abilities.

## Reward the Faithful
{W} — Instant — uncommon
Any number of target players each gain life equal to the greatest mana value among permanents you control.

## Savannah Sage
{1}{W} — Creature — Cat Cleric — 2/2 — common
When this creature enters, you gain 2 life.

## Rogue Artificial Intelligence
{4}{B}{B} — Artifact Creature — Construct — 6/5 — common
When this creature enters, choose one —
• You gain 3 life.
• Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Lunarch Veteran // Luminous Phantom
{W} — Creature — Human Cleric // Creature — Spirit Cleric — 1/1 — common
Whenever another creature you control enters, you gain 1 life.
Disturb {1}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
Whenever another creature you control leaves the battlefield, you gain 1 life.
If Luminous Phantom would be put into a graveyard from anywhere, exile it instead.

## Vial of Dragonfire
{2} — Artifact — common
{2}, {T}, Sacrifice this artifact: It deals 2 damage to target creature.

## Somberwald Spider
{4}{G} — Creature — Spider — 2/4 — common
Reach (This creature can block creatures with flying.)
Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

## Old-Growth Dryads
{G} — Creature — Dryad — 3/3 — rare
When this creature enters, each opponent may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Brindle Shoat
{1}{G} — Creature — Boar — 1/1 — common
When this creature dies, create a 3/3 green Boar creature token.

## Pitchburn Devils
{4}{R} — Creature — Devil — 3/3 — common
When this creature dies, it deals 3 damage to any target.

## Zealous Lorecaster
{5}{R} — Creature — Giant Sorcerer — 4/4 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Powerstone Minefield
{2}{R}{W} — Enchantment — rare
Whenever a creature attacks or blocks, this enchantment deals 2 damage to it.

## Bottomless Pit
{1}{B}{B} — Enchantment — uncommon
At the beginning of each player's upkeep, that player discards a card at random.

## Mine Excavation
{1}{W} — Sorcery — common
Return target artifact or enchantment card from a graveyard to its owner's hand.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Lethal Throwdown
{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature or sacrifice a modified creature. (Equipment, Auras you control, and counters are modifications.)
Destroy target creature or planeswalker. If the modified creature was sacrificed, draw a card.

## Spirit Flare
{3}{W} — Instant — common
Tap target untapped creature you control. If you do, it deals damage equal to its power to target attacking or blocking creature an opponent controls.
Flashback—{1}{W}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Dissipation Field
{2}{U}{U} — Enchantment — rare
Whenever a permanent deals damage to you, return it to its owner's hand.

## Sidewinder Sliver
{W} — Creature — Sliver — 1/1 — common
All Sliver creatures have flanking. (Whenever a creature without flanking blocks a Sliver, the blocking creature gets -1/-1 until end of turn.)

## Dreamstalker Manticore
{2}{R} — Enchantment Creature — Manticore — 4/2 — uncommon
Whenever you cast your first spell during each opponent's turn, this creature deals 1 damage to any target.

## Argothian Wurm
{3}{G} — Creature — Wurm — 6/6 — rare
Trample
When this creature enters, any player may sacrifice a land of their choice. If a player does, put this creature on top of its owner's library.

## Worldfire
{6}{R}{R}{R} — Sorcery — mythic
Exile all permanents. Exile all cards from all hands and graveyards. Each player's life total becomes 1.

## Diligent Excavator
{1}{U} — Creature — Human Artificer — 1/3 — uncommon
Whenever you cast a historic spell, target player mills two cards. (Artifacts, legendaries, and Sagas are historic.)

## Skyscanner
{3} — Artifact Creature — Thopter — 1/1 — common
Flying
When this creature enters, draw a card.

## Metrognome
{4} — Artifact — rare
When a spell or ability an opponent controls causes you to discard this card, create four 1/1 colorless Gnome artifact creature tokens.
{4}, {T}: Create a 1/1 colorless Gnome artifact creature token.

## Osteomancer Adept
{1}{B} — Creature — Squirrel Warlock — 2/2 — rare
Deathtouch
{T}: Until end of turn, you may cast creature spells from your graveyard by foraging in addition to paying their other costs. If you cast a spell this way, that creature enters with a finality counter on it. (To forage, exile three cards from your graveyard or sacrifice a Food. If a creature with a finality counter on it would die, exile it instead.)

## Saryth, the Viper's Fang
{2}{G}{G} — Legendary Creature — Human Warlock — 3/4 — rare
Other tapped creatures you control have deathtouch.
Other untapped creatures you control have hexproof.
{1}, {T}: Untap another target creature or land you control.

## Tadeas, Juniper Ascendant
{2}{G}{W} — Legendary Creature — Human Monk — 1/3 — rare
Reach
Tadeas has hexproof unless it's attacking.
Whenever a creature you control with reach attacks, untap it and it can't be blocked by creatures with greater power this combat.
Whenever one or more creatures you control deal combat damage to a player, draw a card.

## Valiant Endeavor
{4}{W}{W} — Sorcery — rare
Roll two d6 and choose one result. Destroy each creature with power greater than or equal to that result. Then create a number of 2/2 white Knight creature tokens with vigilance equal to the other result.

## Strength of Night
{2}{G} — Instant — common
Kicker {B} (You may pay an additional {B} as you cast this spell.)
Creatures you control get +1/+1 until end of turn. If this spell was kicked, Zombie creatures you control get an additional +2/+2 until end of turn.

## Phlox, Unorthodox Doctor
{2}{G}{W} — Legendary Creature — Denobulan Doctor — 3/4 — uncommon
Trample
Whenever a creature you control with a counter on it deals combat damage to a player, draw a card.

## Hinterland Logger // Timber Shredder
{1}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/1 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Trample
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Dripping Dead
{4}{B}{B} — Creature — Zombie — 4/1 — common
This creature can't block.
Whenever this creature deals combat damage to a creature, destroy that creature. It can't be regenerated.

## Maelstrom of the Spirit Dragon
(no cost) — Land — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast a Dragon spell or an Omen spell.
{4}, {T}, Sacrifice this land: Search your library for a Dragon card, reveal it, put it into your hand, then shuffle.

## Assassin's Ink
{2}{B}{B} — Instant — uncommon
This spell costs {1} less to cast if you control an artifact and {1} less to cast if you control an enchantment.
Destroy target creature or planeswalker.

## Imoti, Celebrant of Bounty
{3}{G}{U} — Legendary Creature — Snake Druid — 3/1 — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Spells you cast with mana value 6 or greater have cascade.

## Invasion of Ulgrotha // Grandmother Ravi Sengir
{4}{B} — Battle — Siege // Legendary Creature — Human Wizard — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, it deals 3 damage to any other target and you gain 3 life. // Flying
Whenever a creature an opponent controls dies, put a +1/+1 counter on Grandmother Ravi Sengir and you gain 1 life.

## Dregscape Sliver
{1}{B} — Creature — Sliver — 2/2 — uncommon
Each Sliver creature card in your graveyard has unearth {2}.
Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Chain Devil
{3}{B} — Creature — Devil — 4/2 — common
Animate Chains — When this creature enters, each player sacrifices a nontoken creature of their choice.

## Hit It!
{1}{R}{G} — Enchantment — rare
Creatures you control have haste.
When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

## Pale Wayfarer
{5}{W}{W} — Creature — Spirit Giant — 4/4 — uncommon
{2}{W}{W}, {Q}: Target creature gains protection from the color of its controller's choice until end of turn. ({Q} is the untap symbol.)

## Rekindling Phoenix
{2}{R}{R} — Creature — Phoenix — 4/3 — mythic
Flying
When this creature dies, create a 0/1 red Elemental creature token with "At the beginning of your upkeep, sacrifice this token and return target card named Rekindling Phoenix from your graveyard to the battlefield. It gains haste until end of turn."

## Endless Sands
(no cost) — Land — Desert — rare
{T}: Add {C}.
{2}, {T}: Exile target creature you control.
{4}, {T}, Sacrifice this land: Return each creature card exiled with this land to the battlefield under its owner's control.

## Lorehold Excavation
{R}{W} — Enchantment — uncommon
At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
{5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

## Paladin's Arms
{2}{W} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +2/+1, has ward {1}, and is a Knight in addition to its other types.
Lightbringer and Hero's Shield — Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Seed the Land
{2}{G}{G} — Enchantment — rare
Whenever a land enters, its controller creates a 1/1 green Snake creature token.

## Faithful Watchdog
{G}{W} — Creature — Dog — 0/0 — common
Vigilance
This creature enters with three +1/+1 counters on it.

## False Orders
{R} — Instant — common
Cast this spell only during the declare blockers step.
Remove target creature defending player controls from combat. Creatures it was blocking that had become blocked by only that creature this combat become unblocked. You may have it block an attacking creature of your choice.

## Kargan Dragonrider
{1}{R} — Creature — Human Warrior — 2/2 — common
As long as you control a Dragon, this creature has flying.

## Bitter Feud
{4}{R} — Enchantment — rare
As this enchantment enters, choose two players.
If a source controlled by one of the chosen players would deal damage to the other chosen player or a permanent that player controls, that source deals double that damage to that player or permanent instead.

## Nightblade Brigade
{2}{B} — Creature — Goblin Soldier — 1/3 — common
Deathtouch
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Bramblecrush
{2}{G}{G} — Sorcery — uncommon
Destroy target noncreature permanent.

## Shimian Specter
{2}{B}{B} — Creature — Specter — 2/2 — rare
Flying
Whenever this creature deals combat damage to a player, that player reveals their hand. You choose a nonland card from it. Search that player's graveyard, hand, and library for all cards with the same name as that card and exile them. Then that player shuffles.

## Blue, Loyal Raptor
{2}{G}{U} — Legendary Creature — Dinosaur — 5/4 — rare
Partner with Owen Grady, Raptor Trainer (When this creature enters, target player may put Owen into their hand from their library, then shuffle.)
For each kind of counter on Blue, Loyal Raptor, each other Dinosaur you control enters with a counter of that kind on it.

## Forensic Gadgeteer
{2}{U} — Creature — Vedalken Artificer Detective — 2/3 — rare
Whenever you cast an artifact spell, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Activated abilities of artifacts you control cost {1} less to activate. This effect can't reduce the mana in that cost to less than one mana.

## Countryside Crusher
{1}{R}{R} — Creature — Giant Warrior — 3/3 — rare
At the beginning of your upkeep, reveal the top card of your library. If it's a land card, put it into your graveyard and repeat this process.
Whenever a land card is put into your graveyard from anywhere, put a +1/+1 counter on this creature.

## Vein Drinker
{4}{B}{B} — Creature — Vampire — 4/4 — rare
Flying
{R}, {T}: This creature deals damage equal to its power to target creature. That creature deals damage equal to its power to this creature.
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Triumph of Saint Katherine
{4}{W} — Creature — Human Warrior — 5/5 — rare
Lifelink
Praesidium Protectiva — When this creature is put into your graveyard from the battlefield, exile it and the top six cards of your library in a face-down pile. If you do, shuffle that pile and put it back on top of your library.
Miracle {1}{W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## The Sentry, Golden Guardian
{3}{W} — Legendary Creature — Human Hero — 5/5 — rare
Flying, vigilance, indestructible
When The Sentry enters, target opponent creates The Void, a legendary 5/5 black Horror Villain creature token with flying, indestructible, and "The Void attacks each combat if able."

## False Floor
{4} — Artifact — rare
This artifact enters tapped.
Creatures enter tapped.
{2}, {T}, Exile this artifact: Exile all untapped creatures. Activate only as a sorcery.

## Into the Core
{2}{R}{R} — Instant — uncommon
Exile two target artifacts.

## Hunted Witness
{W} — Creature — Human — 1/1 — common
When this creature dies, create a 1/1 white Soldier creature token with lifelink.

## Prickly Marmoset
{2}{R} — Creature — Monkey — 2/3 — common
First strike
Whenever you cycle a card, this creature gets +2/+0 until end of turn.

## Back for Seconds
{2}{B} — Sorcery — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Return up to two target creature cards from your graveyard to your hand. If this spell was bargained, you may put one of those cards with mana value 4 or less onto the battlefield instead of putting it into your hand.

## Hungry Megasloth
{2}{G} — Creature — Sloth Beast — 3/3 — uncommon
Reach (This creature can block creatures with flying.)
{2}, {T}: Put a +1/+1 counter on this creature.

## Pompous Gadabout
{2}{G} — Creature — Human Citizen — 4/2 — uncommon
During your turn, this creature has hexproof.
This creature can't be blocked by creatures that don't have a name.

## Palace Guard
{2}{W} — Creature — Human Soldier — 1/4 — common
This creature can block any number of creatures.

## Textbook Tabulator
{2}{U} — Creature — Frog Wizard — 0/3 — common
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Electrosiphon
{U}{U}{R} — Instant — rare
Counter target spell. You get an amount of {E} (energy counters) equal to its mana value.

## Bloodbraid Challenger
{3}{R}{G} — Creature — Elf Berserker — 4/3 — rare
Cascade
Haste
Escape—{3}{R}{G}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Disrupt
{U} — Instant — uncommon
Counter target instant or sorcery spell unless its controller pays {1}.
Draw a card.

## Haunted Screen
{3} — Artifact — uncommon
{T}: Add {W} or {B}.
{T}, Pay 1 life: Add {G}, {U}, or {R}.
{7}: Put seven +1/+1 counters on this artifact. It becomes a 0/0 Spirit creature in addition to its other types. Activate only once.

## Mace of the Valiant
{2}{W} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each charge counter on this Equipment and has vigilance. (Attacking doesn't cause it to tap.)
Whenever a creature you control enters, put a charge counter on this Equipment.
Equip {3}

## Graveblade Marauder
{2}{B} — Creature — Human Warrior — 1/4 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever this creature deals combat damage to a player, that player loses life equal to the number of creature cards in your graveyard.

## Touch of Darkness
{B} — Instant — uncommon
One or more target creatures become black until end of turn.

## Celestial Gatekeeper
{3}{W}{W} — Creature — Bird Cleric — 2/2 — rare
Flying
When this creature dies, exile it, then return up to two target Bird and/or Cleric permanent cards from your graveyard to the battlefield.

## Bloodstained Mire
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Swamp or Mountain card, put it onto the battlefield, then shuffle.

## Wrenn and Realmbreaker
{1}{G}{G} — Legendary Planeswalker — Wrenn — mythic
Lands you control have "{T}: Add one mana of any color."
+1: Up to one target land you control becomes a 3/3 Elemental creature with vigilance, hexproof, and haste until your next turn. It's still a land.
−2: Mill three cards. You may put a permanent card from among the milled cards into your hand.
−7: You get an emblem with "You may play lands and cast permanent spells from your graveyard."

## Knight of the New Coalition
{3}{W} — Creature — Human Knight — 2/2 — common
Vigilance
When this creature enters, create a 2/2 white and blue Knight creature token with vigilance.

## Essence Flux
{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

## Slimy Piper
{1}{G} — Creature — Fungus Bard — 2/1 — common
Whenever this creature attacks, it gets +1/+1 until end of turn. If you control four or more creatures, it gets +2/+2 and gains indestructible until end of turn instead. (Damage and effects that say "destroy" don't destroy it.)

## Invasion of Arcavios // Invocation of the Founders
{3}{U}{U} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, search your library, graveyard, and/or outside the game for an instant or sorcery card you own, reveal it, and put it into your hand. If you search your library this way, shuffle. // Whenever you cast an instant or sorcery spell from your hand, you may copy that spell. You may choose new targets for the copy.

## Order of Whiteclay
{1}{W}{W} — Creature — Kithkin Cleric — 1/4 — rare
{1}{W}{W}, {Q}: Return target creature card with mana value 3 or less from your graveyard to the battlefield. ({Q} is the untap symbol.)

## Precognitive Perception
{3}{U}{U} — Instant — rare
Draw three cards.
Addendum — If you cast this spell during your main phase, instead scry 3, then draw three cards.

## Overrun
{2}{G}{G}{G} — Sorcery — uncommon
Creatures you control get +3/+3 and gain trample until end of turn. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)

## Sphinx of Lost Truths
{3}{U}{U} — Creature — Sphinx — 3/5 — rare
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Flying
When this creature enters, draw three cards. Then if it wasn't kicked, discard three cards.

## Counterlash
{4}{U}{U} — Instant — rare
Counter target spell. You may cast a spell that shares a card type with it from your hand without paying its mana cost.

## Violent Echoes
{2}{R}{R} — Instant — uncommon
Violent Echoes deals 6 damage to target creature or planeswalker. If excess damage was dealt to that permanent this way, empower Jace X, where X is that excess damage. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Simic Locket
{3} — Artifact — common
{T}: Add {G} or {U}.
{G/U}{G/U}{G/U}{G/U}, {T}, Sacrifice this artifact: Draw two cards.

## Keeper of the Dead
{B}{B} — Creature — Human Wizard — 1/2 — uncommon
{B}, {T}: Choose target opponent who has at least two fewer creature cards in their graveyard than you do as you activate this ability. Destroy target nonblack creature that player controls.

## Ruthless Predation
{1}{G} — Sorcery — common
Target creature you control gets +1/+2 until end of turn. It fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Brush Off
{2}{U}{U} — Instant — uncommon
This spell costs {1}{U} less to cast if it targets an instant or sorcery spell.
Counter target spell.

## Emiel the Blessed
{2}{W}{W} — Legendary Creature — Unicorn — 4/4 — mythic
{3}: Exile another target creature you control, then return it to the battlefield under its owner's control.
Whenever another creature you control enters, you may pay {G/W}. If you do, put a +1/+1 counter on it. If it's a Unicorn, put two +1/+1 counters on it instead. ({G/W} can be paid with either {G} or {W}.)

## Brightwood Tracker
{3}{G} — Creature — Elf Scout — 2/4 — common
{5}{G}, {T}: Look at the top four cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Crustacean Commando
{1}{U} — Creature — Crab Mutant Soldier — 0/3 — common
When this creature enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Rabid Elephant
{4}{G} — Creature — Elephant — 3/4 — common
Whenever this creature becomes blocked, it gets +2/+2 until end of turn for each creature blocking it.

## Nissa of Shadowed Boughs
{2}{B}{G} — Legendary Planeswalker — Nissa — mythic
Landfall — Whenever a land you control enters, put a loyalty counter on Nissa.
+1: Untap target land you control. You may have it become a 3/3 Elemental creature with haste and menace until end of turn. It's still a land.
−5: You may put a creature card with mana value less than or equal to the number of lands you control onto the battlefield from your hand or graveyard with two +1/+1 counters on it.

## Serendib Sorcerer
{1}{U}{U} — Creature — Human Wizard Sorcerer — 1/1 — rare
{T}: Target creature other than this creature has base power and toughness 0/2 until end of turn.

## Dash Hopes
{B}{B} — Instant — common
When you cast this spell, any player may pay 5 life. If a player does, counter Dash Hopes.
Counter target spell.

## Boldwyr Heavyweights
{2}{R}{R} — Creature — Giant Warrior — 8/8 — rare
Trample
When this creature enters, each opponent may search their library for a creature card and put it onto the battlefield. Then each player who searched their library this way shuffles.

## Tergrid, God of Fright // Tergrid's Lantern
{3}{B}{B} — Legendary Creature — God // Legendary Artifact — 4/5 — rare
Menace
Whenever an opponent sacrifices a nontoken permanent or discards a permanent card, you may put that card from a graveyard onto the battlefield under your control. // {T}: Target player loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.
{3}{B}: Untap Tergrid's Lantern.

## Critical Hit
{1}{R} — Instant — uncommon
Target creature gains double strike until end of turn.
When you roll a natural 20, return this card from your graveyard to your hand. (A natural 20 is a roll that displays 20 on the die.)

## Exuberant Fuseling
{R} — Creature — Phyrexian Goblin Warrior — 0/1 — uncommon
Trample
This creature gets +1/+0 for each oil counter on it.
When this creature enters and whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.

## Kotis, Sibsig Champion
{B}{G}{U} — Legendary Creature — Zombie Warrior — 3/3 — mythic
Once during each of your turns, you may cast a creature spell from your graveyard by exiling three other cards from your graveyard in addition to paying its other costs.
Whenever one or more creatures you control enter, if one or more of them entered from a graveyard or was cast from a graveyard, put two +1/+1 counters on Kotis.

## Prairie Dog
{1}{W} — Creature — Squirrel — 2/2 — uncommon
Lifelink
At the beginning of your end step, if you haven't cast a spell from your hand this turn, put a +1/+1 counter on this creature.
{4}{W}: Until end of turn, if you would put one or more +1/+1 counters on a creature you control, put that many plus one +1/+1 counters on it instead.

## Duplicant
{6} — Artifact Creature — Shapeshifter — 2/4 — rare
Imprint — When this creature enters, you may exile target nontoken creature.
As long as a card exiled with this creature is a creature card, this creature has the power, toughness, and creature types of the last creature card exiled with it. It's still a Shapeshifter.

## Howling Fury
{2}{B} — Sorcery — uncommon
Target creature gets +4/+0 until end of turn.

## Bladegraft Aspirant
{2}{R} — Creature — Phyrexian Warrior — 2/3 — common
Menace
Equipment spells you cast cost {1} less to cast.
Activated abilities of Equipment you control that target this creature cost {1} less to activate.

## Magebane Armor
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+4 and loses flying.
Prevent all noncombat damage that would be dealt to equipped creature.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Hisoka, Minamo Sensei
{2}{U}{U} — Legendary Creature — Human Wizard — 1/3 — rare
{2}{U}, Discard a card: Counter target spell if it has the same mana value as the discarded card.

## Selfcraft Mechan
{3}{U} — Artifact Creature — Robot Artificer — 3/4 — common
When this creature enters, you may sacrifice an artifact. When you do, put a +1/+1 counter on target creature and draw a card.

## Startled Relic Sloth
{2}{R}{W} — Creature — Sloth Beast — 4/4 — uncommon
Trample, lifelink
At the beginning of combat on your turn, exile up to one target card from a graveyard.

## Mightform Harmonizer
{2}{G}{G} — Creature — Insect Druid — 4/4 — rare
Landfall — Whenever a land you control enters, double the power of target creature you control until end of turn.
Warp {2}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Grisly Salvage
{B}{G} — Instant — common
Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

## Blitzball Stadium
{X}{U} — Artifact — rare
When this artifact enters, support X. (Put a +1/+1 counter on each of up to X target creatures.)
Go for the Goal! — {3}, {T}: Until end of turn, target creature gains "Whenever this creature deals combat damage to a player, draw a card for each kind of counter on it" and it can't be blocked this turn.

## Reservoir Kraken
{2}{U}{U} — Creature — Kraken — 6/6 — rare
Trample, ward {2}
At the beginning of each combat, if this creature is untapped, any opponent may tap an untapped creature they control. If they do, tap this creature and create a 1/1 blue Fish creature token with "This token can't be blocked."

## The Dross Pits
(no cost) — Land — Sphere — common
This land enters tapped.
{T}: Add {B}.
{1}{B}, {T}, Sacrifice this land: Draw a card.

## Tears of Valakut
{1}{R} — Instant — uncommon
This spell can't be countered.
Tears of Valakut deals 5 damage to target creature with flying.

## Stormwing Dragon
{5}{R} — Creature — Dragon — 3/3 — uncommon
Flying, first strike
Megamorph {5}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

## Jester's Scepter
{3} — Artifact — rare
When this artifact enters, exile the top five cards of target player's library face down. You may look at those cards for as long as they remain exiled.
{2}, {T}, Put a card exiled with this artifact into its owner's graveyard: Counter target spell if it has the same name as that card.

## Carnivorous Moss-Beast
{4}{G}{G} — Creature — Plant Elemental Beast — 4/5 — common
{5}{G}{G}: Put a +1/+1 counter on this creature.

## Tinker
{2}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Search your library for an artifact card, put that card onto the battlefield, then shuffle.

## Nyx Lotus
{4} — Legendary Artifact — rare
Nyx Lotus enters tapped.
{T}: Choose a color. Add an amount of mana of that color equal to your devotion to that color. (Your devotion to a color is the number of mana symbols of that color in the mana costs of permanents you control.)

## Shocker
{1}{R} — Creature — Insect — 1/1 — rare
Whenever this creature deals damage to a player, that player discards all the cards in their hand, then draws that many cards.

## Vigorous Charge
{G} — Instant — common
Kicker {W} (You may pay an additional {W} as you cast this spell.)
Target creature gains trample until end of turn. Whenever that creature deals combat damage this turn, if this spell was kicked, you gain life equal to that damage.

## Priest of Ancient Lore
{2}{W} — Creature — Dwarf Cleric — 2/1 — common
When this creature enters, you gain 1 life and draw a card.

## Aberrant Manawurm
{3}{G} — Creature — Wurm — 2/5 — uncommon
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell.

## Crystal Rod
{1} — Artifact — uncommon
Whenever a player casts a blue spell, you may pay {1}. If you do, you gain 1 life.

## Clock of Omens
{4} — Artifact — uncommon
Tap two untapped artifacts you control: Untap target artifact.

## Raff, Weatherlight Stalwart
{W}{U} — Legendary Creature — Human Wizard — 1/3 — uncommon
Whenever you cast an instant or sorcery spell, you may tap two untapped creatures you control. If you do, draw a card.
{3}{W}{W}: Creatures you control get +1/+1 and gain vigilance until end of turn.

## Devastate
{3}{R}{R} — Sorcery — common
Destroy target land. Devastate deals 1 damage to each creature and each player.

## Ageless Entity
{3}{G}{G} — Creature — Elemental — 4/4 — rare
Whenever you gain life, put that many +1/+1 counters on this creature.

## Nightscape Battlemage
{2}{B} — Creature — Zombie Wizard — 2/2 — uncommon
Kicker {2}{U} and/or {2}{R} (You may pay an additional {2}{U} and/or {2}{R} as you cast this spell.)
When this creature enters, if it was kicked with its {2}{U} kicker, return up to two target nonblack creatures to their owners' hands.
When this creature enters, if it was kicked with its {2}{R} kicker, destroy target land.

## Daring Skyjek
{1}{W} — Creature — Human Knight — 3/1 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gains flying until end of turn.

## Bane of Progress
{4}{G}{G} — Creature — Elemental — 2/2 — rare
When this creature enters, destroy all artifacts and enchantments. Put a +1/+1 counter on this creature for each permanent destroyed this way.

## Alley Evasion
{W} — Instant — common
Choose one —
• Target creature you control gets +1/+2 until end of turn.
• Return target creature you control to its owner's hand.

## Archangel of Wrath
{2}{W}{W} — Creature — Angel — 3/4 — rare
Kicker {B} and/or {R} (You may pay an additional {B} and/or {R} as you cast this spell.)
Flying, lifelink
When this creature enters, if it was kicked, it deals 2 damage to any target.
When this creature enters, if it was kicked twice, it deals 2 damage to any target.

## Gamekeeper
{3}{G} — Creature — Elf — 2/2 — uncommon
When this creature dies, you may exile it. If you do, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield and put all other cards revealed this way into your graveyard.

## Trophy Hunter
{2}{G} — Creature — Human Archer — 2/3 — uncommon
{1}{G}: This creature deals 1 damage to target creature with flying.
Whenever a creature with flying dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Plant Elemental
{1}{G} — Creature — Plant Elemental — 3/4 — uncommon
When this creature enters, sacrifice it unless you sacrifice a Forest.

## Devour in Flames
{2}{R} — Sorcery — uncommon
As an additional cost to cast this spell, return a land you control to its owner's hand.
Devour in Flames deals 5 damage to target creature or planeswalker.

## Irregular Cohort
{2}{W}{W} — Creature — Shapeshifter — 2/2 — common
Changeling (This card is every creature type.)
When this creature enters, create a 2/2 colorless Shapeshifter creature token with changeling.

## Treacherous Werewolf
{2}{B} — Creature — Werewolf Minion — 2/2 — common
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has "When this creature dies, you lose 4 life."

## Profane Tutor
(no cost) — Sorcery — rare
Suspend 2—{1}{B} (Rather than cast this card from your hand, pay {1}{B} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Search your library for a card, put that card into your hand, then shuffle.

## Elfhame Druid
{1}{G} — Creature — Elf Druid — 0/2 — uncommon
{T}: Add {G}.
{T}: Add {G}{G}. Spend this mana only to cast kicked spells.

## Goblin Bombardment
{1}{R} — Enchantment — rare
Sacrifice a creature: This enchantment deals 1 damage to any target.

## Stormshriek Feral // Flush Out
{4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen — 3/3 — common
Flying, haste
{1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

## Golgari Guildmage
{B/G}{B/G} — Creature — Elf Shaman — 2/2 — uncommon
{4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
{4}{G}: Put a +1/+1 counter on target creature.

## Stoneforge Masterwork
{1} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each other creature you control that shares a creature type with it.
Equip {2}

## Favor of the Mighty
{1}{W} — Kindred Enchantment — Giant — rare
Each creature with the greatest mana value has protection from each color.

## Aerie Worshippers
{3}{U} — Creature — Human Cleric — 2/4 — uncommon
Inspired — Whenever this creature becomes untapped, you may pay {2}{U}. If you do, create a 2/2 blue Bird enchantment creature token with flying.

## Kolaghan Warmonger
{2}{R} — Creature — Ogre Warrior — 3/2 — uncommon
Haste
Whenever this creature attacks, look at the top six cards of your library. You may reveal a Dragon card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Voices from the Void
{4}{B} — Sorcery — uncommon
Domain — Target player discards a card for each basic land type among lands you control.

## Choreographed Sparks
{R}{R} — Instant — rare
This spell can't be copied.
Choose one or both —
• Copy target instant or sorcery spell you control. You may choose new targets for the copy.
• Copy target creature spell you control. The copy gains haste and "At the beginning of the end step, sacrifice this token."

## Raise the Draugr
{1}{B} — Instant — common
Choose one —
• Return target creature card from your graveyard to your hand.
• Return two target creature cards that share a creature type from your graveyard to your hand.

## Voda Sea Scavenger
{2}{U} — Creature — Merfolk Rogue — 3/2 — common
Domain — When this creature enters, look at the top X cards of your library, where X is the number of basic land types among lands you control. You may put one of those cards on top of your library. Put the rest on the bottom of your library in a random order.

## Thelonite Monk
{2}{G}{G} — Creature — Insect Monk Cleric — 1/2 — rare
{T}, Sacrifice a green creature: Target land becomes a Forest. (This effect lasts indefinitely.)

## Blast of Genius
{4}{U}{R} — Sorcery — uncommon
Choose any target. Draw three cards, then discard a card. Blast of Genius deals damage equal to the discarded card's mana value to that permanent or player.

## Hallowed Haunting
{2}{W}{W} — Enchantment — mythic
As long as you control seven or more enchantments, creatures you control have flying and vigilance.
Whenever you cast an enchantment spell, create a white Spirit Cleric creature token with "This token's power and toughness are each equal to the number of Spirits you control."

## Forbidden Crypt
{3}{B}{B} — Enchantment — rare
If you would draw a card, return a card from your graveyard to your hand instead. If you can't, you lose the game.
If a card would be put into your graveyard from anywhere, exile that card instead.

## Call the Skybreaker
{5}{U/R}{U/R} — Sorcery — rare
Create a 5/5 blue and red Elemental creature token with flying.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Ingenious Prodigy
{X}{U} — Creature — Human Wizard — 0/1 — rare
Skulk (This creature can't be blocked by creatures with greater power.)
This creature enters with X +1/+1 counters on it.
At the beginning of your upkeep, if this creature has one or more +1/+1 counters on it, you may remove a +1/+1 counter from it. If you do, draw a card.

## Hysterical Blindness
{2}{U} — Instant — common
Creatures your opponents control get -4/-0 until end of turn.

## Giant's Amulet
{U} — Artifact — Equipment — uncommon
When this Equipment enters, you may pay {3}{U}. If you do, create a 4/4 blue Giant Wizard creature token, then attach this Equipment to it.
Equipped creature gets +0/+1 and has "This creature has hexproof as long as it's untapped."(It can't be the target of spells or abilities your opponents control.)
Equip {2}

## Launch Mishap
{2}{U} — Instant — uncommon
Counter target creature or planeswalker spell. Create a 1/1 colorless Thopter artifact creature token with flying.

## Thought Distortion
{4}{B}{B} — Sorcery — uncommon
This spell can't be countered.
Target opponent reveals their hand. Exile all noncreature, nonland cards from that player's hand and graveyard.

## Fiery Inscription
{2}{R} — Enchantment — uncommon
When this enchantment enters, the Ring tempts you.
Whenever you cast an instant or sorcery spell, this enchantment deals 2 damage to each opponent.

## Keen-Eyed Raven
{2}{W} — Creature — Bird — 2/2 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, put a +1/+1 counter on another target creature you control.

## Drafna, Founder of Lat-Nam
{1}{U} — Legendary Creature — Human Artificer Advisor — 2/1 — rare
{1}{U}: Return target artifact you control to its owner's hand.
{3}, {T}: Copy target artifact spell you control. (The copy becomes a token.)

## Chief Engineer
{1}{U} — Creature — Vedalken Artificer — 1/3 — rare
Artifact spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting an artifact spell pays for {1} or one mana of that creature's color.)

## Full Moon's Rise
{1}{G} — Enchantment — uncommon
Werewolf creatures you control get +1/+0 and have trample.
Sacrifice this enchantment: Regenerate all Werewolf creatures you control.

## Benediction of Moons
{W} — Sorcery — common
You gain 1 life for each player.
Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.)
When the creature this card haunts dies, you gain 1 life for each player.

## Out of the Way
{3}{U} — Instant — uncommon
This spell costs {2} less to cast if it targets a green permanent.
Return target nonland permanent an opponent controls to its owner's hand.
Draw a card.

## Acrobatic Maneuver
{2}{W} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control.
Draw a card.

## Toil // Trouble
{2}{B} // {2}{R} — Sorcery // Sorcery — uncommon
Target player draws two cards and loses 2 life.
Fuse (You may cast one or both halves of this card from your hand.) // Trouble deals damage to target player equal to the number of cards in that player's hand.
Fuse (You may cast one or both halves of this card from your hand.)

## The Water Crystal
{2}{U}{U} — Legendary Artifact — rare
Blue spells you cast cost {1} less to cast.
If an opponent would mill one or more cards, they mill that many cards plus four instead.
{4}{U}{U}, {T}: Each opponent mills cards equal to the number of cards in your hand.

## Pegasus Guardian // Rescue the Foal
{5}{W} // {1}{W} — Creature — Pegasus // Instant — Adventure — 3/3 — common
Flying
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, create a 1/1 white Pegasus creature token with flying. // Exile target creature you control, then return that card to the battlefield under its owner's control. (Then exile this card. You may cast the creature later from exile.)

## Radha, Heart of Keld
{1}{R}{G} — Legendary Creature — Elf Warrior — 3/3 — rare
During your turn, Radha has first strike.
You may look at the top card of your library any time, and you may play lands from the top of your library.
{4}{R}{G}: Radha gets +X/+X until end of turn, where X is the number of lands you control.

## Temple Bell
{3} — Artifact — rare
{T}: Each player draws a card.

## Boa Constrictor
{4}{G} — Creature — Snake — 3/3 — uncommon
{T}: This creature gets +3/+3 until end of turn.

## Shape Anew
{3}{U} — Sorcery — rare
The controller of target artifact sacrifices it, then reveals cards from the top of their library until they reveal an artifact card. That player puts that card onto the battlefield, then shuffles all other cards revealed this way into their library.

## Eldrazi Repurposer
{2}{G} — Creature — Eldrazi Drone — 3/3 — common
Devoid (This card has no color.)
When you cast this spell and when this creature dies, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Redeem the Lost
{1}{W} — Instant — uncommon
Target creature you control gains protection from the color of your choice until end of turn. Clash with an opponent. If you win, return Redeem the Lost to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Shadow Urchin
{2}{B/R} — Creature — Ouphe — 3/4 — rare
Whenever this creature attacks, blight 1. (Put a -1/-1 counter on a creature you control.)
Whenever a creature you control with one or more counters on it dies, exile that many cards from the top of your library. Until your next end step, you may play those cards.

## Whisperer of the Wilds
{1}{G} — Creature — Human Shaman — 0/2 — common
{T}: Add {G}.
Ferocious — {T}: Add {G}{G}. Activate only if you control a creature with power 4 or greater.

## Display of Power
{1}{R}{R} — Instant — rare
This spell can't be copied.
Copy any number of target instant and/or sorcery spells. You may choose new targets for the copies.

## Gert and Old Lace, Runaways
{2}{R/G} — Legendary Creature — Human Dinosaur Hero — 4/3 — uncommon
Trample (This creature can deal excess combat damage to the player they're attacking.)
When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Convention Maro
{1}{G}{2/U}{2/R} — Legendary Creature — Elemental Gamer — 3/3 — rare
Whenever you cast a spell that [CHOICE A], create a green Elemental creature token named Maro with "This creature's power and toughness are each equal to the number of [CHOICE B]."
— As you create your deck, choose an [A] and a [B] —
• [A1] "is an Elemental" | [A2] "has a watermark or landscape orientation" | [A3] "targets a creature you control"
• [B1] "cards in your hand" | [B2] "card types among cards in your graveyard" | [B3] "artists among nonland, nontoken permanents you control"

## Fists of Ironwood
{1}{G} — Enchantment — Aura — common
Enchant creature
When this Aura enters, create two 1/1 green Saproling creature tokens.
Enchanted creature has trample.

## Hulk, Brutal Brawler
{2}{G}{G} — Legendary Creature — Gamma Berserker Hero — 4/4 — mythic
Hulk attacks each combat if able.
Whenever Hulk attacks, put a +1/+1 counter on each other creature you control.

## Reflect Damage
{3}{R}{W} — Instant — rare
The next time a source of your choice would deal damage this turn, that damage is dealt to that source's controller instead.

## Sleight of Hand
{U} — Sorcery — common
Look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

## Village Survivors
{4}{G} — Creature — Human — 4/5 — uncommon
Vigilance
Fateful hour — As long as you have 5 or less life, other creatures you control have vigilance.

## Reservoir Walker
{5} — Artifact Creature — Construct — 3/3 — common
When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

## Deadly Embrace
{3}{B}{B} — Sorcery — rare
Destroy target creature an opponent controls. Then draw a card for each creature that died this turn.

## Celestial Reunion
{X}{G} — Sorcery — mythic
As an additional cost to cast this spell, you may choose a creature type and behold two creatures of that type.
Search your library for a creature card with mana value X or less, reveal it, put it into your hand, then shuffle. If this spell's additional cost was paid and the revealed card is the chosen type, put that card onto the battlefield instead of putting it into your hand.

## Saddled Rimestag
{1}{G} — Snow Creature — Elk — 2/2 — uncommon
This creature gets +2/+2 as long as you had another creature enter the battlefield under your control this turn.

## Floodbringer
{1}{U} — Creature — Moonfolk Wizard — 1/2 — common
Flying
{2}, Return a land you control to its owner's hand: Tap target land.

## Ghost-Lit Stalker
{B} — Creature — Spirit — 1/1 — uncommon
{4}{B}, {T}: Target player discards two cards. Activate only as a sorcery.
Channel — {5}{B}{B}, Discard this card: Target player discards four cards. Activate only as a sorcery.

## Skyfisher Spider
{2}{B}{G} — Creature — Spider — 3/3 — uncommon
Reach
When this creature enters, you may sacrifice another creature. When you do, destroy target nonland permanent.
When this creature dies, you may gain 1 life for each creature card in your graveyard. If you do, exile this card from your graveyard.

## Yellow Scarves General
{3}{R} — Creature — Human Soldier — 2/2 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
This creature can't block.

## Bone-Cairn Butcher
{1}{R}{W}{B} — Creature — Demon — 4/4 — uncommon
Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
Attacking tokens you control have deathtouch.

## Wildheart Invoker
{2}{G}{G} — Creature — Elf Shaman — 4/3 — common
{8}: Target creature gets +5/+5 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Seeker of Slaanesh
{3}{R} — Creature — Demon — 3/3 — uncommon
Haste
Allure of Slaanesh — Each opponent must attack with at least one creature each combat if able.

## Sigarda, Champion of Light
{1}{G}{W}{W} — Legendary Creature — Angel — 4/4 — mythic
Flying, trample
Humans you control get +1/+1.
Coven — Whenever Sigarda attacks, if you control three or more creatures with different powers, look at the top five cards of your library. You may reveal a Human creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Crashing Drawbridge
{2} — Artifact Creature — Wall — 0/4 — common
Defender
{T}: Creatures you control gain haste until end of turn.

## Prison Realm
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile target creature or planeswalker an opponent controls until this enchantment leaves the battlefield.
When this enchantment enters, scry 1.

## Hell Swarm
{B} — Instant — common
All creatures get -1/-0 until end of turn.

## Dathon and Picard at El-Adrel
{2}{G} — Instant — common
Choose one —
• Temba, His Arms Wide — Target creature gets +3/+3 and gains trample until end of turn.
• Shaka, When the Walls Fell — Each opponent sacrifices a nontoken artifact or enchantment of their choice.

## Dralnu, Lich Lord
{3}{U}{B} — Legendary Creature — Zombie Wizard — 3/3 — rare
If damage would be dealt to Dralnu, sacrifice that many permanents instead.
{T}: Target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Rootwalla
{2}{G} — Creature — Lizard — 2/2 — common
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Skirk Drill Sergeant
{1}{R} — Creature — Goblin — 2/1 — uncommon
Whenever this creature or another Goblin dies, you may pay {2}{R}. If you do, reveal the top card of your library. If it's a Goblin permanent card, put it onto the battlefield. Otherwise, put it into your graveyard.

## Shambling Ghast
{B} — Creature — Zombie — 1/1 — common
When this creature dies, choose one —
• Target creature an opponent controls gets -1/-1 until end of turn.
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Kobayashi Maru Scenario
{1}{U}{U} — Enchantment — mythic
At the beginning of your upkeep, choose one that hasn't been chosen —
• Hail — Return up to one target creature an opponent controls with mana value 3 or less to its owner's hand.
• Sensors — Draw two cards.
• Transport — Create two 1/1 red Officer creature tokens.
• Abandon Ship — You lose the game.

## Aether Theorist
{1}{U} — Creature — Vedalken Rogue — 1/3 — common
When this creature enters, you get {E}{E}{E} (three energy counters).
{T}, Pay {E}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Necrogen Spellbomb
{1} — Artifact — common
{B}, Sacrifice this artifact: Target player discards a card.
{1}, Sacrifice this artifact: Draw a card.

## Automated Assembly Line
{1}{W} — Artifact — rare
Whenever one or more artifact creatures you control deal combat damage to a player, you get {E} (an energy counter).
Pay {E}{E}{E}: Create a tapped 3/3 colorless Robot artifact creature token.

## Primal Witchstalker
{1}{B}{G} — Creature — Wolf — 2/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

## Curse of Predation
{2}{G} — Enchantment — Aura Curse — rare
Enchant player
Whenever a creature attacks enchanted player, put a +1/+1 counter on it.

## Cartographer
{2}{G} — Creature — Human — 2/2 — common
When this creature enters, you may return target land card from your graveyard to your hand.

## Coram, the Undertaker
{1}{B}{R}{G} — Legendary Creature — Human Warrior — 0/5 — mythic
Coram gets +X/+0, where X is the greatest power among creature cards in all graveyards.
Whenever Coram attacks, each player mills a card.
During each of your turns, you may play a land and cast a spell from among cards in graveyards that were put there from libraries this turn.

## Scrounging Skyray
{1}{U} — Creature — Fish Pirate — 1/2 — uncommon
Flying
Whenever you discard one or more cards, put that many +1/+1 counters on this creature.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Gilded Light
{1}{W} — Instant — common
You gain shroud until end of turn. (You can't be the target of spells or abilities.)
Cycling {2} ({2}, Discard this card: Draw a card.)

## Tectonic Rift
{3}{R} — Sorcery — common
Destroy target land. Creatures without flying can't block this turn.

## Jenson Carthalion, Druid Exile
{G}{W} — Legendary Creature — Human Druid — 2/2 — mythic
Whenever you cast a multicolored spell, scry 1. If that spell was all colors, create a 4/4 white Angel creature token with flying and vigilance.
{5}, {T}: Add {W}{U}{B}{R}{G}.

## Jin Sakai, Ghost of Tsushima
{1}{W}{U}{B} — Legendary Creature — Human Samurai — 2/4 — mythic
Whenever Jin Sakai deals combat damage to a player, draw a card.
Whenever a creature you control attacks a player, if no other creatures are attacking that player, choose one —
• Standoff — It gains double strike until end of turn.
• Ghost — It can't be blocked this turn.

## Drannith Magistrate
{1}{W} — Creature — Human Wizard — 1/3 — rare
Your opponents can't cast spells from anywhere other than their hands.

## Sapphire Charm
{U} — Instant — common
Choose one —
• Target player draws a card at the beginning of the next turn's upkeep.
• Target creature gains flying until end of turn.
• Target creature an opponent controls phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before its controller untaps during their next untap step.)

## Impractical Joke
{R} — Sorcery — uncommon
Damage can't be prevented this turn. Impractical Joke deals 3 damage to up to one target creature or planeswalker.

## Witty Roastmaster
{2}{R} — Creature — Devil Citizen — 3/2 — common
Alliance — Whenever another creature you control enters, this creature deals 1 damage to each opponent.

## Sphinx Mindbreaker
{5}{U}{U} — Creature — Sphinx — 6/6 — rare
Flying
When this creature enters, each opponent mills ten cards.

## Modify Memory
{4}{U} — Sorcery — uncommon
Exchange control of two target creatures controlled by different players. If you control neither creature, draw three cards.

## Altar of the Lost
{3} — Artifact — uncommon
This artifact enters tapped.
{T}: Add two mana in any combination of colors. Spend this mana only to cast spells with flashback from a graveyard.

## Svyelun of Sea and Sky
{1}{U}{U} — Legendary Creature — Merfolk God — 3/4 — mythic
Svyelun has indestructible as long as you control at least two other Merfolk.
Whenever Svyelun attacks, draw a card.
Other Merfolk you control have ward {1}. (Whenever another Merfolk you control becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Wheel of Torture
{3} — Artifact — rare
At the beginning of each opponent's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

## Shadow Alley Denizen
{B} — Creature — Vampire Rogue — 1/1 — common
Whenever another black creature you control enters, target creature gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Magnigoth Treefolk
{4}{G} — Creature — Treefolk — 2/6 — rare
Domain — For each basic land type among lands you control, this creature has landwalk of that type. (It can't be blocked as long as defending player controls a land of that type.)

## Genestealer Patriarch
{4}{U} — Creature — Tyranid — 4/4 — rare
Genestealer's Kiss — Whenever this creature attacks, put an infection counter on target creature defending player controls.
Children of the Cult — Whenever a creature with an infection counter on it dies, you create a token that's a copy of that creature, except it's a Tyranid in addition to its other types.

## Parapet Watchers
{2}{U} — Creature — Kithkin Soldier — 2/2 — common
{W/U}: This creature gets +0/+1 until end of turn.

## Beamsaw Prospector
{1}{B} — Creature — Human Artificer — 2/1 — common
When this creature dies, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Gather the White Lotus
{4}{W} — Sorcery — uncommon
Create a 1/1 white Ally creature token for each Plains you control. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Cleanup Crew
{4}{G}{G} — Creature — Human Citizen — 6/6 — uncommon
When this creature enters, choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Exile target card from a graveyard.
• You gain 4 life.

## Disciple of the Sun
{4}{W} — Creature — Human Cleric — 3/3 — common
Lifelink
When this creature enters, return target permanent card with mana value 3 or less from your graveyard to your hand.

## Reality Heist
{5}{U}{U} — Instant — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Look at the top seven cards of your library. You may reveal up to two artifact cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.

## Stensia Innkeeper
{3}{R} — Creature — Vampire — 3/3 — common
When this creature enters, tap target land an opponent controls. That land doesn't untap during its controller's next untap step.

## Admiral Beckett Brass
{1}{U}{B}{R} — Legendary Creature — Human Pirate — 3/3 — mythic
Other Pirates you control get +1/+1.
At the beginning of your end step, gain control of target nonland permanent controlled by a player who was dealt combat damage by three or more Pirates this turn.

## Black Widow, Agile Avenger
{1}{R}{W} — Legendary Creature — Human Spy Hero — 2/2 — rare
Menace
Whenever an opponent draws their second card each turn, put a +1/+1 counter on Black Widow and you draw a card.

## Homarid Shaman
{2}{U}{U} — Creature — Homarid Shaman — 2/1 — rare
{U}: Tap target green creature.

## Flurry of Horns
{4}{R} — Sorcery — common
Create two 2/3 red Minotaur creature tokens with haste.

## Spawnwrithe
{2}{G} — Creature — Elemental — 2/2 — rare
Trample
Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

## Dreamborn Muse
{2}{U}{U} — Creature — Spirit — 2/2 — rare
At the beginning of each player's upkeep, that player mills X cards, where X is the number of cards in their hand.

## Lightning Mauler
{1}{R} — Creature — Human Berserker — 2/1 — uncommon
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have haste.

## Ghoulcaller Gisa
{3}{B}{B} — Legendary Creature — Human Wizard — 3/4 — rare
{B}, {T}, Sacrifice another creature: Create X 2/2 black Zombie creature tokens, where X is the sacrificed creature's power.

## Crystalline Sliver
{W}{U} — Creature — Sliver — 2/2 — uncommon
All Slivers have shroud. (They can't be the targets of spells or abilities.)

## Myojin of Infinite Rage
{7}{R}{R}{R} — Legendary Creature — Spirit — 7/4 — rare
Myojin of Infinite Rage enters with a divinity counter on it if you cast it from your hand.
Myojin of Infinite Rage has indestructible as long as it has a divinity counter on it.
Remove a divinity counter from Myojin of Infinite Rage: Destroy all lands.

## Flusterstorm
{U} — Instant — rare
Counter target instant or sorcery spell unless its controller pays {1}.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Raging Spirit
{3}{R} — Creature — Spirit — 3/3 — common
{2}: This creature becomes colorless until end of turn.

## Vector Asp
{1} — Artifact Creature — Phyrexian Snake — 1/1 — common
{B}: This creature gains infect until end of turn. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Child of Thorns
{G} — Creature — Spirit — 1/1 — common
Sacrifice this creature: Target creature gets +1/+1 until end of turn.

## Bronze Walrus
{3} — Artifact Creature — Walrus — 2/2 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{T}: Add one mana of any color.

## Delete
{X}{R}{R} — Sorcery — rare
Delete deals X damage to each nonartifact creature and each player.

## Sharp-Eyed Rookie
{1}{G} — Creature — Human Detective — 2/2 — rare
Vigilance
Whenever a creature you control enters, if its power is greater than this creature's power or its toughness is greater than this creature's toughness, put a +1/+1 counter on this creature and investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Atris, Oracle of Half-Truths
{2}{U}{B} — Legendary Creature — Human Advisor — 3/2 — rare
Menace
When Atris enters, target opponent looks at the top three cards of your library and separates them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard.

## Sidisi, Brood Tyrant
{1}{B}{G}{U} — Legendary Creature — Snake Shaman — 3/3 — rare
Whenever Sidisi enters or attacks, mill three cards.
Whenever one or more creature cards are put into your graveyard from your library, create a 2/2 black Zombie creature token.

## Lashknife
{1}{W} — Enchantment — Aura — common
If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
Enchant creature
Enchanted creature has first strike.

## Justice Strike
{R}{W} — Instant — uncommon
Target creature deals damage to itself equal to its power.

## Keeper of the Lens
{1} — Artifact Creature — Golem — 1/2 — common
You may look at face-down creatures you don't control any time.

## Soot Imp
{1}{B}{B} — Creature — Imp — 1/2 — uncommon
Flying
Whenever a player casts a nonblack spell, that player loses 1 life.

## Stilt-Man, Towering Terror
{2}{R} — Legendary Creature — Human Rogue Villain — 4/2 — rare
Reach
Whenever one or more Villains you control deal combat damage to a player, gain control of target noncreature, nonland permanent that player controls until the end of your next turn. It gains "This permanent can't be sacrificed" until the end of your next turn.

## Rabid Attack
{1}{B} — Instant — uncommon
Until end of turn, any number of target creatures you control each get +1/+0 and gain "When this creature dies, draw a card."

## Night Market Aeronaut
{3}{B} — Creature — Aetherborn Warrior — 2/2 — common
Flying
Revolt — This creature enters with a +1/+1 counter on it if a permanent left the battlefield under your control this turn.

## Outlaw Medic
{1}{W} — Creature — Human Rogue — 1/3 — common
Lifelink
When this creature dies, draw a card.

## Bestow Greatness
{2}{G} — Instant — common
Target creature gets +4/+4 and gains trample until end of turn.

## Tidal Terror
{4}{U}{U} — Creature — Octopus — 5/6 — common
Whenever this creature attacks, you may tap two other untapped creatures you control. If you do, this creature can't be blocked this turn.
Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)
