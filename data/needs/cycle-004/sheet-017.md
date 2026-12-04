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

## By Force
{X}{R} — Sorcery — uncommon
Destroy X target artifacts.

## Pondering Mage
{3}{U}{U} — Creature — Human Wizard — 3/4 — common
When this creature enters, look at the top three cards of your library, then put them back in any order. You may shuffle. Draw a card.

## Savage Knuckleblade
{G}{U}{R} — Creature — Ogre Warrior — 4/4 — rare
{2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.
{2}{U}: Return this creature to its owner's hand.
{R}: This creature gains haste until end of turn.

## Gul Dukat, Colonial Prefect
{4}{B}{B}{B} — Legendary Creature — Cardassian Rogue — 6/6 — mythic
Menace
At the beginning of each end step, each opponent loses life equal to the life that player lost this turn. You gain life equal to the life lost this way. (Damage causes loss of life.)

## Kavu Predator
{1}{G} — Creature — Kavu — 2/2 — uncommon
Trample
Whenever an opponent gains life, put that many +1/+1 counters on this creature.

## Tuvasa the Sunlit
{G}{W}{U} — Legendary Creature — Merfolk Shaman — 1/1 — mythic
Tuvasa gets +1/+1 for each enchantment you control.
Whenever you cast your first enchantment spell each turn, draw a card.

## Recruiter of the Guard
{2}{W} — Creature — Human Soldier — 1/1 — mythic
When this creature enters, you may search your library for a creature card with toughness 2 or less, reveal it, put it into your hand, then shuffle.

## Lavinia, Azorius Renegade
{W}{U} — Legendary Creature — Human Soldier — 2/2 — rare
Each opponent can't cast noncreature spells with mana value greater than the number of lands that player controls.
Whenever an opponent casts a spell, if no mana was spent to cast it, counter that spell.

## Threefold Thunderhulk
{7} — Artifact Creature — Gnome — 0/0 — rare
This creature enters with three +1/+1 counters on it.
Whenever this creature enters or attacks, create a number of 1/1 colorless Gnome artifact creature tokens equal to its power.
{2}, Sacrifice another artifact: Put a +1/+1 counter on this creature.

## Nafs Asp
{G} — Creature — Snake — 1/1 — common
Whenever this creature deals damage to a player, that player loses 1 life at the beginning of their next draw step unless they pay {1} before that draw step.

## Ancient Greenwarden
{4}{G}{G} — Creature — Elemental — 5/7 — mythic
Reach (This creature can block creatures with flying.)
You may play lands from your graveyard.
If a land entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Defiler of Dreams
{3}{U}{U} — Creature — Phyrexian Sphinx — 4/3 — rare
Flying
As an additional cost to cast blue permanent spells, you may pay 2 life. Those spells cost {U} less to cast if you paid life this way. This effect reduces only the amount of blue mana you pay.
Whenever you cast a blue permanent spell, draw a card.

## Tolarian Contempt
{3}{U}{U} — Enchantment — uncommon
When this enchantment enters, put a rejection counter on each creature your opponents control.
At the beginning of your end step, for each opponent, choose up to one target creature they control with a rejection counter on it. That creature's owner puts it on their choice of the top or bottom of their library.

## Wojek Apothecary
{2}{W}{W} — Creature — Human Cleric — 1/1 — uncommon
Radiance — {T}: Prevent the next 1 damage that would be dealt to target creature and each other creature that shares a color with it this turn.

## Omnath, Locus of Rage
{3}{R}{R}{G}{G} — Legendary Creature — Elemental — 5/5 — mythic
Landfall — Whenever a land you control enters, create a 5/5 red and green Elemental creature token.
Whenever Omnath or another Elemental you control dies, Omnath deals 3 damage to any target.

## Ghostflame Sliver
{B}{R} — Creature — Sliver — 2/2 — uncommon
All Slivers are colorless.

## Teyo's Lightshield
{2}{W} — Creature — Illusion — 0/3 — common
When this creature enters, put a +1/+1 counter on target creature you control.

## Vadmir, New Blood
{1}{B} — Legendary Creature — Vampire Rogue — 2/2 — rare
Whenever you commit a crime, put a +1/+1 counter on Vadmir. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
As long as Vadmir has four or more +1/+1 counters on it, it has menace and lifelink.

## Vinelasher Adept
{4}{G}{G} — Creature — Rhino Soldier — 2/4 — common
Reach
When this creature enters, put three +1/+1 counters on target creature.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Earwig Squad
{3}{B}{B} — Creature — Goblin Rogue — 5/3 — rare
Prowl {2}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
When this creature enters, if its prowl cost was paid, search target opponent's library for three cards and exile them. Then that player shuffles.

## Cat Burglar
{3}{B} — Creature — Kor Rogue Minion — 2/2 — common
{2}{B}, {T}: Target player discards a card. Activate only as a sorcery.

## Villainous Ogre
{2}{B} — Creature — Ogre Warrior — 3/2 — common
This creature can't block.
As long as you control a Demon, this creature has "{B}: Regenerate this creature."

## Brenard, Ginger Sculptor
{1}{G}{W}{U} — Legendary Creature — Human Artificer — 3/3 — mythic
Each creature you control that's a Food or a Golem gets +2/+2 and has trample.
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that creature, except it's a 1/1 Food Golem artifact creature in addition to its other types and it has "{2}, {T}, Sacrifice this token: You gain 3 life."

## Glistener Seer
{U} — Creature — Phyrexian Advisor — 0/3 — common
This creature enters with three oil counters on it.
{T}, Remove an oil counter from this creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Inspirit, Flagship Vessel
{U}{R}{W} — Legendary Artifact — Spacecraft — 5/5 — mythic
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
1+ | At the beginning of combat on your turn, put your choice of a +1/+1 counter or two charge counters on up to one other target artifact.
8+ | Flying
Other artifacts you control have hexproof and indestructible.

## Omni-Changeling
{3}{U}{U} — Creature — Shapeshifter — 0/0 — uncommon
Changeling (This card is every creature type.)
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
You may have this creature enter as a copy of any creature on the battlefield, except it has changeling.

## Blister Beetle
{1}{B} — Creature — Insect — 1/1 — common
When this creature enters, target creature gets -1/-1 until end of turn.

## Horses of the Bruinen
{3}{U}{U} — Sorcery — uncommon
Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

## Nev, the Practical Dean
{2}{G} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Creatures you control with counters on them have trample.
Whenever you cast your first spell with {X} in its mana cost each turn, put X +1/+1 counters on Nev.

## Mind Over Matter
{2}{U}{U}{U}{U} — Enchantment — rare
Discard a card: You may tap or untap target artifact, creature, or land.

## Goblin Picker
{1}{R} — Creature — Goblin — 2/2 — common
{R}, {T}, Discard a card: Draw a card.

## Windborne Charge
{2}{W}{W} — Sorcery — uncommon
Two target creatures you control each get +2/+2 and gain flying until end of turn.

## Soaring Hope
{4}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, you gain 3 life.
Enchanted creature has flying.
{W}: Put this Aura on top of its owner's library.

## Renowned Weaponsmith
{1}{U} — Creature — Human Artificer — 1/3 — common
{T}: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.
{U}, {T}: Search your library for a card named Heart-Piercer Bow or Vial of Dragonfire, reveal it, put it into your hand, then shuffle.

## Obelisk of Alara
{6} — Artifact — rare
{1}{W}, {T}: You gain 5 life.
{1}{U}, {T}: Draw a card, then discard a card.
{1}{B}, {T}: Target creature gets -2/-2 until end of turn.
{1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
{1}{G}, {T}: Target creature gets +4/+4 until end of turn.

## Deeptread Merrow
{1}{U} — Creature — Merfolk Rogue — 2/1 — common
{U}: This creature gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)

## Vanille, Cheerful l'Cie
{3}{G} — Legendary Creature — Human Cleric — 3/2 — uncommon
When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

## Aura Finesse
{U} — Instant — common
Attach target Aura you control to target creature.
Draw a card.

## Study
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W} or {U}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Leonardo, Sewer Samurai
{3}{W} — Legendary Creature — Mutant Ninja Turtle Samurai — 3/3 — mythic
Sneak {2}{W}{W}
Double strike
During your turn, you may cast creature spells with power or toughness 1 or less from your graveyard. If you cast a spell this way, that creature enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Bloombrute
{2}{G}{W} — Creature — Plant Elemental — 4/4 — uncommon
Whenever you gain life, draw a card. This ability triggers only once each turn.
{4}{G}{W}: Target creature gains trample and lifelink until end of turn.

## Steam Spitter
{4}{G} — Creature — Spider — 1/5 — uncommon
Reach (This creature can block creatures with flying.)
{R}: This creature gets +1/+0 until end of turn.

## Berg Strider
{4}{U} — Snow Creature — Giant Wizard — 4/4 — common
When this creature enters, tap target artifact or creature an opponent controls. If {S} was spent to cast this spell, that permanent doesn't untap during its controller's next untap step. ({S} is mana from a snow source.)

## Cinder Wall
{R} — Creature — Wall — 3/3 — common
Defender
When this creature blocks, destroy it at end of combat.

## Grand Warlord Radha
{2}{R}{G} — Legendary Creature — Elf Warrior — 3/4 — rare
Haste
Whenever one or more creatures you control attack, add that much mana in any combination of {R} and/or {G}. Until end of turn, you don't lose this mana as steps and phases end.

## Chulane, Teller of Tales
{2}{G}{W}{U} — Legendary Creature — Human Druid — 2/4 — mythic
Vigilance
Whenever you cast a creature spell, draw a card, then you may put a land card from your hand onto the battlefield.
{3}, {T}: Return target creature you control to its owner's hand.

## Cursecloth Wrappings
{2}{B}{B} — Artifact — rare
Zombies you control get +1/+1.
{T}: Target creature card in your graveyard gains embalm until end of turn. The embalm cost is equal to its mana cost. (Exile that card and pay its embalm cost: Create a token that's a copy of it, except it's a white Zombie in addition to its other types and has no mana cost. Embalm only as a sorcery.)

## Oreplate Pangolin
{1}{R} — Artifact Creature — Robot Pangolin — 2/2 — common
Whenever another artifact you control enters, you may pay {1}. If you do, put a +1/+1 counter on this creature.

## Ant-Man's Air Force
{1}{U} — Creature — Insect — 2/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature attacks, up to one target creature gets -1/-0 until end of turn.

## Riot Control
{2}{W} — Instant — common
You gain 1 life for each creature your opponents control. Prevent all damage that would be dealt to you this turn.

## Rosheen Meanderer
{3}{R/G} — Legendary Creature — Giant Shaman — 4/4 — uncommon
{T}: Add {C}{C}{C}{C}. Spend this mana only on costs that contain {X}.

## Astral Cornucopia
{X}{X}{X} — Artifact — rare
This artifact enters with X charge counters on it.
{T}: Choose a color. Add one mana of that color for each charge counter on this artifact.

## Shred Memory
{1}{B} — Instant — common
Exile up to four target cards from a single graveyard.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Eldritch Pact
{6}{B} — Sorcery — rare
Target player draws X cards and loses X life, where X is the number of cards in their graveyard.

## Prismari, the Inspiration
{5}{U}{R} — Legendary Creature — Elder Dragon — 7/7 — mythic
Flying
Ward—Pay 5 life.
Instant and sorcery spells you cast have storm. (Whenever you cast an instant or sorcery spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Fervent Denial
{3}{U}{U} — Instant — uncommon
Counter target spell.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Maddening Wind
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Cumulative upkeep {G} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of the upkeep of enchanted creature's controller, this Aura deals 2 damage to that player.

## Custodian of the Trove
{3} — Artifact Creature — Golem — 2/5 — common
Defender
This creature enters tapped.

## Krosan Druid
{2}{G} — Creature — Centaur Druid — 2/3 — common
Kicker {4}{G} (You may pay an additional {4}{G} as you cast this spell.)
When this creature enters, if it was kicked, you gain 10 life.

## Crypt of Agadeem
(no cost) — Land — rare
This land enters tapped.
{T}: Add {B}.
{2}, {T}: Add {B} for each black creature card in your graveyard.

## Harm's Way
{W} — Instant — uncommon
The next 2 damage that a source of your choice would deal to you and/or permanents you control this turn is dealt to any target instead.

## Carnival of Souls
{1}{B} — Enchantment — rare
Whenever a creature enters, you lose 1 life and add {B}.

## Donatello's Science Lesson
{2}{U} — Instant — uncommon
Tap up to two target creatures. Up to two target players each draw a card.

## Clawing Torment
{B} — Enchantment — Aura — common
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets -1/-1 and can't block.
Enchanted permanent has "At the beginning of your upkeep, you lose 1 life."

## Blast-Furnace Hellkite
{7}{R}{R} — Creature — Dragon — 5/5 — rare
Artifact offering (You may cast this spell as though it had flash by sacrificing an artifact and paying the difference in mana costs between this and the sacrificed artifact. Mana cost includes color.)
Flying, double strike
Creatures attacking your opponents have double strike.

## Katabatic Winds
{2}{G} — Enchantment — rare
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
Creatures with flying can't attack or block, and their activated abilities with {T} in their costs can't be activated.

## Gylwain, Casting Director
{1}{G}{W} — Legendary Creature — Human Bard — 2/3 — mythic
Whenever Gylwain or another nontoken creature you control enters, choose one —
• Create a Royal Role token attached to that creature.
• Create a Sorcerer Role token attached to that creature.
• Create a Monster Role token attached to that creature.

## Liberate
{1}{W} — Instant — uncommon
Exile target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Disciple of Deceit
{U}{B} — Creature — Human Rogue — 1/3 — uncommon
Inspired — Whenever this creature becomes untapped, you may discard a nonland card. If you do, search your library for a card with the same mana value as that card, reveal it, put it into your hand, then shuffle.

## Lake-town Toymaker
{3}{W} — Creature — Human Artificer — 3/4 — uncommon
At the beginning of combat on your turn, if you've drawn two or more cards this turn, another target creature you control gets +3/+0 and gains first strike until end of turn.

## Cartographer's Hawk
{1}{W} — Creature — Bird — 2/1 — uncommon
Flying
When this creature deals combat damage to a player who controls more lands than you, return it to its owner's hand. If you do, you may search your library for a Plains card, put it onto the battlefield tapped, then shuffle.

## Tainted Adversary
{1}{B} — Creature — Zombie — 2/3 — mythic
Deathtouch
When this creature enters, you may pay {2}{B} any number of times. When you pay this cost one or more times, put that many +1/+1 counters on this creature, then create twice that many 2/2 black Zombie creature tokens with decayed. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Fiery Cannonade
{2}{R} — Instant — common
Fiery Cannonade deals 2 damage to each non-Pirate creature.

## Space Marine Scout
{2}{W} — Creature — Astartes Scout — 2/1 — uncommon
First strike, vigilance
Concealed Position — When this creature enters, if an opponent controls more lands than you, you may search your library for a Plains card, put it onto the battlefield tapped, then shuffle.

## Timecrafting
{X}{R} — Instant — uncommon
Choose one —
• Remove X time counters from target permanent or suspended card.
• Put X time counters on target permanent with a time counter on it or suspended card.

## Greensleeves, Maro-Sorcerer
{3}{G}{G} — Legendary Creature — Elemental Sorcerer — */* — mythic
Protection from planeswalkers and from Wizards
Greensleeves's power and toughness are each equal to the number of lands you control.
Landfall — Whenever a land you control enters, create a 3/3 green Badger creature token.

## Moon-Blessed Cleric
{2}{W} — Creature — Human Elf Cleric — 3/2 — uncommon
Divine Intervention — When this creature enters, you may search your library for an enchantment card, reveal it, then shuffle and put that card on top.

## Deceiver of Form
{6}{C} — Creature — Eldrazi — 8/8 — rare
({C} represents colorless mana.)
At the beginning of combat on your turn, reveal the top card of your library. If a creature card is revealed this way, you may have creatures you control other than this creature become copies of that card until end of turn. You may put that card on the bottom of your library.

## Ruham Djinn
{5}{W} — Creature — Djinn — 5/5 — uncommon
First strike
This creature gets -2/-2 as long as white is the most common color among all permanents or is tied for most common.

## Orazca Puzzle-Door
{U} — Artifact — common
{1}, {T}, Sacrifice this artifact: Look at the top two cards of your library. Put one of those cards into your hand and the other into your graveyard.

## Wort, Boggart Auntie
{2}{B}{R} — Legendary Creature — Goblin Shaman — 3/3 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, you may return target Goblin card from your graveyard to your hand.

## Merseine
{2}{U}{U} — Enchantment — Aura — common
Enchant creature
This Aura enters with three net counters on it.
Enchanted creature doesn't untap during its controller's untap step if this Aura has a net counter on it.
Pay enchanted creature's mana cost: Remove a net counter from this Aura. Only the controller of the enchanted creature may activate this ability.

## Charismatic Conqueror
{1}{W} — Creature — Vampire Soldier — 2/2 — rare
Vigilance
Whenever an artifact or creature an opponent controls enters untapped, they may tap that permanent. If they don't, you create a 1/1 white Vampire creature token with lifelink.

## Utrom Scientists
{2}{U} — Artifact Creature — Utrom Robot Scientist — 2/2 — common
When this creature enters, tap up to one target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Arni Metalbrow
{2}{R} — Legendary Creature — Human Berserker — 3/3 — rare
Whenever a creature you control attacks or enters attacking, you may pay {1}{R}. If you do, you may put a creature card with mana value less than that creature's mana value from your hand onto the battlefield tapped and attacking.

## Vulture, Feathered Fiend
{2}{U}{U} — Legendary Creature — Human Artificer Villain — 2/4 — rare
Flying
Whenever one or more creatures you control with flying deal combat damage to a player, put a +1/+1 counter on each of those creatures and draw a card.

## Felidar Sovereign
{4}{W}{W} — Creature — Cat Beast — 4/6 — mythic
Vigilance (Attacking doesn't cause this creature to tap.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
At the beginning of your upkeep, if you have 40 or more life, you win the game.

## Kor Cartographer
{3}{W} — Creature — Kor Scout — 2/2 — common
When this creature enters, you may search your library for a Plains card, put it onto the battlefield tapped, then shuffle.

## Keeper of Kookus
{R} — Creature — Goblin — 1/1 — common
{R}: This creature gains protection from red until end of turn.

## Three Bowls of Porridge
{2} — Artifact — Food — uncommon
{2}, {T}: Choose one that hasn't been chosen —
• This artifact deals 2 damage to target creature.
• Tap target creature.
• Sacrifice this artifact. You gain 3 life.

## Prismabasher
{4}{G}{G} — Creature — Elemental — 6/6 — uncommon
Trample
Vivid — When this creature enters, up to X target creatures you control get +X/+X until end of turn, where X is the number of colors among permanents you control.

## Warlord's Elite
{2}{W} — Creature — Human Soldier — 4/4 — common
As an additional cost to cast this spell, tap two untapped artifacts, creatures, and/or lands you control.

## Valakut Exploration
{2}{R} — Enchantment — rare
Landfall — Whenever a land you control enters, exile the top card of your library. You may play that card for as long as it remains exiled.
At the beginning of your end step, if there are cards exiled with this enchantment, put them into their owner's graveyard, then this enchantment deals that much damage to each opponent.

## Scorched Ruins
(no cost) — Land — rare
If this land would enter, sacrifice two untapped lands instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add {C}{C}{C}{C}.

## Phyrexian Monitor
{3}{B} — Creature — Phyrexian Skeleton — 2/2 — common
{B}: Regenerate this creature.

## Naomi, Pillar of Order
{3}{W}{B} — Legendary Creature — Human Advisor — 4/4 — uncommon
Whenever Naomi enters or attacks, if you control an artifact and an enchantment, create a 2/2 white Samurai creature token with vigilance.

## Hopeful Vigil
{1}{W} — Enchantment — common
When this enchantment enters, create a 2/2 white Knight creature token with vigilance.
When this enchantment is put into a graveyard from the battlefield, scry 2.
{2}{W}: Sacrifice this enchantment.

## Polukranos, Unchained
{2}{B}{G} — Legendary Creature — Zombie Hydra — 0/0 — mythic
Polukranos enters with six +1/+1 counters on it. It escapes with twelve +1/+1 counters on it instead.
If damage would be dealt to Polukranos while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it.
{1}{B}{G}: Polukranos fights another target creature.
Escape—{4}{B}{G}, Exile six other cards from your graveyard.

## Red Ghost, Intangible Genius
{2}{U}{R} — Legendary Creature — Human Scientist Villain — 2/3 — rare
Ward {2}
Red Ghost can't be blocked.
Whenever you draw your second card each turn, create a 3/3 red Ape Villain creature token with haste.

## Origin of the Hulk
{2}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 green and white Citizen creature token.
II — Put two +1/+1 counters on target creature you control.
III — Target creature you control gets +3/+3 and gains trample until end of turn.

## Thunderclap
{2}{R} — Instant — common
You may sacrifice a Mountain rather than pay this spell's mana cost.
Thunderclap deals 3 damage to target creature.

## Parnesse, the Subtle Brush
{2}{U}{B}{R} — Legendary Creature — Vampire Wizard — 4/4 — mythic
Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, counter that spell or ability unless that player pays 4 life.
Whenever you copy a spell, up to one target opponent may also copy that spell. They may choose new targets for that copy.

## Harvestrite Host
{2}{W} — Creature — Rabbit Citizen — 3/3 — uncommon
Whenever this creature or another Rabbit you control enters, target creature you control gets +1/+0 until end of turn. Then draw a card if this is the second time this ability has resolved this turn.

## World Map
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{3}, {T}, Sacrifice this artifact: Search your library for a land card, reveal it, put it into your hand, then shuffle.

## Reality Hemorrhage
{1}{R} — Instant — common
Devoid (This card has no color.)
Reality Hemorrhage deals 2 damage to any target.

## Théoden, King of Rohan
{1}{R}{W} — Legendary Creature — Human Noble — 2/3 — uncommon
Whenever Théoden or another Human you control enters, target creature gains double strike until end of turn.

## Censor
{1}{U} — Instant — uncommon
Counter target spell unless its controller pays {1}.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Touch of the Void
{2}{R} — Sorcery — common
Devoid (This card has no color.)
Touch of the Void deals 3 damage to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Fire Juggler
{2}{R} — Creature — Goblin Shaman — 2/2 — common
Whenever this creature becomes blocked, clash with an opponent. If you win, this creature deals 4 damage to each creature blocking it. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Colonel Autumn
{1}{W}{B} — Legendary Creature — Human Soldier — 2/3 — rare
Lifelink
Exploit (When this creature enters, you may sacrifice a creature.)
Other legendary creatures you control have exploit.
Whenever a creature you control exploits a creature, put a +1/+1 counter on each creature you control.

## Earsplitting Rats
{3}{B} — Creature — Rat — 2/1 — common
When this creature enters, each player discards a card.
Discard a card: Regenerate this creature.

## Reaver Ambush
{2}{B} — Instant — uncommon
Exile target creature with power 3 or less.

## Boar Umbra
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Aloy, Savior of Meridian
{3}{G}{U} — Legendary Creature — Human Warrior — 3/5 — mythic
Vigilance, reach
In You, All Things Are Possible — Whenever one or more artifact creatures you control attack, discover X, where X is the greatest power among them. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Rout
{3}{W}{W} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
Destroy all creatures. They can't be regenerated.

## Obuun, Mul Daya Ancestor
{1}{R}{G}{W} — Legendary Creature — Elf Spirit — 3/3 — mythic
At the beginning of combat on your turn, up to one target land you control becomes an X/X Elemental creature with trample and haste until end of turn, where X is Obuun's power. It's still a land.
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature.

## V'Ger, the Intruder
{6}{U} — Legendary Artifact Creature — Construct — 5/7 — uncommon
Flying
Whenever V'Ger enters or attacks, choose one —
• Look at target opponent's hand, then draw a card.
• Creatures your opponents control get -1/-0 until your next turn.

## Mystic Compass
{2} — Artifact — uncommon
{1}, {T}: Target land becomes the basic land type of your choice until end of turn.

## Goliath Daydreamer
{2}{R}{R} — Creature — Giant Wizard — 4/4 — rare
Whenever you cast an instant or sorcery spell from your hand, exile that card with a dream counter on it instead of putting it into your graveyard as it resolves.
Whenever this creature attacks, you may cast a spell from among cards you own in exile with dream counters on them without paying its mana cost.

## Searslicer Goblin
{1}{R} — Creature — Goblin Warrior — 2/1 — rare
Raid — At the beginning of your end step, if you attacked this turn, create a 1/1 red Goblin creature token.

## Whirling Dervish
{G}{G} — Creature — Human Monk — 1/1 — special
Protection from black
At the beginning of each end step, if this creature dealt damage to an opponent this turn, put a +1/+1 counter on it.

## Sunfire Torch
{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Sunfire Torch. When you do, this creature deals 2 damage to any target."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Infernal Caretaker
{3}{B} — Creature — Human Cleric — 2/2 — common
Morph {3}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, return all Zombie cards from all graveyards to their owners' hands.

## Riling Dawnbreaker // Signaling Roar
{4}{W} // {1}{W} — Creature — Dragon // Sorcery — Omen — 3/4 — common
Flying, vigilance
At the beginning of combat on your turn, another target creature you control gets +1/+0 until end of turn. // Create a 2/2 white Soldier creature token. (Then shuffle this card into its owner's library.)

## Pulse of the Dross
{1}{B}{B} — Sorcery — rare
Target player reveals three cards from their hand and you choose one of them. That player discards that card. Then if that player has more cards in hand than you, return Pulse of the Dross to its owner's hand.

## The Ruinous Wrecking Crew
{X}{B}{R} — Legendary Creature — Human Villain — 2/2 — rare
The Ruinous Wrecking Crew enters with X +1/+1 counters on it.
When The Ruinous Wrecking Crew enters, choose up to X —
• Discard a card, then draw a card.
• Target opponent loses 2 life.
• Destroy target token.
• Each player sacrifices a creature of their choice.

## Kitesail Larcenist
{2}{U} — Creature — Human Pirate — 2/3 — rare
Flying, ward {1}
When this creature enters, for each player, choose up to one other target artifact or creature that player controls. For as long as this creature remains on the battlefield, the chosen permanents become Treasure artifacts with "{T}, Sacrifice this artifact: Add one mana of any color" and lose all other abilities.

## Savage Swipe
{G} — Sorcery — common
Target creature you control gets +2/+2 until end of turn if its power is 2. Then it fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Nadaar, Selfless Paladin
{2}{W} — Legendary Creature — Dragon Knight — 3/3 — rare
Vigilance
Whenever Nadaar enters or attacks, venture into the dungeon. (Enter the first room or advance to the next room.)
Other creatures you control get +1/+1 as long as you've completed a dungeon.

## Exsanguinate
{X}{B}{B} — Sorcery — uncommon
Each opponent loses X life. You gain life equal to the life lost this way.

## Quill-Blade Laureate // Twofold Intent
{1}{W} // {1}{W} — Creature — Human Cleric // Sorcery — 1/1 — uncommon
Double strike
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target creature gets +1/+0 and gains double strike until end of turn.

## Ghor-Clan Rampager
{2}{R}{G} — Creature — Beast — 4/4 — uncommon
Trample
Bloodrush — {R}{G}, Discard this card: Target attacking creature gets +4/+4 and gains trample until end of turn.

## Captain America, Unbowed
{3}{W} — Legendary Creature — Human Soldier Hero — 3/4 — rare
Flash
When Captain America enters, Soldiers and Heroes you control gain indestructible until end of turn.

## Valgavoth's Onslaught
{X}{X}{G} — Sorcery — rare
Manifest dread X times, then put X +1/+1 counters on each of those creatures. (To manifest dread, look at the top two cards of your library, then put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Mutagenic Growth
{G/P} — Instant — uncommon
({G/P} can be paid with either {G} or 2 life.)
Target creature gets +2/+2 until end of turn.

## Orcish Oriflamme
{3}{R} — Enchantment — common
Attacking creatures you control get +1/+0.

## Glitch Ghost Surveyor
{2}{U} — Creature — Spirit Scout — 2/2 — common
Flying
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {3}, Exile this card from your graveyard: Draw a card.

## Jason Bright, Glowing Prophet
{2}{U} — Legendary Creature — Zombie Mutant Advisor — 2/3 — rare
Whenever a Zombie or Mutant you control dies, if its power was different from its base power, draw a card.
Come Fly With Me — {2}, Sacrifice a creature: Put a +1/+1 counter on target creature you control. It gains flying until end of turn.

## Cruel Revival
{4}{B} — Instant — uncommon
Destroy target non-Zombie creature. It can't be regenerated. Return up to one target Zombie card from your graveyard to your hand.

## Bruna, the Fading Light
{5}{W}{W} — Legendary Creature — Angel Horror — 5/7 — rare
When you cast this spell, you may return target Angel or Human creature card from your graveyard to the battlefield.
Flying, vigilance
(Melds with Gisela, the Broken Blade.)

## Genemorph Imago
{G}{U} — Creature — Insect Druid — 1/3 — rare
Flying
Landfall — Whenever a land you control enters, target creature has base power and toughness 3/3 until end of turn. If you control six or more lands, that creature has base power and toughness 6/6 until end of turn instead.

## Cheerful Osteomancer // Raise Dead
{3}{B} // {B} — Creature — Orc Warlock // Sorcery — 4/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Return target creature card from your graveyard to your hand.

## Hero of Leina Tower
{G} — Creature — Human Warrior — 1/1 — uncommon
Heroic — Whenever you cast a spell that targets this creature, you may pay {X}. If you do, put X +1/+1 counters on this creature.

## Hullbreacher
{2}{U} — Creature — Merfolk Pirate — 3/2 — rare
Flash
If an opponent would draw a card except the first one they draw in each of their draw steps, instead you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Volcanic Salvo
{10}{R}{R} — Sorcery — rare
This spell costs {X} less to cast, where X is the total power of creatures you control.
Volcanic Salvo deals 6 damage to each of up to two target creatures and/or planeswalkers.

## Scolding Administrator
{W}{B} — Creature — Dwarf Cleric — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.
When this creature dies, if it had counters on it, put those counters on up to one target creature.

## Barrow-Blade
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1.
Whenever equipped creature blocks or becomes blocked by a creature, that creature loses all abilities until end of turn.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Flux
{2}{U} — Sorcery — common
Each player discards any number of cards, then draws that many cards.
Draw a card.

## Hearth Elemental // Stoke Genius
{5}{R} // {1}{R} — Creature — Elemental // Sorcery — Adventure — 4/5 — uncommon
This spell costs {X} less to cast, where X is the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure. // Discard your hand, then draw two cards. (Then exile this card. You may cast the creature later from exile.)

## Dream Thief
{2}{U} — Creature — Faerie Rogue — 2/1 — common
Flying
When this creature enters, draw a card if you've cast another blue spell this turn.

## Reenact the Crime
{1}{U}{U}{U} — Instant — rare
Exile target nonland card in a graveyard that was put there from anywhere this turn. Copy it. You may cast the copy without paying its mana cost.

## Electric Seaweed
{2}{R}{R} — Creature — Plant Wall — 0/4 — rare
Defender, haste
When this creature enters, until end of turn, whenever another creature dies, this creature deals 1 damage to each non-Wall creature.
{T}: This creature deals 1 damage to any target.

## Disappear
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
{U}: Return enchanted creature and this Aura to their owners' hands.

## Mind Spiral
{4}{U} — Sorcery — common
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
Target player draws three cards. If the gift was promised, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Relentless Pursuit
{2}{G} — Sorcery — common
Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

## Grisly Ritual
{5}{B} — Sorcery — common
Destroy target creature or planeswalker. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Arni Slays the Troll
{R}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Target creature you control fights up to one target creature you don't control.
II — Add {R}. Put two +1/+1 counters on up to one target creature you control.
III — You gain life equal to the greatest power among creatures you control.

## Part the Waterveil
{4}{U}{U} — Sorcery — mythic
Take an extra turn after this one. Exile Part the Waterveil.
Awaken 6—{6}{U}{U}{U} (If you cast this spell for {6}{U}{U}{U}, also put six +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Cerulean Wisps
{U} — Instant — common
Target creature becomes blue until end of turn. Untap that creature.
Draw a card.

## Emergent Haunting
{1}{U} — Enchantment — uncommon
At the beginning of your end step, if you haven't cast a spell from your hand this turn and this enchantment isn't a creature, it becomes a 3/3 Spirit creature with flying in addition to its other types.
{2}{U}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Angelic Quartermaster
{3}{W}{W} — Creature — Angel Soldier — 3/3 — uncommon
Flying
When this creature enters, put a +1/+1 counter on each of up to two other target creatures.

## Kami of Twisted Reflection
{1}{U}{U} — Creature — Spirit — 2/2 — common
Sacrifice this creature: Return target creature you control to its owner's hand.

## Ecstatic Electromancer
{1}{U/R}{U/R} — Creature — Goblin Wizard — 2/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature enters or attacks, you may discard a card. If you do, draw a card.

## Persuasion
{3}{U}{U} — Enchantment — Aura — uncommon
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
You control enchanted creature.

## District Guide
{2}{G} — Creature — Elf Scout — 2/2 — uncommon
When this creature enters, you may search your library for a basic land card or Gate card, reveal it, put it into your hand, then shuffle.

## Seedship Broodtender
{B}{G} — Creature — Insect Citizen — 2/3 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
{3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

## Wirewood Channeler
{3}{G} — Creature — Elf Druid — 2/2 — uncommon
{T}: Add X mana of any one color, where X is the number of Elves on the battlefield.

## Selvala, Eager Trailblazer
{2}{G}{W} — Legendary Creature — Elf Scout — 4/5 — mythic
Vigilance
Whenever you cast a creature spell, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
{T}: Choose a color. Add one mana of that color for each different power among creatures you control.

## Noggle the Mind
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature loses all abilities and is a colorless Noggle with base power and toughness 1/1. (It loses all colors and all other creature types.)

## Lightning Storm
{1}{R}{R} — Instant — uncommon
Lightning Storm deals X damage to any target, where X is 3 plus the number of charge counters on Lightning Storm.
Discard a land card: Put two charge counters on Lightning Storm. You may choose a new target for it. Any player may activate this ability but only if Lightning Storm is on the stack.

## Roiling Regrowth
{2}{G} — Instant — uncommon
Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Glimpse, the Unthinkable
{2}{U}{B} — Legendary Creature — Illusion Rogue — 4/5 — rare
Shroud (This creature can't be the target of spells or abilities.)
Glimpse, the Unthinkable can't be chosen.
The name Glimpse, the Unthinkable can't be chosen.

## Herald's Horn
{3} — Artifact — uncommon
As this artifact enters, choose a creature type.
Creature spells you cast of the chosen type cost {1} less to cast.
At the beginning of your upkeep, look at the top card of your library. If it's a creature card of the chosen type, you may reveal it and put it into your hand.

## Shield of the Righteous
{W}{U} — Artifact — Equipment — uncommon
Equipped creature gets +0/+2 and has vigilance.
Whenever equipped creature blocks a creature, that creature doesn't untap during its controller's next untap step.
Equip {2}

## Cathedral Membrane
{1}{W/P} — Artifact Creature — Phyrexian Wall — 0/3 — uncommon
({W/P} can be paid with either {W} or 2 life.)
Defender
When this creature dies during combat, it deals 6 damage to each creature it blocked this combat.

## Moonlit Meditation
{2}{U} — Enchantment — Aura — rare
Enchant artifact or creature you control
The first time you would create one or more tokens each turn, you may instead create that many tokens that are copies of enchanted permanent.

## Vault 12: The Necropolis
{4}{B}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each player gets three rad counters.
II — Create X 2/2 black Zombie Mutant creature tokens, where X is the total number of rad counters among players.
III — Put two +1/+1 counters on each creature you control that's a Zombie or Mutant.

## Savai Crystal
{3} — Artifact — uncommon
{T}: Add {R}, {W}, or {B}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Auramancer
{2}{W} — Creature — Human Wizard — 2/2 — common
When this creature enters, you may return target enchantment card from your graveyard to your hand.

## Aliban's Tower
{1}{R} — Instant — common
Target blocking creature gets +3/+1 until end of turn.

## Oblation
{2}{W} — Instant — rare
The owner of target nonland permanent shuffles it into their library, then draws two cards.

## Pendant of Prosperity
{3} — Artifact — rare
This artifact enters under the control of an opponent of your choice.
{2}, {T}: Draw a card, then you may put a land card from your hand onto the battlefield. This artifact's owner draws a card, then that player may put a land card from their hand onto the battlefield.

## Kolaghan Monument
{3} — Artifact — uncommon
{T}: Add {B} or {R}.
{4}{B}{R}: This artifact becomes a 4/4 black and red Dragon artifact creature with flying until end of turn.

## Starnheim Courser
{2}{W} — Creature — Pegasus — 2/2 — common
Flying
Artifact and enchantment spells you cast cost {1} less to cast.

## Logic Knot
{X}{U}{U} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Counter target spell unless its controller pays {X}.

## Thrilling Encore
{4}{B} — Instant — rare
Put onto the battlefield under your control all creature cards in all graveyards that were put there from the battlefield this turn.

## Open the Way
{X}{G}{G} — Sorcery — rare
X can't be greater than the number of players in the game.
Reveal cards from the top of your library until you reveal X land cards. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.

## Skywhaler's Shot
{2}{W} — Instant — common
Destroy target creature with power 3 or greater. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ixidron
{3}{U}{U} — Creature — Illusion — */* — rare
As this creature enters, turn all other nontoken creatures face down. (They're 2/2 creatures.)
Ixidron's power and toughness are each equal to the number of face-down creatures on the battlefield.

## Orochi Sustainer
{1}{G} — Creature — Snake Shaman — 1/2 — common
{T}: Add {G}.

## Timestream Navigator
{1}{U} — Creature — Human Pirate Wizard — 1/1 — mythic
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
{2}{U}{U}, {T}, Put this creature on the bottom of its owner's library: Take an extra turn after this one. Activate only if you have the city's blessing.

## Izoni, Center of the Web
{4}{B}{G} — Legendary Creature — Elf Detective — 5/4 — rare
Menace
Whenever Izoni enters or attacks, you may collect evidence 4. If you do, create two 2/1 black and green Spider creature tokens with reach and menace.
Sacrifice four tokens: Surveil 2, then draw two cards. You gain 2 life.

## Take Inventory
{1}{U} — Sorcery — common
Draw a card, then draw cards equal to the number of cards named Take Inventory in your graveyard.

## Akki Battle Squad
{5}{R} — Creature — Goblin Samurai — 6/6 — rare
Whenever one or more modified creatures you control attack, untap all modified creatures you control. After this phase, there is an additional combat phase. This ability triggers only once each turn. (Equipment, Auras you control, and counters are modifications.)

## Start // Finish
{2}{W} // {2}{B} — Instant // Sorcery — uncommon
Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature.

## Footlight Fiend
{B/R} — Creature — Devil — 1/1 — common
When this creature dies, it deals 1 damage to any target.

## Termagant Swarm
{X}{G} — Creature — Tyranid — 0/0 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Death Frenzy — When this creature dies, create a number of 1/1 green Tyranid creature tokens equal to this creature's power.

## Task Mage Assembly
{2}{R} — Enchantment — rare
When there are no creatures on the battlefield, sacrifice this enchantment.
{2}: This enchantment deals 1 damage to target creature. Any player may activate this ability but only as a sorcery.

## Tecton, Malignant Ruin
{6}{B}{B} — Legendary Creature — Elemental Kraken — 5/5 — mythic
Fathomless descent — This spell costs {1} less to cast for each permanent card in your graveyard.
Menace, deathtouch
Whenever you sacrifice another permanent, draw a card.

## Shield of the Realm
{2} — Artifact — Equipment — uncommon
If a source would deal damage to equipped creature, prevent 2 of that damage.
Equip {1}

## Morcant's Loyalist
{1}{B}{G} — Creature — Elf Warrior — 3/2 — uncommon
Other Elves you control get +1/+1.
When this creature dies, return another target Elf card from your graveyard to your hand.

## Reach the Horizon
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards and/or Town cards with different names, put them onto the battlefield tapped, then shuffle.

## Soldier Replica
{3} — Artifact Creature — Soldier — 1/3 — common
{1}{W}, Sacrifice this creature: It deals 3 damage to target attacking or blocking creature.

## Guul Draz Assassin
{B} — Creature — Vampire Assassin — 1/1 — rare
Level up {1}{B} ({1}{B}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-3
2/2
{B}, {T}: Target creature gets -2/-2 until end of turn.
LEVEL 4+
4/4
{B}, {T}: Target creature gets -4/-4 until end of turn.

## Vampire Neonate
{B} — Creature — Vampire — 0/3 — common
{2}, {T}: Each opponent loses 1 life and you gain 1 life.

## Search Elemental
{U} — Creature — Elemental — 1/1 — rare
Whenever you search your library, scry 1.
Scryfall — Whenever you scry, put a +1/+1 counter on Search Elemental. It can't be blocked this turn.

## Oko, the Ringleader
{2}{G}{U} — Legendary Planeswalker — Oko — mythic
At the beginning of combat on your turn, Oko becomes a copy of up to one target creature you control until end of turn, except he has hexproof.
+1: Draw two cards. If you've committed a crime this turn, discard a card. Otherwise, discard two cards.
−1: Create a 3/3 green Elk creature token.
−5: For each other nonland permanent you control, create a token that's a copy of that permanent.

## Experimental Synthesizer
{R} — Artifact — common
When this artifact enters or leaves the battlefield, exile the top card of your library. Until end of turn, you may play that card.
{2}{R}, Sacrifice this artifact: Create a 2/2 white Samurai creature token with vigilance. Activate only as a sorcery.

## Driftgloom Coyote
{3}{W}{W} — Creature — Elemental Coyote — 3/4 — uncommon
When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield. If that creature had power 2 or less, put a +1/+1 counter on this creature.

## Searing Barrage
{4}{R} — Instant — common
Searing Barrage deals 5 damage to target creature.
Adamant — If at least three red mana was spent to cast this spell, Searing Barrage deals 3 damage to that creature's controller.

## Krosan Constrictor
{3}{G} — Creature — Snake — 2/2 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
{T}: Target black creature gets -2/-0 until end of turn.

## Wizened Mentor
{1}{W} — Creature — Zombie Cleric — 2/2 — rare
Whenever an opponent activates an ability of a permanent that isn't a mana ability, you create a 1/1 white Zombie creature token. This ability triggers only once each turn.

## S.H.I.E.L.D. Spy Kit
{W} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature attacks alone, untap it and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Adanto Vanguard
{1}{W} — Creature — Vampire Soldier — 1/1 — uncommon
As long as this creature is attacking, it gets +2/+0.
Pay 4 life: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Drey Keeper
{3}{B}{G} — Creature — Elf Druid — 2/2 — common
When this creature enters, create two 1/1 green Squirrel creature tokens.
{3}{B}: Squirrels you control get +1/+0 and gain menace until end of turn.

## Sink into Stupor // Soporific Springs
{1}{U}{U} — Instant // Land — uncommon
Return target spell or nonland permanent an opponent controls to its owner's hand. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {U}.

## Watercourser
{2}{U} — Creature — Elemental — 2/3 — common
{U}: This creature gets +1/-1 until end of turn.

## Rampart Architect
{3}{G} — Creature — Elephant Advisor — 3/4 — rare
Whenever this creature enters or attacks, create a 1/3 white Wall creature token with defender.
Whenever a creature you control with defender dies, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Chaos Harlequin
{2}{R}{R} — Creature — Human — 2/4 — rare
{R}: Exile the top card of your library. If that card is a land card, this creature gets -4/-0 until end of turn. Otherwise, this creature gets +2/+0 until end of turn.

## Covetous Castaway // Ghostly Castigator
{1}{U} — Creature — Human // Creature — Spirit — 1/3 — uncommon
When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

## Season of Renewal
{2}{G} — Instant — common
Choose one or both —
• Return target creature card from your graveyard to your hand.
• Return target enchantment card from your graveyard to your hand.

## Shieldmate's Blessing
{W} — Instant — common
Prevent the next 3 damage that would be dealt to any target this turn.

## Gyre Engineer
{1}{G}{U} — Creature — Vedalken Wizard — 1/1 — uncommon
{T}: Add {G}{U}.

## Hostage Taker
{2}{U}{B} — Creature — Human Pirate — 2/3 — rare
When this creature enters, exile another target creature or artifact until this creature leaves the battlefield. You may cast that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.

## Cytoplast Manipulator
{2}{U}{U} — Creature — Human Wizard Mutant — 0/0 — rare
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{U}, {T}: Gain control of target creature with a +1/+1 counter on it for as long as this creature remains on the battlefield.

## The City on the Edge of Forever
{3}{W}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — All artifacts and creatures phase out. Create a 0/1 white Human creature token with "Permanents can't phase in." (Treat phased-out permanents and anything attached to them as though they don't exist.)
II — You draw two cards and each player loses 2 life.
III — Sacrifice a creature token. If you do, you gain 5 life.

## Chase Inspiration
{U} — Instant — common
Target creature you control gets +0/+3 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Mona Lisa, Ever Adaptable
{3}{G} — Legendary Creature — Lizard Mutant — 4/4 — rare
Whenever a player casts a creature spell, you create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Necrotic Ooze
{2}{B}{B} — Creature — Ooze — 4/3 — rare
As long as this creature is on the battlefield, it has all activated abilities of all creature cards in all graveyards.

## Final Payment
{W}{B} — Instant — common
As an additional cost to cast this spell, pay 5 life or sacrifice a creature or enchantment.
Destroy target creature.

## Steelclaw Lance
{B}{R} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2.
Equip Knight {1}
Equip {3}

## Mountain Titan
{2}{B}{R} — Creature — Giant — 2/2 — rare
{1}{R}{R}: Until end of turn, whenever you cast a black spell, put a +1/+1 counter on this creature.

## Rot Farm Mortipede
{3}{B} — Creature — Insect — 3/4 — common
Whenever one or more creature cards leave your graveyard, this creature gets +1/+0 and gains menace and lifelink until end of turn.

## Tireless Tracker
{2}{G} — Creature — Human Scout — 3/2 — rare
Landfall — Whenever a land you control enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, put a +1/+1 counter on this creature.

## Deity of Scars
{B/G}{B/G}{B/G}{B/G}{B/G} — Creature — Spirit Avatar — 7/7 — rare
Trample
This creature enters with two -1/-1 counters on it.
{B/G}, Remove a -1/-1 counter from this creature: Regenerate this creature.

## Goblin Electromancer
{U}{R} — Creature — Goblin Wizard — 2/2 — common
Instant and sorcery spells you cast cost {1} less to cast.

## Loyal Warhound
{1}{W} — Creature — Dog — 3/1 — rare
Vigilance
When this creature enters, if an opponent controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.

## Archmage of Echoes
{4}{U} — Creature — Faerie Wizard — 4/4 — rare
Flying, ward {2}
Whenever you cast a Faerie or Wizard permanent spell, copy it. (The copy becomes a token.)

## Genesis Ultimatum
{G}{G}{U}{U}{U}{R}{R} — Sorcery — rare
Look at the top five cards of your library. Put any number of permanent cards from among them onto the battlefield and the rest into your hand. Exile Genesis Ultimatum.

## Veiled Shade
{2}{B} — Creature — Shade — 2/2 — common
{1}{B}: This creature gets +1/+1 until end of turn.

## Signature Slam
{2}{G} — Instant — uncommon
Put a +1/+1 counter on target creature you control, then each modified creature you control deals damage equal to its power to target creature you don't control. (Equipment, Auras you control, and counters are modifications.)

## Orcish Healer
{R}{R} — Creature — Orc Cleric — 1/1 — uncommon
{R}{R}, {T}: Target creature can't be regenerated this turn.
{B}{B}{R}, {T}: Regenerate target black or green creature.
{R}{G}{G}, {T}: Regenerate target black or green creature.

## Skinbrand Goblin
{1}{R} — Creature — Goblin Warrior — 2/1 — common
Bloodrush — {R}, Discard this card: Target attacking creature gets +2/+1 until end of turn.

## Life Matrix
{4} — Artifact — rare
{4}, {T}: Put a matrix counter on target creature and that creature gains "Remove a matrix counter from this creature: Regenerate this creature." Activate only during your upkeep.

## Retribution of the Ancients
{B} — Enchantment — rare
{B}, Remove X +1/+1 counters from among creatures you control: Target creature gets -X/-X until end of turn.

## Sorin the Mirthless
{2}{B}{B} — Legendary Planeswalker — Sorin — mythic
+1: Look at the top card of your library. You may reveal that card and put it into your hand. If you do, you lose life equal to its mana value.
−2: Create a 2/3 black Vampire creature token with flying and lifelink.
−7: Sorin deals 13 damage to any target. You gain 13 life.

## Garruk's Horde
{5}{G}{G} — Creature — Beast — 7/7 — rare
Trample
Play with the top card of your library revealed.
You may cast creature spells from the top of your library. (Do this only any time you could cast that creature spell. You still pay the spell's costs.)

## Soraya the Falconer
{1}{W}{W} — Legendary Creature — Human — 2/2 — rare
Bird creatures get +1/+1.
{1}{W}: Target Bird creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding a player controls are blocking or being blocked by a creature, that player divides that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Mind Harness
{U} — Enchantment — Aura — uncommon
Enchant red or green creature
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
You control enchanted creature.

## Silhouette
{1}{U} — Instant — uncommon
Choose target creature. If a spell or ability that targets that creature would cause a source to deal damage to that creature this turn, prevent that damage.

## Necromancer's Magemark
{2}{B} — Enchantment — Aura — common
Enchant creature
Creatures you control that are enchanted get +1/+1.
If a creature you control that's enchanted would die, return it to its owner's hand instead.

## Dream Seizer
{3}{B} — Creature — Faerie Rogue — 3/2 — common
Flying
When this creature enters, you may blight 1. If you do, each opponent discards a card. (To blight 1, put a -1/-1 counter on a creature you control.)

## Dowsing Device // Geode Grotto
{1}{R} — Artifact // Land — Cave — uncommon
Whenever this artifact or another artifact you control enters, up to one target creature you control gets +1/+0 and gains haste until end of turn. Then transform this artifact if you control four or more artifacts. // (Transforms from Dowsing Device.)
{T}: Add {R}.
{2}{R}, {T}: Until end of turn, target creature gains haste and gets +X/+0, where X is the number of artifacts you control. Activate only as a sorcery.

## Fervent Strike
{R} — Instant — common
Target creature gets +1/+0 and gains first strike and haste until end of turn.

## Thunderscape Battlemage
{2}{R} — Creature — Human Wizard — 2/2 — uncommon
Kicker {1}{B} and/or {G} (You may pay an additional {1}{B} and/or {G} as you cast this spell.)
When this creature enters, if it was kicked with its {1}{B} kicker, target player discards two cards.
When this creature enters, if it was kicked with its {G} kicker, destroy target enchantment.

## Unquestioned Authority
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has protection from creatures.

## Voldaren Thrillseeker
{2}{R} — Creature — Vampire Warrior — 1/1 — rare
Backup 2 (When this creature enters, put two +1/+1 counters on target creature. If that's another creature, it gains the following ability until end of turn.)
{1}, Sacrifice this creature: It deals damage equal to its power to any target.

## Faebloom Trick
{2}{U} — Instant — uncommon
Create two 1/1 blue Faerie creature tokens with flying. When you do, tap target creature an opponent controls.

## Thunderherd Migration
{1}{G} — Sorcery — uncommon
As an additional cost to cast this spell, reveal a Dinosaur card from your hand or pay {1}.
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Tangled Skyline
{4}{G} — Enchantment — uncommon
When this enchantment enters, you gain 5 life and incubate 5. (Create an Incubator token with five +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Phyrexians you control have reach.

## Hero of Oxid Ridge
{2}{R}{R} — Creature — Human Knight — 4/2 — mythic
Haste
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Whenever this creature attacks, creatures with power 1 or less can't block this turn.

## Goblin Assassin
{3}{R}{R} — Creature — Goblin Assassin — 2/2 — uncommon
Whenever this creature or another Goblin enters, each player flips a coin. Each player whose coin comes up tails sacrifices a creature of their choice.

## Roc Charger
{2}{W} — Creature — Bird — 1/3 — uncommon
Flying
Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

## Heartwood Shard
{3} — Artifact — uncommon
{3}, {T} or {G}, {T}: Target creature gains trample until end of turn.

## Dockworker Drone
{1}{W} — Artifact Creature — Robot — 1/1 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put its counters on target creature you control.

## Praetor's Counsel
{5}{G}{G}{G} — Sorcery — mythic
Return all cards from your graveyard to your hand. Exile Praetor's Counsel. You have no maximum hand size for the rest of the game.

## Wild Research
{2}{R} — Enchantment — rare
{1}{W}: Search your library for an enchantment card and reveal that card. Put it into your hand, then discard a card at random. Then shuffle.
{1}{U}: Search your library for an instant card and reveal that card. Put it into your hand, then discard a card at random. Then shuffle.

## Aven of Enduring Hope
{4}{W} — Creature — Bird Cleric — 3/3 — common
Flying
When this creature enters, you gain 3 life.

## Devour Intellect
{B} — Sorcery — common
Target opponent discards a card. If mana from a Treasure was spent to cast this spell, instead that player reveals their hand, you choose a nonland card from it, then that player discards that card.

## Rapid Hybridization
{U} — Instant — uncommon
Destroy target creature. It can't be regenerated. That creature's controller creates a 3/3 green Frog Lizard creature token.

## Takenuma Bleeder
{2}{B} — Creature — Ogre Shaman — 3/3 — common
Whenever this creature attacks or blocks, you lose 1 life if you don't control a Demon.

## Praetor's Grasp
{1}{B}{B} — Sorcery — rare
Search target opponent's library for a card and exile it face down. Then that player shuffles. You may play that card for as long as it remains exiled.

## Ethereal Champion
{2}{W}{W}{W} — Creature — Avatar — 3/4 — rare
Pay 1 life: Prevent the next 1 damage that would be dealt to this creature this turn.

## Caress of Phyrexia
{3}{B}{B} — Sorcery — uncommon
Target player draws three cards, loses 3 life, and gets three poison counters.

## Contaminated Drink
{X}{U}{B} — Instant — uncommon
Draw X cards, then you get half X rad counters, rounded up.

## Rebel Salvo
{2}{R} — Instant — uncommon
Affinity for Equipment (This spell costs {1} less to cast for each Equipment you control.)
Rebel Salvo deals 5 damage to target creature or planeswalker. That permanent loses indestructible until end of turn.

## Tester of the Tangential
{1}{U} — Creature — Djinn Wizard — 1/1 — uncommon
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
At the beginning of combat on your turn, you may pay {X}. When you do, move X +1/+1 counters from this creature onto another target creature.

## Infectious Bite
{1}{G} — Instant — uncommon
Target creature you control deals damage equal to its power to target creature you don't control. Each opponent gets a poison counter.

## Frightful Delusion
{2}{U} — Instant — common
Counter target spell unless its controller pays {1}. That player discards a card.

## Mind Maggots
{3}{B} — Creature — Insect — 2/2 — uncommon
When this creature enters, discard any number of creature cards. For each card discarded this way, put two +1/+1 counters on this creature.

## Nature's Way
{1}{G} — Sorcery — uncommon
Target creature you control gains vigilance and trample until end of turn. It deals damage equal to its power to target creature you don't control.

## Fireball
{X}{R} — Sorcery — uncommon
This spell costs {1} more to cast for each target beyond the first.
Fireball deals X damage divided evenly, rounded down, among any number of targets.

## Macabre Mockery
{2}{B}{R} — Instant — uncommon
Put target creature card from an opponent's graveyard onto the battlefield under your control. It gets +2/+0 and gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Pizza Face, Gastromancer
{3}{B}{G} — Legendary Artifact Creature — Food Mutant — 2/4 — uncommon
When Pizza Face enters, create a Food token.
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
{10}, {T}, Sacrifice Pizza Face: You gain 15 life.

## Braided Net // Braided Quipu
{2}{U} — Artifact // Artifact — rare
This artifact enters with three net counters on it.
{T}, Remove a net counter from this artifact: Tap another target nonland permanent. Its activated abilities can't be activated for as long as it remains tapped.
Craft with artifact {1}{U} // {3}{U}, {T}: Draw a card for each artifact you control, then put this artifact into its owner's library third from the top.

## Lynde, Cheerful Tormentor
{1}{U}{B}{R} — Legendary Creature — Human Warlock — 2/4 — mythic
Deathtouch
Whenever a Curse is put into your graveyard from the battlefield, return it to the battlefield attached to you at the beginning of the next end step.
At the beginning of your upkeep, you may attach a Curse attached to you to one of your opponents. If you do, draw two cards.

## Monument to Endurance
{3} — Artifact — rare
Whenever you discard a card, choose one that hasn't been chosen this turn —
• Draw a card.
• Create a Treasure token.
• Each opponent loses 3 life.

## Succumb to the Cold
{2}{U} — Instant — uncommon
Tap one or two target creatures an opponent controls. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Pristine Skywise
{4}{W}{U} — Creature — Dragon — 6/4 — rare
Flying
Whenever you cast a noncreature spell, untap this creature. It gains protection from the color of your choice until end of turn.

## Trade Routes
{1}{U} — Enchantment — rare
{1}: Return target land you control to its owner's hand.
{1}, Discard a land card: Draw a card.

## Halam Djinn
{5}{R} — Creature — Djinn — 6/5 — uncommon
Haste
This creature gets -2/-2 as long as red is the most common color among all permanents or is tied for most common.

## Rumbling Ruin
{5}{R} — Creature — Elemental — 6/6 — uncommon
When this creature enters, count the number of +1/+1 counters on creatures you control. Creatures your opponents control with power less than or equal to that number can't block this turn.

## Desert's Due
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. It gets an additional -1/-1 until end of turn for each Desert you control.

## Gixian Skullflayer
{2}{B} — Creature — Phyrexian Human Assassin — 2/3 — common
At the beginning of your upkeep, if there are three or more creature cards in your graveyard, put a +1/+1 counter on this creature.

## Search Party Captain
{3}{W} — Creature — Human Soldier — 2/2 — common
This spell costs {1} less to cast for each creature you attacked with this turn.
When this creature enters, draw a card.

## Alluring Suitor // Deadly Dancer
{2}{R} — Creature — Vampire // Creature — Vampire — 2/3 — uncommon
When you attack with exactly two creatures, transform this creature. // Trample
When this creature transforms into Deadly Dancer, add {R}{R}. Until end of turn, you don't lose this mana as steps and phases end.
{R}{R}: This creature and another target creature each get +1/+0 until end of turn.

## Stormscape Familiar
{1}{U} — Creature — Bird — 1/1 — special
Flying
White spells and black spells you cast cost {1} less to cast.

## Homunculus Horde
{3}{U} — Creature — Homunculus — 2/2 — rare
Whenever you draw your second card each turn, create a token that's a copy of this creature.

## Inspiring Bard
{3}{G} — Creature — Elf Bard — 3/3 — common
When this creature enters, choose one —
• Bardic Inspiration — Target creature gets +2/+2 until end of turn.
• Song of Rest — You gain 3 life.

## Muse Drake
{3}{U} — Creature — Drake — 1/3 — common
Flying
When this creature enters, draw a card.
