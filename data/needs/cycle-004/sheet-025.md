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

## Ruin Ghost
{1}{W} — Creature — Spirit — 1/1 — uncommon
{W}, {T}: Exile target land you control, then return it to the battlefield under your control.

## Ceti Eel
{3}{B} — Creature — Worm — 2/2 — common
When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

## Genju of the Fens
{B} — Enchantment — Aura — uncommon
Enchant Swamp
{2}: Until end of turn, enchanted Swamp becomes a 2/2 black Spirit creature with "{B}: This creature gets +1/+1 until end of turn." It's still a land.
When enchanted Swamp is put into a graveyard, you may return this card from your graveyard to your hand.

## Cadira, Caller of the Small
{1}{G}{W} — Legendary Creature — Orc Ranger — 3/3 — uncommon
Trample
Whenever Cadira deals combat damage to a player, for each token you control, create a 1/1 white Rabbit creature token.

## Seal Away
{1}{W} — Enchantment — uncommon
Flash
When this enchantment enters, exile target tapped creature an opponent controls until this enchantment leaves the battlefield.

## Death by Dragons
{4}{R}{R} — Sorcery — uncommon
Each player other than target player creates a 5/5 red Dragon creature token with flying.

## The Ooze
{2} — Legendary Artifact — rare
Whenever a creature you control with a +1/+1 counter on it leaves the battlefield, create a Mutagen token for each +1/+1 counter on it. (A Mutagen token is an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
{T}: Exile target card from a graveyard. Create a Mutagen token.

## Thunderwolf Cavalry
{4}{W} — Creature — Astartes Warrior — 4/4 — uncommon
First strike
Crushing Teeth — Whenever this creature deals combat damage to a player, put a +1/+1 counter on each other creature you control.

## Rattlechains
{1}{U} — Creature — Spirit — 2/1 — rare
Flash
Flying
When this creature enters, target Spirit gains hexproof until end of turn.
You may cast Spirit spells as though they had flash.

## Uchuulon
{3}{B} — Creature — Crab Ooze Horror — */4 — rare
Uchuulon's power is equal to the number of Crabs, Oozes, and/or Horrors you control.
Horrific Symbiosis — At the beginning of your end step, exile up to one target creature card from an opponent's graveyard. If you do, create a token that's a copy of this creature.

## Due Respect
{1}{W} — Instant — uncommon
Permanents enter tapped this turn.
Draw a card.

## Holistic Wisdom
{1}{G}{G} — Enchantment — rare
{2}, Exile a card from your hand: Return target card from your graveyard to your hand if it shares a card type with the card exiled this way. (Artifact, battle, creature, enchantment, kindred, instant, land, planeswalker, and sorcery are card types.)

## Oakenform
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3.

## Sturmgeist
{3}{U}{U} — Creature — Spirit — */* — rare
Flying
Sturmgeist's power and toughness are each equal to the number of cards in your hand.
Whenever this creature deals combat damage to a player, draw a card.

## Firemane Avenger
{2}{R}{W} — Creature — Angel — 3/3 — rare
Flying
Battalion — Whenever this creature and at least two other creatures attack, this creature deals 3 damage to any target and you gain 3 life.

## Sloppity Bilepiper
{3}{B} — Creature — Demon — 3/3 — rare
Jolly Gutpipes — {2}, {T}, Sacrifice a creature: The next creature spell you cast this turn has cascade. (When you next cast a creature spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Paranoid Delusions
{U}{B} — Sorcery — common
Target player mills three cards.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Shields of Velis Vel
{W} — Kindred Instant — Shapeshifter — common
Changeling (This card is every creature type.)
Creatures target player controls get +0/+1 and gain all creature types until end of turn.

## Tempest of Light
{2}{W} — Instant — uncommon
Destroy all enchantments.

## Swordsworn Cavalier
{1}{W} — Creature — Human Knight — 3/1 — common
This creature has first strike as long as another Knight entered the battlefield under your control this turn.

## Prologue to Phyresis
{1}{U} — Instant — common
Each opponent gets a poison counter.
Draw a card.

## Enigma Thief
{5}{U}{U} — Creature — Sphinx Rogue — 5/5 — rare
Prowl {3}{U} (You may cast this spell for its prowl cost if you dealt combat damage to a player this turn with a Sphinx or Rogue.)
Flying
When this creature enters, for each opponent, return up to one target nonland permanent that player controls to its owner's hand.

## Morselhoarder
{4}{R/G}{R/G} — Creature — Elemental — 6/4 — common
This creature enters with two -1/-1 counters on it.
Remove a -1/-1 counter from this creature: Add one mana of any color.

## Rush of Knowledge
{4}{U} — Sorcery — uncommon
Draw cards equal to the greatest mana value among permanents you control.

## Braidwood Cup
{3} — Artifact — uncommon
{T}: You gain 1 life.

## Timid Shieldbearer
{1}{W} — Creature — Kithkin Soldier — 2/2 — common
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Gravpack Monoist
{2}{B} — Creature — Human Scout — 2/1 — common
Flying
When this creature dies, create a tapped 2/2 colorless Robot artifact creature token.

## Tuktuk Rubblefort
{2}{R} — Creature — Wall — 0/3 — common
Defender, reach
Creatures you control have haste.

## Advanced Stitchwing
{3}{U}{U} — Creature — Zombie Horror — 3/4 — common
Flying
{2}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

## Pixie Guide
{1}{U} — Creature — Faerie — 1/3 — common
Flying
Grant an Advantage — If you would roll one or more dice, instead roll that many dice plus one and ignore the lowest roll.

## Merfolk Mistbinder
{G}{U} — Creature — Merfolk Shaman — 2/2 — uncommon
Other Merfolk you control get +1/+1.

## Fireblade Artist
{B}{R} — Creature — Human Shaman — 2/2 — common
Haste
At the beginning of your upkeep, you may sacrifice a creature. When you do, this creature deals 2 damage to target opponent or planeswalker.

## Witchbane Orb
{4} — Artifact — rare
When this artifact enters, destroy all Curses attached to you.
You have hexproof. (You can't be the target of spells or abilities your opponents control, including Aura spells.)

## Indrik Stomphowler
{4}{G} — Creature — Beast — 4/4 — uncommon
When this creature enters, destroy target artifact or enchantment.

## Okaun, Eye of Chaos
{4}{R} — Legendary Creature — Cyclops Berserker — 3/3 — rare
Partner with Zndrsplt, Eye of Wisdom (When this creature enters, target player may put Zndrsplt into their hand from their library, then shuffle.)
At the beginning of combat on your turn, flip a coin until you lose a flip.
Whenever a player wins a coin flip, double Okaun's power and toughness until end of turn.

## Roar of the Wurm
{6}{G} — Sorcery — uncommon
Create a 6/6 green Wurm creature token.
Flashback {3}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Diamond Faerie
{2}{G}{W}{U} — Snow Creature — Faerie — 3/3 — rare
Flying
{1}{S}: Snow creatures you control get +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

## Corpse Harvester
{3}{B}{B} — Creature — Zombie Wizard — 3/3 — uncommon
{1}{B}, {T}, Sacrifice a creature: Search your library for a Zombie card and a Swamp card, reveal them, put them into your hand, then shuffle.

## Skull Rend
{3}{B}{R} — Sorcery — common
Skull Rend deals 2 damage to each opponent. Those players each discard two cards at random.

## Tajuru Archer
{2}{G} — Creature — Elf Archer Ally — 1/2 — uncommon
Whenever this creature or another Ally you control enters, you may have this creature deal damage to target creature with flying equal to the number of Allies you control.

## Coastal Bulwark
{2} — Artifact Creature — Wall — 1/3 — common
Defender
This creature gets +2/+0 as long as you control an Island.
{2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Barret, Avalanche Leader
{2}{R}{G} — Legendary Creature — Human Rebel — 4/4 — rare
Reach
Avalanche! — Whenever an Equipment you control enters, create a 2/2 red Rebel creature token.
At the beginning of combat on your turn, attach up to one target Equipment you control to target Rebel you control.

## Portal Manipulator
{2}{W/U}{W/U} — Creature — Human Wizard — 3/2 — uncommon
Flash
When this creature enters during the declare attackers step, choose target player and any number of target attacking creatures their opponents control. Those creatures are now attacking that player.

## Minotaur Skullcleaver
{2}{R} — Creature — Minotaur Berserker — 2/2 — common
Haste
When this creature enters, it gets +2/+0 until end of turn.

## Stampeding Wildebeests
{2}{G}{G} — Creature — Antelope Beast — 5/4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
At the beginning of your upkeep, return a green creature you control to its owner's hand.

## Mimeofacture
{3}{U} — Sorcery — rare
Replicate {3}{U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Choose target permanent an opponent controls. Search that player's library for a card with the same name and put it onto the battlefield under your control. Then that player shuffles.

## Cemetery Reaper
{1}{B}{B} — Creature — Zombie — 2/2 — rare
Other Zombie creatures you control get +1/+1.
{2}{B}, {T}: Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

## Fountain of Youth
{0} — Artifact — uncommon
{2}, {T}: You gain 1 life.

## On the Job
{2}{W}{W} — Instant — common
Creatures you control get +2/+1 until end of turn. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Goblin Raider
{1}{R} — Creature — Goblin Warrior — 2/2 — common
This creature can't block.

## Liquimetal Coating
{2} — Artifact — uncommon
{T}: Target permanent becomes an artifact in addition to its other types until end of turn.

## Doom Whisperer
{3}{B}{B} — Creature — Nightmare Demon — 6/6 — mythic
Flying, trample
Pay 2 life: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Broodstar
{8}{U}{U} — Creature — Beast — */* — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
Broodstar's power and toughness are each equal to the number of artifacts you control.

## Furtive Analyst
{2}{U} — Creature — Human Wizard — 1/4 — common
Vigilance
{2}, {T}: Draw a card, then discard a card.

## Burning-Eye Zubera
{2}{R}{R} — Creature — Zubera Spirit — 3/3 — uncommon
When this creature dies, if 4 or more damage was dealt to it this turn, this creature deals 3 damage to any target.

## Maralen of the Mornsong
{1}{B}{B} — Legendary Creature — Elf Wizard — 2/3 — rare
Players can't draw cards.
At the beginning of each player's draw step, that player loses 3 life, searches their library for a card, puts it into their hand, then shuffles.

## Adaptive Training Post
{2}{U} — Artifact — rare
Whenever you cast an instant or sorcery spell, if this artifact has fewer than three charge counters on it, put a charge counter on it.
Remove three charge counters from this artifact: When you next cast an instant or sorcery spell this turn, copy it and you may choose new targets for the copy.

## Rescue Skiff
{5}{W} — Artifact — Spacecraft — 5/6 — uncommon
When this Spacecraft enters, return target creature or enchantment card from your graveyard to the battlefield.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
10+ | Flying

## Blex, Vexing Pest // Search for Blex
{2}{G} — Legendary Creature — Pest // Sorcery — 3/2 — mythic
Other Pests, Bats, Insects, Snakes, and Spiders you control get +1/+1.
When Blex dies, you gain 4 life. // Look at the top five cards of your library. You may put any number of them into your hand and the rest into your graveyard. You lose 3 life for each card you put into your hand this way.

## Dauntless Scrapbot
{3} — Artifact Creature — Robot — 3/1 — uncommon
When this creature enters, exile each opponent's graveyard. Create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Wizard Replica
{3} — Artifact Creature — Wizard — 1/3 — common
Flying
{U}, Sacrifice this creature: Counter target spell unless its controller pays {2}.

## Beorn's Hospitality
{1}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control.
{5}{G}{G}: This enchantment becomes a Bear creature in addition to its other types and gains "This creature's power and toughness are each equal to the number of lands you control." (This effect doesn't end.)

## Bitter Revelation
{3}{B} — Sorcery — common
Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

## Thunder Drake
{3}{U} — Creature — Elemental Drake — 2/3 — common
Flying
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

## Molder
{X}{G} — Instant — common
Destroy target artifact or enchantment with mana value X. It can't be regenerated. You gain X life.

## Ghost Lantern // Bind Spirit
{B} // {1}{B} — Artifact — Equipment // Instant — Adventure — uncommon
Whenever a creature you control dies, put a +1/+1 counter on equipped creature.
Equip {1} // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the artifact later from exile.)

## Kill-Zone Acrobat
{2}{B} — Creature — Human Soldier — 3/2 — common
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gains flying until end of turn.

## Owl Familiar
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, draw a card, then discard a card.

## Unlikely Aid
{1}{B} — Instant — common
Target creature gets +2/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Cruel Finality
{2}{B} — Instant — common
Target creature gets -2/-2 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Godsire
{4}{R}{G}{G}{W} — Creature — Beast — 8/8 — mythic
Vigilance
{T}: Create an 8/8 Beast creature token that's red, green, and white.

## Blessed Reincarnation
{3}{U} — Instant — rare
Exile target creature an opponent controls. That player reveals cards from the top of their library until a creature card is revealed. The player puts that card onto the battlefield, then shuffles the rest into their library.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Skirsdag Flayer
{1}{B} — Creature — Human Cleric — 1/1 — uncommon
{3}{B}, {T}, Sacrifice a Human: Destroy target creature.

## Xu-Ifit, Osteoharmonist
{1}{B}{B} — Legendary Creature — Human Wizard — 2/3 — rare
{T}: Return target creature card from your graveyard to the battlefield. It's a Skeleton in addition to its other types and has no abilities. Activate only as a sorcery.

## The Endstone
{7} — Legendary Artifact — mythic
Whenever you play a land or cast a spell, draw a card.
At the beginning of your end step, your life total becomes half your starting life total, rounded up.

## Fire Nation Raider
{3}{R} — Creature — Human Soldier — 4/2 — common
Raid — When this creature enters, if you attacked this turn, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Erica Ortegas, Plucky Pilot
{3}{R} — Legendary Creature — Human Pilot — 3/3 — uncommon
Haste
Whenever Erica Ortegas becomes tapped, you may put a land card from your hand onto the battlefield. If you do, return a land you control to its owner's hand at the beginning of the next end step.

## Firebender Ascension
{1}{R} — Enchantment — rare
When this enchantment enters, create a 2/2 red Soldier creature token with firebending 1.
Whenever a creature you control attacking causes a triggered ability of that creature to trigger, put a quest counter on this enchantment. Then if it has four or more quest counters on it, you may copy that ability. You may choose new targets for the copy.

## Blossoming Defense
{G} — Instant — uncommon
Target creature you control gets +2/+2 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Swell of Courage
{3}{W}{W} — Instant — uncommon
Creatures you control get +2/+2 until end of turn.
Reinforce X—{X}{W}{W} ({X}{W}{W}, Discard this card: Put X +1/+1 counters on target creature.)

## Draconic Muralists
{3}{G} — Creature — Dragon Bard — 4/3 — uncommon
When this creature dies, you may search your library for a Dragon card, reveal it, put it into your hand, then shuffle.

## Leonin Relic-Warder
{W}{W} — Creature — Cat Cleric — 2/2 — uncommon
When this creature enters, you may exile target artifact or enchantment.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## De-evolve
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -4/-0, can't block, and is a Salamander. (It loses all other creature types.)
Threshold — At the beginning of each upkeep, if there are seven or more cards in your graveyard, exile enchanted creature.

## Soul Conduit
{6} — Artifact — rare
{6}, {T}: Two target players exchange life totals.

## Tidepool Turtle
{3}{U} — Creature — Turtle — 2/5 — common
{2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Juniper Order Rootweaver
{1}{W} — Creature — Human Druid — 2/2 — common
Kicker {G} (You may pay an additional {G} as you cast this spell.)
When this creature enters, if it was kicked, put a +1/+1 counter on target creature you control.

## Perplexing Chimera
{4}{U} — Enchantment Creature — Chimera — 3/3 — rare
Whenever an opponent casts a spell, you may exchange control of this creature and that spell. If you do, you may choose new targets for the spell. (If the spell becomes a permanent, you control that permanent.)

## Misty Rainforest
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Forest or Island card, put it onto the battlefield, then shuffle.

## Kindly Ancestor // Ancestor's Embrace
{2}{W} — Creature — Spirit // Enchantment — Aura — 2/3 — common
Lifelink
Disturb {1}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has lifelink.
If Ancestor's Embrace would be put into a graveyard from anywhere, exile it instead.

## Auditore Ambush
{2}{U}{B} — Sorcery — rare
Choose one or both —
• Return target creature to its owner's hand.
• Target player searches their library and/or graveyard for a card named Ezio, Blade of Vengeance, reveals it, and puts it into their hand. If they search their library this way, they shuffle.

## Dross Skullbomb
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card.
{2}{B}, Sacrifice this artifact: Return target creature card from your graveyard to your hand. Draw a card. Activate only as a sorcery.

## Alhammarret's Archive
{5} — Legendary Artifact — mythic
If you would gain life, you gain twice that much life instead.
If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.

## Yavimaya Enchantress
{2}{G} — Creature — Human Druid — 2/2 — common
This creature gets +1/+1 for each enchantment on the battlefield.

## Pious Interdiction
{3}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, you gain 2 life.
Enchanted creature can't attack or block.

## Subjugate the Hobbits
{5}{U}{U} — Sorcery — rare
Gain control of each noncommander creature with mana value 3 or less.

## Keruga, the Macrosage
{3}{G/U}{G/U} — Legendary Creature — Dinosaur Hippo — 5/4 — rare
Companion — Your starting deck contains only cards with mana value 3 or greater and land cards. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
When Keruga enters, draw a card for each other permanent you control with mana value 3 or greater.

## Kaalia, Zenith Seeker
{R}{W}{B} — Legendary Creature — Human Cleric — 3/3 — mythic
Flying, vigilance
When Kaalia enters, look at the top six cards of your library. You may reveal an Angel card, a Demon card, and/or a Dragon card from among them and put them into your hand. Put the rest on the bottom of your library in a random order.

## Winding Constrictor
{B}{G} — Creature — Snake — 2/3 — uncommon
If one or more counters would be put on an artifact or creature you control, that many plus one of each of those kinds of counters are put on that permanent instead.
If you would get one or more counters, you get that many plus one of each of those kinds of counters instead.

## Wojek Embermage
{3}{R} — Creature — Human Wizard — 1/2 — uncommon
Radiance — {T}: This creature deals 1 damage to target creature and each other creature that shares a color with it.

## Curzon Dax, Bound by Blood
{2}{R}{W} — Legendary Creature — Trill Warrior — 4/3 — rare
Whenever another Klingon or Warrior you control dies, Curzon Dax deals 1 damage to each opponent.
When Curzon Dax dies, you may put a creature card with mana value 3 or less from your hand onto the battlefield.

## Winged Sliver
{1}{U} — Creature — Sliver — 1/1 — common
All Sliver creatures have flying.

## Flame-Kin War Scout
{3}{R} — Creature — Elemental Scout — 2/4 — uncommon
When another creature enters, sacrifice this creature. If you do, this creature deals 4 damage to that creature.

## Sudden Spinnerets
{G} — Instant — common
Target creature gets +1/+3 until end of turn. Put a reach counter on it. Untap it.

## Boreal Griffin
{3}{W}{W} — Snow Creature — Griffin — 3/2 — common
Flying
{S}: This creature gains first strike until end of turn. ({S} can be paid with one mana from a snow source.)

## Elsewhere Flask
{2} — Artifact — common
When this artifact enters, draw a card.
Sacrifice this artifact: Choose a basic land type. Each land you control becomes that type until end of turn.

## Ghouls' Night Out
{3}{B}{B} — Sorcery — rare
For each player, choose a creature card in that player's graveyard. Put those cards onto the battlefield under your control. They're black Zombies in addition to their other colors and types and they gain decayed. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Battle-Rattle Shaman
{3}{R} — Creature — Goblin Shaman — 2/2 — uncommon
At the beginning of combat on your turn, you may have target creature get +2/+0 until end of turn.

## Devout Invocation
{6}{W} — Sorcery — mythic
Tap any number of untapped creatures you control. Create a 4/4 white Angel creature token with flying for each creature tapped this way.

## Phalanx Formation
{2}{W} — Instant — uncommon
Strive — This spell costs {1}{W} more to cast for each target beyond the first.
Any number of target creatures each gain double strike until end of turn. (They deal both first-strike and regular combat damage.)

## Warfire Javelineer
{3}{R} — Creature — Minotaur Warrior — 2/3 — uncommon
When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of instant and sorcery cards in your graveyard.

## Cover of Darkness
{1}{B} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures of the chosen type have fear. (They can't be blocked except by artifact creatures and/or black creatures.)

## Robe of Mirrors
{U} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature has shroud. (It can't be the target of spells or abilities.)

## Golgari Grave-Troll
{4}{G} — Creature — Troll Skeleton — 0/0 — rare
This creature enters with a +1/+1 counter on it for each creature card in your graveyard.
{1}, Remove a +1/+1 counter from this creature: Regenerate this creature.
Dredge 6 (If you would draw a card, you may mill six cards instead. If you do, return this card from your graveyard to your hand.)

## Reckless Pangolin
{2}{G} — Creature — Pangolin — 2/2 — common
Whenever this creature attacks, it gets +1/+1 until end of turn.

## Satyr Hedonist
{1}{G} — Creature — Satyr — 2/1 — common
{R}, Sacrifice this creature: Add {R}{R}{R}.

## Raugrin Crystal
{3} — Artifact — uncommon
{T}: Add {U}, {R}, or {W}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Frenzy Sliver
{1}{B} — Creature — Sliver — 1/1 — common
All Sliver creatures have frenzy 1. (Whenever a Sliver attacks and isn't blocked, it gets +1/+0 until end of turn.)

## Luminous Broodmoth
{2}{W}{W} — Creature — Insect — 3/4 — mythic
Flying
Whenever a creature you control without flying dies, return it to the battlefield under its owner's control with a flying counter on it.

## Stonybrook Angler
{1}{U} — Creature — Merfolk Wizard — 1/2 — common
{1}{U}, {T}: You may tap or untap target creature.

## Restless Apparition
{W/B}{W/B}{W/B} — Creature — Spirit — 2/2 — uncommon
{W/B}{W/B}{W/B}: This creature gets +3/+3 until end of turn.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Kirk, Enterprising Captain
{3}{R} — Legendary Creature — Human Officer — 4/3 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Kirk attacks while creatures you control have total power 8 or greater, exile the top card of your library. You may play that card this turn.

## Doc Ock, Sinister Scientist
{4}{U} — Legendary Creature — Human Scientist Villain — 4/5 — common
As long as there are eight or more cards in your graveyard, Doc Ock has base power and toughness 8/8.
As long as you control another Villain, Doc Ock has hexproof. (He can't be the target of spells or abilities your opponents control.)

## Thriss, Nantuko Primus
{5}{G}{G} — Legendary Creature — Insect Druid — 5/5 — rare
{G}, {T}: Target creature gets +5/+5 until end of turn.

## Varis, Silverymoon Ranger
{1}{G}{G} — Legendary Creature — Human Elf Ranger — 3/3 — rare
Reach, ward {1}
Whenever you cast a creature or planeswalker spell, venture into the dungeon. This ability triggers only once each turn. (To venture into the dungeon, enter the first room or advance to the next room.)
Whenever you complete a dungeon, create a 2/2 green Wolf creature token.

## Mine Collapse
{3}{R} — Instant — common
If it's your turn, you may sacrifice a Mountain rather than pay this spell's mana cost.
Mine Collapse deals 5 damage to target creature or planeswalker.

## Phyrexian Battleflies
{B} — Creature — Phyrexian Insect — 0/1 — common
Flying
{B}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

## Veteran Beastrider
{1}{G}{W} — Creature — Human Knight — 3/4 — uncommon
At the beginning of your end step, untap each creature you control.
{2}{G}{W}: Creatures you control get +1/+1 until end of turn.

## Ajani's Influence
{2}{W}{W} — Sorcery — rare
Put two +1/+1 counters on target creature.
Look at the top five cards of your library. You may reveal a white card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Tome of the Guildpact
{5} — Artifact — Book — rare
Whenever you cast a multicolored spell, draw a card.
{T}: Add one mana of any color.

## Barret Wallace
{3}{R} — Legendary Creature — Human Rebel — 4/4 — uncommon
Reach
Whenever Barret Wallace attacks, it deals damage equal to the number of equipped creatures you control to defending player.

## Entangling Trap
{1}{W} — Enchantment — uncommon
Whenever you clash, tap target creature an opponent controls. If you won, that creature doesn't untap during its controller's next untap step. (This ability triggers after the clash ends.)

## Fumulus, the Infestation
{3}{B} — Legendary Creature — Vampire Insect — 2/2 — rare
Flying, deathtouch
Whenever a player sacrifices a nontoken creature, create a 1/1 black Insect creature token with flying.
Whenever an Insect, Leech, Slug, or Worm you control attacks, defending player loses 1 life and you gain 1 life.

## Pia, Aether Ascetic
{2}{G} — Legendary Creature — Human Druid — 2/2 — uncommon
When Pia enters, you may discard a card. If you do, search your library for an enchantment card, reveal it, put it into your hand, then shuffle.

## Felidar Retreat
{3}{W} — Enchantment — rare
Landfall — Whenever a land you control enters, choose one —
• Create a 2/2 white Cat Beast creature token.
• Put a +1/+1 counter on each creature you control. Those creatures gain vigilance until end of turn.

## Old One Eye
{5}{G} — Legendary Creature — Tyranid — 6/6 — rare
Trample
Other creatures you control have trample.
When Old One Eye enters, create a 5/5 green Tyranid creature token.
Fast Healing — At the beginning of your first main phase, you may discard two cards. If you do, return this card from your graveyard to your hand.

## Ebony Fly
{2} — Artifact — uncommon
This artifact enters tapped.
{T}: Add {C}.
{4}: Roll a d6. Until end of turn, you may have this artifact become an X/X Insect artifact creature with flying, where X is the result.
Whenever this artifact attacks, another target attacking creature gains flying until end of turn.

## Thought Harvester
{3}{U} — Creature — Eldrazi Drone — 2/4 — uncommon
Devoid (This card has no color.)
Flying
Whenever you cast a colorless spell, target opponent exiles the top card of their library.

## Ambitious Dragonborn
{3}{G} — Creature — Dragon Barbarian — 0/0 — common
This creature enters with X +1/+1 counters on it, where X is the greatest power among creatures you control and creature cards in your graveyard.

## Venser's Diffusion
{2}{U} — Instant — common
Return target nonland permanent or suspended card to its owner's hand.

## Practiced Offense
{2}{W} — Sorcery — rare
Put a +1/+1 counter on each creature target player controls. Target creature gains your choice of double strike or lifelink until end of turn.
Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Dance of the Skywise
{1}{U} — Instant — uncommon
Until end of turn, target creature you control becomes a blue Dragon Illusion with base power and toughness 4/4, loses all abilities, and gains flying.

## Nagao, Bound by Honor
{3}{W} — Legendary Creature — Human Samurai — 3/3 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
Whenever Nagao attacks, Samurai creatures you control get +1/+1 until end of turn.

## Creeping Peeper
{1}{U} — Creature — Eye — 2/1 — common
{T}: Add {U}. Spend this mana only to cast an enchantment spell, unlock a door, or turn a permanent face up.

## Whitemane Lion
{1}{W} — Creature — Cat — 2/2 — common
Flash
When this creature enters, return a creature you control to its owner's hand.

## Unwilling Ingredient
{B} — Creature — Frog — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
{2}{B}, Exile this card from your graveyard: You draw a card and you lose 1 life.

## Explosive Prodigy
{1}{R} — Creature — Elemental Sorcerer — 1/1 — uncommon
Vivid — When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of colors among permanents you control.

## Zealous Strike
{1}{W} — Instant — common
Target creature gets +2/+2 and gains first strike until end of turn.

## Void Beckoner
{6}{B}{B} — Creature — Nightmare Horror — 8/8 — uncommon
Deathtouch
Cycling {2}{B} ({2}{B}, Discard this card: Draw a card.)
When you cycle this card, put a deathtouch counter on target creature you control.

## Indelicate Healer
{2}{W} — Creature — Klingon Warrior Doctor — 3/3 — rare
Whenever this creature or another Klingon or Warrior you control enters, creatures you control gain lifelink until end of turn.

## Kemba, Kha Regent
{1}{W}{W} — Legendary Creature — Cat Cleric — 2/4 — uncommon
At the beginning of your upkeep, create a 2/2 white Cat creature token for each Equipment attached to Kemba.

## Show of Confidence
{1}{W} — Instant — uncommon
When you cast this spell, copy it for each other instant and sorcery spell you've cast this turn. You may choose new targets for the copies.
Put a +1/+1 counter on target creature. It gains vigilance until end of turn.

## Airdrop Condor
{4}{R} — Creature — Bird — 2/2 — uncommon
Flying
{1}{R}, Sacrifice a Goblin creature: This creature deals damage equal to the sacrificed creature's power to any target.

## Dauntless Veteran
{1}{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Whenever this creature attacks, creatures you control get +1/+1 until end of turn.

## Undercellar Myconid
{2}{G} — Creature — Fungus — 1/2 — common
Whenever this creature enters or dies, create a 1/1 green Saproling creature token.
{T}: Add one mana of any color.

## Thatcher Revolt
{2}{R} — Sorcery — common
Create three 1/1 red Human creature tokens with haste. Sacrifice those tokens at the beginning of the next end step.

## Surgehacker Mech
{4} — Artifact — Vehicle — 5/5 — rare
Menace
When this Vehicle enters, it deals damage equal to twice the number of Vehicles you control to target creature or planeswalker an opponent controls.
Crew 4

## Kraven, Proud Predator
{1}{R}{G} — Legendary Creature — Human Warrior Villain — */4 — uncommon
Vigilance
Top of the Food Chain — Kraven's power is equal to the greatest mana value among permanents you control.

## Vengeful Villagers
{3}{W} — Creature — Human Citizen — 3/3 — uncommon
Whenever this creature attacks, choose target creature an opponent controls. Tap it, then you may sacrifice an artifact or creature. If you do, put a stun counter on the chosen creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Biorhythm
{6}{G}{G} — Sorcery — rare
Each player's life total becomes the number of creatures they control.

## Defy Gravity
{U} — Instant — common
Target creature gains flying until end of turn.
Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kianne, Dean of Substance // Imbraham, Dean of Theory
{2}{G} — Legendary Creature — Elf Druid // Legendary Creature — Bird Wizard — 2/2 — rare
{T}: Exile the top card of your library. If it's a land card, put it into your hand. Otherwise, put a study counter on it.
{4}{G}: Create a 0/0 green and blue Fractal creature token. Put a +1/+1 counter on it for each different mana value among nonland cards you own in exile with study counters on them. // Flying
{X}{U}{U}, {T}: Exile the top X cards of your library and put a study counter on each of them. Then you may put a card you own in exile with a study counter on it into your hand.

## Lukka, Bound to Ruin
{2}{R}{R/G/P}{G} — Legendary Planeswalker — Lukka — mythic
Compleated ({R/G/P} can be paid with {R}, {G}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Add {R}{G}. Spend this mana only to cast creature spells or activate abilities of creatures.
−1: Create a 3/3 green Phyrexian Beast creature token with toxic 1.
−4: Lukka deals X damage divided as you choose among any number of target creatures and/or planeswalkers, where X is the greatest power among creatures you control as you activate this ability.

## Silverflame Squire // On Alert
{1}{W} // {2}{W} — Creature — Human Soldier // Instant — Adventure — 2/1 — common
// Target creature gets +2/+2 until end of turn. Untap it. (Then exile this card. You may cast the creature later from exile.)

## Trumpeting Herd
{2}{G}{G} — Sorcery — common
Create a 3/3 green Elephant creature token.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Circuit Mender
{3} — Artifact Creature — Insect — 2/3 — uncommon
When this creature enters, you gain 2 life.
When this creature leaves the battlefield, draw a card.

## Stromkirk Patrol
{4}{B} — Creature — Vampire Soldier — 4/3 — common
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Bloodsoaked Champion
{B} — Creature — Human Warrior — 2/1 — rare
This creature can't block.
Raid — {1}{B}: Return this card from your graveyard to the battlefield. Activate only if you attacked this turn.

## Titania's Command
{4}{G}{G} — Sorcery — rare
Choose two —
• Exile target player's graveyard. You gain 1 life for each card exiled this way.
• Search your library for up to two land cards, put them onto the battlefield tapped, then shuffle.
• Create two 2/2 green Bear creature tokens.
• Put two +1/+1 counters on each creature you control.

## Noble Ox
{3}{W} — Creature — Noble Ox — 2/4 — rare
Flash
When Noble Ox enters the battlefield, all unblocked creatures attacking you become blocked by Noble Ox.
Noble Ox can block any number of creatures.

## Terror of Towashi
{2}{B}{B} — Creature — Phyrexian Ogre — 4/3 — rare
Deathtouch
Whenever this creature attacks, you may pay {3}{B}. When you do, return target creature card from your graveyard to the battlefield. It's a Phyrexian in addition to its other types.

## Cryptolith Rite
{1}{G} — Enchantment — rare
Creatures you control have "{T}: Add one mana of any color."

## Rimrock Knight // Boulder Rush
{1}{R} // {R} — Creature — Dwarf Knight // Instant — Adventure — 3/1 — common
This creature can't block. // Target creature gets +2/+0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Gimli's Fury
{1}{R} — Instant — common
Target creature gets +3/+2 until end of turn. If it's legendary, it also gains trample until end of turn.

## Wrench
{W} — Artifact — Clue Equipment — uncommon
Equipped creature gets +1/+1 and has vigilance and "{3}, {T}: Tap target creature."
{2}, Sacrifice this Equipment: Draw a card.
Equip {2}

## Famished Ghoul
{3}{B} — Creature — Zombie — 3/2 — uncommon
{1}{B}, Sacrifice this creature: Exile up to two target cards from a single graveyard.

## Nath of the Gilt-Leaf
{3}{B}{G} — Legendary Creature — Elf Warrior — 4/4 — rare
At the beginning of your upkeep, you may have target opponent discard a card at random.
Whenever an opponent discards a card, you may create a 1/1 green Elf Warrior creature token.

## Lost to Legend
{W}{W} — Instant — uncommon
Put target nonland historic permanent into its owner's library fourth from the top. (Artifacts, legendaries, and Sagas are historic.)

## Depose // Deploy
{1}{W/U} // {2}{W}{U} — Instant // Instant — uncommon
Tap target creature.
Draw a card. // Create two 1/1 colorless Thopter artifact creature tokens with flying, then you gain 1 life for each creature you control.

## Grim Roustabout
{1}{B} — Creature — Skeleton Warrior — 1/1 — common
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
{1}{B}: Regenerate this creature.

## Blood-Cursed Knight
{1}{W}{B} — Creature — Vampire Knight — 3/2 — uncommon
As long as you control an enchantment, this creature gets +1/+1 and has lifelink. (Damage dealt by this creature also causes you to gain that much life.)

## Spelltithe Enforcer
{3}{W}{W} — Creature — Elephant Wizard — 3/3 — rare
Whenever an opponent casts a spell, that player sacrifices a permanent of their choice unless they pay {1}.

## Ajani's Pridemate
{1}{W} — Creature — Cat Soldier — 2/2 — uncommon
Whenever you gain life, put a +1/+1 counter on this creature.

## Arcade Gannon
{2}{W}{U} — Legendary Creature — Human Doctor — 2/3 — rare
{T}: Draw a card, then discard a card. Put a quest counter on Arcade Gannon.
For Auld Lang Syne — Once during each of your turns, you may cast an artifact or Human spell from your graveyard with mana value less than or equal to the number of quest counters on Arcade Gannon.

## Kroxa, Titan of Death's Hunger
{B}{R} — Legendary Creature — Elder Giant — 6/6 — mythic
When Kroxa enters, sacrifice it unless it escaped.
Whenever Kroxa enters or attacks, each opponent discards a card, then each opponent who didn't discard a nonland card this way loses 3 life.
Escape—{B}{B}{R}{R}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Gandalf, Spark Starter
{4}{R}{R} — Legendary Creature — Avatar Wizard — 4/3 — uncommon
Reach
When Gandalf enters, he deals 3 damage divided as you choose among one, two, or three targets.

## Ajani Resolute
{1}{W} — Legendary Planeswalker — Ajani — mythic
Whenever you gain life, put a loyalty counter on Ajani.
0: You gain 1 life.
−4: Create a 2/2 white Cat Soldier creature token named Ajani's Pridemate with "Whenever you gain life, put a +1/+1 counter on this token."
−10: You get an emblem with "Creatures you control get +2/+2."

## Accursed Horde
{3}{B} — Creature — Zombie — 3/3 — uncommon
{1}{B}: Target attacking Zombie gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

## Caustic Exhale
{B} — Instant — common
As an additional cost to cast this spell, behold a Dragon or pay {1}. (To behold a Dragon, choose a Dragon you control or reveal a Dragon card from your hand.)
Target creature gets -3/-3 until end of turn.

## Shoulder to Shoulder
{2}{W} — Sorcery — common
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Draw a card.

## Drowsing Tyrannodon
{1}{G} — Creature — Dinosaur — 3/3 — common
Defender (This creature can't attack.)
As long as you control a creature with power 4 or greater, this creature can attack as though it didn't have defender.

## Makindi Stampede // Makindi Mesas
{3}{W}{W} — Sorcery // Land — uncommon
Creatures you control get +2/+2 until end of turn. // This land enters tapped.
{T}: Add {W}.

## Body Dropper
{B}{R} — Creature — Devil Warrior — 2/2 — common
Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
{B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Disciple of Perdition
{1}{B} — Creature — Human Warlock — 1/3 — uncommon
When this creature dies, choose one. If you have exactly 13 life, you may choose both instead.
• You draw a card and you lose 1 life.
• Exile target opponent's graveyard. That player loses 1 life.

## Zephyr Net
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has defender and flying.

## Cat Collector
{2}{W} — Creature — Human Citizen — 3/2 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you gain life for the first time during each of your turns, create a 1/1 white Cat creature token.

## Stone Haven Pilgrim
{1}{W} — Creature — Kor Cleric — 2/2 — uncommon
Whenever this creature attacks, if you control an artifact or enchantment, this creature gets +1/+1 and gains lifelink until end of turn.

## Bride's Gown
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0. It gets an additional +0/+2 and has first strike as long as an Equipment named Groom's Finery is attached to a creature you control.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Fleeting Flight
{W} — Instant — common
Put a +1/+1 counter on target creature. It gains flying until end of turn. Prevent all combat damage that would be dealt to it this turn.

## Aven Cloudchaser
{3}{W} — Creature — Bird Soldier — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, destroy target enchantment.

## Garruk, Caller of Beasts
{4}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Reveal the top five cards of your library. Put all creature cards revealed this way into your hand and the rest on the bottom of your library in any order.
−3: You may put a green creature card from your hand onto the battlefield.
−7: You get an emblem with "Whenever you cast a creature spell, you may search your library for a creature card, put it onto the battlefield, then shuffle."

## Olivia's Bloodsworn
{1}{B} — Creature — Vampire Soldier — 2/1 — uncommon
Flying
This creature can't block.
{R}: Target Vampire gains haste until end of turn.

## Doctor Spectrum
{3}{W}{W} — Legendary Creature — Human Hero — 3/3 — uncommon
Flying
When Doctor Spectrum enters, choose one —
• Create a 0/4 colorless Wall creature token with defender.
• Put a +1/+1 counter on each other Hero you control.
• Destroy target enchantment.

## Phyresis
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Goblin Plate Mail
{1}{B/R} — Artifact — Equipment — common
When this Equipment enters, amass Goblins 1, then attach this Equipment to the amassed Army. (To amass Goblins 1, put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
Equipped creature gets +1/+0 and has menace.
Equip {4}

## Tender Wildguide
{1}{G} — Creature — Possum Druid — 2/2 — rare
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
{T}: Add one mana of any color.
{T}: Put a +1/+1 counter on this creature.

## Blood Cultist
{1}{B}{R} — Creature — Human Wizard — 1/1 — uncommon
{T}: This creature deals 1 damage to target creature.
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Grasping Current
{4}{U} — Sorcery — rare
Return up to two target creatures to their owner's hand.
Search your library and/or graveyard for a card named Jace, Ingenious Mind-Mage, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Enslaved Dwarf
{R} — Creature — Dwarf — 1/1 — common
{R}, Sacrifice this creature: Target black creature gets +1/+0 and gains first strike until end of turn.

## Bankrupt in Blood
{1}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice two creatures.
Draw three cards.

## Thought Scour
{U} — Instant — common
Target player mills two cards.
Draw a card.

## Drana's Emissary
{1}{W}{B} — Creature — Vampire Cleric Ally — 2/2 — uncommon
Flying
At the beginning of your upkeep, each opponent loses 1 life and you gain 1 life.

## Spur Grappler
{2}{R} — Creature — Beast — 2/1 — common
This creature gets +2/+1 as long as you control no untapped lands.

## Mutant Chain Reaction
{2}{G} — Sorcery — common
Destroy up to one target artifact, enchantment, or creature with flying. Create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Iron Man, Futurist Paragon
{4}{U}{U} — Legendary Artifact Creature — Human Hero — 5/5 — rare
Flying
At the beginning of combat on your turn, target artifact or creature becomes an artifact creature with base power and toughness 5/5 and gains flying.

## Caustic Rain
{2}{B}{B} — Sorcery — uncommon
Exile target land.

## Seismic Wave
{2}{R} — Instant — uncommon
Seismic Wave deals 2 damage to any target and 1 damage to each nonartifact creature target opponent controls.

## Samut, Tyrant of Naktamun
{1}{U} — Legendary Creature — Human Wizard — 2/1 — rare
Instant and sorcery spells you control have split second. (As long as a spell with split second is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)

## End-Blaze Epiphany
{X}{R} — Instant — rare
End-Blaze Epiphany deals X damage to target creature. When that creature dies this turn, exile a number of cards from the top of your library equal to its power, then choose a card exiled this way. Until the end of your next turn, you may play that card.

## Sigarda, Host of Herons
{2}{G}{W}{W} — Legendary Creature — Angel — 5/5 — mythic
Flying, hexproof
Spells and abilities your opponents control can't cause you to sacrifice permanents.

## Goblin Gardener
{3}{R} — Creature — Goblin — 2/1 — common
When this creature dies, destroy target land.

## Runic Repetition
{2}{U} — Sorcery — uncommon
Return target exiled card with flashback you own to your hand.

## Rise // Fall
{U}{B} // {B}{R} — Sorcery // Sorcery — uncommon
Return target creature card from a graveyard and target creature on the battlefield to their owners' hands. // Target player reveals two cards at random from their hand, then discards each nonland card revealed this way.

## Mouser Mark III
{1}{U/R} — Artifact Creature — Robot — 2/3 — common
This creature can't attack unless you control another artifact.

## Shalai, Voice of Plenty
{3}{W} — Legendary Creature — Angel — 3/4 — rare
Flying
You, planeswalkers you control, and other creatures you control have hexproof.
{4}{G}{G}: Put a +1/+1 counter on each creature you control.

## Molten Firebird
{4}{R} — Creature — Phoenix — 2/2 — rare
Flying
When this creature dies, return it to the battlefield under its owner's control at the beginning of the next end step and you skip your next draw step.
{4}{R}: Exile this creature.

## Fearsome Temper
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{2}{R}: Target creature can't block this creature this turn."

## Vapor Snare
{4}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
At the beginning of your upkeep, sacrifice this Aura unless you return a land you control to its owner's hand.

## Tibalt's Rager
{1}{R} — Creature — Devil — 1/2 — uncommon
When this creature dies, it deals 1 damage to any target.
{1}{R}: This creature gets +2/+0 until end of turn.

## Seal of Primordium
{1}{G} — Enchantment — common
Sacrifice this enchantment: Destroy target artifact or enchantment.

## Hallway Heckler // Vicious Verse
{2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery — 2/3 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
{T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

## Dawn Elemental
{W}{W}{W}{W} — Creature — Elemental — 3/3 — rare
Flying
Prevent all damage that would be dealt to this creature.

## Giant Badger
{1}{G}{G} — Creature — Badger — 2/2 — common
Whenever this creature blocks, it gets +2/+2 until end of turn.

## Overwhelming Surge
{2}{R} — Instant — uncommon
Choose one or both —
• Overwhelming Surge deals 3 damage to target creature.
• Destroy target noncreature artifact.

## Boldwyr Intimidator
{5}{R}{R} — Creature — Giant Warrior — 5/5 — uncommon
Cowards can't block Warriors.
{R}: Target creature becomes a Coward until end of turn.
{2}{R}: Target creature becomes a Warrior until end of turn.

## Watcher in the Mist
{3}{U}{U} — Creature — Spirit — 3/4 — common
Flying
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Cetacean Ops
{3}{U} — Creature — Whale Officer — 3/3 — common
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Pyromancy
{2}{R}{R} — Enchantment — rare
{3}, Discard a card at random: This enchantment deals damage to any target equal to the mana value of the discarded card.

## Risona, Asari Commander
{1}{R}{W} — Legendary Creature — Human Samurai — 3/3 — rare
Haste
Whenever Risona deals combat damage to a player, if it doesn't have an indestructible counter on it, put an indestructible counter on it.
Whenever combat damage is dealt to you, remove an indestructible counter from Risona.

## Soulflayer
{4}{B}{B} — Creature — Demon — 4/4 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
If a creature card with flying was exiled with this creature's delve ability, this creature has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, reach, trample, and vigilance.

## Spiked Ripsaw
{2}{G} — Artifact — Equipment — uncommon
Equipped creature gets +3/+3.
Whenever equipped creature attacks, you may sacrifice a Forest. If you do, that creature gains trample until end of turn.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Syphon Life
{1}{B}{B} — Sorcery — common
Target player loses 2 life and you gain 2 life.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Eiganjo Uprising
{X}{R}{W} — Sorcery — rare
Create X 2/2 white Samurai creature tokens with vigilance. They gain menace and haste until end of turn.
Each opponent creates X minus one 2/2 white Samurai creature tokens with vigilance.

## Trench Gorger
{6}{U}{U} — Creature — Leviathan — 6/6 — rare
Trample
When this creature enters, you may search your library for any number of land cards, exile them, then shuffle. If you do, this creature has base power and base toughness each equal to the number of cards exiled this way.

## Captured by the Consulate
{3}{W} — Enchantment — Aura — rare
Enchant creature you don't control
Enchanted creature can't attack.
Whenever an opponent casts a spell, if it has a single target, change the target to enchanted creature if able.

## Merfolk Observer
{1}{U} — Creature — Merfolk Rogue — 2/1 — common
When this creature enters, look at the top card of target player's library.

## Cosmium Confluence
{4}{G} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Search your library for a Cave card, put it onto the battlefield tapped, then shuffle.
• Put three +1/+1 counters on a Cave you control. It becomes a 0/0 Elemental creature with haste. It's still a land.
• Destroy target enchantment.

## Awaken the Bear
{2}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn.

## Owlbear Shepherd
{2}{G} — Creature — Goblin Druid — 1/4 — uncommon
At the beginning of your end step, if creatures you control have total power 8 or greater, draw a card.

## Loxodon Smiter
{1}{G}{W} — Creature — Elephant Soldier — 4/4 — rare
This spell can't be countered.
If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

## Avacynian Priest
{1}{W} — Creature — Human Cleric — 1/2 — common
{1}, {T}: Tap target non-Human creature.

## Leyline of the Meek
{2}{W}{W} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Creature tokens get +1/+1.

## Pardic Arsonist
{2}{R}{R} — Creature — Human Barbarian — 3/3 — uncommon
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, it deals 3 damage to any target."

## Divine Deflection
{X}{W} — Instant — rare
Prevent the next X damage that would be dealt to you and/or permanents you control this turn. If damage is prevented this way, Divine Deflection deals that much damage to any target.

## Restoration Specialist
{1}{W} — Creature — Dwarf Artificer — 2/1 — uncommon
{W}, Sacrifice this creature: Return up to one target artifact card and up to one target enchantment card from your graveyard to your hand.

## Head of the Homestead
{3}{G/W}{G/W} — Creature — Rabbit Citizen — 3/2 — common
When this creature enters, create two 1/1 white Rabbit creature tokens.

## Golgari Thug
{1}{B} — Creature — Human Warrior — 1/1 — uncommon
When this creature dies, put target creature card from your graveyard on top of your library.
Dredge 4 (If you would draw a card, you may mill four cards instead. If you do, return this card from your graveyard to your hand.)

## Elvish Refueler
{2}{G} — Creature — Elf Druid — 2/3 — uncommon
During your turn, as long as you haven't activated an exhaust ability this turn, you may activate exhaust abilities as though they haven't been activated.
Exhaust — {1}{G}: Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

## Talonrend
{4}{U} — Creature — Elemental — 0/5 — uncommon
Flying
{U/R}: This creature gets +1/-1 until end of turn.

## Verdant Catacombs
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Swamp or Forest card, put it onto the battlefield, then shuffle.

## Esika's Chariot
{3}{G} — Legendary Artifact — Vehicle — 4/4 — rare
When Esika's Chariot enters, create two 2/2 green Cat creature tokens.
Whenever Esika's Chariot attacks, create a token that's a copy of target token you control.
Crew 4

## Pyreheart Wolf
{2}{R} — Creature — Wolf — 1/1 — uncommon
Whenever this creature attacks, creatures you control gain menace until end of turn. (They can't be blocked except by two or more creatures.)
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Bloodscent
{3}{G} — Instant — uncommon
All creatures able to block target creature this turn do so.

## Shorecrasher Mimic
{1}{G/U} — Creature — Shapeshifter — 2/1 — common
Whenever you cast a spell that's both green and blue, this creature has base power and toughness 5/3 until end of turn and gains trample until end of turn.

## Janjeet Sentry
{2}{U} — Creature — Vedalken Soldier — 2/3 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
{T}, Pay {E}{E}: You may tap or untap target artifact or creature.

## Falconer Adept
{3}{W} — Creature — Human Soldier — 2/3 — uncommon
Whenever this creature attacks, create a 1/1 white Bird creature token with flying that's tapped and attacking.

## Isleback Spawn
{5}{U}{U} — Creature — Kraken — 4/8 — rare
Shroud (This creature can't be the target of spells or abilities.)
This creature gets +4/+8 as long as a library has twenty or fewer cards in it.

## Summon: Titan
{3}{G}{G} — Enchantment Creature — Saga Giant — 7/7 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Mill five cards.
II — Return all land cards from your graveyard to the battlefield tapped.
III — Until end of turn, another target creature you control gains trample and gets +X/+X, where X is the number of lands you control.
Reach, trample

## She-Hulk, Wallbreaker
{5}{R} — Legendary Creature — Gamma Hero — 5/5 — rare
Trample
Other Heroes you control have trample.
Whenever a Hero you control becomes blocked, put a +1/+1 counter on that Hero for each creature blocking it.

## Tomb of the Spirit Dragon
(no cost) — Land — uncommon
{T}: Add {C}.
{2}, {T}: You gain 1 life for each colorless creature you control.

## Ugin's Mastery
{4} — Enchantment — rare
Whenever you cast a colorless creature spell, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Whenever you attack with creatures with total power 6 or greater, you may turn a face-down creature you control face up.

## Crystalline Armor
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +1/+1 for each land you control and has trample.

## Retaliation
{2}{G} — Enchantment — uncommon
Creatures you control have "Whenever this creature becomes blocked by a creature, this creature gets +1/+1 until end of turn."

## Vincent's Limit Break
{1}{B} — Instant — common
Tiered (Choose one additional cost.)
Until end of turn, target creature you control gains "When this creature dies, return it to the battlefield tapped under its owner's control" and has the chosen base power and toughness.
• Galian Beast — {0} — 3/2.
• Death Gigas — {1} — 5/2.
• Hellmasker — {3} — 7/2.

## Synchronized Eviction
{4}{U} — Instant — uncommon
This spell costs {2} less to cast if you control at least two creatures that share a creature type.
Put target nonland permanent into its owner's library second from the top.

## Scourge of Geier Reach
{3}{R}{R} — Creature — Elemental — 3/3 — uncommon
This creature gets +1/+1 for each creature your opponents control.

## Etherium-Horn Sorcerer
{4}{U}{R} — Artifact Creature — Minotaur Wizard Sorcerer — 3/6 — rare
{1}{U}{R}: Return this creature to its owner's hand.
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Dáin Ironfoot
{2}{R} — Legendary Creature — Dwarf Warrior — 1/4 — rare
When Dáin enters, create a colorless Equipment artifact token named Axe with "Equipped creature gets +1/+0" and equip {2}. When you do, attach it to target creature you control.
Whenever Dáin attacks, each equipped attacking creature gains double strike until end of turn.

## Heavy Infantry
{4}{W} — Creature — Human Soldier — 3/4 — common
When this creature enters, tap target creature an opponent controls.

## Desert's Hold
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, if you control a Desert or there is a Desert card in your graveyard, you gain 3 life.
Enchanted creature can't attack or block, and its activated abilities can't be activated.

## Slavering Nulls
{1}{R} — Creature — Goblin Zombie — 2/1 — uncommon
Whenever this creature deals combat damage to a player, if you control a Swamp, you may have that player discard a card.

## Rocksteady, Mutant Marauder
{2}{G} — Legendary Creature — Rhino Mutant — 3/3 — rare
Partner with Bebop, Skull & Crossbones (When this creature enters, target player may put Bebop into their hand from their library, then shuffle.)
Trample
Whenever another nontoken creature you control enters, put a +1/+1 counter on target creature.

## Long-Lost Lances
{2} — Artifact — Equipment — rare
Equipped creature gets +2/+0.
During your turn, creatures you control that are equipped have first strike and vigilance.
Equip {2}

## The Astonishing Ant-Man
{G}{U} — Legendary Creature — Human Scientist Hero — 1/1 — rare
Whenever you draw a card, put a +1/+1 counter on The Astonishing Ant-Man.
{2}{G}, {T}, Remove any number of +1/+1 counters from The Astonishing Ant-Man: Create that many 1/1 green Insect creature tokens.

## Royal Talon Fighter Jet
{X}{W}{W} — Artifact — Vehicle — 1/1 — rare
Flying
This Vehicle enters with X +1/+1 counters on it.
Whenever this Vehicle enters or attacks, create a number of 1/1 white Soldier creature tokens equal to the number of +1/+1 counters on it.
Crew 2

## Phantasmal Abomination
{1}{U}{U} — Creature — Illusion — 5/5 — uncommon
Defender
When this creature becomes the target of a spell or ability, sacrifice it.

## Star Charter
{3}{W} — Creature — Bat Cleric — 3/1 — uncommon
Flying
At the beginning of your end step, if you gained or lost life this turn, look at the top four cards of your library. You may reveal a creature card with power 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Piru, the Volatile
{2}{R}{R}{W}{W}{B}{B} — Legendary Creature — Elder Dragon — 7/7 — rare
Flying, lifelink
At the beginning of your upkeep, sacrifice Piru unless you pay {R}{W}{B}.
When Piru dies, it deals 7 damage to each nonlegendary creature.

## Cubwarden
{3}{W} — Creature — Cat — 3/5 — rare
Mutate {2}{W}{W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Lifelink
Whenever this creature mutates, create two 1/1 white Cat creature tokens with lifelink.

## Cryptic Pursuit
{2}{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell from your hand, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Whenever a face-down creature you control dies, exile it if it's an instant or sorcery card. You may cast that card until the end of your next turn.

## Branching Timeline
{6}{G}{G} — Sorcery — rare
Strange new worlds — Reveal the top X cards of your library, where X is the number of differently named lands you control. Put all permanent cards revealed this way onto the battlefield tapped and the rest on the bottom of your library in a random order.

## Fire Lord Zuko
{R}{W}{B} — Legendary Creature — Human Noble Ally — 2/4 — rare
Firebending X, where X is Fire Lord Zuko's power. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)
Whenever you cast a spell from exile and whenever a permanent you control enters from exile, put a +1/+1 counter on each creature you control.

## Wall of Distortion
{2}{B}{B} — Creature — Wall — 1/3 — common
Defender (This creature can't attack.)
{2}{B}, {T}: Target player discards a card. Activate only as a sorcery.

## Barrow Naughty
{1}{B} — Creature — Faerie — 1/3 — common
Flying
This creature has lifelink as long as you control another Faerie.
{2}{B}: This creature gets +1/+0 until end of turn.

## Great Unclean One
{4}{B} — Creature — Demon — 4/5 — rare
Reverberating Summons — At the beginning of your end step, each opponent loses 2 life. Then for each opponent who has less life than you, create a 1/3 black Demon creature token named Plaguebearer of Nurgle.

## Dark Privilege
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
Sacrifice a creature: Regenerate enchanted creature.

## Sauron, Dino Devotee
{3}{G}{G} — Legendary Creature — Dinosaur Vampire Villain — 4/4 — mythic
Flying
Whenever Sauron enters or attacks, choose one —
• Cure Cancer — You gain 3 life.
• Turn People into Dinosaurs — Put a saurian counter on another target creature. It's a green Dinosaur with base power and toughness 5/5 for as long as it has a saurian counter on it.

## Lucky Clover
{2} — Artifact — uncommon
Whenever you cast an Adventure instant or sorcery spell, copy it. You may choose new targets for the copy.

## Mutagen Connoisseur
{1}{G}{U} — Creature — Vedalken Mutant — 0/5 — uncommon
Flying, vigilance
This creature gets +1/+0 for each transformed permanent you control.

## Sporesower Thallid
{2}{G}{G} — Creature — Fungus — 4/4 — uncommon
At the beginning of your upkeep, put a spore counter on each Fungus you control.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.

## Ixidor, Reality Sculptor
{3}{U}{U} — Legendary Creature — Human Wizard — 3/4 — rare
Face-down creatures get +1/+1.
{2}{U}: Turn target face-down creature face up.
