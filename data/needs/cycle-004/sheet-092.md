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

## Draining Whelk
{4}{U}{U} — Creature — Illusion — 1/1 — rare
Flash
Flying
When this creature enters, counter target spell. Put X +1/+1 counters on this creature, where X is that spell's mana value.

## Iron Man, Tony Stark
{3}{R}{R} — Legendary Artifact Creature — Human Hero — 3/3 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Attacking creatures you control get +1/+0.
Whenever you cast a red spell, create a 2/1 colorless Robot Hero artifact creature token with flying.

## Bloodfire Infusion
{2}{R} — Enchantment — Aura — common
Enchant creature you control
{R}, Sacrifice enchanted creature: This Aura deals damage equal to the sacrificed creature's power to each creature.

## Abstract Paintmage
{U}{U/R}{R} — Creature — Djinn Sorcerer — 2/2 — uncommon
At the beginning of your first main phase, add {U}{R}. Spend this mana only to cast instant and sorcery spells.

## Guardian of the Gateless
{4}{W} — Creature — Angel — 3/3 — uncommon
Flying
This creature can block any number of creatures.
Whenever this creature blocks, it gets +1/+1 until end of turn for each creature it's blocking.

## Panglacial Wurm
{5}{G}{G} — Creature — Wurm — 9/5 — rare
Trample
While you're searching your library, you may cast this card from your library.

## Inspired Skypainter // Maestro's Gift
{U}{R} // {3}{U}{R} — Creature — Lizard Wizard // Sorcery — 2/2 — rare
Flying
When this creature enters and whenever one or more creature tokens you control deal combat damage to a player, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a token that's a copy of target creature you control. That token gains haste until end of turn.

## Smelt-Ward Gatekeepers
{3}{R} — Creature — Human Warrior — 2/4 — common
When this creature enters, if you control two or more Gates, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.

## Galvanoth
{3}{R}{R} — Creature — Beast — 3/3 — rare
At the beginning of your upkeep, you may look at the top card of your library. You may cast it without paying its mana cost if it's an instant or sorcery spell.

## Catalyst Elemental
{2}{R} — Creature — Elemental — 2/2 — common
Sacrifice this creature: Add {R}{R}.

## Thundering Mightmare
{4}{G} — Creature — Horse Spirit — 3/3 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Thundering Mightmare is paired with another creature, each of those creatures has "Whenever an opponent casts a spell, put a +1/+1 counter on this creature."

## Oath of Lim-Dûl
{3}{B} — Enchantment — rare
Whenever you lose life, for each 1 life you lost, sacrifice a permanent other than this enchantment unless you discard a card. (Damage dealt to you causes you to lose life.)
{B}{B}: Draw a card.

## Gandalf, Shadow's Foe
{5}{U}{U} — Legendary Creature — Avatar Wizard — 3/4 — mythic
Vigilance
When Gandalf enters, exile up to three target lands you control, then return them to the battlefield tapped under their owner's control.
Landfall — Whenever a land you control enters, draw a card and put a +1/+1 counter on Gandalf.

## Burning Hands
{1}{R} — Instant — uncommon
Burning Hands deals 2 damage to target creature or planeswalker. If that permanent is green, Burning Hands deals 6 damage instead.

## Terashi's Grasp
{2}{W} — Sorcery — Arcane — common
Destroy target artifact or enchantment. You gain life equal to its mana value.

## Beamsplitter Mage
{U}{R} — Creature — Vedalken Wizard — 2/2 — uncommon
Whenever you cast an instant or sorcery spell that targets only this creature, if you control one or more other creatures that spell could target, choose one of those creatures. Copy that spell. The copy targets the chosen creature.

## Lurking Informant
{1}{U/B} — Creature — Human Rogue — 1/2 — common
({U/B} can be paid with either {U} or {B}.)
{2}, {T}: Look at the top card of target player's library. You may put that card into that player's graveyard.

## Beastmaster's Magemark
{2}{G} — Enchantment — Aura — common
Enchant creature
Creatures you control that are enchanted get +1/+1.
Whenever a creature you control that's enchanted becomes blocked, it gets +1/+1 until end of turn for each creature blocking it.

## Aeon Chronicler
{3}{U}{U} — Creature — Avatar — */* — rare
Aeon Chronicler's power and toughness are each equal to the number of cards in your hand.
Suspend X—{X}{3}{U}. X can't be 0.
Whenever a time counter is removed from this card while it's exiled, draw a card.

## Urge to Feed
{B}{B} — Instant — uncommon
Target creature gets -3/-3 until end of turn. You may tap any number of untapped Vampire creatures you control. If you do, put a +1/+1 counter on each of those Vampires.

## The Squadron Sinister
{5}{U}{R} — Legendary Creature — Human Villain — 5/5 — rare
Flying, haste
Other Villains you control get +2/+2 and have flying and haste.
Mayhem {3}{U}{R} (You may cast this card from your graveyard for {3}{U}{R} if you discarded it this turn. Timing rules still apply.)

## Verdant Succession
{4}{G} — Enchantment — rare
Whenever a green nontoken creature dies, that creature's controller may search their library for a card with the same name as that creature, put it onto the battlefield, then shuffle.

## Teach by Example
{U/R}{U/R} — Instant — uncommon
({U/R} can be paid with either {U} or {R}.)
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Arcbound Overseer
{8} — Artifact Creature — Golem — 0/0 — rare
At the beginning of your upkeep, put a +1/+1 counter on each creature you control with modular.
Modular 6 (This creature enters with six +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Feast of Sanity
{3}{B} — Enchantment — uncommon
Whenever you discard a card, this enchantment deals 1 damage to any target and you gain 1 life.

## Beyond the Quiet
{3}{W}{W} — Sorcery — rare
Exile all creatures and Spacecraft.

## Thranduil, the Elvenking
{2}{B}{G}{U} — Legendary Creature — Elf Noble — 5/6 — rare
Thranduil has all activated abilities of all Elf cards in your graveyard.
Whenever another legendary Elf you control enters, draw two cards, then discard a card.

## Goblin Test Pilot
{1}{U}{R} — Creature — Goblin Pilot Wizard — 0/2 — uncommon
Flying
{T}: This creature deals 2 damage to any target chosen at random.

## Flatman
{3}{G} — Legendary Creature — Mutant Hero — 1/10 — uncommon
Origami-Fu — {2}{G}: Switch Flatman's power and toughness until end of turn.

## Intangible Virtue
{1}{W} — Enchantment — uncommon
Creature tokens you control get +1/+1 and have vigilance.

## Stave Off
{W} — Instant — common
Target creature gains protection from the color of your choice until end of turn.

## Gitaxian Anatomist
{3}{U} — Creature — Phyrexian Wizard — 2/5 — common
When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Aetherflux Reservoir
{4} — Artifact — rare
Whenever you cast a spell, you gain 1 life for each spell you've cast this turn.
Pay 50 life: This artifact deals 50 damage to any target.

## Pooling Venom
{1}{B} — Enchantment — Aura — uncommon
Enchant land
Whenever enchanted land becomes tapped, its controller loses 2 life.
{3}{B}: Destroy enchanted land.

## Grave Upheaval
{4}{B}{R} — Sorcery — uncommon
Put target creature card from a graveyard onto the battlefield under your control. It gains haste.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Paladin of Predation
{5}{G}{G} — Creature — Phyrexian Knight — 6/7 — uncommon
Toxic 6 (Players dealt combat damage by this creature also get six poison counters.)
This creature can't be blocked by creatures with power 2 or less.

## Cultivator Drone
{2}{U} — Creature — Eldrazi Drone — 2/3 — common
Devoid (This card has no color.)
{T}: Add {C}. Spend this mana only to cast a colorless spell, activate an ability of a colorless permanent, or pay a cost that contains {C}. ({C} represents colorless mana.)

## Sadistic Sacrament
{B}{B}{B} — Sorcery — rare
Kicker {7} (You may pay an additional {7} as you cast this spell.)
Search target player's library for up to three cards, exile them, then that player shuffles. If this spell was kicked, instead search that player's library for up to fifteen cards, exile them, then that player shuffles.

## Viridian Betrayers
{1}{G}{G} — Creature — Phyrexian Elf Warrior — 3/1 — common
This creature has infect as long as an opponent is poisoned. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Warren Elder
{1}{W} — Creature — Rabbit Cleric — 2/2 — common
{3}{W}: Creatures you control get +1/+1 until end of turn.

## Smaug, the Great Calamity // Spew Flame
{5}{R}{R} // {4}{R} — Legendary Creature — Dragon // Sorcery — Adventure — 5/5 — common
Flying // Spew Flame deals 5 damage to target creature. (Then exile this card. You may cast the creature later from exile.)

## Volcanic Offering
{4}{R} — Instant — rare
Destroy target nonbasic land you don't control and target nonbasic land of an opponent's choice you don't control.
Volcanic Offering deals 7 damage to target creature you don't control and 7 damage to target creature of an opponent's choice you don't control.

## Skirk Fire Marshal
{3}{R}{R} — Creature — Goblin — 2/2 — rare
Protection from red
Tap five untapped Goblins you control: This creature deals 10 damage to each creature and each player.

## Undergrowth Leopard
{1}{G} — Creature — Cat — 2/2 — common
Vigilance
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Glademuse
{2}{G} — Creature — Beast — 2/4 — rare
Whenever a player casts a spell, if it's not their turn, that player draws a card.

## Kithkin Daggerdare
{1}{G} — Creature — Kithkin Soldier — 1/1 — common
{G}, {T}: Target attacking creature gets +2/+2 until end of turn.

## Swamp Mosquito
{1}{B} — Creature — Insect — 0/1 — special
Flying
Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

## Sangrite Surge
{4}{R}{G} — Sorcery — uncommon
Target creature gets +3/+3 and gains double strike until end of turn.

## March of Progress
{2}{U} — Sorcery — rare
Choose target artifact creature you control. For each creature chosen this way, create a token that's a copy of it.
Overload {6}{U} (You may cast this spell for its overload cost. If you do, change its text by replacing all instances of "target" with "each.")

## Targ Nar, Demon-Fang Gnoll
{R}{G} — Legendary Creature — Gnoll — 2/2 — uncommon
Pack tactics — Whenever Targ Nar attacks, if you attacked with creatures with total power 6 or greater this combat, attacking creatures get +1/+0 until end of turn.
{2}{R}{G}: Double Targ Nar's power and toughness until end of turn.

## Riders of Rohan
{3}{R}{W} — Creature — Human Knight — 4/4 — rare
When this creature enters, create two 2/2 red Human Knight creature tokens with trample and haste.
Dash {4}{R}{W} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Gelatinous Genesis
{X}{X}{G} — Sorcery — uncommon
Create X X/X green Ooze creature tokens.

## Storm King's Thunder
{X}{R}{R}{R} — Instant — mythic
When you next cast an instant or sorcery spell this turn, copy that spell X times. You may choose new targets for the copies.

## Expedition Raptor
{3}{W}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Icy Blast
{X}{U} — Instant — rare
Tap X target creatures.
Ferocious — If you control a creature with power 4 or greater, those creatures don't untap during their controllers' next untap steps.

## Aeromunculus
{1}{G}{U} — Creature — Homunculus Mutant — 2/3 — common
Flying
{2}{G}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)

## Memorial Team Leader
{3}{R} — Creature — Kavu Soldier — 4/3 — uncommon
During your turn, other creatures you control get +1/+0.
Warp {1}{R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Quest for Renewal
{1}{G} — Enchantment — uncommon
Whenever a creature you control becomes tapped, you may put a quest counter on this enchantment.
As long as there are four or more quest counters on this enchantment, untap all creatures you control during each other player's untap step.

## Kami of Ancient Law
{1}{W} — Creature — Spirit — 2/2 — common
Sacrifice this creature: Destroy target enchantment.

## Counsel of the Soratami
{2}{U} — Sorcery — common
Draw two cards.

## Push // Pull
{1}{W/B} // {4}{B/R}{B/R} — Sorcery // Sorcery — uncommon
Destroy target tapped creature. // Put up to two target creature cards from a single graveyard onto the battlefield under your control. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

## Elenda and Azor
{3}{W}{U}{B} — Legendary Creature — Vampire Knight Sphinx — 6/6 — mythic
Flying, ward {2}
Whenever Elenda and Azor attacks, you may pay {X}{W}{U}{B}. If you do, draw X cards.
At the beginning of each end step, you may pay 4 life. If you do, create a number of 1/1 black Vampire Knight creature tokens with lifelink equal to the number of cards you've drawn this turn.

## Sovereign Okinec Ahau
{2}{G}{W} — Legendary Creature — Cat Noble — 3/4 — mythic
Ward {2}
Whenever Sovereign Okinec Ahau attacks, for each creature you control with power greater than that creature's base power, put a number of +1/+1 counters on that creature equal to the difference.

## Skyknight Vanguard
{R}{W} — Creature — Human Knight — 1/2 — uncommon
Flying
Whenever this creature attacks, create a 1/1 white Soldier creature token that's tapped and attacking.

## Sorceress's Schemes
{3}{R} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard or exiled card with flashback you own to your hand. Add {R}.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Regal Force
{4}{G}{G}{G} — Creature — Elemental — 5/5 — rare
When this creature enters, draw a card for each green creature you control.

## Timebender
{U} — Creature — Human Wizard — 1/1 — uncommon
Morph {U}
When this creature is turned face up, choose one —
• Remove two time counters from target permanent or suspended card.
• Put two time counters on target permanent with a time counter on it or suspended card.

## Conviction
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3.
{W}: Return this Aura to its owner's hand.

## Zhalfirin Commander
{2}{W} — Creature — Human Knight — 2/2 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{1}{W}{W}: Target Knight creature gets +1/+1 until end of turn.

## Jace's Ingenuity
{3}{U}{U} — Instant — uncommon
Draw three cards.

## Letter of Acceptance
{3} — Artifact — common
{T}: Add one mana of any color.
{2}, {T}, Sacrifice this artifact: Draw a card.

## Prizefight
{1}{G} — Instant — common
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)
Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Shady Informant
{3}{B}{R} — Creature — Ogre Rogue — 4/2 — common
When this creature dies, it deals 2 damage to any target.
Disguise {2}{B/R}{B/R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Retro-Mutation
{2}{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature is a Turtle with base power and toughness 0/1. It can't attack and loses all abilities. (It also loses all other creature types.)

## Mass Calcify
{5}{W}{W} — Sorcery — rare
Destroy all nonwhite creatures.

## Epicenter
{4}{R} — Sorcery — rare
Target player sacrifices a land of their choice.
Threshold — Each player sacrifices all lands they control instead if there are seven or more cards in your graveyard.

## Desolation Twin
{10} — Creature — Eldrazi — 10/10 — rare
When you cast this spell, create a 10/10 colorless Eldrazi creature token.

## Make It So
{3}{U} — Sorcery — common
Choose one —
• Untap target permanent you control. Target player draws two cards.
• Create a 1/1 red Officer creature token and draw two cards.

## Even the Odds
{2}{W} — Instant — uncommon
Cast this spell only if you control fewer creatures than each opponent.
Create three 1/1 white Soldier creature tokens.

## Nebula Dragon
{6}{R} — Creature — Dragon — 4/4 — common
Flying
When this creature enters, it deals 3 damage to any target.

## Artifist Acumen
{R} — Sorcery — common
Creatures you control gain first strike until end of turn.
Draw a card.

## Gandalf the White
{3}{W}{W} — Legendary Creature — Avatar Wizard — 4/5 — mythic
Flash
You may cast legendary spells and artifact spells as though they had flash.
If a legendary permanent or an artifact entering or leaving the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Ride's End
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped permanent.
Exile target creature or Vehicle.

## The Walls of Ba Sing Se
{8} — Legendary Artifact Creature — Wall — 0/30 — mythic
Defender
Other permanents you control have indestructible.

## Fell Stinger
{2}{B} — Creature — Zombie Scorpion — 3/2 — uncommon
Deathtouch
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target player draws two cards and loses 2 life.

## Kird Chieftain
{3}{R} — Creature — Ape — 3/3 — uncommon
This creature gets +1/+1 as long as you control a Forest.
{4}{G}: Target creature gets +2/+2 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Volcanic Villain
{2}{R} — Creature — Elemental Villain — 3/2 — common
Haste
Power-up — {5}{R}: Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Arcane Teachings
{2}{R} — Enchantment — Aura — uncommon
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature gets +2/+2 and has "{T}: This creature deals 1 damage to any target."

## Jennika's Technique
{2}{R} — Instant — uncommon
Sneak {R} (You may cast this spell for {R} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Jennika's Technique deals 2 damage to each creature.

## Salt Vampire
{1}{B} — Creature — Vampire Shapeshifter — 2/2 — rare
Lifelink
When this creature enters, look at target opponent's hand. You may choose a nonland card from it. If you do, that player exiles that card, then draws a card.

## Will Riker, Assuming Command
{4}{W} — Legendary Creature — Human Officer — 4/5 — uncommon
When Will Riker enters, put a +1/+1 counter on another target creature you control.

## Swiftgear Drake
{5} — Artifact Creature — Drake — 2/4 — common
Flying, haste
When this creature enters, put up to one target card from a graveyard on the bottom of its owner's library.

## The Magic Mirror
{6}{U}{U}{U} — Legendary Artifact — mythic
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
You have no maximum hand size.
At the beginning of your upkeep, put a knowledge counter on The Magic Mirror, then draw a card for each knowledge counter on The Magic Mirror.

## Divine Visitation
{3}{W}{W} — Enchantment — mythic
If one or more creature tokens would be created under your control, that many 4/4 white Angel creature tokens with flying and vigilance are created instead.

## Ashad, the Lone Cyberman
{1}{U}{B}{R} — Legendary Artifact Creature — Cyberman — 3/3 — rare
The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

## Stalking Bloodsucker
{4}{B}{B} — Creature — Vampire — 4/4 — rare
Flying
{1}{B}, Discard a card: This creature gets +2/+2 until end of turn.

## Undertaker
{1}{B} — Creature — Human Spellshaper — 1/1 — special
{B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

## Botanical Plaza
(no cost) — Land — common
This land enters tapped.
{T}: Add {G} or {W}.
{2}{G}{W}, {T}, Sacrifice this land: Draw a card.

## Healer of the Glade
{G} — Creature — Elemental — 1/2 — common
When this creature enters, you gain 3 life.

## Niblis of the Urn
{1}{W} — Creature — Spirit — 1/1 — uncommon
Flying
Whenever this creature attacks, you may tap target creature.

## Panther Habit
{4} — Artifact — Equipment — rare
If equipped creature would be dealt damage, prevent that damage and put that many +1/+1 counters on it.
Equip {2}

## Okoye, Dora Milaje Leader
{3}{W} — Legendary Creature — Human Warrior Hero — 3/2 — uncommon
When Okoye enters, create two 1/1 white Soldier creature tokens.
Attacking creature tokens you control have first strike.

## Melira's Keepers
{4}{G} — Creature — Human Warrior — 4/4 — uncommon
This creature can't have counters put on it.

## Dragon Scales
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+2 and has vigilance.
When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Queen of Ice // Rage of Winter
{2}{U} // {1}{U} — Creature — Human Noble Wizard // Sorcery — Adventure — 2/3 — common
Whenever this creature deals combat damage to a creature, tap that creature. It doesn't untap during its controller's next untap step. // Tap target creature. It doesn't untap during its controller's next untap step. (Then exile this card. You may cast the creature later from exile.)

## Faith Healer
{1}{W} — Creature — Human Cleric — 1/1 — rare
Sacrifice an enchantment: You gain life equal to the sacrificed enchantment's mana value.

## Kheru Bloodsucker
{2}{B} — Creature — Vampire — 2/2 — uncommon
Whenever a creature you control with toughness 4 or greater dies, each opponent loses 2 life and you gain 2 life.
{2}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Vanishing
{U} — Enchantment — Aura — common
Enchant creature
{U}{U}: Enchanted creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before its controller untaps during their next untap step.)

## Fungal Colossus
{6}{G} — Creature — Fungus Beast — 5/5 — common
This spell costs {X} less to cast, where X is the number of differently named lands you control.

## Woodripper
{3}{G}{G} — Creature — Beast — 4/6 — uncommon
Fading 3 (This creature enters with three fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
{1}, Remove a fade counter from this creature: Destroy target artifact.

## Erratic Apparition
{2}{U} — Creature — Spirit — 1/3 — common
Flying, vigilance
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gets +1/+1 until end of turn.

## Bolt Bend
{3}{R} — Instant — uncommon
This spell costs {3} less to cast if you control a creature with power 4 or greater.
Change the target of target spell or ability with a single target.

## Myojin of Cryptic Dreams
{5}{U}{U}{U} — Legendary Creature — Spirit — 3/3 — rare
Myojin of Cryptic Dreams enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Cryptic Dreams: Copy target permanent spell you control three times. (The copies become tokens.)

## Steel Exemplar
{5} — Artifact Creature — Wizard — 4/4 — uncommon
Trample
This creature enters with two +1/+1 counters on it unless two or more colors of mana were spent to cast it.

## Dal R'El, Augment Orphan
{1}{R}{G} — Legendary Creature — Human Mutant Rogue — 3/3 — uncommon
Landfall — Whenever a land you control enters, add {R} or {G}.
{3}, Sacrifice a land: Draw a card.

## Villainous Syndication
{1}{B} — Enchantment — Plan — uncommon
Tap an untapped Villain you control: Mill a card. Put a plan counter on this enchantment. Activate only as a sorcery. (To mill a card, put the top card of your library into your graveyard.)
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return target creature card from your graveyard to the battlefield.

## Double Down
{3}{U} — Enchantment — mythic
Whenever you cast an outlaw spell, copy that spell. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws. Copies of permanent spells become tokens.)

## Auxiliary Boosters
{4}{W} — Artifact — Equipment — common
When this Equipment enters, create a 2/2 colorless Robot artifact creature token and attach this Equipment to it.
Equipped creature gets +1/+2 and has flying.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Leyline Binding
{5}{W} — Enchantment — rare
Flash
Domain — This spell costs {1} less to cast for each basic land type among lands you control.
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Acquisition Octopus
{2}{U} — Artifact Creature — Equipment Octopus — 2/2 — uncommon
Whenever this creature or equipped creature deals combat damage to a player, draw a card.
Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Rain of Filth
{B} — Instant — uncommon
Until end of turn, lands you control gain "Sacrifice this land: Add {B}."

## Shirei, Shizo's Caretaker
{4}{B} — Legendary Creature — Spirit — 2/2 — uncommon
Whenever a creature with power 1 or less is put into your graveyard from the battlefield, you may return that card to the battlefield at the beginning of the next end step if Shirei is still on the battlefield.

## Pincer Spider
{2}{G} — Creature — Spider — 2/3 — common
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Reach (This creature can block creatures with flying.)
If this creature was kicked, it enters with a +1/+1 counter on it.

## Dual-Sun Technique
{1}{W} — Instant — uncommon
Target creature you control gains double strike until end of turn. If it has a +1/+1 counter on it, draw a card.

## Treeguard Duo
{3}{G} — Creature — Frog Rabbit — 3/4 — common
When this creature enters, until end of turn, target creature you control gains vigilance and gets +X/+X, where X is the number of creatures you control.

## Gigantiform
{3}{G}{G} — Enchantment — Aura — rare
Kicker {4}
Enchant creature
Enchanted creature has base power and toughness 8/8 and has trample.
When this Aura enters, if it was kicked, you may search your library for a card named Gigantiform, put it onto the battlefield, then shuffle.

## Risky Shortcut
{2}{B} — Sorcery — common
Draw two cards. Each player loses 2 life.

## Getaway Car
{3} — Artifact — Vehicle — 4/3 — rare
Haste
Whenever this Vehicle attacks or blocks, return up to one target creature that crewed it this turn to its owner's hand.
Crew 1

## Ritual of Steel
{2}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card at the beginning of the next turn's upkeep.
Enchanted creature gets +0/+2.

## Tromell, Seymour's Butler
{2}{G} — Legendary Creature — Elf Advisor — 2/3 — rare
Each other nontoken creature you control enters with an additional +1/+1 counter on it.
{1}, {T}: Proliferate X times, where X is the number of nontoken creatures you control that entered this turn. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Eternity Vessel
{6} — Artifact — mythic
This artifact enters with X charge counters on it, where X is your life total.
Landfall — Whenever a land you control enters, you may have your life total become the number of charge counters on this artifact.

## Ghitu Fire-Eater
{2}{R} — Creature — Human Nomad — 2/2 — uncommon
{T}, Sacrifice this creature: It deals damage equal to its power to any target.

## Gonti, Night Minister
{2}{B}{B} — Legendary Creature — Aetherborn Rogue — 3/4 — rare
Whenever a player casts a spell they don't own, that player creates a Treasure token.
Whenever a creature deals combat damage to one of your opponents, its controller looks at the top card of that opponent's library and exiles it face down. They may play that card for as long as it remains exiled. Mana of any type can be spent to cast a spell this way.

## Parcel Myr
{1}{U} — Artifact Creature — Clue Myr — 2/1 — common
{2}, Sacrifice this creature: Draw a card.

## Jace, Unraveler of Secrets
{3}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Scry 1, then draw a card.
−2: Return target creature to its owner's hand.
−8: You get an emblem with "Whenever an opponent casts their first spell each turn, counter that spell."

## Scalpelexis
{4}{U} — Creature — Beast — 1/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature deals combat damage to a player, that player exiles the top four cards of their library. If two or more of those cards have the same name, repeat this process.

## Breakthrough
{X}{U} — Sorcery — uncommon
Draw four cards, then choose X cards in your hand and discard the rest.

## Shield of Kaldra
{4} — Legendary Artifact — Equipment — rare
Equipment named Sword of Kaldra, Shield of Kaldra, and Helm of Kaldra have indestructible.
Equipped creature has indestructible. (Damage and effects that say "destroy" don't destroy it.)
Equip {4}

## Cathedral Sanctifier
{W} — Creature — Human Cleric — 1/1 — common
When this creature enters, you gain 3 life.

## Erayo, Soratami Ascendant // Erayo's Essence
{1}{U} — Legendary Creature — Moonfolk Monk // Legendary Enchantment — 1/1 — rare
Flying
Whenever the fourth spell of a turn is cast, flip Erayo. // Whenever an opponent casts their first spell each turn, counter that spell.

## The Temporal Anchor
{3}{U}{U}{U} — Legendary Artifact — rare
At the beginning of your upkeep, scry 2.
Whenever you choose to put one or more cards on the bottom of your library while scrying, exile that many cards from the bottom of your library.
During your turn, you may play cards exiled with The Temporal Anchor.

## Doc Ock, Evil Inventor
{5}{U}{B} — Legendary Creature — Human Scientist Villain — 8/8 — rare
At the beginning of combat on your turn, target noncreature artifact you control becomes an 8/8 Robot Villain artifact creature in addition to its other types.

## Deserter's Quarters
{2} — Artifact — uncommon
You may choose not to untap this artifact during your untap step.
{6}, {T}: Tap target creature. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

## Dimir Locket
{3} — Artifact — common
{T}: Add {U} or {B}.
{U/B}{U/B}{U/B}{U/B}, {T}, Sacrifice this artifact: Draw two cards.

## Brave the Sands
{1}{W} — Enchantment — uncommon
Creatures you control have vigilance.
Each creature you control can block an additional creature each combat.

## Heavy Arbalest
{3} — Artifact — Equipment — uncommon
Equipped creature doesn't untap during its controller's untap step.
Equipped creature has "{T}: This creature deals 2 damage to any target."
Equip {4}

## Ichneumon Druid
{1}{G}{G} — Creature — Human Druid — 1/1 — uncommon
Whenever an opponent casts an instant spell other than the first instant spell that player casts each turn, this creature deals 4 damage to that player.

## Aragorn, Hornburg Hero
{1}{R}{G}{W} — Legendary Creature — Human Soldier — 4/4 — mythic
Attacking creatures you control have first strike and renown 1. (When a creature with renown 1 deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
Whenever a renowned creature you control deals combat damage to a player, double the number of +1/+1 counters on it.

## Luminollusk
{3}{G} — Creature — Elemental — 2/4 — uncommon
Deathtouch
Vivid — When this creature enters, you gain life equal to the number of colors among permanents you control.

## Elemental Spectacle
{5}{G} — Sorcery — rare
Vivid — Create a number of 5/5 red and green Elemental creature tokens equal to the number of colors among permanents you control. Then you gain life equal to the number of creatures you control.

## Ayula, Queen Among Bears
{1}{G} — Legendary Creature — Bear — 2/2 — rare
Whenever another Bear you control enters, choose one —
• Put two +1/+1 counters on target Bear.
• Target Bear you control fights target creature you don't control.

## Sekki, Seasons' Guide
{5}{G}{G}{G} — Legendary Creature — Spirit — 0/0 — rare
Sekki enters with eight +1/+1 counters on it.
If damage would be dealt to Sekki, prevent that damage, remove that many +1/+1 counters from Sekki, and create that many 1/1 colorless Spirit creature tokens.
Sacrifice eight Spirits: Return this card from your graveyard to the battlefield.

## Belbe's Portal
{5} — Artifact — rare
As this artifact enters, choose a creature type.
{3}, {T}: You may put a creature card of the chosen type from your hand onto the battlefield.

## Spore Burst
{3}{G} — Sorcery — uncommon
Domain — Create a 1/1 green Saproling creature token for each basic land type among lands you control.

## Honor the Fallen
{1}{W} — Instant — rare
Exile all creature cards from all graveyards. You gain 1 life for each card exiled this way.

## Hide on the Ceiling
{X}{U} — Instant — rare
Exile X target artifacts and/or creatures. Return the exiled cards to the battlefield under their owners' control at the beginning of the next end step.

## Fiery Islet
(no cost) — Land — rare
{T}, Pay 1 life: Add {U} or {R}.
{1}, {T}, Sacrifice this land: Draw a card.

## Rise of the Ants
{4}{G}{G} — Sorcery — uncommon
Create two 3/3 green Insect creature tokens. You gain 2 life.
Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Inventor's Axe
{R} — Artifact — Equipment — common
Flash
When this Equipment enters, you get {E}{E} (two energy counters).
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+0.
Equip—Pay {E}{E}.

## Fire-Rim Form
{1}{R} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains first strike until end of turn.
Enchanted creature gets +2/+0.

## Seize the Day
{3}{R} — Sorcery — rare
Untap target creature. After this main phase, there is an additional combat phase followed by an additional main phase.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Helga, Skittish Seer
{G}{W}{U} — Legendary Creature — Frog Druid — 1/3 — mythic
Whenever you cast a creature spell with mana value 4 or greater, you draw a card, gain 1 life, and put a +1/+1 counter on Helga.
{T}: Add X mana of any one color, where X is Helga's power. Spend this mana only to cast creature spells with mana value 4 or greater or creature spells with {X} in their mana costs.

## Wasp, Shrinking Savior
{2}{U} — Legendary Creature — Human Hero — 1/3 — rare
Flying
Whenever Wasp attacks, up to one other target creature gets -3/-0 until your next turn. Then draw a card for each creature with power less than 0 on the battlefield.

## Nita, Forum Conciliator
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
{2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

## Riddlemaster Sphinx
{4}{U}{U} — Creature — Sphinx — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, you may return target creature an opponent controls to its owner's hand.

## Cabal Paladin
{3}{B} — Creature — Human Knight — 4/2 — common
Whenever you cast a historic spell, this creature deals 2 damage to each opponent. (Artifacts, legendaries, and Sagas are historic.)

## Spirit Away
{5}{U}{U} — Enchantment — Aura — rare
Enchant creature
You control enchanted creature.
Enchanted creature gets +2/+2 and has flying.

## Trained Pronghorn
{1}{W} — Creature — Antelope — 1/1 — common
Discard a card: Prevent all damage that would be dealt to this creature this turn.

## Kraul Whipcracker
{B}{G} — Creature — Insect Assassin — 3/2 — uncommon
Reach
When this creature enters, destroy target token an opponent controls.

## Esper Origins // Summon: Esper Maduin
{1}{G} — Sorcery // Enchantment Creature — Saga Elemental — rare
Surveil 2. You gain 2 life. If this spell was cast from a graveyard, exile it, then put it onto the battlefield transformed under its owner's control with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
Flashback {3}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.) // (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Reveal the top card of your library. If it's a permanent card, put it into your hand.
II — Add {G}{G}.
III — Other creatures you control get +2/+2 and gain trample until end of turn.

## Risk Factor
{2}{R} — Instant — rare
Target opponent may have Risk Factor deal 4 damage to them. If that player doesn't, you draw three cards.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Sip of Hemlock
{4}{B}{B} — Sorcery — common
Destroy target creature. Its controller loses 2 life.

## Memory Vessel
{3}{R}{R} — Artifact — mythic
{T}, Exile this artifact: Each player exiles the top seven cards of their library. Until your next turn, players may play cards they exiled this way, and they can't play cards from their hand. Activate only as a sorcery.

## Maestros Charm
{U}{B}{R} — Instant — uncommon
Choose one —
• Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
• Each opponent loses 3 life and you gain 3 life.
• Maestros Charm deals 5 damage to target creature or planeswalker.

## Seshiro the Anointed
{4}{G}{G} — Legendary Creature — Snake Monk — 3/4 — rare
Other Snake creatures you control get +2/+2.
Whenever a Snake you control deals combat damage to a player, you may draw a card.

## Azorius Signet
{2} — Artifact — uncommon
{1}, {T}: Add {W}{U}.

## Soul Immolation
{3}{R}{R} — Sorcery — mythic
As an additional cost to cast this spell, blight X. X can't be greater than the greatest toughness among creatures you control. (Put X -1/-1 counters on a creature you control.)
Soul Immolation deals X damage to each opponent and each creature they control.

## Act of Treason
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

## Rust Harvester
{R} — Artifact Creature — Robot — 1/1 — rare
Menace
{2}, {T}, Exile an artifact card from your graveyard: Put a +1/+1 counter on this creature, then it deals damage equal to its power to any target.

## Precognition
{4}{U} — Enchantment — rare
At the beginning of your upkeep, you may look at the top card of target opponent's library. If you do, you may put that card on the bottom of that player's library.

## Sinew Sliver
{1}{W} — Creature — Sliver — 1/1 — common
All Sliver creatures get +1/+1.

## The Wandering Rescuer
{3}{W}{W} — Legendary Creature — Human Samurai Noble — 3/4 — mythic
Flash
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Double strike
Other tapped creatures you control have hexproof.

## Vanish from Sight
{3}{U} — Instant — common
Target nonland permanent's owner puts it on their choice of the top or bottom of their library. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Diabolic Intent
{1}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a card, put that card into your hand, then shuffle.

## Muse Vortex
{X}{U}{U} — Sorcery — rare
Exile the top X cards of your library. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. Then put the exiled instant and sorcery cards that weren't cast this way into your hand and the rest on the bottom of your library in a random order.

## Circle of Despair
{1}{W}{B} — Enchantment — rare
{1}, Sacrifice a creature: The next time a source of your choice would deal damage to any target this turn, prevent that damage.

## Plasma Elemental
{5}{U} — Creature — Elemental — 4/1 — uncommon
This creature can't be blocked.

## Cryptolith Fragment // Aurora of Emrakul
{3} — Artifact // Creature — Eldrazi Reflection — uncommon
This artifact enters tapped.
{T}: Add one mana of any color. Each player loses 1 life.
At the beginning of your upkeep, if each player has 10 or less life, transform this artifact. // Flying, deathtouch
Whenever this creature attacks, each opponent loses 3 life.

## Desecrated Earth
{4}{B} — Sorcery — common
Destroy target land. Its controller discards a card.

## Pyreswipe Hawk
{3}{R}{R} — Creature — Elemental Bird — 4/4 — rare
Flying, haste
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest mana value among artifacts you control.
Whenever you expend 6, gain control of up to one target artifact for as long as you control this creature. (You expend 6 as you spend your sixth total mana to cast spells during a turn.)

## Nesting Dovehawk
{3}{W} — Creature — Bird — 2/2 — rare
Flying
At the beginning of combat on your turn, populate. (Create a token that's a copy of a creature token you control.)
Whenever a creature token you control enters, put a +1/+1 counter on this creature.

## All Suns' Dawn
{4}{G} — Sorcery — rare
For each color, return up to one target card of that color from your graveyard to your hand. Exile All Suns' Dawn.

## Mogg Raider
{R} — Creature — Goblin — 1/1 — common
Sacrifice a Goblin: Target creature gets +1/+1 until end of turn.

## Woodfall Primus
{5}{G}{G}{G} — Creature — Treefolk Shaman — 6/6 — rare
Trample
When this creature enters, destroy target noncreature permanent.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Sheoldred, the Apocalypse
{2}{B}{B} — Legendary Creature — Phyrexian Praetor — 4/5 — mythic
Deathtouch
Whenever you draw a card, you gain 2 life.
Whenever an opponent draws a card, they lose 2 life.

## Laccolith Warrior
{2}{R}{R} — Creature — Beast Warrior — 3/3 — uncommon
Whenever this creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

## Magus of the Bridge
{B}{B}{B} — Creature — Human Wizard — 4/4 — rare
Whenever a nontoken creature is put into your graveyard from the battlefield, create a 2/2 black Zombie creature token.
When a creature is put into an opponent's graveyard from the battlefield, exile this creature.

## Photosynthetic Physician
{4}{G} — Creature — Plant Doctor — 5/5 — common
Reach
{G}, Exile this card from your graveyard: Create a 1/1 red Officer creature token. Activate only as a sorcery.

## Soul Manipulation
{1}{U}{B} — Instant — uncommon
Choose one or both —
• Counter target creature spell.
• Return target creature card from your graveyard to your hand.

## Rath's Edge
(no cost) — Legendary Land — rare
{T}: Add {C}.
{4}, {T}, Sacrifice a land: Rath's Edge deals 1 damage to any target.

## Strafe
{R} — Sorcery — uncommon
Strafe deals 3 damage to target nonred creature.

## Perfect Intimidation
{3}{B} — Sorcery — uncommon
Choose one or both —
• Target opponent exiles two cards from their hand.
• Remove all counters from target creature.

## Wellwisher
{1}{G} — Creature — Elf — 1/1 — common
{T}: You gain 1 life for each Elf on the battlefield.

## Evercoat Ursine
{4}{G} — Creature — Elemental Bear — 6/5 — rare
Trample
Hideaway 3, hideaway 3 (When this creature enters, look at the top three cards of your library, exile one face down, then put the rest on the bottom in a random order. Then do it again.)
Whenever this creature deals combat damage to a player, if there are cards exiled with it, you may play one of them without paying its mana cost.

## Thriving Skyclaw
{2}{R}{R} — Creature — Cat Dragon — 3/2 — common
Flying
When this creature enters, you get {E}{E}{E} (three energy counters).
Whenever this creature attacks, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on it.

## Ambassador Oak
{3}{G} — Creature — Treefolk Warrior — 3/3 — common
When this creature enters, create a 1/1 green Elf Warrior creature token.

## Common Cause
{2}{W} — Enchantment — rare
Nonartifact creatures get +2/+2 as long as they all share a color.

## Zephyr Charge
{1}{U} — Enchantment — common
{1}{U}: Target creature gains flying until end of turn.

## Fasting
{W} — Enchantment — uncommon
At the beginning of your upkeep, put a hunger counter on this enchantment. Then destroy this enchantment if it has five or more hunger counters on it.
If you would begin your draw step, you may skip that step instead. If you do, you gain 2 life.
When you draw a card, destroy this enchantment.

## Rinoa, Angel Wing
{2}{W} — Legendary Creature — Human Rebel Warlock — 2/4 — rare
At the beginning of combat on your turn, creatures you control with flying get +1/+1 and gain vigilance until end of turn.
Whenever one or more attacking creatures you control die, you may return one of them to the battlefield tapped under its owner's control with a flying counter on it. Do this only once each turn.

## Redtooth Vanguard
{1}{G} — Creature — Elf Warrior — 3/1 — uncommon
Trample
Whenever an enchantment you control enters, you may pay {2}. If you do, return this card from your graveyard to your hand.

## Scrounge for Eternity
{2}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Return target creature or Spacecraft card with mana value 5 or less from your graveyard to the battlefield. Then create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Flexible Waterbender
{3}{U} — Creature — Human Warrior Ally — 2/5 — common
Vigilance
Waterbend {3}: This creature has base power and toughness 5/2 until end of turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Blade Historian
{R/W}{R/W}{R/W}{R/W} — Creature — Human Cleric — 2/3 — rare
Attacking creatures you control have double strike.

## Cadric, Soul Kindler
{2}{R}{W} — Legendary Creature — Dwarf Wizard — 4/3 — rare
The "legend rule" doesn't apply to tokens you control.
Whenever another nontoken legendary permanent you control enters, you may pay {1}. If you do, create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.

## Dark Knight's Greatsword
{2}{B} — Artifact — Equipment — uncommon
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +3/+0 and is a Knight in addition to its other types.
Chaosbringer — Equip—Pay 3 life. Activate only once each turn.

## Arrogant Poet
{1}{B} — Creature — Human Warlock — 2/1 — common
Whenever this creature attacks, you may pay 2 life. If you do, it gains flying until end of turn.

## Simulacrum
{1}{B} — Instant — uncommon
You gain life equal to the damage dealt to you this turn. Simulacrum deals damage to target creature you control equal to the damage dealt to you this turn.

## Pianna, Nomad Captain
{1}{W}{W} — Legendary Creature — Human Nomad — 2/2 — uncommon
Whenever Pianna attacks, attacking creatures get +1/+1 until end of turn.

## Stalking Vengeance
{5}{R}{R} — Creature — Avatar — 5/5 — uncommon
Haste
Whenever another creature you control dies, it deals damage equal to its power to target player or planeswalker.

## Demonic Collusion
{3}{B}{B} — Sorcery — rare
Buyback—Discard two cards. (You may discard two cards in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Search your library for a card, put that card into your hand, then shuffle.

## Celebrity Fencer
{3}{W} — Creature — Elf Druid — 3/2 — common
Alliance — Whenever another creature you control enters, put a +1/+1 counter on this creature.

## Branded Brawlers
{R} — Creature — Human Soldier — 2/2 — common
This creature can't attack if defending player controls an untapped land.
This creature can't block if you control an untapped land.

## Lonis, Genetics Expert
{1}{G/U}{G/U} — Legendary Creature — Snake Elf Detective — 1/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on Lonis, investigate that many times.
Whenever you sacrifice a Clue, put a +1/+1 counter on another target creature you control.

## Sokenzan Spellblade
{4}{R} — Creature — Ogre Samurai Shaman — 2/3 — common
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{1}{R}: This creature gets +X/+0 until end of turn, where X is the number of cards in your hand.

## Grinning Totem
{4} — Artifact — special
{2}, {T}, Sacrifice this artifact: Search target opponent's library for a card and exile it. Then that player shuffles. Until the beginning of your next upkeep, you may play that card. At the beginning of your next upkeep, if you haven't played it, put it into its owner's graveyard.

## Graveyard Marshal
{B}{B} — Creature — Zombie Soldier — 3/2 — rare
{2}{B}, Exile a creature card from your graveyard: Create a tapped 2/2 black Zombie creature token.

## Dark Sphere
{0} — Artifact — uncommon
{T}, Sacrifice this artifact: The next time a source of your choice would deal damage to you this turn, prevent half that damage, rounded down.

## Retriever Phoenix
{3}{R} — Creature — Phoenix — 2/2 — rare
Flying, haste
When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

## Wolfbitten Captive // Krallenhorde Killer
{G} — Creature — Human Werewolf // Creature — Werewolf — 1/1 — rare
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // {3}{G}: This creature gets +4/+4 until end of turn. Activate only once each turn.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Vessel of Ephemera
{1}{W} — Enchantment — common
{2}{W}, Sacrifice this enchantment: Create two 1/1 white Spirit creature tokens with flying.

## Moldgraf Millipede
{4}{G} — Creature — Insect Horror — 2/2 — common
When this creature enters, mill three cards, then put a +1/+1 counter on this creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

## Horizon Seeker
{2}{G} — Creature — Human Warrior — 3/2 — common
Boast — {1}{G}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle. (Activate only if this creature attacked this turn and only once each turn.)

## Cleansing Screech
{4}{R} — Sorcery — common
Cleansing Screech deals 4 damage to any target.

## Water Tribe Captain
{2}{W} — Creature — Human Soldier Ally — 3/3 — common
{5}: Creatures you control get +1/+1 until end of turn.

## Eerie Interference
{2}{W} — Instant — uncommon
Prevent all damage that would be dealt to you and creatures you control this turn by creatures.

## Convolute
{2}{U} — Instant — common
Counter target spell unless its controller pays {4}.

## Guild Globe
{2} — Artifact — common
When this artifact enters, draw a card.
{2}, {T}, Sacrifice this artifact: Add two mana of different colors.

## Ekthi, Contaminator Priest
{3}{W} — Legendary Creature — Phyrexian Cleric — 3/3 — rare
Other Phyrexians you control get +1/+1.
Each Equipment you control has living weapon. (Whenever an Equipment you control enters, create a 0/0 black Phyrexian Germ creature token, then attach that Equipment to it.)

## Cold Storage
{4} — Artifact — rare
{3}: Exile target creature you control.
Sacrifice this artifact: Return each creature card exiled with this artifact to the battlefield under your control.

## Stickytongue Sentinel
{2}{G} — Creature — Frog Warrior — 3/3 — common
Reach
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Unbounded Potential
{1}{W} — Instant — common
Choose one —
• Put a +1/+1 counter on each of up to two target creatures.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Entwine {3}{W} (Choose both if you pay the entwine cost.)

## The Wasp, Winsome Avenger
{1}{U} — Legendary Creature — Human Hero — 2/1 — rare
Flash
Flying
When The Wasp enters, target Hero gains hexproof until end of turn.
Whenever The Wasp attacks, tap target creature defending player controls.

## Polluted Dead
{4}{B} — Creature — Zombie — 3/3 — common
When this creature dies, destroy target land.

## Courier's Briefcase
{1}{G} — Artifact — Treasure — uncommon
When this artifact enters, create a 1/1 green and white Citizen creature token.
{T}, Sacrifice this artifact: Add one mana of any color.
{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Draw three cards.

## Soul's Might
{4}{G} — Sorcery — common
Put X +1/+1 counters on target creature, where X is that creature's power.

## Lichenthrope
{3}{G}{G} — Creature — Plant Fungus — 5/5 — rare
If damage would be dealt to this creature, put that many -1/-1 counters on it instead.
At the beginning of your upkeep, remove a -1/-1 counter from this creature.

## Wasteland Viper
{G} — Creature — Snake — 1/2 — uncommon
Deathtouch
Bloodrush — {G}, Discard this card: Target attacking creature gets +1/+2 and gains deathtouch until end of turn.

## Ravenous Giant
{2}{R}{R} — Creature — Giant — 5/5 — uncommon
At the beginning of your upkeep, this creature deals 1 damage to you.

## Gwen Stacy // Ghost-Spider
{1}{R} — Legendary Creature — Human Performer Hero // Legendary Creature — Spider Human Hero — 2/1 — mythic
When Gwen Stacy enters, exile the top card of your library. You may play that card for as long as you control this creature.
{2}{U}{R}{W}: Transform Gwen Stacy. Activate only as a sorcery. // Flying, vigilance, haste
Whenever you play a land from exile or cast a spell from exile, put a +1/+1 counter on Ghost-Spider.
Remove two counters from Ghost-Spider: Exile the top card of your library. You may play that card this turn.

## Elvish Branchbender
{2}{G} — Creature — Elf Druid — 2/2 — common
{T}: Until end of turn, target Forest becomes an X/X Treefolk creature in addition to its other types, where X is the number of Elves you control.

## Alex Wilder, Runaway
{1}{R} — Legendary Creature — Human Hero Villain — 1/3 — uncommon
Whenever Alex Wilder or another creature you control enters, if you cast it from anywhere other than your hand, it gets +2/+0 and gains haste until end of turn.
Escape—{2}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Mind Carver
{B} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+0. It gets +3/+1 instead as long as an opponent has eight or more cards in their graveyard.
Equip {2}{B}

## Wild Dogs
{G} — Creature — Dog — 2/1 — common
At the beginning of your upkeep, if a player has more life than each other player, the player with the most life gains control of this creature.
Cycling {2} ({2}, Discard this card: Draw a card.)

## King Harald's Revenge
{2}{G} — Sorcery — common
Until end of turn, target creature gets +1/+1 for each creature you control and gains trample. It must be blocked this turn if able.

## Kavu Mauler
{4}{G}{G} — Creature — Kavu — 4/4 — rare
Trample
Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Kavu.

## Kefnet the Mindful
{2}{U} — Legendary Creature — God — 5/5 — mythic
Flying, indestructible
Kefnet can't attack or block unless you have seven or more cards in hand.
{3}{U}: Draw a card, then you may return a land you control to its owner's hand.

## Inscription of Abundance
{1}{G} — Instant — rare
Kicker {2}{G}
Choose one. If this spell was kicked, choose any number instead.
• Put two +1/+1 counters on target creature.
• Target player gains X life, where X is the greatest power among creatures they control.
• Target creature you control fights target creature you don't control.

## An Offer You Can't Refuse
{U} — Instant — uncommon
Counter target noncreature spell. Its controller creates two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Senate Griffin
{2}{W/U}{W/U} — Creature — Griffin — 3/2 — common
Flying
When this creature enters, scry 1.

## Soul of the Harvest
{4}{G}{G} — Creature — Elemental — 6/6 — rare
Trample
Whenever another nontoken creature you control enters, you may draw a card.

## Barrin's Spite
{2}{U}{B} — Sorcery — rare
Choose two target creatures controlled by the same player. Their controller chooses and sacrifices one of them. Return the other to its owner's hand.

## Diseased Vermin
{2}{B} — Creature — Rat — 1/1 — uncommon
Whenever this creature deals combat damage to a player, put an infection counter on it.
At the beginning of your upkeep, this creature deals X damage to target opponent previously dealt damage by it, where X is the number of infection counters on it.

## Protect // Serve
{2}{W} // {1}{U} — Instant // Instant — uncommon
Target creature gets +2/+4 until end of turn.
Fuse (You may cast one or both halves of this card from your hand.) // Target creature gets -6/-0 until end of turn.
Fuse (You may cast one or both halves of this card from your hand.)

## Homarid
{2}{U} — Creature — Homarid — 2/2 — common
This creature enters with a tide counter on it.
At the beginning of your upkeep, put a tide counter on this creature.
As long as there is exactly one tide counter on this creature, it gets -1/-1.
As long as there are exactly three tide counters on this creature, it gets +1/+1.
Whenever there are four or more tide counters on this creature, remove all tide counters from it.

## Cradle of the Accursed
(no cost) — Land — Desert — common
{T}: Add {C}.
{3}, {T}, Sacrifice this land: Create a 2/2 black Zombie creature token. Activate only as a sorcery.

## Cryptic Cruiser
{3}{U} — Creature — Eldrazi Processor — 3/3 — uncommon
Devoid (This card has no color.)
{2}{U}, Put a card an opponent owns from exile into that player's graveyard: Tap target creature.

## Phyrexian Pegasus
{2}{W} — Creature — Phyrexian Pegasus — 2/2 — common
Flying
Whenever this creature attacks, another target attacking creature without flying gains flying until end of turn.

## Defy Death
{3}{W}{W} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. If it's an Angel, put two +1/+1 counters on it.

## Borborygmos
{3}{R}{R}{G}{G} — Legendary Creature — Cyclops — 6/7 — rare
Trample
Whenever Borborygmos deals combat damage to a player, put a +1/+1 counter on each creature you control.

## Armament of Nyx
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has double strike as long as it's an enchantment. Otherwise, prevent all damage that would be dealt by enchanted creature. (A creature with double strike deals both first-strike and regular combat damage.)

## Whispering Specter
{1}{B}{B} — Creature — Phyrexian Specter — 1/1 — uncommon
Flying
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, that player discards a card for each poison counter they have.

## Gift of Immortality
{2}{W} — Enchantment — Aura — rare
Enchant creature
When enchanted creature dies, return that card to the battlefield under its owner's control. Return this card to the battlefield attached to that creature at the beginning of the next end step.

## Ledger Shredder
{1}{U} — Creature — Bird Advisor — 1/3 — rare
Flying
Whenever a player casts their second spell each turn, this creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Convert to Slime
{3}{B}{G} — Sorcery — rare
Destroy up to one target artifact, up to one target creature, and up to one target enchantment.
Delirium — Then if there are four or more card types among cards in your graveyard, create an X/X green Ooze creature token, where X is the total mana value of permanents destroyed this way.

## Origin of Captain America
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Put a +1/+1 counter on target creature you control. It gains first strike and vigilance until end of turn.
II — Create a colorless Equipment artifact token named Sturdy Shield with "Equipped creature gets +1/+2" and equip {2}.
III — Tap up to one target creature and put a stun counter on it.

## Godhead of Awe
{W/U}{W/U}{W/U}{W/U}{W/U} — Creature — Spirit Avatar — 4/4 — rare
Flying
Other creatures have base power and toughness 1/1.

## Raiding Schemes
{3}{R}{G} — Enchantment — rare
Each noncreature spell you cast has conspire. (As you cast a noncreature spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy. A copy of a permanent spell becomes a token.)

## Mass Hysteria
{R} — Enchantment — rare
All creatures have haste.

## Disciple of Caelus Nin
{4}{W} — Creature — Human Wizard — 3/4 — rare
When this creature enters, starting with you, each player chooses up to five permanents they control. All permanents other than this creature that weren't chosen this way phase out.
Permanents can't phase in.

## Soul of Theros
{4}{W}{W} — Creature — Avatar — 6/6 — mythic
Vigilance
{4}{W}{W}: Creatures you control get +2/+2 and gain first strike and lifelink until end of turn.
{4}{W}{W}, Exile this card from your graveyard: Creatures you control get +2/+2 and gain first strike and lifelink until end of turn.

## Skyshroud Archer
{G} — Creature — Elf Archer — 1/1 — common
{T}: Target creature with flying gets -1/-1 until end of turn.

## Howlpack Piper // Wildsong Howler
{3}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — rare
This spell can't be countered.
{1}{G}, {T}: You may put a creature card from your hand onto the battlefield. If it's a Wolf or Werewolf, untap this creature. Activate only as a sorcery.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or transforms into Wildsong Howler, look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Fated Return
{4}{B}{B}{B} — Instant — rare
Put target creature card from a graveyard onto the battlefield under your control. It gains indestructible. If it's your turn, scry 2.

## Curse of Unbinding
{6}{U} — Enchantment — Aura Curse — rare
Enchant player
At the beginning of enchanted player's upkeep, that player reveals cards from the top of their library until they reveal a creature card. Put that card onto the battlefield under your control. That player puts the rest of the revealed cards into their graveyard.

## Wurmquake
{4}{G}{G} — Sorcery — rare
Corrupted — Create an X/X green Phyrexian Wurm creature token with trample and toxic 1, where X is the amount of mana spent to cast this spell. Then for each opponent with three or more poison counters, you create another one of those tokens.
Flashback {8}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Saavik, Stoic Student
{4}{W} — Legendary Creature — Vulcan Advisor — 2/2 — uncommon
Flash
Federation — When Saavik enters, she deals X damage to target attacking or blocking creature an opponent controls, where X is the number of creature types among non-Borg creatures you control.

## The Belligerent
{2}{U}{R} — Legendary Artifact — Vehicle — 5/5 — rare
Whenever The Belligerent attacks, create a Treasure token. Until end of turn, you may look at the top card of your library any time, and you may play lands and cast spells from the top of your library.
Crew 3

## Ringsight
{1}{U}{B} — Sorcery — uncommon
The Ring tempts you. Search your library for a card that shares a color with a legendary creature you control, reveal it, put it into your hand, then shuffle.

## Amzu, Swarm's Hunger
{3}{B}{G} — Legendary Creature — Insect Shaman — 3/3 — rare
Flying, menace
Other Insects you control have menace.
Whenever one or more cards leave your graveyard, you may create a 1/1 black and green Insect creature token, then put a number of +1/+1 counters on it equal to the greatest mana value among those cards. Do this only once each turn.

## Brass Gnat
{1} — Artifact Creature — Insect — 1/1 — common
Flying
This creature doesn't untap during your untap step.
At the beginning of your upkeep, you may pay {1}. If you do, untap this creature.

## Emet-Selch, Unsundered // Hades, Sorcerer of Eld
{1}{U}{B} — Legendary Creature — Elder Wizard // Legendary Creature — Avatar — 2/4 — mythic
Vigilance
Whenever Emet-Selch enters or attacks, draw a card, then discard a card.
At the beginning of your upkeep, if there are fourteen or more cards in your graveyard, you may transform Emet-Selch. // Vigilance
Echo of the Lost — During your turn, you may play cards from your graveyard.
If a card or token would be put into your graveyard from anywhere, exile it instead.

## Graceful Antelope
{2}{W}{W} — Creature — Antelope — 1/4 — rare
Plainswalk (This creature can't be blocked as long as defending player controls a Plains.)
Whenever this creature deals combat damage to a player, you may have target land become a Plains until this creature leaves the battlefield.

## Sadistic Shell Game
{4}{B} — Sorcery — rare
Starting with the next opponent in turn order, each player chooses a creature you don't control. Destroy the chosen creatures.

## Mechanized Ninja Cavalry
{1}{R/W} — Artifact Creature — Robot Ninja — 1/1 — common
When this creature enters, create a 1/1 colorless Robot artifact creature token.

## Malach of the Dawn
{2}{W}{W} — Creature — Angel — 2/4 — uncommon
Flying
{W}{W}{W}: Regenerate this creature.

## Parapet Thrasher
{2}{R}{R} — Creature — Dragon — 4/3 — rare
Flying
Whenever one or more Dragons you control deal combat damage to an opponent, choose one that hasn't been chosen this turn —
• Destroy target artifact that opponent controls.
• This creature deals 4 damage to each other opponent.
• Exile the top card of your library. You may play it this turn.

## Doom Blade
{1}{B} — Instant — uncommon
Destroy target nonblack creature.

## Sarinth Steelseeker
{1}{G} — Creature — Human Artificer Scout — 1/2 — uncommon
Whenever an artifact you control enters, look at the top card of your library. If it's a land card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

## Feat of Resistance
{1}{W} — Instant — common
Put a +1/+1 counter on target creature you control. It gains protection from the color of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that color.)
