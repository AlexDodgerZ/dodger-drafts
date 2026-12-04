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

## Dread Defiler
{6}{B} — Creature — Eldrazi — 6/8 — rare
Devoid (This card has no color.)
{3}{C}, Exile a creature card from your graveyard: Target opponent loses life equal to the exiled card's power. ({C} represents colorless mana.)

## Disruptor of Currents
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — rare
Flash
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, return up to one other target nonland permanent to its owner's hand.

## Dwarven Forge-Chanter
{1}{R} — Creature — Dwarf Wizard — 1/3 — common
Ward—Pay 2 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 2 life.)
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

## The Toymaker's Trap
{2}{B} — Enchantment — rare
At the beginning of your upkeep, secretly choose a number between 1 and 5 that hasn't been chosen. If you do, an opponent guesses which number you chose, then you reveal the number you chose. If they guessed wrong, they lose life equal to the number they guessed and you draw a card. If they guessed right, sacrifice this enchantment.

## Ethereal Valkyrie
{4}{W}{U} — Creature — Spirit Angel — 4/4 — rare
Flying
Whenever this creature enters or attacks, draw a card, then exile a card from your hand face down. It becomes foretold. Its foretell cost is its mana cost reduced by {2}. (On a later turn, you may cast it for its foretell cost, even if this creature has left the battlefield.)

## Masterful Flourish
{B} — Instant — common
Target creature you control gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Timely Hordemate
{3}{W} — Creature — Human Warrior — 3/2 — uncommon
Raid — When this creature enters, if you attacked this turn, return target creature card with mana value 2 or less from your graveyard to the battlefield.

## Galea, Kindler of Hope
{1}{G}{W}{U} — Legendary Creature — Elf Knight — 4/4 — mythic
Vigilance
You may look at the top card of your library any time.
You may cast Aura and Equipment spells from the top of your library. When you cast an Equipment spell this way, it gains "When this Equipment enters, attach it to target creature you control."

## Greenside Watcher
{1}{G} — Creature — Elf Druid — 2/1 — common
{T}: Untap target Gate.

## Walker of the Wastes
{4}{C} — Creature — Eldrazi — 4/4 — uncommon
({C} represents colorless mana.)
Trample
This creature gets +1/+1 for each land you control named Wastes.

## Exhaustion
{2}{U} — Sorcery — uncommon
Creatures and lands target opponent controls don't untap during their next untap step.

## Way of the Mind Sculptor
{4}{U} — Legendary Enchantment — uncommon
When Way of the Mind Sculptor enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Whenever you activate a loyalty ability, if you removed two or more loyalty counters to activate it, draw a card.

## Barbed Servitor
{3}{B} — Artifact Creature — Construct — 1/1 — rare
Indestructible
When this creature enters, suspect it. (It has menace and can't block.)
Whenever this creature deals combat damage to a player, you draw a card and you lose 1 life.
Whenever this creature is dealt damage, target opponent loses that much life.

## Razor Rings
{1}{W} — Instant — common
Razor Rings deals 4 damage to target attacking or blocking creature. You gain life equal to the excess damage dealt this way.

## Vengeful Archon
{4}{W}{W}{W} — Creature — Archon — 7/7 — rare
Flying
{X}: Prevent the next X damage that would be dealt to you this turn. If damage is prevented this way, this creature deals that much damage to target player or planeswalker.

## Knight of Grace
{1}{W} — Creature — Human Knight — 2/2 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
Hexproof from black (This creature can't be the target of black spells or abilities your opponents control.)
This creature gets +1/+0 as long as any player controls a black permanent.

## Tidal Bore
{1}{U} — Instant — common
You may return an Island you control to its owner's hand rather than pay this spell's mana cost.
You may tap or untap target creature.

## Gearsmith Prodigy
{U} — Creature — Human Artificer — 1/2 — common
This creature gets +1/+0 as long as you control an artifact.

## Unnerving Assault
{2}{U/R} — Instant — uncommon
Creatures your opponents control get -1/-0 until end of turn if {U} was spent to cast this spell, and creatures you control get +1/+0 until end of turn if {R} was spent to cast this spell. (Do both if {U}{R} was spent.)

## Spectral Flight
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has flying.

## Expansion // Explosion
{U/R}{U/R} // {X}{U}{U}{R}{R} — Instant // Instant — rare
Copy target instant or sorcery spell with mana value 4 or less. You may choose new targets for the copy. // Explosion deals X damage to any target. Target player draws X cards.

## End-Raze Forerunners
{5}{G}{G}{G} — Creature — Boar — 7/7 — rare
Vigilance, trample, haste
When this creature enters, other creatures you control get +2/+2 and gain vigilance and trample until end of turn.

## Exuberant Wolfbear
{3}{G} — Creature — Wolf Bear — 4/4 — uncommon
Whenever this creature attacks, you may have the base power and toughness of target Human you control become equal to this creature's power and toughness until end of turn.

## Soaring Show-Off
{2}{U} — Creature — Bird Warrior — 2/2 — common
Flying
When this creature enters, each player draws a card.

## Dollhouse of Horrors
{5} — Artifact — rare
{1}, {T}, Exile a creature card from your graveyard: Create a token that's a copy of the exiled card, except it's a 0/0 Construct artifact in addition to its other types and it has "This token gets +1/+1 for each Construct you control." It gains haste until end of turn. Activate only as a sorcery.

## Murmuring Volume
{3} — Artifact — Book — common
{T}: Add one mana of any color.
{2}, {T}, Discard a card: Draw a card.

## Gatebreaker Ram
{2}{G} — Creature — Sheep — 2/2 — uncommon
This creature gets +1/+1 for each Gate you control.
As long as you control two or more Gates, this creature has vigilance and trample.

## Null Group Biological Assets
{2}{R} — Creature — Mutant Mercenary — 3/1 — common
During your turn, this creature has first strike.
Whenever this creature attacks, you may discard a card. If you do, draw a card.

## From the Rubble
{4}{W}{W} — Enchantment — rare
As this enchantment enters, choose a creature type.
At the beginning of your end step, return target creature card of the chosen type from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Salt Road Ambushers
{3}{G} — Creature — Dog Warrior — 3/3 — uncommon
Whenever another permanent you control is turned face up, if it's a creature, put two +1/+1 counters on it.
Megamorph {3}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Ozai, the Phoenix King
{2}{B}{B}{R}{R} — Legendary Creature — Human Noble — 7/7 — mythic
Trample, firebending 4, haste
If you would lose unspent mana, that mana becomes red instead.
Ozai has flying and indestructible as long as you have six or more unspent mana.

## Riverchurn Monument
{1}{U} — Artifact — rare
{1}, {T}: Any number of target players each mill two cards. (Each of them puts the top two cards of their library into their graveyard.)
Exhaust — {2}{U}{U}, {T}: Any number of target players each mill cards equal to the number of cards in their graveyard. (Activate each exhaust ability only once.)

## Muraganda Petroglyphs
{3}{G} — Enchantment — rare
Creatures with no abilities get +2/+2.

## Fumble
{1}{U} — Instant — uncommon
Return target creature to its owner's hand. Gain control of all Auras and Equipment that were attached to it, then attach them to another creature.

## Bloodline Recollector // Ancestral Craving
{1}{B} // {B} — Creature — Vampire Warlock // Instant — 2/2 — mythic
At the beginning of each end step, if three or more creatures died this turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player draws three cards and loses 3 life.

## Fallen Shinobi
{3}{U}{B} — Creature — Zombie Ninja — 5/4 — rare
Ninjutsu {2}{U}{B} ({2}{U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, that player exiles the top two cards of their library. Until end of turn, you may play those cards without paying their mana costs.

## Portcullis Vine
{G} — Creature — Plant Wall — 0/3 — common
Defender (This creature can't attack.)
{2}, {T}, Sacrifice a creature with defender: Draw a card.

## Rift Elemental
{R} — Creature — Elemental — 1/1 — common
{1}{R}, Remove a time counter from a permanent you control or suspended card you own: This creature gets +2/+0 until end of turn.

## Mishra, Excavation Prodigy
{2}{R} — Legendary Creature — Human Artificer — 2/1 — uncommon
Haste
{1}, {T}, Discard a card: Draw a card.
Whenever you discard one or more artifact cards, add {R}{R}. This ability triggers only once each turn.

## Road // Ruin
{2}{G} // {1}{R}{R} — Instant // Sorcery — uncommon
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Ruin deals damage to target creature equal to the number of lands you control.

## Entropic Battlecruiser
{3}{B} — Artifact — Spacecraft — 3/10 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
1+ | Whenever an opponent discards a card, they lose 3 life.
8+ | Flying, deathtouch
Whenever this Spacecraft attacks, each opponent discards a card. Each opponent who can't loses 3 life.

## Meglonoth
{3}{R}{G}{W} — Creature — Beast — 6/6 — rare
Vigilance, trample
Whenever this creature blocks a creature, this creature deals damage to that creature's controller equal to this creature's power.

## Restore the Peace
{1}{W}{U} — Instant — uncommon
Return each creature that dealt damage this turn to its owner's hand.

## Ferropede
{3} — Artifact Creature — Insect — 1/1 — uncommon
This creature can't be blocked.
Whenever this creature deals combat damage to a player, you may remove a counter from target permanent.

## Go Ninja Go
{R}{W} — Sorcery — uncommon
Choose one or both —
• Exile target creature you control, then return it to the battlefield under its owner's control.
• Go Ninja Go deals damage equal to the greatest power among creatures you control to target creature an opponent controls.

## Lord Skitter's Blessing
{1}{B} — Enchantment — rare
When this enchantment enters, create a Wicked Role token attached to target creature you control. (Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)
At the beginning of your draw step, if you control an enchanted creature, you lose 1 life and you draw an additional card.

## Mark of the Oni
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
At the beginning of the end step, if you control no Demons, sacrifice this Aura.

## Crackling Cyclops
{2}{R} — Creature — Cyclops Wizard — 0/4 — common
Whenever you cast a noncreature spell, this creature gets +3/+0 until end of turn.

## Standstill
{1}{U} — Enchantment — uncommon
When a player casts a spell, sacrifice this enchantment. If you do, each of that player's opponents draws three cards.

## Exclusion Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, return target creature an opponent controls to its owner's hand.

## Crimson Cowl, Master of Evil
{2}{B} — Legendary Creature — Human Villain — 1/3 — rare
Whenever one or more nontoken Villains you control attack a player, you create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Selenia, the Cursed Heart
{4}{W}{B} — Legendary Creature — Angel Warrior — 2/5 — rare
Flying, lifelink
If you would gain life, you gain twice that much life instead.
When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

## Korlessa, Scale Singer
{G}{U} — Legendary Creature — Dragon Bard — 1/4 — uncommon
You may look at the top card of your library any time.
You may cast Dragon spells from the top of your library.

## Petrify
{1}{W} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent can't attack or block, and its activated abilities can't be activated.

## Talisman of Impulse
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {R} or {G}. This artifact deals 1 damage to you.

## Persistent Petitioners
{1}{U} — Creature — Human Advisor — 1/3 — common
{1}, {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
Tap four untapped Advisors you control: Target player mills twelve cards.
A deck can have any number of cards named Persistent Petitioners.

## Sengir Bats
{1}{B}{B} — Creature — Bat — 1/2 — common
Flying
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Aerith Gainsborough
{2}{W} — Legendary Creature — Human Cleric — 2/2 — rare
Lifelink
Whenever you gain life, put a +1/+1 counter on Aerith Gainsborough.
When Aerith Gainsborough dies, put X +1/+1 counters on each legendary creature you control, where X is the number of +1/+1 counters on Aerith Gainsborough.

## Daraja Griffin
{3}{W} — Creature — Griffin — 2/2 — uncommon
Flying
Sacrifice this creature: Destroy target black creature.

## Emberheart Challenger
{1}{R} — Creature — Mouse Warrior — 2/2 — rare
Haste
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, exile the top card of your library. Until end of turn, you may play that card.

## Untamed Hunger
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

## Labyrinth Champion
{3}{R} — Creature — Human Warrior — 2/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, this creature deals 2 damage to any target.

## Warmind Infantry
{2}{R} — Creature — Elemental Soldier — 2/3 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gets +2/+0 until end of turn.

## Frilled Sea Serpent
{4}{U}{U} — Creature — Serpent — 4/6 — common
{5}{U}{U}: This creature can't be blocked this turn.

## Aspirant's Ascent
{U} — Instant — common
Until end of turn, target creature gets +1/+3 and gains flying and toxic 1. (Players dealt combat damage by that creature also get a poison counter.)

## Daybreak Chimera
{3}{W}{W} — Creature — Chimera — 3/3 — common
This spell costs {X} less to cast, where X is your devotion to white. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)
Flying

## K'Vort-Class Raider
{4} — Artifact — Spacecraft — 5/3 — rare
During your turn, this Spacecraft and creatures you control have hexproof.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
4+ | Flying, menace, haste

## Slith Bloodletter
{B}{B} — Creature — Slith — 1/1 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
{1}{B}: Regenerate this creature.

## Vincent, Vengeful Atoner
{2}{R} — Legendary Creature — Assassin — 3/3 — rare
Menace
Whenever one or more creatures you control deal combat damage to a player, put a +1/+1 counter on Vincent.
Chaos — Whenever Vincent deals combat damage to an opponent, it deals that much damage to each other opponent if Vincent's power is 7 or greater.

## Protective Bubble
{3}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked and has shroud. (It can't be the target of spells or abilities.)

## Metamorphose
{1}{U} — Instant — uncommon
Put target permanent an opponent controls on top of its owner's library. That opponent may put an artifact, creature, enchantment, or land card from their hand onto the battlefield.

## Koala-Sheep
{2}{W} — Creature — Bear Sheep — 3/2 — common
When this creature enters, you gain 3 life.

## Dread Shade
{B}{B}{B} — Creature — Shade — 3/3 — rare
{B}: This creature gets +1/+1 until end of turn.

## Eyes of the Beholder
{4}{B}{B} — Instant — common
Target creature gets -11/-11 until end of turn.

## Spreading Insurrection
{4}{R} — Sorcery — uncommon
Gain control of target creature you don't control until end of turn. Untap that creature. It gains haste until end of turn.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Life and Limb
{3}{G} — Enchantment — rare
All Forests and all Saprolings are 1/1 green Saproling creatures and Forest lands in addition to their other types. (They're affected by summoning sickness.)

## Death-Priest of Myrkul
{2}{B}{B} — Creature — Tiefling Cleric — 2/2 — uncommon
Skeletons, Vampires, and Zombies you control get +1/+1.
At the beginning of your end step, if a creature died this turn, you may pay {1}. If you do, create a 1/1 black Skeleton creature token.

## Daxos the Returned
{1}{W}{B} — Legendary Creature — Zombie Soldier — 2/2 — mythic
Whenever you cast an enchantment spell, you get an experience counter.
{1}{W}{B}: Create a white and black Spirit enchantment creature token. It has "This creature's power and toughness are each equal to the number of experience counters you have."

## Sadistic Obsession
{3}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{B}, {T}: Put a -1/-1 counter on target creature."

## Liquimetal Torque
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Target nonland permanent becomes an artifact in addition to its other types until end of turn.

## Ka-Zar of the Savage Land
{4}{G} — Legendary Creature — Human Barbarian Hero — 3/2 — uncommon
You may look at the top card of your library any time.
You may play lands from the top of your library.
When Ka-Zar enters, create Zabu, a legendary 2/2 green Cat creature token with "Landfall — Whenever a land you control enters, put a +1/+1 counter on Zabu."

## Prey Upon
{G} — Sorcery — common
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Alberix, the Trade Planet
{2}{U}{U} — World Enchantment — rare
Planet (When this permanent enters, exile the top five cards of your library as its resources.)
Trade Routes — At the beginning of your precombat main phase, choose one —
• Discard a card. If you do, put two of Alberix's resources into its owner's hand.
• Exile the top card of your library as a resource.

## Dromoka Monument
{3} — Artifact — uncommon
{T}: Add {G} or {W}.
{4}{G}{W}: This artifact becomes a 4/4 green and white Dragon artifact creature with flying until end of turn.

## Phyrexian Vault
{3} — Artifact — uncommon
{2}, {T}, Sacrifice a creature: Draw a card.

## Trostani's Summoner
{5}{G}{W} — Creature — Elf Shaman — 1/1 — uncommon
When this creature enters, create a 2/2 white Knight creature token with vigilance, a 3/3 green Centaur creature token, and a 4/4 green Rhino creature token with trample.

## Tinybones, the Pickpocket
{B} — Legendary Creature — Skeleton Rogue — 1/1 — mythic
Deathtouch
Whenever Tinybones deals combat damage to a player, you may cast target nonland permanent card from that player's graveyard, and mana of any type can be spent to cast that spell.

## Returned Pastcaller
{3}{R}{R/W}{W} — Creature — Spirit Cleric — 4/2 — uncommon
Flying
When this creature enters, return target Spirit, instant, or sorcery card from your graveyard to your hand.

## Peace Strider
{4} — Artifact Creature — Construct — 3/3 — common
When this creature enters, you gain 3 life.

## Pulse of the Grid
{1}{U}{U} — Instant — rare
Draw two cards, then discard a card. Then if an opponent has more cards in hand than you, return Pulse of the Grid to its owner's hand.

## Serra's Embrace
{2}{W}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying and vigilance. (Attacking doesn't cause it to tap.)

## Aegis of the Meek
{3} — Artifact — rare
{1}, {T}: Target 1/1 creature gets +1/+2 until end of turn.

## War Machine, Avenging Arsenal
{4}{R} — Legendary Artifact Creature — Human Hero — 3/5 — rare
Flying
Whenever War Machine attacks, attacking modified creatures you control gain double strike until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Imaginary Threats
{2}{U}{U} — Instant — uncommon
Creatures target opponent controls attack this turn if able. During that player's next untap step, creatures they control don't untap.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Eaten by Spiders
{2}{G} — Instant — uncommon
Destroy target creature with flying and all Equipment attached to that creature.

## Chandra Ablaze
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Discard a card. If a red card is discarded this way, Chandra deals 4 damage to any target.
−2: Each player discards their hand, then draws three cards.
−7: Cast any number of red instant and/or sorcery cards from your graveyard without paying their mana costs.

## Sinister Monolith
{3}{B} — Artifact — uncommon
At the beginning of combat on your turn, each opponent loses 1 life and you gain 1 life.
{T}, Pay 2 life, Sacrifice this artifact: Draw two cards. Activate only as a sorcery.

## Holy Cow
{2}{W} — Creature — Ox Angel — 2/2 — common
Flash
Flying
When this creature enters, you gain 2 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Whirlwind
{2}{G}{G} — Sorcery — rare
Destroy all creatures with flying.

## Stampede Surfer
{3}{R/G}{R/G} — Creature — Human Warrior — 4/4 — rare
Haste
Whenever this creature attacks, for each opponent, you create a 2/2 green Boar creature token that's tapped and attacking that opponent.

## Aviary Mechanic
{1}{W} — Creature — Dwarf Artificer — 2/2 — common
When this creature enters, you may return another permanent you control to its owner's hand.

## Urgoros, the Empty One
{4}{B}{B} — Legendary Creature — Specter — 4/3 — uncommon
Flying
Whenever Urgoros deals combat damage to a player, that player discards a card at random. If the player can't, you draw a card.

## Voracious Hydra
{X}{G}{G} — Creature — Hydra — 0/1 — rare
Trample
This creature enters with X +1/+1 counters on it.
When this creature enters, choose one —
• Double the number of +1/+1 counters on this creature.
• This creature fights target creature you don't control.

## Boggart Birth Rite
{B} — Kindred Sorcery — Goblin — common
Return target Goblin card from your graveyard to your hand.

## Malamet Brawler
{1}{G} — Creature — Cat Warrior — 2/2 — common
Whenever this creature attacks, target attacking creature gains trample until end of turn.

## Fatal Blow
{B} — Instant — common
Destroy target creature that was dealt damage this turn. It can't be regenerated.

## Captain America, Super-Soldier
{1}{W}{W} — Legendary Creature — Human Soldier Hero — 3/2 — mythic
First strike
Captain America enters with a shield counter on him. (If he would be dealt damage or destroyed, remove a shield counter from him instead.)
As long as Captain America has a shield counter on him, you and other Heroes you control have hexproof.

## Needle Drop
{R} — Instant — common
Needle Drop deals 1 damage to any target that was dealt damage this turn.
Draw a card.

## Daru Spiritualist
{1}{W} — Creature — Human Cleric — 1/1 — common
Whenever a Cleric creature you control becomes the target of a spell or ability, it gets +0/+2 until end of turn.

## Zuko, Conflicted
{B}{R} — Legendary Creature — Human Rogue — 2/3 — rare
At the beginning of your first main phase, choose one that hasn't been chosen and you lose 2 life —
• Draw a card.
• Put a +1/+1 counter on Zuko.
• Add {R}.
• Exile Zuko, then return him to the battlefield under an opponent's control.

## Press for Answers
{1}{U} — Sorcery — common
Tap target creature. It doesn't untap during its controller's next untap step.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Canopy Crawler
{3}{G} — Creature — Beast — 2/2 — uncommon
Amplify 1 (As this creature enters, put a +1/+1 counter on it for each Beast card you reveal in your hand.)
{T}: Target creature gets +1/+1 until end of turn for each +1/+1 counter on this creature.

## Thrashing Mudspawn
{3}{B}{B} — Creature — Beast — 4/4 — uncommon
Whenever this creature is dealt damage, you lose that much life.
Morph {1}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Compelling Deterrence
{1}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. Then that player discards a card if you control a Zombie.

## Viridian Scout
{3}{G} — Creature — Elf Warrior Scout — 1/2 — common
{2}{G}, Sacrifice this creature: It deals 2 damage to target creature with flying.

## Noxious Newt
{1}{G} — Creature — Salamander — 1/2 — common
Deathtouch
{T}: Add {G}.

## Elder Deep-Fiend
{8} — Creature — Eldrazi Octopus — 5/6 — rare
Flash
Emerge {5}{U}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, tap up to four target permanents.

## Soul-Shackled Zombie
{3}{B} — Creature — Zombie — 4/2 — common
When this creature enters, exile up to two target cards from a single graveyard. If at least one creature card was exiled this way, each opponent loses 2 life and you gain 2 life.

## Magic Pot
{3} — Artifact Creature — Goblin Construct — 1/4 — common
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
{2}, {T}: Exile target card from a graveyard.

## Sage's Dousing
{2}{U} — Kindred Instant — Wizard — uncommon
Counter target spell unless its controller pays {3}. If you control a Wizard, draw a card.

## Wickerfolk Thresher
{3}{G} — Artifact Creature — Scarecrow — 5/4 — uncommon
Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

## Lunar Avenger
{7} — Artifact Creature — Golem — 2/2 — uncommon
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
Remove a +1/+1 counter from this creature: This creature gains your choice of flying, first strike, or haste until end of turn.

## Eyes Everywhere
{2}{U} — Enchantment — uncommon
At the beginning of your upkeep, scry 1.
{5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

## Gatstaf Arsonists // Gatstaf Ravagers
{4}{R} — Creature — Human Werewolf // Creature — Werewolf — 5/4 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Menace (This creature can't be blocked except by two or more creatures.)
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Gale Force
{4}{G} — Sorcery — uncommon
Gale Force deals 5 damage to each creature with flying.

## Cackling Slasher
{3}{B} — Creature — Human Assassin — 3/3 — common
Deathtouch
This creature enters with a +1/+1 counter on it if a creature died this turn.

## Glittering Lynx
{W} — Creature — Cat — 1/1 — common
Prevent all damage that would be dealt to this creature.
{2}: Until end of turn, this creature loses "Prevent all damage that would be dealt to this creature." Any player may activate this ability.

## Vexing Drone
{1}{W} — Artifact Creature — Borg — 2/2 — common
When this creature enters, tap target creature an opponent controls.

## Scholar of Combustion
{3}{R} — Creature — Human Wizard — 3/2 — common
When this creature enters, exile up to one target instant or sorcery card from your graveyard. You may cast that card until the end of your next turn. (You still pay its costs. Timing rules still apply.)

## Mendicant Core, Guidelight
{W}{U} — Legendary Artifact Creature — Robot — */3 — rare
Mendicant Core's power is equal to the number of artifacts you control.
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — Whenever you cast an artifact spell, you may pay {1}. If you do, copy it. (The copy becomes a token.)

## Hikari, Twilight Guardian
{3}{W}{W} — Legendary Creature — Spirit — 4/4 — uncommon
Flying
Whenever you cast a Spirit or Arcane spell, you may exile Hikari. If you do, return it to the battlefield under its owner's control at the beginning of the next end step.

## Celestial Ancient
{3}{W}{W} — Creature — Elemental — 3/3 — rare
Flying
Whenever you cast an enchantment spell, put a +1/+1 counter on each creature you control.

## Invasive Species
{2}{G} — Creature — Insect — 3/3 — common
When this creature enters, return another permanent you control to its owner's hand.

## Adaptive Shimmerer
{5} — Creature — Insect — 0/0 — common
Flash
This creature enters with three +1/+1 counters on it.

## Lightning Volley
{3}{R} — Instant — uncommon
Until end of turn, creatures you control gain "{T}: This creature deals 1 damage to any target."

## Biovisionary
{1}{G}{U} — Creature — Human Wizard — 2/3 — rare
At the beginning of the end step, if you control four or more creatures named Biovisionary, you win the game.

## Ketramose, the New Dawn
{1}{W}{B} — Legendary Creature — God — 4/4 — mythic
Menace, lifelink, indestructible
Ketramose can't attack or block unless there are seven or more cards in exile.
Whenever one or more cards are put into exile from graveyards and/or the battlefield during your turn, you draw a card and lose 1 life.

## Zephyr Sentinel
{1}{U} — Creature — Human Soldier — 2/1 — uncommon
Flash
Flying
When this creature enters, return up to one other target creature you control to its owner's hand. If it was a Soldier, put a +1/+1 counter on this creature.

## Nightshade Harvester
{3}{B} — Creature — Elf Shaman — 2/2 — rare
Whenever a land an opponent controls enters, that player loses 1 life. Put a +1/+1 counter on this creature.

## Beyeen Veil // Beyeen Coast
{1}{U} — Instant // Land — uncommon
Creatures your opponents control get -2/-0 until end of turn. // This land enters tapped.
{T}: Add {U}.

## Pseudodragon Familiar
{2}{U} — Creature — Dragon — 2/1 — common
Flying
{2}{U}: Target creature gains flying until end of turn.

## Said // Done
{2}{U} // {3}{U} — Sorcery // Instant — uncommon
Return target instant or sorcery card from your graveyard to your hand. // Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Chainwhip Cyclops
{4}{R} — Creature — Cyclops Warrior — 4/4 — common
{3}{R}: Target creature can't block this turn.

## Fireblade Charger
{R} — Creature — Goblin Warrior — 1/1 — uncommon
As long as this creature is equipped, it has haste.
When this creature dies, it deals damage equal to its power to any target.

## Preeminent Captain
{2}{W} — Creature — Kithkin Soldier — 2/2 — rare
First strike (This creature deals combat damage before creatures without first strike.)
Whenever this creature attacks, you may put a Soldier creature card from your hand onto the battlefield tapped and attacking.

## Xira, the Golden Sting
{1}{B}{R}{G} — Legendary Creature — Insect Assassin — 3/3 — rare
Flying, haste
Whenever Xira attacks, put an egg counter on another target creature without an egg counter on it. When that creature dies, if it has an egg counter on it, draw a card and create a 1/1 black Insect creature token with flying.

## Viridian Longbow
{1} — Artifact — Equipment — common
Equipped creature has "{T}: This creature deals 1 damage to any target."
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Rockslide Sorcerer
{3}{R} — Creature — Human Wizard Sorcerer — 3/3 — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, this creature deals 1 damage to any target.

## Goldenhide Ox
{5}{G} — Enchantment Creature — Ox — 5/4 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, target creature must be blocked this turn if able.

## Puncture Bolt
{1}{R} — Instant — common
Puncture Bolt deals 1 damage to target creature. Put a -1/-1 counter on that creature.

## Summer Bloom
{1}{G} — Sorcery — uncommon
You may play up to three additional lands this turn.

## Fiery Emancipation
{3}{R}{R}{R} — Enchantment — mythic
If a source you control would deal damage to a permanent or player, it deals triple that damage to that permanent or player instead.

## Swindler's Scheme
{2}{U} — Enchantment — rare
Whenever an opponent casts a spell from their hand, you may reveal the top card of your library. If it shares a card type with that spell, counter that spell and that opponent may cast the revealed card without paying its mana cost.

## Stalactite Stalker
{B} — Creature — Goblin Rogue — 1/1 — rare
Menace
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)
{2}{B}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is this creature's power.

## Swift Reckoning
{1}{W} — Sorcery — uncommon
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may cast this spell as though it had flash. (You may cast it any time you could cast an instant.)
Destroy target tapped creature.

## Teferi's Protection
{2}{W} — Instant — rare
Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)
Exile Teferi's Protection.

## Vernal Bloom
{3}{G} — Enchantment — rare
Whenever a Forest is tapped for mana, its controller adds an additional {G}.

## Tribble Cluster
{2}{W} — Creature — Tribble — 1/1 — rare
At the beginning of combat on your turn, put a +1/+1 counter on this creature.
When this creature dies, create X 1/1 white Tribble creature tokens with "This token can't block," where X is this creature's power.

## Zephyr Spirit
{5}{U} — Creature — Spirit — 0/6 — common
When this creature blocks, return it to its owner's hand.

## Hieromancer's Cage
{3}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Killmonger, Ruthless Usurper
{2}{R} — Legendary Creature — Human Villain — 3/3 — rare
Trample
Whenever Killmonger attacks, he gets +1/+0 until end of turn for each artifact defending player controls.
Whenever Killmonger deals combat damage to a player, that player sacrifices an artifact of their choice and you create a Treasure token.

## Reaper of Sheoldred
{4}{B} — Creature — Phyrexian Horror — 2/5 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
Whenever a source deals damage to this creature, that source's controller gets a poison counter.

## Steamcore Weird
{3}{U} — Creature — Weird — 1/3 — common
When this creature enters, if {R} was spent to cast it, it deals 2 damage to any target.

## Cerulean Sphinx
{4}{U}{U} — Creature — Sphinx — 5/5 — uncommon
Flying
{U}: This creature's owner shuffles it into their library.

## Falkenrath Exterminator
{1}{R} — Creature — Vampire Archer — 1/1 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
{2}{R}: This creature deals damage to target creature equal to the number of +1/+1 counters on this creature.

## Navigator's Compass
{1} — Artifact — common
When this artifact enters, you gain 3 life.
{T}: Until end of turn, target land you control becomes the basic land type of your choice in addition to its other types.

## Sphinx's Insight
{2}{W}{U} — Instant — common
Draw two cards.
Addendum — If you cast this spell during your main phase, you gain 2 life.

## Brood of Cockroaches
{1}{B} — Creature — Insect — 1/1 — uncommon
When this creature is put into your graveyard from the battlefield, at the beginning of the next end step, you lose 1 life and return this card to your hand.

## Ribbon Snake
{1}{U}{U} — Creature — Snake — 2/3 — common
Flying
{2}: This creature loses flying until end of turn. Any player may activate this ability.

## Thoughtweft Trio
{2}{W}{W} — Creature — Kithkin Soldier — 5/5 — rare
First strike, vigilance
Champion a Kithkin (When this enters, sacrifice it unless you exile another Kithkin you control. When this leaves the battlefield, that card returns to the battlefield.)
This creature can block any number of creatures.

## Cloak and Dagger, Entwined
{1}{W}{B} — Legendary Creature — Human Hero — 2/2 — rare
Deathtouch, lifelink
When Cloak and Dagger enter, choose target opponent and up to one target creature they control. They reveal their hand. You may exile a nonland card from their hand or the chosen creature until Cloak and Dagger leave the battlefield.

## Squeaking Pie Sneak
{1}{B} — Creature — Goblin Rogue — 2/2 — uncommon
As an additional cost to cast this spell, reveal a Goblin card from your hand or pay {3}.
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)

## Military Intelligence
{1}{U} — Enchantment — uncommon
Whenever you attack with two or more creatures, draw a card.

## Shuttle Crew
{2}{W} — Creature — Human Officer — 1/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, it deals 4 damage to target tapped creature an opponent controls.

## Mysterious Limousine
{3}{W}{W} — Artifact — Vehicle — 4/4 — rare
Whenever this Vehicle enters or attacks, exile up to one other target creature until this Vehicle leaves the battlefield. If a creature is put into exile this way, return each other card exiled with this Vehicle to the battlefield under its owner's control.
Crew 2

## Gathering Throng
{2}{W} — Creature — Human Citizen — 3/1 — common
When this creature enters, you may search your library for any number of cards named Gathering Throng, reveal them, put them into your hand, then shuffle.

## Geistlight Snare
{2}{U} — Instant — uncommon
This spell costs {1} less to cast if you control a Spirit. It also costs {1} less to cast if you control an enchantment.
Counter target spell unless its controller pays {3}.

## Inkfathom Divers
{3}{U}{U} — Creature — Merfolk Soldier — 3/3 — common
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
When this creature enters, look at the top four cards of your library, then put them back in any order.

## Nettling Curse
{2}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature attacks or blocks, its controller loses 3 life.
{1}{R}: Enchanted creature attacks this turn if able.

## Gaea's Balance
{3}{G} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice five lands.
Search your library for a land card of each basic land type, put those cards onto the battlefield, then shuffle.

## Jodah, the Unifier
{W}{U}{B}{R}{G} — Legendary Creature — Human Wizard — 5/5 — mythic
Legendary creatures you control get +X/+X, where X is the number of legendary creatures you control.
Whenever you cast a legendary spell from your hand, exile cards from the top of your library until you exile a legendary nonland card with lesser mana value. You may cast that card without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Soulblade Djinn
{3}{U}{U} — Creature — Djinn — 4/3 — rare
Flying
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

## Fallaji Excavation
{3}{G}{G} — Sorcery — uncommon
Create three tapped Powerstone tokens. You gain 3 life. (The tokens are artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Steam Blast
{2}{R} — Sorcery — uncommon
Steam Blast deals 2 damage to each creature and each player.

## Scrapheap Scrounger
{2} — Artifact Creature — Construct — 3/2 — rare
This creature can't block.
{1}{B}, Exile another creature card from your graveyard: Return this card from your graveyard to the battlefield.

## Serene Master
{1}{W} — Creature — Human Monk — 0/2 — rare
Whenever this creature blocks, exchange its power and the power of target creature it's blocking until end of combat.

## Arashin Cleric
{1}{W} — Creature — Human Cleric — 1/3 — common
When this creature enters, you gain 3 life.

## Zerapa Minotaur
{2}{R}{R} — Creature — Minotaur — 3/3 — common
First strike
{2}: This creature loses first strike until end of turn. Any player may activate this ability.

## Forced March
{X}{B}{B}{B} — Sorcery — rare
Destroy all creatures with mana value X or less.

## Tax Taker
{W} — Creature — Rat Advisor — 1/2 — rare
Whenever an opponent pays a tax from a spell or permanent you control, create a number of Treasure tokens equal to the amount of mana they paid. (This happens each time a spell you control or an ability of a permanent you control causes an opponent to pay extra mana. Cards that can tax opponents include Mana Tithe, Esper Sentinel, and Ghostly Prison.)

## Zirilan of the Claw
{3}{R}{R} — Legendary Creature — Lizard Shaman — 3/4 — rare
{1}{R}{R}, {T}: Search your library for a Dragon permanent card, put that card onto the battlefield, then shuffle. That Dragon gains haste until end of turn. Exile it at the beginning of the next end step.

## Surge to Victory
{4}{R}{R} — Sorcery — rare
Exile target instant or sorcery card from your graveyard. Creatures you control get +X/+0 until end of turn, where X is that card's mana value. Whenever a creature you control deals combat damage to a player this turn, copy the exiled card. You may cast the copy without paying its mana cost.

## Magmatic Sinkhole
{5}{R} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Magmatic Sinkhole deals 5 damage to target creature or planeswalker.

## Breaching Leviathan
{7}{U}{U} — Creature — Leviathan — 9/9 — rare
When this creature enters, if you cast it from your hand, tap all nonblue creatures. Those creatures don't untap during their controllers' next untap steps.

## Nori, Teller of Tales
{1}{R/W} — Legendary Creature — Dwarf Bard — 2/2 — common
Whenever Nori attacks, target attacking creature gains first strike until end of turn.

## Outcaster Trailblazer
{2}{G} — Creature — Human Druid — 4/2 — rare
When this creature enters, add one mana of any color.
Whenever another creature you control with power 4 or greater enters, draw a card.
Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Full Flowering
{X}{X}{G} — Sorcery — rare
Populate X times. (To populate, create a token that's a copy of a creature token you control. Do this X times.)

## Thundersong Trumpeter
{R}{W} — Creature — Human Soldier — 2/1 — uncommon
{T}: Target creature can't attack or block this turn.

## Yuan-Ti Fang-Blade
{2}{B} — Creature — Snake Rogue — 2/2 — common
Deathtouch
Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

## Drag to the Underworld
{2}{B}{B} — Instant — uncommon
This spell costs {X} less to cast, where X is your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
Destroy target creature.

## Rankle and Torbran
{1}{B}{B}{R}{R} — Legendary Creature — Faerie Dwarf — 3/4 — rare
Flying, first strike, haste
Whenever Rankle and Torbran deals combat damage to a player or battle, choose any number —
• Each player creates a Treasure token.
• Each player sacrifices a creature of their choice.
• If a source would deal damage to a player or battle this turn, it deals that much damage plus 2 instead.

## Dihada's Ploy
{1}{U}{B} — Instant — common
Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Generous Visitor
{G} — Creature — Spirit — 1/1 — uncommon
Whenever you cast an enchantment spell, put a +1/+1 counter on target creature.

## Lull
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Opal Caryatid
{W} — Enchantment — common
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 2/2 Soldier creature.

## Trusty Companion
{1}{W} — Creature — Hyena — 3/2 — uncommon
Vigilance
This creature can't attack alone.

## Recollect
{2}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand.

## Michiko's Reign of Truth // Portrait of Michiko
{1}{W} — Enchantment — Saga // Enchantment Creature — Human Noble — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Target creature gets +1/+1 until end of turn for each artifact and/or enchantment you control.
III — Exile this Saga, then return it to the battlefield transformed under your control. // This creature gets +1/+1 for each artifact and/or enchantment you control.

## Bramble Armor
{1}{G} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+1.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Gravewaker
{4}{B}{B} — Creature — Bird Spirit — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
{5}{B}{B}: Return target creature card from your graveyard to the battlefield tapped.

## Last Word
{2}{U}{U} — Instant — rare
This spell can't be countered.
Counter target spell.

## Bugenhagen, Wise Elder
{1}{G} — Legendary Creature — Human Shaman — 1/3 — rare
Reach
At the beginning of your upkeep, if you control a creature with power 7 or greater, draw a card.
{T}: Add one mana of any color.

## Orvar, the All-Form
{3}{U} — Legendary Creature — Shapeshifter — 3/3 — mythic
Changeling
Whenever you cast an instant or sorcery spell, if it targets one or more other permanents you control, create a token that's a copy of one of those permanents.
When a spell or ability an opponent controls causes you to discard this card, create a token that's a copy of target permanent.

## Kitsune Ace
{1}{W} — Creature — Fox Pilot — 2/2 — common
Whenever a Vehicle you control attacks, choose one —
• That Vehicle gains first strike until end of turn.
• Untap this creature.

## Krotiq Nestguard
{2}{G} — Creature — Insect — 4/4 — common
Defender
{2}{G}: This creature can attack this turn as though it didn't have defender.

## Overlaid Terrain
{2}{G}{G} — Enchantment — rare
As this enchantment enters, sacrifice all lands you control.
Lands you control have "{T}: Add two mana of any one color."

## Jötun Grunt
{1}{W} — Creature — Giant Soldier — 4/4 — uncommon
Cumulative upkeep—Put two cards from a single graveyard on the bottom of their owner's library. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Yanling's Harbinger
{3}{U}{U} — Creature — Bird — 2/4 — rare
Flying
When this creature enters, you may search your library and/or graveyard for a card named Mu Yanling, Celestial Wind, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Uncomfortable Chill
{2}{U} — Instant — common
Creatures your opponents control get -2/-0 until end of turn.
Draw a card.

## Bola Warrior
{1}{R} — Creature — Human Spellshaper Warrior — 1/1 — common
{R}, {T}, Discard a card: Target creature can't block this turn.

## Krosan Avenger
{2}{G} — Creature — Human Druid — 3/1 — common
Trample
Threshold — {1}{G}: Regenerate this creature. Activate only if there are seven or more cards in your graveyard.

## Noxious Gearhulk
{4}{B}{B} — Artifact Creature — Construct — 5/4 — mythic
Menace
When this creature enters, you may destroy another target creature. If a creature is destroyed this way, you gain life equal to its toughness.

## Pitiless Carnage
{3}{B} — Sorcery — rare
Sacrifice any number of permanents you control, then draw that many cards.
Plot {1}{B}{B} (You may pay {1}{B}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Untimely Malfunction
{1}{R} — Instant — uncommon
Choose one —
• Destroy target artifact.
• Change the target of target spell or ability with a single target.
• One or two target creatures can't block this turn.

## Chilling Grasp
{2}{U} — Instant — uncommon
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.
Madness {3}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Arboria
{2}{G}{G} — World Enchantment — rare
Creatures can't attack a player unless that player cast a spell or put a nontoken permanent onto the battlefield during their last turn.

## Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel
{2}{B} — Legendary Creature — Human Avatar Soldier // Legendary Creature — Angel Nightmare Avatar — 3/3 — mythic
Whenever Sephiroth enters or attacks, you may sacrifice another creature. If you do, draw a card.
Whenever another creature dies, target opponent loses 1 life and you gain 1 life. If this is the fourth time this ability has resolved this turn, transform Sephiroth. // Flying
Super Nova — As this creature transforms into Sephiroth, One-Winged Angel, you get an emblem with "Whenever a creature dies, target opponent loses 1 life and you gain 1 life."
Whenever Sephiroth attacks, you may sacrifice any number of other creatures. If you do, draw that many cards.

## Drooling Groodion
{3}{B}{B}{G} — Creature — Beast — 4/3 — uncommon
{2}{B}{G}, Sacrifice a creature: Target creature gets +2/+2 until end of turn. Another target creature gets -2/-2 until end of turn.

## Magus of the Future
{2}{U}{U}{U} — Creature — Human Wizard — 2/3 — rare
Play with the top card of your library revealed.
You may play lands and cast spells from the top of your library.

## Foe-liage
{3}{G} — Creature — Plant Mutant — 3/3 — common
Whenever a land enters during your turn, put a +1/+1 counter on this creature.

## Necrogenesis
{B}{G} — Enchantment — uncommon
{2}: Exile target creature card from a graveyard. Create a 1/1 green Saproling creature token.

## Knight of the Ebon Legion
{B} — Creature — Vampire Knight — 1/2 — rare
{2}{B}: This creature gets +3/+3 and gains deathtouch until end of turn.
At the beginning of your end step, if a player lost 4 or more life this turn, put a +1/+1 counter on this creature. (Damage causes loss of life.)

## Silkweaver Elite
{2}{G} — Creature — Elf Archer — 2/2 — common
Reach (This creature can block creatures with flying.)
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, draw a card.

## Twist Allegiance
{6}{R} — Sorcery — rare
You and target opponent each gain control of all creatures the other controls until end of turn. Untap those creatures. Those creatures gain haste until end of turn.

## Fire Nation's Conquest
{2}{R} — Enchantment — uncommon
Creatures you control get +1/+0.

## Dragonstorm Forecaster
{U} — Creature — Human Scout — 0/3 — uncommon
{2}, {T}: Search your library for a card named Dragonstorm Globe or Boulderborn Dragon, reveal it, put it into your hand, then shuffle.

## Firebreathing
{R} — Enchantment — Aura — common
Enchant creature
{R}: Enchanted creature gets +1/+0 until end of turn.

## Oberth-Class Starship
{1}{W} — Artifact — Spacecraft — 2/2 — common
When this Spacecraft enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying

## Muse Vessel
{4} — Artifact — rare
{3}, {T}: Target player exiles a card from their hand. Activate only as a sorcery.
{1}: Choose a card exiled with this artifact. You may play that card this turn.

## Hollowmurk Siege
{B}{G} — Enchantment — rare
As this enchantment enters, choose Sultai or Abzan.
• Sultai — Whenever a counter is put on a creature you control, draw a card. This ability triggers only once each turn.
• Abzan — Whenever you attack, put a +1/+1 counter on target attacking creature. It gains menace until end of turn.

## Diamond Weapon
{7}{G}{G} — Legendary Artifact Creature — Elemental — 8/8 — uncommon
This spell costs {1} less to cast for each permanent card in your graveyard.
Reach
Immune — Prevent all combat damage that would be dealt to Diamond Weapon.

## Mishra, Claimed by Gix
{2}{B}{R} — Legendary Creature — Phyrexian Human Artificer — 3/5 — mythic
Whenever you attack, each opponent loses X life and you gain X life, where X is the number of attacking creatures. If Mishra, Claimed by Gix and a creature named Phyrexian Dragon Engine are attacking, and you both own and control them, exile them, then meld them into Mishra, Lost to Phyrexia. It enters tapped and attacking.

## Obstinate Familiar
{R} — Creature — Lizard — 1/1 — rare
If you would draw a card, you may skip that draw instead.

## Unwind
{2}{U} — Instant — common
Counter target noncreature spell. Untap up to three lands.

## Selfless Savior
{W} — Creature — Dog — 1/1 — uncommon
Sacrifice this creature: Another target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Dreadhorde Butcher
{B}{R} — Creature — Zombie Warrior — 1/1 — rare
Haste
Whenever this creature deals combat damage to a player or planeswalker, put a +1/+1 counter on this creature.
When this creature dies, it deals damage equal to its power to any target.

## Evolved Spinoderm
{2}{G}{G} — Creature — Phyrexian Beast — 5/5 — rare
This creature enters with four oil counters on it.
This creature has trample as long as it has two or fewer oil counters on it. Otherwise, it has hexproof.
At the beginning of your upkeep, remove an oil counter from this creature. Then if it has no oil counters on it, sacrifice it.

## Boneclub Berserker
{3}{R} — Creature — Goblin Berserker — 2/4 — common
This creature gets +2/+0 for each other Goblin you control.

## Cryptic Trilobite
{X}{X} — Creature — Trilobite — 0/0 — rare
This creature enters with X +1/+1 counters on it.
Remove a +1/+1 counter from this creature: Add {C}{C}. Spend this mana only to activate abilities.
{1}, {T}: Put a +1/+1 counter on this creature.

## Harsh Mentor
{1}{R} — Creature — Human Cleric — 2/2 — rare
Whenever an opponent activates an ability of an artifact, creature, or land on the battlefield, if it isn't a mana ability, this creature deals 2 damage to that player.

## Aether Gale
{3}{U}{U} — Sorcery — uncommon
Return six target nonland permanents to their owners' hands.

## Skystreamer
{4}{W} — Creature — Griffin — 3/2 — common
Assist (Another player can pay up to {4} of this spell's cost.)
Flying
When this creature enters, target player gains 4 life.

## Lair Delve
{2}{G} — Sorcery — common
Reveal the top two cards of your library. Put all creature and land cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Divine Light
{W} — Sorcery — common
Prevent all damage that would be dealt this turn to creatures you control.

## Coordinated Assault
{R} — Instant — uncommon
Up to two target creatures each get +1/+0 and gain first strike until end of turn. (They deal combat damage before creatures without first strike.)

## Seven of Nine
{2}{U}{B} — Legendary Artifact Creature — Human Scientist — 2/4 — uncommon
Whenever you face a dilemma, draw a card. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Shaman of Forgotten Ways
{2}{G} — Creature — Human Shaman — 2/3 — mythic
{T}: Add two mana in any combination of colors. Spend this mana only to cast creature spells.
Formidable — {9}{G}{G}, {T}: Each player's life total becomes the number of creatures they control. Activate only if creatures you control have total power 8 or greater.

## Mudbrawler Raiders
{2}{R/G}{R/G} — Creature — Goblin Warrior — 3/3 — common
This creature can't be blocked by blue creatures.

## Fallen Ferromancer
{3}{R} — Creature — Phyrexian Human Shaman — 1/1 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{1}{R}, {T}: This creature deals 1 damage to any target.

## Death Bomb
{3}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target nonblack creature. It can't be regenerated. Its controller loses 2 life.

## Fleeting Reflection
{1}{U} — Instant — uncommon
Target creature you control gains hexproof until end of turn. Untap that creature. Until end of turn, it becomes a copy of up to one other target creature.

## Lightning Diadem
{5}{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, it deals 2 damage to any target.
Enchanted creature gets +2/+2.

## Mox Poison
{0} — Artifact — rare
{T}: Add one mana of any color. You get two poison counters.

## Fearless Liberator
{1}{R} — Creature — Dwarf Berserker — 2/1 — uncommon
Boast — {2}{R}: Create a 2/1 red Dwarf Berserker creature token. (Activate only if this creature attacked this turn and only once each turn.)

## Magus of the Order
{2}{G}{G} — Creature — Human Wizard — 3/3 — rare
{G}, {T}, Sacrifice this creature and another green creature: Search your library for a green creature card, put it onto the battlefield, then shuffle.

## Druid of Horns
{3}{G} — Creature — Human Druid — 2/3 — uncommon
Whenever you cast an Aura spell that targets this creature, create a 3/3 green Beast creature token.

## Proteus Staff
{3} — Artifact — rare
{2}{U}, {T}: Put target creature on the bottom of its owner's library. That creature's controller reveals cards from the top of their library until they reveal a creature card. The player puts that card onto the battlefield and the rest on the bottom of their library in any order. Activate only as a sorcery.

## Polukranos, World Eater
{2}{G}{G} — Legendary Creature — Hydra — 5/5 — mythic
{X}{X}{G}: Monstrosity X. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
When Polukranos becomes monstrous, it deals X damage divided as you choose among any number of target creatures your opponents control. Each of those creatures deals damage equal to its power to Polukranos.

## Daggerfang Duo
{2}{B} — Creature — Rat Squirrel — 3/2 — common
Deathtouch
When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

## Desperate Castaways
{1}{B} — Creature — Human Pirate — 2/3 — common
This creature can't attack unless you control an artifact.

## Rapid Rescue
{G} — Instant — common
Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

## Witch of the Moors
{3}{B}{B} — Creature — Human Warlock — 4/4 — rare
Deathtouch
At the beginning of your end step, if you gained life this turn, each opponent sacrifices a creature of their choice and you return up to one target creature card from your graveyard to your hand.

## Ridgescale Tusker
{3}{G}{G} — Creature — Pangolin Beast — 5/5 — uncommon
When this creature enters, put a +1/+1 counter on each other creature you control.

## Balduvian Warlord
{3}{R} — Creature — Human Barbarian — 3/2 — uncommon
{T}: Remove target blocking creature from combat. Creatures it was blocking that hadn't become blocked by another creature this combat become unblocked, then it blocks an attacking creature of your choice. Activate only during the declare blockers step.

## Nashi, Moon Sage's Scion
{1}{B}{B} — Legendary Creature — Rat Ninja — 3/2 — mythic
Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever Nashi deals combat damage to a player, exile the top card of each player's library. Until end of turn, you may play one of those cards. If you cast a spell this way, pay life equal to its mana value rather than paying its mana cost.

## Satya, Aetherflux Genius
{1}{U}{R}{W} — Legendary Creature — Human Artificer — 3/5 — mythic
Menace, haste
Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

## Mirran Mettle
{G} — Instant — common
Target creature gets +2/+2 until end of turn.
Metalcraft — That creature gets +4/+4 until end of turn instead if you control three or more artifacts.

## Hollow Dogs
{4}{B} — Creature — Phyrexian Zombie Dog — 3/3 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Battle at the Helvault
{4}{W}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — For each player, exile up to one target non-Saga, nonland permanent that player controls until this Saga leaves the battlefield.
III — Create Avacyn, a legendary 8/8 white Angel creature token with flying, vigilance, and indestructible.

## Elspeth, Sun's Nemesis
{2}{W}{W} — Legendary Planeswalker — Elspeth — mythic
−1: Up to two target creatures you control each get +2/+1 until end of turn.
−2: Create two 1/1 white Human Soldier creature tokens.
−3: You gain 5 life.
Escape—{4}{W}{W}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Loot, the Key to Everything
{G}{U}{R} — Legendary Creature — Beast Noble — 1/2 — mythic
Ward {1}
At the beginning of your upkeep, exile the top X cards of your library, where X is the number of card types among other nonland permanents you control. You may play those cards this turn.

## Kumano's Pupils
{4}{R} — Creature — Human Shaman — 3/3 — uncommon
If a creature dealt damage by this creature this turn would die, exile it instead.

## Shattered Seraph
{4}{W}{U}{B} — Creature — Angel Rogue — 4/4 — common
Flying
When this creature enters, you gain 3 life.
{2}, Exile this card from your hand: Target land gains "{T}: Add {W}, {U}, or {B}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Friendly Neighborhood
{3}{W} — Enchantment — Aura — rare
Enchant land
When this Aura enters, create three 1/1 green and white Human Citizen creature tokens.
Enchanted land has "{1}, {T}: Target creature gets +1/+1 until end of turn for each creature you control. Activate only as a sorcery."

## Dowsing Dagger // Lost Vale
{2} — Artifact — Equipment // Land — rare
When this Equipment enters, target opponent creates two 0/2 green Plant creature tokens with defender.
Equipped creature gets +2/+1.
Whenever equipped creature deals combat damage to a player, you may transform this Equipment.
Equip {2} // (Transforms from Dowsing Dagger.)
{T}: Add three mana of any one color.

## Combust
{1}{R} — Instant — uncommon
This spell can't be countered.
Combust deals 5 damage to target white or blue creature. The damage can't be prevented.

## Battle Plan
{3}{R} — Enchantment — common
At the beginning of combat on your turn, target creature you control gets +2/+0 until end of turn.
Basic landcycling {1}{R} ({1}{R}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Swift Reconfiguration
{W} — Enchantment — Aura — rare
Flash
Enchant creature or Vehicle
Enchanted permanent is a Vehicle artifact with crew 5 and it loses all other card types. (It's not a creature unless it's crewed.)

## Roaring Primadox
{3}{G} — Creature — Beast — 4/4 — uncommon
At the beginning of your upkeep, return a creature you control to its owner's hand.

## Abandoned Sarcophagus
{3} — Artifact — rare
You may cast spells that have a cycling ability from your graveyard.
If a card that has a cycling ability would be put into your graveyard from anywhere and it wasn't cycled, exile it instead.

## Tribal Unity
{X}{2}{G} — Instant — uncommon
Creatures of the creature type of your choice get +X/+X until end of turn.

## Hardy Veteran
{1}{G} — Creature — Human Warrior — 2/2 — common
During your turn, this creature gets +0/+2.

## Satyr's Cunning
{R} — Sorcery — common
Create a 1/1 red Satyr creature token with "This token can't block."
Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Join the Ranks
{3}{W} — Instant — common
Create two 1/1 white Soldier Ally creature tokens.

## Firestorm
{R} — Instant — rare
As an additional cost to cast this spell, discard X cards.
Firestorm deals X damage to each of X targets.

## Blessed Alliance
{1}{W} — Instant — uncommon
Escalate {2} (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Target player gains 4 life.
• Untap up to two target creatures.
• Target opponent sacrifices an attacking creature of their choice.

## Thick-Skinned Goblin
{1}{R} — Creature — Goblin Shaman — 2/1 — uncommon
You may pay {0} rather than pay the echo cost for permanents you control.
{R}: This creature gains protection from red until end of turn.

## Atzocan Archer
{2}{G} — Creature — Human Archer — 1/4 — uncommon
Reach
When this creature enters, you may have it fight another target creature. (Each deals damage equal to its power to the other.)

## Halls of Mist
(no cost) — Land — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Creatures that attacked during their controller's last turn can't attack.

## Wary Farmer
{1}{G/W}{G/W} — Creature — Kithkin Citizen — 3/3 — common
At the beginning of your end step, if another creature entered the battlefield under your control this turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
