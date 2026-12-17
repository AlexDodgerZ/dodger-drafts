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

## Part in Friendship
{4}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, reveal cards from the top of your library until you reveal a creature card. If its mana value is less than or equal to the number of lands you control, put it onto the battlefield. Otherwise, put it into your hand. Put the rest on the bottom of your library in a random order. This ability triggers only once each turn.

## Buzzard-Wasp Colony
{3}{B} — Creature — Bird Insect — 2/2 — uncommon
Flying
When this creature enters, you may sacrifice an artifact or creature. If you do, draw a card.
Whenever another creature you control dies, if it had counters on it, put its counters on this creature.

## Appa, Steadfast Guardian
{2}{W}{W} — Legendary Creature — Bison Ally — 3/4 — mythic
Flash
Flying
When Appa enters, airbend any number of other target nonland permanents you control. (Exile them. While each one is exiled, its owner may cast it for {2} rather than its mana cost.)
Whenever you cast a spell from exile, create a 1/1 white Ally creature token.

## Body Dropper
{B}{R} — Creature — Devil Warrior — 2/2 — common
Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
{B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Fling
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Fling deals damage equal to the sacrificed creature's power to any target.

## Patron of the Valiant
{3}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Kurbis, Harvest Celebrant
{X}{G}{G} — Legendary Creature — Treefolk — 0/0 — rare
Kurbis enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
Remove a +1/+1 counter from Kurbis: Prevent all damage that would be dealt this turn to another target creature with a +1/+1 counter on it.

## Scribe of the Mindful
{2}{U} — Creature — Human Cleric — 2/2 — common
{1}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand.

## Doomsday Specter
{2}{U}{B} — Creature — Specter — 2/3 — rare
Flying
When this creature enters, return a blue or black creature you control to its owner's hand.
Whenever this creature deals combat damage to a player, look at that player's hand and choose a card from it. The player discards that card.

## Cruel Celebrant
{W}{B} — Creature — Vampire — 1/2 — uncommon
Whenever this creature or another creature or planeswalker you control dies, each opponent loses 1 life and you gain 1 life.

## Gamma Grotesque
{2}{G} — Creature — Gamma Horror Villain — 3/3 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
Power-up — {4}{G}{G}: Put three +1/+1 counters on this creature. Then draw a card for each creature you control with a counter on it. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Narset's Reversal
{U}{U} — Instant — rare
Copy target instant or sorcery spell, then return it to its owner's hand. You may choose new targets for the copy.

## Kalonian Hydra
{3}{G}{G} — Creature — Hydra — 0/0 — mythic
Trample
This creature enters with four +1/+1 counters on it.
Whenever this creature attacks, double the number of +1/+1 counters on each creature you control.

## Hellish Sideswipe
{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

## Bone Picker
{3}{B} — Creature — Bird — 3/2 — common
This spell costs {3} less to cast if a creature died this turn.
Flying, deathtouch

## Sunstar Chaplain
{1}{W} — Creature — Human Cleric — 3/2 — rare
At the beginning of your end step, if you control two or more tapped creatures, put a +1/+1 counter on target creature you control.
{2}, Remove a +1/+1 counter from a creature you control: Tap target artifact or creature.

## Helm of Possession
{4} — Artifact — rare
You may choose not to untap this artifact during your untap step.
{2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

## Guardians of Oboro
{2}{U} — Creature — Moonfolk Samurai — 3/4 — common
Defender
Modified creatures you control can attack as though they didn't have defender. (Equipment, Auras you control, and counters are modifications.)

## Mission Briefing
{U}{U} — Instant — rare
Surveil 2, then choose an instant or sorcery card in your graveyard. You may cast it this turn. If that spell would be put into your graveyard, exile it instead. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Doctor Strange, Master of Magic
{2}{W}{U} — Legendary Creature — Human Sorcerer Hero — 2/3 — rare
Flying, vigilance, prowess
{T}: Draw a card. Activate only if you've cast a noncreature spell this turn.

## Kaya, Ghost Assassin
{2}{W}{B} — Legendary Planeswalker — Kaya — mythic
0: Exile Kaya or up to one target creature. Return that card to the battlefield under its owner's control at the beginning of your next upkeep. You lose 2 life.
−1: Each opponent loses 2 life and you gain 2 life.
−2: Each opponent discards a card and you draw a card.

## Elemental Eruption
{4}{R}{R} — Sorcery — rare
Create a 4/4 red Dragon Elemental creature token with flying and prowess.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Elesh Norn // The Argent Etchings
{2}{W}{W} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 3/5 — mythic
Vigilance
Whenever a source an opponent controls deals damage to you or a permanent you control, that source's controller loses 2 life unless they pay {1}.
{2}{W}, Sacrifice three other creatures: Exile Elesh Norn, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I — Incubate 2 five times, then transform all Incubator tokens you control.
II — Creatures you control get +1/+1 and gain double strike until end of turn.
III — Destroy all other permanents except for artifacts, lands, and Phyrexians. Exile this Saga, then return it to the battlefield (front face up).

## Blood Funnel
{1}{B} — Enchantment — rare
Noncreature spells you cast cost {2} less to cast.
Whenever you cast a noncreature spell, counter that spell unless you sacrifice a creature.

## Camellia, the Seedmiser
{1}{B}{G} — Legendary Creature — Squirrel Warlock — 3/3 — rare
Menace
Other Squirrels you control have menace.
Whenever you sacrifice one or more Foods, create a 1/1 green Squirrel creature token.
{2}, Forage: Put a +1/+1 counter on each other Squirrel you control. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Reckoner's Bargain
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
You gain life equal to the sacrificed permanent's mana value. Draw two cards.

## Candlekeep Inspiration
{4}{U} — Sorcery — uncommon
Until end of turn, creatures you control have base power and toughness X/X, where X is the number of cards you own in exile and in your graveyard that are instant cards, are sorcery cards, and/or have an Adventure.

## Blue, Loyal Raptor
{2}{G}{U} — Legendary Creature — Dinosaur — 5/4 — rare
Partner with Owen Grady, Raptor Trainer (When this creature enters, target player may put Owen into their hand from their library, then shuffle.)
For each kind of counter on Blue, Loyal Raptor, each other Dinosaur you control enters with a counter of that kind on it.

## Grandmother Goby
{2}{U}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Whenever you cast a noncreature spell, counter that spell. Create a number of 1/1 blue Merfolk creature tokens equal to the amount of mana spent to cast that spell.

## Felidar Guardian
{3}{W} — Creature — Cat Beast — 1/4 — uncommon
When this creature enters, you may exile another target permanent you control, then return that card to the battlefield under its owner's control.

## Fairgrounds Trumpeter
{2}{G} — Creature — Elephant — 2/2 — common
At the beginning of each end step, if a +1/+1 counter was put on a permanent under your control this turn, put a +1/+1 counter on this creature.

## Yorion, Sky Nomad
{3}{W/U}{W/U} — Legendary Creature — Bird Serpent — 4/5 — rare
Companion — Your starting deck contains at least twenty cards more than the minimum deck size. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Flying
When Yorion enters, exile any number of other nonland permanents you own and control. Return those cards to the battlefield at the beginning of the next end step.

## Lunar Mystic
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
Whenever you cast an instant spell, you may pay {1}. If you do, draw a card.

## Illuminor Szeras
{2}{B} — Legendary Artifact Creature — Necron — 3/3 — rare
Secrets of the Soul — {T}, Sacrifice another creature: Add an amount of {B} equal to the sacrificed creature's mana value.

## Narset, Enlightened Master
{3}{U}{R}{W} — Legendary Creature — Human Monk — 3/2 — mythic
First strike, hexproof
Whenever Narset attacks, exile the top four cards of your library. Until end of turn, you may cast noncreature spells from among those cards without paying their mana costs.

## Cathar's Companion
{2}{W} — Creature — Dog — 3/1 — common
Whenever you cast a noncreature spell, this creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Wight of the Reliquary
{B}{G} — Creature — Zombie Knight — 2/2 — rare
Vigilance
This creature gets +1/+1 for each creature card in your graveyard.
{T}, Sacrifice another creature: Search your library for a land card, put it onto the battlefield tapped, then shuffle.

## Aeve, Progenitor Ooze
{2}{G}{G}{G} — Legendary Creature — Ooze — 2/2 — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn. Copies become tokens.)
Aeve isn't legendary if it's a token.
Aeve enters with a +1/+1 counter on it for each other Ooze you control.

## Phyrexian Ghoul
{2}{B} — Creature — Phyrexian Zombie — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Shi'ar Soldier
{1}{U} — Creature — Shi'ar Soldier — 1/3 — uncommon
Flying
{U}, {T}: Return another target permanent you control to its owner's hand. Activate only during your turn.

## Gigastorm Titan
{4}{U} — Creature — Elemental — 4/4 — uncommon
This spell costs {3} less to cast if you've cast another spell this turn.

## Thermopod
{4}{R} — Snow Creature — Slug — 4/3 — common
{S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)
Sacrifice a creature: Add {R}.

## Life Insurance
{3}{W}{B} — Enchantment — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Whenever a nontoken creature dies, you lose 1 life and create a Treasure token.

## Feast of the Victorious Dead
{W}{B} — Enchantment — uncommon
At the beginning of your end step, if one or more creatures died this turn, you gain that much life and distribute that many +1/+1 counters among any number of creatures you control.

## Fleetfoot Panther
{1}{G}{W} — Creature — Cat — 3/4 — uncommon
Flash
When this creature enters, return a green or white creature you control to its owner's hand.

## Molten Duplication
{1}{R} — Sorcery — mythic
Create a token that's a copy of target artifact or creature you control, except it's an artifact in addition to its other types. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Thor, God of Thunder
{3}{R}{R} — Legendary Creature — God Warrior Hero — 5/5 — mythic
Flying
When Thor enters, exile target Equipment, instant, or sorcery card from your graveyard. Until the end of your next turn, you may play that card.
Whenever you cast a noncreature spell, Thor deals damage equal to that spell's mana value to any target.

## Desperate Plea
{1}{B} — Sorcery — Lesson — rare
As an additional cost to cast this spell, sacrifice a creature.
Choose one or both —
• Return target creature card from your graveyard to the battlefield if its power is less than or equal to the sacrificed creature's power.
• Destroy target creature.

## Vampire Warlord
{4}{B} — Creature — Vampire Warrior — 4/2 — uncommon
Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Taste of Death
{4}{B}{B} — Sorcery — rare
Each player sacrifices three creatures of their choice. You create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Bloodcrazed Paladin
{1}{B} — Creature — Vampire Knight — 1/1 — rare
Flash
This creature enters with a +1/+1 counter on it for each creature that died this turn.

## Walking Skyscraper
{8} — Artifact Creature — Construct — 8/8 — uncommon
This spell costs {1} less to cast for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)
Trample
This creature has hexproof as long as it's untapped. (It can't be the target of spells or abilities your opponents control.)

## Beacon Bolt
{1}{U}{R} — Sorcery — uncommon
Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Mercurial Geists
{2}{U}{R} — Creature — Spirit — 1/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn.

## Undercity Upheaval
{1}{G}{G} — Sorcery — uncommon
Undergrowth — Distribute X +1/+1 counters among any number of target creatures you control, where X is the number of creature cards in your graveyard as you cast this spell. Creatures you control gain vigilance until end of turn.

## Quasiduplicate
{1}{U}{U} — Sorcery — rare
Create a token that's a copy of target creature you control.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Mirror-Style Master
{4}{R}{R} — Creature — Human Warrior — 3/3 — rare
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, for each attacking modified creature you control, create a tapped and attacking token that's a copy of that creature. Exile those tokens at end of combat. (Equipment, Auras you control, and counters are modifications.)

## Ghostly Flicker
{2}{U} — Instant — common
Exile two target artifacts, creatures, and/or lands you control, then return those cards to the battlefield under your control.

## Spellgorger Weird
{2}{R} — Creature — Weird — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Loot, the Anomaly
{2}{B} — Legendary Creature — Beast Horror — -2/4 — uncommon
If Loot's power is negative, he assigns combat damage as though his power were positive.
Threshold — Sacrifice another creature or planeswalker: Loot gets -2/-0 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Gandalf the White
{3}{W}{W} — Legendary Creature — Avatar Wizard — 4/5 — mythic
Flash
You may cast legendary spells and artifact spells as though they had flash.
If a legendary permanent or an artifact entering or leaving the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Rescuer Chwinga
{1}{W} — Creature — Elemental Spirit — 2/2 — uncommon
Flash
Natural Shelter — When this creature enters, you may return another permanent you control to its owner's hand.

## The Ever-Changing 'Dane
{W}{U}{B} — Legendary Creature — Shapeshifter — 3/3 — rare
{1}, Sacrifice another creature: The Ever-Changing 'Dane becomes a copy of the sacrificed creature, except it has this ability.

## Pteramander
{U} — Creature — Salamander Drake — 1/1 — uncommon
Flying
{7}{U}: Adapt 4. This ability costs {1} less to activate for each instant and sorcery card in your graveyard. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

## Magnanimous Magistrate
{5}{W} — Creature — Human Advisor — 3/4 — uncommon
This creature enters with five reprieve counters on it.
Whenever another nontoken creature you control dies, if its mana value was 1 or greater, you may remove that many reprieve counters from this creature. If you do, return that card to the battlefield under its owner's control.

## Charforger
{1}{B}{R} — Creature — Phyrexian Beast — 2/3 — uncommon
When this creature enters, create a 1/1 red Phyrexian Goblin creature token.
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.
Remove three oil counters from this creature: Exile the top card of your library. You may play that card this turn.

## Blazing Hellhound
{2}{B}{R} — Creature — Elemental Dog — 4/3 — uncommon
{1}, Sacrifice another creature: This creature deals 1 damage to any target.

## Grim Harvest
{1}{B} — Instant — common
Return target creature card from your graveyard to your hand.
Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Vivi Ornitier
{1}{U}{R} — Legendary Creature — Wizard — 0/3 — mythic
{0}: Add X mana in any combination of {U} and/or {R}, where X is Vivi Ornitier's power. Activate only during your turn and only once each turn.
Whenever you cast a noncreature spell, put a +1/+1 counter on Vivi Ornitier and it deals 1 damage to each opponent.

## Icewind Stalwart
{3}{W} — Creature — Tiefling Warrior — 3/3 — common
Protection Fighting Style — When this creature enters, exile up to one target non-Warrior creature you control, then return it to the battlefield under its owner's control.

## Mind Swords
{1}{B} — Sorcery — common
If you control a Swamp, you may sacrifice a creature rather than pay this spell's mana cost.
Each player exiles two cards from their hand.

## Alicia Masters, Skilled Sculptor
{1}{R} — Legendary Creature — Human Artificer — 0/4 — rare
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a Treasure token.
Sense the Good — At the beginning of your end step, each player gains control of all creatures they own.

## Ebondeath, Dracolich
{2}{B}{B} — Legendary Creature — Zombie Dragon — 5/2 — mythic
Flash
Flying
Ebondeath enters tapped.
You may cast this card from your graveyard if a creature not named Ebondeath, Dracolich died this turn.

## Vampire Aristocrat
{2}{B} — Creature — Vampire Rogue Noble — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Avatar of Woe
{6}{B}{B} — Creature — Avatar — 6/5 — rare
If there are ten or more creature cards total in all graveyards, this spell costs {6} less to cast.
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{T}: Destroy target creature. It can't be regenerated.

## Alania, Divergent Storm
{3}{U}{R} — Legendary Creature — Otter Wizard — 3/5 — rare
Whenever you cast a spell, if it's the first instant spell, the first sorcery spell, or the first Otter spell other than Alania you've cast this turn, you may have target opponent draw a card. If you do, copy that spell. You may choose new targets for the copy.

## Dark Petition
{3}{B}{B} — Sorcery — rare
Search your library for a card, put that card into your hand, then shuffle.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, add {B}{B}{B}.

## Shreds of Sanity
{2}{R} — Sorcery — uncommon
Return up to one target instant card and up to one target sorcery card from your graveyard to your hand, then discard a card. Exile Shreds of Sanity.

## Meandered Towershell
{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has islandwalk and "Whenever this creature attacks, exile it and Meandered Towershell. Return it to the battlefield under your control tapped and attacking at the beginning of the declare attackers step on your next turn, then return Meandered Towershell to the battlefield under its owner's control attached to that creature."

## Sentinel Tower
{4} — Artifact — rare
Whenever an instant or sorcery spell is cast during your turn, this artifact deals damage to any target equal to 1 plus the number of instant and sorcery spells cast before that spell this turn.

## Bloodbriar
{2}{G} — Creature — Plant Elemental — 2/3 — common
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

## Gilder Bairn
{1}{G/U}{G/U} — Creature — Ouphe — 1/3 — uncommon
{2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

## Fire Lord Azula
{1}{U}{B}{R} — Legendary Creature — Human Noble — 4/4 — rare
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Whenever you cast a spell while Fire Lord Azula is attacking, copy that spell. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Oblivion's Hunger
{1}{B} — Instant — common
Target creature you control gains indestructible until end of turn. Draw a card if that creature has a +1/+1 counter on it. (Damage and effects that say "destroy" don't destroy the creature.)

## Emeritus of Woe // Demonic Tutor
{3}{B} // {1}{B} — Creature — Vampire Warlock // Sorcery — 5/4 — mythic
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
At the beginning of your end step, if two or more creatures died this turn, this creature becomes prepared. // Search your library for a card, put that card into your hand, then shuffle.

## Narset of the Ancient Way
{1}{U}{R}{W} — Legendary Planeswalker — Narset — mythic
+1: You gain 2 life. Add {U}, {R}, or {W}. Spend this mana only to cast a noncreature spell.
−2: Draw a card, then you may discard a card. When you discard a nonland card this way, Narset deals damage equal to that card's mana value to target creature or planeswalker.
−6: You get an emblem with "Whenever you cast a noncreature spell, this emblem deals 2 damage to any target."

## Diversion Specialist
{3}{R} — Creature — Human Warrior — 4/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{1}, Sacrifice another creature or enchantment: Exile the top card of your library. You may play it this turn.

## Sephiroth, Fallen Hero
{3}{R}{W} — Legendary Creature — Human Avatar Soldier — 7/5 — rare
Jenova Cells — Whenever Sephiroth attacks, you may put a cell counter on target creature. Until end of turn, each modified creature you control has base power and toughness 7/5. (Equipment, Auras you control, and counters are modifications.)
The Reunion — {3}, Sacrifice a modified creature: Return this card from your graveyard to the battlefield tapped.

## Dreadhound
{4}{B}{B} — Creature — Demon Dog — 6/6 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

## Panoptic Mirror
{5} — Artifact — rare
Imprint — {X}, {T}: You may exile an instant or sorcery card with mana value X from your hand.
At the beginning of your upkeep, you may copy a card exiled with this artifact. If you do, you may cast the copy without paying its mana cost.

## Veyran, Voice of Duality
{1}{U}{R} — Legendary Creature — Efreet Wizard — 2/2 — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, Veyran gets +1/+1 until end of turn.
If you casting or copying an instant or sorcery spell causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Swift Warkite
{4}{B}{R} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature enters, you may put a creature card with mana value 3 or less from your hand or graveyard onto the battlefield. That creature gains haste. Return it to your hand at the beginning of the next end step.

## Whirlwind Technique
{4}{U}{U} — Instant — Lesson — uncommon
Target player draws two cards, then discards a card.
Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Golgari Guildmage
{B/G}{B/G} — Creature — Elf Shaman — 2/2 — uncommon
{4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
{4}{G}: Put a +1/+1 counter on target creature.

## Aetheric Amplifier
{3} — Artifact — rare
{T}: Add one mana of any color.
{4}, {T}: Choose one. Activate only as a sorcery.
• Double the number of each kind of counter on target permanent.
• Double the number of each kind of counter you have.

## Inexorable Tide
{3}{U}{U} — Enchantment — rare
Whenever you cast a spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Tallyman of Nurgle
{2}{B} — Creature — Astartes Warrior — 2/3 — rare
Lifelink
The Seven-fold Chant — At the beginning of your end step, if a creature died this turn, you draw a card and you lose 1 life. If seven or more creatures died this turn, instead you draw seven cards and you lose 7 life.

## Invert // Invent
{U/R} // {4}{U}{R} — Instant // Instant — uncommon
Switch the power and toughness of each of up to two target creatures until end of turn. // Search your library for an instant card and/or a sorcery card, reveal them, put them into your hand, then shuffle.

## Stickytongue Sentinel
{2}{G} — Creature — Frog Warrior — 3/3 — common
Reach
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Ensign Harry Kim, Operations
{1}{W} — Legendary Creature — Human Officer — 1/2 — rare
Whenever another creature you control enters, if it has greater power than Ensign Kim, put a +1/+1 counter on Ensign Kim.
{2}, Remove two +1/+1 counters from among creatures you control: Draw a card.

## Ether
{3}{U} — Artifact — uncommon
{T}, Exile this artifact: Add {U}. When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Dawn of the Dead
{2}{B}{B}{B} — Enchantment — rare
At the beginning of your upkeep, you lose 1 life.
At the beginning of your upkeep, you may return target creature card from your graveyard to the battlefield. That creature gains haste until end of turn. Exile it at the beginning of the next end step.

## Bound by Moonsilver
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack, block, or transform.
Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

## Kessig Flamebreather
{1}{R} — Creature — Human Shaman — 1/3 — common
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Crimestopper Sprite
{2}{U} — Creature — Faerie Detective — 2/2 — common
As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
Flying
When this creature enters, tap target creature. If evidence was collected, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Vincent Valentine // Galian Beast
{2}{B}{B} — Legendary Creature — Assassin // Legendary Creature — Werewolf Beast — 2/2 — rare
Whenever a creature an opponent controls dies, put a number of +1/+1 counters on Vincent Valentine equal to that creature's power.
Whenever Vincent Valentine attacks, you may transform it. // Trample, lifelink
When Galian Beast dies, return it to the battlefield tapped (front face up).

## Logic Knot
{X}{U}{U} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Counter target spell unless its controller pays {X}.

## Fear of Abduction
{4}{W}{W} — Enchantment Creature — Nightmare — 5/5 — uncommon
As an additional cost to cast this spell, exile a creature you control.
Flying
When this creature enters, exile target creature an opponent controls.
When this creature leaves the battlefield, put each card exiled with it into its owner's hand.

## Promise of Tomorrow
{2}{W} — Enchantment — rare
Whenever a creature you control dies, exile it.
At the beginning of each end step, if you control no creatures, sacrifice this enchantment and return all cards exiled with it to the battlefield under your control.

## Bogardan Dragonheart
{2}{R} — Creature — Human Shaman — 2/2 — common
Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

## Nulltread Gargantuan
{1}{G}{U} — Creature — Beast — 5/6 — uncommon
When this creature enters, put a creature you control on top of its owner's library.

## Stockpiling Celebrant
{2}{W} — Creature — Dwarf Knight — 3/2 — common
When this creature enters, you may return another target nonland permanent you control to its owner's hand. If you do, scry 2.

## Grimgrin, Corpse-Born
{3}{U}{B} — Legendary Creature — Zombie Warrior — 5/5 — mythic
Grimgrin enters tapped and doesn't untap during your untap step.
Sacrifice another creature: Untap Grimgrin and put a +1/+1 counter on it.
Whenever Grimgrin attacks, destroy target creature defending player controls, then put a +1/+1 counter on Grimgrin.

## Become Immense
{5}{G} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Target creature gets +6/+6 until end of turn.

## Deadeye Navigator
{4}{U}{U} — Creature — Spirit — 5/5 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Deadeye Navigator is paired with another creature, each of those creatures has "{1}{U}: Exile this creature, then return it to the battlefield under your control."

## Helvault
{3} — Legendary Artifact — rare
{1}, {T}: Exile target creature you control.
{7}, {T}: Exile target creature you don't control.
When Helvault is put into a graveyard from the battlefield, return all cards exiled with it to the battlefield under their owners' control.

## Sigiled Contender
{3}{W} — Creature — Human Warrior — 3/3 — uncommon
This creature has lifelink as long as it has a +1/+1 counter on it. (Damage dealt by this creature also causes you to gain that much life.)

## Rescue Girl, First Responder
{2}{W} — Legendary Creature — Human Cleric — 1/3 — uncommon
Flying
{T}: Return another target permanent you control to its owner's hand. Activate only during your turn.

## Lost in Memories
{1}{R} — Enchantment — Aura — rare
Flash
Enchant creature you control
Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost." (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## There // They're // Their
{U} // {1}{U} // {2}{U} — Instant — Lesson // Instant — Lesson // Instant — Lesson — rare
Exile target creature you control, then return it to the battlefield under its owner's control. // Up to three target creatures can't be blocked this turn. // Target opponent gains control of target creature you control.

## Swarm Intelligence
{6}{U} — Enchantment — rare
Whenever you cast an instant or sorcery spell, you may copy that spell. You may choose new targets for the copy.

## Throne of Geth
{2} — Artifact — uncommon
{T}, Sacrifice an artifact: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Jason Bright, Glowing Prophet
{2}{U} — Legendary Creature — Zombie Mutant Advisor — 2/3 — rare
Whenever a Zombie or Mutant you control dies, if its power was different from its base power, draw a card.
Come Fly With Me — {2}, Sacrifice a creature: Put a +1/+1 counter on target creature you control. It gains flying until end of turn.

## Repository Skaab
{3}{U} — Creature — Zombie — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return target instant or sorcery card from your graveyard to your hand.

## Pir, Imaginative Rascal
{2}{G} — Legendary Creature — Human — 1/1 — rare
Partner with Toothy, Imaginary Friend (When this creature enters, target player may put Toothy into their hand from their library, then shuffle.)
If one or more counters would be put on a permanent your team controls, that many plus one of each of those kinds of counters are put on that permanent instead.

## Tomik, Izzet Sparkmage
{1}{R} — Legendary Creature — Human Wizard — 1/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Precognition Field
{3}{U} — Enchantment — rare
You may look at the top card of your library any time.
You may cast instant and sorcery spells from the top of your library.
{3}: Exile the top card of your library.

## Atomize
{2}{B}{G} — Instant — rare
Destroy target nonland permanent. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Recantation
{3}{U}{U} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{U}, Sacrifice this enchantment: Return up to X target permanents to their owners' hands, where X is the number of verse counters on this enchantment.

## Vat of Rebirth
{B} — Artifact — uncommon
Whenever another artifact or creature you control is put into a graveyard from the battlefield, put an oil counter on this artifact.
{2}{B}, {T}, Remove four oil counters from this artifact: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Heart-Piercer Manticore
{2}{R}{R} — Creature — Manticore — 4/3 — rare
When this creature enters, you may sacrifice another creature. When you do, this creature deals damage equal to that creature's power to any target.
Embalm {5}{R} ({5}{R}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Manticore with no mana cost. Embalm only as a sorcery.)

## Brawl-Bash Ogre
{2}{B}{R} — Creature — Ogre Warrior — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gets +2/+2 until end of turn.

## Needletooth Pack
{3}{G}{G} — Creature — Dinosaur — 4/5 — uncommon
Morbid — At the beginning of your end step, if a creature died this turn, put two +1/+1 counters on target creature you control.

## Teach by Example
{U/R}{U/R} — Instant — uncommon
({U/R} can be paid with either {U} or {R}.)
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Chief Kyle, Transporter Tech
{2}{W}{U} — Legendary Creature — Human Artificer — 3/2 — rare
Landfall — Whenever a land you control enters, exile up to one other target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Golden Argosy
{4} — Legendary Artifact — Vehicle — 3/6 — rare
Whenever Golden Argosy attacks, exile each creature that crewed it this turn. Return them to the battlefield tapped under their owner's control at the beginning of the next end step.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Magmaroth
{3}{R} — Creature — Elemental — 5/5 — uncommon
At the beginning of your upkeep, put a -1/-1 counter on this creature.
Whenever you cast a noncreature spell, remove a -1/-1 counter from this creature.

## Feral Ghoul
{2}{B} — Creature — Zombie Mutant — 2/2 — rare
Menace
Whenever another creature you control dies, put a +1/+1 counter on this creature.
When this creature dies, each opponent gets a number of rad counters equal to its power.

## Spectral Arcanist
{3}{U} — Creature — Spirit Wizard — 3/2 — rare
Flying
When this creature enters, you may cast an instant or sorcery spell with mana value less than or equal to the number of Spirits you control from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Energize
{1}{U} — Sorcery — uncommon
Return target creature an opponent controls to its owner's hand.
Beam me up {3}{U} (You may cast this card from your graveyard for {3}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Mistfire Adept
{3}{U} — Creature — Human Monk — 3/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, target creature gains flying until end of turn.

## S.H.I.E.L.D. Flying Car
{2}{U} — Artifact — Vehicle — 3/3 — rare
Flash
Flying
When this Vehicle enters, exile up to one target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
Crew 1

## Sparkcaster
{2}{R}{G} — Creature — Kavu — 5/3 — uncommon
When this creature enters, return a red or green creature you control to its owner's hand.
When this creature enters, it deals 1 damage to target player or planeswalker.

## Ares, God of War
{1}{B}{R} — Legendary Creature — God Warrior Villain — 4/3 — rare
Ares attacks each combat if able.
Whenever an attacking creature you control dies, return that card to its owner's hand.

## Demon of Death's Gate
{6}{B}{B}{B} — Creature — Demon — 9/9 — mythic
You may pay 6 life and sacrifice three black creatures rather than pay this spell's mana cost.
Flying, trample

## Dai Li Agents
{3}{B}{G} — Creature — Human Soldier — 3/4 — uncommon
When this creature enters, earthbend 1, then earthbend 1. (To earthbend 1, target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever this creature attacks, each opponent loses X life and you gain X life, where X is the number of creatures you control with +1/+1 counters on them.

## Taigam, Ojutai Master
{2}{W}{U} — Legendary Creature — Human Monk — 3/4 — rare
Instant, sorcery, and Dragon spells you control can't be countered.
Whenever you cast an instant or sorcery spell from your hand, if Taigam attacked this turn, that spell gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

## Sword of Truth and Justice
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from white and from blue.
Whenever equipped creature deals combat damage to a player, put a +1/+1 counter on a creature you control, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Equip {2}

## Unholy Hunger
{3}{B}{B} — Instant — common
Destroy target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you gain 2 life.

## Demon's Disciple
{2}{B} — Creature — Human Cleric — 3/1 — common
When this creature enters, each player sacrifices a creature or planeswalker of their choice.

## Renegade Krasis
{1}{G}{G} — Creature — Beast Mutant — 3/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever this creature evolves, put a +1/+1 counter on each other creature you control with a +1/+1 counter on it.

## Chandra, the Firebrand
{3}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 1 damage to any target.
−2: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
−6: Chandra deals 6 damage to each of up to six targets.

## Oona's Blackguard
{1}{B} — Creature — Faerie Rogue — 1/1 — uncommon
Flying
Each other Rogue creature you control enters with an additional +1/+1 counter on it.
Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, that player discards a card.

## Helmut Zemo, Mastermind
{2}{U} — Legendary Creature — Human Noble Villain — 2/2 — rare
Whenever Helmut Zemo attacks, you may cast target instant or sorcery card with mana value less than or equal to his power from your graveyard. If that spell would be put into your graveyard, exile it instead. If you cast a spell this way, put a +1/+1 counter on Helmut Zemo.

## Mysidian Elder
{2}{R} — Creature — Human Wizard — 1/3 — common
When this creature enters, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Tidus, Yuna's Guardian
{G}{W}{U} — Legendary Creature — Human Warrior — 3/3 — mythic
At the beginning of combat on your turn, you may move a counter from target creature you control onto a second target creature you control.
Cheer — Whenever one or more creatures you control with counters on them deal combat damage to a player, you may draw a card and proliferate. Do this only once each turn.

## Multiversal Recruitment
{3}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control, except it isn't legendary.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Serpentine Curve
{3}{U} — Sorcery — common
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

## Summons of Saruman
{X}{U}{R} — Sorcery — rare
Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
Flashback—{3}{U}{R}, Exile X cards from your graveyard.

## Lord Jyscal Guado
{1}{W} — Legendary Creature — Spirit Cleric — 2/1 — rare
Flying
At the beginning of each end step, if you put a counter on a creature this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Alley Evasion
{W} — Instant — common
Choose one —
• Target creature you control gets +1/+2 until end of turn.
• Return target creature you control to its owner's hand.

## Gardenize
{1}{G}{G} — Enchantment — rare
Whenever a creature you control dies, put a charge counter on this enchantment.
At the beginning of your first main phase, add {G} for each charge counter on this enchantment.

## Flickerform
{1}{W} — Enchantment — Aura — rare
Enchant creature
{2}{W}{W}: Exile enchanted creature and all Auras attached to it. At the beginning of the next end step, return that card to the battlefield under its owner's control. If you do, return the other cards exiled this way to the battlefield under their owners' control attached to that creature.

## Bonus Round
{1}{R}{R} — Sorcery — rare
Until end of turn, whenever a player casts an instant or sorcery spell, that player copies it and may choose new targets for the copy.

## Lwaxana Troi, Charming Guest
{1}{R} — Legendary Creature — Betazoid Advisor — 2/2 — rare
You may choose not to untap Lwaxana Troi during your untap step.
{2}, {T}: Choose another target creature you control. For as long as Lwaxana Troi remains tapped, if a triggered ability of that creature triggers, that ability triggers an additional time.

## Fumulus, the Infestation
{3}{B} — Legendary Creature — Vampire Insect — 2/2 — rare
Flying, deathtouch
Whenever a player sacrifices a nontoken creature, create a 1/1 black Insect creature token with flying.
Whenever an Insect, Leech, Slug, or Worm you control attacks, defending player loses 1 life and you gain 1 life.

## Phyrexian Plaguelord
{3}{B}{B} — Creature — Phyrexian Carrier — 4/4 — rare
{T}, Sacrifice this creature: Target creature gets -4/-4 until end of turn.
Sacrifice a creature: Target creature gets -1/-1 until end of turn.

## Study the Classics
{2}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature, then double the number of +1/+1 counters on it. You gain life equal to the number of +1/+1 counters on that creature.

## Sorcerer's Broom
{2} — Artifact Creature — Spirit — 2/1 — uncommon
Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

## Death's Presence
{5}{G} — Enchantment — rare
Whenever a creature you control dies, put X +1/+1 counters on target creature you control, where X is the power of the creature that died.

## Zopandrel, Hunger Dominus
{5}{G}{G} — Legendary Creature — Phyrexian Horror — 4/6 — mythic
Reach
At the beginning of each combat, double the power and toughness of each creature you control until end of turn.
{G/P}{G/P}, Sacrifice two other creatures: Put an indestructible counter on Zopandrel. ({G/P} can be paid with either {G} or 2 life.)

## Ancestral Statue
{4} — Artifact Creature — Golem — 3/4 — common
When this creature enters, return a nonland permanent you control to its owner's hand.

## Birgi, God of Storytelling // Harnfel, Horn of Bounty
{2}{R} — Legendary Creature — God // Legendary Artifact — 3/3 — rare
Whenever you cast a spell, add {R}. Until end of turn, you don't lose this mana as steps and phases end.
Creatures you control can boast twice during each of your turns rather than once. // Discard a card: Exile the top two cards of your library. You may play those cards this turn.

## Federation Field Medic
{3}{W} — Creature — Human Doctor — 3/2 — common
Vigilance
When this creature enters, choose one —
• Put a +1/+1 counter on target creature. It gains vigilance until end of turn.
• Draw a card if you control a permanent with a counter on it.

## Gandalf, Party Guest
{1}{U}{R}{W} — Legendary Creature — Avatar Wizard — 3/4 — rare
At the beginning of combat on your turn, you may cast an instant or sorcery spell with mana value X or less from your hand without paying its mana cost, where X is twice the number of legendary Wizards you control.

## Goremand
{4}{B}{B} — Creature — Demon — 5/5 — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Flying
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, each opponent sacrifices a creature.

## Carmen, Cruel Skymarcher
{3}{W}{B} — Legendary Creature — Vampire Soldier — 2/2 — mythic
Flying
Whenever a player sacrifices a permanent, put a +1/+1 counter on Carmen and you gain 1 life.
Whenever Carmen attacks, return up to one target permanent card with mana value less than or equal to Carmen's power from your graveyard to the battlefield.

## Zhao, Ruthless Admiral
{2}{B/R}{B/R} — Legendary Creature — Human Soldier — 3/4 — uncommon
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

## Resurrection Orb
{2} — Artifact — Equipment — rare
Equipped creature has lifelink.
Whenever equipped creature dies, return that card to the battlefield under its owner's control at the beginning of the next end step.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Yavimaya Bloomsage // Channel
{2}{G} // {G}{G} — Creature — Dryad Druid // Sorcery — 2/2 — rare
At the beginning of your end step, put a +1/+1 counter on target creature you control. Then if that creature has power 7 or greater, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, any time you could activate a mana ability, you may pay 1 life. If you do, add {C}.

## Justiciar's Portal
{1}{W} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. It gains first strike until end of turn.

## Miren, the Moaning Well
(no cost) — Legendary Land — rare
{T}: Add {C}.
{3}, {T}, Sacrifice a creature: You gain life equal to the sacrificed creature's toughness.

## Boar-q-pine
{2}{R} — Creature — Boar Porcupine — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Anax, Hardened in the Forge
{1}{R}{R} — Legendary Enchantment Creature — Demigod — */3 — uncommon
Anax's power is equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)
Whenever Anax or another nontoken creature you control dies, create a 1/1 red Satyr creature token with "This token can't block." If the creature had power 4 or greater, create two of those tokens instead.

## Bonehoard
{4} — Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
Equip {2}

## Chandra, Flameshaper
{5}{R}{R} — Legendary Planeswalker — Chandra — mythic
+2: Add {R}{R}{R}. Exile the top three cards of your library. Choose one. You may play that card this turn.
+1: Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
−4: Chandra deals 8 damage divided as you choose among any number of target creatures and/or planeswalkers.

## Tribute to Urborg
{1}{B} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets an additional -1/-1 until end of turn for each instant and sorcery card in your graveyard.

## Rootha, Mastering the Moment
{2}{U}{R} — Legendary Creature — Orc Sorcerer — 3/4 — mythic
At the beginning of combat on your turn, if you've cast an instant or sorcery spell this turn, create an X/X blue and red Elemental creature token with flying and haste, where X is the greatest mana value among instant and sorcery spells you've cast this turn.

## Surrakar Banisher
{4}{U} — Creature — Surrakar — 3/3 — common
When this creature enters, you may return target tapped creature to its owner's hand.

## Nightwhorl Hermit
{2}{U} — Creature — Rat Rogue — 1/4 — common
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+0 and can't be blocked.

## Seasons Past
{4}{G}{G} — Sorcery — mythic
Return any number of cards with different mana values from your graveyard to your hand. Put Seasons Past on the bottom of its owner's library.

## Halo-Charged Skaab
{4}{U} — Creature — Zombie — 4/4 — common
When this creature enters, each player mills two cards. Then you may put an instant, sorcery, or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

## Vito's Inquisitor
{3}{B} — Creature — Vampire Knight — 3/3 — common
{B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

## Elenda, the Dusk Rose
{2}{W}{B} — Legendary Creature — Vampire Knight — 1/1 — mythic
Lifelink
Whenever another creature dies, put a +1/+1 counter on Elenda.
When Elenda dies, create X 1/1 white Vampire creature tokens with lifelink, where X is Elenda's power.

## Lae'zel's Acrobatics
{3}{W} — Instant — rare
Exile all nontoken creatures you control, then roll a d20.
1—9 | Return those cards to the battlefield under their owner's control at the beginning of the next end step.
10—20 | Return those cards to the battlefield under their owner's control, then exile them again. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Eventide's Shadow
{4}{B} — Sorcery — rare
Remove any number of counters from among permanents on the battlefield. You draw cards and lose life equal to the number of counters removed this way.

## Morkrut Behemoth
{4}{B} — Creature — Zombie Giant — 7/6 — common
As an additional cost to cast this spell, sacrifice a creature or pay {1}{B}.
Menace (This creature can't be blocked except by two or more creatures.)

## Cloud of Darkness
{2}{B}{G}{G} — Legendary Creature — Avatar — 3/3 — uncommon
Flying
Particle Beam — When Cloud of Darkness enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

## Myojin of Grim Betrayal
{5}{B}{B}{B} — Legendary Creature — Spirit — 5/2 — rare
Myojin of Grim Betrayal enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Grim Betrayal: Put onto the battlefield under your control all creature cards in all graveyards that were put there from anywhere this turn.

## Ashes of the Abhorrent
{1}{W} — Enchantment — rare
Players can't cast spells from graveyards or activate abilities of cards in graveyards.
Whenever a creature dies, you gain 1 life.

## Deputy of Acquittals
{W}{U} — Creature — Human Wizard — 2/2 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, you may return another target creature you control to its owner's hand.
