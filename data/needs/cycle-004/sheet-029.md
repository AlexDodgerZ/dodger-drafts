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

## Capricious Sliver
{3}{R} — Creature — Sliver — 3/3 — rare
Sliver creatures you control have "Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn."

## Hundred-Battle Veteran
{3}{B} — Creature — Zombie Warrior — 4/2 — uncommon
As long as there are three or more different kinds of counters among creatures you control, this creature gets +2/+4.
You may cast this card from your graveyard. If you do, it enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Murasa Behemoth
{4}{G}{G} — Creature — Beast — 5/5 — common
Trample
This creature gets +3/+3 as long as there is a land card in your graveyard.

## Teferi, Timeless Voyager
{4}{U}{U} — Legendary Planeswalker — Teferi — mythic
+1: Draw a card.
−3: Put target creature on top of its owner's library.
−8: Each creature target opponent controls phases out. Until the end of your next turn, they can't phase in. (Treat them and anything attached to them as though they don't exist.)

## Quandrix Cultivator
{1}{G}{G/U}{U} — Creature — Turtle Druid — 3/4 — uncommon
When this creature enters, you may search your library for a basic Forest or Island card, put it onto the battlefield, then shuffle.

## Disciplined Duelist
{G}{W}{U} — Creature — Human Citizen — 2/1 — uncommon
Double strike
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Fanatical Offering
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Drowner of Secrets
{2}{U} — Creature — Merfolk Wizard — 1/3 — uncommon
Tap an untapped Merfolk you control: Target player mills a card.

## Sky Cycle
{4}{R} — Artifact — Vehicle — 4/3 — uncommon
Flying
When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Black Dragon
{5}{B}{B} — Creature — Dragon — 4/4 — uncommon
Flying
Acid Breath — When this creature enters, target creature an opponent controls gets -3/-3 until end of turn.

## Warded Battlements
{2}{W} — Creature — Wall — 0/3 — common
Defender (This creature can't attack.)
Attacking creatures you control get +1/+0.

## Aurora Awakener
{6}{G} — Creature — Giant Druid — 7/7 — mythic
Trample
Vivid — When this creature enters, reveal cards from the top of your library until you reveal X permanent cards, where X is the number of colors among permanents you control. Put any number of those permanent cards onto the battlefield, then put the rest of the revealed cards on the bottom of your library in a random order.

## Gravity Negator
{3}{U} — Creature — Eldrazi Drone — 2/3 — common
Devoid (This card has no color.)
Flying
Whenever this creature attacks, you may pay {C}. If you do, another target creature gains flying until end of turn. ({C} represents colorless mana.)

## Raffine's Informant
{1}{W} — Creature — Human Wizard — 2/1 — common
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Elenda, Saint of Dusk
{2}{W}{B} — Legendary Creature — Vampire Knight — 4/4 — rare
Lifelink, hexproof from instants
As long as your life total is greater than your starting life total, Elenda gets +1/+1 and has menace. Elenda gets an additional +5/+5 as long as your life total is at least 10 greater than your starting life total.

## Capture of Jingzhou
{3}{U}{U} — Sorcery — mythic
Take an extra turn after this one.

## Reviving Melody
{2}{G} — Sorcery — uncommon
Choose one or both —
• Return target creature card from your graveyard to your hand.
• Return target enchantment card from your graveyard to your hand.

## Aegis Sculptor
{3}{U} — Creature — Bird Wizard — 2/3 — uncommon
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
At the beginning of your upkeep, you may exile two cards from your graveyard. If you do, put a +1/+1 counter on this creature.

## Chord of Calling
{X}{G}{G}{G} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.

## Moonbow Illusionist
{2}{U} — Creature — Moonfolk Wizard — 2/1 — common
Flying
{2}, Return a land you control to its owner's hand: Target land becomes the basic land type of your choice until end of turn.

## Bleak Coven Vampires
{3}{B}{B} — Creature — Vampire Warrior — 4/3 — common
Metalcraft — When this creature enters, if you control three or more artifacts, target player loses 4 life and you gain 4 life.

## Piety Charm
{W} — Instant — common
Choose one —
• Destroy target Aura attached to a creature.
• Target Soldier creature gets +2/+2 until end of turn.
• Creatures you control gain vigilance until end of turn.

## Tinybones, Trinket Thief
{1}{B} — Legendary Creature — Skeleton Rogue — 1/2 — mythic
At the beginning of each end step, if an opponent discarded a card this turn, you draw a card and you lose 1 life.
{4}{B}{B}: Each opponent with no cards in hand loses 10 life.

## Twin Bolt
{1}{R} — Instant — common
Twin Bolt deals 2 damage divided as you choose among one or two targets.

## Sea Snidd
{4}{U} — Creature — Beast — 3/3 — common
{T}: Target land becomes the basic land type of your choice until end of turn.

## Arcane Heist
{2}{U}{U} — Sorcery — rare
You may cast target instant or sorcery card from an opponent's graveyard without paying its mana cost. If that spell would be put into their graveyard, exile it instead.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Swirling Torrent
{5}{U} — Sorcery — uncommon
Choose one or both —
• Put target creature on top of its owner's library.
• Return target creature to its owner's hand.

## Dreadmaw's Ire
{R} — Instant — uncommon
Until end of turn, target attacking creature gets +2/+2 and gains trample and "Whenever this creature deals combat damage to a player, destroy target artifact that player controls."

## Prohibit
{1}{U} — Instant — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Counter target spell if its mana value is 2 or less. If this spell was kicked, counter that spell if its mana value is 4 or less instead.

## Bond of Revival
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. It gains haste until your next turn.

## Deepfire Elemental
{4}{B}{R} — Creature — Elemental — 4/4 — uncommon
{X}{X}{1}: Destroy target artifact or creature with mana value X.

## Blood Sun
{2}{R} — Enchantment — rare
When this enchantment enters, draw a card.
All lands lose all abilities except mana abilities.

## Leonin Den-Guard
{1}{W} — Creature — Cat Soldier — 1/3 — common
As long as this creature is equipped, it gets +1/+1 and has vigilance.

## Defiler of Vigor
{3}{G}{G} — Creature — Phyrexian Wurm — 6/6 — rare
Trample
As an additional cost to cast green permanent spells, you may pay 2 life. Those spells cost {G} less to cast if you paid life this way. This effect reduces only the amount of green mana you pay.
Whenever you cast a green permanent spell, put a +1/+1 counter on each creature you control.

## Bloodwater Entity
{1}{U}{R} — Creature — Elemental — 2/2 — common
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, you may put target instant or sorcery card from your graveyard on top of your library.

## Geth's Grimoire
{4} — Artifact — Book — uncommon
Whenever an opponent discards a card, you may draw a card.

## Zahur, Glory's Past
{W}{B} — Legendary Creature — Zombie Cat Warrior — 3/2 — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Sacrifice another creature: Surveil 1. Activate only once each turn.
Max speed — Whenever a nontoken creature you control dies, create a tapped 2/2 black Zombie creature token.

## Pelakka Predation // Pelakka Caverns
{2}{B} — Sorcery // Land — uncommon
Target opponent reveals their hand. You choose a card from it with mana value 3 or greater. That player discards that card. // This land enters tapped.
{T}: Add {B}.

## Yasharn, Implacable Earth
{2}{G}{W} — Legendary Creature — Elemental Boar — 4/4 — rare
When Yasharn enters, search your library for a basic Forest card and a basic Plains card, reveal those cards, put them into your hand, then shuffle.
Players can't pay life or sacrifice nonland permanents to cast spells or activate abilities.

## Blur Sliver
{2}{R} — Creature — Sliver — 2/2 — common
Sliver creatures you control have haste. (They can attack and {T} as soon as they come under your control.)

## Whipstitched Zombie
{1}{B} — Creature — Zombie — 2/2 — common
At the beginning of your upkeep, sacrifice this creature unless you pay {B}.

## Eidolon of Philosophy
{U} — Enchantment Creature — Spirit — 1/2 — common
{6}{U}, Sacrifice this creature: Draw three cards.

## Zero Point Ballad
{X}{B} — Sorcery — rare
Destroy all creatures with toughness X or less. You lose X life. If X is 6 or more, return a creature card put into a graveyard this way to the battlefield under your control.

## Gift of Estates
{1}{W} — Sorcery — uncommon
If an opponent controls more lands than you, search your library for up to three Plains cards, reveal them, put them into your hand, then shuffle.

## Fanatic of Rhonas
{1}{G} — Creature — Snake Druid — 1/4 — rare
{T}: Add {G}.
Ferocious — {T}: Add {G}{G}{G}{G}. Activate only if you control a creature with power 4 or greater.
Eternalize {2}{G}{G} ({2}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Druid with no mana cost. Eternalize only as a sorcery.)

## Lurking Predators
{4}{G}{G} — Enchantment — rare
Whenever an opponent casts a spell, reveal the top card of your library. If it's a creature card, put it onto the battlefield. Otherwise, you may put that card on the bottom of your library.

## Go-Shintai of Ancient Wars
{2}{R} — Legendary Enchantment Creature — Shrine — 2/2 — uncommon
First strike
At the beginning of your end step, you may pay {1}. When you do, Go-Shintai of Ancient Wars deals X damage to target player or planeswalker, where X is the number of Shrines you control.

## Hauntwoods Shrieker
{1}{G}{G} — Creature — Beast Mutant — 3/3 — mythic
Whenever this creature attacks, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
{1}{G}: Reveal target face-down permanent. If it's a creature card, you may turn it face up.

## Molimo, Maro-Sorcerer
{4}{G}{G}{G} — Legendary Creature — Elemental Sorcerer — */* — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Molimo's power and toughness are each equal to the number of lands you control.

## Western Paladin
{2}{B}{B} — Creature — Phyrexian Zombie Knight — 3/3 — rare
{B}{B}, {T}: Destroy target white creature.

## Stone Rain
{2}{R} — Sorcery — common
Destroy target land.

## The Apprentice's Folly
{2}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Choose target nontoken creature you control that doesn't have the same name as a token you control. Create a token that's a copy of it, except it isn't legendary, is a Reflection in addition to its other types, and has haste.
III — Sacrifice all Reflections you control.

## Lothlórien Lookout
{1}{G} — Creature — Elf Scout — 1/3 — common
Whenever this creature attacks, scry 1.

## Urza's Workshop
(no cost) — Land — Urza's — rare
{T}: Add {C}.
Metalcraft — {T}: Add {C} for each Urza's land you control. Activate only if you control three or more artifacts.

## Paradise Plume
{4} — Artifact — uncommon
As this artifact enters, choose a color.
Whenever a player casts a spell of the chosen color, you may gain 1 life.
{T}: Add one mana of the chosen color.

## Wee Dragonauts
{1}{U}{R} — Creature — Faerie Wizard — 1/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Pain Kami
{2}{R} — Creature — Spirit — 2/2 — uncommon
{X}{R}, Sacrifice this creature: It deals X damage to target creature.

## Witch's Vengeance
{1}{B}{B} — Sorcery — rare
Creatures of the creature type of your choice get -3/-3 until end of turn.

## Parasitic Grasp
{1}{B} — Instant — uncommon
Cleave {1}{B}{B} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Parasitic Grasp deals 3 damage to target [Human] creature. You gain 3 life.

## Séance Board
{2} — Artifact — rare
Morbid — At the beginning of each end step, if a creature died this turn, put a soul counter on this artifact.
{T}: Add X mana of any one color, where X is the number of soul counters on this artifact. Spend this mana only to cast instant, sorcery, Demon, and Spirit spells.

## Triton Fortune Hunter
{2}{U} — Creature — Merfolk Soldier — 2/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, draw a card.

## Iroh's Demonstration
{1}{R} — Sorcery — Lesson — uncommon
Choose one —
• Iroh's Demonstration deals 1 damage to each creature your opponents control.
• Iroh's Demonstration deals 4 damage to target creature.

## Festering Goblin
{B} — Creature — Zombie Goblin — 1/1 — common
When this creature dies, target creature gets -1/-1 until end of turn.

## Rishkar, Peema Renegade
{2}{G} — Legendary Creature — Elf Druid — 2/2 — rare
When Rishkar enters, put a +1/+1 counter on each of up to two target creatures.
Each creature you control with a counter on it has "{T}: Add {G}."

## Traumatic Revelation
{1}{B} — Sorcery — common
Target opponent reveals their hand. You may choose a creature or battle card from it. If you do, that player discards that card. If you don't, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Courtly Provocateur
{2}{U} — Creature — Human Wizard — 1/1 — uncommon
{T}: Target creature attacks this turn if able.
{T}: Target creature blocks this turn if able.

## Selfless Samurai
{1}{W} — Creature — Fox Samurai — 2/2 — uncommon
Whenever a Samurai or Warrior you control attacks alone, it gains lifelink until end of turn.
Sacrifice this creature: Another target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Pariah's Shield
{5} — Artifact — Equipment — rare
All damage that would be dealt to you is dealt to equipped creature instead.
Equip {3}

## Sphinx of Enlightenment
{4}{U}{U} — Creature — Sphinx — 5/5 — mythic
Flying
When this creature enters, target opponent draws a card and you draw three cards.

## Sprouting Renewal
{2}{G} — Sorcery — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose one —
• Create a 2/2 green and white Elf Knight creature token with vigilance.
• Destroy target artifact or enchantment.

## Godtoucher
{3}{G} — Creature — Elf Cleric — 2/2 — common
{1}{W}, {T}: Prevent all damage that would be dealt to target creature with power 5 or greater this turn.

## Spring Splasher
{1}{U} — Creature — Frog Beast — 2/1 — common
Whenever this creature attacks, target creature defending player controls gets -3/-0 until end of turn.

## Pugnacious Pugilist
{3}{R}{R} — Creature — Ogre Warrior — 4/4 — uncommon
Whenever this creature attacks, create a tapped and attacking 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
Blitz {3}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Savra, Queen of the Golgari
{2}{B}{G} — Legendary Creature — Elf Shaman — 2/2 — rare
Whenever you sacrifice a black creature, you may pay 2 life. If you do, each other player sacrifices a creature of their choice.
Whenever you sacrifice a green creature, you may gain 2 life.

## Reparations
{1}{W}{U} — Enchantment — rare
Whenever an opponent casts a spell that targets you or a creature you control, you may draw a card.

## Cunning Bandit // Azamuki, Treachery Incarnate
{1}{R}{R} — Creature — Human Warrior // Legendary Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Remove a ki counter from Azamuki: Gain control of target creature until end of turn.

## Liberated Livestock
{5}{W} — Creature — Cat Bird Ox — 4/6 — rare
When this creature dies, create a 1/1 white Cat creature token with lifelink, a 1/1 white Bird creature token with flying, and a 2/4 white Ox creature token. For each of those tokens, you may put an Aura card from your hand and/or graveyard onto the battlefield attached to it.

## Herald of Eternal Dawn
{4}{W}{W}{W} — Creature — Angel — 6/6 — mythic
Flash (You may cast this spell any time you could cast an instant.)
Flying
You can't lose the game and your opponents can't win the game.

## Tesak, Judith's Hellhound
{3}{R} — Legendary Creature — Elemental Dog — 3/3 — rare
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
Other Dogs you control have unleash.
Creatures you control with counters on them have haste.
Whenever Tesak attacks, add {R} for each attacking creature.

## Kenrith, the Returned King
{4}{W} — Legendary Creature — Human Noble — 5/5 — mythic
{R}: All creatures gain trample and haste until end of turn.
{1}{G}: Put a +1/+1 counter on target creature.
{2}{W}: Target player gains 5 life.
{3}{U}: Target player draws a card.
{4}{B}: Put target creature card from a graveyard onto the battlefield under its owner's control.

## Terrific Team-Up
{3}{G} — Instant — uncommon
This spell costs {2} less to cast if you control a permanent with mana value 4 or greater.
One or two target creatures you control each get +1/+0 until end of turn. They each deal damage equal to their power to target creature an opponent controls.

## Skeletal Scrying
{X}{B} — Instant — uncommon
As an additional cost to cast this spell, exile X cards from your graveyard.
You draw X cards and you lose X life.

## Mire's Malice
{3}{B} — Sorcery — common
Target opponent discards two cards.
Awaken 3—{5}{B} (If you cast this spell for {5}{B}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Warp Core
{2} — Artifact — common
When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{1}, {T}: Put two charge counters on target Spacecraft. Activate only as a sorcery.

## Skulking Knight
{2}{B} — Creature — Zombie Knight — 3/3 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
When this creature becomes the target of a spell or ability, sacrifice it.

## Agent of Erebos
{3}{B} — Enchantment Creature — Zombie — 2/2 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, exile target player's graveyard.

## Excoriate
{3}{W} — Sorcery — common
Exile target tapped creature.

## Heroic Intervention
{1}{G} — Instant — rare
Permanents you control gain hexproof and indestructible until end of turn.

## Raven of Fell Omens
{1}{B} — Creature — Bird — 1/2 — common
Flying
Whenever you commit a crime, each opponent loses 1 life and you gain 1 life. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## The Death of Gwen Stacy
{2}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target creature.
II — Each player may discard a card. Each player who doesn't loses 3 life.
III — Exile any number of target players' graveyards.

## Marneus Calgar
{2}{W}{U}{B} — Legendary Creature — Astartes Warrior — 3/5 — mythic
Double strike
Master Tactician — Whenever one or more tokens you control enter, draw a card.
Chapter Master — {6}: Create two 2/2 white Astartes Warrior creature tokens with vigilance.

## Rite of Undoing
{4}{U} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Return target nonland permanent you control and target nonland permanent you don't control to their owners' hands.

## Photon, Mighty Marvel
{3}{R} — Legendary Creature — Human Hero — 2/4 — rare
Flying
Whenever Photon deals combat damage to a player, add that much mana of any one color. Until end of turn, you don't lose this mana as steps and phases end.

## Green Sun's Twilight
{X}{G} — Sorcery — rare
Reveal the top X plus one cards of your library. Choose a creature card and/or a land card from among them. Put those cards into your hand and the rest on the bottom of your library in a random order. If X is 5 or more, instead put the chosen cards onto the battlefield or into your hand and the rest on the bottom of your library in a random order.

## Psychic Rebuttal
{1}{U} — Instant — uncommon
Counter target instant or sorcery spell that targets you.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may copy the spell countered this way. You may choose new targets for the copy.

## Oakhame Ranger // Bring Back
{G/W}{G/W}{G/W}{G/W} // {G/W}{G/W}{G/W}{G/W} — Creature — Elf Knight Ranger // Sorcery — Adventure — 2/2 — uncommon
{T}: Creatures you control get +1/+1 until end of turn. // Create two 1/1 white Human creature tokens. (Then exile this card. You may cast the creature later from exile.)

## Trapped in the Tower
{1}{W} — Enchantment — Aura — common
Enchant creature without flying
Enchanted creature can't attack or block, and its activated abilities can't be activated.

## Puppet Master
{U}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
When enchanted creature dies, return that card to its owner's hand. If that card is returned to its owner's hand this way, you may pay {U}{U}{U}. If you do, return this card to its owner's hand.

## Allosaurus Shepherd
{G} — Creature — Elf Shaman — 1/1 — mythic
This spell can't be countered.
Green spells you control can't be countered.
{4}{G}{G}: Until end of turn, each Elf creature you control has base power and toughness 5/5 and becomes a Dinosaur in addition to its other creature types.

## Eriette of the Charmed Apple
{1}{W}{B} — Legendary Creature — Human Warlock — 2/4 — mythic
Each creature that's enchanted by an Aura you control can't attack you or planeswalkers you control.
At the beginning of your end step, each opponent loses X life and you gain X life, where X is the number of Auras you control.

## Reaping Willow
{1}{W/B}{W/B}{W/B} — Creature — Treefolk Cleric — 3/6 — uncommon
Lifelink
This creature enters with two -1/-1 counters on it.
{1}{W/B}, Remove two counters from this creature: Return target creature card with mana value 3 or less from your graveyard to the battlefield. Activate only as a sorcery.

## Skophos Maze-Warden
{3}{R} — Creature — Minotaur Warrior — 3/4 — uncommon
{1}: This creature gets +1/-1 until end of turn.
Whenever another creature becomes the target of an ability of a land you control named Labyrinth of Skophos, you may have this creature fight that creature. (Each deals damage equal to its power to the other.)

## Quest for Ancient Secrets
{U} — Enchantment — uncommon
Whenever a card is put into your graveyard from anywhere, you may put a quest counter on this enchantment.
Remove five quest counters from this enchantment and sacrifice it: Target player shuffles their graveyard into their library.

## Grand Crescendo
{X}{W}{W} — Instant — rare
Create X 1/1 green and white Citizen creature tokens. Creatures you control gain indestructible until end of turn.

## Mirrorwood Treefolk
{3}{G} — Creature — Treefolk — 2/4 — uncommon
{2}{R}{W}: The next time damage would be dealt to this creature this turn, that damage is dealt to any target instead.

## Instill Furor
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "At the beginning of your end step, sacrifice this creature unless it attacked this turn."

## Stand Up for Yourself
{2}{W} — Instant — uncommon
Destroy target creature with power 3 or greater.

## Vial Smasher, Gleeful Grenadier
{B}{R} — Legendary Creature — Goblin Mercenary — 3/2 — uncommon
Whenever another outlaw you control enters, Vial Smasher deals 1 damage to target opponent. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Festercreep
{1}{B} — Creature — Elemental — 0/0 — common
This creature enters with a +1/+1 counter on it.
{1}{B}, Remove a +1/+1 counter from this creature: All other creatures get -1/-1 until end of turn.

## Elvish Regrower
{2}{G}{G} — Creature — Elf Druid — 4/3 — uncommon
When this creature enters, return target permanent card from your graveyard to your hand.

## Aura Fracture
{2}{W} — Enchantment — common
Sacrifice a land: Destroy target enchantment.

## Phyrexian Reclamation
{B} — Enchantment — uncommon
{1}{B}, Pay 2 life: Return target creature card from your graveyard to your hand.

## Mnemonic Deluge
{6}{U}{U}{U} — Sorcery — mythic
Exile target instant or sorcery card from a graveyard. Copy that card three times. You may cast the copies without paying their mana costs. Exile Mnemonic Deluge.

## Sylvan Anthem
{G}{G} — Enchantment — rare
Green creatures you control get +1/+1.
Whenever a green creature you control enters, scry 1.

## Urza, Chief Artificer
{3}{W}{U}{B} — Legendary Creature — Human Artificer — 4/5 — mythic
Affinity for artifact creatures (This spell costs {1} less to cast for each artifact creature you control.)
Artifact creatures you control have menace.
At the beginning of your end step, create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

## Nael, Avizoa Aeronaut
{2}{G}{U} — Legendary Creature — Elf Scout — 2/4 — uncommon
Flying
Domain — Whenever Nael deals combat damage to a player, look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to one of them on top of your library and the rest on the bottom in a random order. Then if there are five basic land types among lands you control, draw a card.

## Batterskull
{5} — Artifact — Equipment — mythic
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +4/+4 and has vigilance and lifelink.
{3}: Return this Equipment to its owner's hand.
Equip {5}

## Clammy Prowler
{3}{U} — Enchantment Creature — Horror — 2/5 — common
Whenever this creature attacks, another target attacking creature can't be blocked this turn.

## Earthbrawn
{1}{G} — Instant — common
Target creature gets +3/+3 until end of turn.
Reinforce 1—{1}{G} ({1}{G}, Discard this card: Put a +1/+1 counter on target creature.)

## Secure the Scene
{4}{W} — Sorcery — common
Exile target nonland permanent. Its controller creates a 1/1 white Soldier creature token.

## Miriam, Herd Whisperer
{G}{W} — Legendary Creature — Human Druid — 3/2 — uncommon
During your turn, Mounts and Vehicles you control have hexproof.
Whenever a Mount or Vehicle you control attacks, put a +1/+1 counter on it.

## Agent's Toolkit
{1}{G}{U} — Artifact — Clue — rare
This artifact enters with a +1/+1 counter, a flying counter, a deathtouch counter, and a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever a creature you control enters, you may move a counter from this artifact onto that creature.
{2}, Sacrifice this artifact: Draw a card.

## Akki Blizzard-Herder
{1}{R} — Creature — Goblin Shaman — 1/1 — common
When this creature dies, each player sacrifices a land of their choice.

## Dead Reckoning
{1}{B}{B} — Sorcery — common
You may put target creature card from your graveyard on top of your library. If you do, Dead Reckoning deals damage equal to that card's power to target creature.

## Squandered Resources
{B}{G} — Enchantment — rare
Sacrifice a land: Add one mana of any type the sacrificed land could produce.

## Rise of Extus
{4}{W/B}{W/B} — Sorcery — common
Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Breath of Darigaaz
{1}{R} — Sorcery — uncommon
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Breath of Darigaaz deals 1 damage to each creature without flying and each player. If this spell was kicked, it deals 4 damage to each creature without flying and each player instead.

## Wild Hunger
{2}{G} — Instant — uncommon
Target creature gets +3/+1 and gains trample until end of turn.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Lifecraft Engine
{3} — Artifact — Vehicle — 4/4 — rare
As this Vehicle enters, choose a creature type.
Vehicle creatures you control are the chosen creature type in addition to their other types.
Each creature you control of the chosen type other than this Vehicle gets +1/+1.
Crew 3

## Chatter of the Squirrel
{G} — Sorcery — common
Create a 1/1 green Squirrel creature token.
Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Ruthless Sniper
{B} — Creature — Human Archer — 1/2 — uncommon
Whenever you cycle or discard a card, you may pay {1}. If you do, put a -1/-1 counter on target creature.

## Bellowing Aegisaur
{5}{W} — Creature — Dinosaur — 3/5 — uncommon
Enrage — Whenever this creature is dealt damage, put a +1/+1 counter on each other creature you control.

## Kiora, the Rising Tide
{2}{U} — Legendary Creature — Merfolk Noble — 3/2 — rare
When Kiora enters, draw two cards, then discard two cards.
Threshold — Whenever Kiora attacks, if there are seven or more cards in your graveyard, you may create Scion of the Deep, a legendary 8/8 blue Octopus creature token.

## Winter Soldier, Bucky Barnes
{W} — Legendary Creature — Human Soldier Hero — 2/2 — common
Winter Soldier enters tapped.

## Stalking Tiger
{3}{G} — Creature — Cat — 3/3 — common
This creature can't be blocked by more than one creature.

## Dusk Legion Zealot
{1}{B} — Creature — Vampire Soldier — 1/1 — common
When this creature enters, you draw a card and you lose 1 life.

## The Heron Moon
(no cost) — Legendary Land — rare
{T}: Add {C}.
{1}, {T}: Exile the bottom card of target opponent's library.
Whenever one or more cards an opponent owns are put into exile, put a release counter on The Heron Moon. Then if it has thirteen or more release counters on it, sacrifice it and create a copy of Emrakul, the Promised End. Cast it without paying its mana cost.

## Sarkhan, Soul Aflame
{1}{U}{R} — Legendary Creature — Human Shaman — 2/4 — mythic
Dragon spells you cast cost {1} less to cast.
Whenever a Dragon you control enters, you may have Sarkhan become a copy of it until end of turn, except its name is Sarkhan, Soul Aflame and it's legendary in addition to its other types.

## Cloudreach Cavalry
{1}{W} — Creature — Human Soldier — 1/1 — uncommon
As long as you control a Bird, this creature gets +2/+2 and has flying.

## Tovolar, Dire Overlord // Tovolar, the Midnight Scourge
{1}{R}{G} — Legendary Creature — Human Werewolf // Legendary Creature — Werewolf — 3/3 — rare
Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
At the beginning of your upkeep, if you control three or more Wolves and/or Werewolves, it becomes night. Then transform any number of Human Werewolves you control.
Daybound // Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
{X}{R}{G}: Target Wolf or Werewolf you control gets +X/+0 and gains trample until end of turn.
Nightbound

## Murderous Compulsion
{1}{B} — Sorcery — common
Destroy target tapped creature.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Devoted Duelist
{1}{R} — Creature — Goblin Monk — 2/1 — common
Haste
Flurry — Whenever you cast your second spell each turn, this creature deals 1 damage to each opponent.

## Rin and Seri, Inseparabler
{R/G}{G/W} — Legendary Creature — Dog Cat Scientist — 3/2 — rare
All Cats you control are Dogs in addition to their other types.
All Dogs you control are Cats in addition to their other types.
Cats and Dogs you control have haste.

## Wrap in Flames
{3}{R} — Sorcery — common
Wrap in Flames deals 1 damage to each of up to three target creatures. Those creatures can't block this turn.

## Piercing Exhale
{1}{G} — Instant — common
As an additional cost to cast this spell, you may behold a Dragon. (You may choose a Dragon you control or reveal a Dragon card from your hand.)
Target creature you control deals damage equal to its power to target creature or planeswalker. If a Dragon was beheld, surveil 2.

## Caduceus, Staff of Hermes
{2}{W} — Legendary Artifact — Equipment — rare
Equipped creature has lifelink.
As long as you have 30 or more life, equipped creature gets +5/+5 and has indestructible and "Prevent all damage that would be dealt to this creature."
Equip {W}{W}

## Mana Cannons
{2}{R} — Enchantment — rare
Whenever you cast a multicolored spell, this enchantment deals X damage to any target, where X is the number of colors that spell is.

## Hardened-Scale Armor
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3.

## Sun Quan, Lord of Wu
{4}{U}{U} — Legendary Creature — Human Soldier — 4/4 — mythic
Creatures you control have horsemanship. (They can't be blocked except by creatures with horsemanship.)

## Dragon-Cursed Halls
(no cost) — Land — rare
{T}: Add {C}.
{1}, {T}: Until end of turn, target creature gains "Whenever this creature deals combat damage to a player, create a Treasure token."

## Chronozoa
{3}{U} — Creature — Illusion — 3/3 — rare
Flying
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature dies, if it had no time counters on it, create two tokens that are copies of it.

## All of History, All at Once
{2}{U}{U} — Sorcery — rare
Time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Fang-Druid Summoner
{3}{G} — Creature — Ape Druid — 2/4 — uncommon
Reach
When this creature enters, you may search your library and/or graveyard for a creature card with no abilities, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Titanic Ultimatum
{R}{R}{G}{G}{G}{W}{W} — Sorcery — rare
Until end of turn, creatures you control get +5/+5 and gain first strike, trample, and lifelink.

## Hoard Robber
{1}{B} — Creature — Tiefling Rogue — 1/3 — common
Whenever this creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Pattern of Rebirth
{3}{G} — Enchantment — Aura — rare
Enchant creature
When enchanted creature dies, that creature's controller may search their library for a creature card, put that card onto the battlefield, then shuffle.

## Kiss of the Amesha
{4}{W}{U} — Sorcery — uncommon
Target player gains 7 life and draws two cards.

## Banewasp Affliction
{1}{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, that creature's controller loses life equal to its toughness.

## Silken Strength
{1}{G} — Enchantment — Aura — common
Flash
Enchant creature or Vehicle
When this Aura enters, untap enchanted permanent.
Enchanted permanent gets +1/+2 and has reach.

## Dollmaker's Shop // Porcelain Gallery
{1}{W} // {4}{W}{W} — Enchantment — Room // Enchantment — Room — mythic
Whenever one or more non-Toy creatures you control attack a player, create a 1/1 white Toy artifact creature token.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Creatures you control have base power and toughness each equal to the number of creatures you control.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Built Bear
{1}{G} — Creature — Bear — 2/2 — rare
Legacy (During deckbuilding, circle any number of the following. You can spend 1 point for free. For every 2 points spent beyond that, increase this card's mana cost by {1}.)
1 point each → Flash; deathtouch; reach; vigilance; or ward {2}
2 points → {T}: Add one mana of any color.
3 points each → +1/+1; or +0/+2
4 points → When this creature enters the battlefield, draw a card.

## Cloudsculpt Technician
{2}{U} — Creature — Jellyfish Artificer — 1/4 — common
Flying
As long as you control an artifact, this creature gets +1/+0.

## The Twelfth Doctor
{3}{U}{R} — Legendary Creature — Time Lord Doctor — 4/4 — rare
The first spell you cast from anywhere other than your hand each turn has demonstrate. (When you cast that spell, you may copy it. If you do, choose an opponent to also copy it. A copy of a permanent spell becomes a token.)
Whenever you copy a spell, put a +1/+1 counter on The Twelfth Doctor.

## Saheeli, Filigree Master
{2}{U}{R} — Legendary Planeswalker — Saheeli — mythic
+1: Scry 1. You may tap an untapped artifact you control. If you do, draw a card.
−2: Create two 1/1 colorless Thopter artifact creature tokens with flying. They gain haste until end of turn.
−4: You get an emblem with "Artifact creatures you control get +1/+1" and "Artifact spells you cast cost {1} less to cast."

## Akroan Skyguard
{1}{W} — Creature — Human Soldier — 1/1 — common
Flying
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Spoils of the Vault
{B} — Instant — rare
Choose a card name. Reveal cards from the top of your library until you reveal a card with that name, then put that card into your hand. Exile all other cards revealed this way, and you lose 1 life for each of the exiled cards.

## Shenanigans
{1}{R} — Sorcery — common
Destroy target artifact.
Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

## Goblin Negotiation
{X}{R}{R} — Sorcery — uncommon
Goblin Negotiation deals X damage to target creature. Create a number of 1/1 red Goblin creature tokens equal to the amount of excess damage dealt to that creature this way.

## The Neutrinos
{2}{R}{W} — Legendary Creature — Elf Rebel — 2/4 — uncommon
Flying
Alliance — Whenever another creature you control enters, The Neutrinos get +1/+0 until end of turn.
Whenever The Neutrinos attack, exile up to one target creature you own, then return it to the battlefield under your control tapped and attacking.

## Vow of Torment
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has menace, and can't attack you or planeswalkers you control. (It can't be blocked except by two or more creatures.)

## Kudo, King Among Bears
{G}{W} — Legendary Creature — Bear — 2/2 — rare
Other creatures have base power and toughness 2/2 and are Bears in addition to their other types.

## Call to Heel
{1}{U} — Instant — common
Return target creature to its owner's hand. Its controller draws a card.

## Knight of Dawn
{1}{W}{W} — Creature — Human Knight — 2/2 — uncommon
First strike
{W}{W}: This creature gains protection from the color of your choice until end of turn.

## Sphinx of Foresight
{2}{U}{U} — Creature — Sphinx — 4/4 — rare
You may reveal this card from your opening hand. If you do, scry 3 at the beginning of your first upkeep.
Flying
At the beginning of your upkeep, scry 1.

## Shrouded Serpent
{4}{U}{U}{U} — Creature — Serpent — 4/4 — rare
Whenever this creature attacks, defending player may pay {4}. If that player doesn't, this creature can't be blocked this turn.

## Spitebellows
{5}{R} — Creature — Elemental — 6/1 — common
When this creature leaves the battlefield, it deals 6 damage to target creature.
Evoke {1}{R}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Vicious Betrayal
{3}{B}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice any number of creatures.
Target creature gets +2/+2 until end of turn for each creature sacrificed this way.

## Astute Terraformer
{1}{G} — Creature — Vulcan Scientist — 2/2 — common
Strange new worlds — {6}: This creature gets +2/+2 until end of turn. This ability costs {X} less to activate, where X is the number of differently named lands you control. Activate only once each turn.

## Vastwood Fortification // Vastwood Thicket
{G} — Instant // Land — uncommon
Put a +1/+1 counter on target creature. // This land enters tapped.
{T}: Add {G}.

## Marauding Mako
{R} — Creature — Shark Pirate — 1/1 — uncommon
Whenever you discard one or more cards, put that many +1/+1 counters on this creature.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Fated Firepower
{X}{R}{R}{R} — Enchantment — mythic
Flash
This enchantment enters with X fire counters on it.
If a source you control would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus an amount of damage equal to the number of fire counters on this enchantment instead.

## Secrets of the Golden City
{1}{U}{U} — Sorcery — common
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Draw two cards. If you have the city's blessing, draw three cards instead.

## In Residence
{X}{R}{G} — Enchantment — rare
When this enchantment enters, search your library for a legendary creature card with mana value X or less, exile it, then shuffle.
At the beginning of your first main phase, you may introduce the exiled card using an introduction you haven't used this game. If you do, put that card onto the battlefield. It gains haste. Exile that creature at the beginning of the next end step.

## Tidewater Minion
{3}{U}{U} — Creature — Elemental Minion — 4/4 — common
Defender (This creature can't attack.)
{4}: This creature loses defender until end of turn.
{T}: Untap target permanent.

## Compy Swarm
{1}{B}{G} — Creature — Dinosaur — 2/2 — rare
At the beginning of your end step, if a creature died this turn, create a tapped token that's a copy of this creature.

## Scion of the Wild
{1}{G}{G} — Creature — Avatar — */* — common
Scion of the Wild's power and toughness are each equal to the number of creatures you control.

## Thunderbolts Conspiracy
{3}{B} — Enchantment — rare
Flash
Whenever a Villain you control dies, return it to the battlefield under its owner's control with a finality counter on it. That creature is a Hero in addition to its other types. (If a creature with a finality counter on it would die, exile it instead.)

## Step Through
{3}{U}{U} — Sorcery — common
Return two target creatures to their owners' hands.
Wizardcycling {2} ({2}, Discard this card: Search your library for a Wizard card, reveal it, put it into your hand, then shuffle.)

## Sedraxis Alchemist
{2}{B} — Creature — Zombie Wizard — 2/2 — common
When this creature enters, if you control a blue permanent, return target nonland permanent to its owner's hand.

## Shadowspear
{1} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1 and has trample and lifelink.
{1}: Permanents your opponents control lose hexproof and indestructible until end of turn.
Equip {2}

## Seven of Nine, Unassimilated
{1}{U} — Legendary Artifact Creature — Human Officer — 0/4 — mythic
At the beginning of your first main phase, draw a card. Then discard a card unless you control five or more differently named lands.
{6}{U}: Seven of Nine's base power and toughness become 7/9. Activate only if you control seven or more differently named lands.

## Intimidator Initiate
{R} — Creature — Goblin Shaman — 1/1 — common
Whenever a player casts a red spell, you may pay {1}. If you do, target creature can't block this turn.

## Thaumaton Torpedo
{1} — Artifact — common
{6}, {T}, Sacrifice this artifact: Destroy target nonland permanent. This ability costs {3} less to activate if you attacked with a Spacecraft this turn.

## Collector's Case
{1}{U} — Artifact — common
When this artifact enters, tap up to one target creature and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
{3}{U}, {T}: Tap target creature.

## Bulk Up
{1}{R} — Instant — uncommon
Double target creature's power until end of turn.
Flashback {4}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kwain, Itinerant Meddler
{W}{U} — Legendary Creature — Rabbit Wizard — 1/3 — rare
{T}: Each player may draw a card, then each player who drew a card this way gains 1 life.

## Kiss of Death
{4}{B}{B} — Sorcery — uncommon
Kiss of Death deals 4 damage to target opponent or planeswalker. You gain 4 life.

## Mordor Muster
{1}{B} — Sorcery — common
You draw a card and you lose 1 life.
Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Wavesifter
{3}{G}{U} — Creature — Elemental — 3/2 — common
Flying
When this creature enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Evoke {G}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Chromatic Lantern
{3} — Artifact — rare
Lands you control have "{T}: Add one mana of any color."
{T}: Add one mana of any color.

## Nantuko Blightcutter
{2}{G} — Creature — Insect Druid — 2/2 — rare
Protection from black
Threshold — This creature gets +1/+1 for each black permanent your opponents control as long as there are seven or more cards in your graveyard.

## Voidslime
{G}{U}{U} — Instant — rare
Counter target spell, activated ability, or triggered ability. (Mana abilities can't be targeted.)

## Pillar Launch
{G} — Instant — common
Target creature gets +2/+2 and gains reach until end of turn. Untap it.

## Blessed Light
{4}{W} — Instant — common
Exile target creature or enchantment.

## Duskworker
{4} — Artifact Creature — Construct — 2/2 — uncommon
Whenever this creature becomes blocked, regenerate it.
{3}: This creature gets +1/+0 until end of turn.

## Mind Flayer
{3}{U}{U} — Creature — Horror — 3/3 — rare
Dominate Monster — When this creature enters, gain control of target creature for as long as you control this creature.

## Triton Wavebreaker
{U} — Enchantment Creature — Merfolk Wizard — 1/1 — uncommon
Bestow {1}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
As long as this permanent is a creature, it has prowess. (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Enchanted creature gets +1/+1 and has prowess.

## Ovinomancer
{2}{U} — Creature — Human Wizard — 0/1 — uncommon
When this creature enters, sacrifice it unless you return three basic lands you control to their owner's hand.
{T}, Return this creature to its owner's hand: Destroy target creature. It can't be regenerated. That creature's controller creates a 0/1 green Sheep creature token.

## Burning Sun Cavalry
{1}{R} — Creature — Human Knight — 2/2 — common
Whenever this creature attacks or blocks while you control a Dinosaur, this creature gets +1/+1 until end of turn.

## Skarrg Goliath
{6}{G}{G} — Creature — Beast — 9/9 — rare
Trample
Bloodrush — {5}{G}{G}, Discard this card: Target attacking creature gets +9/+9 and gains trample until end of turn.

## Valley Mightcaller
{G} — Creature — Frog Warrior — 1/1 — rare
Trample
Whenever another Frog, Rabbit, Raccoon, or Squirrel you control enters, put a +1/+1 counter on this creature.

## Scampering Scorcher
{3}{R} — Creature — Elemental — 1/1 — uncommon
When this creature enters, create two 1/1 red Elemental creature tokens. Elementals you control gain haste until end of turn. (They can attack and {T} this turn.)

## Blossom-Blessed Angel // Seed Suture
{3}{W} // {G/W} — Creature — Angel Cleric // Sorcery — 2/4 — common
Flying, vigilance
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature. You gain 1 life.

## Zagoth Mamba
{B} — Creature — Nightmare Snake — 1/1 — uncommon
Whenever this creature mutates, target creature an opponent controls gets -2/-2 until end of turn.

## Built to Last
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's an artifact creature, it gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Dance of the Manse
{X}{W}{U} — Sorcery — rare
Return up to X target artifact and/or non-Aura enchantment cards each with mana value X or less from your graveyard to the battlefield. If X is 6 or more, those permanents are 4/4 creatures in addition to their other types.

## Moseo, Vein's New Dean
{2}{B} — Legendary Creature — Bird Skeleton Warlock — 2/1 — rare
Flying
When Moseo enters, create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."
Infusion — At the beginning of your end step, if you gained life this turn, return up to one target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.

## Screaming Swarm
{5}{U} — Creature — Bird Horror — 4/4 — uncommon
Flying
Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
{2}{U}: Put this card from your graveyard into your library second from the top.

## Dreadfeast Demon
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying
At the beginning of your end step, sacrifice a non-Demon creature. If you do, create a token that's a copy of this creature.

## Blindblast
{2}{R} — Instant — common
Blindblast deals 1 damage to target creature. That creature can't block this turn.
Draw a card.

## Earthbending Student
{2}{G} — Creature — Human Warrior Ally — 1/3 — uncommon
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Land creatures you control have vigilance. (Attacking doesn't cause them to tap.)

## Psychic Drain
{X}{U}{B} — Sorcery — uncommon
Target player mills X cards and you gain X life.

## Elven Fortress
{G} — Enchantment — common
{1}{G}: Target blocking creature gets +0/+1 until end of turn.

## Cling to Dust
{B} — Instant — uncommon
Exile target card from a graveyard. If it was a creature card, you gain 3 life. Otherwise, you draw a card.
Escape—{3}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Sleeping Potion
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
When enchanted creature becomes the target of a spell or ability, sacrifice this Aura.

## Danitha, Spear of Agony
{2}{B} — Legendary Creature — Human Knight — 2/2 — uncommon
First strike
Whenever you cast a spell that targets an opponent or a creature an opponent controls, put a +1/+1 counter on Danitha.

## Plague Boiler
{3} — Artifact — rare
At the beginning of your upkeep, put a plague counter on this artifact.
{1}{B}{G}: Put a plague counter on this artifact or remove a plague counter from it.
When this artifact has three or more plague counters on it, sacrifice it. If you do, destroy all nonland permanents.

## Rhox Pikemaster
{2}{W}{W} — Creature — Rhino Soldier — 3/3 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
Other Soldier creatures you control have first strike.

## Worf, Honor-Bound Warrior
{R/W}{R/W} — Legendary Creature — Klingon Warrior Officer — 1/1 — uncommon
Whenever you attack while creatures you control have total power 8 or greater, double Worf's power until end of turn.
Tap two untapped artifacts and/or creatures you control: Put a +1/+1 counter on Worf. Activate only as a sorcery.

## Explosive Getaway
{3}{R}{W} — Sorcery — rare
Exile up to one target artifact or creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
Explosive Getaway deals 4 damage to each creature.

## Nimble Obstructionist
{2}{U} — Creature — Bird Wizard — 3/1 — rare
Flash
Flying
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)
When you cycle this card, counter target activated or triggered ability you don't control.

## El-Hajjâj
{1}{B}{B} — Creature — Human Wizard — 1/1 — rare
Whenever this creature deals damage, you gain that much life.

## Uncover the Moon-Letters
{3}{U} — Enchantment — rare
Whenever you cast a noncreature spell, you may draw X cards, where X is the amount of mana spent to cast that spell. If you do, discard two cards.

## Offalsnout
{2}{B} — Creature — Elemental — 2/2 — common
Flash
When this creature leaves the battlefield, exile target card from a graveyard.
Evoke {B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Bile Urchin
{B} — Creature — Spirit — 1/1 — common
Sacrifice this creature: Target player loses 1 life.

## Lash of Thorns
{B} — Instant — common
Target creature gets +2/+1 and gains deathtouch until end of turn.

## Urborg Skeleton
{B} — Creature — Skeleton — 0/1 — common
Kicker {3} (You may pay an additional {3} as you cast this spell.)
{B}: Regenerate this creature.
If this creature was kicked, it enters with a +1/+1 counter on it.

## Mikaeus, the Lunarch
{X}{W} — Legendary Creature — Human Cleric — 0/0 — mythic
Mikaeus enters with X +1/+1 counters on it.
{T}: Put a +1/+1 counter on Mikaeus.
{T}, Remove a +1/+1 counter from Mikaeus: Put a +1/+1 counter on each other creature you control.

## Tatsunari, Toad Rider
{2}{B} — Legendary Creature — Human Ninja — 3/3 — rare
Whenever you cast an enchantment spell, if you don't control a creature named Keimi, create Keimi, a legendary 3/3 black and green Frog creature token with "Whenever you cast an enchantment spell, each opponent loses 1 life and you gain 1 life."
{1}{G/U}: Tatsunari and target Frog you control can't be blocked this turn except by creatures with flying or reach.

## Epochrasite
{2} — Artifact Creature — Construct — 1/1 — rare
This creature enters with three +1/+1 counters on it if you didn't cast it from your hand.
When this creature dies, exile it with three time counters on it and it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may cast this card without paying its mana cost. It has haste.)

## Lagrella, the Magpie
{G}{W}{U} — Legendary Creature — Human Soldier — 2/3 — uncommon
When Lagrella enters, exile any number of other target creatures controlled by different players until Lagrella leaves the battlefield. When an exiled card enters under your control this way, put two +1/+1 counters on it.

## Molten Nursery
{2}{R} — Enchantment — uncommon
Devoid (This card has no color.)
Whenever you cast a colorless spell, this enchantment deals 1 damage to any target.

## Shambling Ghoul
{1}{B} — Creature — Zombie — 2/3 — common
This creature enters tapped.

## Sami's Curiosity
{G} — Sorcery — common
You gain 2 life. Create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Kirri, Talented Sprout
{1}{R}{G}{W} — Legendary Creature — Plant Druid — 0/3 — mythic
Other Plants and Treefolk you control get +2/+0.
At the beginning of each of your postcombat main phases, return target Plant, Treefolk, or land card from your graveyard to your hand.

## Grassland Crusader
{5}{W} — Creature — Human Cleric Soldier — 2/4 — common
{T}: Target Elf or Soldier creature gets +2/+2 until end of turn.

## Violent Impact
{3}{R} — Sorcery — common
Destroy target artifact or land.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Colossal Grave-Reaver
{6}{B}{G} — Creature — Dragon — 7/6 — rare
Flying
Whenever this creature enters or attacks, mill three cards.
Whenever one or more creature cards are put into your graveyard from your library, put one of them onto the battlefield.

## Solemn Recruit
{1}{W}{W} — Creature — Dwarf Warrior — 2/2 — rare
Double strike
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a +1/+1 counter on this creature.

## Stargaze
{X}{B}{B} — Sorcery — uncommon
Look at twice X cards from the top of your library. Put X cards from among them into your hand and the rest into your graveyard. You lose X life.

## Trial of Ambition
{1}{B} — Enchantment — uncommon
When this enchantment enters, target opponent sacrifices a creature of their choice.
When a Cartouche you control enters, return this enchantment to its owner's hand.

## Karoo
(no cost) — Land — uncommon
This land enters tapped.
When this land enters, sacrifice it unless you return an untapped Plains you control to its owner's hand.
{T}: Add {C}{W}.

## Callidus Assassin
{4}{U}{B} — Creature — Human Shapeshifter Assassin — 3/3 — rare
Flash
Polymorphine — You may have this creature enter tapped as a copy of any creature on the battlefield, except it has "When this creature enters, destroy up to one other target creature with the same name as this creature."

## Lore, Positronic Provocateur
{1}{U/B}{U/B} — Legendary Artifact Creature — Android Rogue — 2/3 — uncommon
When Lore enters, choose one —
• Target creature gets +1/+0 until end of turn and can't be blocked this turn.
• Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Ral, Izzet Viceroy
{3}{U}{R} — Legendary Planeswalker — Ral — mythic
+1: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
−3: Ral deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
−8: You get an emblem with "Whenever you cast an instant or sorcery spell, this emblem deals 4 damage to any target and you draw two cards."

## Riddle Gate Gargoyle
{W}{U} — Artifact Creature — Gargoyle — 2/2 — common
Flying
When this creature enters, you get {E}{E}{E} (three energy counters).
Whenever you attack, you may pay {E}{E}. When you do, target creature you control gains lifelink until end of turn.

## Goblin Pyromancer
{3}{R} — Creature — Goblin Wizard — 2/2 — rare
When this creature enters, Goblin creatures get +3/+0 until end of turn.
At the beginning of the end step, destroy all Goblins.

## Archmage's Charm
{U}{U}{U} — Instant — rare
Choose one —
• Counter target spell.
• Target player draws two cards.
• Gain control of target nonland permanent with mana value 1 or less.

## Chosen of Markov // Markov's Servant
{2}{B} — Creature — Human // Creature — Vampire — 2/2 — common
{T}, Tap an untapped Vampire you control: Transform this creature. //

## Soul Foundry
{4} — Artifact — rare
Imprint — When this artifact enters, you may exile a creature card from your hand.
{X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

## Noosegraf Mob
{4}{B}{B} — Creature — Zombie — 0/0 — rare
This creature enters with five +1/+1 counters on it.
Whenever a player casts a spell, remove a +1/+1 counter from this creature. If you do, create a 2/2 black Zombie creature token.

## Rowan's Battleguard
{3}{R} — Creature — Human Knight — 3/3 — uncommon
First strike
As long as you control a Rowan planeswalker, this creature gets +3/+0.

## Steward of Solidarity
{1}{W} — Creature — Human Warrior — 2/2 — uncommon
{T}, Exert this creature: Create a 1/1 white Warrior creature token with vigilance. (An exerted creature won't untap during your next untap step.)

## Maelstrom Wanderer
{5}{G}{U}{R} — Legendary Creature — Elemental — 7/5 — rare
Creatures you control have haste.
Cascade, cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order. Then do it again.)

## Seal from Existence
{1}{W}{W} — Enchantment — uncommon
Ward {3} (Whenever this enchantment becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## The Phasing of Zhalfir
{2}{U}{U} — Enchantment — Saga — rare
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I, II — Another target nonland permanent phases out. It can't phase in for as long as you control this Saga.
III — Destroy all creatures. For each creature destroyed this way, its controller creates a 2/2 black Phyrexian creature token.

## Lifebane Zombie
{1}{B}{B} — Creature — Zombie Warrior — 3/1 — rare
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
When this creature enters, target opponent reveals their hand. You choose a green or white creature card from it and exile that card.

## Pharika's Cure
{B}{B} — Instant — common
Pharika's Cure deals 2 damage to target creature and you gain 2 life.

## Thranduil's Company
{2}{G}{U} — Creature — Elf Soldier — 3/4 — rare
As long as you control another Elf, you may play an additional land on each of your turns.
Landfall — Whenever a land you control enters, put two +1/+1 counters on target creature you control. It gains vigilance until end of turn.

## Impromptu Raid
{3}{R/G} — Enchantment — rare
{2}{R/G}: Reveal the top card of your library. If it isn't a creature card, put it into your graveyard. Otherwise, put that card onto the battlefield. That creature gains haste. Sacrifice it at the beginning of the next end step.

## Aradesh, the Founder
{2}{W} — Legendary Creature — Human Soldier — 1/4 — rare
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
Whenever a creature you control attacks, if it enlisted a creature this combat, the creature that attacked gains double strike until end of turn. If that creature's power is 4 or greater, draw a card.

## Soulfire Eruption
{6}{R}{R}{R} — Sorcery — mythic
Choose any number of target creatures, planeswalkers, and/or players. For each of them, exile the top card of your library, then Soulfire Eruption deals damage equal to that card's mana value to that permanent or player. You may play the exiled cards until the end of your next turn.

## Aether Chaser
{1}{R} — Creature — Human Artificer — 2/1 — common
First strike
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

## Task Force
{2}{W} — Creature — Human Rebel — 1/3 — common
Whenever this creature becomes the target of a spell or ability, it gets +0/+3 until end of turn.

## Baba Lysaga, Night Witch
{1}{B}{G} — Legendary Creature — Human Warlock — 3/3 — rare
{T}, Sacrifice up to three permanents: If there were three or more card types among the sacrificed permanents, each opponent loses 3 life, you gain 3 life, and you draw three cards.

## Cunning Maneuver
{1}{R} — Instant — common
Target creature gets +3/+1 until end of turn.
Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Edgar, Moonlit Sovereign
{3}{G}{G} — Legendary Creature — Werewolf Noble — 4/4 — uncommon
Flash
At the beginning of your end step, if you didn't cast a spell this turn, put two +1/+1 counters on Edgar.
{4}{G}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Steal Strength
{1}{B} — Instant — common
Target creature gets +1/+1 until end of turn. Another target creature gets -1/-1 until end of turn.

## Gastal Thrillroller
{2}{R} — Artifact — Vehicle — 4/2 — rare
Trample, haste
When this Vehicle enters, it becomes an artifact creature until end of turn.
Crew 2
{2}{R}, Discard a card: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery.

## Hidden Necropolis
(no cost) — Land — Cave — common
This land enters tapped.
{T}: Add {B}.
{4}{B}, {T}, Sacrifice this land: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Sapphire Leech
{1}{U} — Creature — Leech — 2/2 — rare
Flying
Blue spells you cast cost {U} more to cast.

## Affa Guard Hound
{2}{W} — Creature — Dog — 2/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, target creature gets +0/+3 until end of turn.

## Grazing Kelpie
{3}{G/U} — Creature — Beast — 2/3 — common
{G/U}, Sacrifice this creature: Put target card from a graveyard on the bottom of its owner's library.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Greenbelt Radical
{3}{G} — Creature — Centaur Citizen — 4/4 — uncommon
Disguise {5}{G}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, put a +1/+1 counter on each creature you control. Creatures you control gain trample until end of turn.

## Army of Allah
{1}{W}{W} — Instant — common
Attacking creatures get +2/+0 until end of turn.

## Vraska, Soul of Stone
{U}{R}{W} — Legendary Creature — Gorgon Wizard — 3/3 — rare
Artifact creatures you control have vigilance.
Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

## Sprouting Vines
{2}{G} — Instant — common
Search your library for a basic land card, reveal that card, put it into your hand, then shuffle.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Wolf Cove Villager
{W} — Creature — Human Peasant — 2/2 — common
This creature enters tapped.

## Wild Mongrel
{1}{G} — Creature — Dog — 2/2 — common
Discard a card: This creature gets +1/+1 and becomes the color of your choice until end of turn.

## Undercover Operative
{2}{U}{U} — Creature — Shapeshifter Rogue — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it enters with a shield counter on it if you control that creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Xanthic Statue
{8} — Artifact — rare
{5}: Until end of turn, this artifact becomes an 8/8 Golem artifact creature with trample.

## Archivist of Oghma
{1}{W} — Creature — Halfling Cleric — 2/2 — rare
Flash
Whenever an opponent searches their library, you gain 1 life and draw a card.

## Stormcloud Djinn
{4}{U} — Creature — Djinn — 3/3 — uncommon
Flying
This creature can block only creatures with flying.
{R}{R}: This creature gets +2/+0 until end of turn and deals 1 damage to you.

## Ventifact Bottle
{3} — Artifact — rare
{X}{1}, {T}: Put X charge counters on this artifact. Activate only as a sorcery.
At the beginning of your first main phase, if this artifact has a charge counter on it, tap it and remove all charge counters from it. Add {C} for each charge counter removed this way.

## Annie Joins Up
{1}{R}{G}{W} — Legendary Enchantment — rare
When Annie Joins Up enters, it deals 5 damage to target creature or planeswalker an opponent controls.
If a triggered ability of a legendary creature you control triggers, that ability triggers an additional time.

## Phyrexian Tyranny
{U}{B}{R} — Enchantment — rare
Whenever a player draws a card, that player loses 2 life unless they pay {2}.

## Oath of Liliana
{2}{B} — Legendary Enchantment — rare
When Oath of Liliana enters, each opponent sacrifices a creature of their choice.
At the beginning of each end step, if a planeswalker entered the battlefield under your control this turn, create a 2/2 black Zombie creature token.

## Qasali Slingers
{4}{G} — Creature — Cat Warrior — 3/5 — rare
Reach
Whenever this creature or another Cat you control enters, you may destroy target artifact or enchantment.

## Unchained Berserker
{1}{R} — Creature — Human Berserker — 1/1 — uncommon
Protection from white (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything white.)
This creature gets +2/+0 as long as it's attacking.

## Ifnir Deadlands
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{T}, Pay 1 life: Add {B}.
{2}{B}{B}, {T}, Sacrifice a Desert: Put two -1/-1 counters on target creature an opponent controls. Activate only as a sorcery.
