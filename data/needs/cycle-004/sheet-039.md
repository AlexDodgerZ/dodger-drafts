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

## Ruin in Their Wake
{1}{G} — Sorcery — uncommon
Devoid (This card has no color.)
Search your library for a basic land card and reveal it. You may put that card onto the battlefield tapped if you control a land named Wastes. Otherwise, put that card into your hand. Then shuffle.

## Healer of the Pride
{3}{W} — Creature — Cat Cleric — 2/3 — uncommon
Whenever another creature you control enters, you gain 2 life.

## Summon: G.F. Ifrit
{2}{R} — Enchantment Creature — Saga Demon — 3/2 — common
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II — You may discard a card. If you do, draw a card.
III, IV — Add {R}.

## Meadowboon
{2}{W}{W} — Creature — Elemental — 3/3 — uncommon
When this creature leaves the battlefield, put a +1/+1 counter on each creature target player controls.
Evoke {3}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Inkshield
{3}{W}{B} — Instant — rare
Prevent all combat damage that would be dealt to you this turn. For each 1 damage prevented this way, create a 2/1 white and black Inkling creature token with flying.

## Orim's Chant
{W} — Instant — rare
Kicker {W} (You may pay an additional {W} as you cast this spell.)
Target player can't cast spells this turn. If this spell was kicked, creatures can't attack this turn.

## Blitzball Shot
{1}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn.

## Inspiring Statuary
{3} — Artifact — rare
Nonartifact spells you cast have improvise. (Your artifacts can help cast those spells. Each artifact you tap after you're done activating mana abilities pays for {1}.)

## Visions of Phyrexia
{2}{R}{R} — Enchantment — rare
At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.
At the beginning of your end step, if you didn't play a card from exile this turn, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## The Wandering Emperor
{2}{W}{W} — Legendary Planeswalker — mythic
Flash
As long as The Wandering Emperor entered this turn, you may activate her loyalty abilities any time you could cast an instant.
+1: Put a +1/+1 counter on up to one target creature. It gains first strike until end of turn.
−1: Create a 2/2 white Samurai creature token with vigilance.
−2: Exile target tapped creature. You gain 2 life.

## The Mending of Dominaria
{3}{G}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Mill two cards, then you may return a creature card from your graveyard to your hand.
III — Return all land cards from your graveyard to the battlefield, then shuffle your graveyard into your library.

## Veteran Swordsmith
{2}{W} — Creature — Human Soldier — 3/2 — common
Other Soldier creatures you control get +1/+0.

## Crossover Collaboration
{2}{R} — Instant — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Exile the top two cards of your library. Until the end of your next turn, you may play those cards. If this spell was cast using teamwork, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Scale of Chiss-Goria
{3} — Artifact — common
Flash
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
{T}: Target creature gets +0/+1 until end of turn.

## Ertai's Scorn
{1}{U}{U} — Instant — uncommon
This spell costs {U} less to cast if an opponent cast two or more spells this turn.
Counter target spell.

## Apocalypse Demon
{4}{B}{B} — Creature — Demon — */* — rare
Flying
Apocalypse Demon's power and toughness are each equal to the number of cards in your graveyard.
At the beginning of your upkeep, tap this creature unless you sacrifice another creature.

## Targ Wrangler
{2}{R} — Creature — Klingon Warrior — 5/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
At the beginning of your end step, if this creature attacked this turn, sacrifice a nonland permanent.

## Blinding Powder
{1} — Artifact — Equipment — uncommon
Equipped creature has "Unattach Blinding Powder: Prevent all combat damage that would be dealt to this creature this turn."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Havoc Demon
{5}{B}{B} — Creature — Demon — 5/5 — uncommon
Flying
When this creature dies, all creatures get -5/-5 until end of turn.

## Stalwart Shield-Bearers
{1}{W} — Creature — Human Soldier — 0/3 — common
Defender
Other creatures you control with defender get +0/+2.

## Exterminator Magmarch
{2}{B}{R} — Artifact Creature — Phyrexian Construct — 5/3 — rare
Whenever you cast an instant or sorcery spell that targets only a single nonland permanent an opponent controls, if another opponent controls one or more nonland permanents that spell could target, choose one of those permanents. Copy that spell. The copy targets the chosen permanent.
{1}{B}: Regenerate this creature.

## Ring of Three Wishes
{5} — Artifact — mythic
This artifact enters with three wish counters on it.
{5}, {T}, Remove a wish counter from this artifact: Search your library for a card, put that card into your hand, then shuffle.

## Stand Firm
{W} — Instant — common
Target creature gets +1/+1 until end of turn. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Grenzo, Dungeon Warden
{X}{B}{R} — Legendary Creature — Goblin Rogue — 2/2 — rare
Grenzo enters with X +1/+1 counters on it.
{2}: Put the bottom card of your library into your graveyard. If it's a creature card with power less than or equal to Grenzo's power, put it onto the battlefield.

## Kyren Toy
{3} — Artifact — rare
{1}, {T}: Put a charge counter on this artifact.
{T}, Remove X charge counters from this artifact: Add an amount of {C} equal to X plus one.

## All-You-Can-Eat Buffet
{2}{G}{G} — Enchantment — rare
You may look at the top card of your library any time.
You may play lands and cast creature spells from the top of your library.
The top card of your library is a Food token. It's still a card. (It has "{2},{T}, Sacrifice this token: You gain 3 life.")

## Fugitive Droid
{U} — Artifact Creature — Robot Scientist — 1/1 — uncommon
This creature can't be blocked if an artifact entered the battlefield under your control this turn.
{U}, Sacrifice this creature: Counter target spell that targets an artifact or creature you control.

## Malanthrope
{1}{G}{U} — Creature — Tyranid — 2/2 — rare
Flying
Scavenge the Dead — When this creature enters, exile target player's graveyard. Put a +1/+1 counter on this creature for each creature card exiled this way.

## Archfiend of Spite
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying
Whenever a source an opponent controls deals damage to this creature, that source's controller loses that much life unless they sacrifice that many permanents of their choice.
Madness {3}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Linvala, Shield of Sea Gate
{1}{W}{U} — Legendary Creature — Angel Wizard — 3/3 — rare
Flying
At the beginning of combat on your turn, if you have a full party, choose target nonland permanent an opponent controls. Until your next turn, it can't attack or block, and its activated abilities can't be activated.
Sacrifice Linvala: Choose hexproof or indestructible. Creatures you control gain that ability until end of turn.

## Forbidden Orchard
(no cost) — Land — rare
{T}: Add one mana of any color.
Whenever you tap this land for mana, target opponent creates a 1/1 colorless Spirit creature token.

## Battlefield Promotion
{1}{W} — Instant — common
Put a +1/+1 counter on target creature. That creature gains first strike until end of turn. You gain 2 life. (A creature with first strike deals combat damage before creatures without first strike.)

## Boomerang, Blade Flinger
{1}{B} — Legendary Creature — Human Villain — 1/3 — common
Whenever Boomerang attacks, he deals 1 damage to each opponent and you gain 1 life.

## Whirlwing Stormbrood // Dynamic Soar
{4}{U} // {2}{G} — Creature — Dragon // Sorcery — Omen — 4/3 — uncommon
Flash
Flying
You may cast sorcery spells and Dragon spells as though they had flash. // Put three +1/+1 counters on target creature you control. (Then shuffle this card into its owner's library.)

## Vito's Inquisitor
{3}{B} — Creature — Vampire Knight — 3/3 — common
{B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

## Volcano Imp
{3}{B} — Creature — Imp — 2/2 — common
Flying
{1}{R}: This creature gains first strike until end of turn.

## Warrior's Blades
{2}{R}{W} — Artifact — Equipment — uncommon
When this Equipment enters, it deals 3 damage to any target and you gain 3 life.
Equipped creature gets +2/+1.
Equip {3}. This ability costs {1} less to activate for each +1/+1 counter on the creature it targets.

## Karametra's Acolyte
{3}{G} — Creature — Human Druid — 1/4 — uncommon
{T}: Add an amount of {G} equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Impolite Entrance
{R} — Sorcery — uncommon
Target creature gains trample and haste until end of turn.
Draw a card.

## Syndicate Trafficker
{1}{B} — Creature — Aetherborn Rogue — 3/1 — rare
{1}, Sacrifice an artifact: Put a +1/+1 counter on this creature. It gains indestructible until end of turn.

## Gix's Caress
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Zombie Boa
{4}{B} — Creature — Zombie Snake — 3/3 — common
{1}{B}: Choose a color. Whenever this creature becomes blocked by a creature of that color this turn, destroy that creature. Activate only as a sorcery.

## Cauldron Dance
{4}{B}{R} — Instant — uncommon
Cast this spell only during combat.
Return target creature card from your graveyard to the battlefield. That creature gains haste. Return it to your hand at the beginning of the next end step.
You may put a creature card from your hand onto the battlefield. That creature gains haste. Its controller sacrifices it at the beginning of the next end step.

## Bonesplitter
{1} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {1}

## Sleight of Mind
{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one color word with another. (For example, you may change "target black spell" to "target blue spell." This effect lasts indefinitely.)

## Akoum Flameseeker
{2}{R} — Creature — Human Shaman Ally — 3/2 — common
Cohort — {T}, Tap an untapped Ally you control: Discard a card. If you do, draw a card.

## Fires of Undeath
{2}{R} — Instant — common
Fires of Undeath deals 2 damage to any target.
Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kuldotha Phoenix
{2}{R}{R}{R} — Creature — Phoenix — 4/4 — rare
Flying, haste
Metalcraft — {4}: Return this card from your graveyard to the battlefield. Activate only during your upkeep and only if you control three or more artifacts.

## Garenbrig Squire
{1}{G} — Creature — Human Soldier — 2/2 — common
Whenever you cast a creature spell that has an Adventure, this creature gets +1/+1 until end of turn. (It doesn't need to have gone on the adventure first.)

## Stone Idol Trap
{5}{R} — Instant — Trap — rare
This spell costs {1} less to cast for each attacking creature.
Create a 6/12 colorless Construct artifact creature token with trample. Exile it at the beginning of your next end step.

## The Millennium Calendar
{1} — Legendary Artifact — mythic
Whenever you untap one or more permanents during your untap step, put that many time counters on The Millennium Calendar.
{2}, {T}: Double the number of time counters on The Millennium Calendar.
When there are 1,000 or more time counters on The Millennium Calendar, sacrifice it and each opponent loses 1,000 life.

## Everdream
{1}{U} — Instant — uncommon
Draw a card.
Splice onto instant or sorcery {2}{U} (As you cast an instant or sorcery spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Radagast of Rhosgobel
{2}{G}{G} — Legendary Creature — Avatar Wizard — 2/5 — rare
The first creature spell you cast each turn costs {2} less to cast and can be cast as though it had flash.

## Command of Unsummoning
{2}{U} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Return one or two target attacking creatures to their owner's hand.

## Faeburrow Elder
{1}{G}{W} — Creature — Treefolk Druid — 0/0 — rare
Vigilance
This creature gets +1/+1 for each color among permanents you control.
{T}: For each color among permanents you control, add one mana of that color.

## Venomcrawler
{3}{B} — Artifact Creature — Demon — 2/2 — rare
Lifelink
Devourer of Souls — Whenever another creature dies, put a +1/+1 counter on this creature.

## Blood Bairn
{2}{B} — Creature — Vampire — 2/2 — common
Sacrifice another creature: This creature gets +2/+2 until end of turn.

## Mage-Ring Responder
{7} — Artifact Creature — Golem — 7/7 — rare
This creature doesn't untap during your untap step.
{7}: Untap this creature.
Whenever this creature attacks, it deals 7 damage to target creature defending player controls.

## Goblin Charbelcher
{4} — Artifact — rare
{3}, {T}: Reveal cards from the top of your library until you reveal a land card. This artifact deals damage equal to the number of nonland cards revealed this way to any target. If the revealed land card was a Mountain, this artifact deals double that damage instead. Put the revealed cards on the bottom of your library in any order.

## Psychic Theft
{1}{U} — Sorcery — rare
Target player reveals their hand. You choose an instant or sorcery card from it and exile that card. You may cast that card for as long as it remains exiled. At the beginning of the next end step, if you haven't cast the card, return it to its owner's hand.

## Samut, Voice of Dissent
{3}{R}{G} — Legendary Creature — Human Warrior — 3/4 — mythic
Flash
Double strike, vigilance, haste
Other creatures you control have haste.
{W}, {T}: Untap another target creature.

## Skeletonize
{4}{R} — Instant — common
Skeletonize deals 3 damage to target creature. When a creature dealt damage this way dies this turn, create a 1/1 black Skeleton creature token with "{B}: Regenerate this token."

## Sun Titan
{4}{W}{W} — Creature — Giant — 6/6 — mythic
Vigilance
Whenever this creature enters or attacks, you may return target permanent card with mana value 3 or less from your graveyard to the battlefield.

## Bloodline Shaman
{1}{G} — Creature — Elf Wizard Shaman — 1/1 — uncommon
{T}: Choose a creature type. Reveal the top card of your library. If that card is a creature card of the chosen type, put it into your hand. Otherwise, put it into your graveyard.

## Boros Strike-Captain
{1}{R/W}{R/W} — Creature — Minotaur Soldier — 3/3 — rare
Battalion — Whenever this creature and at least two other creatures attack, exile the top card of your library. During any turn you attacked with three or more creatures, you may play that card.

## Their Name Is Death
{3}{B}{B}{B} — Sorcery — rare
Destroy all nonartifact creatures.

## Reviving Vapors
{2}{W}{U} — Instant — uncommon
Reveal the top three cards of your library and put one of them into your hand. You gain life equal to that card's mana value. Put all other cards revealed this way into your graveyard.

## Kjeldoran Outrider
{1}{W} — Creature — Human Soldier — 2/2 — common
{W}: This creature gets +0/+1 until end of turn.

## Wingsteed Rider
{1}{W}{W} — Creature — Human Knight — 2/2 — common
Flying
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Reckless Racer
{2}{R} — Creature — Human Pilot — 2/3 — uncommon
First strike
Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

## Cabal Trainee
{B} — Creature — Human Minion — 1/1 — common
Sacrifice this creature: Target creature gets -2/-0 until end of turn.

## Stream of Life
{X}{G} — Sorcery — uncommon
Target player gains X life.

## Howling Banshee
{2}{B}{B} — Creature — Spirit — 3/3 — uncommon
Flying
When this creature enters, each player loses 3 life.

## Sinuous Striker
{2}{U} — Creature — Snake Warrior — 2/2 — uncommon
{U}: This creature gets +1/-1 until end of turn.
Eternalize—{3}{U}{U}, Discard a card. ({3}{U}{U}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Warrior with no mana cost. Eternalize only as a sorcery.)

## Petrahydrox
{3}{U/R} — Creature — Weird — 3/3 — common
({U/R} can be paid with either {U} or {R}.)
When this creature becomes the target of a spell or ability, return this creature to its owner's hand.

## Unleash Shell
{3}{R}{R} — Instant — common
Unleash Shell deals 5 damage to target creature or planeswalker and 2 damage to that permanent's controller.

## Deadeye Brawler
{2}{U}{B} — Creature — Human Pirate — 2/4 — uncommon
Deathtouch
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever this creature deals combat damage to a player, if you have the city's blessing, draw a card.

## Lifecraft Awakening
{X}{G} — Instant — uncommon
Put X +1/+1 counters on target artifact you control. If it isn't a creature or Vehicle, it becomes a 0/0 Construct artifact creature.

## Skull Fracture
{B} — Sorcery — uncommon
Target player discards a card.
Flashback {3}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Anje's Ravager
{2}{R} — Creature — Vampire Berserker — 3/3 — rare
This creature attacks each combat if able.
Whenever this creature attacks, discard your hand, then draw three cards.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Envelop
{U} — Instant — common
Counter target sorcery spell.

## Pinkie Pie
{R}{W} — Legendary Creature — Pony — 2/2 — mythic
Whenever you cast a spell with a smile in its art, create a tapped Treasure token.
Everypony's Invited — Your party consists of each creature you control, and your party is always full.

## Pillar of War
{3} — Artifact Creature — Golem — 3/3 — uncommon
Defender
As long as this creature is enchanted, it can attack as though it didn't have defender.

## Mardu Heart-Piercer
{3}{R} — Creature — Human Archer — 2/3 — uncommon
Raid — When this creature enters, if you attacked this turn, this creature deals 2 damage to any target.

## Corpse Knight
{W}{B} — Creature — Zombie Knight — 2/2 — uncommon
Whenever another creature you control enters, each opponent loses 1 life.

## Infinite Coursework
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature. It becomes unprepared.
Enchanted creature loses all abilities and doesn't untap during its controller's untap step.

## Roughshod Mentor
{5}{G} — Creature — Giant Warrior — 5/4 — uncommon
Green creatures you control have trample.

## Keeper of the Cadence
{4}{U} — Creature — Human Wizard — 2/5 — uncommon
{3}: Put target artifact, instant, or sorcery card from a graveyard on the bottom of its owner's library.

## Brokers Veteran
{1}{U} — Creature — Human Soldier — 2/1 — common
When this creature dies, put a shield counter on target creature you control. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Civic Guildmage
{W} — Creature — Human Wizard — 1/1 — common
{G}, {T}: Target creature gets +0/+1 until end of turn.
{U}, {T}: Put target creature you control on top of its owner's library.

## Silver Surfer, Galactus's Herald
{5} — Legendary Creature — Alien Hero — 4/5 — rare
Flying
When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

## Djeru's Resolve
{W} — Instant — common
Untap target creature. Prevent all damage that would be dealt to it this turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Merchant of Venom
{3}{B} — Creature — Cat Warlock — 1/1 — rare
Menace
When this creature enters, each player sacrifices a creature of their choice.
Whenever a player sacrifices a permanent, put a +1/+1 counter on this creature.

## Eternal Skylord
{4}{U} — Creature — Zombie Wizard — 3/3 — uncommon
When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
Zombie tokens you control have flying.

## Brand of Ill Omen
{3}{R} — Enchantment — Aura — rare
Enchant creature
Cumulative upkeep {R} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Enchanted creature's controller can't cast creature spells.

## Banishing Stroke
{5}{W} — Instant — uncommon
Put target artifact, creature, or enchantment on the bottom of its owner's library.
Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Truefire Paladin
{R}{W} — Creature — Human Knight — 2/2 — uncommon
Vigilance
{R}{W}: This creature gets +2/+0 until end of turn.
{R}{W}: This creature gains first strike until end of turn.

## Soul of Eternity
{5}{W}{W} — Creature — Avatar — */* — rare
Soul of Eternity's power and toughness are each equal to your life total.
Encore {7}{W}{W} ({7}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Pol Jamaar, Illusionist
{4}{U}{U} — Legendary Creature — Human Illusion Wizard — 4/5 — mythic
Flying
When Pol Jamaar enters, choose a creature type. Draw a card for each creature you control of that type.

## Glimmer of Genius
{3}{U} — Instant — uncommon
Scry 2, then draw two cards. You get {E}{E} (two energy counters).

## Selesnya Cluestone
{3} — Artifact — common
{T}: Add {G} or {W}.
{G}{W}, {T}, Sacrifice this artifact: Draw a card.

## Supportive Parents
{2}{G} — Creature — Human Citizen — 3/3 — uncommon
Tap two untapped creatures you control: Add one mana of any color.

## Nuisance Engine
{3} — Artifact — uncommon
{2}, {T}: Create a 0/1 colorless Pest artifact creature token.

## Grinding Station
{2} — Artifact — uncommon
{T}, Sacrifice an artifact: Target player mills three cards.
Whenever an artifact enters, you may untap this artifact.

## Brilliant Plan
{4}{U} — Sorcery — uncommon
Draw three cards.

## Sanctify
{1}{W} — Sorcery — common
Destroy target artifact or enchantment. You gain 3 life.

## Minamo Scrollkeeper
{1}{U} — Creature — Human Wizard — 2/3 — common
Defender
Your maximum hand size is increased by one.

## Dust Animus
{1}{W} — Creature — Spirit — 2/3 — rare
Flying
If you control five or more untapped lands, this creature enters with two +1/+1 counters and a lifelink counter on it.
Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Watchful Blisterzoa
{4}{U}{U} — Creature — Phyrexian Jellyfish — 4/4 — uncommon
Flying
This creature enters with an oil counter on it.
When this creature dies, draw cards equal to the number of oil counters on it.

## Aven Fisher
{3}{U} — Creature — Bird Soldier — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature dies, you may draw a card.

## Cruel Fate
{4}{U} — Sorcery — rare
Look at the top five cards of target opponent's library. Put one of those cards into that player's graveyard and the rest on top of their library in any order.

## Ugin, the Spirit Dragon
{8} — Legendary Planeswalker — Ugin — mythic
+2: Ugin deals 3 damage to any target.
−X: Exile each permanent with mana value X or less that's one or more colors.
−10: You gain 7 life, draw seven cards, then put up to seven permanent cards from your hand onto the battlefield.

## Ether Well
{3}{U} — Instant — uncommon
Put target creature on top of its owner's library. If that creature is red, you may put it on the bottom of its owner's library instead.

## Erudite Wizard
{2}{U} — Creature — Human Wizard — 2/3 — common
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Assassin Initiate
{B} — Creature — Human Assassin — 1/1 — uncommon
{1}: This creature gains your choice of flying, deathtouch, or lifelink until end of turn.

## Abundant Growth
{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, draw a card.
Enchanted land has "{T}: Add one mana of any color."

## Doombot Harbinger
{2}{B} — Artifact Creature — Robot Villain — 2/1 — uncommon
Flying
When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

## Street Sweeper
{6} — Artifact Creature — Construct — 4/6 — uncommon
Whenever this creature attacks, destroy all Auras attached to target land.

## Crush
{R} — Instant — common
Destroy target noncreature artifact.

## Rigo, Streetwise Mentor
{G/W}{W}{W/U} — Legendary Creature — Cat Citizen — 2/2 — rare
Rigo enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever you attack a player or planeswalker with one or more creatures with power 1 or less, draw a card.

## Sword-Point Diplomacy
{2}{B} — Sorcery — rare
Reveal the top three cards of your library. For each of those cards, put that card into your hand unless any opponent pays 3 life. Then exile the rest.

## Academic Ascent
{1}{W} — Instant — common
Target creature gets +2/+2 and gains flying until end of turn.
Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Bouncing Beebles
{2}{U} — Creature — Beeble — 2/2 — common
This creature can't be blocked as long as defending player controls an artifact.

## Huddle Up
{2}{U} — Sorcery — common
Assist (Another player can pay up to {2} of this spell's cost.)
Two target players each draw a card.

## Auron, Venerated Guardian
{3}{W} — Legendary Creature — Human Spirit Samurai — 2/5 — rare
Vigilance
Shooting Star — Whenever Auron attacks, put a +1/+1 counter on it. When you do, exile target creature defending player controls with power less than Auron's power until Auron leaves the battlefield.

## Knowledge Exploitation
{5}{U}{U} — Kindred Sorcery — Rogue — rare
Prowl {3}{U} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Rogue.)
Search target opponent's library for an instant or sorcery card. You may cast that card without paying its mana cost. Then that player shuffles.

## Inventive Iteration // Living Breakthrough
{3}{U} — Enchantment — Saga // Enchantment Creature — Moonfolk — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — Return up to one target creature or planeswalker to its owner's hand.
II — Return an artifact card from your graveyard to your hand. If you can't, draw a card.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying
Whenever you cast a spell, your opponents can't cast spells with the same mana value as that spell until your next turn.

## Securitron Squadron
{1}{W} — Artifact Creature — Robot — 2/2 — rare
Squad {3} (As an additional cost to cast this spell, you may pay {3} any number of times. When this creature enters, create that many tokens that are copies of it.)
Vigilance
Whenever a creature token you control enters, put a +1/+1 counter on it.

## Leave // Chance
{1}{W} // {3}{R} — Instant // Sorcery — rare
Return any number of target permanents you own to your hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Discard any number of cards, then draw that many cards.

## Storm of Forms
{3}{U} — Instant — rare
When you cast this spell, copy it for each kind of counter among permanents you control. You may choose new targets for the copies.
Return target nonland permanent to its owner's hand.

## Divine Resilience
{W} — Instant — uncommon
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Target creature you control gains indestructible until end of turn. If this spell was kicked, instead any number of target creatures you control gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Transforming Flourish
{2}{R} — Instant — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
Destroy target artifact or creature you don't control. If that permanent is destroyed this way, its controller exiles cards from the top of their library until they exile a nonland card, then they may cast that card without paying its mana cost.

## Tatsumasa, the Dragon's Fang
{6} — Legendary Artifact — Equipment — rare
Equipped creature gets +5/+5.
{6}, Exile Tatsumasa: Create a 5/5 blue Dragon Spirit creature token with flying. Return Tatsumasa to the battlefield under its owner's control when that token dies.
Equip {3}

## Hatchet Bully
{3}{R} — Creature — Goblin Warrior — 3/3 — uncommon
{2}{R}, {T}, Put a -1/-1 counter on a creature you control: This creature deals 2 damage to any target.

## Corrupt
{5}{B} — Sorcery — uncommon
Corrupt deals damage to any target equal to the number of Swamps you control. You gain life equal to the damage dealt this way.

## Volcanic Strength
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has mountainwalk. (It can't be blocked as long as defending player controls a Mountain.)

## Munda, Ambush Leader
{2}{R}{W} — Legendary Creature — Kor Ally — 3/4 — rare
Haste
Rally — Whenever Munda or another Ally you control enters, you may look at the top four cards of your library. If you do, reveal any number of Ally cards from among them, then put those cards on top of your library in any order and the rest on the bottom in any order.

## Treebeard, Gracious Host
{2}{G}{W} — Legendary Creature — Treefolk — 0/5 — rare
Trample, ward {2}
When Treebeard enters, create two Food tokens.
Whenever you gain life, put that many +1/+1 counters on target Halfling or Treefolk.

## Clash of Wills
{X}{U} — Instant — uncommon
Counter target spell unless its controller pays {X}.

## Power Matrix
{4} — Artifact — rare
{T}: Target creature gets +1/+1 and gains flying, first strike, and trample until end of turn.

## Birthing Pod
{3}{G/P} — Artifact — rare
({G/P} can be paid with either {G} or 2 life.)
{1}{G/P}, {T}, Sacrifice a creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## The Flux
{2}{R}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after VI.)
I — This Saga deals 4 damage to target creature an opponent controls.
II, III, IV, V — Exile the top card of your library. You may play that card this turn.
VI — Add six {R}.

## Tower Drake
{2}{U} — Creature — Drake — 2/1 — common
Flying
{W}: This creature gets +0/+1 until end of turn.

## Spatial Binding
{U}{B} — Enchantment — uncommon
Pay 1 life: Until your next upkeep, target permanent can't phase out.

## Devourer of Destiny
{5}{C}{C} — Creature — Eldrazi — 6/6 — rare
You may reveal this card from your opening hand. If you do, at the beginning of your first upkeep, look at the top four cards of your library. You may put one of those cards back on top of your library. Exile the rest.
When you cast this spell, exile target permanent that's one or more colors.

## Brass's Tunnel-Grinder // Tecutlan, the Searing Rift
{2}{R} — Legendary Artifact // Legendary Land — Cave — rare
When Brass's Tunnel-Grinder enters, discard any number of cards, then draw that many cards plus one.
At the beginning of your end step, if you descended this turn, put a bore counter on Brass's Tunnel-Grinder. Then if there are three or more bore counters on it, remove those counters and transform it. (You descended if a permanent card was put into your graveyard from anywhere.) // (Transforms from Brass's Tunnel-Grinder.)
{T}: Add {R}.
Whenever you cast a permanent spell using mana produced by Tecutlan, discover X, where X is that spell's mana value.

## Akki Scrapchomper
{R} — Creature — Phyrexian Goblin — 1/1 — common
{1}{R}, {T}, Sacrifice an artifact or land: Draw a card.

## Brutal Deceiver
{2}{R} — Creature — Spirit — 2/2 — common
{1}: Look at the top card of your library.
{2}: Reveal the top card of your library. If it's a land card, this creature gets +1/+0 and gains first strike until end of turn. Activate only once each turn.

## Student of Elements // Tobita, Master of Winds
{1}{U} — Creature — Human Wizard // Legendary Creature — Human Wizard — 1/1 — uncommon
When this creature has flying, flip it. // Creatures you control have flying.

## Bala Ged Recovery // Bala Ged Sanctuary
{2}{G} — Sorcery // Land — uncommon
Return target card from your graveyard to your hand. // This land enters tapped.
{T}: Add {G}.

## The End
{2}{B}{B} — Instant — rare
This spell costs {2} less to cast if your life total is 5 or less.
Exile target creature or planeswalker. Search its controller's graveyard, hand, and library for any number of cards with the same name as that permanent and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Leapfrog
{2}{U} — Creature — Frog — 3/1 — common
This creature has flying as long as you've cast an instant or sorcery spell this turn.

## Junk Diver
{3} — Artifact Creature — Bird — 1/1 — uncommon
Flying
When this creature dies, return another target artifact card from your graveyard to your hand.

## Verdant Eidolon
{3}{G} — Creature — Spirit — 2/2 — common
{G}, Sacrifice this creature: Add three mana of any one color.
Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

## Dazzling Beauty
{2}{W} — Instant — common
Cast this spell only during the declare blockers step.
Target unblocked attacking creature becomes blocked. (This spell works on creatures that can't be blocked.)
Draw a card at the beginning of the next turn's upkeep.

## Two-Headed Giant
{2}{R}{R} — Creature — Giant Warrior — 4/4 — rare
Whenever this creature attacks, flip two coins. If both coins come up heads, this creature gains double strike until end of turn. If both coins come up tails, this creature gains menace until end of turn.

## Stormscape Master
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
{W}{W}, {T}: Target creature gains protection from the color of your choice until end of turn.
{B}{B}, {T}: Target player loses 2 life and you gain 2 life.

## Oko, Thief of Crowns
{1}{G}{U} — Legendary Planeswalker — Oko — mythic
+2: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
+1: Target artifact or creature loses all abilities and becomes a green Elk creature with base power and toughness 3/3.
−5: Exchange control of target artifact or creature you control and target creature an opponent controls with power 3 or less.

## Tower Defense
{1}{G} — Instant — uncommon
Creatures you control get +0/+5 and gain reach until end of turn.

## Nightmare Lash
{4} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each Swamp you control.
Equip—Pay 3 life. (Pay 3 life: Attach to target creature you control. Equip only as a sorcery.)

## Sweep Away
{2}{U} — Instant — common
Return target creature to its owner's hand. If that creature is attacking, you may put it on top of its owner's library instead.

## Dragonscale Boon
{3}{G} — Instant — common
Put two +1/+1 counters on target creature and untap it.

## Falling Timber
{2}{G} — Instant — common
Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
Prevent all combat damage target creature would deal this turn. If this spell was kicked, prevent all combat damage another target creature would deal this turn.

## Redtooth Genealogist
{2}{G} — Creature — Elf Advisor — 2/3 — common
When this creature enters, create a Royal Role token attached to another target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has ward {1}.)

## Pearl Dragon
{4}{W}{W} — Creature — Dragon — 4/4 — rare
Flying
{1}{W}: This creature gets +0/+1 until end of turn.

## Squealing Devil
{1}{R} — Creature — Devil — 2/1 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
When this creature enters, you may pay {X}. If you do, target creature gets +X/+0 until end of turn.
When this creature enters, sacrifice it unless {B} was spent to cast it.

## Razor Hippogriff
{3}{W}{W} — Creature — Hippogriff — 3/3 — uncommon
Flying
When this creature enters, return target artifact card from your graveyard to your hand. You gain life equal to that card's mana value.

## Raid Bombardment
{2}{R} — Enchantment — common
Whenever a creature you control with power 2 or less attacks, this enchantment deals 1 damage to the player or planeswalker that creature is attacking.

## Mistwalker
{2}{U} — Creature — Shapeshifter — 1/4 — common
Changeling (This card is every creature type.)
Flying
{1}{U}: This creature gets +1/-1 until end of turn.

## Impossible Choice
{2}{B} — Instant — uncommon
Choose one —
• Surgical Separation — Destroy target creature. Its controller creates two 1/1 red Officer creature tokens.
• Remain Fused — You draw two cards and each player loses 2 life.

## Yavimaya Gnats
{2}{G} — Creature — Insect — 0/1 — uncommon
Flying
{G}: Regenerate this creature.

## Rapturous Moment
{4}{U}{R} — Sorcery — uncommon
Draw three cards, then discard two cards. Add {U}{U}{R}{R}{R}.

## Leaf-Crowned Visionary
{G}{G} — Creature — Elf Druid — 1/1 — rare
Other Elves you control get +1/+1.
Whenever you cast an Elf spell, you may pay {G}. If you do, draw a card.

## Falkenrath Forebear
{2}{B} — Creature — Vampire — 3/1 — rare
Flying
This creature can't block.
Whenever this creature deals combat damage to a player, create a Blood token.
{B}, Sacrifice two Blood tokens: Return this card from your graveyard to the battlefield.

## Otepec Huntmaster
{1}{R} — Creature — Human Shaman — 1/2 — uncommon
Dinosaur spells you cast cost {1} less to cast.
{T}: Target Dinosaur gains haste until end of turn.

## Ideas Unbound
{U}{U} — Sorcery — Arcane — common
Draw three cards. Discard three cards at the beginning of the next end step.

## Ignite the Beacon
{4}{W} — Instant — rare
Search your library for up to two planeswalker cards, reveal them, put them into your hand, then shuffle.

## Library Larcenist
{2}{U} — Creature — Merfolk Rogue — 1/2 — common
Whenever this creature attacks, draw a card.

## Khenra Spellspear // Gitaxian Spellstalker
{1}{R} — Creature — Jackal Warrior // Creature — Phyrexian Jackal — 2/2 — uncommon
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{3}{U/P}: Transform this creature. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // Trample, ward {2}, prowess, prowess (Each instance of prowess triggers separately.)

## Plague Wight
{1}{B} — Creature — Zombie — 2/1 — common
Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.

## Battered Golem
{3} — Artifact Creature — Golem — 3/2 — common
This creature doesn't untap during your untap step.
Whenever an artifact enters, you may untap this creature.

## Covetous Dragon
{4}{R} — Creature — Dragon — 6/5 — rare
Flying
When you control no artifacts, sacrifice this creature.

## Hapless Researcher
{U} — Creature — Human Wizard — 1/1 — common
Sacrifice this creature: Draw a card, then discard a card.

## Will-o'-the-Wisp
{B} — Creature — Spirit — 0/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Smoke Shroud
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flying.
When a Ninja you control enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Jubilant Mascot
{2}{W} — Creature — Homunculus — 1/1 — uncommon
At the beginning of combat on your turn, you may pay {3}{W}. If you do, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Brawl
{3}{R}{R} — Instant — rare
Until end of turn, all creatures gain "{T}: This creature deals damage equal to its power to target creature."

## Earthshaker Khenra
{1}{R} — Creature — Jackal Warrior — 2/1 — rare
Haste
When this creature enters, target creature with power less than or equal to this creature's power can't block this turn.
Eternalize {4}{R}{R} ({4}{R}{R}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Jackal Warrior with no mana cost. Eternalize only as a sorcery.)

## Sigil of the Empty Throne
{3}{W}{W} — Enchantment — rare
Whenever you cast an enchantment spell, create a 4/4 white Angel creature token with flying.

## Spellweaver Helix
{3} — Artifact — rare
Imprint — When this artifact enters, you may exile two target sorcery cards from a single graveyard.
Whenever a player casts a card, if it has the same name as one of the cards exiled with this artifact, you may copy the other. If you do, you may cast the copy without paying its mana cost.

## Geyser Drake
{2}{U} — Creature — Drake — 2/3 — common
Flying
During turns other than yours, spells you cast cost {1} less to cast.

## Vodalian Mage
{2}{U} — Creature — Merfolk Wizard — 1/1 — common
{U}, {T}: Counter target spell unless its controller pays {1}.

## Volcanic Spite
{1}{R} — Instant — common
Volcanic Spite deals 3 damage to target creature, planeswalker, or battle. You may put a card from your hand on the bottom of your library. If you do, draw a card.

## Reviving Dose
{2}{W} — Instant — common
You gain 3 life.
Draw a card.

## Aether Shockwave
{3}{W} — Instant — uncommon
Choose one —
• Tap all Spirits.
• Tap all non-Spirit creatures.

## Prosperous Pirates
{4}{U} — Creature — Human Pirate — 3/4 — common
When this creature enters, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Tomakul Scrapsmith
{2}{R} — Creature — Human Artificer — 2/1 — common
When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

## Trove Tracker
{2}{U} — Creature — Human Pirate — 2/2 — common
When this creature dies, draw a card.
Encore {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Gideon, Martial Paragon
{4}{W} — Legendary Planeswalker — Gideon — mythic
+2: Untap all creatures you control. Those creatures get +1/+1 until end of turn.
0: Until end of turn, Gideon becomes a 5/5 Human Soldier creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
−10: Creatures you control get +2/+2 until end of turn. Tap all creatures your opponents control.

## Glint Weaver
{5}{G}{G} — Creature — Spider — 3/3 — uncommon
Reach
When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures, then you gain life equal to the greatest toughness among creatures you control.

## Dreadbringer Lampads
{4}{B} — Enchantment Creature — Nymph — 4/2 — common
Constellation — Whenever this creature or another enchantment you control enters, target creature gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Jace Reawakened
{U}{U} — Legendary Planeswalker — Jace — mythic
You can't cast Jace Reawakened during your first, second, or third turns of the game.
+1: Draw a card, then discard a card.
+1: You may exile a nonland card with mana value 3 or less from your hand. If you do, it becomes plotted.
−6: Until end of turn, whenever you cast a spell, copy it. You may choose new targets for the copy.

## Mondronen Shaman // Tovolar's Magehunter
{3}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf — 3/2 — rare
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever an opponent casts a spell, this creature deals 2 damage to that player.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Guerrilla Gorilla
{1}{G} — Creature — Ape Soldier Hero — 2/2 — common
Reach
Sacrifice this creature: Destroy target noncreature artifact or noncreature enchantment. Activate only as a sorcery.

## Desolation Prowler
{1}{B} — Creature — Wolf — 2/2 — uncommon
Pay 2 life: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Heliod, the Radiant Dawn // Heliod, the Warped Eclipse
{2}{W}{W} — Legendary Enchantment Creature — God // Legendary Enchantment Creature — Phyrexian God — 4/4 — rare
When Heliod enters, return target enchantment card that isn't a God from your graveyard to your hand.
{3}{U/P}: Transform Heliod. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // You may cast spells as though they had flash.
Spells you cast cost {1} less to cast for each card your opponents have drawn this turn.

## Font of Return
{1}{B} — Enchantment — common
{3}{B}, Sacrifice this enchantment: Return up to three target creature cards from your graveyard to your hand.

## Ley Druid
{2}{G} — Creature — Human Druid — 1/1 — uncommon
{T}: Untap target land.

## Tishana's Wayfinder
{2}{G} — Creature — Merfolk Scout — 2/2 — common
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Flitting Guerrilla
{2}{B} — Creature — Faerie Rogue — 2/2 — common
Flying
When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

## Whiskervale Forerunner
{3}{W} — Creature — Mouse Bard — 3/4 — rare
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, look at the top five cards of your library. You may reveal a creature card with mana value 3 or less from among them. You may put it onto the battlefield if it's your turn. If you don't put it onto the battlefield, put it into your hand. Put the rest on the bottom of your library in a random order.

## Fervent Mastery
{3}{R}{R} — Sorcery — rare
You may pay {2}{R}{R} rather than pay this spell's mana cost.
If the {2}{R}{R} cost was paid, an opponent discards any number of cards, then draws that many cards.
Search your library for up to three cards, put them into your hand, shuffle, then discard three cards at random.

## Gaea's Herald
{1}{G} — Creature — Elf — 1/1 — rare
Creature spells can't be countered.

## Messenger Falcons
{2}{G/U}{W} — Creature — Bird — 2/2 — uncommon
Flying
When this creature enters, draw a card.

## Water Servant
{2}{U}{U} — Creature — Elemental — 3/4 — uncommon
{U}: This creature gets +1/-1 until end of turn.
{U}: This creature gets -1/+1 until end of turn.

## Reverse the Polarity
{1}{U}{U} — Instant — rare
Choose one —
• Counter all other spells.
• Switch each creature's power and toughness until end of turn.
• Creatures can't be blocked this turn.

## Improvised Arsenal
{1}{R} — Artifact — Equipment — rare
Equipped creature gets +1/+0 for each artifact you control.
{4}{R}: Create a token that's a copy of this Equipment.
Equip {R}

## Shoreline Salvager
{3}{B} — Creature — Surrakar — 3/3 — uncommon
Whenever this creature deals combat damage to a player, if you control an Island, you may draw a card.

## Into the Story
{5}{U}{U} — Instant — uncommon
This spell costs {3} less to cast if an opponent has seven or more cards in their graveyard.
Draw four cards.

## Knowledge Seeker
{1}{U} — Creature — Fox Spirit — 2/1 — uncommon
Vigilance
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
When this creature dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Leery Fogbeast
{2}{G} — Creature — Beast — 4/2 — common
Whenever this creature becomes blocked, prevent all combat damage that would be dealt this turn.

## Winter, Cursed Rider
{U}{B} — Legendary Creature — Human Warlock — 3/2 — rare
Ward—Pay 2 life.
Artifacts you control have "Ward—Pay 2 life."
Exhaust — {2}{U}{B}, {T}, Exile X artifact cards from your graveyard: Each other nonartifact creature gets -X/-X until end of turn. (Activate each exhaust ability only once.)

## Wretched Banquet
{B} — Sorcery — common
Destroy target creature if it has the least power or is tied for least power among creatures on the battlefield.

## Fiend of the Shadows
{3}{B}{B} — Creature — Vampire Wizard — 3/3 — rare
Flying
Whenever this creature deals combat damage to a player, that player exiles a card from their hand. You may play that card for as long as it remains exiled.
Sacrifice a Human: Regenerate this creature.

## Excava, the Risen Past
{2}{R}{W} — Legendary Creature — Spirit Horse — 3/3 — mythic
Flying, haste
Whenever Excava attacks, return up to one target artifact, creature, or non-Aura enchantment card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it. It's a 1/1 Spirit creature with flying in addition to its other types. (If a creature with a finality counter on it would die, exile it instead.)

## Elvish Piper
{3}{G} — Creature — Elf Shaman — 1/1 — rare
{G}, {T}: You may put a creature card from your hand onto the battlefield.

## Broodmate Tyrant
{4}{B}{R}{G} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters, create a 5/5 red Dragon creature token with flying.
Encore {5}{B}{R}{G}

## Impulsivity
{6}{R} — Creature — Elemental Incarnation — 7/5 — rare
When this creature enters, you may cast target instant or sorcery card from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.
Encore {7}{R}{R} ({7}{R}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Ferocious Tigorilla
{3}{R} — Creature — Cat Ape — 4/3 — common
This creature enters with your choice of a trample counter or a menace counter on it. (A creature with menace can't be blocked except by two or more creatures.)

## Spontaneous Generation
{3}{G} — Sorcery — rare
Create a 1/1 green Saproling creature token for each card in your hand.

## Steel Seraph
{6} — Artifact Creature — Angel — 5/4 — rare
Prototype {1}{W}{W} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Flying
At the beginning of combat on your turn, target creature you control gains your choice of flying, vigilance, or lifelink until end of turn.

## Boneyard Wurm
{1}{G} — Creature — Wurm — */* — uncommon
Boneyard Wurm's power and toughness are each equal to the number of creature cards in your graveyard.

## Kasla, the Broken Halo
{3}{U}{R}{W} — Legendary Creature — Angel Ally — 5/4 — mythic
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying, vigilance, haste
Whenever you cast another spell that has convoke, scry 2, then draw a card.

## Hypnotic Sprite // Mesmeric Glare
{U}{U} // {2}{U} — Creature — Faerie // Instant — Adventure — 2/1 — uncommon
Flying // Counter target spell with mana value 3 or less. (Then exile this card. You may cast the creature later from exile.)

## Dredge
{B} — Instant — uncommon
Sacrifice a creature or land.
Draw a card.

## Dagger Caster
{3}{R} — Creature — Lizard Rogue — 2/3 — uncommon
When this creature enters, it deals 1 damage to each opponent and 1 damage to each creature your opponents control.

## Geth, Lord of the Vault
{4}{B}{B} — Legendary Creature — Phyrexian Zombie — 5/5 — mythic
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
{X}{B}: Put target artifact or creature card with mana value X from an opponent's graveyard onto the battlefield tapped under your control. Then that player mills X cards.

## Jace, Cunning Castaway
{1}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Whenever one or more creatures you control deal combat damage to a player this turn, draw a card, then discard a card.
−2: Create a 2/2 blue Illusion creature token with "When this token becomes the target of a spell, sacrifice it."
−5: Create two tokens that are copies of Jace, except they're not legendary.

## Intruding Soulrager
{U}{R} — Creature — Spirit — 2/2 — uncommon
Vigilance
{T}, Sacrifice a Room: This creature deals 2 damage to each opponent. Draw a card.

## Smoke Teller
{1}{G} — Creature — Human Shaman — 2/2 — common
{1}{U}: Look at target face-down creature.

## Oakhame Adversary
{3}{G} — Creature — Elf Warrior — 2/3 — uncommon
This spell costs {2} less to cast if an opponent controls a green permanent.
Deathtouch
Whenever this creature deals combat damage to a player, draw a card.

## Aunt May
{W} — Legendary Creature — Human Citizen — 0/2 — uncommon
Whenever another creature you control enters, you gain 1 life. If it's a Spider, put a +1/+1 counter on it.

## Coalition Flag
{W} — Enchantment — Aura — uncommon
Enchant creature you control
Enchanted creature is a Flagbearer.
While an opponent is choosing targets as part of casting a spell they control or activating an ability they control, that player must choose at least one Flagbearer on the battlefield if able.

## Crude Bent Blade
{2}{B} — Artifact — Equipment — common
When this Equipment enters, target opponent sacrifices a creature of their choice.
Equipped creature gets +2/+1.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Flame Fusillade
{3}{R} — Sorcery — rare
Until end of turn, permanents you control gain "{T}: This permanent deals 1 damage to any target."

## North Pole Patrol
{2}{U} — Creature — Human Soldier Ally — 2/3 — uncommon
{T}: Untap another target permanent you control.
Waterbend {3}, {T}: Tap target creature an opponent controls. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Draugr Necromancer
{3}{B} — Snow Creature — Zombie Cleric — 4/4 — rare
If a nontoken creature an opponent controls would die, exile that card with an ice counter on it instead.
You may cast spells from among cards in exile your opponents own with ice counters on them, and you may spend mana from snow sources as though it were mana of any color to cast those spells.

## Mission Briefing
{U}{U} — Instant — rare
Surveil 2, then choose an instant or sorcery card in your graveyard. You may cast it this turn. If that spell would be put into your graveyard, exile it instead. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Ninth Bridge Patrol
{1}{W} — Creature — Dwarf Soldier — 1/1 — common
Whenever another creature you control leaves the battlefield, put a +1/+1 counter on this creature.

## Outland Boar
{2}{R}{G} — Creature — Boar — 4/4 — uncommon
This creature can't be blocked by creatures with power 2 or less.

## Lunarch Mantle
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{1}, Sacrifice a permanent: This creature gains flying until end of turn."

## Edgar, King of Figaro
{4}{U}{U} — Legendary Creature — Human Artificer Noble — 4/5 — rare
When Edgar enters, draw a card for each artifact you control.
Two-Headed Coin — The first time you flip one or more coins each turn, those coins come up heads and you win those flips.

## Gleeful Demolition
{R} — Sorcery — uncommon
Destroy target artifact. If you controlled that artifact, create three 1/1 red Phyrexian Goblin creature tokens.

## Chill of the Grave
{2}{U} — Instant — common
This spell costs {1} less to cast if you control a Zombie.
Tap target creature. It doesn't untap during its controller's next untap step.
Draw a card.

## Necromancer's Covenant
{3}{W}{B}{B} — Enchantment — rare
When this enchantment enters, exile all creature cards from target player's graveyard, then create a 2/2 black Zombie creature token for each card exiled this way.
Zombies you control have lifelink.

## Claim the Kingdom
{1}{G} — Enchantment — Plan — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control and a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, put an indestructible counter on target creature you control.

## Improvised Club
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Improvised Club deals 4 damage to any target.

## Battle of Hoover Dam
{3}{W} — Enchantment — rare
As this enchantment enters, choose NCR or Legion.
• NCR — At the beginning of your end step, return target creature card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it.
• Legion — Whenever a creature you control dies, put two +1/+1 counters on target creature you control.

## Elvish Healer
{2}{W} — Creature — Elf Cleric — 1/2 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn. If it's a green creature, prevent the next 2 damage instead.

## Bard the Bowman
{1}{W}{U} — Legendary Creature — Human Archer — 1/3 — uncommon
Reach
Whenever you draw your second card each turn, put a +1/+1 counter on target creature. It gains lifelink until end of turn.

## Marooned
{U} — Enchantment — Aura — common
Enchant artifact or creature
When this Aura enters, you may pay {3}. If you do, tap enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step and can't be beamed up.

## Volatile Rig
{4} — Artifact Creature — Construct — 4/4 — rare
Trample
This creature attacks each combat if able.
Whenever this creature is dealt damage, flip a coin. If you lose the flip, sacrifice this creature.
When this creature dies, flip a coin. If you lose the flip, it deals 4 damage to each creature and each player.

## Steer Clear
{W} — Instant — common
Steer Clear deals 2 damage to target attacking or blocking creature. Steer Clear deals 4 damage to that creature instead if you controlled a Mount as you cast this spell.

## Death Begets Life
{5}{B}{G}{U} — Sorcery — mythic
Destroy all creatures and enchantments. Draw a card for each permanent destroyed this way.

## Followed Footsteps
{3}{U}{U} — Enchantment — Aura — rare
Enchant creature
At the beginning of your upkeep, create a token that's a copy of enchanted creature.

## Scales of Shale
{2}{B} — Instant — common
Affinity for Lizards (This spell costs {1} less to cast for each Lizard you control.)
Target creature gets +2/+0 and gains lifelink and indestructible until end of turn.

## Ritual of the Returned
{3}{B} — Instant — uncommon
Exile target creature card from your graveyard. Create a black Zombie creature token. Its power is equal to that card's power and its toughness is equal to that card's toughness.

## Grand Master of Flowers
{2}{W}{W} — Legendary Planeswalker — Bahamut — mythic
As long as Grand Master of Flowers has seven or more loyalty counters on him, he's a 7/7 Dragon God creature with flying and indestructible.
+1: Target creature without first strike, double strike, or vigilance can't attack or block until your next turn.
+1: Search your library and/or graveyard for a card named Monk of the Open Hand, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Wayfaring Giant
{5}{W} — Creature — Giant — 1/3 — uncommon
Domain — This creature gets +1/+1 for each basic land type among lands you control.

## Hold for Ransom
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block and has "{7}: Hold for Ransom's controller sacrifices it and draws a card. Activate only as a sorcery."

## Ratcatcher
{4}{B}{B} — Creature — Ogre Rogue — 4/4 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, you may search your library for a Rat card, reveal it, put it into your hand, then shuffle.

## Carrion Wurm
{3}{B}{B} — Creature — Zombie Wurm — 6/5 — uncommon
Whenever this creature attacks or blocks, any player may exile three cards from their graveyard. If a player does, this creature assigns no combat damage this turn.

## Assembly Hall
{5} — Artifact — rare
{4}, {T}: Reveal a creature card in your hand. Search your library for a card with the same name as that card, reveal it, put it into your hand, then shuffle.

## Scragnoth
{4}{G} — Creature — Beast — 3/4 — special
This spell can't be countered.
Protection from blue

## In Search of Greatness
{G}{G} — Enchantment — rare
At the beginning of your upkeep, you may cast a permanent spell from your hand with mana value equal to 1 plus the greatest mana value among other permanents you control without paying its mana cost. If you don't, scry 1.

## Grizzled Wolverine
{1}{R}{R} — Creature — Wolverine — 2/2 — common
{R}: This creature gets +2/+0 until end of turn. Activate only during the declare blockers step, only if at least one creature is blocking this creature, and only once each turn.

## Mind Stone
{2} — Artifact — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this artifact: Draw a card.

## Opal Archangel
{4}{W} — Enchantment — rare
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 5/5 Angel creature with flying and vigilance.

## Self-Reflection
{4}{U}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Bladeback Sliver
{1}{R} — Creature — Sliver — 2/2 — common
Hellbent — As long as you have no cards in hand, Sliver creatures you control have "{T}: This creature deals 1 damage to target player or planeswalker."

## Strike It Rich
{R} — Sorcery — uncommon
Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Raise the Alarm
{1}{W} — Instant — common
Create two 1/1 white Soldier creature tokens.

## Aboleth Spawn
{2}{U} — Creature — Fish Horror — 2/3 — rare
Flash
Ward {2}
Probing Telepathy — Whenever a creature entering under an opponent's control causes a triggered ability of that creature to trigger, you may copy that ability. You may choose new targets for the copy.

## Sky Theater Strix
{1}{U} — Creature — Bird — 1/2 — common
Flying
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn.

## Screeching Skaab
{1}{U} — Creature — Zombie — 2/1 — common
When this creature enters, mill two cards.

## Basri, Devoted Paladin
{4}{W}{W} — Legendary Planeswalker — Basri — mythic
+1: Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
−1: Whenever a creature attacks this turn, put a +1/+1 counter on it.
−6: Creatures you control get +2/+2 and gain flying until end of turn.

## Spite // Malice
{3}{U} // {3}{B} — Instant // Instant — uncommon
Counter target noncreature spell. // Destroy target nonblack creature. It can't be regenerated.

## Ultron's Auxiliary
{1}{B} — Artifact Creature — Robot Villain — 1/1 — uncommon
Menace
Whenever another artifact is put into your graveyard from the battlefield or an artifact card is put into your graveyard from anywhere other than the battlefield, put a +1/+1 counter on this creature.

## Elderwood Scion
{3}{G}{W} — Creature — Elemental — 4/4 — rare
Trample, lifelink
Spells you cast that target this creature cost {2} less to cast.
Spells your opponents cast that target this creature cost {2} more to cast.

## Divergent Equation
{X}{X}{U} — Instant — uncommon
Return up to X target instant and/or sorcery cards from your graveyard to your hand.
Exile Divergent Equation.

## Eldrazi Confluence
{2}{C}{C} — Instant — rare
Choose three. You may choose the same mode more than once.
• Target creature gets +3/-3 until end of turn.
• Exile target nonland permanent, then return it to the battlefield tapped under its owner's control.
• Create a 1/1 colorless Eldrazi Scion creature token with "Sacrifice this token: Add {C}."

## Eldrazi Skyspawner
{2}{U} — Creature — Eldrazi Drone — 2/1 — common
Devoid (This card has no color.)
Flying
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Master Piandao
{4}{W} — Legendary Creature — Human Warrior Ally — 4/4 — uncommon
First strike
Whenever Master Piandao attacks, look at the top four cards of your library. You may reveal an Ally, Equipment, or Lesson card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Shinen of Fury's Fire
{2}{R} — Creature — Spirit — 2/1 — common
Haste
Channel — {R}, Discard this card: Target creature gains haste until end of turn.

## M'Ress, Crew Coordinator
{4}{W} — Legendary Creature — Caitian Officer — 4/4 — rare
Landfall — Whenever a land you control enters, create two 1/1 red Officer creature tokens.

## Sword of War and Peace
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from red and from white.
Whenever equipped creature deals combat damage to a player, this Equipment deals damage to that player equal to the number of cards in their hand and you gain 1 life for each card in your hand.
Equip {2}

## Wand of Denial
{2} — Artifact — rare
{T}: Look at the top card of target player's library. If it's a nonland card, you may pay 2 life. If you do, put it into that player's graveyard.

## Makeshift Mannequin
{3}{B} — Instant — uncommon
Return target creature card from your graveyard to the battlefield with a mannequin counter on it. For as long as that creature has a mannequin counter on it, it has "When this creature becomes the target of a spell or ability, sacrifice it."

## Day of Black Sun
{X}{B}{B} — Sorcery — rare
Each creature with mana value X or less loses all abilities until end of turn. Destroy those creatures.

## Everflowing Chalice
{0} — Artifact — common
Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
This artifact enters with a charge counter on it for each time it was kicked.
{T}: Add {C} for each charge counter on this artifact.
