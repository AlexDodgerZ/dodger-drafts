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

## Siege Dragon
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters, destroy all Walls your opponents control.
Whenever this creature attacks, if defending player controls no Walls, it deals 2 damage to each creature without flying that player controls.

## Walk-In Closet // Forgotten Cellar
{2}{G} // {3}{G}{G} — Enchantment — Room // Enchantment — Room — mythic
You may play lands from your graveyard.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, you may cast spells from your graveyard this turn, and if a card would be put into your graveyard from anywhere this turn, exile it instead.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Roil Eruption
{1}{R} — Sorcery — common
Kicker {5} (You may pay an additional {5} as you cast this spell.)
Roil Eruption deals 3 damage to any target. If this spell was kicked, it deals 5 damage instead.

## Thirst for Discovery
{2}{U} — Instant — uncommon
Draw three cards. Then discard two cards unless you discard a basic land card.

## Cunning Coyote
{1}{R} — Creature — Coyote — 2/2 — uncommon
Haste
When this creature enters, another target creature you control gets +1/+1 and gains haste until end of turn.
Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Ipnu Rivulet
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{T}, Pay 1 life: Add {U}.
{1}{U}, {T}, Sacrifice a Desert: Target player mills four cards. (They put the top four cards of their library into their graveyard.)

## Flare of Duplication
{1}{R}{R} — Instant — rare
You may sacrifice a nontoken red creature rather than pay this spell's mana cost.
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Tiller of Flesh
{3}{W} — Creature — Phyrexian Knight — 2/4 — uncommon
Whenever you cast a spell that targets one or more permanents, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Underhanded Designs
{1}{B} — Enchantment — uncommon
Whenever an artifact you control enters, you may pay {1}. If you do, each opponent loses 1 life and you gain 1 life.
{1}{B}, Sacrifice this enchantment: Destroy target creature. Activate only if you control two or more artifacts.

## Reclusive Taxidermist
{1}{G} — Creature — Human Druid — 1/2 — uncommon
This creature gets +3/+2 as long as there are four or more creature cards in your graveyard.
{T}: Add one mana of any color.

## Return to the Light Realms
{7}{W}{W} — Sorcery — mythic
Return all nonland permanent cards from your graveyard to the battlefield.

## Pyrrhic Strike
{2}{W} — Instant — uncommon
As an additional cost to cast this spell, you may blight 2. (You may put two -1/-1 counters on a creature you control.)
Choose one. If this spell's additional cost was paid, choose both instead.
• Destroy target artifact or enchantment.
• Destroy target creature with mana value 3 or greater.

## Queen's Bay Paladin
{3}{B}{B} — Creature — Vampire Knight — 5/4 — rare
Whenever this creature enters or attacks, return up to one target Vampire card from your graveyard to the battlefield with a finality counter on it. You lose life equal to its mana value. (If a creature with a finality counter on it would die, exile it instead.)

## Michelangelo's Technique
{4}{G} — Sorcery — rare
Sneak {3}{G} (You may cast this spell for {3}{G} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Look at the top eight cards of your library. Put up to two creature cards with total mana value 6 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.

## Armed // Dangerous
{1}{R} // {3}{G} — Sorcery // Sorcery — uncommon
Target creature gets +1/+1 and gains double strike until end of turn.
Fuse (You may cast one or both halves of this card from your hand.) // All creatures able to block target creature this turn do so.
Fuse (You may cast one or both halves of this card from your hand.)

## Whirlwind Denial
{2}{U} — Instant — uncommon
For each spell and ability your opponents control, counter it unless its controller pays {4}.

## Black Poplar Shaman
{2}{B} — Creature — Treefolk Shaman — 1/3 — common
{2}{B}: Regenerate target Treefolk.

## Miner's Bane
{4}{R}{R} — Creature — Elemental — 6/3 — common
{2}{R}: This creature gets +1/+0 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Abyssal Harvester
{1}{B}{B} — Creature — Demon Warlock — 3/2 — rare
{T}: Exile target creature card from a graveyard that was put there this turn. Create a token that's a copy of it, except it's a Nightmare in addition to its other types. Then exile all other Nightmare tokens you control.

## Aven Eternal
{2}{U} — Creature — Zombie Bird Warrior — 2/2 — common
Flying
When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Secret Identity
{U} — Instant — uncommon
Choose one —
• Conceal — Until end of turn, target creature you control becomes a Citizen with base power and toughness 1/1 and gains hexproof.
• Reveal — Until end of turn, target creature you control becomes a Hero with base power and toughness 3/4 and gains flying and vigilance.

## Eirdu, Carrier of Dawn // Isilu, Carrier of Twilight
{3}{W}{W} — Legendary Creature — Elemental God // Legendary Creature — Elemental God — 5/5 — mythic
Flying, lifelink
Creature spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting a creature spell pays for {1} or one mana of that creature's color.)
At the beginning of your first main phase, you may pay {B}. If you do, transform Eirdu. // Flying, lifelink
Each other nontoken creature you control has persist. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
At the beginning of your first main phase, you may pay {W}. If you do, transform Isilu.

## Stream of Unconsciousness
{U} — Kindred Instant — Wizard — common
Target creature gets -4/-0 until end of turn. If you control a Wizard, draw a card.

## Scuttlemutt
{3} — Artifact Creature — Scarecrow — 2/2 — uncommon
{T}: Add one mana of any color.
{T}: Target creature becomes the color or colors of your choice until end of turn.

## Dwarven Reinforcements
{3}{R} — Sorcery — common
Create two 2/1 red Dwarf Berserker creature tokens.
Foretell {1}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Mage's Attendant
{2}{W} — Creature — Cat Rogue — 3/2 — uncommon
When this creature enters, create a 1/1 blue Wizard creature token with "{1}, Sacrifice this token: Counter target noncreature spell unless its controller pays {1}."

## Phoenix Chick
{R} — Creature — Phoenix — 1/1 — uncommon
Flying, haste
This creature can't block.
Whenever you attack with three or more creatures, you may pay {R}{R}. If you do, return this card from your graveyard to the battlefield tapped and attacking with a +1/+1 counter on it.

## Spellwild Ouphe
{1}{G} — Creature — Ouphe — 1/3 — uncommon
Spells that target this creature cost {2} less to cast.

## Plumecreed Escort
{1}{U} — Creature — Bird Scout — 2/1 — uncommon
Flash
Flying
When this creature enters, target creature you control gains hexproof until end of turn.

## Explore
{1}{G} — Sorcery — common
You may play an additional land this turn.
Draw a card.

## Three Dreams
{4}{W} — Sorcery — rare
Search your library for up to three Aura cards with different names, reveal them, put them into your hand, then shuffle.

## Immortal Coil
{2}{B}{B} — Artifact — rare
{T}, Exile two cards from your graveyard: Draw a card.
If damage would be dealt to you, prevent that damage. Exile a card from your graveyard for each 1 damage prevented this way.
When there are no cards in your graveyard, you lose the game.

## Burrog Banemaker
{B} — Creature — Frog Warlock — 1/1 — common
Deathtouch
{1}{B}: This creature gets +1/+1 until end of turn.

## Ultros, Obnoxious Octopus
{1}{U} — Legendary Creature — Octopus — 2/1 — uncommon
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you cast a noncreature spell, if at least eight mana was spent to cast it, put eight +1/+1 counters on Ultros.

## Fleet Swallower
{5}{U}{U} — Creature — Fish — 6/6 — rare
Whenever this creature attacks, target player mills half their library, rounded up.

## Instruments of War
{4} — Artifact — uncommon
Flash
As this artifact enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.

## Triskaidekaphile
{1}{U} — Creature — Human Wizard — 1/3 — rare
You have no maximum hand size.
At the beginning of your upkeep, if you have exactly thirteen cards in your hand, you win the game.
{3}{U}: Draw a card.

## Infernal Idol
{3} — Artifact — common
{T}: Add {B}.
{1}{B}{B}, {T}, Sacrifice this artifact: You draw two cards and lose 2 life.

## Cursed Totem
{2} — Artifact — rare
Activated abilities of creatures can't be activated.

## Decision Paralysis
{3}{U} — Instant — common
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Putrid Leech
{B}{G} — Creature — Zombie Leech — 2/2 — common
Pay 2 life: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Shield of the Oversoul
{2}{G/W} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is green, it gets +1/+1 and has indestructible. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)
As long as enchanted creature is white, it gets +1/+1 and has flying.

## Forbidden Friendship
{1}{R} — Sorcery — common
Create a 1/1 red Dinosaur creature token with haste and a 1/1 white Human Soldier creature token.

## Wirecat
{4} — Artifact Creature — Cat — 4/3 — uncommon
This creature can't attack or block if an enchantment is on the battlefield.

## Forced Landing
{1}{G} — Instant — common
Put target creature with flying on the bottom of its owner's library.

## Mage Tower Referee
{2} — Artifact Creature — Construct — 2/1 — common
Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

## Nemata, Grove Guardian
{4}{G}{G} — Legendary Creature — Treefolk — 4/5 — uncommon
{2}{G}: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Saproling creatures get +1/+1 until end of turn.

## Ascendant Spirit
{U} — Snow Creature — Spirit — 1/1 — rare
{S}{S}: This creature becomes a Spirit Warrior with base power and toughness 2/3.
{S}{S}{S}: If this creature is a Warrior, put a flying counter on it and it becomes a Spirit Warrior Angel with base power and toughness 4/4.
{S}{S}{S}{S}: If this creature is an Angel, put two +1/+1 counters on it and it gains "Whenever this creature deals combat damage to a player, draw a card."

## Shambling Swarm
{1}{B}{B}{B} — Creature — Horror — 3/3 — rare
When this creature dies, distribute three -1/-1 counters among one, two, or three target creatures. For each -1/-1 counter you put on a creature this way, remove a -1/-1 counter from that creature at the beginning of the next end step.

## Scene of the Crime
(no cost) — Artifact Land — Clue — uncommon
This land enters tapped.
{T}: Add {C}.
{T}, Tap an untapped creature you control: Add one mana of any color.
{2}, Sacrifice this land: Draw a card.

## Archon's Glory
{W} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Target creature gets +2/+2 until end of turn. If this spell was bargained, that creature also gains flying and lifelink until end of turn.

## Orcish Bowmasters
{1}{B} — Creature — Orc Archer — 1/1 — rare
Flash
When this creature enters and whenever an opponent draws a card except the first one they draw in each of their draw steps, this creature deals 1 damage to any target. Then amass Orcs 1.

## Jailbreak Scheme
{U} — Sorcery — common
Spree (Choose one or more additional costs.)
+ {3} — Put a +1/+1 counter on target creature. It can't be blocked this turn.
+ {2} — Target artifact or creature's owner puts it on their choice of the top or bottom of their library.

## Divine Retribution
{1}{W} — Instant — rare
Divine Retribution deals damage to target attacking creature equal to the number of attacking creatures.

## Serpentine Basilisk
{2}{G}{G} — Creature — Basilisk — 2/3 — uncommon
Whenever this creature deals combat damage to a creature, destroy that creature at end of combat.
Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Harald, King of Skemfar
{1}{B}{G} — Legendary Creature — Elf Warrior — 3/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When Harald enters, look at the top five cards of your library. You may reveal an Elf, Warrior, or Tyvar card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Zealot of the God-Pharaoh
{3}{R} — Creature — Minotaur Archer — 4/3 — common
{4}{R}: This creature deals 2 damage to target opponent or planeswalker.

## Charging Strifeknight
{2}{R} — Creature — Spirit Knight — 3/3 — uncommon
Haste
{T}, Discard a card: Draw a card.

## Festering March
{3}{B}{B} — Sorcery — uncommon
Creatures your opponents control get -1/-1 until end of turn. Exile Festering March with three time counters on it.
Suspend 3—{2}{B} (Rather than cast this card from your hand, you may pay {2}{B} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Gnashing of Teeth
{1}{B}{B} — Sorcery — uncommon
Choose one —
• Target creature gets -5/-5 until end of turn. If that creature would die this turn, exile it instead.
• Creatures target player controls get -1/-1 until end of turn.

## Shinka Gatekeeper
{2}{R} — Creature — Ogre Warrior — 3/2 — common
Whenever this creature is dealt damage, it deals that much damage to you.

## Mr. Foxglove
{2}{G}{W}{U} — Legendary Creature — Fox Rogue — 3/5 — mythic
Lifelink
Whenever Mr. Foxglove attacks, draw cards equal to the number of cards in defending player's hand minus the number of cards in your hand. If you didn't draw cards this way, you may put a creature card from your hand onto the battlefield.

## Haunted Crossroads
{2}{B} — Enchantment — uncommon
{B}: Put target creature card from your graveyard on top of your library.

## Innocence Kami
{3}{W}{W} — Creature — Spirit — 2/3 — uncommon
{W}, {T}: Tap target creature.
Whenever you cast a Spirit or Arcane spell, untap this creature.

## Shipwreck Looter
{1}{U} — Creature — Human Pirate — 2/1 — common
Raid — When this creature enters, if you attacked this turn, you may draw a card. If you do, discard a card.

## Yawgmoth's Day Planner
{3}{B} — Artifact — rare
{T}, Pay 2 life: Add {B}{B}.
You may cast spells from your graveyard. Only mana produced by abilities that caused you to lose life may be spent to cast spells this way. (Damage causes loss of life.)
If a card would be put into your graveyard from anywhere, exile it instead.

## Arena Athlete
{1}{R} — Creature — Human — 2/1 — uncommon
Heroic — Whenever you cast a spell that targets this creature, target creature an opponent controls can't block this turn.

## Vodalian Merchant
{1}{U} — Creature — Merfolk — 1/2 — common
When this creature enters, draw a card, then discard a card.

## Captain America, Liberator
{3}{W}{W} — Legendary Creature — Human Soldier Hero — 5/5 — rare
When Captain America enters, you may search your library for an Equipment card with mana value 3 or less, put it onto the battlefield, then shuffle.
Whenever Captain America attacks, for each Equipment attached to him, create a 1/1 white Soldier creature token.

## Kiora, Behemoth Beckoner
{2}{G/U} — Legendary Planeswalker — Kiora — uncommon
Whenever a creature you control with power 4 or greater enters, draw a card.
−1: Untap target permanent.

## Oath of the Grey Host
{3}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You and target opponent each create a Food token.
II — Each opponent loses 3 life. Create a Treasure token.
III — Create three tapped 1/1 white Spirit creature tokens with flying.

## Silkwing Scout
{2}{U} — Creature — Faerie Scout — 2/1 — common
Flying
{G}, Sacrifice this creature: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Savior of the Small
{3}{W} — Creature — Kor Survivor — 3/4 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, return target creature card with mana value 3 or less from your graveyard to your hand.

## Sword of Hours
{2} — Artifact — Equipment — uncommon
Whenever equipped creature attacks, put a +1/+1 counter on it.
Whenever equipped creature deals combat damage, roll a d12. If the result is greater than the damage dealt or the result is 12, double the number of +1/+1 counters on that creature.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Expressive Iteration
{U}{R} — Sorcery — uncommon
Look at the top three cards of your library. Put one of them into your hand, put one of them on the bottom of your library, and exile one of them. You may play the exiled card this turn.

## Pine Walker
{3}{G}{G} — Creature — Elemental — 5/5 — uncommon
Morph {4}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
Whenever this creature or another creature you control is turned face up, untap that creature.

## Fledgling Mawcor
{3}{U} — Creature — Beast — 2/2 — uncommon
Flying
{T}: This creature deals 1 damage to any target.
Morph {U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Triumphant Reckoning
{6}{W}{W}{W} — Sorcery — mythic
Return all artifact, enchantment, and planeswalker cards from your graveyard to the battlefield.

## Dark Temper
{2}{R} — Instant — common
Dark Temper deals 2 damage to target creature. If you control a black permanent, destroy the creature instead.

## The Madcap Jester
{1}{U}{B}{R} — Legendary Creature — Clown Wizard — 3/2 — rare
Whenever The Madcap Jester attacks, each opponent exiles the top card of their library.
Whenever a spell or ability you control causes one or more cards to be exiled from an opponent's library, you may play those cards until the end of your next turn. Mana of any type can be spent to cast spells this way.

## Daring Escape
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. Scry 1.

## Light Up the Night
{X}{R} — Sorcery — rare
Light Up the Night deals X damage to any target. It deals X plus 1 damage instead if that target is a creature or planeswalker.
Flashback—{3}{R}, Remove X loyalty counters from among planeswalkers you control. If you cast this spell this way, X can't be 0. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Break the Spell
{W} — Instant — common
Destroy target enchantment. If a permanent you controlled or a token was destroyed this way, draw a card.

## Grand Architect
{1}{U}{U} — Creature — Vedalken Artificer — 1/3 — rare
Other blue creatures you control get +1/+1.
{U}: Target artifact creature becomes blue until end of turn.
Tap an untapped blue creature you control: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.

## Temporal Distortion
{3}{U}{U} — Enchantment — rare
Whenever a creature or land becomes tapped, put an hourglass counter on it.
Each permanent with an hourglass counter on it doesn't untap during its controller's untap step.
At the beginning of each player's upkeep, remove all hourglass counters from permanents that player controls.

## Sigrid, God-Favored
{1}{W}{W} — Legendary Creature — Human Warrior — 2/2 — rare
Flash
First strike, protection from God creatures
When Sigrid enters, exile up to one target attacking or blocking creature until Sigrid leaves the battlefield.

## Loki, God of Mischief
{1}{U} — Legendary Creature — God Sorcerer Villain — 2/1 — rare
Whenever a player or permanent becomes the target of an ability you control, draw a card. This ability triggers only once each turn.

## Decompose
{1}{B} — Sorcery — uncommon
Exile up to three target cards from a single graveyard.

## Worf, Still Not Merry
{3}{R}{W} — Legendary Creature — Klingon Warrior Officer — 5/5 — rare
Whenever Worf attacks, for each attacking non-Faerie creature, create a tapped and attacking 1/1 blue Faerie creature token with flying.

## Hide // Seek
{R}{W} // {W}{B} — Instant // Instant — rare
Put target artifact or enchantment on the bottom of its owner's library. // Search target opponent's library for a card and exile it. You gain life equal to its mana value. Then that player shuffles.

## Mindstab
{5}{B} — Sorcery — common
Target player discards three cards.
Suspend 4—{B} (Rather than cast this card from your hand, you may pay {B} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Attunement
{2}{U} — Enchantment — rare
Return this enchantment to its owner's hand: Draw three cards, then discard four cards.

## Starfield Vocalist
{3}{U} — Creature — Human Bard — 3/4 — rare
If a permanent entering the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Warp {1}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Orochi Ranger
{1}{G} — Creature — Snake Warrior Ranger — 2/1 — common
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## Shadow Summoning
{W}{B} — Sorcery — uncommon
Create two tapped 1/1 white Spirit creature tokens with flying.

## Riddle of Lightning
{3}{R}{R} — Instant — common
Choose any target. Scry 3, then reveal the top card of your library. Riddle of Lightning deals damage equal to that card's mana value to that permanent or player.

## Flames of the Blood Hand
{2}{R} — Instant — uncommon
Flames of the Blood Hand deals 4 damage to target player or planeswalker. The damage can't be prevented. If that player or that planeswalker's controller would gain life this turn, that player gains no life instead.

## Escape Routes
{2}{U} — Enchantment — common
{2}{U}: Return target white or black creature you control to its owner's hand.

## Syr Alin, the Lion's Claw
{3}{W}{W} — Legendary Creature — Human Knight — 4/4 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
Whenever Syr Alin attacks, other creatures you control get +1/+1 until end of turn.

## Aether Poisoner
{1}{B} — Creature — Human Artificer — 1/1 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

## Soldevi Sage
{1}{U} — Creature — Human Wizard — 1/1 — uncommon
{T}, Sacrifice two lands: Draw three cards, then discard one of them.

## Statecraft
{3}{U} — Enchantment — rare
Prevent all combat damage that would be dealt to and dealt by creatures you control.

## Moon Girl and Devil Dinosaur
{1}{G}{U} — Legendary Creature — Human Dinosaur Hero — 2/2 — rare
Whenever you draw your second card each turn, until end of turn, Moon Girl and Devil Dinosaur's base power and toughness become 6/6 and they gain trample.
Whenever an artifact you control enters, draw a card. This ability triggers only once each turn.

## Nantuko Disciple
{3}{G} — Creature — Insect Druid — 2/2 — common
{G}, {T}: Target creature gets +2/+2 until end of turn.

## Vision Charm
{U} — Instant — common
Choose one —
• Target player mills four cards.
• Choose a land type and a basic land type. Each land of the first chosen type becomes the second chosen type until end of turn.
• Target artifact phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before its controller untaps during their next untap step.)

## Sight Beyond Sight
{3}{U} — Sorcery — uncommon
Look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Omashu City
(no cost) — Land — common
This land enters tapped.
{T}: Add {R} or {G}.
{4}, {T}, Sacrifice this land: Draw a card.

## Hidetsugu, Devouring Chaos
{3}{B} — Legendary Creature — Ogre Demon — 4/4 — rare
{B}, Sacrifice a creature: Scry 2.
{2}{R}, {T}: Exile the top card of your library. You may play that card this turn. When you exile a nonland card this way, Hidetsugu deals damage equal to the exiled card's mana value to any target.

## Applied Biomancy
{G}{U} — Instant — common
Choose one or both —
• Target creature gets +1/+1 until end of turn.
• Return target creature to its owner's hand.

## The Elder Dragon War
{2}{R}{R} — Enchantment — Saga — rare
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — This Saga deals 2 damage to each creature and each opponent.
II — Discard any number of cards, then draw that many cards.
III — Create a 4/4 red Dragon creature token with flying.

## Rohirrim Lancer
{R} — Creature — Human Knight — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature dies, the Ring tempts you.

## Restless Dead
{1}{B} — Creature — Skeleton — 1/1 — common
{B}: Regenerate this creature.

## Shore Lurker
{3}{W} — Creature — Merfolk Scout — 3/3 — common
Flying
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Stain the Mind
{4}{B} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose a nonland card name. Search target player's graveyard, hand, and library for any number of cards with that name and exile them. Then that player shuffles.

## One, Borg Evolved
{4}{W}{U}{B} — Legendary Artifact Creature — Borg Artificer — 3/3 — rare
Artifact creatures you control have flying, double strike, vigilance, menace, lifelink, and ward {2}.

## Clear Shot
{2}{G} — Instant — uncommon
Target creature you control gets +1/+1 until end of turn. It deals damage equal to its power to target creature you don't control.

## Celestial Judgment
{4}{W}{W} — Sorcery — rare
For each different power among creatures on the battlefield, choose a creature with that power. Destroy each creature not chosen this way.

## James, Wandering Dad // Follow Him
{2}{U} // {X}{U}{U} — Legendary Creature — Human Scientist // Instant — Adventure — 2/4 — rare
{T}: Add {C}{C}. Spend this mana only to activate abilities. // Investigate X times. (Then exile this card. You may cast the creature later from exile.)

## Merfolk Skyscout
{2}{U}{U} — Creature — Merfolk Scout — 2/3 — uncommon
Flying
Whenever this creature attacks or blocks, untap target permanent.

## Lace with Moonglove
{2}{G} — Instant — common
Target creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)
Draw a card.

## Frogtosser Banneret
{1}{B} — Creature — Goblin Rogue — 1/1 — common
Haste
Goblin spells and Rogue spells you cast cost {1} less to cast.

## Zulaport Chainmage
{3}{B} — Creature — Human Shaman Ally — 4/2 — common
Cohort — {T}, Tap an untapped Ally you control: Target opponent loses 2 life.

## Spy Kit
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has all names of nonlegendary creature cards in addition to its name.
Equip {2}

## Survivor of Korlis
{W} — Creature — Human Soldier — 1/1 — common
First strike
{1}{W}, Exile this card from your graveyard: Scry 2.

## Drafna's Restoration
{U} — Sorcery — common
Put any number of target artifact cards from target player's graveyard on top of their library in any order.

## Bury in Books
{4}{U} — Instant — common
This spell costs {2} less to cast if it targets an attacking creature.
Put target creature into its owner's library second from the top.

## Shanid, Sleepers' Scourge
{1}{R}{W}{B} — Legendary Creature — Human Knight — 2/4 — mythic
Menace
Other legendary creatures you control have menace.
Whenever you play a legendary land or cast a legendary spell, you draw a card and you lose 1 life.

## Worldgorger Dragon
{3}{R}{R}{R} — Creature — Nightmare Dragon — 7/7 — mythic
Flying, trample
When this creature enters, exile all other permanents you control.
When this creature leaves the battlefield, return the exiled cards to the battlefield under their owners' control.

## Firespitter Whelp
{2}{R} — Creature — Dragon — 2/2 — uncommon
Flying
Whenever you cast a noncreature or Dragon spell, this creature deals 1 damage to each opponent.

## Mind Extraction
{2}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Target player reveals their hand and discards all cards of each of the sacrificed creature's colors.

## Bone Picker
{3}{B} — Creature — Bird — 3/2 — common
This spell costs {3} less to cast if a creature died this turn.
Flying, deathtouch

## Fell
{1}{B} — Sorcery — uncommon
Destroy target creature.

## In Garruk's Wake
{7}{B}{B} — Sorcery — rare
Destroy all creatures you don't control and all planeswalkers you don't control.

## Klaw, Master of Sound
{2}{B} — Legendary Creature — Elemental Rogue Villain — 3/3 — rare
Deathtouch
Whenever you play a card from exile, Klaw gains indestructible until end of turn.
Whenever Klaw deals combat damage to a player, look at the top card of that player's library, then exile it face down. You may play it for as long as it remains exiled. Mana of any type can be spent to cast a spell this way.

## Alexander, Ship's Fool
{3}{R}{W} — Legendary Creature — Klingon Human — 3/5 — rare
Vigilance, haste
{T}: Each player reveals the top card of their library, then draws a card. Alexander deals X damage to a random opponent, where X is the greatest mana value among cards revealed this way.

## Vault 75: Middle School
{2}{W}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile all creatures with power 4 or greater.
II, III — Put a +1/+1 counter on each creature you control.

## Astral Drift
{2}{W} — Enchantment — rare
Whenever you cycle this card or cycle another card while this enchantment is on the battlefield, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

## Shivan Devastator
{X}{R} — Creature — Dragon Hydra — 0/0 — mythic
Flying, haste
This creature enters with X +1/+1 counters on it.

## First-Sphere Gargantua
{4}{B}{B} — Creature — Phyrexian Horror — 5/4 — common
When this creature enters, you draw a card and you lose 1 life.
Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Prismatic Ward
{1}{W} — Enchantment — Aura — common
Enchant creature
As this Aura enters, choose a color.
Prevent all damage that would be dealt to enchanted creature by sources of the chosen color.

## Strands of Night
{2}{B}{B} — Enchantment — uncommon
{B}{B}, Pay 2 life, Sacrifice a Swamp: Return target creature card from your graveyard to the battlefield.

## Rashel, Fist of Torm
{2}{W}{W} — Legendary Creature — Human Knight — 2/4 — rare
Double strike
Auras you control have exalted. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Keldon Marauders
{1}{R} — Creature — Human Warrior — 3/3 — common
Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature enters or leaves the battlefield, it deals 1 damage to target player or planeswalker.

## Run Aground
{3}{U} — Instant — common
Put target artifact or creature on top of its owner's library.

## Blessed Spirits
{2}{W} — Creature — Spirit — 2/2 — uncommon
Flying
Whenever you cast an enchantment spell, put a +1/+1 counter on this creature.

## Dread Slaver
{3}{B}{B} — Creature — Zombie Horror — 3/5 — rare
Whenever a creature dealt damage by this creature this turn dies, return it to the battlefield under your control. That creature is a black Zombie in addition to its other colors and types.

## Grapple with Death
{1}{B}{G} — Sorcery — common
Destroy target artifact or creature. You gain 1 life.

## All Is Dust
{7} — Kindred Sorcery — Eldrazi — mythic
Each player sacrifices all permanents they control that are one or more colors.

## Test of Talents
{1}{U} — Instant — uncommon
Counter target instant or sorcery spell. Search its controller's graveyard, hand, and library for any number of cards with the same name as that spell and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Transluminant
{1}{G} — Creature — Dryad Shaman — 2/2 — common
{W}, Sacrifice this creature: Create a 1/1 white Spirit creature token with flying at the beginning of the next end step.

## Loxodon Surveyor
{2}{G} — Creature — Elephant Scout — 3/3 — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {3}, Exile this card from your graveyard: Draw a card.

## Anje Falkenrath
{1}{B}{R} — Legendary Creature — Vampire — 1/3 — mythic
Haste
{T}, Discard a card: Draw a card.
Whenever you discard a card, if it has madness, untap Anje Falkenrath.

## Supplementation Node
{2}{W} — Artifact Creature — Borg — 2/2 — rare
Artifact creatures you control have "Whenever this creature deals combat damage to a player, put a +1/+1 counter on it."

## Stubborn Denial
{U} — Instant — uncommon
Counter target noncreature spell unless its controller pays {1}.
Ferocious — If you control a creature with power 4 or greater, counter that spell instead.

## Foraging Wickermaw
{2} — Artifact Creature — Scarecrow — 1/3 — common
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

## Skirk Volcanist
{3}{R} — Creature — Goblin — 3/1 — uncommon
Morph—Sacrifice two Mountains. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, it deals 3 damage divided as you choose among one, two, or three target creatures.

## Nezumi Informant
{1}{B} — Creature — Rat Rogue — 1/1 — common
When this creature enters, each opponent discards a card.

## Rydia's Return
{3}{G}{G} — Sorcery — uncommon
Choose one —
• Creatures you control get +3/+3 until end of turn.
• Return up to two target permanent cards from your graveyard to your hand.

## Skyclaw Thrash
{3}{U}{R} — Artifact Creature — Lizard Warrior — 4/4 — uncommon
Whenever this creature attacks, flip a coin. If you win the flip, this creature gets +1/+1 and gains flying until end of turn.

## Orcish Artillery
{1}{R}{R} — Creature — Orc Warrior — 1/3 — uncommon
{T}: This creature deals 2 damage to any target and 3 damage to you.

## Merfolk Skydiver
{G}{U} — Creature — Merfolk Mutant — 1/1 — uncommon
Flying
When this creature enters, put a +1/+1 counter on target creature you control.
{3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Fatal Fissure
{1}{B} — Instant — uncommon
Choose target creature. When that creature dies this turn, you earthbend 4. (Target land you control becomes a 0/0 creature with haste that's still a land. Put four +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Master of Arms
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
First strike
{1}{W}: Tap target creature blocking this creature.

## Bog Witch
{2}{B} — Creature — Human Spellshaper — 1/1 — common
{B}, {T}, Discard a card: Add {B}{B}{B}.

## Borrowing 100,000 Arrows
{2}{U} — Sorcery — common
Draw a card for each tapped creature target opponent controls.

## Amphibious Kavu
{2}{G} — Creature — Kavu — 2/2 — common
Whenever this creature blocks or becomes blocked by one or more blue and/or black creatures, this creature gets +3/+3 until end of turn.

## Karstoderm
{2}{G}{G} — Creature — Beast — 0/0 — uncommon
This creature enters with five +1/+1 counters on it.
Whenever an artifact enters, remove a +1/+1 counter from this creature.

## Qutrub Forayer
{2}{B} — Creature — Zombie Horror — 3/2 — common
When this creature enters, choose one —
• Destroy target creature that was dealt damage this turn.
• Exile up to two target cards from a single graveyard.

## Liliana's Steward
{B} — Creature — Zombie — 1/2 — common
{T}, Sacrifice this creature: Target opponent discards a card. Activate only as a sorcery.

## Bathe in Dragonfire
{2}{R} — Sorcery — common
Bathe in Dragonfire deals 4 damage to target creature.

## Cleveland Booker, Empath
{2}{R/G}{R/G} — Legendary Creature — Kwejian Rogue — 2/2 — uncommon
Landfall — Whenever a land you control enters, create a 2/2 red and green Worm creature token with "This token can't block."
{8}: Creatures you control get +2/+0 until end of turn.

## Fade into Antiquity
{2}{G} — Sorcery — common
Exile target artifact or enchantment.

## Sword of Light and Shadow
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from white and from black.
Whenever equipped creature deals combat damage to a player, you gain 3 life and you may return up to one target creature card from your graveyard to your hand.
Equip {2}

## Raka Disciple
{R} — Creature — Minotaur Wizard — 1/1 — common
{W}, {T}: Prevent the next 1 damage that would be dealt to any target this turn.
{U}, {T}: Target creature gains flying until end of turn.

## Simic Charm
{G}{U} — Instant — uncommon
Choose one —
• Target creature gets +3/+3 until end of turn.
• Permanents you control gain hexproof until end of turn.
• Return target creature to its owner's hand.

## Balduvian Frostwaker
{2}{U} — Creature — Human Wizard — 1/1 — uncommon
{U}, {T}: Target snow land becomes a 2/2 blue Elemental creature with flying. It's still a land.

## Subtlety
{2}{U}{U} — Creature — Elemental Incarnation — 3/3 — mythic
Flash
Flying
When this creature enters, choose up to one target creature spell or planeswalker spell. Its owner puts it on their choice of the top or bottom of their library.
Evoke—Exile a blue card from your hand.

## Priest of Titania
{1}{G} — Creature — Elf Druid — 1/1 — uncommon
{T}: Add {G} for each Elf on the battlefield.

## Sewerdreg
{3}{B}{B} — Creature — Spirit — 3/3 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
Sacrifice this creature: Exile target card from a graveyard.

## Flight of Fancy
{3}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw two cards.
Enchanted creature has flying.

## Ruxa, Patient Professor
{2}{G}{G} — Legendary Creature — Bear Druid — 4/4 — rare
Whenever Ruxa enters or attacks, return target creature card with no abilities from your graveyard to your hand.
Creatures you control with no abilities get +1/+1.
For each creature you control with no abilities, you may have that creature assign its combat damage as though it weren't blocked.

## Citizen V, Helmut Zemo
{2}{B} — Legendary Creature — Human Noble Villain — 2/2 — rare
Lifelink
Whenever you gain life, put a +1/+1 counter on each Villain you control.

## Troi, Winging It
{3}{W} — Legendary Creature — Betazoid Human Advisor — 3/2 — rare
Whenever an opponent draws a card during your turn, create a 1/1 blue Faerie creature token with flying.

## Glamer Spinners
{4}{W/U} — Creature — Faerie Wizard — 2/4 — uncommon
Flash
Flying
When this creature enters, attach all Auras enchanting target permanent to another permanent with the same controller.

## Fevered Suspicion
{6}{B}{R} — Sorcery — rare
Each opponent exiles cards from the top of their library until they exile a nonland card. You may cast any number of spells from among those nonland cards without paying their mana costs.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Manticore
{3}{B} — Creature — Manticore — 2/1 — common
Flash
Flying
Tail Spikes — When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

## Elite Arcanist
{3}{U} — Creature — Human Wizard — 1/1 — rare
When this creature enters, you may exile an instant card from your hand.
{X}, {T}: Copy the exiled card. You may cast the copy without paying its mana cost. X is the mana value of the exiled card.

## Solitary Camel
{2}{W} — Creature — Camel — 3/2 — common
This creature has lifelink as long as you control a Desert or there is a Desert card in your graveyard. (Damage dealt by this creature also causes you to gain that much life.)

## Brute Force
{R} — Instant — common
Target creature gets +3/+3 until end of turn.

## Ezuri, Renegade Leader
{1}{G}{G} — Legendary Creature — Elf Warrior — 2/2 — mythic
{G}: Regenerate another target Elf.
{2}{G}{G}{G}: Elf creatures you control get +3/+3 and gain trample until end of turn.

## Reap the Past
{X}{R}{G} — Sorcery — rare
Return X cards at random from your graveyard to your hand. Exile Reap the Past.

## April O'Neil, Hacktivist
{3}{U} — Legendary Creature — Human Scientist — 1/5 — rare
At the beginning of your end step, draw a card for each card type among spells you've cast this turn.

## Ms. Marvel, Kamala Khan
{2}{U} — Legendary Creature — Mutant Inhuman Hero — 1/4 — rare
Reach, vigilance
You have no maximum hand size.
Embiggen Fist — Whenever you cast a spell that targets a creature you control, draw a card. Until end of turn, Ms. Marvel gains "Ms. Marvel's base power is equal to the number of cards in your hand."

## Champion's Helm
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+2.
As long as equipped creature is legendary, it has hexproof. (It can't be the target of spells or abilities your opponents control.)
Equip {1}

## Firemaw Kavu
{5}{R} — Creature — Kavu — 4/2 — uncommon
Echo {5}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals 2 damage to target creature.
When this creature leaves the battlefield, it deals 4 damage to target creature.

## Criminal Enterprise
{2}{B} — Enchantment — uncommon
When this enchantment enters, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)
Whenever a Villain you control dies, this enchantment deals 1 damage to each opponent and you gain 1 life.

## Hardened Academic
{R}{W} — Creature — Bird Cleric — 2/1 — rare
Flying, haste
Discard a card: This creature gains lifelink until end of turn.
Whenever one or more cards leave your graveyard, put a +1/+1 counter on target creature you control.

## Dwynen, Gilt-Leaf Daen
{2}{G}{G} — Legendary Creature — Elf Warrior — 3/4 — uncommon
Reach (This creature can block creatures with flying.)
Other Elf creatures you control get +1/+1.
Whenever Dwynen attacks, you gain 1 life for each attacking Elf you control.

## Kor Aeronaut
{W}{W} — Creature — Kor Soldier — 2/2 — uncommon
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
Flying
When this creature enters, if it was kicked, target creature gains flying until end of turn.

## Phyrexian Altar
{3} — Artifact — rare
Sacrifice a creature: Add one mana of any color.

## Silverback Elder
{2}{G}{G}{G} — Creature — Ape Shaman — 5/7 — mythic
Whenever you cast a creature spell, choose one —
• Destroy target artifact or enchantment.
• Look at the top five cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
• You gain 4 life.

## Demonic Ruckus
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has menace and trample.
When this Aura is put into a graveyard from the battlefield, draw a card.
Plot {R} (You may pay {R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Bloodcurdler
{1}{B} — Creature — Horror — 1/1 — rare
Flying
At the beginning of your upkeep, mill a card.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has "At the beginning of your end step, exile two cards from your graveyard."

## Summon: Yojimbo
{3}{W} — Enchantment Creature — Saga Samurai — 5/5 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Exile target artifact, enchantment, or tapped creature an opponent controls.
II, III — Until your next turn, creatures can't attack you unless their controller pays {2} for each of those creatures.
IV — Create X Treasure tokens, where X is the number of opponents who control a creature with power 4 or greater.
Vigilance

## Manor Gargoyle
{5} — Artifact Creature — Gargoyle — 4/4 — rare
Defender
This creature has indestructible as long as it has defender.
{1}: Until end of turn, this creature loses defender and gains flying.

## Searing Blood
{R}{R} — Instant — uncommon
Searing Blood deals 2 damage to target creature. When that creature dies this turn, Searing Blood deals 3 damage to the creature's controller.

## War Tax
{2}{U} — Enchantment — uncommon
{X}{U}: This turn, creatures can't attack unless their controller pays {X} for each attacking creature they control.

## Seeker of Skybreak
{1}{G} — Creature — Elf — 2/1 — common
{T}: Untap target creature.

## Shining Shoal
{X}{W}{W} — Instant — Arcane — rare
You may exile a white card with mana value X from your hand rather than pay this spell's mana cost.
The next X damage that a source of your choice would deal to you and/or creatures you control this turn is dealt to any target instead.

## Pursued Whale
{5}{U}{U} — Creature — Whale — 8/8 — rare
When this creature enters, each opponent creates a 1/1 red Pirate creature token with "This token can't block" and "Creatures you control attack each combat if able."
Spells your opponents cast that target this creature cost {3} more to cast.

## Taunting Challenge
{1}{G}{G} — Sorcery — rare
All creatures able to block target creature this turn do so.

## Grozoth
{6}{U}{U}{U} — Creature — Leviathan — 9/9 — rare
Defender (This creature can't attack.)
When this creature enters, you may search your library for any number of cards that have mana value 9, reveal them, put them into your hand, then shuffle.
{4}: This creature loses defender until end of turn.
Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Sai, Master Thopterist
{2}{U} — Legendary Creature — Human Artificer — 1/4 — rare
Whenever you cast an artifact spell, create a 1/1 colorless Thopter artifact creature token with flying.
{1}{U}, Sacrifice two artifacts: Draw a card.

## Thirst
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
At the beginning of your upkeep, sacrifice this Aura unless you pay {U}.

## Untamed Wilds
{2}{G} — Sorcery — uncommon
Search your library for a basic land card, put that card onto the battlefield, then shuffle.

## Setessan Battle Priest
{1}{W} — Creature — Human Cleric — 1/3 — common
Heroic — Whenever you cast a spell that targets this creature, you gain 2 life.

## Keen Buccaneer
{2}{U} — Creature — Octopus Pirate — 2/3 — common
Vigilance
Exhaust — {1}{U}: Draw a card, then discard a card. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

## Blight Rot
{2}{B} — Instant — common
Put four -1/-1 counters on target creature.

## Gather Specimens
{3}{U}{U}{U} — Instant — rare
If a creature would enter the battlefield under an opponent's control this turn, it enters under your control instead.

## Rile
{R} — Sorcery — common
Rile deals 1 damage to target creature you control. That creature gains trample until end of turn.
Draw a card.

## Sweettooth Witch
{2}{B} — Creature — Human Warlock — 3/2 — common
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}, Sacrifice a Food: Target player loses 2 life.

## Unnatural Hunger
{3}{B}{B} — Enchantment — Aura — rare
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, this Aura deals damage equal to that creature's power to that player unless they sacrifice another creature of their choice.

## Rakdos Locket
{3} — Artifact — common
{T}: Add {B} or {R}.
{B/R}{B/R}{B/R}{B/R}, {T}, Sacrifice this artifact: Draw two cards.

## Lofty Dreams
{3}{U}{U} — Enchantment — Aura — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +2/+2 and has flying.

## Sacred White Deer
{1}{G} — Creature — Elk — 2/2 — uncommon
{3}{G}, {T}: You gain 4 life. Activate only if you control a Yanggu planeswalker.

## Mausoleum Guard
{3}{W} — Creature — Human Scout — 2/2 — uncommon
When this creature dies, create two 1/1 white Spirit creature tokens with flying.

## Fevered Visions
{1}{U}{R} — Enchantment — rare
At the beginning of each player's end step, that player draws a card. If the player is your opponent and has four or more cards in hand, this enchantment deals 2 damage to that player.

## Fiery Gambit
{2}{R} — Sorcery — rare
Flip a coin until you lose a flip or choose to stop flipping. If you lose a flip, Fiery Gambit has no effect. If you win one or more flips, Fiery Gambit deals 3 damage to target creature. If you win two or more flips, Fiery Gambit deals 6 damage to each opponent. If you win three or more flips, draw nine cards and untap all lands you control.

## All-Seeing Arbiter
{4}{U}{U} — Creature — Avatar — 5/4 — mythic
Flying
Whenever this creature enters or attacks, draw two cards, then discard a card.
Whenever you discard a card, target creature an opponent controls gets -X/-0 until your next turn, where X is the number of different mana values among cards in your graveyard.

## Wakedancer
{2}{B} — Creature — Human Shaman — 2/2 — common
Morbid — When this creature enters, if a creature died this turn, create a 2/2 black Zombie creature token.

## Impeccable Timing
{1}{W} — Instant — common
Impeccable Timing deals 3 damage to target attacking or blocking creature.

## Tetsuko Umezawa, Fugitive
{1}{U} — Legendary Creature — Human Rogue — 1/3 — uncommon
Creatures you control with power or toughness 1 or less can't be blocked.

## Riddleform
{1}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may have this enchantment become a 3/3 Sphinx creature with flying in addition to its other types until end of turn.
{2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ashcoat of the Shadow Swarm
{3}{B} — Legendary Creature — Rat Warlock — 3/4 — mythic
Whenever Ashcoat attacks or blocks, other Rats you control get +X/+X until end of turn, where X is the number of Rats you control.
At the beginning of your end step, you may mill four cards. If you do, return up to two Rat creature cards from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

## Kavaron Harrier
{R} — Artifact Creature — Robot Soldier — 2/1 — uncommon
Whenever this creature attacks, you may pay {2}. If you do, create a 2/2 colorless Robot artifact creature token that's tapped and attacking. Sacrifice that token at end of combat.

## Feral Incarnation
{8}{G} — Sorcery — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Create three 3/3 green Beast creature tokens.

## Radioactive Man
{4}{B} — Legendary Creature — Human Scientist Villain — 3/5 — uncommon
Deathtouch
Whenever Radioactive Man deals combat damage to a player, that player loses half their life, rounded up.

## Coordinated Charge
{4}{W} — Instant — common
Creatures you control get +2/+1 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Phyrexian Prowler
{3}{B} — Creature — Phyrexian Zombie Mercenary — 3/3 — uncommon
Fading 3 (This creature enters with three fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this creature: This creature gets +1/+1 until end of turn.

## Scriv, the Obligator
{2}{W}{B} — Legendary Creature — Inkling Bird — 2/3 — mythic
Flying, deathtouch
Whenever Scriv enters or attacks, create a white Aura enchantment token named Contract attached to target creature an opponent controls. The token has enchant creature and "Whenever enchanted creature attacks, it gets +2/+0 until end of turn if it's attacking one of your opponents. Otherwise, its controller loses 2 life."

## Decimate
{2}{R}{G} — Sorcery — rare
Destroy target artifact, target creature, target enchantment, and target land. (You can't cast this spell unless you have legal choices for all its targets.)

## Trickster's Elk
{2}{G} — Enchantment Creature — Elk — 3/3 — uncommon
Bestow {1}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature loses all abilities and is a green Elk creature with base power and toughness 3/3.

## Eerie Interlude
{2}{W} — Instant — rare
Exile any number of target creatures you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Fire Nation Archers
{3}{R} — Creature — Human Archer — 3/4 — rare
Reach (This creature can block creatures with flying.)
{5}: This creature deals 2 damage to each opponent. Create a 2/2 red Soldier creature token.

## Hideous Visage
{2}{B} — Sorcery — common
Creatures you control gain intimidate until end of turn. (Each of those creatures can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Mox Jasper
{0} — Legendary Artifact — mythic
{T}: Add one mana of any color. Activate only if you control a Dragon.

## Theoretical Necromancer
{2}{B} — Creature — Vampire Warlock — 4/1 — common
{3}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

## Lost in the Spirit World
{2}{U} — Sorcery — uncommon
Return up to one target creature to its owner's hand. Create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."

## Erebos, God of the Dead
{3}{B} — Legendary Enchantment Creature — God — 5/7 — mythic
Indestructible
As long as your devotion to black is less than five, Erebos isn't a creature. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
Your opponents can't gain life.
{1}{B}, Pay 2 life: Draw a card.

## Ureni of the Unwritten
{4}{G}{U}{R} — Legendary Creature — Spirit Dragon — 7/7 — mythic
Flying, trample
Whenever Ureni enters or attacks, look at the top eight cards of your library. You may put a Dragon creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Aquamorph Entity
{2}{U}{U} — Creature — Shapeshifter — */* — common
As this creature enters or is turned face up, it becomes your choice of 5/1 or 1/5.
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Magmaroth
{3}{R} — Creature — Elemental — 5/5 — uncommon
At the beginning of your upkeep, put a -1/-1 counter on this creature.
Whenever you cast a noncreature spell, remove a -1/-1 counter from this creature.

## Dune-Brood Nephilim
{B}{R}{G}{W} — Creature — Nephilim — 3/3 — rare
Whenever this creature deals combat damage to a player, create a 1/1 colorless Sand creature token for each land you control.

## Loot, Exuberant Explorer
{2}{G} — Legendary Creature — Beast Noble — 1/4 — rare
You may play an additional land on each of your turns.
{4}{G}{G}, {T}: Look at the top six cards of your library. You may reveal a creature card with mana value less than or equal to the number of lands you control from among them and put it onto the battlefield. Put the rest on the bottom in a random order.

## Loki, the Deceiver
{1}{U}{B}{R} — Legendary Creature — God Sorcerer Villain — 4/4 — mythic
Whenever Loki attacks, create a tapped and attacking token that's a copy of another target Villain you control, except it isn't legendary and it's an Illusion in addition to its other types. Sacrifice that token at the beginning of the next end step.
Whenever one or more Villains you control deal combat damage to a player, draw a card.

## Blinding Beam
{2}{W} — Instant — common
Choose one —
• Tap two target creatures.
• Creatures don't untap during target player's next untap step.
Entwine {1} (Choose both if you pay the entwine cost.)

## Meanders Guide
{2}{W} — Creature — Merfolk Scout — 3/2 — uncommon
Whenever this creature attacks, you may tap another untapped Merfolk you control. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Dramatic Entrance
{3}{G}{G} — Instant — rare
You may put a green creature card from your hand onto the battlefield.

## Flitterwing Nuisance
{U} — Creature — Faerie Rogue — 2/2 — rare
Flying
This creature enters with a -1/-1 counter on it.
{2}{U}, Remove a counter from this creature: Whenever a creature you control deals combat damage to a player or planeswalker this turn, draw a card.

## Enhanced Surveillance
{1}{U} — Enchantment — uncommon
You may look at an additional two cards each time you surveil.
Exile this enchantment: Shuffle your graveyard into your library.

## Web Up
{2}{W} — Enchantment — common
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Karplusan Wolverine
{R} — Snow Creature — Wolverine Beast — 1/1 — common
Whenever this creature becomes blocked, you may have it deal 1 damage to any target.

## Deep-Sea Kraken
{7}{U}{U}{U} — Creature — Kraken — 6/6 — rare
This creature can't be blocked.
Suspend 9—{2}{U} (Rather than cast this card from your hand, you may pay {2}{U} and exile it with nine time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever an opponent casts a spell, if this card is suspended, remove a time counter from it.

## Skymarcher Aspirant
{W} — Creature — Vampire Soldier — 2/1 — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
This creature has flying as long as you have the city's blessing.

## Cartouche of Knowledge
{1}{U} — Enchantment — Aura Cartouche — common
Enchant creature you control
When this Aura enters, draw a card.
Enchanted creature gets +1/+1 and has flying.

## Crypt Creeper
{1}{B} — Creature — Zombie — 2/1 — common
Sacrifice this creature: Exile target card from a graveyard.

## Impending Disaster
{1}{R} — Enchantment — rare
At the beginning of your upkeep, if there are seven or more lands on the battlefield, sacrifice this enchantment and destroy all lands.

## The Ghoul, Gunslinger
{1}{B}{B} — Legendary Creature — Zombie Mutant Rogue — 2/3 — mythic
First strike
Whenever The Ghoul or another nontoken Zombie or Mutant you control dies, target player gets two rad counters. If that player is you, create a Treasure token.

## Spore Swarm
{3}{G} — Instant — uncommon
Create three 1/1 green Saproling creature tokens.

## Ultron Drone
{3} — Artifact Creature — Robot Villain — 2/3 — common
Power-up — {6}: Put two +1/+1 counters on this creature and create a 2/2 colorless Robot Villain artifact creature token. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Scaled Nurturer
{1}{G} — Creature — Dragon Druid — 0/2 — common
{T}: Add {G}. When you spend this mana to cast a Dragon creature spell, you gain 2 life.

## Wing Splicer
{3}{U} — Creature — Phyrexian Human Artificer — 1/1 — uncommon
When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
Golem creatures you control have flying.

## Fraying Omnipotence
{3}{B}{B} — Sorcery — rare
Each player loses half their life, then discards half the cards in their hand, then sacrifices half the creatures they control of their choice. Round up each time.

## Raven Clan War-Axe
{1}{R}{W} — Artifact — Equipment — rare
When this Equipment enters, you may search your library and/or graveyard for a card named Eivor, Battle-Ready, reveal it, and put it into your hand. If you search your library this way, shuffle.
Equipped creature gets +2/+0 and has trample.
Equip {2}

## Metallurgic Summonings
{3}{U}{U} — Enchantment — mythic
Whenever you cast an instant or sorcery spell, create an X/X colorless Construct artifact creature token, where X is that spell's mana value.
{3}{U}{U}, Exile this enchantment: Return all instant and sorcery cards from your graveyard to your hand. Activate only if you control six or more artifacts.

## Territorial Hammerskull
{2}{W} — Creature — Dinosaur — 2/3 — common
Whenever this creature attacks, tap target creature an opponent controls.

## Urza, Powerstone Prodigy
{2}{U} — Legendary Creature — Human Artificer — 1/3 — uncommon
Vigilance
{1}, {T}: Draw a card, then discard a card.
Whenever you discard one or more artifact cards, create a tapped Powerstone token. This ability triggers only once each turn. (The token is an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Poultice Sliver
{2}{W} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{2}, {T}: Regenerate target Sliver." (The next time that Sliver would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Perils of the Past
{1}{R} — Instant — common
Choose one —
• Use the Relic — Target creature gets +3/+2 until end of turn.
• Destroy the Relic — Destroy target artifact.

## The Scarlet Witch
{2}{R} — Legendary Creature — Mutant Warlock Hero — 2/3 — rare
Instant and sorcery spells you cast with mana value 4 or greater cost {X} less to cast, where X is The Scarlet Witch's power.

## Branching Bolt
{1}{R}{G} — Instant — common
Choose one or both —
• Branching Bolt deals 3 damage to target creature with flying.
• Branching Bolt deals 3 damage to target creature without flying.

## Bane Alley Broker
{1}{U}{B} — Creature — Human Rogue — 0/3 — uncommon
{T}: Draw a card, then exile a card from your hand face down.
You may look at cards exiled with this creature.
{U}{B}, {T}: Return a card exiled with this creature to its owner's hand.

## Naktamun Lorespinner // Wheel of Fortune
{2}{R} // {2}{R} — Creature — Jackal Wizard // Sorcery — 3/3 — rare
At the beginning of your upkeep, if a player has one or fewer cards in hand, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each player discards their hand, then draws seven cards.

## Duelist's Flame
{X}{R}{R} — Instant — rare
Until end of turn, target blocked creature you control gets +X/+0 and gains trample and "Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Exile up to one nonland card from among them and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost."

## Grey Host Reinforcements
{3}{W} — Creature — Spirit Soldier — 1/1 — rare
Flying, ward {3}
When this creature enters, exile target player's graveyard. Put a number of +1/+1 counters on this creature equal to the number of creature cards exiled this way.

## Defend the Campus
{3}{W} — Instant — common
Choose one —
• Creatures you control get +1/+1 until end of turn.
• Destroy target creature with power 4 or greater.

## Gunner Conscript
{1}{G} — Creature — Human Mercenary — 2/2 — uncommon
Trample
This creature gets +1/+1 for each Aura and Equipment attached to it.
When this creature dies, if it was enchanted, create a Junk token.
When this creature dies, if it was equipped, create a Junk token.

## Archnemesis
{1}{U}{B} — Enchantment — Aura — rare
Enchant opponent
Whenever you attack enchanted player, that player loses 2 life. You draw a card and gain 2 life.
Whenever a player attacks you, you may attach this Aura to that player.

## Deep Goblin Skulltaker
{2}{B} — Creature — Goblin Warrior — 2/2 — common
Menace
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)

## Drelnoch
{4}{U} — Creature — Yeti Mutant — 3/3 — common
Whenever this creature becomes blocked, you may draw two cards.

## Fanatical Strength
{1}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn.

## Forcemage Advocate
{1}{G} — Creature — Centaur Shaman — 2/1 — uncommon
{T}: Return target card from an opponent's graveyard to their hand. Put a +1/+1 counter on target creature.

## Eternal Warrior
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has vigilance.

## Rootwater Shaman
{2}{U} — Creature — Merfolk Shaman — 2/2 — rare
You may cast Aura spells with enchant creature as though they had flash.

## Pugnacious Hammerskull
{2}{G} — Creature — Dinosaur — 6/6 — rare
Whenever this creature attacks while you don't control another Dinosaur, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Thought Collapse
{1}{U}{U} — Instant — common
Counter target spell. Its controller mills three cards.

## Ordruun Mentor
{2}{R/W} — Creature — Minotaur Soldier — 3/2 — uncommon
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever you attack a player, target creature that's attacking that player gains first strike until end of turn.

## Foray of Orcs
{3}{R} — Sorcery — uncommon
Amass Orcs 2. When you do, Foray of Orcs deals X damage to target creature an opponent controls, where X is the amassed Army's power. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Falco Spara, Pactweaver
{1}{G}{W}{U} — Legendary Creature — Bird Demon — 3/3 — mythic
Flying, trample
Falco Spara enters with a shield counter on it.
You may look at the top card of your library any time.
You may cast spells from the top of your library by removing a counter from a creature you control in addition to paying their other costs.

## Olivia's Midnight Ambush
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. If it's night, that creature gets -13/-13 until end of turn instead.
