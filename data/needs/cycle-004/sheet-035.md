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

## Temporal Aperture
{2} — Artifact — rare
{5}, {T}: Shuffle your library, then reveal the top card. Until end of turn, for as long as that card remains on top of your library, play with the top card of your library revealed and you may play that card without paying its mana cost. (If it has X in its mana cost, X is 0.)

## Ephara's Warden
{3}{W} — Creature — Human Cleric — 1/2 — common
{T}: Tap target creature with power 3 or less.

## Rust Scarab
{4}{G} — Creature — Insect — 4/5 — uncommon
Whenever this creature becomes blocked, you may destroy target artifact or enchantment defending player controls.

## Bogwater Lumaret
{B}{G} — Creature — Spirit Frog — 2/2 — common
Whenever this creature or another creature you control enters, you gain 1 life.

## Bonded Horncrest
{3}{R} — Creature — Dinosaur — 5/5 — uncommon
This creature can't attack or block alone.

## Growth Cycle
{1}{G} — Instant — common
Target creature gets +3/+3 until end of turn. It gets an additional +2/+2 until end of turn for each card named Growth Cycle in your graveyard.

## Animal Magnetism
{4}{G} — Sorcery — uncommon
Reveal the top five cards of your library. An opponent chooses a creature card from among them. Put that card onto the battlefield and the rest into your graveyard.

## Wildfield Borderpost
{1}{G}{W} — Artifact — common
You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
This artifact enters tapped.
{T}: Add {G} or {W}.

## Kaleidostone
{2} — Artifact — common
When this artifact enters, draw a card.
{5}, {T}, Sacrifice this artifact: Add {W}{U}{B}{R}{G}.

## O'aka, Traveling Merchant
{1}{U} — Legendary Creature — Human Citizen — 1/2 — rare
{T}, Remove a counter from a nonland permanent you control: Draw a card.

## Thought Erasure
{U}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Penumbra Spider
{2}{G}{G} — Creature — Spider — 2/4 — common
Reach
When this creature dies, create a 2/4 black Spider creature token with reach.

## Restless Bivouac
(no cost) — Land — rare
This land enters tapped.
{T}: Add {R} or {W}.
{1}{R}{W}: This land becomes a 2/2 red and white Ox creature until end of turn. It's still a land.
Whenever this land attacks, put a +1/+1 counter on target creature you control.

## Morkrut Banshee
{3}{B}{B} — Creature — Spirit — 4/4 — uncommon
Morbid — When this creature enters, if a creature died this turn, target creature gets -4/-4 until end of turn.

## Wheel of Potential
{2}{R} — Sorcery — rare
You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}.
Each player may exile their hand and draw a number of cards equal to the amount of {E} paid this way. If seven or more {E} was paid this way, you may play cards you own exiled this way until the end of your next turn.

## Sam, Loyal Attendant
{1}{G}{W} — Legendary Creature — Halfling Peasant — 2/4 — mythic
Partner with Frodo, Adventurous Hobbit (When this creature enters, target player may put Frodo into their hand from their library, then shuffle.)
At the beginning of combat on your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Activated abilities of Foods you control cost {1} less to activate.

## Exalted Sunborn
{3}{W}{W} — Creature — Angel Wizard — 4/5 — mythic
Flying, lifelink
If one or more tokens would be created under your control, twice that many of those tokens are created instead.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Pyretic Prankster // Glistening Goremonger
{1}{R} — Creature — Devil // Creature — Phyrexian Devil — 2/1 — common
{3}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature dies, each opponent sacrifices an artifact or creature of their choice.

## Soldevi Sentry
{1} — Artifact Creature — Soldier — 1/1 — common
{1}: Choose target opponent. Regenerate this creature. When it regenerates this way, that player may draw a card.

## Lilysplash Mentor
{2}{G}{U} — Creature — Frog Druid — 4/4 — uncommon
Reach
{1}{G}{U}: Exile another target creature you control, then return it to the battlefield under its owner's control with a +1/+1 counter on it. Activate only as a sorcery.

## Thundercloud Elemental
{5}{U}{U} — Creature — Elemental — 3/4 — uncommon
Flying
{3}{U}: Tap all creatures with toughness 2 or less.
{3}{U}: All other creatures lose flying until end of turn.

## Convulsing Licid
{2}{R} — Creature — Licid — 2/2 — uncommon
{R}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {R} to end this effect.
Enchanted creature can't block.

## Kris Mage
{R} — Creature — Human Spellshaper — 1/1 — common
{R}, {T}, Discard a card: This creature deals 1 damage to any target.

## Return to Dust
{2}{W}{W} — Instant — uncommon
Exile target artifact or enchantment. If you cast this spell during your main phase, you may exile up to one other target artifact or enchantment.

## Pinnacle Monk // Mystic Peak
{3}{R}{R} — Creature — Djinn Monk // Land — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target instant or sorcery card from your graveyard to your hand. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {R}.

## Visionary's Dance
{5}{U}{R} — Sorcery — common
Create two 3/3 blue and red Elemental creature tokens with flying.
{2}, Discard this card: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Arthur, Marigold Knight
{2}{U}{R}{W} — Legendary Creature — Mouse Knight — 4/5 — mythic
Haste
Whenever Arthur and at least one other creature attack, look at the top six cards of your library. You may put a creature card from among them onto the battlefield tapped and attacking. Put the rest on the bottom of your library in a random order. Return that creature to its owner's hand at end of combat.

## Wall of Bone
{2}{B} — Creature — Skeleton Wall — 1/4 — uncommon
Defender (This creature can't attack.)
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Faithless Looting
{R} — Sorcery — common
Draw two cards, then discard two cards.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Combat Professor
{3}{W} — Creature — Bird Cleric — 2/3 — common
Flying
At the beginning of combat on your turn, target creature you control gets +1/+0 and gains vigilance until end of turn.

## Ezio, Blade of Vengeance
{3}{U}{B} — Legendary Creature — Human Assassin — 5/5 — mythic
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever an Assassin you control deals combat damage to a player, draw a card.

## Hurloon Shaman
{1}{R}{R} — Creature — Minotaur Shaman — 2/3 — uncommon
When this creature dies, each player sacrifices a land of their choice.

## Reduce // Rubble
{2}{U} // {2}{R} — Instant // Sorcery — uncommon
Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Up to three target lands don't untap during their controller's next untap step.

## Roads Go Ever, Ever On
{1}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Search your library for up to two basic Plains cards, exile them, then shuffle. You gain 2 life.
II, III — Put a card exiled with this Saga into its owner's hand.
IV — Whenever you attack this turn, target creature you control gets +1/+1 until end of turn for each Plains you control.

## Prowl, Stoic Strategist // Prowl, Pursuit Vehicle
{3}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/3 — mythic
More Than Meets the Eye {2}{W} (You may cast this card converted for {2}{W}.)
Whenever Prowl attacks, exile up to one other target tapped creature or Vehicle. For as long as that card remains exiled, its owner may play it.
Whenever a player plays a card exiled with Prowl, you draw a card and convert Prowl. // Living metal (During your turn, this Vehicle is also a creature.)
Whenever another creature or Vehicle you control enters, put a +1/+1 counter on Prowl. If this is the second time this ability has resolved this turn, convert Prowl.

## Drastic Revelation
{2}{U}{B}{R} — Sorcery — uncommon
Discard your hand. Draw seven cards, then discard three cards at random.

## Illuminor Szeras
{2}{B} — Legendary Artifact Creature — Necron — 3/3 — rare
Secrets of the Soul — {T}, Sacrifice another creature: Add an amount of {B} equal to the sacrificed creature's mana value.

## Wandertale Mentor
{R}{G} — Creature — Raccoon Bard — 2/2 — uncommon
Whenever you expend 4, put a +1/+1 counter on this creature. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
{T}: Add {R} or {G}.

## Veronica, Dissident Scribe
{2}{R} — Legendary Creature — Human Artificer Rogue — 3/3 — rare
Menace
Whenever Veronica attacks, you may discard a card. If you do, draw a card.
Whenever you discard one or more nonland cards for the first time each turn, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Sigil of Distinction
{X} — Artifact — Equipment — rare
This Equipment enters with X charge counters on it.
Equipped creature gets +1/+1 for each charge counter on this Equipment.
Equip—Remove a charge counter from this Equipment.

## Oracle en-Vec
{1}{W} — Creature — Human Wizard — 1/1 — rare
{T}: Target opponent chooses any number of creatures they control. During that player's next turn, the chosen creatures attack if able, and other creatures can't attack. At the beginning of that turn's end step, destroy each of the chosen creatures that didn't attack this turn. Activate only during your turn.

## Lifeline
{5} — Artifact — rare
Whenever a creature dies, if another creature is on the battlefield, return the first card to the battlefield under its owner's control at the beginning of the next end step.

## Infected Defector
{4}{W} — Creature — Phyrexian Knight — 4/3 — common
When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Armored Ascension
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each Plains you control and has flying.

## Trespasser il-Vec
{2}{B} — Creature — Human Rogue — 3/1 — common
Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

## Frodo Baggins
{G}{W} — Legendary Creature — Halfling Scout — 1/3 — uncommon
Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

## Iron Hills
(no cost) — Land — common
This land enters tapped.
{T}: Add {R} or {W}.
{2}{R}{W}, {T}, Sacrifice this land: Put two +1/+1 counters on target Dwarf you control. Activate only as a sorcery.

## Sheltered by Ghosts
{1}{W} — Enchantment — Aura — uncommon
Enchant creature you control
When this Aura enters, exile target nonland permanent an opponent controls until this Aura leaves the battlefield.
Enchanted creature gets +1/+0 and has lifelink and ward {2}.

## Delirium Skeins
{2}{B} — Sorcery — common
Each player discards three cards.

## Injector Crocodile
{4}{B}{B} — Creature — Phyrexian Crocodile — 5/5 — common
When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Spinal Parasite
{5} — Artifact Creature — Insect — -1/-1 — uncommon
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
Remove two +1/+1 counters from this creature: Remove a counter from target permanent.

## Tonberry
{B} — Creature — Salamander Horror — 2/1 — uncommon
This creature enters tapped with a stun counter on it. (If it would become untapped, remove a stun counter from it instead.)
Chef's Knife — During your turn, this creature has first strike and deathtouch.

## Ugin, Eye of the Storms
{7} — Legendary Planeswalker — Ugin — mythic
When you cast this spell, exile up to one target permanent that's one or more colors.
Whenever you cast a colorless spell, exile up to one target permanent that's one or more colors.
+2: You gain 3 life and draw a card.
0: Add {C}{C}{C}.
−11: Search your library for any number of colorless nonland cards, exile them, then shuffle. Until end of turn, you may cast those cards without paying their mana costs.

## You Find the Villains' Lair
{1}{U}{U} — Instant — common
Choose one —
• Foil Their Scheme — Counter target spell.
• Learn Their Secrets — Draw two cards, then discard two cards.

## Pelargir Survivor
{1}{U} — Creature — Human Peasant — 1/3 — common
{T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
{5}{U}, {T}: Target player mills three cards. (They put the top three cards of their library into their graveyard.)

## Propagator Drone
{1}{G} — Creature — Eldrazi Drone — 2/2 — uncommon
Devoid (This card has no color.)
Creature tokens you control have evolve. (They have "Whenever a creature you control enters, if it has greater power or toughness than this token, put a +1/+1 counter on this token." They see this creature enter.)
{3}{G}: Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Deep-Cavern Bat
{1}{B} — Creature — Bat — 1/1 — uncommon
Flying, lifelink
When this creature enters, look at target opponent's hand. You may exile a nonland card from it until this creature leaves the battlefield.

## Drix Fatemaker
{3}{G} — Creature — Drix Wizard — 3/2 — common
When this creature enters, put a +1/+1 counter on target creature.
Each creature you control with a +1/+1 counter on it has trample.
Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Goblin Replica
{3} — Artifact Creature — Goblin — 2/2 — common
{3}{R}, Sacrifice this creature: Destroy target artifact.

## Quirion Ranger
{G} — Creature — Elf Ranger — 1/1 — uncommon
Return a Forest you control to its owner's hand: Untap target creature. Activate only once each turn.

## Become the Avalanche
{4}{G}{G} — Sorcery — rare
Draw a card for each creature you control with power 4 or greater. Then creatures you control get +X/+X until end of turn, where X is the number of cards in your hand.

## Awakened Awareness
{X}{U}{U} — Enchantment — Aura — uncommon
Enchant artifact or creature
When this Aura enters, put X +1/+1 counters on enchanted permanent.
As long as enchanted permanent is a creature, it has base power and toughness 1/1.

## Forerunner of the Coalition
{2}{B} — Creature — Human Pirate — 2/2 — uncommon
When this creature enters, you may search your library for a Pirate card, reveal it, then shuffle and put that card on top.
Whenever another Pirate you control enters, each opponent loses 1 life.

## Mabel's Mettle
{1}{W} — Instant — uncommon
Target creature gets +2/+2 until end of turn. Up to one other target creature gets +1/+1 until end of turn.

## Piper Wright, Publick Reporter
{1}{U} — Legendary Creature — Human Detective — 1/2 — rare
Whenever Piper Wright deals combat damage to a player, investigate that many times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, put a +1/+1 counter on target creature you control.

## Arc Runner
{2}{R} — Creature — Elemental Ox — 5/1 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
At the beginning of the end step, sacrifice this creature.

## Stegron the Dinosaur Man
{4}{R} — Legendary Creature — Dinosaur Villain — 5/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
Dinosaur Formula — {1}{R}, Discard this card: Until end of turn, target creature you control gets +3/+1 and becomes a Dinosaur in addition to its other types.

## Hogaak, Arisen Necropolis
{5}{B/G}{B/G} — Legendary Creature — Avatar — 8/8 — rare
You can't spend mana to cast this spell.
Convoke, delve (Each creature you tap while casting this spell pays for {1} or one mana of that creature's color. Each card you exile from your graveyard pays for {1}.)
You may cast this card from your graveyard.
Trample

## Koh, the Face Stealer
{4}{B}{B} — Legendary Creature — Shapeshifter Spirit — 6/6 — mythic
When Koh enters, exile up to one other target creature.
Whenever another nontoken creature dies, you may exile it.
Pay 1 life: Choose a creature card exiled with Koh.
Koh has all activated and triggered abilities of the last chosen card.

## Rhythm of the Wild
{1}{R}{G} — Enchantment — uncommon
Creature spells you control can't be countered.
Nontoken creatures you control have riot. (They enter with your choice of a +1/+1 counter or haste.)

## Zirda, the Dawnwaker
{1}{R/W}{R/W} — Legendary Creature — Elemental Fox — 3/3 — rare
Companion — Each permanent card in your starting deck has an activated ability. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Abilities you activate that aren't mana abilities cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.
{1}, {T}: Target creature can't block this turn.

## Gaelicat
{2}{W} — Creature — Cat — 1/3 — common
Flying, vigilance
As long as you control two or more artifacts, this creature gets +2/+0.

## Oketra's Avenger
{1}{W} — Creature — Human Warrior — 3/1 — common
You may exert this creature as it attacks. When you do, prevent all combat damage that would be dealt to it this turn. (An exerted creature won't untap during your next untap step.)

## Dakkon, Shadow Slayer
{W}{U}{B} — Legendary Planeswalker — Dakkon — mythic
Dakkon enters with a number of loyalty counters on him equal to the number of lands you control.
+1: Surveil 2.
−3: Exile target creature.
−6: You may put an artifact card from your hand or graveyard onto the battlefield.

## Touch of Vitae
{2}{G} — Instant — uncommon
Until end of turn, target creature gains haste and "{0}: Untap this creature. Activate only once."
Draw a card at the beginning of the next turn's upkeep.

## Dream Coat
{U} — Enchantment — Aura — uncommon
Enchant creature
{0}: Enchanted creature becomes the color or colors of your choice. Activate only once each turn.

## Heidar, Rimewind Master
{4}{U} — Legendary Creature — Human Wizard — 3/3 — rare
{2}, {T}: Return target permanent to its owner's hand. Activate only if you control four or more snow permanents.

## Call of the Death-Dweller
{2}{B} — Sorcery — uncommon
Return up to two target creature cards with total mana value 3 or less from your graveyard to the battlefield. Put a deathtouch counter on either of them. Then put a menace counter on either of them.

## Argentum Armor
{6} — Artifact — Equipment — rare
Equipped creature gets +6/+6.
Whenever equipped creature attacks, destroy target permanent.
Equip {6}

## Balduvian Fallen
{3}{B} — Creature — Zombie — 3/5 — uncommon
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Whenever this creature's cumulative upkeep is paid, it gets +1/+0 until end of turn for each {B} or {R} spent this way.

## Deadly Designs
{1}{B} — Enchantment — uncommon
{2}: Put a plot counter on this enchantment. Any player may activate this ability.
When there are five or more plot counters on this enchantment, sacrifice it. If you do, destroy up to two target creatures.

## Iron Maiden
{3} — Artifact — rare
At the beginning of each opponent's upkeep, this artifact deals X damage to that player, where X is the number of cards in their hand minus 4.

## Furnace Reins
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gains haste and "Whenever this creature deals combat damage to a player or battle, create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Shadow of Doubt
{U/B}{U/B} — Instant — rare
({U/B} can be paid with either {U} or {B}.)
Players can't search libraries this turn.
Draw a card.

## Danny Pink
{3}{U} — Legendary Creature — Human Soldier Advisor — 4/3 — rare
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Creatures you control have "Whenever one or more counters are put on this creature for the first time each turn, draw a card."

## Geyadrone Dihada
{1}{U}{B}{R} — Legendary Planeswalker — Dihada — mythic
Protection from permanents with corruption counters on them
+1: Each opponent loses 2 life and you gain 2 life. Put a corruption counter on up to one other target creature or planeswalker.
−3: Gain control of target creature or planeswalker until end of turn. Untap it and put a corruption counter on it. It gains haste until end of turn.
−7: Gain control of each permanent with a corruption counter on it.

## Fourth Bridge Prowler
{B} — Creature — Human Rogue — 1/1 — common
When this creature enters, you may have target creature get -1/-1 until end of turn.

## Emancipation Angel
{1}{W}{W} — Creature — Angel — 3/3 — uncommon
Flying
When this creature enters, return a permanent you control to its owner's hand.

## Sicarian Infiltrator
{2}{U} — Artifact Creature — Human Soldier — 1/2 — uncommon
Flash
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
Benediction of the Omnissiah — When this creature enters, draw a card.

## Long-Bodied Grey Dog
{3} — Creature — Dog — 2/2 — common
Flash
Reach
When this creature enters, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Dreamshaper Shaman
{5}{R} — Enchantment Creature — Minotaur Shaman — 5/4 — uncommon
At the beginning of your end step, you may pay {2}{R} and sacrifice a nonland permanent. If you do, reveal cards from the top of your library until you reveal a nonland permanent card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## U.S.S. Defiant, Mirror Migrant
{2} — Legendary Artifact — Spacecraft — 5/5 — rare
Flash
When U.S.S. Defiant enters, it and up to one target creature you control phase out. (Treat them and anything attached to them as though they don't exist until your next turn.)
Station
8+ | Flying

## Gourmand's Talent
{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
During your turn, artifacts you control are Foods in addition to their other types and have "{2}, {T}, Sacrifice this artifact: You gain 3 life."
{2}{G}: Level 2
Whenever you gain life for the first time each turn, create a 3/3 green Raccoon creature token.
{3}{G}: Level 3
Whenever you gain life for the first time each turn, put a +1/+1 counter on each creature you control.

## Crimson Operative
{3}{R} — Artifact Creature — Human Villain — 3/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

## Wonder Man, Hollywood Hero
{3}{R}{R} — Legendary Creature — Human Performer Hero — 4/4 — uncommon
Flying
Each power-up ability of permanents you control can be activated an additional time.
Power-up — {5}{R}{R}: Put two +1/+1 counters on Wonder Man. (Activate each power-up ability only . . . once? Reduce the cost by his mana cost if he entered this turn.)

## Eldrazi Ravager
{5}{C} — Creature — Eldrazi — 6/6 — uncommon
Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Deliver from Chaos
{3}{W}{B} — Instant — rare
Exile target artifact or creature. Create X 1/1 colorless Borg artifact creature tokens, where X is that permanent's mana value.

## Etherwrought Page
{1}{W}{U}{B} — Artifact — uncommon
At the beginning of your upkeep, choose one —
• You gain 2 life.
• Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
• Each opponent loses 1 life.

## Exploratory Mission
{2}{R}{R} — Enchantment — uncommon
Landfall — Whenever a land you control enters, put a quest counter on this enchantment. Then exile cards from the top of your library until you exile a nonland card. You may play that card this turn. If this enchantment has five or more quest counters on it, add {R}{R}.

## Nissa's Chosen
{G}{G} — Creature — Elf Warrior — 2/3 — common
If this creature would die, put it on the bottom of its owner's library instead.

## Vikya, Scorching Stalwart
{2}{W} — Legendary Creature — Human Warrior — 2/4 — rare
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
{4}{R}, {Q}, Discard a card: Vikya, Scorching Stalwart deals damage equal to its power to any target. If excess damage was dealt to a creature this way, draw a card. ({Q} is the untap symbol.)

## Giant Inheritance
{4}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +5/+5 and has "Whenever this creature attacks, create a Monster Role token attached to up to one target attacking creature." (Enchanted creature gets +1/+1 and has trample.)
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Syndicate Guildmage
{W}{B} — Creature — Human Cleric — 2/2 — uncommon
{1}{W}, {T}: Tap target creature with power 4 or greater.
{4}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

## Akki Underling
{1}{R} — Creature — Goblin Warrior — 2/1 — common
As long as you have seven or more cards in hand, this creature gets +2/+1 and has first strike.

## Kithkin Rabble
{3}{W} — Creature — Kithkin — */* — uncommon
Vigilance
Kithkin Rabble's power and toughness are each equal to the number of white permanents you control.

## Runechanter's Pike
{2} — Artifact — Equipment — rare
Equipped creature has first strike and gets +X/+0, where X is the number of instant and sorcery cards in your graveyard.
Equip {2}

## Hanweir Militia Captain // Westvale Cult Leader
{1}{W} — Creature — Human Soldier // Creature — Human Cleric — 2/2 — rare
At the beginning of your upkeep, if you control four or more creatures, transform this creature. // Westvale Cult Leader's power and toughness are each equal to the number of creatures you control.
At the beginning of your end step, create a 1/1 white and black Human Cleric creature token.

## Rookie Mistake
{U} — Instant — common
Until end of turn, target creature gets +0/+2 and another target creature gets -2/-0.

## Electrodominance
{X}{R}{R} — Instant — rare
Electrodominance deals X damage to any target. You may cast a spell with mana value X or less from your hand without paying its mana cost.

## Emergency Weld
{1}{B} — Sorcery — common
Return target artifact or creature card from your graveyard to your hand. Create a 1/1 colorless Soldier artifact creature token.

## Tea, Earl Grey, Hot
{2} — Artifact — Food — common
When this artifact enters, draw a card.
{2}, {T}, Sacrifice this artifact: Choose one —
• This artifact deals 2 damage to target opponent.
• You gain 3 life.

## Primeval Shambler
{4}{B} — Creature — Horror Mercenary — 3/3 — uncommon
{B}: This creature gets +1/+1 until end of turn.

## Nicol Bolas, Dragon-God
{U}{B}{B}{B}{R} — Legendary Planeswalker — Bolas — mythic
Nicol Bolas has all loyalty abilities of all other planeswalkers on the battlefield.
+1: You draw a card. Each opponent exiles a card from their hand or a permanent they control.
−3: Destroy target creature or planeswalker.
−8: Each opponent who doesn't control a legendary creature or planeswalker loses the game.

## Vulshok Battlemaster
{4}{R} — Creature — Human Warrior — 2/2 — rare
Haste
When this creature enters, attach all Equipment on the battlefield to it. (Control of the Equipment doesn't change.)

## Pashalik Mons
{2}{R} — Legendary Creature — Goblin Warrior — 2/2 — rare
Whenever Pashalik Mons or another Goblin you control dies, Pashalik Mons deals 1 damage to any target.
{3}{R}, Sacrifice a Goblin: Create two 1/1 red Goblin creature tokens.

## Twinshot Sniper
{3}{R} — Artifact Creature — Goblin Archer — 2/3 — uncommon
Reach
When this creature enters, it deals 2 damage to any target.
Channel — {1}{R}, Discard this card: It deals 2 damage to any target.

## Ribbons of the Reikai
{4}{U} — Sorcery — Arcane — common
Draw a card for each Spirit you control.

## Currency Converter
{1} — Artifact — rare
Whenever you discard a card, you may exile that card from your graveyard.
{2}, {T}: Draw a card, then discard a card.
{T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

## Iname, Death Aspect
{4}{B}{B} — Legendary Creature — Spirit — 4/4 — rare
When Iname enters, you may search your library for any number of Spirit cards, put them into your graveyard, then shuffle.

## Bringer of the Blue Dawn
{7}{U}{U} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
Trample
At the beginning of your upkeep, you may draw two cards.

## Niv-Mizzet, the Firemind
{2}{U}{U}{R}{R} — Legendary Creature — Dragon Wizard — 4/4 — rare
Flying
Whenever you draw a card, Niv-Mizzet deals 1 damage to any target.
{T}: Draw a card.

## Asphyxiate
{1}{B}{B} — Sorcery — common
Destroy target untapped creature.

## Boldwyr Aggressor
{3}{R}{R} — Creature — Giant Warrior — 2/5 — uncommon
Double strike
Other Giants you control have double strike.

## Cho-Arrim Alchemist
{W} — Creature — Human Spellshaper — 1/1 — rare
{1}{W}{W}, {T}, Discard a card: The next time a source of your choice would deal damage to you this turn, prevent that damage. You gain life equal to the damage prevented this way.

## Covenant of Blood
{6}{B} — Sorcery — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Covenant of Blood deals 4 damage to any target and you gain 4 life.

## Worldslayer
{5} — Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, destroy all permanents other than this Equipment.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Soul Parry
{1}{W} — Instant — common
Prevent all damage one or two target creatures would deal this turn.

## Kulrath Knight
{3}{B/R}{B/R} — Creature — Elemental Knight — 3/3 — uncommon
Flying
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Creatures your opponents control with counters on them can't attack or block.

## Viashino Bey
{2}{R}{R} — Creature — Lizard — 4/3 — common
If this creature attacks, all creatures you control attack if able.

## Rover Blades
{3} — Artifact — Equipment Vehicle — 2/2 — uncommon
Double strike
Equipped creature has double strike.
Equip {4}
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn. Creatures can't be attached to other permanents.)

## Endless Ranks of the Dead
{2}{B}{B} — Enchantment — rare
At the beginning of your upkeep, create X 2/2 black Zombie creature tokens, where X is half the number of Zombies you control, rounded down.

## Tymora's Invoker
{1}{U} — Creature — Orc Rogue — 1/3 — common
Sleight of Hand — {8}: Draw two cards.

## Colossal Dreadmask
{4}{G}{G} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +6/+6 and has trample.
Equip {3}{G}{G}

## Wurmskin Forger
{5}{G}{G} — Creature — Elf Warrior — 2/2 — common
When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures.

## Hobbling Zombie
{2}{B} — Creature — Zombie — 2/2 — common
Deathtouch
When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Gnarlroot Pallbearer
{4}{G}{G} — Creature — Treefolk Druid — 5/5 — common
Trample
When this creature enters, target creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.

## Ur-Golem's Eye
{4} — Artifact — uncommon
{T}: Add {C}{C}.

## Sculpted Sunburst
{3}{W}{W} — Sorcery — rare
Choose a creature you control, then each opponent chooses a creature they control with equal or lesser power. If you chose a creature this way, exile each creature not chosen by any player this way.

## Game Over
{3}{B}{B} — Sorcery — rare
This spell costs {2} less to cast if a player's life total is less than or equal to half their starting life total.
Destroy all creatures.

## Barrier of Bones
{B} — Creature — Skeleton Wall — 0/3 — common
Defender
When this creature enters, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Untethered Express
{4} — Artifact — Vehicle — 4/4 — uncommon
Trample
Whenever this Vehicle attacks, put a +1/+1 counter on it.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Bonded Herdbeast // Plated Kilnbeast
{4}{G} — Creature — Beast // Creature — Phyrexian Beast — 4/5 — common
{4}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // Menace (This creature can't be blocked except by two or more creatures.)

## Conifer Wurm
{4}{G} — Snow Creature — Wurm — 4/4 — uncommon
Trample
{3}{G}: This creature gets +X/+X until end of turn, where X is the number of snow permanents you control.

## Constable Odo
{3}{W/U}{W/U} — Legendary Creature — Shapeshifter Detective — 4/3 — uncommon
When Constable Odo enters, choose one —
• Tap target creature an opponent controls. Put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
• Investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Sanguine Statuette
{1}{R} — Artifact — uncommon
When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Blood token, you may have this artifact become a 3/3 Vampire artifact creature with haste until end of turn.

## Thopter Foundry
{W/B}{U} — Artifact — uncommon
{1}, Sacrifice a nontoken artifact: Create a 1/1 blue Thopter artifact creature token with flying. You gain 1 life.

## Kaito, Cunning Infiltrator
{1}{U}{U} — Legendary Planeswalker — Kaito — mythic
Whenever a creature you control deals combat damage to a player, put a loyalty counter on Kaito.
+1: Up to one target creature you control can't be blocked this turn. Draw a card, then discard a card.
−2: Create a 2/1 blue Ninja creature token.
−9: You get an emblem with "Whenever a player casts a spell, you create a 2/1 blue Ninja creature token."

## The Blue Spirit
{3}{U} — Legendary Creature — Human Rogue Ally — 2/4 — rare
You may cast the first creature spell you cast each turn as though it had flash.
Whenever a nontoken creature you control enters during combat, draw a card.

## Thresher Beast
{3}{G}{G} — Creature — Beast — 4/4 — common
Whenever this creature becomes blocked, defending player sacrifices a land of their choice.

## Minister of Impediments
{2}{W/U} — Creature — Human Advisor — 1/1 — common
({W/U} can be paid with either {W} or {U}.)
{T}: Tap target creature.

## Planar Guide
{W} — Creature — Human Cleric — 1/1 — rare
{3}{W}, Exile this creature: Exile all creatures. At the beginning of the next end step, return those cards to the battlefield under their owners' control.

## Sphinx of the Second Sun
{6}{U}{U} — Creature — Sphinx — 6/6 — mythic
Flying
At the beginning of each of your postcombat main phases, there is an additional beginning phase after this phase. (The beginning phase includes the untap, upkeep, and draw steps.)

## Intrude on the Mind
{3}{U}{U} — Instant — mythic
Reveal the top five cards of your library and separate them into two piles. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard. Create a 0/0 colorless Thopter artifact creature token with flying, then put a +1/+1 counter on it for each card put into your graveyard this way.

## Lose Calm
{3}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste and menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Charisma
{U}{U}{U} — Enchantment — Aura — rare
Enchant creature
Whenever enchanted creature deals damage to a creature, gain control of the other creature for as long as this Aura remains on the battlefield.

## Imposter Mech
{1}{U} — Artifact — Vehicle — 3/1 — rare
You may have this Vehicle enter as a copy of a creature an opponent controls, except it's a Vehicle artifact with crew 3 and it loses all other card types.
Crew 3

## Setessan Griffin
{4}{W} — Creature — Griffin — 3/2 — common
Flying
{2}{G}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Zacama, Primal Calamity
{6}{R}{G}{W} — Legendary Creature — Elder Dinosaur — 9/9 — mythic
Reach, vigilance, trample
When Zacama enters, if you cast it, untap all lands you control.
{2}{R}: Zacama deals 3 damage to target creature.
{2}{G}: Destroy target artifact or enchantment.
{2}{W}: You gain 3 life.

## Absorbing Man and Titania
{3}{R}{G} — Legendary Creature — Human Villain — 4/5 — rare
Double all damage that creature sources you control would deal.

## Shaman of the Pack
{1}{B}{G} — Creature — Elf Shaman — 3/2 — uncommon
When this creature enters, target opponent loses life equal to the number of Elves you control.

## Impulse
{1}{U} — Instant — common
Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Ludevic's Test Subject // Ludevic's Abomination
{1}{U} — Creature — Lizard Egg // Creature — Lizard Horror — 0/3 — rare
Defender
{1}{U}: Put a hatchling counter on this creature. Then if there are five or more hatchling counters on it, remove all of them and transform it. // Trample

## Clever Concealment
{2}{W}{W} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Any number of target nonland permanents you control phase out. (Treat them and anything attached to them as though they don't exist until your next turn.)

## Buried in the Garden
{2}{G}{W} — Enchantment — Aura — uncommon
Enchant land
When this Aura enters, exile target nonland permanent you don't control until this Aura leaves the battlefield.
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Archfiend of Depravity
{3}{B}{B} — Creature — Demon — 5/4 — rare
Flying
At the beginning of each opponent's end step, that player chooses up to two creatures they control, then sacrifices the rest.

## Benevolent Ancestor
{2}{W} — Creature — Spirit — 0/4 — common
Defender (This creature can't attack.)
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Tectonic Break
{X}{R}{R} — Sorcery — rare
Each player sacrifices X lands of their choice.

## Unravel the Aether
{1}{G} — Instant — uncommon
Choose target artifact or enchantment. Its owner shuffles it into their library.

## Malakir Familiar
{2}{B} — Creature — Bat — 2/1 — uncommon
Flying, deathtouch
Whenever you gain life, this creature gets +1/+1 until end of turn.

## Hornswoggle
{2}{U} — Instant — uncommon
Counter target creature spell. You create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Clone
{3}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield.

## Pawn of Ulamog
{1}{B}{B} — Creature — Vampire Shaman — 2/2 — uncommon
Whenever this creature or another nontoken creature you control dies, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Mnemonic Nexus
{3}{U} — Instant — uncommon
Each player shuffles their graveyard into their library.

## Vengeful Dreams
{W}{W} — Instant — rare
As an additional cost to cast this spell, discard X cards.
Exile X target attacking creatures.

## Reforge the Soul
{3}{R}{R} — Sorcery — rare
Each player discards their hand, then draws seven cards.
Miracle {1}{R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Essence Infusion
{1}{B} — Sorcery — common
Put two +1/+1 counters on target creature. It gains lifelink until end of turn.

## Voidmage Prodigy
{U}{U} — Creature — Human Wizard — 2/1 — special
{U}{U}, Sacrifice a Wizard: Counter target spell.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Rainbow Dash
{1}{R}{W} — Legendary Creature — Pegasus — 2/2 — mythic
Flying, haste
Whenever a creature you control with flying and/or haste attacks, you get 20% cooler. (You start at 0% coolness.)
Sonic Rainboom — {T}: If you're at least 100% cool, add {W}{U}{B}{R}{G}, draw a card, and reset your coolness.

## Spelunking
{2}{G} — Enchantment — uncommon
When this enchantment enters, draw a card, then you may put a land card from your hand onto the battlefield. If you put a Cave onto the battlefield this way, you gain 4 life.
Lands you control enter untapped.

## Happy Hogan, Bodyguard
{5}{U} — Legendary Creature — Human Advisor — 3/3 — uncommon
Vigilance
When Happy Hogan enters, the owner of target creature an opponent controls puts it into their library second from the top or on the bottom.

## Nishoba Brawler
{1}{G} — Creature — Cat Warrior — */3 — uncommon
Trample
Domain — Nishoba Brawler's power is equal to the number of basic land types among lands you control.

## Varchild, Betrayer of Kjeldor
{2}{R} — Legendary Creature — Human Knight — 3/3 — rare
Whenever Varchild deals combat damage to a player, that player creates that many 1/1 red Survivor creature tokens.
Survivors your opponents control can't block, and they can't attack you or planeswalkers you control.
When Varchild leaves the battlefield, gain control of all Survivors.

## Brimaz, Blight of Oreskos
{2}{W}{B} — Legendary Creature — Phyrexian Cat — 3/4 — mythic
Whenever you cast a Phyrexian creature or artifact creature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
At the beginning of each end step, if a Phyrexian died under your control this turn, proliferate.

## Poisoner's Apprentice
{2}{B} — Creature — Orc Warlock — 2/2 — uncommon
Infusion — When this creature enters, target creature an opponent controls gets -4/-4 until end of turn if you gained life this turn.

## War-Spike Changeling
{3}{R} — Creature — Shapeshifter — 3/3 — common
Changeling (This card is every creature type.)
{R}: This creature gains first strike until end of turn.

## Aspiring Champion
{3}{R} — Creature — Astartes Warrior — 3/3 — rare
Menace
Ruinous Ascension — When this creature deals combat damage to a player, sacrifice it. If you do, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield, then shuffle the rest into your library. If that creature is a Demon, it deals damage equal to its power to each opponent.

## Capashen Templar
{2}{W} — Creature — Human Knight — 2/2 — common
{W}: This creature gets +0/+1 until end of turn.

## Overtaker
{1}{U} — Creature — Merfolk Spellshaper — 1/1 — rare
{3}{U}, {T}, Discard a card: Untap target creature and gain control of it until end of turn. That creature gains haste until end of turn.

## Kuldotha Rebirth
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact.
Create three 1/1 red Goblin creature tokens.

## Monk's Fist
{2} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+0 and is a Monk in addition to its other types.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Crack Open
{2}{G} — Sorcery — common
Destroy target artifact or enchantment. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Eat to Extinction
{3}{B} — Instant — rare
Exile target creature or planeswalker. Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Contaminated Bond
{1}{B} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Whenever enchanted creature attacks or blocks, its controller loses 3 life.

## Protective Sphere
{2}{W} — Enchantment — common
{1}, Pay 1 life: Prevent all damage that would be dealt to you this turn by a source of your choice that shares a color with the mana spent on this activation cost. (Colorless mana prevents no damage.)

## Nimblewright Schematic
{2} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Construct artifact creature token.

## Korozda Gorgon
{3}{B}{G} — Creature — Gorgon — 2/5 — uncommon
Deathtouch
{2}, Remove a +1/+1 counter from a creature you control: Target creature gets -1/-1 until end of turn.

## Daze
{1}{U} — Instant — uncommon
You may return an Island you control to its owner's hand rather than pay this spell's mana cost.
Counter target spell unless its controller pays {1}.

## Prehistoric Pet
{W} — Creature — Dinosaur Ninja — 1/2 — rare
This creature can't be blocked by creatures with greater power.
{1}{W}, {T}: Return another target creature you control to its owner's hand. Activate only during your turn.

## Two-Headed Hellkite
{1}{W}{U}{B}{R}{G} — Creature — Dragon — 5/5 — rare
Flying, menace, haste
Whenever this creature attacks, draw two cards.

## Plated Onslaught
{3}{W}{W} — Instant — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Creatures you control get +2/+1 until end of turn.

## Blatant Thievery
{4}{U}{U}{U} — Sorcery — rare
For each opponent, gain control of target permanent that player controls.

## Flames of the Firebrand
{2}{R} — Sorcery — uncommon
Flames of the Firebrand deals 3 damage divided as you choose among one, two, or three targets.

## Bloodsworn Squire // Bloodsworn Knight
{3}{B} — Creature — Vampire Soldier // Creature — Vampire Knight — 3/3 — uncommon
{1}{B}, Discard a card: This creature gains indestructible until end of turn. Tap it. Then if there are four or more creature cards in your graveyard, transform this creature. (Damage and effects that say "destroy" don't destroy it.) // Bloodsworn Knight's power and toughness are each equal to the number of creature cards in your graveyard.
{1}{B}, Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

## Athreos, Shroud-Veiled
{4}{W}{B} — Legendary Enchantment Creature — God — 4/7 — mythic
Indestructible
As long as your devotion to white and black is less than seven, Athreos isn't a creature.
At the beginning of your end step, put a coin counter on another target creature.
Whenever a creature with a coin counter on it dies or is put into exile, return that card to the battlefield under your control.

## Akoum Hellhound
{R} — Creature — Elemental Dog — 0/1 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Augmenting Automaton
{1} — Artifact Creature — Construct — 1/1 — common
{1}{B}: This creature gets +1/+1 until end of turn.

## Hedron Blade
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature becomes blocked by one or more colorless creatures, it gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Molderhulk
{7}{B}{G} — Creature — Fungus Zombie — 6/6 — uncommon
Undergrowth — This spell costs {1} less to cast for each creature card in your graveyard.
When this creature enters, return target land card from your graveyard to the battlefield.

## Deepwood Denizen
{2}{G} — Creature — Elf Warrior — 3/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
{5}{G}, {T}: Draw a card. This ability costs {1} less to activate for each +1/+1 counter on creatures you control.

## Fell Beast of Mordor
{2}{B}{B} — Creature — Drake Beast — 3/3 — rare
Flying
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
Whenever this creature enters or attacks, target opponent loses X life and you gain X life, where X is the number of +1/+1 counters on it.

## Prosperous Innkeeper
{1}{G} — Creature — Halfling Citizen — 1/1 — uncommon
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever another creature you control enters, you gain 1 life.

## Hancock, Ghoulish Mayor
{2}{B} — Legendary Creature — Zombie Mutant Advisor — 2/1 — rare
Each other creature you control that's a Zombie or Mutant gets +X/+X, where X is the number of counters on Hancock.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Unexplored Territory
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Zealot il-Vec
{2}{W} — Creature — Human Rebel — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature attacks and isn't blocked, you may have it deal 1 damage to target creature. If you do, prevent all combat damage this creature would deal this turn.

## Kambal, Profiteering Mayor
{1}{W}{B} — Legendary Creature — Human Advisor — 2/4 — rare
Whenever one or more tokens your opponents control enter, for each of them, create a tapped token that's a copy of it. This ability triggers only once each turn.
Whenever one or more tokens you control enter, each opponent loses 1 life and you gain 1 life.

## Cinder Crawler
{1}{R} — Creature — Salamander — 1/2 — common
{R}: This creature gets +1/+0 until end of turn. Activate only if this creature is blocked.

## Danitha Capashen, Paragon
{2}{W} — Legendary Creature — Human Knight — 2/2 — uncommon
First strike, vigilance, lifelink
Aura and Equipment spells you cast cost {1} less to cast.

## Consumed by Greed
{1}{B}{B} — Instant — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Target opponent sacrifices a creature with the greatest power among creatures they control. If the gift was promised, return target creature card from your graveyard to your hand.

## Zimone, Quandrix Prodigy
{G}{U} — Legendary Creature — Human Wizard — 1/2 — uncommon
{1}, {T}: You may put a land card from your hand onto the battlefield tapped.
{4}, {T}: Draw a card. If you control eight or more lands, draw two cards instead.

## MACH-1, Swooping Scoundrel
{1}{B} — Legendary Artifact Creature — Human Villain — 1/3 — common
Flying
When MACH-1 enters and whenever you gain life, surveil 1. This ability triggers only once each turn. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Starving Revenant
{2}{B}{B} — Creature — Spirit Horror — 4/4 — rare
When this creature enters, surveil 2. Then for each card you put on top of your library, you draw a card and you lose 3 life.
Descend 8 — Whenever you draw a card, if there are eight or more permanent cards in your graveyard, target opponent loses 1 life and you gain 1 life.

## Sanctuary Blade
{2} — Artifact — Equipment — rare
As this Equipment becomes attached to a creature, choose a color.
Equipped creature gets +2/+0 and has protection from the last chosen color.
Equip {3}

## King Crab
{4}{U}{U} — Creature — Crab — 4/5 — uncommon
{1}{U}, {T}: Put target green creature on top of its owner's library.

## Somnophore
{2}{U}{U} — Creature — Illusion — 2/2 — rare
Flying
Whenever this creature deals damage to a player, tap target creature that player controls. That creature doesn't untap during its controller's untap step for as long as this creature remains on the battlefield.

## Defender en-Vec
{3}{W} — Creature — Human Cleric — 2/4 — common
Fading 4 (This creature enters with four fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this creature: Prevent the next 2 damage that would be dealt to any target this turn.

## Graven Dominator
{4}{W}{W} — Creature — Gargoyle — 4/4 — rare
Flying
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, each other creature has base power and toughness 1/1 until end of turn.

## Song of Serenity
{1}{G} — Enchantment — uncommon
Creatures that are enchanted can't attack or block.

## Mobile Homestead
{2} — Artifact — Vehicle — 3/3 — uncommon
This Vehicle has haste as long as you control a Mount.
Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Sea Drake
{2}{U} — Creature — Drake — 4/3 — uncommon
Flying
When this creature enters, return two target lands you control to their owner's hand.

## Gryff's Boon
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+0 and has flying.
{3}{W}: Return this card from your graveyard to the battlefield attached to target creature. Activate only as a sorcery.

## Ellywick Tumblestrum
{2}{G}{G} — Legendary Planeswalker — Ellywick — mythic
+1: Venture into the dungeon. (Enter the first room or advance to the next room.)
−2: Look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. If it's legendary, you gain 3 life. Put the rest on the bottom of your library in a random order.
−7: You get an emblem with "Creatures you control have trample and haste and get +2/+2 for each differently named dungeon you've completed."

## Bestial Incursion
{3}{G} — Sorcery — common
Create a 4/4 green Beast creature token with trample.
Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Dissenter's Deliverance
{1}{G} — Instant — common
Destroy target artifact.
Cycling {G} ({G}, Discard this card: Draw a card.)

## Seer of Stolen Sight
{2}{B} — Creature — Phyrexian Warlock — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever one or more artifacts and/or creatures you control are put into a graveyard from the battlefield, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Captain Lannery Storm
{2}{R} — Legendary Creature — Human Pirate — 2/2 — rare
Haste
Whenever Captain Lannery Storm attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever you sacrifice a Treasure, Captain Lannery Storm gets +1/+0 until end of turn.

## Arena Trickster
{3}{R} — Creature — Human Shaman — 3/3 — common
Whenever you cast your first spell during each opponent's turn, put a +1/+1 counter on this creature.

## Budoka Gardener // Dokai, Weaver of Life
{1}{G} — Creature — Human Monk // Legendary Creature — Human Monk — 2/1 — rare
{T}: You may put a land card from your hand onto the battlefield. If you control ten or more lands, flip this creature. // {4}{G}{G}, {T}: Create an X/X green Elemental creature token, where X is the number of lands you control.

## Thunder Dragon
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters, it deals 3 damage to each creature without flying.

## Mournful Zombie
{2}{B} — Creature — Zombie — 2/1 — common
{W}, {T}: Target player gains 1 life.

## Rockslide Elemental
{2}{R} — Creature — Elemental — 1/1 — uncommon
First strike
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Harvest Pyre
{1}{R} — Instant — common
As an additional cost to cast this spell, exile X cards from your graveyard.
Harvest Pyre deals X damage to target creature.

## Purgatory
{2}{W}{B} — Enchantment — rare
Whenever a nontoken creature is put into your graveyard from the battlefield, exile that card.
At the beginning of your upkeep, you may pay {4} and 2 life. If you do, return a card exiled with this enchantment to the battlefield.

## Slaughterhouse Bouncer
{4}{B} — Creature — Ogre Warrior — 3/3 — common
Hellbent — When this creature dies, if you have no cards in hand, target creature gets -3/-3 until end of turn.

## Mukotai Soulripper
{1}{B} — Artifact — Vehicle — 4/3 — rare
Whenever this Vehicle attacks, you may sacrifice another artifact or creature. If you do, put a +1/+1 counter on this Vehicle and it gains menace until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Gore Vassal
{2}{W} — Creature — Phyrexian Dog — 2/1 — uncommon
Sacrifice this creature: Put a -1/-1 counter on target creature. Then if that creature's toughness is 1 or greater, regenerate it.

## Soratami Mindsweeper
{3}{U} — Creature — Moonfolk Wizard — 1/4 — uncommon
Flying
{2}, Return a land you control to its owner's hand: Target player mills two cards.

## Zareth San, the Trickster
{3}{U}{B} — Legendary Creature — Merfolk Rogue — 4/4 — rare
Flash
{2}{U}{B}, Return an unblocked attacking Rogue you control to its owner's hand: Put this card from your hand onto the battlefield tapped and attacking.
Whenever Zareth San deals combat damage to a player, you may put target permanent card from that player's graveyard onto the battlefield under your control.

## Emeria Angel
{2}{W}{W} — Creature — Angel — 3/3 — rare
Flying
Landfall — Whenever a land you control enters, you may create a 1/1 white Bird creature token with flying.

## Orzhov Advokist
{2}{W} — Creature — Human Advisor — 1/4 — uncommon
At the beginning of your upkeep, each player may put two +1/+1 counters on a creature they control. If a player does, creatures that player controls can't attack you or planeswalkers you control until your next turn.

## Hammerheim Deadeye
{3}{R} — Creature — Giant Warrior — 3/3 — common
Echo {5}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, destroy target creature with flying.

## Prehistoric Turtlesaurus
{4}{G} — Creature — Mutant Ninja Turtle Dinosaur — 4/5 — common
This spell costs {1} less to cast if you control a creature with a +1/+1 counter on it.
Vigilance (Attacking doesn't cause this creature to tap.)

## Summoner's Pact
{0} — Instant — rare
Search your library for a green creature card, reveal it, put it into your hand, then shuffle.
At the beginning of your next upkeep, pay {2}{G}{G}. If you don't, you lose the game.

## Replication Technique
{4}{U} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
Create a token that's a copy of target permanent you control.

## Lore Drakkis
{1}{U}{R} — Creature — Lizard Beast — 2/3 — uncommon
Mutate {U/R}{U/R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, return target instant or sorcery card from your graveyard to your hand.

## Mintstrosity
{1}{B} — Creature — Horror — 3/1 — common
When this creature dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Mindwhisker
{2}{U} — Creature — Rat Wizard — 3/2 — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Threshold — As long as there are seven or more cards in your graveyard, creatures your opponents control get -1/-0.

## Bedevil
{B}{B}{R} — Instant — rare
Destroy target artifact, creature, or planeswalker.

## Avatar of Hope
{6}{W}{W} — Creature — Avatar — 4/9 — rare
If you have 3 or less life, this spell costs {6} less to cast.
Flying
This creature can block any number of creatures.

## Auriok Bladewarden
{1}{W} — Creature — Human Soldier — 1/1 — uncommon
{T}: Target creature gets +X/+X until end of turn, where X is this creature's power.

## Mirrorwing Dragon
{3}{R}{R} — Creature — Dragon — 4/5 — mythic
Flying
Whenever a player casts an instant or sorcery spell that targets only this creature, that player copies that spell for each other creature they control that the spell could target. Each copy targets a different one of those creatures.

## Lockjaw, Slobbering Teleporter
{1}{U} — Legendary Creature — Inhuman Dog Hero — 1/1 — rare
Vigilance
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, put a +1/+1 counter on Lockjaw. When you do, Lockjaw and up to one other target creature you control can't be blocked this turn.

## Refuse to Yield
{1}{W} — Instant — uncommon
Target creature gets +2/+7 until end of turn. Untap it.

## Entrancing Lyre
{3} — Artifact — uncommon
You may choose not to untap this artifact during your untap step.
{X}, {T}: Tap target creature with power X or less. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

## Kaslem's Stonetree // Kaslem's Strider
{2}{G} — Artifact // Artifact Creature — Golem — common
When this artifact enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom in a random order.
Craft with Cave {5}{G} ({5}{G}, Exile this artifact, Exile a Cave you control or a Cave card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) //

## Necra Sanctuary
{2}{B} — Enchantment — uncommon
At the beginning of your upkeep, if you control a green or white permanent, target player loses 1 life. If you control a green permanent and a white permanent, that player loses 3 life instead.

## Rayblade Trooper
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever a nontoken creature you control with a +1/+1 counter on it dies, create a 1/1 white Human Soldier creature token.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Granite Witness
{2}{W}{U} — Artifact Creature — Gargoyle Detective — 3/2 — common
Flying, vigilance
Disguise {W/U}{W/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, you may tap or untap target creature.

## Bloodcrazed Socialite
{3}{B} — Creature — Vampire — 3/3 — common
Menace
When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

## Covetous Elegy
{4}{W}{B} — Sorcery — rare
Each player chooses up to two creatures they control, then sacrifices the rest. Then you create a tapped Treasure token for each creature your opponents control.

## Calculated Dismissal
{2}{U} — Instant — common
Counter target spell unless its controller pays {3}.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, scry 2. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Spell Snuff
{1}{U}{U} — Instant — common
Counter target spell.
Fateful hour — If you have 5 or less life, draw a card.

## Kozilek's Shrieker
{2}{B} — Creature — Eldrazi Drone — 3/2 — common
Devoid (This card has no color.)
{C}: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures. {C} represents colorless mana.)

## Time to Feed
{2}{G} — Sorcery — common
Choose target creature an opponent controls. When that creature dies this turn, you gain 3 life. Target creature you control fights that creature. (Each deals damage equal to its power to the other.)

## Bigfin Bouncer
{3}{U} — Creature — Shark Pirate — 3/2 — common
When this creature enters, return target creature an opponent controls to its owner's hand.

## Fretwork Colony
{1}{B} — Creature — Insect — 1/1 — uncommon
This creature can't block.
At the beginning of your upkeep, put a +1/+1 counter on this creature and you lose 1 life.

## Sphere of Safety
{4}{W} — Enchantment — uncommon
Creatures can't attack you or planeswalkers you control unless their controller pays {X} for each of those creatures, where X is the number of enchantments you control.

## Katara's Reversal
{2}{U}{U} — Instant — rare
Counter up to four target spells and/or abilities.
Untap up to four target artifacts and/or creatures.

## Triumphant Adventurer
{W}{B} — Creature — Human Knight — 1/1 — rare
Deathtouch
During your turn, this creature has first strike.
Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

## Rhino's Rampage
{R/G} — Sorcery — uncommon
Target creature you control gets +1/+0 until end of turn. It fights target creature an opponent controls. When excess damage is dealt to the creature an opponent controls this way, destroy up to one target noncreature artifact with mana value 3 or less.

## Ardent Elementalist
{3}{R} — Creature — Human Shaman — 2/1 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Wreck Hunter
{B}{B} — Creature — Human Artificer — 2/2 — rare
Flash
When this creature enters, choose target player. You create a tapped Powerstone token for each nonland card in that player's graveyard that was put there from the battlefield this turn. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Protection Magic
{1}{W} — Instant — rare
Put a shield counter on each of up to three target creatures. (If a creature with a shield counter would be dealt damage or destroyed, remove a shield counter from it instead.)

## Blooming Blast
{1}{R} — Instant — uncommon
Gift a Treasure (You may promise an opponent a gift as you cast this spell. If you do, they create a Treasure token before its other effects. It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Blooming Blast deals 2 damage to target creature. If the gift was promised, Blooming Blast also deals 3 damage to that creature's controller.

## Quash
{2}{U}{U} — Instant — uncommon
Counter target instant or sorcery spell. Search its controller's graveyard, hand, and library for all cards with the same name as that spell and exile them. Then that player shuffles.

## Terramorph
{3}{G} — Sorcery — uncommon
Search your library for a basic land card, put it onto the battlefield, then shuffle.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Patriarch's Desire
{3}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/-2.
Threshold — Enchanted creature gets an additional +2/-2 as long as there are seven or more cards in your graveyard.

## Scourge of the Skyclaves
{1}{B} — Creature — Demon — */* — mythic
Kicker {4}{B}
When you cast this spell, if it was kicked, each player loses half their life, rounded up.
Scourge of the Skyclaves's power and toughness are each equal to 20 minus the highest life total among players.

## Mageta the Lion
{3}{W}{W} — Legendary Creature — Human Spellshaper — 3/3 — rare
{2}{W}{W}, {T}, Discard two cards: Destroy all creatures except for Mageta. Those creatures can't be regenerated.

## Matca Rioters
{2}{G} — Creature — Human Warrior — */* — common
Domain — Matca Rioters's power and toughness are each equal to the number of basic land types among lands you control.

## Step Between Worlds
{3}{U}{U} — Sorcery — rare
Each player may shuffle their hand and graveyard into their library. Each player who does draws seven cards. Exile Step Between Worlds.
Plot {4}{U}{U} (You may pay {4}{U}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Kitesail Cleric
{W} — Creature — Kor Cleric — 1/1 — uncommon
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Flying
When this creature enters, if it was kicked, tap up to two target creatures.

## Expedite
{R} — Instant — common
Target creature gains haste until end of turn.
Draw a card.

## The Binding of the Titans
{1}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each player mills three cards.
II — Exile up to two target cards from graveyards. For each creature card exiled this way, you gain 1 life.
III — Return target creature or land card from your graveyard to your hand.

## Shimmering Glasskite
{3}{U} — Creature — Spirit — 2/3 — common
Flying
Whenever this creature becomes the target of a spell or ability for the first time each turn, counter that spell or ability.

## Nasty Little Rabbit
{G} — Creature — Rabbit — 1/2 — uncommon
Ferocious — At the beginning of combat on your turn, if you control a creature with power 4 or greater, put a +1/+1 counter on this creature.

## Fodder Launch
{3}{B} — Kindred Sorcery — Goblin — uncommon
As an additional cost to cast this spell, sacrifice a Goblin.
Target creature gets -5/-5 until end of turn. Fodder Launch deals 5 damage to that creature's controller.

## Amy Pond
{2}{R} — Legendary Creature — Human — 2/2 — rare
Partner with Rory Williams (When this creature enters, target player may put Rory into their hand from their library, then shuffle.)
Whenever Amy Pond deals combat damage to a player, choose a suspended card you own and remove that many time counters from it.
Doctor's companion (You can have two commanders if the other is the Doctor.)

## Savor
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Elusive Krasis
{1}{G}{U} — Creature — Fish Mutant — 0/4 — uncommon
This creature can't be blocked.
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

## Ivory Giant
{5}{W}{W} — Creature — Giant — 3/4 — common
When this creature enters, tap all nonwhite creatures.
Suspend 5—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
