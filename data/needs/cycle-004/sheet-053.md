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

## Colossal Rattlewurm
{2}{G}{G} — Creature — Wurm — 6/5 — rare
Colossal Rattlewurm has flash as long as you control a Desert.
Trample
{1}{G}, Exile this card from your graveyard: Search your library for a Desert card, put it onto the battlefield tapped, then shuffle.

## Shivan Harvest
{1}{R} — Enchantment — uncommon
{1}{R}, Sacrifice a creature: Destroy target nonbasic land.

## Brazen Bluff
{R}{R} — Instant — rare
Choose target noncreature spell an opponent controls. That player may exile it. If they don't, you may cast a noncreature spell from your hand without paying its mana cost.

## Sewer Rats
{B} — Creature — Rat — 1/1 — common
{B}, Pay 1 life: This creature gets +1/+0 until end of turn. Activate no more than three times each turn.

## Sphinx's Tutelage
{2}{U} — Enchantment — uncommon
Whenever you draw a card, target opponent mills two cards. If two nonland cards that share a color were milled this way, repeat this process.
{5}{U}: Draw a card, then discard a card.

## Curse Artifact
{2}{B}{B} — Enchantment — Aura — uncommon
Enchant artifact
At the beginning of the upkeep of enchanted artifact's controller, this Aura deals 2 damage to that player unless they sacrifice that artifact.

## Well of Ideas
{5}{U} — Enchantment — rare
When this enchantment enters, draw two cards.
At the beginning of each other player's draw step, that player draws an additional card.
At the beginning of your draw step, draw two additional cards.

## Frenzied Baloth
{G}{G} — Creature — Beast — 3/2 — rare
This spell can't be countered.
Trample, haste
Creature spells you control can't be countered.
Combat damage can't be prevented.

## Surtr, Fiery Jötun
{3}{R}{R} — Legendary Creature — Giant God Warrior — 5/5 — rare
Trample (This creature can deal excess combat damage to the player it's attacking.)
Whenever you cast a historic spell, Surtr deals 3 damage to any target. (Artifacts, legendaries, and Sagas are historic.)

## The Pandorica
{2}{W} — Legendary Artifact — rare
You may choose not to untap The Pandorica during your untap step.
{1}{W}, {T}: Untap another target nonland permanent, then it phases out. It can't phase in for as long as The Pandorica remains tapped. When The Pandorica becomes untapped or leaves the battlefield, that permanent phases in. Activate only as a sorcery.

## Alpha Kavu
{2}{G} — Creature — Kavu — 2/2 — uncommon
{1}{G}: Target Kavu creature gets -1/+1 until end of turn.

## Measure of Wickedness
{3}{B} — Enchantment — uncommon
At the beginning of your end step, sacrifice this enchantment and you lose 8 life.
Whenever another card is put into your graveyard from anywhere, target opponent gains control of this enchantment.

## Sensation Gorger
{1}{R}{R} — Creature — Goblin Shaman — 2/2 — rare
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each player discards their hand, then draws four cards.

## Kiora's Follower
{G}{U} — Creature — Merfolk — 2/2 — uncommon
{T}: Untap another target permanent.

## Flaxen Intruder // Welcome Home
{G} // {5}{G}{G} — Creature — Human Berserker // Sorcery — Adventure — 1/2 — uncommon
Whenever this creature deals combat damage to a player, you may sacrifice it. When you do, destroy target artifact or enchantment. // Create three 2/2 green Bear creature tokens. (Then exile this card. You may cast the creature later from exile.)

## Heart Wolf
{3}{R} — Creature — Wolf — 2/2 — rare
First strike
{T}: Target Dwarf creature gets +2/+0 and gains first strike until end of turn. When that creature leaves the battlefield this turn, sacrifice this creature. Activate only during combat.

## Witch's Cauldron
{B} — Artifact — common
{1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

## Ruthless Technomancer
{3}{B} — Creature — Human Wizard — 2/4 — rare
When this creature enters, you may sacrifice another creature you control. If you do, create a number of Treasure tokens equal to that creature's power.
{2}{B}, Sacrifice X artifacts: Return target creature card with power X or less from your graveyard to the battlefield. X can't be 0.

## Temur Banner
{3} — Artifact — common
{T}: Add {G}, {U}, or {R}.
{G}{U}{R}, {T}, Sacrifice this artifact: Draw a card.

## Samite Alchemist
{3}{W} — Creature — Human Cleric — 0/2 — common
{W}{W}, {T}: Prevent the next 4 damage that would be dealt this turn to target creature you control. Tap that creature. It doesn't untap during your next untap step.

## Witness the End
{3}{B} — Sorcery — common
Devoid (This card has no color.)
Target opponent exiles two cards from their hand and loses 2 life.

## Butcher's Cleaver
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0.
As long as equipped creature is a Human, it has lifelink.
Equip {3}

## Chatzuk, Mighty Guitarist
{1}{G}{W} — Legendary Creature — Human Bard — 2/2 — rare
Banding (Just ask around until you find someone who knows.)
Creature spells you cast with banding cost {2} less to cast.
Whenever two or more creatures you control attack in a band, each creature in that band gets +1/+1 until end of turn for each creature in that band.

## Horn of Ramos
{3} — Artifact — rare
{T}: Add {G}.
Sacrifice this artifact: Add {G}.

## Resistance Squad
{2}{W} — Creature — Human Soldier — 3/2 — uncommon
When this creature enters, if you control another Human, draw a card.

## Muzzle
{1}{W} — Enchantment — Aura — common
Enchant creature
Prevent all damage that would be dealt by enchanted creature.

## Assault Drone
{3}{B} — Artifact Creature — Borg — 2/4 — common
Artifact creatures you control get +1/+0.

## Kithkin Healer
{2}{W} — Creature — Kithkin Cleric — 2/2 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Ceremonial Knife
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Niall Silvain
{G}{G}{G} — Creature — Ouphe — 2/2 — rare
{G}{G}{G}{G}, {T}: Regenerate target creature.

## Hoard Hauler
{3}{R} — Artifact — Vehicle — 5/5 — rare
Trample
Whenever this Vehicle deals combat damage to a player, create a Treasure token for each artifact they control.
Crew 3

## Snooping Page
{1}{W}{B} — Creature — Human Cleric — 2/3 — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

## Leader's Talent
{1}{W} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever you attack, put a +1/+1 counter on target attacking creature.
{2}{W}: Level 2
Whenever a creature you control leaves the battlefield, if it had a counter on it, you gain 2 life.
{3}{W}: Level 3
Whenever you cast a spell, put a +1/+1 counter on each creature you control.

## Coma Veil
{4}{U} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent doesn't untap during its controller's untap step.

## Venomsac Lagac
{1}{G} — Creature — Lizard Mount — 2/1 — common
Deathtouch
Whenever this creature attacks while saddled, it gets +0/+3 until end of turn.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Swordsman's Steel
{4} — Artifact — Equipment — rare
When this Equipment enters, draw a card for each Equipment you control.
Equipped creature gets +2/+2 for each Equipment you control.
Equip {3}

## Phoenix Down
{W} — Artifact — uncommon
{1}{W}, {T}, Exile this artifact: Choose one —
• Return target creature card with mana value 4 or less from your graveyard to the battlefield tapped.
• Exile target Skeleton, Spirit, or Zombie.

## Aether Flash
{2}{R}{R} — Enchantment — uncommon
Whenever a creature enters, this enchantment deals 2 damage to it.

## Roon of the Hidden Realm
{2}{G}{W}{U} — Legendary Creature — Rhino Soldier — 4/4 — rare
Vigilance, trample
{2}, {T}: Exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Way of the Deathbringer
{2}{B} — Legendary Enchantment — uncommon
When Way of the Deathbringer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−2]: You may sacrifice a creature. If you do, create a 4/4 green Beast creature token with trample."

## Smoke Bomb
{3} — Artifact — uncommon
Flash
All creatures have shroud. (They can't be the targets of spells or abilities.)
At the beginning of your upkeep, sacrifice this artifact. When you do, target creature you control can't be blocked this turn.

## Stockpiling Celebrant
{2}{W} — Creature — Dwarf Knight — 3/2 — common
When this creature enters, you may return another target nonland permanent you control to its owner's hand. If you do, scry 2.

## Fall of the Gavel
{3}{W}{U} — Instant — uncommon
Counter target spell. You gain 5 life.

## Ignite the Future
{3}{R} — Sorcery — rare
Exile the top three cards of your library. Until the end of your next turn, you may play those cards. If this spell was cast from a graveyard, you may play cards this way without paying their mana costs.
Flashback {7}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Viscera Seer
{B} — Creature — Vampire Wizard — 1/1 — common
Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Predatory Hunger
{G} — Enchantment — Aura — common
Enchant creature
Whenever an opponent casts a creature spell, put a +1/+1 counter on enchanted creature.

## Rite of Passage
{2}{G} — Enchantment — rare
Whenever a creature you control is dealt damage, put a +1/+1 counter on it. (It must survive the damage to get the counter.)

## Weldfast Monitor
{3} — Artifact Creature — Lizard — 3/2 — common
{R}: This creature gains menace until end of turn.

## Kozilek's Return
{2}{R} — Instant — mythic
Devoid (This card has no color.)
Kozilek's Return deals 2 damage to each creature.
Whenever you cast an Eldrazi creature spell with mana value 7 or greater, you may exile this card from your graveyard. If you do, this card deals 5 damage to each creature.

## Imaryll, Elfhame Elite
{2}{G}{G} — Legendary Creature — Elf Warrior — 3/3 — mythic
Whenever Imaryll attacks, it gets +X/+X until end of turn, where X is the number of other Elves you control.
You may have Imaryll assign its combat damage as though it weren't blocked.

## Crystal Seer
{4}{U} — Creature — Vedalken Wizard — 2/2 — common
When this creature enters, look at the top four cards of your library, then put them back in any order.
{4}{U}: Return this creature to its owner's hand.

## Invisible Woman, Sue Storm
{4}{W} — Legendary Creature — Human Hero — 2/5 — uncommon
Lifelink
Whenever you put one or more +1/+1 counters on one or more other Heroes you control, you may create a 0/4 colorless Wall creature token with defender.

## Burn Away
{4}{R} — Instant — uncommon
Burn Away deals 6 damage to target creature. When that creature dies this turn, exile its controller's graveyard.

## Watery Grasp
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
Waterbend {5}: Enchanted creature's owner shuffles it into their library. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Extravagant Spirit
{3}{U} — Creature — Spirit — 4/4 — rare
Flying
At the beginning of your upkeep, sacrifice this creature unless you pay {1} for each card in your hand.

## Marauding Raptor
{1}{R} — Creature — Dinosaur — 2/3 — rare
Creature spells you cast cost {1} less to cast.
Whenever another creature you control enters, this creature deals 2 damage to it. If a Dinosaur is dealt damage this way, this creature gets +2/+0 until end of turn.

## Chariot of Victory
{3} — Artifact — Equipment — uncommon
Equipped creature has first strike, trample, and haste.
Equip {1}

## Fear of Lost Teeth
{B} — Enchantment Creature — Nightmare — 1/1 — common
When this creature dies, it deals 1 damage to any target and you gain 1 life.

## Ember Hauler
{R}{R} — Creature — Goblin — 2/2 — uncommon
{1}, Sacrifice this creature: It deals 2 damage to any target.

## Living Phone
{2}{W} — Artifact Creature — Toy — 2/1 — common
When this creature dies, look at the top five cards of your library. You may reveal a creature card with power 2 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Web
{G} — Enchantment — Aura — uncommon
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature gets +0/+2 and has reach. (It can block creatures with flying.)

## Colossus Hammer
{1} — Artifact — Equipment — uncommon
Equipped creature gets +10/+10 and loses flying.
Equip {8} ({8}: Attach to target creature you control. Equip only as a sorcery.)

## Goldvein Pick
{2} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Cloud, Midgar Mercenary
{W}{W} — Legendary Creature — Human Soldier Mercenary — 2/1 — mythic
When Cloud enters, search your library for an Equipment card, reveal it, put it into your hand, then shuffle.
As long as Cloud is equipped, if a triggered ability of Cloud or an Equipment attached to it triggers, that ability triggers an additional time.

## Molten Lavamancer
{2}{R} — Creature — Elemental Warlock Villain — 2/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever a source you control deals noncombat damage to one or more of your opponents during your turn, you create a 1/1 red Elemental creature token. This ability triggers only once each turn.

## Pride of the Clouds
{W}{U} — Creature — Elemental Cat — 1/1 — rare
Flying
This creature gets +1/+1 for each other creature on the battlefield with flying.
Forecast — {2}{W}{U}, Reveal this creature from your hand: Create a 1/1 white and blue Bird creature token with flying. (Activate only during your upkeep and only once each turn.)

## Cult of the Waxing Moon
{4}{G} — Creature — Human Shaman — 5/4 — uncommon
Whenever a permanent you control transforms into a non-Human creature, create a 2/2 green Wolf creature token.

## Defiant Strike
{W} — Instant — common
Target creature gets +1/+0 until end of turn.
Draw a card.

## Irreverent Gremlin
{1}{R} — Creature — Gremlin — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature you control with power 2 or less enters, you may discard a card. If you do, draw a card. Do this only once each turn.

## Emrakul's Influence
{2}{G}{G} — Enchantment — uncommon
Whenever you cast an Eldrazi creature spell with mana value 7 or greater, draw two cards.

## Frost Titan
{4}{U}{U} — Creature — Giant — 6/6 — mythic
Whenever this creature becomes the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {2}.
Whenever this creature enters or attacks, tap target permanent. It doesn't untap during its controller's next untap step.

## Hopeful Initiate
{W} — Creature — Human Warlock — 1/2 — rare
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
{2}{W}, Remove two +1/+1 counters from among creatures you control: Destroy target artifact or enchantment.

## Kain, Traitorous Dragoon
{2}{B} — Legendary Creature — Human Knight — 2/4 — rare
Jump — During your turn, Kain has flying.
Whenever Kain deals combat damage to a player, that player gains control of Kain. If they do, you draw that many cards, create that many tapped Treasure tokens, then lose that much life.

## Blossom Dryad
{2}{G} — Creature — Dryad — 2/2 — common
{T}: Untap target land.

## Drunau Corpse Trawler
{3}{U} — Creature — Zombie — 1/1 — uncommon
When this creature enters, create a 2/2 black Zombie creature token.
{2}{B}: Target Zombie gains deathtouch until end of turn.

## Renegade Map
{1} — Artifact — common
This artifact enters tapped.
{T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Gray Slaad // Entropic Decay
{2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure — 4/1 — common
As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

## Steel Golem
{3} — Artifact Creature — Golem — 3/4 — uncommon
You can't cast creature spells.

## Wild Onslaught
{3}{G} — Instant — uncommon
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Put a +1/+1 counter on each creature you control. If this spell was kicked, put two +1/+1 counters on each creature you control instead.

## Defenders of Humanity
{X}{2}{W} — Enchantment — rare
When this enchantment enters, create X 2/2 white Astartes Warrior creature tokens with vigilance.
{X}{2}{W}, Exile this enchantment: Create X 2/2 white Astartes Warrior creature tokens with vigilance. Activate only if you control no creatures and only during your turn.

## Practiced Tactics
{W} — Instant — common
Choose target attacking or blocking creature. Practiced Tactics deals damage to that creature equal to twice the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Elgaud Shieldmate
{3}{U} — Creature — Human Soldier — 2/3 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Fists of Flame
{1}{R} — Instant — common
Draw a card. Until end of turn, target creature gains trample and gets +1/+0 for each card you've drawn this turn. (A creature with trample can deal excess combat damage to the player or planeswalker it's attacking.)

## Oteclan Landmark // Oteclan Levitator
{W} — Artifact // Artifact Creature — Golem — common
When this artifact enters, scry 2.
Craft with artifact {2}{W} ({2}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Flying
Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

## Winding Way
{1}{G} — Sorcery — common
Choose creature or land. Reveal the top four cards of your library. Put all cards of the chosen type revealed this way into your hand and the rest into your graveyard.

## Spark Elemental
{R} — Creature — Elemental — 3/1 — uncommon
Trample, haste (This creature can deal excess combat damage to the player or planeswalker it's attacking. This creature can attack and {T} as soon as it comes under your control.)
At the beginning of the end step, sacrifice this creature.

## Chandra's Incinerator
{5}{R} — Creature — Elemental — 6/6 — rare
This spell costs {X} less to cast, where X is the total amount of noncombat damage dealt to your opponents this turn.
Trample
Whenever a source you control deals noncombat damage to an opponent, this creature deals that much damage to target creature or planeswalker that player controls.

## Trespasser's Curse
{1}{B} — Enchantment — Aura Curse — common
Enchant player
Whenever a creature enchanted player controls enters, that player loses 1 life and you gain 1 life.

## Beta Ray Bill
{2}{G/W} — Legendary Creature — Alien Warrior Hero — 2/3 — rare
Valiant — Whenever Beta Ray Bill becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on him and up to one target God you control.

## Soulcatchers' Aerie
{1}{W} — Enchantment — uncommon
Whenever a Bird is put into your graveyard from the battlefield, put a feather counter on this enchantment.
Bird creatures get +1/+1 for each feather counter on this enchantment.

## Heliophial
{5} — Artifact — common
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
{2}, Sacrifice this artifact: It deals damage equal to the number of charge counters on it to any target.

## Ruinous Rampage
{1}{R}{R} — Sorcery — uncommon
Choose one —
• Ruinous Rampage deals 3 damage to each opponent.
• Exile all artifacts with mana value 3 or less.

## Obsessive Astronomer
{1}{R} — Creature — Human Wizard — 2/2 — uncommon
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, discard up to two cards, then draw that many cards.

## Umaro, Raging Yeti
{5}{R} — Legendary Creature — Yeti Berserker — 6/6 — rare
Trample
At the beginning of combat on your turn, choose one at random —
• Other creatures you control get +3/+0 and gain trample until end of turn.
• Discard your hand, then draw four cards.
• Umaro deals 5 damage to any target.

## Copperhorn Scout
{G} — Creature — Elf Scout — 1/1 — common
Whenever this creature attacks, untap each other creature you control.

## Magda, the Hoardmaster
{1}{R} — Legendary Creature — Dwarf Berserker — 2/2 — rare
Whenever you commit a crime, create a tapped Treasure token. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
Sacrifice three Treasures: Create a 4/4 red Scorpion Dragon creature token with flying and haste. Activate only as a sorcery.

## Rubinia Soulsinger
{2}{G}{W}{U} — Legendary Creature — Faerie — 2/3 — rare
You may choose not to untap Rubinia Soulsinger during your untap step.
{T}: Gain control of target creature for as long as you control Rubinia Soulsinger and Rubinia Soulsinger remains tapped.

## Price of Glory
{2}{R} — Enchantment — uncommon
Whenever a player taps a land for mana, if it's not that player's turn, destroy that land.

## Hyrax Tower Scout
{2}{G} — Creature — Human Scout — 3/3 — common
When this creature enters, untap target creature.

## Toll of the Invasion
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Swooping Talon
{4}{W}{W} — Creature — Bird Soldier — 2/6 — uncommon
Flying
{1}: This creature loses flying until end of turn.
Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)

## Rooftop Storm
{5}{U} — Enchantment — rare
You may pay {0} rather than pay the mana cost for Zombie creature spells you cast.

## Relearn
{1}{U}{U} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard to your hand.

## Harvesttide Sentry
{1}{G} — Creature — Human Warrior — 3/1 — common
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, this creature can't be blocked by creatures with power 2 or less this turn.

## Shang-Chi, Master of Kung Fu
{1}{G} — Legendary Creature — Human Warrior Hero — 2/2 — mythic
You may activate abilities of creatures you control as though those creatures had haste.
{T}: Add two mana of any one color. Spend this mana only to activate abilities of creature sources.

## Ballista Charger
{5} — Artifact — Vehicle — 6/6 — uncommon
Whenever this Vehicle attacks, it deals 1 damage to any target.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Inferno of the Star Mounts
{4}{R}{R} — Legendary Creature — Dragon — 6/6 — mythic
This spell can't be countered.
Flying, haste
{R}: Inferno of the Star Mounts gets +1/+0 until end of turn. When its power becomes 20 this way, it deals 20 damage to any target.

## Mascot Exhibition
{7} — Sorcery — Lesson — mythic
Create a 2/1 white and black Inkling creature token with flying, a 3/2 red and white Spirit creature token, and a 4/4 blue and red Elemental creature token.

## Sophic Centaur
{3}{G} — Creature — Centaur Spellshaper — 1/1 — uncommon
{2}{G}{G}, {T}, Discard a card: You gain 2 life for each card in your hand.

## Soulherder
{1}{W}{U} — Creature — Spirit — 1/1 — uncommon
Whenever a creature is exiled from the battlefield, put a +1/+1 counter on this creature.
At the beginning of your end step, you may exile another target creature you control, then return that card to the battlefield under its owner's control.

## Power Taint
{1}{U} — Enchantment — Aura — common
Enchant enchantment
At the beginning of the upkeep of enchanted enchantment's controller, that player loses 2 life unless they pay {2}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sway of the Stars
{8}{U}{U} — Sorcery — rare
Each player shuffles their hand, graveyard, and all permanents they own into their library, then draws seven cards. Each player's life total becomes 7.

## Sparring Collar
{2} — Artifact — Equipment — common
Equipped creature has first strike.
{R}{R}: Attach this Equipment to target creature you control.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Midnight Charm
{B} — Instant — common
Choose one —
• Midnight Charm deals 1 damage to target creature and you gain 1 life.
• Target creature gains first strike until end of turn.
• Tap target creature.

## Shadow, Mysterious Assassin
{2}{B} — Legendary Creature — Human Assassin — 3/3 — rare
Deathtouch
Throw — Whenever Shadow deals combat damage to a player, you may sacrifice another nonland permanent. If you do, draw two cards and each opponent loses life equal to the mana value of the sacrificed permanent.

## Command Subadjunct
{W} — Artifact Creature — Borg — 2/1 — uncommon
Artifact creatures you control have vigilance.

## Nin, the Pain Artist
{U}{R} — Legendary Creature — Vedalken Wizard — 1/1 — rare
{X}{U}{R}, {T}: Nin deals X damage to target creature. That creature's controller draws X cards.

## Ambulatory Edifice
{2}{B} — Artifact Creature — Phyrexian Construct — 3/2 — uncommon
When this creature enters, you may pay 2 life. When you do, target creature gets -1/-1 until end of turn.

## Hivestone
{2} — Artifact — rare
Creatures you control are Slivers in addition to their other creature types.

## Brinebarrow Intruder
{U} — Creature — Human Rogue — 1/2 — common
Flash
When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

## Raise Dead
{B} — Sorcery — common
Return target creature card from your graveyard to your hand.

## Leaf-Crowned Elder
{2}{G}{G} — Creature — Treefolk Shaman — 3/5 — rare
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, you may play that card without paying its mana cost.

## Squee, Dubious Monarch
{2}{R} — Legendary Creature — Goblin Noble — 2/2 — rare
Haste
Whenever Squee attacks, create a 1/1 red Goblin creature token that's tapped and attacking.
You may cast this card from your graveyard by paying {3}{R} and exiling four other cards from your graveyard rather than paying its mana cost.

## Cloak of Feathers
{U} — Sorcery — common
Target creature gains flying until end of turn.
Draw a card.

## Starfleet Communicator
{3} — Artifact — Communicator Equipment — rare
When you cast this spell, copy it. (The copy becomes a token.)
Equipped creature has "Whenever this creature attacks, draw X cards, then you may put up to X land cards from your hand onto the battlefield tapped, where X is the number of other creatures you control with a Communicator attached to them."
Equip {1}

## Scattershot
{2}{R} — Instant — common
Scattershot deals 1 damage to target creature.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Shapers of Nature
{1}{G}{U} — Creature — Merfolk Shaman — 3/3 — uncommon
{3}{G}: Put a +1/+1 counter on target creature.
{2}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Refreshing Rain
{3}{G} — Instant — uncommon
If an opponent controls a Swamp and you control a Forest, you may cast this spell without paying its mana cost.
Target player gains 6 life.

## Kithkin Zephyrnaut
{2}{W} — Creature — Kithkin Soldier — 2/2 — common
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, this creature gets +2/+2 and gains flying and vigilance until end of turn.

## Flesh Allergy
{2}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature. Its controller loses life equal to the number of creatures that died this turn.

## Sinister Concoction
{B} — Enchantment — uncommon
{B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

## Aggressive Sabotage
{2}{B} — Sorcery — common
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Target player discards two cards. If this spell was kicked, it deals 3 damage to that player.

## Reroute Systems
{W} — Instant — uncommon
Choose one —
• Target artifact or creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)
• Reroute Systems deals 2 damage to target tapped creature.

## Alesha, Who Smiles at Death
{2}{R} — Legendary Creature — Human Warrior — 3/2 — rare
First strike
Whenever Alesha attacks, you may pay {W/B}{W/B}. If you do, return target creature card with power 2 or less from your graveyard to the battlefield tapped and attacking.

## Virtus the Veiled
{2}{B} — Legendary Creature — Azra Assassin — 1/1 — rare
Partner with Gorm the Great (When this creature enters, target player may put Gorm into their hand from their library, then shuffle.)
Deathtouch
Whenever Virtus deals combat damage to a player, that player loses half their life, rounded up.

## Jegantha, the Wellspring
{4}{R/G} — Legendary Creature — Elemental Elk — 5/5 — rare
Companion — No card in your starting deck has more than one of the same mana symbol in its mana cost. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
{T}: Add {W}{U}{B}{R}{G}. This mana can't be spent to pay generic mana costs.

## Segmented Wurm
{3}{R}{G} — Creature — Wurm — 5/5 — uncommon
Whenever this creature becomes the target of a spell or ability, put a -1/-1 counter on it.

## Woodcloaker
{5}{G} — Creature — Elf — 3/3 — common
Morph {2}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gains trample until end of turn.

## Goblin War Drums
{2}{R} — Enchantment — uncommon
Creatures you control have menace. (They can't be blocked except by two or more creatures.)

## Orb of Dragonkind
{1}{R} — Artifact — rare
{1}, {T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon spells or activate abilities of Dragons.
{R}, {T}, Sacrifice this artifact: Look at the top seven cards of your library. You may reveal a Dragon card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Misthollow Griffin
{2}{U}{U} — Creature — Griffin — 3/3 — mythic
Flying
You may cast this card from exile.

## Fire Lord Azula
{1}{U}{B}{R} — Legendary Creature — Human Noble — 4/4 — rare
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Whenever you cast a spell while Fire Lord Azula is attacking, copy that spell. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Fatigue
{1}{U} — Sorcery — common
Target player skips their next draw step.

## Knight Exemplar
{1}{W}{W} — Creature — Human Knight — 2/2 — rare
First strike (This creature deals combat damage before creatures without first strike.)
Other Knight creatures you control get +1/+1 and have indestructible. (Damage and effects that say "destroy" don't destroy them.)

## Hearthhull, the Worldseed
{1}{B}{R}{G} — Legendary Artifact — Spacecraft — 6/7 — mythic
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
2+ | {1}, {T}, Sacrifice a land: Draw two cards. You may play an additional land this turn.
8+ | Flying, vigilance, haste
Whenever you sacrifice a land, each opponent loses 2 life.

## Ulamog, the Infinite Gyre
{11} — Legendary Creature — Eldrazi — 10/10 — mythic
When you cast this spell, destroy target permanent.
Indestructible
Annihilator 4 (Whenever this creature attacks, defending player sacrifices four permanents of their choice.)
When Ulamog is put into a graveyard from anywhere, its owner shuffles their graveyard into their library.

## Echo Chamber
{4} — Artifact — rare
{4}, {T}: An opponent chooses target creature they control. Create a token that's a copy of that creature. That token gains haste until end of turn. Exile the token at the beginning of the next end step. Activate only as a sorcery.

## Gisa's Favorite Shovel
{1}{B} — Legendary Artifact — Equipment — mythic
Equipped creature gets +2/+0 and has menace.
Whenever equipped creature attacks, defending player sacrifices a creature of their choice. If they do, you create a Walker token.
Equip {4}

## Nevinyrral's Disk
{4} — Artifact — rare
This artifact enters tapped.
{1}, {T}: Destroy all artifacts, creatures, and enchantments.

## Scourge of Numai
{3}{B} — Creature — Demon Spirit — 4/4 — uncommon
At the beginning of your upkeep, you lose 2 life if you don't control an Ogre.

## Hero of the Pride
{1}{W} — Creature — Cat Soldier — 2/2 — common
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

## Cmdr. Troi, Outgoing Empath
{2}{U}{R} — Legendary Creature — Betazoid Human Advisor — 3/3 — rare
Vigilance
{T}: Target opponent whose turn it is may cast a spell from their hand without paying its mana cost. If they do, you copy that spell. You may choose new targets for the copy. If they don't, you draw a card.

## Makindi Ox
{4}{W} — Creature — Ox — 4/4 — common
Landfall — Whenever a land you control enters, tap target creature an opponent controls.

## Goblin Heelcutter
{3}{R} — Creature — Goblin Berserker — 3/2 — common
Whenever this creature attacks, target creature can't block this turn.
Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Goblin Machinist
{4}{R} — Creature — Goblin — 0/5 — uncommon
{2}{R}: Reveal cards from the top of your library until you reveal a nonland card. This creature gets +X/+0 until end of turn, where X is that card's mana value. Put the revealed cards on the bottom of your library in any order.

## Sokka's Sword Training
{1}{W} — Instant — Lesson — common
Target creature gets +2/+2 until end of turn.
Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Fearsome Awakening
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. If it's a Dragon, put two +1/+1 counters on it.

## Illusory Ambusher
{4}{U} — Creature — Cat Illusion — 4/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Whenever this creature is dealt damage, draw that many cards.

## Weathered Bodyguards
{5}{W} — Creature — Human Soldier — 2/5 — rare
As long as this creature is untapped, all combat damage that would be dealt to you by unblocked creatures is dealt to this creature instead.
Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Ratadrabik of Urborg
{2}{W}{B} — Legendary Creature — Zombie Wizard — 3/3 — rare
Vigilance, ward {2}
Other Zombies you control have vigilance.
Whenever another legendary creature you control dies, create a token that's a copy of that creature, except it's not legendary and it's a 2/2 black Zombie in addition to its other colors and types.

## Kellan, Planar Trailblazer
{R} — Legendary Creature — Human Faerie Scout — 2/1 — rare
{1}{R}: If Kellan is a Scout, it becomes a Human Faerie Detective and gains "Whenever Kellan deals combat damage to a player, exile the top card of your library. You may play that card this turn."
{2}{R}: If Kellan is a Detective, it becomes a 3/2 Human Faerie Rogue and gains double strike.

## Oona's Grace
{2}{U} — Instant — common
Target player draws a card.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Ghastly Remains
{B}{B}{B} — Creature — Zombie — 0/0 — rare
Amplify 1 (As this creature enters, put a +1/+1 counter on it for each Zombie card you reveal in your hand.)
At the beginning of your upkeep, if this card is in your graveyard, you may pay {B}{B}{B}. If you do, return it to your hand.

## Delayed Blast Fireball
{1}{R}{R} — Instant — rare
Delayed Blast Fireball deals 2 damage to each opponent and each creature they control. If this spell was cast from exile, it deals 5 damage to each opponent and each creature they control instead.
Foretell {4}{R}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Sticky Fingers
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has menace and "Whenever this creature deals combat damage to a player, create a Treasure token." (It can't be blocked except by two or more creatures. The token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
When enchanted creature dies, draw a card.

## Bolrac-Clan Crusher
{3}{R}{G} — Creature — Ogre Warrior — 4/4 — uncommon
{T}, Remove a +1/+1 counter from a creature you control: This creature deals 2 damage to any target.

## Titan Hunter
{4}{B} — Creature — Human Warrior — 4/5 — rare
At the beginning of each player's end step, if no creatures died this turn, this creature deals 4 damage to that player.
{1}{B}, Sacrifice a creature: You gain 4 life.

## Ragefire
{1}{R} — Sorcery — common
Ragefire deals 3 damage to target creature.

## Pilgrim of Justice
{2}{W} — Creature — Human Cleric — 1/3 — common
Protection from red
{W}, Sacrifice this creature: The next time a red source of your choice would deal damage this turn, prevent that damage.

## Sabertooth Outrider
{3}{R} — Creature — Human Warrior — 4/2 — common
Trample
Formidable — Whenever this creature attacks, if creatures you control have total power 8 or greater, this creature gains first strike until end of turn.

## Assault Formation
{1}{G} — Enchantment — rare
Each creature you control assigns combat damage equal to its toughness rather than its power.
{G}: Target creature with defender can attack this turn as though it didn't have defender.
{2}{G}: Creatures you control get +0/+1 until end of turn.

## Karfell Kennel-Master
{4}{B} — Creature — Zombie Berserker — 4/4 — common
When this creature enters, up to two target creatures each get +1/+0 and gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Sawtusk Demolisher
{4}{G}{G} — Creature — Beast — 6/6 — rare
Mutate {3}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Trample
Whenever this creature mutates, destroy target noncreature permanent. Its controller creates a 3/3 green Beast creature token.

## Enthralling Victor
{3}{R} — Creature — Human Warrior — 3/2 — uncommon
When this creature enters, gain control of target creature an opponent controls with power 2 or less until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

## Chant of the Skifsang
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -13/-0.

## Cosmic Cube
{5} — Artifact — mythic
Ward {2}
Whenever you attack, look at the top six cards of your library. You may cast a spell from among them with mana value less than or equal to the greatest power among attacking creatures you control without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Munitions Enthusiast
{1}{R} — Creature — Klingon Warrior — 3/2 — uncommon
Trample
When this creature dies, it deals 1 damage to any target.

## Tower of Fortunes
{4} — Artifact — rare
{8}, {T}: Draw four cards.

## Adeliz, the Cinder Wind
{1}{U}{R} — Legendary Creature — Human Wizard — 2/2 — uncommon
Flying, haste
Whenever you cast an instant or sorcery spell, Wizards you control get +1/+1 until end of turn.

## Akawalli, the Seething Tower
{1}{B}{G} — Legendary Creature — Fungus — 3/3 — uncommon
Descend 4 — As long as there are four or more permanent cards in your graveyard, Akawalli gets +2/+2 and has trample.
Descend 8 — As long as there are eight or more permanent cards in your graveyard, Akawalli gets an additional +2/+2 and can't be blocked by more than one creature.

## Lucid Dreams
{3}{U}{U} — Sorcery — uncommon
Draw X cards, where X is the number of card types among cards in your graveyard.

## Wandering Wolf
{1}{G} — Creature — Wolf — 2/1 — common
Creatures with power less than this creature's power can't block it.

## Crow of Dark Tidings
{2}{B} — Creature — Zombie Bird — 2/1 — common
Flying
When this creature enters or dies, mill two cards. (Put the top two cards of your library into your graveyard.)

## Engineered Explosives
{X} — Artifact — rare
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
{2}, Sacrifice this artifact: Destroy each nonland permanent with mana value equal to the number of charge counters on this artifact.

## Show and Tell
{2}{U} — Sorcery — mythic
Each player may put an artifact, creature, enchantment, or land card from their hand onto the battlefield.

## Samite Herbalist
{1}{W} — Creature — Human Cleric — 2/1 — common
Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Virulent Plague
{2}{B} — Enchantment — uncommon
Creature tokens get -2/-2.

## Chekov and McCoy
{3}{G}{U} — Legendary Creature — Human Pilot Doctor — 3/3 — rare
Whenever you put one or more +1/+1 counters on Chekov and McCoy, you may draw that many cards. Do this only once each turn.

## Sorin Markov
{3}{B}{B}{B} — Legendary Planeswalker — Sorin — mythic
+2: Sorin Markov deals 2 damage to any target and you gain 2 life.
−3: Target opponent's life total becomes 10.
−7: You control target player during that player's next turn.

## Sharae of Numbing Depths
{2}{W}{U} — Legendary Creature — Merfolk Wizard — 2/3 — uncommon
When Sharae enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you tap one or more untapped creatures your opponents control, draw a card. This ability triggers only once each turn.

## Shower of Coals
{3}{R}{R} — Sorcery — uncommon
Shower of Coals deals 2 damage to each of up to three targets.
Threshold — Shower of Coals deals 4 damage to each of those permanents and/or players instead if there are seven or more cards in your graveyard.

## All That Glitters
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 for each artifact and/or enchantment you control.

## Abaddon the Despoiler
{2}{U}{B}{R} — Legendary Creature — Astartes Warrior — 5/5 — mythic
Trample
Mark of Chaos Ascendant — During your turn, spells you cast from your hand with mana value X or less have cascade, where X is the total amount of life your opponents have lost this turn.

## Insidious Will
{2}{U}{U} — Instant — rare
Choose one —
• Counter target spell.
• You may choose new targets for target spell.
• Copy target instant or sorcery spell. You may choose new targets for the copy.

## Glissa Sunseeker
{2}{G}{G} — Legendary Creature — Elf Warrior — 3/2 — rare
First strike
{T}: Destroy target artifact if its mana value is equal to the amount of unspent mana you have.

## Unstable Amulet
{1}{R} — Artifact — uncommon
When this artifact enters, you get {E}{E} (two energy counters).
Whenever you cast a spell from anywhere other than your hand, this artifact deals 1 damage to each opponent.
{T}, Pay {E}{E}: Exile the top card of your library. You may play it until you exile another card with this artifact.

## Disruptive Student
{2}{U} — Creature — Human Wizard — 1/1 — common
{T}: Counter target spell unless its controller pays {1}.

## Green Sun's Zenith
{X}{G} — Sorcery — rare
Search your library for a green creature card with mana value X or less, put it onto the battlefield, then shuffle. Shuffle Green Sun's Zenith into its owner's library.

## Vedalken Archmage
{2}{U}{U} — Creature — Vedalken Wizard — 0/2 — rare
Whenever you cast an artifact spell, draw a card.

## Metathran Elite
{1}{U}{U} — Creature — Metathran Soldier — 2/3 — uncommon
This creature can't be blocked as long as it's enchanted.

## Maestros Theater
(no cost) — Land — common
When this land enters, sacrifice it. When you do, search your library for a basic Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle and you gain 1 life.

## Triarch Stalker
{3}{B}{B} — Artifact Creature — Necron — 4/5 — rare
Targeting Relay — At the beginning of combat on your turn, choose an opponent.
Creatures attacking the last chosen player have menace.

## Shroudstomper
{3}{W}{W}{B}{B} — Creature — Elemental — 5/5 — uncommon
Deathtouch
Whenever this creature enters or attacks, each opponent loses 2 life. You gain 2 life and draw a card.

## Ghitu Amplifier
{1}{R} — Creature — Human Wizard — 1/2 — common
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
When this creature enters, if it was kicked, return target creature an opponent controls to its owner's hand.
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Neurok Transmuter
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
{U}: Target creature becomes an artifact in addition to its other types until end of turn.
{U}: Until end of turn, target artifact creature becomes blue and isn't an artifact.

## Fiery Encore
{4}{R} — Sorcery — rare
Discard a card, then draw a card. When you discard a nonland card this way, Fiery Encore deals damage equal to that card's mana value to target creature or planeswalker.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Jodah's Avenger
{5}{U} — Creature — Shapeshifter — 4/4 — uncommon
{0}: Until end of turn, this creature gets -1/-1 and gains your choice of double strike, protection from red, vigilance, or shadow. (A creature with shadow can block or be blocked by only creatures with shadow.)

## Hollowhenge Scavenger
{3}{G}{G} — Creature — Elemental — 4/5 — uncommon
Morbid — When this creature enters, if a creature died this turn, you gain 5 life.

## Bighorner Rancher
{4}{G} — Creature — Human Ranger — 2/5 — uncommon
Vigilance
{T}: Add an amount of {G} equal to the greatest power among creatures you control.
Sacrifice this creature: You gain life equal to the greatest toughness among other creatures you control.

## Sinister Waltz
{3}{B}{R} — Sorcery — rare
Choose three target creature cards in your graveyard. Return two of them at random to the battlefield and put the other on the bottom of your library.

## Extinction
{4}{B} — Sorcery — rare
Destroy all creatures of the creature type of your choice.

## Maarika, Brutal Gladiator
{2}{B}{R}{G} — Legendary Creature — Human Warrior — 7/4 — rare
Maarika, Brutal Gladiator must be blocked if able.
As long as it's your turn, Maarika has indestructible.
Whenever Maarika deals damage to a creature, if that creature was dealt excess damage this turn, that creature's controller sacrifices a noncreature, nonland permanent.

## Anticausal Vestige
{6} — Creature — Eldrazi — 7/5 — rare
When this creature leaves the battlefield, draw a card, then you may put a permanent card with mana value less than or equal to the number of lands you control from your hand onto the battlefield tapped.
Warp {4} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Sierra, Nuka's Biggest Fan
{3}{W} — Legendary Creature — Human Citizen — 3/4 — rare
The Nuka-Cola Challenge — Whenever one or more creatures you control deal combat damage to a player, put a quest counter on Sierra and create a Food token.
Whenever you sacrifice a Food, target creature you control gets +X/+X until end of turn, where X is the number of quest counters on Sierra.

## Drake Hatcher
{1}{U} — Creature — Human Wizard — 1/3 — rare
Vigilance, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, put that many incubation counters on it.
Remove three incubation counters from this creature: Create a 2/2 blue Drake creature token with flying.

## Thunderhawk Gunship
{6} — Artifact — Vehicle — 6/6 — rare
Flying
When this Vehicle enters, create two 2/2 white Astartes Warrior creature tokens with vigilance.
Whenever this Vehicle attacks, attacking creatures you control gain flying until end of turn.
Crew 2

## Jurin, Leading the Charge
{4}{R}{R} — Legendary Creature — Human Barbarian — 4/6 — rare
Haste
Jurin must be blocked if able.
Whenever Jurin attacks, each creature you control attacking a player gets +1/+0 until end of turn for each creature that player controls.

## Tidecaller Mentor
{1}{U}{B} — Creature — Rat Wizard — 3/3 — uncommon
Menace
Threshold — When this creature enters, if there are seven or more cards in your graveyard, return up to one target nonland permanent to its owner's hand.

## Ancient Adamantoise
{5}{G}{G}{G} — Creature — Turtle — 8/20 — mythic
Vigilance, ward {3}
Damage isn't removed from this creature during cleanup steps.
All damage that would be dealt to you and other permanents you control is dealt to this creature instead.
When this creature dies, exile it and create ten tapped Treasure tokens.

## Greymond, Avacyn's Stalwart
{2}{W}{W} — Legendary Creature — Human Soldier — 3/4 — mythic
As Greymond, Avacyn's Stalwart enters, choose two abilities from among first strike, vigilance, and lifelink.
Humans you control have each of the chosen abilities.
As long as you control four or more Humans, Humans you control get +2/+2.

## Sphinx of New Prahv
{W}{W}{U}{U} — Creature — Sphinx — 4/3 — uncommon
Flying, vigilance
Spells your opponents cast that target this creature cost {2} more to cast.

## Castle Raptors
{4}{W} — Creature — Bird Soldier — 3/3 — common
Flying
As long as this creature is untapped, it gets +0/+2.

## Andúril, Flame of the West
{3} — Legendary Artifact — Equipment — mythic
Equipped creature gets +3/+1.
Whenever equipped creature attacks, create two tapped 1/1 white Spirit creature tokens with flying. If that creature is legendary, instead create two of those tokens that are tapped and attacking.
Equip {2}

## Aspect of Hydra
{G} — Instant — common
Target creature gets +X/+X until end of turn, where X is your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Norin, Swift Survivalist
{R} — Legendary Creature — Human Coward — 2/1 — uncommon
Norin can't block.
Whenever a creature you control becomes blocked, you may exile it. You may play that card from exile this turn.

## Bilbo, Unexpected Adventurer
{3}{W} — Legendary Creature — Halfling Rogue — 2/2 — mythic
Bilbo can't be blocked by creatures with power 3 or greater.
Whenever Bilbo deals combat damage to a player or battle, put up to one target nonland permanent card with mana value 3 or less from a graveyard onto the battlefield under its owner's control.

## Bane of the Living
{2}{B}{B} — Creature — Insect — 4/3 — rare
Morph {X}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, all creatures get -X/-X until end of turn.

## Loxodon Sergeant
{3}{W} — Creature — Elephant Soldier — 3/3 — common
Vigilance
When this creature enters, other creatures you control gain vigilance until end of turn.

## Serpentine Curve
{3}{U} — Sorcery — common
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

## Scroll of the Masters
{2} — Artifact — rare
Whenever you cast a noncreature spell, put a lore counter on this artifact.
{3}, {T}: Target creature you control gets +1/+1 until end of turn for each lore counter on this artifact.

## Landslide
{R} — Sorcery — uncommon
Sacrifice any number of Mountains. Landslide deals that much damage to target player or planeswalker.

## Gastal Blockbuster
{2}{R} — Creature — Human Berserker — 3/2 — common
When this creature enters, you may sacrifice a creature or Vehicle. When you do, destroy target artifact an opponent controls.

## Phantasmal Shieldback
{U} — Creature — Turtle Illusion — 1/3 — uncommon
When this creature becomes the target of a spell or ability, sacrifice it.
When this creature dies, draw a card.

## Fury
{3}{R}{R} — Creature — Elemental Incarnation — 3/3 — mythic
Double strike
When this creature enters, it deals 4 damage divided as you choose among any number of target creatures and/or planeswalkers.
Evoke—Exile a red card from your hand.

## Spectral Reserves
{3}{W} — Sorcery — common
Create two 1/1 white Spirit creature tokens with flying. You gain 2 life.

## Aura Mutation
{G}{W} — Instant — rare
Destroy target enchantment. Create X 1/1 green Saproling creature tokens, where X is that enchantment's mana value.

## Dragon Engine
{3} — Artifact Creature — Dragon Construct — 1/3 — common
{2}: This creature gets +1/+0 until end of turn.

## Ghostfire
{2}{R} — Instant — common
Ghostfire is colorless.
Ghostfire deals 3 damage to any target.

## Copper Gnomes
{2} — Artifact Creature — Gnome — 1/1 — rare
{4}, Sacrifice this creature: You may put an artifact card from your hand onto the battlefield.

## Bladewing, Deathless Tyrant
{5}{B}{R} — Legendary Creature — Dragon Skeleton — 6/6 — rare
Flying, haste
Whenever Bladewing deals combat damage to a player or planeswalker, for each creature card in your graveyard, create a 2/2 black Zombie Knight creature token with menace.

## Carven Caryatid
{1}{G}{G} — Creature — Spirit — 2/5 — uncommon
Defender (This creature can't attack.)
When this creature enters, draw a card.

## Ballista Watcher // Ballista Wielder
{2}{R}{R} — Creature — Human Soldier Werewolf // Creature — Werewolf — 4/3 — uncommon
{2}{R}, {T}: This creature deals 1 damage to any target.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {2}{R}: This creature deals 1 damage to any target. A creature dealt damage this way can't block this turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Glassworks // Shattered Yard
{2}{R} // {4}{R} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, this Room deals 4 damage to target creature an opponent controls.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // At the beginning of your end step, this Room deals 1 damage to each opponent.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Steadfast Armasaur
{3}{W} — Creature — Dinosaur — 2/3 — uncommon
Vigilance
{1}{W}, {T}: This creature deals damage equal to its toughness to target creature blocking or blocked by it.

## Arc-Slogger
{3}{R}{R} — Creature — Beast — 4/5 — rare
{R}, Exile the top ten cards of your library: This creature deals 2 damage to any target.

## Curse-Marred Demon
{2}{R}{R} — Creature — Demon — 4/4 — rare
Flying, trample
When this creature enters, search your library for a card, put it into your hand, shuffle, then discard a card at random.

## Lake-town Mariners // Gone Fishing
{4}{U}{U} // {3}{U} — Creature — Human Citizen // Instant — Adventure — 6/5 — uncommon
Vigilance
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) // Exile two target creatures and/or lands you control, then return them to the battlefield under their owner's control.

## Bazaar Krovod
{4}{W} — Creature — Beast — 2/5 — uncommon
Whenever this creature attacks, another target attacking creature gets +0/+2 until end of turn. Untap that creature.

## Sphinx of the Final Word
{5}{U}{U} — Creature — Sphinx — 5/5 — mythic
This spell can't be countered.
Flying
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Instant and sorcery spells you control can't be countered.

## Menacing Ogre
{3}{R}{R} — Creature — Ogre — 3/3 — rare
Trample, haste
When this creature enters, each player secretly chooses a number. Then those numbers are revealed. Each player with the highest number loses that much life. If you are one of those players, put two +1/+1 counters on this creature.

## Sluggishness
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't block.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Gnarled Effigy
{4} — Artifact — uncommon
{4}, {T}: Put a -1/-1 counter on target creature.

## Street Wraith
{3}{B}{B} — Creature — Wraith — 3/4 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
Cycling—Pay 2 life. (Pay 2 life, Discard this card: Draw a card.)

## Vraska's Fall
{2}{B} — Instant — common
Each opponent sacrifices a creature or planeswalker of their choice and gets a poison counter.

## Heirs of Stromkirk
{2}{R}{R} — Creature — Vampire — 2/2 — common
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Sudden Strike
{1}{W} — Instant — uncommon
Destroy target attacking or blocking creature.

## Mark of Fury
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has haste.
At the beginning of the end step, return this Aura to its owner's hand.

## Dispatch
{W} — Instant — uncommon
Tap target creature.
Metalcraft — If you control three or more artifacts, exile that creature.

## Pyrite Spellbomb
{1} — Artifact — common
{R}, Sacrifice this artifact: It deals 2 damage to any target.
{1}, Sacrifice this artifact: Draw a card.

## Vampire Bats
{B} — Creature — Bat — 0/1 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
{B}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

## One Thousand Lashes
{2}{W}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.
At the beginning of the upkeep of enchanted creature's controller, that player loses 1 life.

## Loam Larva
{1}{G} — Creature — Insect — 1/3 — common
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Thrill of the Hunt
{G} — Instant — common
Target creature gets +1/+2 until end of turn.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Leyline Prowler
{1}{B}{G} — Creature — Nightmare Beast — 2/3 — uncommon
Deathtouch, lifelink
{T}: Add one mana of any color.

## Savage Surge
{1}{G} — Instant — common
Target creature gets +2/+2 until end of turn. Untap that creature.

## Encroaching Mycosynth
{3}{U} — Artifact — rare
Nonland permanents you control are artifacts in addition to their other types. The same is true for permanent spells you control and nonland permanent cards you own that aren't on the battlefield.

## Gratuitous Violence
{2}{R}{R}{R} — Enchantment — rare
If a creature you control would deal damage to a permanent or player, it deals double that damage instead.

## Selvala, Explorer Returned
{1}{G}{W} — Legendary Creature — Elf Scout — 2/4 — rare
Parley — {T}: Each player reveals the top card of their library. For each nonland card revealed this way, add {G} and you gain 1 life. Then each player draws a card. (Activate only as an instant.)

## Favorable Winds
{1}{U} — Enchantment — uncommon
Creatures you control with flying get +1/+1.

## Dwarven Vigilantes
{2}{R} — Creature — Dwarf — 2/2 — common
Whenever this creature attacks and isn't blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

## Powder Ganger
{2}{R} — Creature — Human Rogue — 2/2 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
When this creature enters, destroy up to one target artifact.

## Sunflare Shaman
{1}{R} — Creature — Elemental Shaman — 2/1 — common
{1}{R}, {T}: This creature deals X damage to any target and X damage to itself, where X is the number of Elemental cards in your graveyard.

## Inevitable End
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "At the beginning of your upkeep, sacrifice a creature."

## Norwood Riders
{3}{G} — Creature — Elf — 3/3 — common
This creature can't be blocked by more than one creature.

## Solitary Cell
{R}{W} — Artifact — rare
When this artifact enters, exile target nonland permanent an opponent controls with mana value 3 or less until this artifact leaves the battlefield.
{1}, {T}, Discard a legendary card: Draw a card.

## Wall of Lost Thoughts
{1}{U} — Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
When this creature enters, target player mills four cards. (They put the top four cards of their library into their graveyard.)

## Multani's Decree
{3}{G} — Sorcery — common
Destroy all enchantments. You gain 2 life for each enchantment destroyed this way.

## Sudden Setback
{2}{U}{U} — Instant — uncommon
The owner of target spell or nonland permanent puts it on their choice of the top or bottom of their library.

## Selesnya Eulogist
{2}{G} — Creature — Centaur Druid — 3/3 — rare
{2}{G}: Exile target creature card from a graveyard, then populate. (Create a token that's a copy of a creature token you control.)

## Lingering Phantom
{5}{B} — Creature — Spirit — 5/4 — uncommon
Whenever you cast a historic spell, you may pay {B}. If you do, return this card from your graveyard to your hand. (Artifacts, legendaries, and Sagas are historic.)

## Spitfire Lagac
{3}{R} — Creature — Lizard — 3/4 — common
Landfall — Whenever a land you control enters, this creature deals 1 damage to each opponent.

## Poison-Tip Archer
{2}{B}{G} — Creature — Elf Archer — 2/3 — uncommon
Reach (This creature can block creatures with flying.)
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever another creature dies, each opponent loses 1 life.

## Omenpath to Naya
(no cost) — Land — Omenpath — rare
Vanishing 4 (This land enters the battlefield with four time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
{T}: Add {R}, {G}, or {W}.

## Obsidian Acolyte
{1}{W} — Creature — Human Cleric — 1/1 — common
Protection from black
{W}: Target creature gains protection from black until end of turn.

## Peema Trailblazer
{2}{G} — Creature — Elephant Warrior — 3/3 — rare
Trample
Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).
Exhaust — Pay six {E}: Put two +1/+1 counters on this creature. Then draw cards equal to the greatest power among creatures you control. (Activate each exhaust ability only once.)

## Sentinel's Mark
{1}{W} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets +1/+2 and has vigilance.
Addendum — When this Aura enters, if you cast it during your main phase, enchanted creature gains lifelink until end of turn.

## Stormsplitter
{3}{R} — Creature — Otter Wizard — 1/4 — mythic
Haste
Whenever you cast an instant or sorcery spell, create a token that's a copy of this creature. Exile that token at the beginning of the next end step.

## Leyline of Singularity
{2}{U}{U} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
All nonland permanents are legendary.

## Brood Weaver
{3}{G} — Creature — Spider — 2/4 — uncommon
Reach
When this creature dies, create a 1/2 green Spider creature token with reach.

## Saruman, the White Hand
{1}{U}{B}{R} — Legendary Creature — Avatar Wizard — 2/5 — mythic
Whenever you cast a noncreature spell, amass Orcs X, where X is that spell's mana value. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
Goblins and Orcs you control have ward {2}.

## Underrealm Lich
{3}{B}{G} — Creature — Zombie Elf Shaman — 4/3 — mythic
If you would draw a card, instead look at the top three cards of your library, then put one into your hand and the rest into your graveyard.
Pay 4 life: This creature gains indestructible until end of turn. Tap it.

## Invasion of New Capenna // Holy Frazzle-Cannon
{W}{B} — Battle — Siege // Artifact — Equipment — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, you may sacrifice an artifact or creature. When you do, exile target artifact or creature an opponent controls. // Whenever equipped creature attacks, put a +1/+1 counter on that creature and each other creature you control that shares a creature type with it.
Equip {1}

## Balshan Griffin
{3}{U}{U} — Creature — Griffin — 3/2 — uncommon
Flying
{1}{U}, Discard a card: Return this creature to its owner's hand.

## Lurking Lizards
{1}{G} — Creature — Lizard Villain — 1/3 — common
Trample
Whenever you cast a spell with mana value 4 or greater, put a +1/+1 counter on this creature.

## Chains of Custody
{2}{W} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, exile target nonland permanent an opponent controls until this Aura leaves the battlefield.
Enchanted creature has ward {2}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

## Rebound
{1}{U} — Instant — uncommon
Change the target of target spell that targets only a player. The new target must be a player.

## Evolutionary Leap
{1}{G} — Enchantment — rare
{G}, Sacrifice a creature: Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Summary Dismissal
{2}{U}{U} — Instant — uncommon
Exile all other spells and counter all abilities.

## Urza's Sylex
{3} — Legendary Artifact — mythic
{2}{W}{W}, {T}, Exile Urza's Sylex: Each player chooses six lands they control. Destroy all other permanents. Activate only as a sorcery.
When Urza's Sylex is put into exile from the battlefield, you may pay {2}. If you do, search your library for a planeswalker card, reveal it, put it into your hand, then shuffle.

## Vodalian Mystic
{1}{U} — Creature — Merfolk Wizard — 1/1 — uncommon
{T}: Target instant or sorcery spell becomes the color of your choice.
