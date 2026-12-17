# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause

## Tags the engine can match

- `tokens`: Creature tokens (a wide board, creatures to sacrifice).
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
- `scry`: Scry sources, for payoffs that trigger on scry.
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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian).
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
- `auras`: Auras: cards that count, fetch or reward Auras (computed from the type line).
- `cycling`: Cycling cards (payoffs for cycling or discarding them).
- `treasure`: Treasure makers (cards that count or spend Treasures).
- `defender`: Creatures with defender (payoffs that count them or let them attack).
- `gold`: Multicolored cards (payoffs for casting or controlling them).
- `colorless`: Colorless spells and creatures ("colorless spells you cast", "another colorless creature").
- `untap`: Ways to untap it (inspired, "whenever this becomes untapped").
- `flash`: Instants and flash cards ("whenever you cast a spell during an opponent's turn").
- `activated-ability`: Creatures with activated abilities (cost reducers, "whenever you activate an ability").
- `dice`: Cards that roll dice ("whenever you roll one or more dice").
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
- `time-counters`: Moves time counters on other things (Rift Elemental, Timecrafting, Jhoira's Timebug): wants cards that carry them.
- `clues`: Wants Clues without making them: "sacrifice a Clue", "whenever you investigate" (Daring Sleuth, Erdwal Illuminator).
- `blood`: Spends Blood tokens without making them: "sacrifice a Blood token" (Wedding Security).
- `prepare`: Prepares other creatures, or copies prepared spells, and is no prepare creature itself (Skycoach Waypoint, Codie, Ravenous Codex).
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
- `modal`: Rewards choosing modes: "you face a dilemma as you choose modes" (Captain Benjamin Sisko, Seven of Nine, Elim Garak).
- `day-night`: Day and night cards: a card that asks whether it is day or night, and the daybound cards themselves (like with like).
- `attacks-alone`: More rewards for attacking alone (like with like: they all land on one attacker).
- `drain`: Ways to make the opponent lose life: cards that check whether an opponent lost life this turn (spectacle, bloodthirst, speed).
- `top-manipulation`: Ways to set up the top of your library: miracles, and cards that play or reveal the top card.
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw 
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `artifact-tokens`: Cards that make artifact tokens (for cards that count or reward artifact tokens, not artifacts in general).
- `lands-in-graveyard`: Ways to put your own lands into the graveyard (for cards that count, return or reward land cards there).
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs 
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that do
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:hu
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `removal`: Removal that kills ("whenever a creature an opponent controls dies"); supplied by the removal role.
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The p
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Priest of Forgotten Gods
{1}{B} — Creature — Human Cleric — 1/2 — rare
{T}, Sacrifice two other creatures: Any number of target players each lose 2 life and sacrifice a creature of their choice. You add {B}{B} and draw a card. (Activate only as an instant.)

## Herald of Secret Streams
{3}{U} — Creature — Merfolk Warrior — 2/3 — rare
Creatures you control with +1/+1 counters on them can't be blocked.

## Ribtruss Roaster
{4}{G} — Creature — Troll Druid — 3/3 — rare
Devour 1 (As this creature enters, you may sacrifice any number of creatures. This creature enters with that many +1/+1 counters on it.)
At the beginning of your end step, create a number of 1/1 black and green Pest creature tokens equal to the number of +1/+1 counters on this creature. They have "When this token dies, you gain 1 life."

## Vengeful Townsfolk
{2}{W} — Creature — Human Citizen — 3/3 — common
Whenever one or more other creatures you control die, put a +1/+1 counter on this creature.

## Prairie Dog
{1}{W} — Creature — Squirrel — 2/2 — uncommon
Lifelink
At the beginning of your end step, if you haven't cast a spell from your hand this turn, put a +1/+1 counter on this creature.
{4}{W}: Until end of turn, if you would put one or more +1/+1 counters on a creature you control, put that many plus one +1/+1 counters on it instead.

## Warhost's Frenzy
{2}{R} — Instant — uncommon
Kicker {B} (You may pay an additional {B} as you cast this spell.)
Creatures you control get +2/+0 until end of turn. If this spell was kicked, whenever a creature you control dies this turn, draw a card.

## Bound // Determined
{3}{B}{G} // {G}{U} — Instant // Instant — rare
Sacrifice a creature. Return up to X cards from your graveyard to your hand, where X is the number of colors that creature was. Exile this card. // Other spells you control can't be countered this turn.
Draw a card.

## Graft Surgeon
{2}{W} — Creature — Human Cleric — 2/2 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put its counters on up to one target creature you control.

## Phyrexian Vivisector
{1}{B} — Creature — Phyrexian Human — 2/2 — common
Whenever a creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Balance of Terror
{2}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy up to one other target artifact or enchantment.
II, III — Exile up to one other target permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Mordor on the March
{3}{B}{R} — Sorcery — rare
Exile a creature card from your graveyard. Create a token that's a copy of it. It gains haste until end of turn. Exile it at the beginning of the next end step.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Sneak Attack
{3}{R} — Enchantment — mythic
{R}: You may put a creature card from your hand onto the battlefield. That creature gains haste. Sacrifice the creature at the beginning of the next end step.

## Ezri Dax, Newly Joined
{1}{W} — Legendary Creature — Trill Advisor — 2/2 — rare
Flash
You may have Ezri Dax enter as a copy of any creature card in your graveyard that was put there from the battlefield this turn, except her name is Ezri Dax, Newly Joined and she's a legendary Trill in addition to her other types.

## Karai, Future of the Foot
{1}{W}{B} — Legendary Creature — Human Ninja — 3/3 — uncommon
Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
Whenever Karai deals combat damage to a player, return target creature card from your graveyard to your hand. If her sneak cost was paid this turn, instead return that card to the battlefield.

## Mystic Familiar
{1}{W} — Creature — Bird — 1/2 — common
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has protection from black.

## Windrider Wizard
{2}{U} — Creature — Human Wizard — 2/2 — common
Flying
Whenever you cast an instant, sorcery, or Wizard spell, you may draw a card. If you do, discard a card.

## Muse Vortex
{X}{U}{U} — Sorcery — rare
Exile the top X cards of your library. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. Then put the exiled instant and sorcery cards that weren't cast this way into your hand and the rest on the bottom of your library in a random order.

## Vampiric Rites
{B} — Enchantment — uncommon
{1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

## Ty Lee, Artful Acrobat
{2}{R} — Legendary Creature — Human Performer — 3/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Ty Lee attacks, you may pay {1}. When you do, target creature can't block this turn.

## Vrock
{3}{B}{B} — Creature — Bird Demon — 3/3 — uncommon
Flying
Toxic Spores — At the beginning of your end step, if a permanent you controlled left the battlefield this turn, each opponent loses 3 life.

## Foggy Swamp Visions
{1}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Exile X target creature cards from graveyards. For each creature card exiled this way, create a token that's a copy of it. At the beginning of your next end step, sacrifice those tokens.

## Cosmic Crucible
{4}{G}{U} — Enchantment — rare
At the beginning of your first main phase, add four mana in any combination of colors.
Whenever you cast a noncreature spell, you may copy it. You may choose new targets for the copy. Do this only once each turn. (A copy of a permanent spell becomes a token.)

## Stolen Identity
{4}{U}{U} — Sorcery — rare
Create a token that's a copy of target artifact or creature.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Bone Splinters
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature.

## Fetid Gargantua
{4}{B} — Creature — Horror — 4/4 — common
{2}{B}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Whenever one or more +1/+1 counters are put on this creature, you may draw two cards. If you do, you lose 2 life.

## Kheru Bloodsucker
{2}{B} — Creature — Vampire — 2/2 — uncommon
Whenever a creature you control with toughness 4 or greater dies, each opponent loses 2 life and you gain 2 life.
{2}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Spirit-Sister's Call
{3}{W}{B} — Enchantment — mythic
At the beginning of your end step, choose target permanent card in your graveyard. You may sacrifice a permanent that shares a card type with the chosen card. If you do, return the chosen card from your graveyard to the battlefield and it gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else."

## Bulette
{3}{G} — Creature — Beast — 3/3 — common
At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Ojer Pakpatiq, Deepest Epoch // Temple of Cyclical Time
{2}{U}{U} — Legendary Creature — God // Land — 4/3 — mythic
Flying
Whenever you cast an instant spell from your hand, it gains rebound. (Exile it as it resolves. At the beginning of your next upkeep, you may cast it from exile without paying its mana cost.)
When Ojer Pakpatiq dies, return it to the battlefield tapped and transformed under its owner's control with three time counters on it. // (Transforms from Ojer Pakpatiq, Deepest Epoch.)
{T}: Add {U}. Remove a time counter from this land.
{2}{U}, {T}: Transform this land. Activate only if it has no time counters on it and only as a sorcery.

## Scholar of New Horizons
{1}{W} — Creature — Human Scout — 1/1 — rare
This creature enters with a +1/+1 counter on it.
{T}, Remove a counter from a permanent you control: Search your library for a Plains card and reveal it. If an opponent controls more lands than you, you may put that card onto the battlefield tapped. If you don't put the card onto the battlefield, put it into your hand. Then shuffle.

## Witch's Oven
{1} — Artifact — uncommon
{T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Primeval Bounty
{5}{G} — Enchantment — mythic
Whenever you cast a creature spell, create a 3/3 green Beast creature token.
Whenever you cast a noncreature spell, put three +1/+1 counters on target creature you control.
Landfall — Whenever a land you control enters, you gain 3 life.

## Celestial Regulator
{1}{W}{U} — Creature — Angel Advisor — 2/3 — common
Flying
When this creature enters, choose target creature you don't control and tap it. If you control a creature with a counter on it, the chosen creature doesn't untap during its controller's next untap step.

## Perilous Research
{1}{U} — Instant — common
Draw two cards, then sacrifice a permanent.

## Splinter Twin
{2}{R}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{T}: Create a token that's a copy of this creature, except it has haste. Exile that token at the beginning of the next end step."

## Nexus of Becoming
{6} — Artifact — mythic
At the beginning of combat on your turn, draw a card. Then you may exile an artifact or creature card from your hand. If you do, create a token that's a copy of the exiled card, except it's a 3/3 Golem artifact creature in addition to its other types.

## Elite Arcanist
{3}{U} — Creature — Human Wizard — 1/1 — rare
When this creature enters, you may exile an instant card from your hand.
{X}, {T}: Copy the exiled card. You may cast the copy without paying its mana cost. X is the mana value of the exiled card.

## Ichor Synthesizer
{1}{U} — Creature — Phyrexian Wizard — 1/3 — common
Whenever you cast a noncreature spell, put an oil counter on this creature.
As long as this creature has four or more oil counters on it, it gets +2/+0 and can't be blocked.

## Corpse Cobble
{U}{B} — Instant — uncommon
As an additional cost to cast this spell, sacrifice any number of creatures.
Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Flamerush Rider
{4}{R} — Creature — Human Warrior — 3/3 — rare
Whenever this creature attacks, create a token that's a copy of another target attacking creature and that's tapped and attacking. Exile the token at end of combat.
Dash {2}{R}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Poison-Tip Archer
{2}{B}{G} — Creature — Elf Archer — 2/3 — uncommon
Reach (This creature can block creatures with flying.)
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever another creature dies, each opponent loses 1 life.

## Jarad, Golgari Lich Lord
{B}{B}{G}{G} — Legendary Creature — Zombie Elf — 2/2 — mythic
Jarad gets +1/+1 for each creature card in your graveyard.
{1}{B}{G}, Sacrifice another creature: Each opponent loses life equal to the sacrificed creature's power.
Sacrifice a Swamp and a Forest: Return this card from your graveyard to your hand.

## Gran Pulse Ochu
{G} — Creature — Plant Beast — 1/1 — common
Deathtouch
{8}: Until end of turn, this creature gets +1/+1 for each permanent card in your graveyard.

## Dimir House Guard
{3}{B} — Creature — Skeleton — 2/3 — common
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Sacrifice a creature: Regenerate this creature.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Chulane, Teller of Tales
{2}{G}{W}{U} — Legendary Creature — Human Druid — 2/4 — mythic
Vigilance
Whenever you cast a creature spell, draw a card, then you may put a land card from your hand onto the battlefield.
{3}, {T}: Return target creature you control to its owner's hand.

## Power Pack
{1}{R}{G}{W}{U} — Legendary Creature — Human Hero — 4/4 — rare
Flying, vigilance, trample, haste
Whenever Power Pack deals combat damage to a player, exile target instant or sorcery card from your graveyard chosen at random. At the beginning of your next upkeep, you may cast that card without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Distended Mindbender
{8} — Creature — Eldrazi Insect — 5/5 — rare
Emerge {5}{B}{B} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, target opponent reveals their hand. You choose from it a nonland card with mana value 3 or less and a card with mana value 4 or greater. That player discards those cards.

## Deadwood Treefolk
{5}{G} — Creature — Treefolk — 3/6 — uncommon
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature enters or leaves the battlefield, return another target creature card from your graveyard to your hand.

## Battle-Scarred Survivalist
{1}{B} — Creature — Klingon Scout — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature dies, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Cresting Mosasaurus
{6}{U}{U} — Creature — Dinosaur — 4/8 — rare
Emerge {6}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When this creature enters, if you cast it, return each non-Dinosaur creature to its owner's hand.

## Havoc Jester
{4}{R} — Creature — Devil — 5/5 — uncommon
Whenever you sacrifice a permanent, this creature deals 1 damage to any target.

## Warehouse Thief
{3}{R} — Creature — Tiefling Rogue — 4/2 — common
{2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

## Obsessive Pursuit
{1}{B} — Enchantment — rare
When this enchantment enters and at the beginning of your upkeep, you lose 1 life and create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you attack, put X +1/+1 counters on target attacking creature, where X is the number of permanents you've sacrificed this turn. If X is three or more, that creature gains lifelink until end of turn.

## Demon of Dark Schemes
{3}{B}{B}{B} — Creature — Demon — 5/5 — mythic
Flying
When this creature enters, all other creatures get -2/-2 until end of turn.
Whenever another creature dies, you get {E} (an energy counter).
{2}{B}, Pay {E}{E}{E}{E}: Put target creature card from a graveyard onto the battlefield tapped under your control.

## Meltstrider Eulogist
{2}{G} — Creature — Insect Soldier — 3/3 — uncommon
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Skullport Merchant
{2}{B} — Creature — Dwarf Citizen — 1/4 — uncommon
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
{1}{B}, Sacrifice another creature or a Treasure: Draw a card.

## Otherworldly Journey
{1}{W} — Instant — Arcane — common
Exile target creature. At the beginning of the next end step, return that card to the battlefield under its owner's control with a +1/+1 counter on it.

## Rite of Undoing
{4}{U} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Return target nonland permanent you control and target nonland permanent you don't control to their owners' hands.

## Flame Discharge
{X}{R} — Instant — uncommon
Flame Discharge deals X damage to target creature or planeswalker. If you controlled a modified creature as you cast this spell, it deals X plus 2 damage instead. (Equipment, Auras you control, and counters are modifications.)

## Song of the Worldsoul
{4}{W}{W} — Enchantment — rare
Whenever you cast a spell, populate. (Create a token that's a copy of a creature token you control.)

## Niv-Mizzet, Parun
{U}{U}{U}{R}{R}{R} — Legendary Creature — Dragon Wizard — 5/5 — rare
This spell can't be countered.
Flying
Whenever you draw a card, Niv-Mizzet deals 1 damage to any target.
Whenever a player casts an instant or sorcery spell, you draw a card.

## Djinn Illuminatus
{5}{U/R}{U/R} — Creature — Djinn — 3/5 — rare
({U/R} can be paid with either {U} or {R}.)
Flying
Each instant and sorcery spell you cast has replicate. The replicate cost is equal to its mana cost. (When you cast it, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)

## Taborax, Hope's Demise
{2}{B} — Legendary Creature — Demon Cleric — 2/2 — rare
Flying
Taborax has lifelink as long as it has five or more +1/+1 counters on it.
Whenever another nontoken creature you control dies, put a +1/+1 counter on Taborax. If that creature was a Cleric, you may draw a card. If you do, you lose 1 life.

## Omenport Vigilante
{1}{W} — Creature — Human Mercenary — 2/2 — uncommon
This creature has double strike as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Revelation of Power
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it has a counter on it, it also gains flying and lifelink until end of turn.

## Organ Grinder
{2}{B} — Creature — Zombie — 3/1 — common
{T}, Exile three cards from your graveyard: Target player loses 3 life.

## Junkyard Genius
{1}{B}{R} — Creature — Human Artificer — 2/2 — uncommon
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

## Rage Forger
{2}{R} — Creature — Elemental Shaman — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on each other Shaman creature you control.
Whenever a creature you control with a +1/+1 counter on it attacks, you may have that creature deal 1 damage to target player or planeswalker.

## Deepwood Denizen
{2}{G} — Creature — Elf Warrior — 3/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
{5}{G}, {T}: Draw a card. This ability costs {1} less to activate for each +1/+1 counter on creatures you control.

## Serum Sovereign
{4}{U} — Creature — Phyrexian Sphinx — 4/4 — rare
Flying
Whenever you cast a noncreature spell, put an oil counter on this creature.
{U}, Remove an oil counter from this creature: Draw a card, then scry 2.

## Renet, Temporal Apprentice
{3}{U}{U} — Legendary Creature — Human Wizard — 4/3 — rare
Flash
When Renet enters, return each other nonland permanent that entered this turn to its owner's hand.

## Mindleech Ghoul
{1}{B} — Creature — Zombie — 2/2 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, each opponent exiles a card from their hand.

## Chlorophant
{G}{G}{G} — Creature — Elemental — 1/1 — rare
At the beginning of your upkeep, you may put a +1/+1 counter on this creature.
Threshold — As long as there are seven or more cards in your graveyard, this creature has "At the beginning of your upkeep, you may put another +1/+1 counter on this creature."

## Scavenger Drake
{3}{B} — Creature — Drake — 1/1 — uncommon
Flying
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Hurkyl's Final Meditation
{4}{U}{U}{U} — Instant — rare
During turns other than yours, this spell costs {3} more to cast.
Return all nonland permanents to their owners' hands. End the turn. (Exile all spells and abilities from the stack, including this card. The player whose turn it is discards down to their maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Angel of Condemnation
{2}{W}{W} — Creature — Angel — 3/3 — rare
Flying, vigilance
{2}{W}, {T}: Exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.
{2}{W}, {T}, Exert this creature: Exile another target creature until this creature leaves the battlefield. (An exerted creature won't untap during your next untap step.)

## Boilerbilges Ripper
{4}{R} — Creature — Human Assassin — 4/4 — common
When this creature enters, you may sacrifice another creature or enchantment. When you do, this creature deals 2 damage to any target.

## Ooze Flux
{3}{G} — Enchantment — rare
{1}{G}, Remove one or more +1/+1 counters from among creatures you control: Create an X/X green Ooze creature token, where X is the number of +1/+1 counters removed this way.

## Lier, Disciple of the Drowned
{3}{U}{U} — Legendary Creature — Human Wizard — 3/4 — mythic
Spells can't be countered.
Each instant and sorcery card in your graveyard has flashback. The flashback cost is equal to that card's mana cost.

## Patrolling Peacemaker
{2}{W} — Artifact Creature — Robot Soldier — 0/0 — rare
This creature enters with two +1/+1 counters on it.
Whenever an opponent commits a crime, proliferate. (They commit a crime if they target an opponent, anything an opponent controls, and/or cards in an opponent's graveyard. To proliferate, you choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Gimli, Mournful Avenger
{1}{R}{G} — Legendary Creature — Dwarf Warrior — 3/2 — rare
Gimli has indestructible as long as two or more creatures died under your control this turn.
Whenever another creature you control dies, put a +1/+1 counter on Gimli. When this ability resolves for the third time this turn, Gimli fights up to one target creature you don't control.

## Kuon, Ogre Ascendant // Kuon's Essence
{B}{B}{B} — Legendary Creature — Ogre Monk // Legendary Enchantment — 2/4 — rare
At the beginning of the end step, if three or more creatures died this turn, flip Kuon. // At the beginning of each player's upkeep, that player sacrifices a creature of their choice.

## Embalmed Ascendant
{1}{W}{B} — Creature — Zombie — 1/2 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this creature enters, create a 2/2 black Zombie creature token.
Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

## Renegade Bull
{4}{R} — Creature — Ox — 0/5 — rare
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.
Whenever this creature attacks, exile up to one target instant or sorcery card from your graveyard and copy it. You may cast the copy without paying its mana cost.

## Extus, Oriq Overlord // Awaken the Blood Avatar
{1}{W}{B}{B} — Legendary Creature — Human Warlock // Sorcery — 2/4 — mythic
Double strike
Magecraft — Whenever you cast or copy an instant or sorcery spell, return target nonlegendary creature card from your graveyard to your hand. // As an additional cost to cast this spell, you may sacrifice any number of creatures. This spell costs {2} less to cast for each creature sacrificed this way.
Each opponent sacrifices a creature of their choice. Create a 3/6 black and red Avatar creature token with haste and "Whenever this token attacks, it deals 3 damage to each opponent."

## Abbot of Keral Keep
{1}{R} — Creature — Human Monk — 2/1 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, exile the top card of your library. Until end of turn, you may play that card.

## Arena Trickster
{3}{R} — Creature — Human Shaman — 3/3 — common
Whenever you cast your first spell during each opponent's turn, put a +1/+1 counter on this creature.

## Practiced Scrollsmith
{R}{R/W}{W} — Creature — Dwarf Cleric — 3/2 — uncommon
First strike
When this creature enters, exile target noncreature, nonland card from your graveyard. Until the end of your next turn, you may cast that card.

## Disappearing Act
{1}{U}{U} — Instant — uncommon
As an additional cost to cast this spell, return a permanent you control to its owner's hand.
Counter target spell.

## Pure Energy
{1}{W} — Sorcery — common
Distribute two +1/+1 counters among one or two target creatures.
Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Haliya, Ascendant Cadet
{2}{G}{W}{W} — Legendary Creature — Human Soldier — 3/3 — uncommon
Whenever Haliya enters or attacks, put a +1/+1 counter on target creature you control.
Whenever one or more creatures you control with +1/+1 counters on them deal combat damage to a player, draw a card.

## Twinferno
{1}{R} — Instant — uncommon
Choose one —
• When you cast your next instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
• Target creature you control gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Preston, the Vanisher
{3}{W} — Legendary Creature — Rabbit Wizard — 2/5 — rare
Whenever another nontoken creature you control enters, if it wasn't cast, create a token that's a copy of that creature, except it's a 0/1 white Illusion.
{1}{W}, Sacrifice five Illusions: Exile target nonland permanent.

## Slum Reaper
{3}{B} — Creature — Horror — 4/2 — common
When this creature enters, each player sacrifices a creature of their choice.

## Vindictive Flamestoker
{R} — Creature — Phyrexian Wizard — 1/2 — rare
Whenever you cast a noncreature spell, put an oil counter on this creature.
{6}{R}, Sacrifice this creature: Discard your hand, then draw four cards. This ability costs {1} less to activate for each oil counter on this creature.

## Kavaron Skywarden
{4}{R} — Creature — Kavu Soldier — 4/5 — common
Reach
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

## Vivien on the Hunt
{4}{G}{G} — Legendary Planeswalker — Vivien — mythic
+2: You may sacrifice a creature. If you do, search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put it onto the battlefield, then shuffle.
+1: Mill five cards, then put any number of creature cards milled this way into your hand.
−1: Create a 4/4 green Rhino Warrior creature token.

## Jace, the Living Guildpact
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Look at the top two cards of your library. Put one of them into your graveyard.
−3: Return another target nonland permanent to its owner's hand.
−8: Each player shuffles their hand and graveyard into their library. You draw seven cards.

## Way of the Deathbringer
{2}{B} — Legendary Enchantment — uncommon
When Way of the Deathbringer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−2]: You may sacrifice a creature. If you do, create a 4/4 green Beast creature token with trample."

## Rockslide Sorcerer
{3}{R} — Creature — Human Wizard Sorcerer — 3/3 — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, this creature deals 1 damage to any target.

## Vesuvan Shapeshifter
{3}{U}{U} — Creature — Shapeshifter — 0/0 — rare
As this creature enters or is turned face up, you may choose another creature on the battlefield. If you do, until this creature is turned face down, it becomes a copy of that creature, except it has "At the beginning of your upkeep, you may turn this creature face down."
Morph {1}{U}

## Sanguine Spy
{2}{B} — Creature — Vampire Rogue — 2/3 — rare
Menace, lifelink
{1}, Sacrifice another creature: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
At the beginning of your end step, if there are five or more mana values among cards in your graveyard, you may pay 2 life. If you do, draw a card.

## Marionette Apprentice
{1}{B} — Creature — Human Artificer — 1/2 — uncommon
Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
Whenever another creature or artifact you control is put into a graveyard from the battlefield, each opponent loses 1 life.

## Spectacular Skywhale
{2}{U}{R} — Creature — Elemental Whale — 1/4 — uncommon
Flying
Opus — Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn. If five or more mana was spent to cast that spell, put three +1/+1 counters on this creature instead.

## Psychic Spiral
{4}{U} — Instant — uncommon
Shuffle all cards from your graveyard into your library. Target player mills that many cards.

## Colfenor, the Last Yew
{3}{W}{B}{G} — Legendary Creature — Treefolk Shaman — 3/7 — rare
Reach, vigilance
Whenever Colfenor or another creature you control dies, return up to one other target creature card with lesser toughness from your graveyard to your hand.

## Nivix Guildmage
{U}{R} — Creature — Human Wizard — 2/2 — uncommon
{1}{U}{R}: Draw a card, then discard a card.
{2}{U}{R}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Xande, Dark Mage
{2}{U}{B} — Legendary Creature — Human Wizard — 3/3 — rare
Menace (This creature can't be blocked except by two or more creatures.)
Xande gets +1/+1 for each noncreature, nonland card in your graveyard.

## Quandrix Pledgemage
{1}{G/U}{G/U} — Creature — Merfolk Druid — 2/2 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on this creature.

## Hardbristle Bandit
{1}{G} — Creature — Plant Rogue — 1/1 — common
{T}: Add one mana of any color.
Whenever you commit a crime, untap this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Thunder Salvo
{1}{R} — Instant — common
Thunder Salvo deals X damage to target creature, where X is 2 plus the number of other spells you've cast this turn.

## Plan for All Outcomes
{3}{U} — Enchantment — uncommon
When this enchantment enters, the owner of up to one other target nonland permanent puts it on their choice of the top or bottom of their library.
Whenever you cast your first noncreature spell each turn, empower Jace 1. (Put a loyalty counter on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Natural Order
{2}{G}{G} — Sorcery — mythic
As an additional cost to cast this spell, sacrifice a green creature.
Search your library for a green creature card, put it onto the battlefield, then shuffle.

## Voyager Staff
{1} — Artifact — uncommon
{2}, Sacrifice this artifact: Exile target creature. Return the exiled card to the battlefield under its owner's control at the beginning of the next end step.

## God-Pharaoh's Gift
{7} — Artifact — rare
At the beginning of combat on your turn, you may exile a creature card from your graveyard. If you do, create a token that's a copy of that card, except it's a 4/4 black Zombie. It gains haste until end of turn.

## Felothar, Dawn of the Abzan
{W}{B}{G} — Legendary Creature — Human Warrior — 3/3 — rare
Trample
Whenever Felothar enters or attacks, you may sacrifice a nonland permanent. When you do, put a +1/+1 counter on each creature you control.

## Erratic Cyclops
{3}{R} — Creature — Cyclops Shaman — 0/8 — rare
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

## Servant of the Scale
{G} — Creature — Human Soldier — 0/0 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put X +1/+1 counters on target creature you control, where X is the number of +1/+1 counters on this creature.

## Get Out
{U}{U} — Instant — uncommon
Choose one —
• Counter target creature or enchantment spell.
• Return one or two target creatures and/or enchantments you own to your hand.

## Magus of the Bridge
{B}{B}{B} — Creature — Human Wizard — 4/4 — rare
Whenever a nontoken creature is put into your graveyard from the battlefield, create a 2/2 black Zombie creature token.
When a creature is put into an opponent's graveyard from the battlefield, exile this creature.

## Ecstatic Awakener // Awoken Demon
{B} — Creature — Human Wizard // Creature — Demon — 1/1 — common
{2}{B}, Sacrifice another creature: Draw a card, then transform this creature. Activate only once each turn. //

## Helm of the Host
{4} — Legendary Artifact — Equipment — rare
At the beginning of combat on your turn, create a token that's a copy of equipped creature, except the token isn't legendary. That token gains haste.
Equip {5}

## Gelectrode
{1}{U}{R} — Creature — Weird — 0/1 — uncommon
{T}: This creature deals 1 damage to any target.
Whenever you cast an instant or sorcery spell, you may untap this creature.

## Horned Kavu
{R}{G} — Creature — Kavu — 3/4 — common
When this creature enters, return a red or green creature you control to its owner's hand.

## Reaper from the Abyss
{3}{B}{B}{B} — Creature — Demon — 6/6 — mythic
Flying
Morbid — At the beginning of each end step, if a creature died this turn, destroy target non-Demon creature.

## Flare of Duplication
{1}{R}{R} — Instant — rare
You may sacrifice a nontoken red creature rather than pay this spell's mana cost.
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Riptide Gearhulk
{1}{W}{W}{U}{U} — Artifact Creature — Construct — 2/5 — mythic
Double strike
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, for each opponent, put up to one target nonland permanent that player controls into its owner's library third from the top.

## Crystal, Inhuman Princess
{1}{R}{G} — Legendary Creature — Inhuman Noble Hero — 2/3 — rare
Flying
Whenever you cast a noncreature spell, Crystal deals X damage to each opponent, where X is the number of colors that spell is.
{T}: Add {R}, {G}, {W}, or {U}.

## Moritte of the Frost
{2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter — 0/0 — uncommon
Changeling (This card is every creature type.)
You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

## Informed Inkwright
{1}{W} — Creature — Human Wizard — 2/2 — rare
Vigilance
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, create a 1/1 white and black Inkling creature token with flying.

## Demon of Catastrophes
{2}{B}{B} — Creature — Demon — 6/6 — rare
As an additional cost to cast this spell, sacrifice a creature.
Flying, trample

## Don & Raph, Hard Science
{1}{U/R}{U/R} — Legendary Creature — Mutant Ninja Turtle — 2/4 — rare
Menace
Whenever Don & Raph attack, the next noncreature spell you cast this turn has affinity for artifacts. (It costs {1} less to cast for each artifact you control.)

## Saffi Eriksdotter
{G}{W} — Legendary Creature — Human Scout — 2/2 — rare
Sacrifice Saffi Eriksdotter: When target creature is put into your graveyard this turn, return that card to the battlefield.

## Baxter, Fly in the Ointment
{3}{U} — Legendary Creature — Insect Mutant Scientist — 2/2 — rare
Whenever Baxter enters or attacks, each creature you control with a counter on it gains flying until end of turn.
Whenever you draw a card, put a +1/+1 counter on Baxter.

## Goblin Dark-Dwellers
{3}{R}{R} — Creature — Goblin — 4/4 — rare
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, you may cast target instant or sorcery card with mana value 3 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Deadly Brew
{B}{G} — Sorcery — uncommon
Each player sacrifices a creature or planeswalker of their choice. If you sacrificed a permanent this way, you may return another permanent card from your graveyard to your hand.

## Minister of Pain
{2}{B} — Creature — Human Shaman — 2/3 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, creatures your opponents control get -1/-1 until end of turn.

## Merfolk Skydiver
{G}{U} — Creature — Merfolk Mutant — 1/1 — uncommon
Flying
When this creature enters, put a +1/+1 counter on target creature you control.
{3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Unruly Mob
{1}{W} — Creature — Human — 1/1 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Goliath Daydreamer
{2}{R}{R} — Creature — Giant Wizard — 4/4 — rare
Whenever you cast an instant or sorcery spell from your hand, exile that card with a dream counter on it instead of putting it into your graveyard as it resolves.
Whenever this creature attacks, you may cast a spell from among cards you own in exile with dream counters on them without paying its mana cost.

## Uncivil Unrest
{4}{R} — Enchantment — rare
Nontoken creatures you control have riot. (They enter with your choice of a +1/+1 counter or haste.)
If a creature you control with a +1/+1 counter on it would deal damage to a permanent or player, it deals double that damage instead.

## Warden of the Eye
{2}{U}{R}{W} — Creature — Djinn Wizard — 3/3 — uncommon
When this creature enters, return target noncreature, nonland card from your graveyard to your hand.

## Lunar Hatchling
{4}{G}{U} — Creature — Alien Beast — 6/6 — rare
Flying, trample
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)
Escape—{4}{G}{U}, Exile a land you control, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Jackdaw Savior
{2}{W} — Creature — Bird Cleric — 3/1 — rare
Flying
Whenever this creature or another creature you control with flying dies, return another target creature card with lesser mana value from your graveyard to the battlefield.

## Dragon's Herald
{R} — Creature — Goblin Shaman — 1/1 — uncommon
{2}{R}, {T}, Sacrifice a black creature, a red creature, and a green creature: Search your library for a card named Hellkite Overlord, put it onto the battlefield, then shuffle.

## Distinguished Conjurer
{1}{W} — Creature — Human Wizard — 1/2 — uncommon
Whenever another creature you control enters, you gain 1 life.
{4}{W}, {T}: Exile another target creature you control, then return it to the battlefield under its owner's control.

## Hogaak, Arisen Necropolis
{5}{B/G}{B/G} — Legendary Creature — Avatar — 8/8 — rare
You can't spend mana to cast this spell.
Convoke, delve (Each creature you tap while casting this spell pays for {1} or one mana of that creature's color. Each card you exile from your graveyard pays for {1}.)
You may cast this card from your graveyard.
Trample

## Arthur, Marigold Knight
{2}{U}{R}{W} — Legendary Creature — Mouse Knight — 4/5 — mythic
Haste
Whenever Arthur and at least one other creature attack, look at the top six cards of your library. You may put a creature card from among them onto the battlefield tapped and attacking. Put the rest on the bottom of your library in a random order. Return that creature to its owner's hand at end of combat.

## Caldera Pyremaw
{3}{R}{R} — Creature — Dragon — 3/3 — rare
Flying
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. Then this creature deals damage equal to its power to target opponent.

## Collected Conjuring
{2}{U}{R} — Sorcery — rare
Exile the top six cards of your library. You may cast up to two sorcery spells with mana value 3 or less from among them without paying their mana costs. Put the exiled cards not cast this way on the bottom of your library in a random order.

## Hydra Trainer
{1}{G} — Creature — Human Warrior — 1/1 — uncommon
You may exert this creature as it attacks. When you do, target creature gets +X/+X until end of turn, where X is the number of counters on permanents you control. (An exerted creature won't untap during your next untap step.)
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)

## The Apprentice's Folly
{2}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Choose target nontoken creature you control that doesn't have the same name as a token you control. Create a token that's a copy of it, except it isn't legendary, is a Reflection in addition to its other types, and has haste.
III — Sacrifice all Reflections you control.

## Yarok's Wavecrasher
{3}{U} — Creature — Elemental — 4/4 — uncommon
When this creature enters, return another creature you control to its owner's hand.

## Sakashima's Student
{2}{U}{U} — Creature — Human Ninja — 0/0 — rare
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
You may have this creature enter as a copy of any creature on the battlefield, except it's a Ninja in addition to its other creature types.

## Fresh Meat
{3}{G} — Instant — rare
Create a 3/3 green Beast creature token for each creature put into your graveyard from the battlefield this turn.

## Quistis Trepe
{2}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
Blue Magic — When Quistis Trepe enters, you may cast target instant or sorcery card from a graveyard, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead.

## Cryptic Serpent
{5}{U}{U} — Creature — Serpent — 6/5 — common
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.

## Silk, Web Weaver
{2}{G}{W} — Legendary Creature — Spider Human Hero — 3/5 — rare
Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
Whenever you cast a creature spell, create a 1/1 green and white Human Citizen creature token.
{3}{G}{W}: Creatures you control get +2/+2 and gain vigilance until end of turn.

## Grim Reaper's Sprint
{4}{R} — Enchantment — Aura — rare
Morbid — This spell costs {3} less to cast if a creature died this turn.
Enchant creature
When this Aura enters, untap each creature you control. If it's your main phase, there is an additional combat phase after this phase.
Enchanted creature gets +2/+2 and has haste.

## Agent of Treachery
{5}{U}{U} — Creature — Human Rogue — 2/3 — rare
When this creature enters, gain control of target permanent.
At the beginning of your end step, if you control three or more permanents you don't own, draw three cards.

## Summoning Station
{7} — Artifact — rare
{T}: Create a 2/2 colorless Pincher creature token.
Whenever an artifact is put into a graveyard from the battlefield, you may untap this artifact.

## Skybind
{3}{W}{W} — Enchantment — rare
Constellation — Whenever this enchantment or another enchantment you control enters, exile target nonenchantment permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Broodspinner
{B}{G} — Creature — Spider — 2/3 — uncommon
Reach
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
{4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

## Ravenous Amulet
{2} — Artifact — uncommon
{1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
{4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

## Geometric Nexus
{2} — Artifact — rare
Whenever a player casts an instant or sorcery spell, put a number of charge counters on this artifact equal to that spell's mana value.
{6}, {T}, Remove all charge counters from this artifact: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of charge counters removed this way.

## Barrin, Master Wizard
{1}{U}{U} — Legendary Creature — Human Wizard — 1/1 — rare
{2}, Sacrifice a permanent: Return target creature to its owner's hand.

## Empty the Warrens
{3}{R} — Sorcery — common
Create two 1/1 red Goblin creature tokens.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Reno and Rude
{1}{B} — Legendary Creature — Human Assassin — 2/1 — uncommon
Menace
Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

## Oversold Cemetery
{1}{B} — Enchantment — rare
At the beginning of your upkeep, if you have four or more creature cards in your graveyard, you may return target creature card from your graveyard to your hand.

## Spider-Sense
{1}{U} — Instant — rare
Web-slinging {U} (You may cast this spell for {U} if you also return a tapped creature you control to its owner's hand.)
Counter target instant spell, sorcery spell, or triggered ability.

## Umara Wizard // Umara Skyfalls
{4}{U} — Creature — Merfolk Wizard // Land — 4/3 — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, this creature gains flying until end of turn. // This land enters tapped.
{T}: Add {U}.

## Rakdos, the Muscle
{2}{B}{B}{R} — Legendary Creature — Demon Mercenary — 6/5 — mythic
Flying, trample
Whenever you sacrifice another creature, exile cards equal to its mana value from the top of target player's library. Until your next end step, you may play those cards, and mana of any type can be spent to cast those spells.
Sacrifice another creature: Rakdos gains indestructible until end of turn. Tap it. Activate only once each turn.

## Kindle the Inner Flame
{3}{R} — Kindred Sorcery — Elemental — uncommon
Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

## Malakir Cullblade
{1}{B} — Creature — Vampire Warrior — 1/1 — uncommon
Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

## Mercurial Spelldancer
{1}{U} — Creature — Phyrexian Rogue — 2/1 — rare
This creature can't be blocked.
Whenever you cast a noncreature spell, put an oil counter on this creature.
Whenever this creature deals combat damage to a player, you may remove two oil counters from it. If you do, when you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Eyes of the Watcher
{2}{U} — Enchantment — uncommon
Whenever you cast an instant or sorcery spell, you may pay {1}. If you do, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Deathrite Shaman
{B/G} — Creature — Elf Shaman — 1/2 — rare
{T}: Exile target land card from a graveyard. Add one mana of any color. (Activate only as an instant.)
{B}, {T}: Exile target instant or sorcery card from a graveyard. Each opponent loses 2 life.
{G}, {T}: Exile target creature card from a graveyard. You gain 2 life.

## Avacyn, Angel of Horror
{5}{B}{B}{B} — Legendary Creature — Angel — 8/8 — rare
Flying, deathtouch
Whenever Avacyn or another nontoken creature you control dies, return that card to the battlefield under your control at the beginning of the next end step.

## Chandra Ablaze
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Discard a card. If a red card is discarded this way, Chandra deals 4 damage to any target.
−2: Each player discards their hand, then draws three cards.
−7: Cast any number of red instant and/or sorcery cards from your graveyard without paying their mana costs.

## Growth-Chamber Guardian
{1}{G} — Creature — Elf Crab Warrior — 2/2 — rare
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Whenever one or more +1/+1 counters are put on this creature, you may search your library for a card named Growth-Chamber Guardian, reveal it, put it into your hand, then shuffle.

## Fortune, Loyal Steed
{2}{W} — Legendary Creature — Beast Mount — 2/4 — rare
When Fortune enters, scry 2.
Whenever Fortune attacks while saddled, at end of combat, exile it and up to one creature that saddled it this turn, then return those cards to the battlefield under their owner's control.
Saddle 1

## Meatsqueak, Hoard Lord
{2}{G} — Legendary Creature — Squirrel — 2/3 — rare
Whenever another creature dies, create a Food token. This ability triggers only once each turn. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
For every seven Foods you control, Squirrels you control get +3/+3.

## Witherbloom Pledgemage
{3}{B/G}{B/G} — Creature — Treefolk Warlock — 5/5 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, you gain 1 life.

## Flock Impostor
{2}{W} — Creature — Shapeshifter — 2/2 — uncommon
Changeling (This card is every creature type.)
Flash
Flying
When this creature enters, return up to one other target creature you control to its owner's hand.

## Obstinate Gargoyle
{1}{W}{B} — Artifact Creature — Gargoyle — 2/2 — common
This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Pegasus Guardian // Rescue the Foal
{5}{W} // {1}{W} — Creature — Pegasus // Instant — Adventure — 3/3 — common
Flying
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, create a 1/1 white Pegasus creature token with flying. // Exile target creature you control, then return that card to the battlefield under its owner's control. (Then exile this card. You may cast the creature later from exile.)

## Eye of Jace
{1} — Artifact — uncommon
At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Mnemonic Wall
{4}{U} — Creature — Wall — 0/4 — common
Defender
When this creature enters, you may return target instant or sorcery card from your graveyard to your hand.

## Contagion Engine
{6} — Artifact — rare
When this artifact enters, put a -1/-1 counter on each creature target player controls.
{4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

## Efreet Flamepainter
{3}{R} — Creature — Efreet Shaman — 1/4 — rare
Double strike
Whenever this creature deals combat damage to a player, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Ray Fillet, Man Ray
{3}{U} — Legendary Creature — Fish Mutant — 3/3 — uncommon
Flying
When Ray Fillet enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
{2}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Hulk, Strongest There Is
{2}{G}{G} — Legendary Creature — Gamma Berserker Hero — 3/3 — rare
Trample
Hulk enters with a +1/+1 counter on him.
At the beginning of your upkeep, double the number of +1/+1 counters on each Gamma creature you control.

## Ferocity of the Hunt
{1}{B/G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+0 and has deathtouch.
When enchanted creature dies, return that card to the battlefield tapped under its owner's control.

## Adeliz, the Cinder Wind
{1}{U}{R} — Legendary Creature — Human Wizard — 2/2 — uncommon
Flying, haste
Whenever you cast an instant or sorcery spell, Wizards you control get +1/+1 until end of turn.

## Hog-Monkey
{2}{B} — Creature — Boar Monkey — 3/2 — common
At the beginning of combat on your turn, target creature you control with a +1/+1 counter on it gains menace until end of turn. (It can't be blocked except by two or more creatures.)
Exhaust — {5}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Flame On!
{4}{R} — Sorcery — rare
Put X +1/+1 counters on target creature, where X is the number of noncreature, nonland cards in your graveyard. It gains flying until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Unblinking Observer
{1}{U} — Creature — Homunculus — 2/1 — common
{T}: Add {U}. Spend this mana only to pay a disturb cost or cast an instant or sorcery spell.

## Delraich
{6}{B} — Creature — Horror — 6/6 — rare
You may sacrifice three black creatures rather than pay this spell's mana cost.
Trample

## Level Up
{1}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
Enchanted creature has "Whenever this creature attacks, double the number of +1/+1 counters on it. Then if it has power 10 or greater, draw a card."

## Lord of the Forsaken
{4}{B}{B} — Creature — Demon — 6/6 — mythic
Flying, trample
{B}, Sacrifice another creature: Target player mills three cards.
Pay 1 life: Add {C}. Spend this mana only to cast a spell from your graveyard.

## Karfell Harbinger
{1}{U} — Creature — Zombie Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to foretell a card from your hand or cast an instant or sorcery spell.
