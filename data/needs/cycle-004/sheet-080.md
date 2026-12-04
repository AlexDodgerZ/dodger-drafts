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

## Dead Before Sunrise
{3}{R} — Instant — rare
Until end of turn, outlaw creatures you control get +1/+0 and gain "{T}: This creature deals damage equal to its power to target creature." (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Jeskai Runemark
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature has flying as long as you control a red or white permanent.

## Pixie Illusionist
{U} — Creature — Faerie Wizard — 1/1 — common
Kicker {3}{G} (You may pay an additional {3}{G} as you cast this spell.)
Flying
If this creature was kicked, it enters with two +1/+1 counters on it.
{T}: Target land you control becomes the basic land type of your choice until end of turn.

## Nahiri's Wrath
{2}{R} — Sorcery — mythic
As an additional cost to cast this spell, discard X cards.
Nahiri's Wrath deals damage equal to the total mana value of the discarded cards to each of up to X target creatures and/or planeswalkers.

## Elspeth Tirel
{3}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+2: You gain 1 life for each creature you control.
−2: Create three 1/1 white Soldier creature tokens.
−5: Destroy all other permanents except for lands and tokens.

## The Irencrag
{2} — Legendary Artifact — rare
{T}: Add {C}.
Whenever a legendary creature you control enters, you may have The Irencrag become a legendary Equipment artifact named Everflame, Heroes' Legacy. If you do, it gains equip {3} and "Equipped creature gets +3/+3" and loses all other abilities.

## Calculating Lich
{4}{B}{B} — Creature — Zombie Wizard — 5/5 — mythic
Menace
Whenever a creature attacks one of your opponents, that player loses 1 life.

## Case File Auditor
{2}{W} — Creature — Human Detective — 1/4 — uncommon
When this creature enters and whenever you solve a Case, look at the top six cards of your library. You may reveal an enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
You may spend mana as though it were mana of any color to cast Case spells.

## Gorilla Berserkers
{3}{G}{G} — Creature — Ape Berserker — 2/3 — common
Trample; rampage 2 (Whenever this creature becomes blocked, it gets +2/+2 until end of turn for each creature blocking it beyond the first.)
This creature can't be blocked except by three or more creatures.

## Elemental Expressionist
{U/R}{U/R}{U/R}{U/R} — Creature — Orc Wizard — 4/4 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, choose target creature you control. Until end of turn, it gains "If this creature would leave the battlefield, exile it instead of putting it anywhere else" and "When this creature is put into exile, create a 4/4 blue and red Elemental creature token." (Each instance of that ability triggers separately.)

## Colossus, Steel Stalwart
{4}{G} — Legendary Creature — Mutant Hero — 4/5 — uncommon
During your turn, Colossus has indestructible. (Damage and effects that say "destroy" don't destroy him.)
Other Mutants you control get +1/+1.

## Virtual Assistant
{1}{U} — Artifact Creature — Illusion Advisor — 3/3 — uncommon
Defender
Whenever you cast a spell using teamwork, create a 1/1 colorless Robot Hero artifact creature token with flying.

## Rosie Cotton of South Lane
{2}{W} — Legendary Creature — Halfling Peasant — 1/1 — uncommon
When Rosie Cotton enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you create a token, put a +1/+1 counter on target creature you control other than Rosie Cotton.

## Mimeoplasm, Revered One
{X}{B}{G}{U} — Legendary Creature — Ooze — 0/0 — mythic
As Mimeoplasm enters, exile up to X creature cards from your graveyard. It enters with three +1/+1 counters on it for each creature card exiled this way.
{2}: Mimeoplasm becomes a copy of target creature card exiled with it, except it's 0/0 and has this ability.

## Azog, Moria's Ruin
{2}{B} — Legendary Creature — Goblin Soldier — 1/3 — rare
When Azog enters, destroy up to one other target creature. Its controller amasses Goblins X, where X is that creature's power. If you controlled that creature, draw a card. (To amass Goblins X, that player puts X +1/+1 counters on an Army they control. It's also a Goblin. If they don't control an Army, they create a 0/0 black Goblin Army creature token first.)

## Moment's Peace
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn.
Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Altar's Light
{2}{W}{W} — Instant — uncommon
Exile target artifact or enchantment.

## Diabolic Revelation
{X}{3}{B}{B} — Sorcery — rare
Search your library for up to X cards, put those cards into your hand, then shuffle.

## Hidden Herbalists
{1}{G} — Creature — Human Druid — 2/2 — uncommon
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, add {G}{G}.

## Agent Frank Horrigan
{5}{B}{G} — Legendary Creature — Mutant Warrior — 8/6 — rare
Trample
Agent Frank Horrigan has indestructible as long as it attacked this turn.
Whenever Agent Frank Horrigan enters or attacks, proliferate twice. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Goldenglow Moth
{W} — Creature — Insect — 0/1 — common
Flying
Whenever this creature blocks, you may gain 4 life.

## Boulderbranch Golem
{7} — Artifact Creature — Golem — 6/5 — common
Prototype {3}{G} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
When this creature enters, you gain life equal to its power.

## Crippling Fear
{2}{B}{B} — Sorcery — rare
Choose a creature type. Creatures that aren't of the chosen type get -3/-3 until end of turn.

## Zenith Chronicler
{2} — Artifact Creature — Phyrexian Construct — 3/1 — rare
Whenever a player casts their first multicolored spell each turn, each other player draws a card.

## Firebending Student
{1}{R} — Creature — Human Monk — 1/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Firebending X, where X is this creature's power. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)

## Brimstone Mage
{2}{R} — Creature — Human Shaman — 2/2 — uncommon
Level up {3}{R} ({3}{R}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-2
2/3
{T}: This creature deals 1 damage to any target.
LEVEL 3+
2/4
{T}: This creature deals 3 damage to any target.

## Wedding Announcement // Wedding Festivity
{2}{W} — Enchantment // Enchantment — rare
At the beginning of your end step, put an invitation counter on this enchantment. If you attacked with two or more creatures this turn, draw a card. Otherwise, create a 1/1 white Human creature token. Then if this enchantment has three or more invitation counters on it, transform it. // Creatures you control get +1/+1.

## Six
{2}{G} — Legendary Creature — Treefolk — 2/4 — rare
Reach
Whenever Six attacks, mill three cards. You may put a land card from among them into your hand.
During your turn, nonland permanent cards in your graveyard have retrace. (You may cast permanent cards from your graveyard by discarding a land card in addition to paying their other costs.)

## Elite Headhunter
{B/R}{B/R}{B/R}{B/R} — Creature — Human Knight — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

## Unsettling Twins
{3}{W} — Creature — Human — 2/2 — common
When this creature enters, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Gurmag Nightwatch
{2/B}{2/G}{2/U} — Creature — Human Ranger — 3/3 — common
When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

## Dutiful Replicator
{3} — Artifact Creature — Assembly-Worker — 3/2 — common
When this creature enters, you may pay {1}. When you do, create a token that's a copy of target token you control not named Dutiful Replicator.

## Slag Strider
{5}{R}{R} — Creature — Elemental — 3/3 — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
{1}, Sacrifice an artifact: This creature deals 1 damage to any target.

## Storm Herd
{8}{W}{W} — Sorcery — rare
Create X 1/1 white Pegasus creature tokens with flying, where X is your life total.

## Platinum Angel
{7} — Artifact Creature — Angel — 4/4 — mythic
Flying
You can't lose the game and your opponents can't win the game.

## Brimaz, King of Oreskos
{1}{W}{W} — Legendary Creature — Cat Soldier — 3/4 — mythic
Vigilance
Whenever Brimaz attacks, create a 1/1 white Cat Soldier creature token with vigilance that's attacking.
Whenever Brimaz blocks a creature, create a 1/1 white Cat Soldier creature token with vigilance that's blocking that creature.

## Test of Courage
{G} — Instant — uncommon
Choose one —
• Alter the Past — Exile target card from a graveyard. You gain 2 life.
• Obliterate the Transwarp Network — Destroy target artifact or enchantment with mana value 3 or less.

## Encroaching Dragonstorm
{3}{G} — Enchantment — uncommon
When this enchantment enters, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.
When a Dragon you control enters, return this enchantment to its owner's hand.

## Kin-Tree Invocation
{B}{G} — Sorcery — uncommon
Create an X/X black and green Spirit Warrior creature token, where X is the greatest toughness among creatures you control.

## Bloodcrazed Paladin
{1}{B} — Creature — Vampire Knight — 1/1 — rare
Flash
This creature enters with a +1/+1 counter on it for each creature that died this turn.

## Shang-Chi and the Ten Rings
{1}{W}{U} — Legendary Creature — Human Warrior Hero — 2/2 — rare
First strike
Whenever you draw a card, put a +1/+1 counter on Shang-Chi.
When the tenth +1/+1 counter is put on Shang-Chi, you draw five cards and gain 5 life.

## Beacon of Tomorrows
{6}{U}{U} — Sorcery — rare
Target player takes an extra turn after this one. Shuffle Beacon of Tomorrows into its owner's library.

## Far Fortune, End Boss
{2}{B}{R} — Legendary Creature — Human Mercenary — 4/5 — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Whenever you attack, Far Fortune deals 1 damage to each opponent.
Max speed — If a source you control would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Gudul Lurker
{U} — Creature — Salamander — 1/1 — uncommon
This creature can't be blocked.
Megamorph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Curious Cadaver
{2}{U}{B} — Creature — Zombie Detective — 3/1 — uncommon
Flying
When you sacrifice a Clue, return this card from your graveyard to your hand.

## Sphinx of Jwar Isle
{4}{U}{U} — Creature — Sphinx — 5/5 — rare
Flying
Shroud (This creature can't be the target of spells or abilities.)
You may look at the top card of your library any time.

## Caparocti Sunborn
{2}{R}{W} — Legendary Creature — Human Soldier — 4/4 — uncommon
Whenever Caparocti Sunborn attacks, you may tap two untapped artifacts and/or creatures you control. If you do, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Unable to Scream
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and is a Toy artifact creature with base power and toughness 0/2 in addition to its other types.
As long as enchanted creature is face down, it can't be turned face up.

## Invasion of Shandalar // Leyline Surge
{3}{G}{G} — Battle — Siege // Enchantment — mythic
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, return up to three target permanent cards from your graveyard to your hand. // At the beginning of your upkeep, you may put a permanent card from your hand onto the battlefield.

## Tell Me What You See
{1}{B} — Enchantment — uncommon
When this enchantment enters, target opponent may have you draw a card. If they don't, they lose 4 life and you surveil 1.
Whenever you face a dilemma, you may return this enchantment to its owner's hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Pendulum of Patterns
{2} — Artifact — common
When this artifact enters, you gain 3 life.
{5}, {T}, Sacrifice this artifact: Draw a card.

## Word of Blasting
{1}{R} — Instant — uncommon
Destroy target Wall. It can't be regenerated. Word of Blasting deals damage equal to that Wall's mana value to the Wall's controller.

## Pyromatics
{1}{R} — Instant — common
Replicate {1}{R} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Pyromatics deals 1 damage to any target.

## Screaming Shield
{1} — Artifact — Equipment — uncommon
Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Neighborhood Guardian
{1}{W} — Creature — Unicorn — 2/2 — uncommon
Whenever another creature you control with power 2 or less enters, target creature you control gets +1/+1 until end of turn.

## Salivating Gremlins
{2}{R} — Creature — Gremlin — 2/3 — common
Whenever an artifact you control enters, this creature gets +2/+0 and gains trample until end of turn.

## Dreamcaller Siren
{2}{U}{U} — Creature — Siren Pirate — 3/3 — rare
Flash
Flying
This creature can block only creatures with flying.
When this creature enters, if you control another Pirate, tap up to two target nonland permanents.

## Final-Word Phantom
{2}{U} — Creature — Spirit Detective — 1/4 — rare
Flash
Flying
During each opponent's end step, you may cast spells as though they had flash.

## Song of Stupefaction
{1}{U} — Enchantment — Aura — common
Enchant creature or Vehicle
When this Aura enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
Fathomless descent — Enchanted permanent gets -X/-0, where X is the number of permanent cards in your graveyard.

## Smirking Spelljacker
{4}{U} — Creature — Djinn Wizard Rogue — 3/3 — rare
Flash
Flying
When this creature enters, exile target spell an opponent controls.
Whenever this creature attacks, if a card is exiled with it, you may cast the exiled card without paying its mana cost.

## Meria's Outrider
{4}{R} — Creature — Elf Archer — 4/4 — common
Reach
Domain — When this creature enters, it deals damage to each opponent equal to the number of basic land types among lands you control.

## Coordinated Barrage
{W} — Instant — common
Choose a creature type. Coordinated Barrage deals damage to target attacking or blocking creature equal to the number of permanents you control of the chosen type.

## Culling Dais
{2} — Artifact — uncommon
{T}, Sacrifice a creature: Put a charge counter on this artifact.
{1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

## Recruit the Worthy
{W} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Create a 1/1 white Soldier creature token.

## Azula Always Lies
{1}{B} — Instant — Lesson — common
Choose one or both —
• Target creature gets -1/-1 until end of turn.
• Put a +1/+1 counter on target creature.

## Simian Spirit Guide
{2}{R} — Creature — Ape Spirit — 2/2 — common
Exile this card from your hand: Add {R}.

## Master Healer
{4}{W} — Creature — Human Cleric — 1/4 — rare
{T}: Prevent the next 4 damage that would be dealt to any target this turn.

## Dragon Grip
{2}{R} — Enchantment — Aura — uncommon
Ferocious — If you control a creature with power 4 or greater, you may cast this spell as though it had flash. (You may cast it any time you could cast an instant.)
Enchant creature
Enchanted creature gets +2/+0 and has first strike.

## Orzhov Charm
{W}{B} — Instant — uncommon
Choose one —
• Return target creature you control and all Auras you control attached to it to their owner's hand.
• Destroy target creature and you lose life equal to its toughness.
• Return target creature card with mana value 1 or less from your graveyard to the battlefield.

## Nessian Game Warden
{3}{G}{G} — Creature — Beast — 4/5 — uncommon
When this creature enters, look at the top X cards of your library, where X is the number of Forests you control. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Oblivious Bookworm
{G}{U} — Creature — Human Wizard — 2/3 — uncommon
At the beginning of your end step, you may draw a card. If you do, discard a card unless a permanent entered the battlefield face down under your control this turn or you turned a permanent face up this turn.

## Monk Class
{W}{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
The second spell you cast each turn costs {1} less to cast.
{W}{U}: Level 2
When this Class becomes level 2, return up to one target nonland permanent to its owner's hand.
{1}{W}{U}: Level 3
At the beginning of your upkeep, exile the top card of your library. For as long as it remains exiled, it has "You may cast this card from exile as long as you've cast another spell this turn."

## Silence
{W} — Instant — rare
Your opponents can't cast spells this turn.

## Long Goodbye
{1}{B} — Instant — uncommon
This spell can't be countered. (This includes by the ward ability.)
Destroy target creature or planeswalker with mana value 3 or less.

## Harbinger of Night
{2}{B}{B} — Creature — Spirit — 2/3 — rare
At the beginning of your upkeep, put a -1/-1 counter on each creature.

## Clickslither
{1}{R}{R}{R} — Creature — Insect — 3/3 — rare
Haste
Sacrifice a Goblin: This creature gets +2/+2 and gains trample until end of turn.

## Mammoth Growth
{2}{G} — Instant — common
Target creature gets +4/+4 until end of turn.
Foretell {G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Notorious Throng
{3}{U} — Kindred Sorcery — Rogue — rare
Prowl {5}{U} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Rogue.)
Create X 1/1 black Faerie Rogue creature tokens with flying, where X is the damage dealt to your opponents this turn. If this spell's prowl cost was paid, take an extra turn after this one.

## Most Decrepit Old Bird // Speak Secrets
{U} // {1}{U} — Creature — Bird // Sorcery — Adventure — 1/1 — rare
Flying
Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill four cards, then put an instant or sorcery card from among them into your hand.

## Ravenous Vampire
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
Flying
At the beginning of your upkeep, you may sacrifice a nonartifact creature. If you do, put a +1/+1 counter on this creature. If you don't, tap this creature.

## Delraich
{6}{B} — Creature — Horror — 6/6 — rare
You may sacrifice three black creatures rather than pay this spell's mana cost.
Trample

## Blood Price
{3}{B} — Sorcery — common
Look at the top four cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order. You lose 2 life.

## Sanguinary Priest
{3}{B} — Creature — Astartes Cleric — 2/4 — uncommon
Lifelink
Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

## Cemetery Protector
{2}{W}{W} — Creature — Human Soldier — 3/4 — mythic
Flash
When this creature enters, exile a card from a graveyard.
Whenever you play a land or cast a spell, if it shares a card type with the exiled card, create a 1/1 white Human creature token.

## Sokrates, Athenian Teacher
{1}{W}{U} — Legendary Creature — Human Advisor — 0/4 — rare
Defender
Sokrates has hexproof as long as it's untapped.
Sokratic Dialogue — {T}: Until end of turn, target creature gains "If this creature would deal combat damage to a player, prevent that damage. This creature's controller and that player each draw half that many cards, rounded down."

## Shadow Slice
{4}{B} — Sorcery — common
Target opponent loses 3 life.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Caltrops
{3} — Artifact — uncommon
Whenever a creature attacks, this artifact deals 1 damage to it.

## Sterling Supplier
{4}{W} — Creature — Bird Soldier — 3/4 — common
Flying
When this creature enters, put a +1/+1 counter on another target creature you control.

## Ghastly Death Tyrant
{4}{B}{B} — Creature — Beholder Skeleton — 6/5 — common
When this creature enters, choose one —
• Disintegration Ray — Destroy target enchantment an opponent controls. You lose life equal to its mana value.
• Death Ray — Creatures you control gain deathtouch until end of turn.

## Earthrumbler
{4}{G} — Artifact — Vehicle — 7/6 — uncommon
Vigilance, trample
Exile an artifact or creature card from your graveyard: This Vehicle becomes an artifact creature until end of turn.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Merfolk Trickster
{U}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
Flash
When this creature enters, tap target creature an opponent controls. It loses all abilities until end of turn.

## Quirion Trailblazer
{3}{G} — Creature — Elf Scout — 1/2 — common
When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Duskwalker
{B} — Creature — Human Minion — 1/1 — common
Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it and with fear. (It can't be blocked except by artifact creatures and/or black creatures.)

## Kami of Whispered Hopes
{2}{G} — Creature — Spirit — 1/1 — uncommon
If one or more +1/+1 counters would be put on a permanent you control, that many plus one +1/+1 counters are put on that permanent instead.
{T}: Add X mana of any one color, where X is this creature's power.

## Repurposed Enforcer
{1}{W} — Creature — Human Soldier — 3/2 — rare
Whenever this creature attacks, empower Jace X, where X is the number of creatures you control. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Auspicious Ancestor
{3}{W} — Creature — Human Cleric — 2/3 — rare
When this creature dies, you gain 3 life.
Whenever a player casts a white spell, you may pay {1}. If you do, you gain 1 life.

## Hunter's Talent
{1}{G} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
When this Class enters, target creature you control deals damage equal to its power to target creature you don't control.
{1}{G}: Level 2
Whenever you attack, target attacking creature gets +1/+0 and gains trample until end of turn.
{3}{G}: Level 3
At the beginning of your end step, if you control a creature with power 4 or greater, draw a card.

## Jailbreak
{1}{W} — Sorcery — rare
Return target permanent card in an opponent's graveyard to the battlefield under their control. When that permanent enters, return up to one target permanent card with equal or lesser mana value from your graveyard to the battlefield.

## Nocturnal Raid
{2}{B}{B} — Instant — uncommon
Black creatures get +2/+0 until end of turn.

## The Vision and Scarlet Witch
{2}{R}{R} — Legendary Artifact Creature — Mutant Hero — 3/3 — mythic
Flying
Whenever you cast a spell, add {R} and put a +1/+1 counter on The Vision and Scarlet Witch.

## Captain Michael Burnham
{2}{R} — Legendary Creature — Human Officer — 3/3 — uncommon
Trample
Landfall — Whenever a land you control enters, Captain Burnham deals 1 damage to each opponent. If this is the second time this ability has resolved this turn, put a +1/+1 counter on Captain Burnham.

## Vigilant Drake
{4}{U} — Creature — Drake — 3/3 — common
Flying
{2}{U}: Untap this creature.

## Havengul Laboratory // Havengul Mystery
(no cost) — Legendary Land // Legendary Land — rare
{T}: Add {C}.
{4}, {T}: Investigate. (Create a colorless Clue artifact token with "{2}, Sacrifice this artifact: Draw a card.")
At the beginning of your end step, if you sacrificed three or more Clues this turn, transform Havengul Laboratory. // When this land transforms into Havengul Mystery, return target creature card from your graveyard to the battlefield.
When the creature put onto the battlefield with Havengul Mystery leaves the battlefield, transform Havengul Mystery.
{T}, Pay 1 life: Add {B}.

## Crashing Tide
{2}{U} — Sorcery — common
This spell has flash as long as you control a Merfolk.
Return target creature to its owner's hand.
Draw a card.

## Chaos Spewer
{2}{B/R} — Creature — Goblin Warlock — 5/4 — common
When this creature enters, you may pay {2}. If you don't, blight 2. (To blight 2, put two -1/-1 counters on a creature you control.)

## Living Hive
{6}{G}{G} — Creature — Elemental Insect — 6/6 — rare
Trample
Whenever this creature deals combat damage to a player, create that many 1/1 green Insect creature tokens.

## Yawgmoth, Thran Physician
{2}{B}{B} — Legendary Creature — Human Cleric — 2/4 — mythic
Protection from Humans
Pay 1 life, Sacrifice another creature: Put a -1/-1 counter on up to one target creature and draw a card.
{B}{B}, Discard a card: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Fairgrounds Warden
{2}{W} — Creature — Dwarf Soldier — 1/3 — uncommon
When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield.

## Combat Courier
{1} — Artifact Creature — Construct — 1/1 — common
{2}, Sacrifice this creature: Draw a card.
Unearth {U} ({U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Ethereal Whiskergill
{3}{U} — Creature — Elemental — 4/3 — uncommon
Flying
This creature can't attack unless defending player controls an Island.

## Iroh, Firebending Instructor
{2}{R} — Legendary Creature — Human Noble Ally — 2/2 — uncommon
Whenever Iroh attacks, attacking creatures get +1/+1 until end of turn.

## Diviner's Wand
{3} — Kindred Artifact — Wizard Equipment — uncommon
Equipped creature has "Whenever you draw a card, this creature gets +1/+1 and gains flying until end of turn" and "{4}: Draw a card."
Whenever a Wizard creature enters, you may attach this Equipment to it.
Equip {3}

## Jawbone Skulkin
{1} — Artifact Creature — Scarecrow — 1/1 — common
{2}: Target red creature gains haste until end of turn.

## Advance Scout
{1}{W} — Creature — Human Soldier Scout — 1/1 — common
First strike
{W}: Target creature gains first strike until end of turn.

## The Motherlode, Excavator
{3}{R}{R} — Legendary Artifact Creature — Robot — 5/5 — rare
When The Motherlode enters, choose target opponent. You get an amount of {E} (energy counters) equal to the number of nonbasic lands that player controls.
Whenever The Motherlode attacks, you may pay {E}{E}{E}{E}. When you do, destroy target nonbasic land defending player controls, and creatures that player controls without flying can't block this turn.

## Sergeant-at-Arms
{2}{W} — Creature — Human Soldier — 2/3 — common
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.

## Gold Myr
{2} — Artifact Creature — Myr — 1/1 — common
{T}: Add {W}.

## Descend upon the Sinful
{4}{W}{W} — Sorcery — mythic
Exile all creatures.
Delirium — Create a 4/4 white Angel creature token with flying if there are four or more card types among cards in your graveyard.

## Eagle of the Great Shelf
{4}{W} — Creature — Bird Soldier — 2/5 — uncommon
Flying
Whenever this creature attacks, it gets +1/+1 until end of turn for each other creature you control.

## Djinn of the Fountain
{4}{U}{U} — Creature — Djinn — 4/4 — uncommon
Flying
Whenever you cast an instant or sorcery spell, choose one —
• This creature gets +1/+1 until end of turn.
• Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
• Scry 1.

## Firesong and Sunspeaker
{4}{R}{W} — Legendary Creature — Minotaur Cleric — 4/6 — rare
Red instant and sorcery spells you control have lifelink.
Whenever a white instant or sorcery spell causes you to gain life, Firesong and Sunspeaker deals 3 damage to target creature or player.

## Selesnya Locket
{3} — Artifact — common
{T}: Add {G} or {W}.
{G/W}{G/W}{G/W}{G/W}, {T}, Sacrifice this artifact: Draw two cards.

## Mischievous Poltergeist
{2}{B} — Creature — Spirit — 1/1 — uncommon
Flying
Pay 1 life: Regenerate this creature.

## Simic Fluxmage
{2}{U} — Creature — Merfolk Wizard — 1/2 — uncommon
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
{1}{U}, {T}: Move a +1/+1 counter from this creature onto target creature.

## Paragon of Gathering Mists
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
Other blue creatures you control get +1/+1.
{U}, {T}: Another target blue creature you control gains flying until end of turn.

## Ephara's Dispersal
{2}{U} — Instant — common
This spell costs {2} less to cast if it targets an attacking creature.
Return target creature to its owner's hand. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Dwarven Scorcher
{R} — Creature — Dwarf — 1/1 — common
Sacrifice this creature: This creature deals 1 damage to target creature unless that creature's controller has this creature deal 2 damage to them.

## Wall of Roots
{1}{G} — Creature — Plant Wall — 0/5 — common
Defender
Put a -0/-1 counter on this creature: Add {G}. Activate only once each turn.

## Render Silent
{W}{U}{U} — Instant — rare
Counter target spell. Its controller can't cast spells this turn.

## Mockery of Nature
{9} — Creature — Eldrazi Beast — 6/5 — uncommon
Emerge {7}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may destroy target artifact or enchantment.

## Burning-Tree Shaman
{1}{R}{G} — Creature — Centaur Shaman — 3/4 — rare
Whenever a player activates an ability that isn't a mana ability, this creature deals 1 damage to that player.

## Sever the Bloodline
{3}{B} — Sorcery — uncommon
Exile target creature and all other creatures with the same name as that creature.
Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Shamble Back
{B} — Sorcery — common
Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token. You gain 2 life.

## Bosk Banneret
{1}{G} — Creature — Treefolk Shaman — 1/3 — common
Treefolk spells and Shaman spells you cast cost {1} less to cast.

## Medicine Runner
{1}{G/W} — Creature — Elf Cleric — 2/1 — common
When this creature enters, you may remove a counter from target permanent.

## Detention Chariot
{4}{W}{W} — Artifact — Vehicle — 6/6 — uncommon
When this Vehicle enters, exile target artifact or creature an opponent controls until this Vehicle leaves the battlefield.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)
Cycling {W} ({W}, Discard this card: Draw a card.)

## Blinding Drone
{1}{U} — Creature — Eldrazi Drone — 1/3 — common
Devoid (This card has no color.)
{C}, {T}: Tap target creature. ({C} represents colorless mana.)

## Constrictor Sage
{4}{U} — Creature — Snake Wizard — 4/4 — uncommon
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Renew — {2}{U}, Exile this card from your graveyard: Tap target creature an opponent controls and put a stun counter on it. Activate only as a sorcery.

## Sky Crier
{1}{W} — Creature — Bird Citizen — 1/1 — common
Flying, lifelink
{3}{W}: You and target opponent each draw a card.

## Pulse of the Fields
{1}{W}{W} — Instant — rare
You gain 4 life. Then if an opponent has more life than you, return Pulse of the Fields to its owner's hand.

## Sunstar Expansionist
{1}{W} — Creature — Human Knight — 2/3 — uncommon
When this creature enters, if an opponent controls more lands than you, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
Landfall — Whenever a land you control enters, this creature gets +1/+0 until end of turn.

## Ringwraiths
{4}{B}{B} — Creature — Wraith Knight — 5/5 — rare
When this creature enters, target creature an opponent controls gets -3/-3 until end of turn. If that creature is legendary, its controller loses 3 life.
When the Ring tempts you, return this card from your graveyard to your hand.

## Cabal Slaver
{2}{B} — Creature — Human Cleric — 2/1 — uncommon
Whenever a Goblin deals combat damage to a player, that player discards a card.

## Cranial Extraction
{3}{B} — Sorcery — Arcane — rare
Choose a nonland card name. Search target player's graveyard, hand, and library for all cards with that name and exile them. Then that player shuffles.

## Unexplained Absence
{3}{W} — Instant — rare
For each player, exile up to one target nonland permanent that player controls. For each permanent exiled this way, its controller cloaks the top card of their library. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)

## Ascendant Evincar
{4}{B}{B} — Legendary Creature — Phyrexian Vampire Noble — 3/3 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Other black creatures get +1/+1.
Nonblack creatures get -1/-1.

## Despise
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a creature or planeswalker card from it. That player discards that card.

## Embodiment of Agonies
{1}{B}{B} — Creature — Demon — 0/0 — rare
Flying, deathtouch
This creature enters with a +1/+1 counter on it for each different mana cost among nonland cards in your graveyard. (For example, {2}{B} and {1}{B}{B} are different mana costs.)

## Unnatural Growth
{1}{G}{G}{G}{G} — Enchantment — rare
At the beginning of each combat, double the power and toughness of each creature you control until end of turn.

## Ninja of the Deep Hours
{3}{U} — Creature — Human Ninja — 2/2 — common
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may draw a card.

## Churning Reservoir
{R} — Artifact — uncommon
At the beginning of your upkeep, put an oil counter on another target nontoken artifact or creature you control.
{2}, {T}: Create a 1/1 red Phyrexian Goblin creature token. Activate only if an oil counter was removed from a permanent you controlled this turn or a permanent with an oil counter on it was put into a graveyard this turn.

## Sensei Golden-Tail
{1}{W} — Legendary Creature — Fox Samurai — 2/1 — rare
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{1}{W}, {T}: Put a training counter on target creature. That creature gains bushido 1 and becomes a Samurai in addition to its other creature types. Activate only as a sorcery.

## Rowen
{2}{G}{G} — Enchantment — rare
Reveal the first card you draw each turn. Whenever you reveal a basic land card this way, draw a card.

## Beast-Kin Ranger
{2}{G} — Creature — Elf Ranger — 3/3 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

## Expel the Unworthy
{1}{W} — Sorcery — common
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Choose target creature with mana value 3 or less. If this spell was kicked, instead choose target creature. Exile the chosen creature, then its controller gains life equal to its mana value.

## Mind's Eye
{5} — Artifact — rare
Whenever an opponent draws a card, you may pay {1}. If you do, draw a card.

## Electro, Assaulting Battery
{1}{R}{R} — Legendary Creature — Human Villain — 2/3 — rare
Flying
You don't lose unspent red mana as steps and phases end.
Whenever you cast an instant or sorcery spell, add {R}.
When Electro leaves the battlefield, you may pay {X}. When you do, he deals X damage to target player.

## Jukai Preserver
{3}{G} — Enchantment Creature — Human Druid — 3/3 — common
When this creature enters, put a +1/+1 counter on target creature you control.
Channel — {2}{G}, Discard this card: Put a +1/+1 counter on each of up to two target creatures you control.

## Sokenzan Smelter
{1}{R} — Creature — Goblin Artificer — 2/2 — uncommon
At the beginning of combat on your turn, you may pay {1} and sacrifice an artifact. If you do, create a 3/1 red Construct artifact creature token with haste.

## Rutherford, Upgraded Ensign
{2}{W} — Legendary Creature — Human Artificer — 2/2 — uncommon
When Rutherford enters, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Whenever you cast a Spacecraft spell, put a +1/+1 counter on target creature.

## Magitek Scythe
{4} — Artifact — Equipment — rare
A Test of Your Reflexes! — When this Equipment enters, you may attach it to target creature you control. If you do, that creature gains first strike until end of turn and must be blocked this turn if able.
Equipped creature gets +2/+1.
Equip {2}

## Rune of Sustenance
{1}{W} — Enchantment — Aura Rune — uncommon
Enchant permanent
When this Aura enters, draw a card.
As long as enchanted permanent is a creature, it has lifelink.
As long as enchanted permanent is an Equipment, it has "Equipped creature has lifelink."

## Restore
{1}{G} — Sorcery — uncommon
Put target land card from a graveyard onto the battlefield under your control.

## Campus Guide
{2} — Artifact Creature — Golem — 2/1 — common
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Ceremonial Guard
{2}{R} — Creature — Human Soldier — 3/4 — common
When this creature attacks or blocks, destroy it at end of combat.

## Blanchwood Armor
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each Forest you control.

## Cage of Hands
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{1}{W}: Return this Aura to its owner's hand.

## Soul Ransom
{2}{U}{B} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

## Necromentia
{1}{B}{B} — Sorcery — rare
Choose a card name other than a basic land card name. Search target opponent's graveyard, hand, and library for any number of cards with that name and exile them. That player shuffles, then creates a 2/2 black Zombie creature token for each card exiled from their hand this way.

## Sanar, Unfinished Genius // Wild Idea
{U}{R} // {3}{U}{R} — Legendary Creature — Goblin Sorcerer // Sorcery — 0/4 — uncommon
Sanar enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
{T}: Create a Treasure token. Activate only if you've cast an instant or sorcery spell this turn. // Search your library for an instant or sorcery card, reveal it, put it into your hand, then shuffle.

## Melancholic Poet
{1}{B} — Creature — Elf Bard — 2/2 — common
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, each opponent loses 1 life and you gain 1 life.

## Ingenious Infiltrator
{2}{U}{B} — Creature — Vedalken Ninja — 2/3 — uncommon
Ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever a Ninja you control deals combat damage to a player, draw a card.

## Ral Zarek
{2}{U}{R} — Legendary Planeswalker — Ral — mythic
+1: Tap target permanent, then untap another target permanent.
−2: Ral Zarek deals 3 damage to any target.
−7: Flip five coins. Take an extra turn after this one for each coin that comes up heads.

## Words of War
{2}{R} — Enchantment — rare
{1}: The next time you would draw a card this turn, this enchantment deals 2 damage to any target instead.

## Grist, the Hunger Tide
{1}{B}{G} — Legendary Planeswalker — Grist — mythic
As long as Grist isn't on the battlefield, it's a 1/1 Insect creature in addition to its other types.
+1: Create a 1/1 black and green Insect creature token, then mill a card. If an Insect card was milled this way, put a loyalty counter on Grist and repeat this process.
−2: You may sacrifice a creature. When you do, destroy target creature or planeswalker.
−5: Each opponent loses life equal to the number of creature cards in your graveyard.

## Hardened Berserker
{2}{R} — Creature — Human Berserker — 3/2 — common
Whenever this creature attacks, the next spell you cast this turn costs {1} less to cast.

## Dragon Mask
{3} — Artifact — uncommon
{3}, {T}: Target creature you control gets +2/+2 until end of turn. Return it to its owner's hand at the beginning of the next end step. (Return it only if it's on the battlefield.)

## Weaver of Lightning
{2}{R} — Creature — Human Shaman — 1/4 — uncommon
Reach (This creature can block creatures with flying.)
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to target creature an opponent controls.

## Emeria's Call // Emeria, Shattered Skyclave
{4}{W}{W}{W} — Sorcery // Land — mythic
Create two 4/4 white Angel Warrior creature tokens with flying. Non-Angel creatures you control gain indestructible until your next turn. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {W}.

## Gruul Beastmaster
{3}{G} — Creature — Human Shaman — 2/2 — uncommon
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Whenever this creature attacks, another target creature you control gets +X/+0 until end of turn, where X is this creature's power.

## Training Drone
{3} — Artifact Creature — Drone — 4/4 — common
This creature can't attack or block unless it's equipped.

## Hercules, Olympian Hero
{3}{W}{W} — Legendary Creature — Demigod Warrior Hero — 3/3 — rare
Whenever Hercules attacks, put a +1/+1 counter on him. He gains indestructible until end of turn.
Whenever Hercules is dealt damage for the first time each turn, put that many +1/+1 counters on him. (He must survive the damage to get the counters.)

## Nimble Brigand
{2}{U} — Creature — Human Rogue — 1/3 — uncommon
This creature can't be blocked if you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
Whenever this creature deals combat damage to a player, draw a card.

## Phyrexian Lens
{3} — Artifact — rare
{T}, Pay 1 life: Add one mana of any color.

## Drannith Stinger
{1}{R} — Creature — Human Wizard — 2/2 — common
Whenever you cycle another card, this creature deals 1 damage to each opponent.
Cycling {1} ({1}, Discard this card: Draw a card.)

## Cabal Pit
(no cost) — Land — uncommon
{T}: Add {B}. This land deals 1 damage to you.
Threshold — {B}, {T}, Sacrifice this land: Target creature gets -2/-2 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Grishnákh, Brash Instigator
{2}{R} — Legendary Creature — Goblin Soldier — 1/1 — uncommon
When Grishnákh enters, amass Orcs 2. When you do, until end of turn, gain control of target nonlegendary creature an opponent controls with power less than or equal to the amassed Army's power. Untap that creature. It gains haste until end of turn.

## Elven Ambush
{3}{G} — Instant — uncommon
Create a 1/1 green Elf Warrior creature token for each Elf you control.

## Pride of the Road
{3}{W} — Creature — Zombie Cat Warrior — 2/5 — uncommon
Vigilance
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — At the beginning of combat on your turn, target creature or Vehicle you control gains double strike until end of turn.

## Lashwhip Predator
{4}{G}{G} — Creature — Plant Beast — 5/7 — uncommon
This spell costs {2} less to cast if your opponents control three or more creatures.
Reach

## Imperial Ceratops
{4}{W} — Creature — Dinosaur — 3/5 — uncommon
Enrage — Whenever this creature is dealt damage, you gain 2 life.

## Edge of Autumn
{1}{G} — Sorcery — common
If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

## Wispmare
{2}{W} — Creature — Elemental — 1/3 — common
Flying
When this creature enters, destroy target enchantment.
Evoke {W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Life Insurance
{3}{W}{B} — Enchantment — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Whenever a nontoken creature dies, you lose 1 life and create a Treasure token.

## Clear the Land
{2}{G} — Sorcery — rare
Each player reveals the top five cards of their library, puts all land cards revealed this way onto the battlefield tapped, and exiles the rest.

## Neutralize the Guards
{2}{B} — Instant — uncommon
Creatures target opponent controls get -1/-1 until end of turn. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Deeproot Champion
{1}{G} — Creature — Merfolk Shaman — 1/1 — rare
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Vithian Stinger
{2}{R} — Creature — Human Shaman — 0/1 — uncommon
{T}: This creature deals 1 damage to any target.
Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Lore Weaver
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
Partner with Ley Weaver (When this creature enters, target player may put Ley Weaver into their hand from their library, then shuffle.)
{5}{U}{U}: Target player draws two cards.

## Anax and Cymede
{1}{R}{W} — Legendary Creature — Human Soldier — 3/2 — rare
First strike, vigilance
Heroic — Whenever you cast a spell that targets Anax and Cymede, creatures you control get +1/+1 and gain trample until end of turn.

## Chea, Friend to Maybe Too Many
{1}{W}{B}{G} — Legendary Creature — Human Wizard — 2/4 — rare
Familiar spells you cast have flash. (Bats, Birds, Cats, Dragons, Faeries, Foxes, Frogs, Imps, Lizards, and Spiders are familiars, as well as any creature with "Familiar" in its name.)
{T}: Add X {G} and each opponent loses X life, where X is the number of familiars you control.

## Clairvoyance
{U} — Instant — common
Look at target player's hand.
Draw a card at the beginning of the next turn's upkeep.

## Wanderbrine Preacher
{1}{W} — Creature — Merfolk Cleric — 2/2 — common
Whenever this creature becomes tapped, you gain 2 life.

## Lyra, Archangel of Dawn
{2}{W} — Legendary Creature — Angel Knight — 3/3 — rare
Flying
Whenever you gain life, put a +1/+1 counter on each Angel you control.

## The Flood of Mars
{2}{U}{U} — Creature — Alien Zombie Horror — 3/3 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Water Always Wins — Whenever this creature attacks, put a flood counter on another target creature or land. If it's a creature, it becomes a copy of this creature. If it's a land, it becomes an Island in addition to its other types.

## Crosswinds
{1}{G} — Enchantment — uncommon
Creatures with flying get -2/-0.

## Coastline Marauders
{2}{R} — Creature — Human Pirate — 0/3 — uncommon
Trample
Whenever this creature attacks, it gets +1/+0 until end of turn for each land defending player controls.
Encore {4}{R}{R} ({4}{R}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Herald of Faith
{3}{W}{W} — Creature — Angel — 4/3 — uncommon
Flying
Whenever this creature attacks, you gain 2 life.

## Disintegrate
{X}{R} — Sorcery — special
Disintegrate deals X damage to any target. If it's a creature, it can't be regenerated this turn, and if it would die this turn, exile it instead.

## Descendants' Path
{2}{G} — Enchantment — rare
At the beginning of your upkeep, reveal the top card of your library. If it's a creature card that shares a creature type with a creature you control, you may cast it without paying its mana cost. If you don't cast it, put it on the bottom of your library.

## Thrull Wizard
{2}{B} — Creature — Thrull Wizard — 1/1 — uncommon
{1}{B}: Counter target black spell unless that spell's controller pays {B} or {3}.

## Moriok Scavenger
{3}{B} — Creature — Human Rogue — 2/3 — common
When this creature enters, you may return target artifact creature card from your graveyard to your hand.

## Reg Barclay, Fidgety Fantasist
{2}{U}{R} — Legendary Creature — Human Artificer — 1/5 — rare
Seek out — Whenever you draw your second card each turn, create a token that's a copy of another target creature you control, except it isn't legendary, it's an Illusion artifact in addition to its other types, and it has haste. Exile that token at the beginning of the next end step.

## Kaito's Pursuit
{2}{B} — Sorcery — common
Target player discards two cards. Ninjas and Rogues you control gain menace until end of turn. (They can't be blocked except by two or more creatures.)

## Quiet Purity
{W} — Instant — Arcane — common
Destroy target enchantment.

## Pedal to the Metal
{X}{R} — Instant — common
Target creature gets +X/+0 and gains first strike until end of turn.

## Inferno Jet
{5}{R} — Sorcery — uncommon
Inferno Jet deals 6 damage to target opponent or planeswalker.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Inspiring Call
{2}{G} — Instant — uncommon
Draw a card for each creature you control with a +1/+1 counter on it. Those creatures gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Ragged Recluse // Odious Witch
{1}{B} — Creature — Human Peasant // Creature — Human Warlock — 2/1 — common
At the beginning of your end step, if you discarded a card this turn, transform this creature. // Whenever this creature attacks, defending player loses 1 life and you gain 1 life.

## Sarinth Greatwurm
{4}{R}{G} — Creature — Wurm — 7/6 — mythic
Trample
Whenever a land enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Jace's Triumph
{2}{U} — Sorcery — uncommon
Draw two cards. If you control a Jace planeswalker, draw three cards instead.

## Matsu-Tribe Birdstalker
{2}{G}{G} — Creature — Snake Warrior Archer — 2/2 — common
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.
{G}: This creature gains reach until end of turn. (It can block creatures with flying.)

## Breakneck Rider // Neck Breaker
{1}{R}{R} — Creature — Human Scout Werewolf // Creature — Werewolf — 3/3 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Attacking creatures you control get +1/+0 and have trample.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Gahiji, Honored One
{2}{R}{G}{W} — Legendary Creature — Beast — 4/4 — mythic
Whenever a creature attacks one of your opponents or a planeswalker an opponent controls, that creature gets +2/+0 until end of turn.

## Leonin Lightbringer
{2}{W} — Creature — Cat Rebel — 3/2 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
As long as this creature is equipped, it gets +1/+1.

## Elvish Soultiller
{3}{G}{G} — Creature — Elf Mutant — 5/4 — rare
When this creature dies, choose a creature type. Shuffle all creature cards of that type from your graveyard into your library.

## Budding Insurgent
{2}{G} — Creature — Dryad Scout — 3/3 — common
Vigilance
Sacrifice this creature: Destroy target artifact or enchantment. If that permanent was a legendary enchantment, draw a card. Activate only as a sorcery.

## Mudbutton Cursetosser
{B} — Creature — Goblin Warlock — 2/1 — uncommon
As an additional cost to cast this spell, behold a Goblin or pay {2}. (To behold a Goblin, choose a Goblin you control or reveal a Goblin card from your hand.)
This creature can't block.
When this creature dies, destroy target creature an opponent controls with power 2 or less.

## Valley Rotcaller
{1}{B} — Creature — Squirrel Warlock — 1/3 — rare
Menace
Whenever this creature attacks, each opponent loses X life and you gain X life, where X is the number of other Squirrels, Bats, Lizards, and Rats you control.

## Ironclaw Buzzardiers
{2}{R} — Creature — Orc Scout — 2/2 — common
This creature can't block creatures with power 2 or greater.
{R}: This creature gains flying until end of turn.

## Grip of Chaos
{4}{R}{R} — Enchantment — rare
Whenever a spell or ability is put onto the stack, if it has a single target, reselect its target at random. (Select from among all legal targets.)

## Kavu Primarch
{3}{G} — Creature — Kavu — 3/3 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
If this creature was kicked, it enters with four +1/+1 counters on it.

## Boundary Lands Ranger
{1}{R} — Creature — Human Ranger — 2/2 — uncommon
At the beginning of combat on your turn, if you control a creature with power 4 or greater, you may discard a card. If you do, draw a card.

## Peter Parker // Amazing Spider-Man
{1}{W} — Legendary Creature — Human Scientist Hero // Legendary Creature — Spider Human Hero — 0/1 — mythic
When Peter Parker enters, create a 2/1 green Spider creature token with reach.
{1}{G}{W}{U}: Transform Peter Parker. Activate only as a sorcery. // Vigilance, reach
Each legendary spell you cast that's one or more colors has web-slinging {G}{W}{U}. (You may cast a spell for its web-slinging cost if you also return a tapped creature you control to its owner's hand.)

## Lord of Shatterskull Pass
{3}{R} — Creature — Minotaur Shaman — 3/3 — rare
Level up {1}{R} ({1}{R}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-5
6/6
LEVEL 6+
6/6
Whenever this creature attacks, it deals 6 damage to each creature defending player controls.

## Stirge
{B} — Creature — Insect Bat — 1/1 — common
Flying
This creature can't block.
Blood Drain — {1}{B}, Pay 1 life, Sacrifice this creature: Draw a card.

## Seraphic Steed
{G}{W} — Creature — Unicorn Mount — 2/2 — rare
First strike, lifelink
Whenever this creature attacks while saddled, create a 3/3 white Angel creature token with flying.
Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Push the Limit
{5}{R}{R} — Sorcery — uncommon
Return all Mount and Vehicle cards from your graveyard to the battlefield. Sacrifice them at the beginning of the next end step.
Vehicles you control become artifact creatures until end of turn. Creatures you control gain haste until end of turn.

## Ancient Kavu
{3}{R} — Creature — Kavu — 3/3 — common
{2}: This creature becomes colorless until end of turn.

## Entreat the Dead
{X}{X}{B}{B}{B} — Sorcery — rare
Return X target creature cards from your graveyard to the battlefield.
Miracle {X}{B}{B} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Their Number Is Legion
{X}{B}{B}{B}{B} — Sorcery — rare
Create X tapped 2/2 black Necron Warrior artifact creature tokens, then you gain life equal to the number of artifacts you control. Exile Their Number Is Legion.
You may cast this card from your graveyard.

## Towashi Songshaper
{1}{R} — Artifact Creature — Human Artificer — 2/2 — common
Whenever another artifact you control enters, this creature gets +1/+0 until end of turn.

## Mind Funeral
{1}{U}{B} — Sorcery — uncommon
Target opponent reveals cards from the top of their library until four land cards are revealed. That player puts all cards revealed this way into their graveyard.

## Mila, Crafty Companion // Lukka, Wayward Bonder
{1}{W}{W} — Legendary Creature — Fox // Legendary Planeswalker — Lukka — 2/3 — mythic
Whenever an opponent attacks one or more planeswalkers you control, put a loyalty counter on each planeswalker you control.
Whenever a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card. // +1: You may discard a card. If you do, draw a card. If a creature card was discarded this way, draw two cards instead.
−2: Return target creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of your next upkeep.
−7: You get an emblem with "Whenever a creature you control enters, it deals damage equal to its power to any target."

## Kongming's Contraptions
{3}{W} — Creature — Human Soldier — 2/4 — rare
{T}: This creature deals 2 damage to target attacking creature. Activate only during the declare attackers step and only if you've been attacked this step.

## Shiv's Embrace
{2}{R}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying.
{R}: Enchanted creature gets +1/+0 until end of turn.

## Refuse // Cooperate
{3}{R} // {2}{U} — Instant // Instant — rare
Refuse deals damage to target spell's controller equal to that spell's mana value. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Merrow Witsniper
{U} — Creature — Merfolk Rogue — 1/1 — common
When this creature enters, target player mills a card.

## Wild Swing
{3}{R} — Sorcery — uncommon
Choose three target nonenchantment permanents. Destroy one of them at random.

## Bewitching Leechcraft
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature has "If this creature would untap during your untap step, remove a +1/+1 counter from it instead. If you do, untap it." (Otherwise, it doesn't untap.)

## Victorious Destruction
{4}{R} — Sorcery — common
Destroy target artifact or land. Its controller loses 1 life.

## Tundra Fumarole
{1}{R}{R} — Snow Sorcery — rare
Tundra Fumarole deals 4 damage to target creature or planeswalker. Add {C} for each {S} spent to cast this spell. Until end of turn, you don't lose this mana as steps and phases end. ({S} is mana from a snow source.)

## Aang, the Last Airbender
{3}{W} — Legendary Creature — Human Avatar Ally — 3/2 — uncommon
Flying
When Aang enters, airbend up to one other target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Whenever you cast a Lesson spell, Aang gains lifelink until end of turn.

## Merfolk Secretkeeper // Venture Deeper
{U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure — 0/4 — common
// Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

## Visions of Brutality
{1}{B} — Enchantment — Aura — uncommon
Devoid (This card has no color.)
Enchant creature
Enchanted creature can't block.
Whenever enchanted creature deals damage, its controller loses that much life.

## Hedron Matrix
{4} — Artifact — Equipment — rare
Equipped creature gets +X/+X, where X is its mana value.
Equip {4}

## Cut Short
{2}{W} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target planeswalker that was activated this turn or tapped creature.

## Ty Lee, Artful Acrobat
{2}{R} — Legendary Creature — Human Performer — 3/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Ty Lee attacks, you may pay {1}. When you do, target creature can't block this turn.

## Crown of Doom
{3} — Artifact — rare
Whenever a creature attacks you or a planeswalker you control, it gets +2/+0 until end of turn.
{2}: Target player other than this artifact's owner gains control of it. Activate only during your turn.

## Joven's Tools
{6} — Artifact — uncommon
{4}, {T}: Target creature can't be blocked this turn except by Walls.

## Asylum Visitor
{1}{B} — Creature — Vampire Wizard — 3/1 — uncommon
At the beginning of each player's upkeep, if that player has no cards in hand, you draw a card and you lose 1 life.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Alexi's Cloak
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature has shroud. (It can't be the target of spells or abilities.)

## Solidarity of Heroes
{1}{G} — Instant — uncommon
Strive — This spell costs {1}{G} more to cast for each target beyond the first.
Choose any number of target creatures. Double the number of +1/+1 counters on each of them.

## Stasis Field
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has base power and toughness 0/2, has defender, and loses all other abilities.

## Tenth District Veteran
{2}{W} — Creature — Human Soldier — 2/3 — common
Vigilance
Whenever this creature attacks, untap another target creature you control.

## Brazen Upstart
{R}{G}{W} — Creature — Elf Shaman — 4/2 — uncommon
Vigilance
When this creature dies, look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Gnat Miser
{B} — Creature — Rat Shaman — 1/1 — common
Each opponent's maximum hand size is reduced by one.

## Lavabrink Venturer
{2}{W} — Creature — Human Soldier — 3/3 — rare
As this creature enters, choose odd or even. (Zero is even.)
This creature has protection from each mana value of the chosen quality.

## Farmstead Gleaner
{3} — Artifact Creature — Scarecrow — 2/2 — uncommon
This creature doesn't untap during your untap step.
{2}, {Q}: Put a +1/+1 counter on this creature. ({Q} is the untap symbol.)

## Kongming, "Sleeping Dragon"
{2}{W}{W} — Legendary Creature — Human Advisor — 2/2 — uncommon
Other creatures you control get +1/+1.

## Pathmaker Initiate
{1}{R} — Creature — Human Wizard — 2/1 — common
{T}: Target creature with power 2 or less can't be blocked this turn.

## The Restoration of Eiganjo // Architect of Restoration
{2}{W} — Enchantment — Saga // Enchantment Creature — Fox Monk — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
II — You may discard a card. When you do, return target permanent card with mana value 2 or less from your graveyard to the battlefield tapped.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Vigilance
Whenever this creature attacks or blocks, create a 1/1 colorless Spirit creature token.

## Advice from the Fae
{2/U}{2/U}{2/U} — Sorcery — uncommon
({2/U} can be paid with any two mana or with {U}. This card's mana value is 6.)
Look at the top five cards of your library. If you control more creatures than each other player, put two of those cards into your hand. Otherwise, put one of them into your hand. Then put the rest on the bottom of your library in any order.

## Makindi Sliderunner
{1}{R} — Creature — Beast — 2/1 — common
Trample
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Synth Eradicator
{2}{R} — Artifact Creature — Synth Soldier — 3/3 — rare
Haste
Whenever this creature attacks, exile the top card of your library. You may get {E}{E} (two energy counters). If you don't, you may play that card this turn.
{T}, Pay {E}{E}{E}: This creature deals 3 damage to any target.

## Pit Keeper
{1}{B} — Creature — Human Wizard — 2/1 — common
When this creature enters, if you have four or more creature cards in your graveyard, you may return target creature card from your graveyard to your hand.

## Search for Glory
{2}{W} — Snow Sorcery — rare
Search your library for a snow permanent card, a legendary card, or a Saga card, reveal it, put it into your hand, then shuffle. You gain 1 life for each {S} spent to cast this spell. ({S} is mana from a snow source.)

## Tome Anima
{3}{U} — Creature — Spirit — 3/3 — common
This creature can't be blocked as long as you've drawn two or more cards this turn.

## Overzealous Muscle
{4}{B} — Creature — Ogre Mercenary — 5/4 — common
Whenever you commit a crime during your turn, this creature gains indestructible until end of turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime. Damage and effects that say "destroy" don't destroy a creature with indestructible.)

## Hermit Druid
{1}{G} — Creature — Human Druid — 1/1 — rare
{G}, {T}: Reveal cards from the top of your library until you reveal a basic land card. Put that card into your hand and all other cards revealed this way into your graveyard.

## Thundermane Dragon
{3}{R} — Creature — Dragon — 4/4 — rare
Flying
You may look at the top card of your library any time.
You may cast creature spells with power 4 or greater from the top of your library. If you cast a creature spell this way, it gains haste until end of turn.

## Font of Progress
{U} — Artifact — uncommon
This artifact enters with two oil counters on it.
{3}, {T}: Target player mills X cards, where X is the number of oil counters on this artifact.

## Frostwalk Bastion
(no cost) — Snow Land — uncommon
{T}: Add {C}.
{1}{S}: Until end of turn, this land becomes a 2/3 Construct artifact creature. It's still a land. ({S} can be paid with one mana from a snow source.)
Whenever this land deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## The Hunger Tide Rises
{2}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Create a 1/1 black and green Insect creature token.
IV — Sacrifice any number of creatures. Search your library and/or graveyard for a creature card with mana value less than or equal to the number of creatures sacrificed this way and put it onto the battlefield. If you search your library this way, shuffle.

## Elesh Norn // The Argent Etchings
{2}{W}{W} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 3/5 — mythic
Vigilance
Whenever a source an opponent controls deals damage to you or a permanent you control, that source's controller loses 2 life unless they pay {1}.
{2}{W}, Sacrifice three other creatures: Exile Elesh Norn, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I — Incubate 2 five times, then transform all Incubator tokens you control.
II — Creatures you control get +1/+1 and gain double strike until end of turn.
III — Destroy all other permanents except for artifacts, lands, and Phyrexians. Exile this Saga, then return it to the battlefield (front face up).

## Harmonic Prodigy
{1}{R} — Creature — Human Wizard — 1/3 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
If a triggered ability of a Shaman or another Wizard you control triggers, that ability triggers an additional time.

## Furnace Hellkite
{5}{R}{R} — Artifact Creature — Dragon — 5/5 — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
{R}: This creature gets +1/+0 until end of turn.

## Battlesong Berserker
{3}{R} — Creature — Human Berserker — 3/4 — uncommon
Whenever you attack, target creature you control gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Dig Up
{G} — Sorcery — rare
Cleave {1}{B}{B}{G} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Search your library for a [basic land] card, [reveal it,] put it into your hand, then shuffle.

## Seal of Removal
{U} — Enchantment — uncommon
Sacrifice this enchantment: Return target creature to its owner's hand.

## Dark Deal
{2}{B} — Sorcery — uncommon
Each player discards all the cards in their hand, then draws that many cards minus one.

## Wight of Precinct Six
{1}{B} — Creature — Zombie — 1/1 — common
This creature gets +1/+1 for each creature card in your opponents' graveyards.

## Regenesis
{3}{G}{G} — Instant — uncommon
Return up to two target permanent cards from your graveyard to your hand.

## Eternal Dragon
{5}{W}{W} — Creature — Dragon Spirit — 5/5 — rare
Flying
{3}{W}{W}: Return this card from your graveyard to your hand. Activate only during your upkeep.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Blitz of the Thunder-Raptor
{1}{R} — Instant — uncommon
Blitz of the Thunder-Raptor deals damage to target creature or planeswalker equal to the number of instant and sorcery cards in your graveyard. If that creature or planeswalker would die this turn, exile it instead.

## Scribe of the Mindful
{2}{U} — Creature — Human Cleric — 2/2 — common
{1}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand.

## Deviant Glee
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1 and has "{R}: This creature gains trample until end of turn."

## Bubble Snare
{U} — Enchantment — Aura — common
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
Enchant creature
When this Aura enters, if it was kicked, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Chandra, Flame's Catalyst
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 3 damage to each opponent.
−2: You may cast target red instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead.
−8: Discard your hand, then draw seven cards. Until end of turn, you may cast spells from your hand without paying their mana costs.

## Crosstown Courier
{1}{U} — Creature — Vedalken — 2/1 — common
Whenever this creature deals combat damage to a player, that player mills that many cards.
