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

## Woodland Acolyte // Mend the Wilds
{2}{W} // {G} — Creature — Human Cleric // Instant — Adventure — 2/2 — uncommon
When this creature enters, draw a card. // Put target permanent card from your graveyard on top of your library. (Then exile this card. You may cast the creature later from exile.)

## Phyrexian Bloodstock
{4}{B} — Creature — Phyrexian Zombie — 3/3 — common
When this creature leaves the battlefield, destroy target white creature. It can't be regenerated.

## Tinker's Tote
{2}{W} — Artifact — common
When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
{W}, Sacrifice this artifact: You gain 3 life.

## Kavaron Skywarden
{4}{R} — Creature — Kavu Soldier — 4/5 — common
Reach
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

## Wear Away
{G}{G} — Instant — Arcane — common
Destroy target artifact or enchantment.
Splice onto Arcane {3}{G} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Judith, Carnage Connoisseur
{3}{B}{R} — Legendary Creature — Human Shaman — 3/4 — rare
Whenever you cast an instant or sorcery spell, choose one —
• That spell gains deathtouch and lifelink.
• Create a 2/2 red Imp creature token with "When this token dies, it deals 2 damage to each opponent."

## Blade of Shared Souls
{2}{U} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Whenever this Equipment becomes attached to a creature, for as long as this Equipment remains attached to it, you may have that creature become a copy of another target creature you control.
Equip {2}

## Ogre's Cleaver
{2} — Artifact — Equipment — uncommon
Equipped creature gets +5/+0.
Equip {5}

## Kalitas, Bloodchief of Ghet
{5}{B}{B} — Legendary Creature — Vampire Warrior — 5/5 — mythic
{B}{B}{B}, {T}: Destroy target creature. If that creature dies this way, create a black Vampire creature token. Its power is equal to that creature's power and its toughness is equal to that creature's toughness.

## Onyx Mage
{1}{B} — Creature — Human Wizard — 2/1 — uncommon
{1}{B}: Target creature you control gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Petalmane Baku
{1}{G} — Creature — Spirit — 1/2 — common
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
{1}, Remove X ki counters from this creature: Add X mana of any one color.

## Slab Hammer
{2} — Artifact — Equipment — uncommon
Whenever equipped creature attacks, you may return a land you control to its owner's hand. If you do, the creature gets +2/+2 until end of turn.
Equip {2}

## Wildwood Geist
{4}{G} — Creature — Spirit — 3/3 — common
During your turn, this creature gets +2/+2.

## Bring the Ending
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}.
Corrupted — Counter that spell instead if its controller has three or more poison counters.

## Gemcutter Buccaneer
{3}{R} — Creature — Orc Pirate Artificer — 1/3 — rare
Whenever this creature or another Pirate you control enters, create a tapped Treasure token.
Treasures you control are Equipment in addition to their other types and have "Equipped creature gets +2/+0," equip Pirate {1}, and equip {3}.

## Necromaster Dragon
{3}{U}{B} — Creature — Dragon — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, you may pay {2}. If you do, create a 2/2 black Zombie creature token and each opponent mills two cards.

## Attuma, Atlantean Warlord
{2}{U}{U} — Legendary Creature — Merfolk Warrior Villain — 3/4 — uncommon
Other Merfolk you control get +1/+1.
Whenever one or more Merfolk you control attack a player, draw a card.

## Hormagaunt Horde
{X}{G} — Creature — Tyranid — 1/1 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Endless Swarm — Whenever a land you control enters, you may pay {2}{G}. If you do, return this card from your graveyard to your hand.

## Dark Remedy
{1}{B} — Instant — common
Target creature gets +1/+3 until end of turn.

## Strength of the Pack
{4}{G}{G} — Sorcery — uncommon
Put two +1/+1 counters on each creature you control.

## Jhessian Balmgiver
{1}{W}{U} — Creature — Human Cleric — 1/1 — uncommon
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
{T}: Target creature can't be blocked this turn.

## Lava Dart
{R} — Instant — common
Lava Dart deals 1 damage to any target.
Flashback—Sacrifice a Mountain. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## The Fantastic Four
{R}{G}{W}{U} — Legendary Creature — Human Hero — 4/4 — mythic
When The Fantastic Four enter and whenever you cast a spell with power, toughness, or mana value 4, choose one that hasn't been chosen this turn.
• Create a 0/4 colorless Wall creature token with defender.
• The Fantastic Four deal 3 damage to each opponent.
• Put two +1/+1 counters on target creature.
• Draw a card.

## Recantation
{3}{U}{U} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{U}, Sacrifice this enchantment: Return up to X target permanents to their owners' hands, where X is the number of verse counters on this enchantment.

## Allosaurus Rider
{5}{G}{G} — Creature — Elf Warrior — 1+*/1+* — rare
You may exile two green cards from your hand rather than pay this spell's mana cost.
Allosaurus Rider's power and toughness are each equal to 1 plus the number of lands you control.

## Clamor Shaman
{2}{R} — Creature — Goblin Shaman — 1/1 — uncommon
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Whenever this creature attacks, target creature an opponent controls can't block this turn.

## Fortress Cyclops
{3}{R}{W} — Creature — Cyclops Soldier — 3/3 — uncommon
Whenever this creature attacks, it gets +3/+0 until end of turn.
Whenever this creature blocks, it gets +0/+3 until end of turn.

## Oriq Loremage
{2}{B}{B} — Creature — Human Warlock — 3/3 — rare
{T}: Search your library for a card, put it into your graveyard, then shuffle. If it's an instant or sorcery card, put a +1/+1 counter on this creature.

## Surrak, the Hunt Caller
{2}{G}{G} — Legendary Creature — Human Warrior — 5/4 — rare
Formidable — At the beginning of combat on your turn, if creatures you control have total power 8 or greater, target creature you control gains haste until end of turn. (It can attack and {T} no matter when it came under your control.)

## Grizzled Angler // Grisly Anglerfish
{2}{U} — Creature — Human // Creature — Eldrazi Fish — 2/3 — uncommon
{T}: Mill two cards. Then if there is a colorless creature card in your graveyard, transform this creature. (To mill two cards, put the top two cards of your library into your graveyard.) // {6}: Creatures your opponents control attack this turn if able.

## Gruesome Menagerie
{3}{B}{B} — Sorcery — rare
Choose a creature card with mana value 1 in your graveyard, then do the same for creature cards with mana value 2 and 3. Return those cards to the battlefield.

## Change of Plans
{X}{1}{U} — Instant — rare
Each of X target creatures you control connive. You may have any number of them phase out. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature. Treat phased-out permanents and anything attached to them as though they don't exist until their controller's next turn.)

## Forerunner of Slaughter
{B}{R} — Creature — Eldrazi Drone — 3/2 — uncommon
Devoid (This card has no color.)
{1}: Target colorless creature gains haste until end of turn.

## Mastermind Plum
{2}{B} — Legendary Creature — Human Wizard — 2/2 — rare
Whenever Mastermind Plum attacks, exile up to one target card from a graveyard. If an artifact card was exiled this way, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever you cast a spell, if mana from a Treasure was spent to cast it, you draw a card and you lose 1 life.

## Autumn's Veil
{G} — Instant — uncommon
Spells you control can't be countered by blue or black spells this turn, and creatures you control can't be the targets of blue or black spells this turn.

## The Animus
{2} — Legendary Artifact — rare
At the beginning of your end step, exile up to one target legendary creature card from a graveyard with a memory counter on it.
{T}: Until your next turn, target legendary creature you control becomes a copy of target creature card in exile with a memory counter on it. Activate only as a sorcery.

## Morale
{1}{W}{W} — Instant — common
Attacking creatures get +1/+1 until end of turn.

## Kolvori, God of Kinship // The Ringhart Crest
{2}{G}{G} — Legendary Creature — God // Legendary Artifact — 2/4 — rare
As long as you control three or more legendary creatures, Kolvori gets +4/+2 and has vigilance.
{1}{G}, {T}: Look at the top six cards of your library. You may reveal a legendary creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // As The Ringhart Crest enters, choose a creature type.
{T}: Add {G}. Spend this mana only to cast a creature spell of the chosen type or a legendary creature spell.

## The Grim Captain's Locker
{3}{B} — Legendary Artifact — rare
{T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{T}: Until end of turn, each creature card in your graveyard gains "Escape—{3}{B}, Exile four other cards from your graveyard." (You may cast a card with escape from your graveyard for its escape cost.)

## Sanctifier of Souls
{3}{W} — Creature — Human Cleric — 2/3 — rare
Whenever another creature you control enters, this creature gets +1/+1 until end of turn.
{2}{W}, Exile a creature card from your graveyard: Create a 1/1 white Spirit creature token with flying.

## Unexpected Windfall
{2}{R}{R} — Instant — common
As an additional cost to cast this spell, discard a card.
Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Disciple of the Old Ways
{1}{G} — Creature — Human Warrior — 2/2 — common
{R}: This creature gains first strike until end of turn.

## Planar Bridge
{6} — Legendary Artifact — rare
{8}, {T}: Search your library for a permanent card, put it onto the battlefield, then shuffle.

## Shatterskull Charger
{1}{R}{R} — Creature — Giant Warrior — 4/3 — rare
Kicker {2}
Trample, haste
If this creature was kicked, it enters with a +1/+1 counter on it.
At the beginning of your end step, if this creature doesn't have a +1/+1 counter on it, return it to its owner's hand.

## Squeeze
{3}{U} — Enchantment — rare
Sorcery spells cost {3} more to cast.

## Whirler Virtuoso
{1}{U}{R} — Creature — Vedalken Artificer — 2/3 — uncommon
When this creature enters, you get {E}{E}{E} (three energy counters).
Pay {E}{E}{E}: Create a 1/1 colorless Thopter artifact creature token with flying.

## Water Wurm
{U} — Creature — Wurm — 1/1 — common
This creature gets +0/+1 as long as an opponent controls an Island.

## Fall of Gil-galad
{1}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Scry 2.
II — Put two +1/+1 counters on target creature you control.
III — Until end of turn, target creature you control gains "When this creature dies, draw two cards." Then that creature fights up to one other target creature.

## Vedalken Orrery
{4} — Artifact — rare
You may cast spells as though they had flash.

## Demonic Dread
{1}{B}{R} — Sorcery — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Target creature can't block this turn.

## Hunter's Prowess
{4}{G} — Sorcery — rare
Until end of turn, target creature gets +3/+3 and gains trample and "Whenever this creature deals combat damage to a player, draw that many cards."

## Aven Soulgazer
{3}{W}{W} — Creature — Bird Cleric — 3/3 — uncommon
Flying
{2}{W}: Look at target face-down creature.

## Rescuer Chwinga
{1}{W} — Creature — Elemental Spirit — 2/2 — uncommon
Flash
Natural Shelter — When this creature enters, you may return another permanent you control to its owner's hand.

## Ice Over
{1}{U} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent doesn't untap during its controller's untap step.

## Blastfire Bolt
{5}{R} — Instant — common
Blastfire Bolt deals 5 damage to target creature. Destroy all Equipment attached to that creature.

## Bespoke Battlewagon
{3}{U} — Artifact — Vehicle — 5/6 — uncommon
{T}: You get {E}{E} (two energy counters).
{T}, Pay {E}{E}: Tap target creature.
{T}, Pay {E}{E}{E}: Draw a card.
Pay {E}{E}{E}{E}: This Vehicle becomes an artifact creature until end of turn.
Crew 4

## Ordeal of Nylea
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
When you sacrifice this Aura, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Bitter Chill
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
When this Aura is put into a graveyard from the battlefield, you may pay {1}. If you do, scry 1, then draw a card.

## Dictate of Heliod
{3}{W}{W} — Enchantment — rare
Flash
Creatures you control get +2/+2.

## Stump Stomp // Burnwillow Clearing
{1}{R/G} — Sorcery // Land — uncommon
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. // This land enters tapped.
{T}: Add {R} or {G}.

## Run Wild
{G} — Instant — uncommon
Until end of turn, target creature gains trample and "{G}: Regenerate this creature."

## Cerebral Confiscation
{2}{B} — Sorcery — common
Choose one —
• Target opponent discards two cards.
• Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.

## Prime Speaker Vannifar
{2}{G}{U} — Legendary Creature — Elf Ooze Wizard — 2/4 — mythic
{T}, Sacrifice another creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Stuffy Doll
{5} — Artifact Creature — Construct — 0/1 — rare
Indestructible
As this creature enters, choose a player.
Whenever this creature is dealt damage, it deals that much damage to the chosen player.
{T}: This creature deals 1 damage to itself.

## Bitter Ordeal
{2}{B} — Sorcery — rare
Search target player's library for a card and exile it. Then that player shuffles.
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard this turn. You may choose new targets for the copies.)

## Crash Through
{R} — Sorcery — common
Creatures you control gain trample until end of turn. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)
Draw a card.

## Kuldotha Cackler
{2}{R} — Creature — Phyrexian Hyena — 2/3 — common
Trample
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of permanents you control with oil counters on them.

## Doctor Jane Foster
{3}{W} — Legendary Creature — Human Doctor — 2/3 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
When Doctor Jane Foster enters, return target creature card with mana value 3 or less from your graveyard to your hand. If you gained life this turn, return that card to the battlefield instead.

## Skemfar Shadowsage
{3}{B} — Creature — Elf Cleric — 2/5 — uncommon
When this creature enters, choose one —
• Each opponent loses X life, where X is the greatest number of creatures you control that have a creature type in common.
• You gain X life, where X is the greatest number of creatures you control that have a creature type in common.

## Vesperlark
{2}{W} — Creature — Elemental — 2/1 — uncommon
Flying
When this creature leaves the battlefield, return target creature card with power 1 or less from your graveyard to the battlefield.
Evoke {1}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Radiant Performer
{3}{R}{R} — Creature — Human Wizard — 2/2 — rare
Flash
When this creature enters, if you cast it from your hand, choose target spell or ability that targets only a single permanent or player. Copy that spell or ability for each other permanent or player the spell or ability could target. Each copy targets a different one of those permanents and players.

## Shattered Angel
{3}{W}{W} — Creature — Phyrexian Angel — 3/3 — uncommon
Flying
Whenever a land an opponent controls enters, you may gain 3 life.

## Saprazzan Bailiff
{3}{U}{U} — Creature — Merfolk — 2/2 — rare
When this creature enters, exile all artifact and enchantment cards from all graveyards.
When this creature leaves the battlefield, return all artifact and enchantment cards from all graveyards to their owners' hands.

## Shadow the Hedgehog
{B}{B}{R}{R} — Legendary Creature — Hedgehog Mercenary — 4/2 — mythic
Haste
Whenever Shadow the Hedgehog or another creature you control with flash or haste dies, draw a card.
Chaos Control — Each spell you cast has split second if mana from an artifact was spent to cast it. (As long as it's on the stack, players can't cast spells or activate abilities that aren't mana abilities.)

## Castle Doom
(no cost) — Land — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast an artifact spell.
{3}, {T}, Sacrifice an artifact: Create a 3/3 colorless Robot Villain artifact creature token named Doombot. Activate only as a sorcery.

## Spell Swindle
{3}{U}{U} — Instant — rare
Counter target spell. Create X Treasure tokens, where X is that spell's mana value. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Icebreaker Kraken
{10}{U}{U} — Snow Creature — Kraken — 8/8 — rare
Affinity for snow lands (This spell costs {1} less to cast for each snow land you control.)
When this creature enters, artifacts and creatures target opponent controls don't untap during that player's next untap step.
Return three snow lands you control to their owner's hand: Return this creature to its owner's hand.

## Sparring Dummy
{1}{G} — Artifact Creature — Scarecrow — 1/3 — uncommon
Defender
{T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

## Oath of Teferi
{3}{W}{U} — Legendary Enchantment — rare
When Oath of Teferi enters, exile another target permanent you control. Return it to the battlefield under its owner's control at the beginning of the next end step.
You may activate the loyalty abilities of planeswalkers you control twice each turn rather than only once.

## Wormhole Serpent
{4}{U} — Creature — Serpent — 3/5 — uncommon
{3}{U}: Target creature can't be blocked this turn.

## Homarid Explorer
{3}{U} — Creature — Homarid Scout — 3/3 — common
When this creature enters, target player mills four cards.

## Wall of Glare
{1}{W} — Creature — Wall — 0/5 — common
Defender (This creature can't attack.)
This creature can block any number of creatures.

## Conjurer's Bauble
{1} — Artifact — common
{T}, Sacrifice this artifact: Put up to one target card from your graveyard on the bottom of your library. Draw a card.

## Reknit
{1}{G/W} — Instant — uncommon
Regenerate target permanent.

## Abzan Advantage
{1}{W} — Instant — common
Target player sacrifices an enchantment of their choice. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Shadowstorm Vizier
{U}{B} — Creature — Human Cleric — 1/3 — uncommon
Flying
Whenever you cycle or discard a card, this creature gets +1/+1 until end of turn.

## Promise of Loyalty
{4}{W} — Sorcery — rare
Each player puts a vow counter on a creature they control and sacrifices the rest. Each of those creatures can't attack you or planeswalkers you control for as long as it has a vow counter on it.

## Broodlord
{X}{3}{G} — Creature — Tyranid — 3/3 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Brood Telepathy — When this creature enters, distribute X +1/+1 counters among any number of other target creatures you control.

## Vacuumelt
{2}{U} — Sorcery — uncommon
Replicate {2}{U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Return target creature to its owner's hand.

## Syrix, Carrier of the Flame
{2}{B}{R} — Legendary Creature — Phoenix — 3/3 — rare
Flying, haste
At the beginning of each end step, if a creature card left your graveyard this turn, target Phoenix you control deals damage equal to its power to any target.
Whenever another Phoenix you control dies, you may cast this card from your graveyard.

## Jadzi, Steward of Fate // Oracle's Gift
{2}{U} // {X}{X}{U} — Legendary Creature — Human Wizard // Sorcery — 2/4 — rare
Jadzi enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
When Jadzi enters, draw two cards, then discard two cards. // Create X 0/0 green and blue Fractal creature tokens, then put X +1/+1 counters on each Fractal you control.

## Rolling Temblor
{2}{R} — Sorcery — uncommon
Rolling Temblor deals 2 damage to each creature without flying.
Flashback {4}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Security Rhox
{2}{R}{G} — Creature — Rhino Warrior — 5/4 — uncommon
You may pay {R}{G} rather than pay this spell's mana cost. Spend only mana produced by Treasures to cast it this way.

## Strongbox Raider
{2}{R}{R} — Creature — Orc Pirate — 5/2 — uncommon
Raid — When this creature enters, if you attacked this turn, exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.

## Snaremaster Sprite
{U} — Creature — Faerie Wizard — 1/1 — common
Flying
When this creature enters, you may pay {2}. When you do, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Seedpod Caretaker
{2}{W} — Creature — Phyrexian Cleric — 2/2 — uncommon
When this creature enters, choose one —
• Put a +1/+1 counter on target artifact or creature you control.
• Transform target Incubator token you control.

## Dread Drone
{4}{B} — Creature — Eldrazi Drone — 4/1 — common
When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Necrotic Plague
{2}{B}{B} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "At the beginning of your upkeep, sacrifice this creature."
When enchanted creature dies, its controller chooses target creature one of their opponents controls. Return this card from its owner's graveyard to the battlefield attached to that creature.

## Break Down
{2}{G} — Instant — rare
Destroy target artifact or enchantment. Create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Earthbending Lesson
{3}{G} — Sorcery — Lesson — common
Earthbend 4. (Target land you control becomes a 0/0 creature with haste that's still a land. Put four +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Mindless Null
{2}{B} — Creature — Zombie — 2/2 — common
This creature can't block unless you control a Vampire.

## Spry and Mighty
{4}{G} — Sorcery — rare
Choose exactly two creatures you control. You draw X cards and the chosen creatures get +X/+X and gain trample until end of turn, where X is the difference between the chosen creatures' powers.

## Flamebreak
{R}{R}{R} — Sorcery — rare
Flamebreak deals 3 damage to each creature without flying and each player. Creatures dealt damage this way can't be regenerated this turn.

## Quest for Ula's Temple
{U} — Enchantment — rare
At the beginning of your upkeep, you may look at the top card of your library. If it's a creature card, you may reveal it and put a quest counter on this enchantment.
At the beginning of each end step, if there are three or more quest counters on this enchantment, you may put a Kraken, Leviathan, Octopus, or Serpent creature card from your hand onto the battlefield.

## Beregond of the Guard
{3}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever Beregond or another Human you control enters, creatures you control get +1/+1 and gain vigilance until end of turn.

## Reckless Amplimancer
{1}{G} — Creature — Elf Druid — 2/2 — common
{4}{G}: Double this creature's power and toughness until end of turn.

## No One Left Behind
{4}{B} — Sorcery — uncommon
This spell costs {3} less to cast if it targets a creature card with mana value 3 or less.
Return target creature card from your graveyard to the battlefield.

## Storm Herald
{2}{R} — Creature — Human Shaman — 3/2 — rare
Haste
When this creature enters, return any number of Aura cards from your graveyard to the battlefield attached to creatures you control. Exile those Auras at the beginning of your next end step. If those Auras would leave the battlefield, exile them instead of putting them anywhere else.

## Overwhelming Intellect
{4}{U}{U} — Instant — uncommon
Counter target creature spell. Draw cards equal to that spell's mana value.

## Voltage Surge
{R} — Instant — common
As an additional cost to cast this spell, you may sacrifice an artifact.
Voltage Surge deals 2 damage to target creature or planeswalker. If this spell's additional cost was paid, Voltage Surge deals 4 damage instead.

## It That Betrays
{12} — Creature — Eldrazi — 11/11 — rare
Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control.

## Drizzt Do'Urden
{3}{G}{W} — Legendary Creature — Elf Ranger — 3/3 — rare
Double strike
When Drizzt enters, create Guenhwyvar, a legendary 4/1 green Cat creature token with trample.
Whenever a creature dies, if it had power greater than Drizzt's power, put a number of +1/+1 counters on Drizzt equal to the difference.

## Archenemy's Charm
{B}{B}{B} — Instant — rare
Choose one —
• Exile target creature or planeswalker.
• Return one or two target creature and/or planeswalker cards from your graveyard to your hand.
• Put two +1/+1 counters on target creature you control. It gains lifelink until end of turn.

## Exdeath, Void Warlock // Neo Exdeath, Dimension's End
{1}{B}{G} — Legendary Creature — Spirit Warlock // Legendary Creature — Spirit Avatar — 3/3 — uncommon
When Exdeath enters, you gain 3 life.
At the beginning of your end step, if there are six or more permanent cards in your graveyard, transform Exdeath. // Trample
Neo Exdeath's power is equal to the number of permanent cards in your graveyard.

## Oona's Blackguard
{1}{B} — Creature — Faerie Rogue — 1/1 — uncommon
Flying
Each other Rogue creature you control enters with an additional +1/+1 counter on it.
Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, that player discards a card.

## Grixis Grimblade
{U/R}{B} — Creature — Zombie Warrior — 2/1 — common
As long as you control another multicolored permanent, this creature gets +1/+1 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy that creature.)

## Cindervines
{R}{G} — Enchantment — rare
Whenever an opponent casts a noncreature spell, this enchantment deals 1 damage to that player.
{1}, Sacrifice this enchantment: Destroy target artifact or enchantment. This enchantment deals 2 damage to that permanent's controller.

## Nobilis of War
{R/W}{R/W}{R/W}{R/W}{R/W} — Creature — Spirit Avatar — 3/4 — rare
Flying
Attacking creatures you control get +2/+0.

## Press into Service
{4}{R} — Sorcery — uncommon
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Tezzeret's Ambition
{3}{U}{U} — Sorcery — common
Draw three cards. If you control no artifacts, discard a card.

## Auntie Blyte, Bad Influence
{2}{R} — Legendary Creature — Devil Advisor — 2/2 — mythic
Flying
Whenever a source you control deals damage to you, put that many +1/+1 counters on Auntie Blyte.
{1}{R}, {T}, Remove X +1/+1 counters from Auntie Blyte: It deals X damage to any target.

## Goblin Ringleader
{3}{R} — Creature — Goblin — 2/2 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, reveal the top four cards of your library. Put all Goblin cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Subway Train
{2} — Artifact — Vehicle — 3/1 — common
When this Vehicle enters, you may pay {G}. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Rolling Spoil
{2}{G}{G} — Sorcery — uncommon
Destroy target land. If {B} was spent to cast this spell, all creatures get -1/-1 until end of turn.

## Canopy Dragon
{4}{G}{G} — Creature — Dragon — 4/4 — rare
Trample
{1}{G}: This creature gains flying and loses trample until end of turn.

## Sea Legs
{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +0/+2 as long as it's a Pirate. Otherwise, it gets -2/-0.

## X-23, Deadly Weapon
{2}{G} — Legendary Creature — Mutant Berserker Hero — 3/3 — uncommon
Whenever another Mutant you control enters, put a +1/+1 counter on that creature and a +1/+1 counter on X-23.

## Olórin's Searing Light
{2}{R}{W} — Instant — rare
Each opponent exiles a creature with the greatest power among creatures that player controls.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Olórin's Searing Light deals damage to each opponent equal to the power of the creature they exiled.

## Rinoa Heartilly
{3}{G}{W} — Legendary Creature — Human Rebel Warlock — 4/4 — uncommon
When Rinoa Heartilly enters, create Angelo, a legendary 1/1 green and white Dog creature token.
Angelo Cannon — Whenever Rinoa Heartilly attacks, another target creature you control gets +1/+1 until end of turn for each creature you control.

## Filter Out
{1}{U}{U} — Instant — uncommon
Return all noncreature, nonland permanents to their owners' hands.

## Scouring Sands
{1}{R} — Sorcery — common
Scouring Sands deals 1 damage to each creature your opponents control. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ravenous Skirge
{2}{B} — Creature — Phyrexian Imp — 1/1 — common
Flying
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Krosan Cloudscraper
{7}{G}{G}{G} — Creature — Beast Mutant — 13/13 — rare
At the beginning of your upkeep, sacrifice this creature unless you pay {G}{G}.
Morph {7}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Spike-Tailed Ceratops
{4}{G} — Creature — Dinosaur — 4/4 — common
This creature can block an additional creature each combat.

## Wing Snare
{2}{G} — Sorcery — uncommon
Destroy target creature with flying.

## Fresh-Faced Recruit
{1}{R/W} — Creature — Human Soldier — 2/1 — common
During your turn, this creature has first strike.

## Swarmyard Massacre
{3}{B}{B} — Sorcery — rare
Create two 1/1 green Squirrel creature tokens. Then each creature that isn't an Insect, Rat, Spider, or Squirrel gets -1/-1 until end of turn for each creature you control that's an Insect, Rat, Spider, or Squirrel.

## Shivan Dragon
{4}{R}{R} — Creature — Dragon — 5/5 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.

## Aphetto Exterminator
{2}{B} — Creature — Human Wizard — 3/1 — uncommon
Morph {3}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gets -3/-3 until end of turn.

## Dermoplasm
{2}{U} — Creature — Shapeshifter — 1/1 — rare
Flying
Morph {2}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may put a creature card with a morph ability from your hand onto the battlefield face up. If you do, return this creature to its owner's hand.

## Sanguine Spy
{2}{B} — Creature — Vampire Rogue — 2/3 — rare
Menace, lifelink
{1}, Sacrifice another creature: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
At the beginning of your end step, if there are five or more mana values among cards in your graveyard, you may pay 2 life. If you do, draw a card.

## Illvoi Light Jammer
{1}{U} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
Equipped creature gets +1/+2.
Equip {3}

## Shipwreck Patrol
{3}{U} — Creature — Merfolk Warrior — 3/3 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Cultivate
{2}{G} — Sorcery — uncommon
Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

## Boulder Jockey
{2}{R}{D} — Creature — Goblin — 4/4 — rare
({D} is a land drop. You may give up one potential land drop this turn to pay for {D}.)
Whenever Boulder Jockey attacks, you may pay {D}. If you do, create a 3/3 colorless Construct artifact creature token named Boulder that's tapped and attacking. Sacrifice that token at the beginning of the next end step.

## Private Eye
{1}{W}{U} — Creature — Homunculus Detective — 3/3 — uncommon
Other Detectives you control get +1/+1.
Whenever you draw your second card each turn, target Detective can't be blocked this turn.

## Joraga Treespeaker
{G} — Creature — Elf Druid — 1/1 — uncommon
Level up {1}{G} ({1}{G}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-4
1/2
{T}: Add {G}{G}.
LEVEL 5+
1/4
Elves you control have "{T}: Add {G}{G}."

## Steelswarm Operator
{1}{U} — Artifact Creature — Robot Soldier — 1/1 — uncommon
Flying
{T}: Add {U}. Spend this mana only to cast an artifact spell.
{T}: Add {U}{U}. Spend this mana only to activate abilities of artifact sources.

## Bronze Guardian
{4}{W} — Artifact Creature — Golem — */5 — rare
Double strike
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Other artifacts you control have ward {2}.
Bronze Guardian's power is equal to the number of artifacts you control.

## Dryad's Caress
{4}{G}{G} — Instant — common
You gain 1 life for each creature on the battlefield. If {W} was spent to cast this spell, untap all creatures you control.

## Avid Reclaimer
{2}{G} — Creature — Human Druid — 2/2 — uncommon
{T}: Add {G} or {U}. If you control a Nissa planeswalker, you gain 2 life.

## Villainous Wrath
{3}{B}{B} — Sorcery — rare
Target opponent loses life equal to the number of creatures they control. Then destroy all creatures.

## Adipose Offspring
{3}{W} — Creature — Alien — 2/2 — rare
Emerge {5}{W} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When this creature enters, create a 2/2 white Alien creature token. If this creature's emerge cost was paid, instead create X of those tokens, where X is the sacrificed creature's toughness.

## 70,000 Light-Years from Home
{1}{W} — Sorcery — uncommon
Exile target creature or Spacecraft. Its controller may search their library for a basic land card, reveal it, put it into their hand, then shuffle.

## A Little Chat
{1}{U} — Instant — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

## Dream Fighter
{2}{U} — Creature — Human Soldier — 1/1 — common
Whenever this creature blocks or becomes blocked by a creature, this creature and that creature phase out. (While they're phased out, they're treated as though they don't exist. Each one phases in before its controller untaps during their next untap step.)

## Bone Shaman
{2}{R}{R} — Creature — Giant Shaman — 3/3 — common
{B}: Until end of turn, this creature gains "Creatures dealt damage by this creature this turn can't be regenerated this turn."

## Spider-Sense
{1}{U} — Instant — rare
Web-slinging {U} (You may cast this spell for {U} if you also return a tapped creature you control to its owner's hand.)
Counter target instant spell, sorcery spell, or triggered ability.

## Dawnglare Invoker
{2}{W} — Creature — Kor Wizard — 2/1 — common
Flying
{8}: Tap all creatures target player controls.

## Ivory Cup
{1} — Artifact — uncommon
Whenever a player casts a white spell, you may pay {1}. If you do, you gain 1 life.

## Festering Mummy
{B} — Creature — Zombie — 1/1 — common
When this creature dies, you may put a -1/-1 counter on target creature.

## Cateran Brute
{2}{B} — Creature — Horror Mercenary — 2/2 — common
{2}, {T}: Search your library for a Mercenary permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

## Faerie Mastermind
{1}{U} — Creature — Faerie Rogue — 2/1 — rare
Flash
Flying
Whenever an opponent draws their second card each turn, you draw a card.
{3}{U}: Each player draws a card.

## Agility Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{3}, {T}: Up to X target creatures you control each gain haste until end of turn and can't be blocked this turn except by creatures with haste, where X is the number of Bobbleheads you control as you activate this ability.

## Warden of the First Tree
{G} — Creature — Human — 1/1 — mythic
{1}{W/B}: This creature becomes a Human Warrior with base power and toughness 3/3.
{2}{W/B}{W/B}: If this creature is a Warrior, it becomes a Human Spirit Warrior with trample and lifelink.
{3}{W/B}{W/B}{W/B}: If this creature is a Spirit, put five +1/+1 counters on it.

## Captain Storm, Cosmium Raider
{U}{R} — Legendary Creature — Human Pirate — 2/2 — uncommon
Whenever an artifact you control enters, put a +1/+1 counter on target Pirate you control.

## Gilded Ghoda
{1}{R} — Creature — Horse Mount — 2/2 — common
Whenever this creature attacks while saddled, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Fabled Passage
(no cost) — Land — rare
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Then if you control four or more lands, untap that land.

## Enter the God-Eternals
{2}{U}{U}{B} — Sorcery — rare
Enter the God-Eternals deals 4 damage to target creature and you gain life equal to the damage dealt this way. Target player mills four cards. Amass Zombies 4. (Put four +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## She-Hulk, Jade Defender
{3}{G} — Legendary Creature — Gamma Hero — 4/4 — uncommon
Reach, trample
Power-up — {4}{G}{G}: Destroy up to one target artifact or enchantment. Put a +1/+1 counter on She-Hulk. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Vault 21: House Gambit
{1}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Discard a card, then draw a card.
III — Reveal up to five nonland cards from your hand. For each of those cards that has the same mana value as another card revealed this way, create a Treasure token.

## Arbor Armament
{G} — Instant — common
Put a +1/+1 counter on target creature. That creature gains reach until end of turn. (It can block creatures with flying.)

## Sting, the Glinting Dagger
{2} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1 and has haste.
At the beginning of each combat, untap equipped creature.
Equipped creature has first strike as long as it's blocking or blocked by a Goblin or Orc.
Equip {2}

## Kami of the Hunt
{2}{G} — Creature — Spirit — 2/2 — common
Whenever you cast a Spirit or Arcane spell, this creature gets +1/+1 until end of turn.

## Predator's Strike
{1}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Marble Chalice
{2}{W} — Artifact — common
{T}: You gain 1 life.

## Chisei, Heart of Oceans
{2}{U}{U} — Legendary Creature — Spirit — 4/4 — rare
Flying
At the beginning of your upkeep, sacrifice Chisei unless you remove a counter from a permanent you control.

## Fountain of Cho
(no cost) — Land — uncommon
This land enters tapped.
{T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {W} for each storage counter removed this way.

## Teval's Judgment
{2}{B} — Enchantment — rare
Whenever one or more cards leave your graveyard, choose one that hasn't been chosen this turn —
• Draw a card.
• Create a Treasure token.
• Create a 2/2 black Zombie Druid creature token.

## Time Lord Regeneration
{U} — Instant — uncommon
Until end of turn, target Time Lord you control gains "When this creature dies, reveal cards from the top of your library until you reveal a Time Lord creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order."

## Plague Sliver
{2}{B}{B} — Creature — Sliver — 5/5 — rare
All Slivers have "At the beginning of your upkeep, this permanent deals 1 damage to you."

## On Serra's Wings
{3}{W} — Legendary Enchantment — Aura — uncommon
Enchant creature
Enchanted creature is legendary, gets +1/+1, and has flying, vigilance, and lifelink.

## Infernal Tutor
{1}{B} — Sorcery — rare
Reveal a card from your hand. Search your library for a card with the same name as that card, reveal it, put it into your hand, then shuffle.
Hellbent — If you have no cards in hand, instead search your library for a card, put it into your hand, then shuffle.

## Voidstone Gargoyle
{3}{W}{W} — Creature — Gargoyle — 3/3 — rare
Flying
As this creature enters, choose a nonland card name.
Spells with the chosen name can't be cast.
Activated abilities of sources with the chosen name can't be activated.

## Horror of the Broken Lands
{4}{B} — Creature — Horror — 4/4 — common
Whenever you cycle or discard another card, this creature gets +2/+1 until end of turn.
Cycling {B} ({B}, Discard this card: Draw a card.)

## Price of Freedom
{1}{R} — Sorcery — Lesson — uncommon
Destroy target artifact or land an opponent controls. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.
Draw a card.

## Galedrifter // Waildrifter
{3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit — 3/2 — common
Flying
Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
If Waildrifter would be put into a graveyard from anywhere, exile it instead.

## Agatha of the Vile Cauldron
{R}{G} — Legendary Creature — Human Warlock — 1/1 — mythic
Activated abilities of creatures you control cost {X} less to activate, where X is Agatha's power. This effect can't reduce the mana in that cost to less than one mana.
{4}{R}{G}: Other creatures you control get +1/+1 and gain trample and haste until end of turn.

## Kinetic Augur
{3}{R} — Creature — Human Shaman — */4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Kinetic Augur's power is equal to the number of instant and sorcery cards in your graveyard.
When this creature enters, discard up to two cards, then draw that many cards.

## Stew the Coneys
{2}{G} — Instant — uncommon
Target creature you control deals damage equal to its power to target creature you don't control. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Overkill
{2}{B} — Instant — uncommon
Target creature gets -0/-9999 until end of turn.

## Kavu Recluse
{2}{R} — Creature — Kavu — 2/2 — common
{T}: Target land becomes a Forest until end of turn.

## Rite of Belzenlok
{2}{B}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create two 0/1 black Cleric creature tokens.
III — Create a 6/6 black Demon creature token with flying, trample, and "At the beginning of your upkeep, sacrifice another creature. If you can't, this token deals 6 damage to you."

## Bandit's Haul
{3} — Artifact — uncommon
Whenever you commit a crime, put a loot counter on this artifact. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
{T}: Add one mana of any color.
{2}, {T}, Remove two loot counters from this artifact: Draw a card.

## Moonsilver Key
{2} — Artifact — uncommon
{1}, {T}, Sacrifice this artifact: Search your library for an artifact card with a mana ability or a basic land card, reveal it, put it into your hand, then shuffle.

## Camaraderie
{4}{G}{W} — Sorcery — rare
You gain X life and draw X cards, where X is the number of creatures you control. Creatures you control get +1/+1 until end of turn.

## Horned Troll
{2}{G} — Creature — Troll — 2/2 — common
{G}: Regenerate this creature.

## Lord of the Accursed
{2}{B} — Creature — Zombie — 2/3 — uncommon
Other Zombies you control get +1/+1.
{1}{B}, {T}: All Zombies gain menace until end of turn.

## Frost Lynx
{2}{U} — Creature — Elemental Cat — 2/2 — common
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Alpha Status
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 for each other creature on the battlefield that shares a creature type with it.

## Flamecast Wheel
{1} — Artifact — uncommon
{5}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

## Kraul Warrior
{1}{G} — Creature — Insect Warrior — 2/2 — common
{5}{G}: This creature gets +3/+3 until end of turn.

## Ajani's Mantra
{1}{W} — Enchantment — common
At the beginning of your upkeep, you may gain 1 life.

## Moorland Rescuer
{5}{W} — Creature — Human Knight — 4/4 — rare
When this creature dies, return any number of other creature cards with total power X or less from your graveyard to the battlefield, where X is this creature's power. Exile this card.

## The Enigma Jewel // Locus of Enlightenment
{U} — Legendary Artifact // Legendary Artifact — mythic
The Enigma Jewel enters tapped.
{T}: Add {C}{C}. Spend this mana only to activate abilities.
Craft with four or more nonlands with activated abilities {8}{U} ({8}{U}, Exile this artifact, Exile the four or more from among other permanents you control and/or cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Locus of Enlightenment has each activated ability of the exiled cards used to craft it. You may activate each of those abilities only once each turn.
Whenever you activate an ability that isn't a mana ability, copy it. You may choose new targets for the copy.

## Artful Takedown
{2}{U}{B} — Instant — common
Choose one or both —
• Tap target creature.
• Target creature gets -2/-4 until end of turn.

## Defacing Duskmage // Vandal's Edit
{W}{B} // {1}{W}{B} — Creature — Dog Warlock // Instant — 2/2 — rare
Deathtouch
Whenever an opponent draws their second card each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw two cards. Each player loses 2 life.

## Rush of Adrenaline
{R} — Instant — common
Target creature gets +2/+1 and gains trample until end of turn.

## Goblin Oriflamme
{1}{R} — Enchantment — uncommon
Attacking creatures you control get +1/+0.

## The Ring Goes South
{3}{G} — Sorcery — rare
The Ring tempts you. Then reveal cards from the top of your library until you reveal X land cards, where X is the number of legendary creatures you control. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.

## Plague Engineer
{2}{B} — Creature — Phyrexian Carrier — 2/2 — rare
Deathtouch
As this creature enters, choose a creature type.
Creatures of the chosen type your opponents control get -1/-1.

## Dr. Madison Li
{U}{R}{W} — Legendary Creature — Human Scientist — 2/3 — mythic
Whenever you cast an artifact spell, you get {E} (an energy counter).
{T}, Pay {E}: Target creature gets +1/+0 and gains trample and haste until end of turn.
{T}, Pay {E}{E}{E}: Draw a card.
{T}, Pay {E}{E}{E}{E}{E}: Return target artifact card from your graveyard to the battlefield tapped.

## Pilgrim of the Ages
{2}{W} — Creature — Spirit — 2/1 — common
When this creature enters, you may search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
{6}: Return this card from your graveyard to your hand.

## World Breaker
{6}{G} — Creature — Eldrazi — 5/7 — mythic
Devoid (This card has no color.)
When you cast this spell, exile target artifact, enchantment, or land.
Reach
{2}{C}, Sacrifice a land: Return this card from your graveyard to your hand. ({C} represents colorless mana.)

## Shrine of Piercing Vision
{2} — Artifact — uncommon
At the beginning of your upkeep and whenever you cast a blue spell, put a charge counter on this artifact.
{T}, Sacrifice this artifact: Look at the top X cards of your library, where X is the number of charge counters on this artifact. Put one of those cards into your hand and the rest on the bottom of your library in any order.

## Overlord of the Balemurk
{3}{B}{B} — Enchantment Creature — Avatar Horror — 5/5 — mythic
Impending 5—{1}{B} (If you cast this spell for its impending cost, it enters with five time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
Whenever this permanent enters or attacks, mill four cards, then you may return a non-Avatar creature card or a planeswalker card from your graveyard to your hand.

## Foster
{2}{G}{G} — Enchantment — rare
Whenever a creature you control dies, you may pay {1}. If you do, reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest into your graveyard.

## Smoldering Werewolf // Erupting Dreadwolf
{2}{R}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 3/2 — uncommon
When this creature enters, it deals 1 damage to each of up to two target creatures.
{4}{R}{R}: Transform this creature. // Whenever this creature attacks, it deals 2 damage to any target.

## Enchanted River's Grasp
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature and remove all counters from it.
Enchanted creature loses all abilities and doesn't untap during its controller's untap step.

## Satyr Hoplite
{R} — Creature — Satyr Soldier — 1/1 — common
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Precursor Golem
{5} — Artifact Creature — Golem — 3/3 — rare
When this creature enters, create two 3/3 colorless Golem artifact creature tokens.
Whenever a player casts an instant or sorcery spell that targets only a single Golem, that player copies that spell for each other Golem that spell could target. Each copy targets a different one of those Golems.

## Draconic Lore
{5}{U} — Instant — common
This spell costs {2} less to cast if you control a Dragon.
Draw three cards.

## Mana Geode
{3} — Artifact — common
When this artifact enters, scry 1.
{T}: Add one mana of any color.

## Grim Flowering
{5}{G} — Sorcery — uncommon
Draw a card for each creature card in your graveyard.

## Aquitect's Will
{U} — Kindred Sorcery — Merfolk — common
Put a flood counter on target land. That land is an Island in addition to its other types for as long as it has a flood counter on it. If you control a Merfolk, draw a card.

## Tangle Tumbler
{3} — Artifact — Vehicle — 6/6 — uncommon
Vigilance
{3}, {T}: Put a +1/+1 counter on target creature.
Tap two untapped tokens you control: This Vehicle becomes an artifact creature until end of turn.

## Banon, the Returners' Leader
{R}{W} — Legendary Creature — Human Cleric Rebel — 1/3 — rare
Pray — Once during each of your turns, you may cast a creature spell from among cards in your graveyard that were put there from anywhere other than the battlefield this turn.
Whenever you attack, you may pay {1} and discard a card. If you do, draw a card.

## Bond of Passion
{4}{R}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Bond of Passion deals 2 damage to any other target.

## Devious Cover-Up
{2}{U}{U} — Instant — common
Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard. You may shuffle up to four target cards from your graveyard into your library.

## Sword of Once and Future
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from blue and from black.
Whenever equipped creature deals combat damage to a player, surveil 2. Then you may cast an instant or sorcery spell with mana value 2 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.
Equip {2}

## Necrogen Censer
{3} — Artifact — common
This artifact enters with two charge counters on it.
{T}, Remove a charge counter from this artifact: Target player loses 2 life.

## Standing Stones
{3} — Artifact — uncommon
{1}, {T}, Pay 1 life: Add one mana of any color.

## Springbloom Druid
{2}{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, you may sacrifice a land. If you do, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Hope-Ender Coatl
{2}{U} — Creature — Eldrazi Snake — 2/2 — uncommon
Devoid (This card has no color.)
Flash
When you cast this spell, counter target spell an opponent controls unless they pay {1}.
Flying

## Tooth of Ramos
{3} — Artifact — rare
{T}: Add {W}.
Sacrifice this artifact: Add {W}.

## Hakim, Loreweaver
{3}{U}{U} — Legendary Creature — Human Wizard — 2/4 — rare
Flying
{U}{U}: Return target Aura card from your graveyard to the battlefield attached to Hakim. Activate only during your upkeep and only if Hakim isn't enchanted.
{U}{U}, {T}: Destroy all Auras attached to Hakim.

## Atarka Beastbreaker
{1}{G} — Creature — Human Warrior — 2/2 — common
Formidable — {4}{G}: This creature gets +4/+4 until end of turn. Activate only if creatures you control have total power 8 or greater.

## Skyrider Trainee
{4}{W} — Creature — Human Soldier — 3/3 — common
This creature has flying as long as it's enchanted.

## Predatory Urge
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{T}: This creature deals damage equal to its power to target creature. That creature deals damage equal to its power to this creature."

## Covetous Urge
{U/B}{U/B}{U/B}{U/B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it. You may cast that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.

## Heartflame Duelist // Heartflame Slash
{1}{W} // {2}{R} — Creature — Human Knight // Instant — Adventure — 3/1 — rare
Instant and sorcery spells you control have lifelink. // Heartflame Slash deals 3 damage to any target. (Then exile this card. You may cast the creature later from exile.)

## Flitterstep Eidolon
{1}{U} — Enchantment Creature — Spirit — 1/1 — uncommon
Bestow {5}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature can't be blocked.
Enchanted creature gets +1/+1 and can't be blocked.

## Braid of Fire
{1}{R} — Enchantment — rare
Cumulative upkeep—Add {R}. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Boreal Centaur
{1}{G} — Snow Creature — Centaur Warrior — 2/2 — common
{S}: This creature gets +1/+1 until end of turn. Activate only once each turn. ({S} can be paid with one mana from a snow source.)

## Pact of Negation
{0} — Instant — rare
Counter target spell.
At the beginning of your next upkeep, pay {3}{U}{U}. If you don't, you lose the game.

## Phyrexian Slayer
{3}{B} — Creature — Phyrexian Minion — 2/2 — common
Flying
Whenever this creature becomes blocked by a white creature, destroy that creature. It can't be regenerated.

## Goremand
{4}{B}{B} — Creature — Demon — 5/5 — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Flying
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, each opponent sacrifices a creature.

## Myojin of Roaring Blades
{5}{R}{R}{R} — Legendary Creature — Spirit — 7/4 — rare
Myojin of Roaring Blades enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Roaring Blades: It deals 7 damage to each of up to three targets.

## Bonecache Overseer
{B} — Creature — Squirrel Warlock — 1/1 — uncommon
{T}, Pay 1 life: Draw a card. Activate only if three or more cards left your graveyard this turn or if you've sacrificed a Food this turn.

## Nalathni Dragon
{2}{R}{R} — Creature — Dragon — 1/1 — rare
Flying; banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
{R}: This creature gets +1/+0 until end of turn. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

## Inscribed Tablet
{1} — Artifact — uncommon
{1}, {T}, Sacrifice this artifact: Reveal the top five cards of your library. Put a land card from among them into your hand and the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, draw a card.

## Necrotic Wound
{B} — Instant — uncommon
Undergrowth — Target creature gets -X/-X until end of turn, where X is the number of creature cards in your graveyard. If that creature would die this turn, exile it instead.

## Wandering Archaic // Explore the Vastlands
{5} — Creature — Avatar // Sorcery — 4/4 — rare
Whenever an opponent casts an instant or sorcery spell, they may pay {2}. If they don't, you may copy that spell. You may choose new targets for the copy. // Each player looks at the top five cards of their library and may reveal a land card and/or an instant or sorcery card from among them. Each player puts the cards they revealed this way into their hand and the rest on the bottom of their library in a random order. Each player gains 3 life.

## Steward of Valeron
{G}{W} — Creature — Human Druid Knight — 2/2 — common
Vigilance
{T}: Add {G}.

## Lake-town
(no cost) — Land — common
This land enters tapped.
{T}: Add {W} or {U}.
{2}{W}{U}, {T}, Sacrifice this land: Put two +1/+1 counters on target Human you control. Activate only as a sorcery.

## Informed Inkwright
{1}{W} — Creature — Human Wizard — 2/2 — rare
Vigilance
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, create a 1/1 white and black Inkling creature token with flying.

## Badgey, Malicious Glitch
{3}{B} — Legendary Artifact Creature — Illusion Horror — 4/3 — uncommon
Whenever Badgey becomes tapped, each opponent loses 1 life and you gain 1 life.

## Friarball
{3}{W} — Sorcery — rare
Create a 2/2 white Monk creature token.
Coststorm (When you cast this spell, copy it for each different mana value among other spells and lands you've played this turn.)

## Sublime Archangel
{2}{W}{W} — Creature — Angel — 4/3 — rare
Flying
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Other creatures you control have exalted. (If a creature has multiple instances of exalted, each triggers separately.)

## Slayer of the Wicked
{3}{W} — Creature — Human Soldier — 3/2 — uncommon
When this creature enters, you may destroy target Vampire, Werewolf, or Zombie.

## Chorus of the Tides
{3}{U} — Creature — Siren — 3/2 — common
Flying
Heroic — Whenever you cast a spell that targets this creature, scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Moku, Meandering Drummer
{1}{R} — Legendary Creature — Human Bard Ally — 2/2 — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, Moku gets +2/+1 and creatures you control gain haste until end of turn.

## Howling Galefang
{2}{G}{G} — Creature — Beast — 4/4 — uncommon
Vigilance
This creature has haste as long as you own a card in exile that has an Adventure.

## Pillar Tombs of Aku
{2}{B}{B} — World Enchantment — rare
At the beginning of each player's upkeep, that player may sacrifice a creature of their choice. If that player doesn't, they lose 5 life and you sacrifice this enchantment.

## Giant-Man, Gargantuan Genius
{3}{G}{G} — Legendary Creature — Human Scientist Hero — 6/6 — rare
Reach
At the beginning of your first main phase, add {G} for each creature you control with power 4 or greater.

## Chatterfang, Squirrel General
{2}{G} — Legendary Creature — Squirrel Warrior — 3/3 — mythic
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
If one or more tokens would be created under your control, those tokens plus that many 1/1 green Squirrel creature tokens are created instead.
{B}, Sacrifice X Squirrels: Target creature gets +X/-X until end of turn.

## Merfolk Falconer
{3}{U}{U} — Creature — Merfolk Wizard — 4/4 — uncommon
Flying
Whenever you cast a kicked spell, scry 2.

## Phantasmal Dreadmaw
{2}{U}{U} — Creature — Dinosaur Illusion — 6/6 — common
Trample
When this creature becomes the target of a spell or ability, sacrifice it.

## Genesis Device
{2}{G} — Legendary Artifact — rare
When Genesis Device enters, search your library for a basic land card or Planet card, put it onto the battlefield tapped, then shuffle.
{3}{G}{G}, {T}, Sacrifice Genesis Device: Sacrifice any number of lands you control, then search your library for up to that many land cards, put them onto the battlefield tapped, then shuffle. Activate only as a sorcery.

## Monstrous Step
{4}{G} — Sorcery — uncommon
Target creature gets +7/+7 until end of turn. Up to one other target creature blocks it this turn if able.
Cycling {2} ({2}, Discard this card: Draw a card.)

## March from the Black Gate
{1}{B} — Enchantment — uncommon
When this enchantment enters and whenever an Army you control attacks, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Ral's Outburst
{2}{U}{R} — Instant — uncommon
Ral's Outburst deals 3 damage to any target. Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Hotshot Mechanic
{W} — Artifact Creature — Fox Pilot — 2/1 — uncommon
This creature crews Vehicles as though its power were 2 greater.

## Ruthless Invasion
{3}{R/P} — Sorcery — common
({R/P} can be paid with either {R} or 2 life.)
Nonartifact creatures can't block this turn.

## Nissa's Triumph
{G}{G} — Sorcery — uncommon
Search your library for up to two basic Forest cards. If you control a Nissa planeswalker, instead search your library for up to three land cards. Reveal those cards, put them into your hand, then shuffle.

## Satyr Grovedancer
{1}{G} — Creature — Satyr Shaman — 1/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Silver-Fur Master
{U}{B} — Creature — Rat Ninja — 2/2 — uncommon
Ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Ninjutsu abilities you activate cost {1} less to activate.
Other Ninja and Rogue creatures you control get +1/+1.

## Wayward Guide-Beast
{R} — Creature — Beast — 2/2 — rare
Trample, haste
Whenever this creature deals combat damage to a player, return a land you control to its owner's hand.

## Squee's Embrace
{R}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
When enchanted creature dies, return that card to its owner's hand.

## Immolating Souleater
{2} — Artifact Creature — Phyrexian Dog — 1/1 — common
{R/P}: This creature gets +1/+0 until end of turn. ({R/P} can be paid with either {R} or 2 life.)

## Ugin's Construct
{4} — Artifact Creature — Construct — 4/5 — uncommon
When this creature enters, sacrifice a permanent that's one or more colors.

## Spirit Shield
{3} — Artifact — rare
You may choose not to untap this artifact during your untap step.
{2}, {T}: Target creature gets +0/+2 for as long as this artifact remains tapped.

## Unhallowed Phalanx
{4}{B} — Creature — Zombie Soldier — 1/13 — common
This creature enters tapped.

## Wretched Confluence
{3}{B}{B} — Instant — rare
Choose three. You may choose the same mode more than once.
• Target player draws a card and loses 1 life.
• Target creature gets -2/-2 until end of turn.
• Return target creature card from your graveyard to your hand.

## Lotuslight Dancers
{2}{B}{G}{U} — Creature — Zombie Bard — 3/6 — rare
Lifelink
When this creature enters, search your library for a black card, a green card, and a blue card. Put those cards into your graveyard, then shuffle.

## Marina Vendrell's Grimoire
{5}{U} — Legendary Artifact — Book — rare
When Marina Vendrell's Grimoire enters, if you cast it, draw five cards.
You have no maximum hand size and don't lose the game for having 0 or less life.
Whenever you gain life, draw that many cards.
Whenever you lose life, discard that many cards. Then if you have no cards in hand, you lose the game.

## Sovereigns of Lost Alara
{4}{W}{U} — Creature — Spirit — 4/5 — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever a creature you control attacks alone, you may search your library for an Aura card that could enchant that creature, put it onto the battlefield attached to that creature, then shuffle.

## Eye of Malcator
{2}{U} — Artifact — common
When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
Whenever another artifact you control enters, this artifact becomes a 4/4 Phyrexian Eye artifact creature until end of turn.

## Ominous Seas
{1}{U} — Enchantment — uncommon
Whenever you draw a card, put a foreshadow counter on this enchantment.
Remove eight foreshadow counters from this enchantment: Create an 8/8 blue Kraken creature token.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Smolder Initiate
{B} — Creature — Elemental Shaman — 1/1 — common
Whenever a player casts a black spell, you may pay {1}. If you do, target player loses 1 life.

## Rod of Ruin
{4} — Artifact — uncommon
{3}, {T}: This artifact deals 1 damage to any target.

## Arcane Melee
{4}{U} — Enchantment — rare
Instant and sorcery spells cost {2} less to cast.

## Ironclad Revolutionary
{4}{B}{B} — Creature — Aetherborn Artificer — 4/4 — uncommon
When this creature enters, you may sacrifice an artifact. If you do, put two +1/+1 counters on this creature and each opponent loses 2 life.

## Power Plant Worker
{5} — Artifact Creature — Assembly-Worker — 4/4 — common
{3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

## Skaab Ruinator
{1}{U}{U} — Creature — Zombie Horror — 5/6 — mythic
As an additional cost to cast this spell, exile three creature cards from your graveyard.
Flying
You may cast this card from your graveyard.

## Nezumi Linkbreaker
{B} — Creature — Rat Warlock — 1/1 — common
When this creature dies, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Wandering Goblins
{2}{R} — Creature — Goblin Warrior — 0/3 — common
Domain — {3}: This creature gets +1/+0 until end of turn for each basic land type among lands you control.

## Sahagin
{1}{U} — Creature — Merfolk Warrior — 1/3 — common
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, put a +1/+1 counter on this creature and it can't be blocked this turn.

## Spire Barrage
{4}{R} — Sorcery — common
Spire Barrage deals damage to any target equal to the number of Mountains you control.

## Cobbled Lancer
{U} — Creature — Zombie Horse — 3/3 — uncommon
As an additional cost to cast this spell, exile a creature card from your graveyard.
{3}{U}, Exile this card from your graveyard: Draw a card.
