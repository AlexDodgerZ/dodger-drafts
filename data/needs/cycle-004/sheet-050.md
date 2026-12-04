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

## Lightless Evangel
{1}{B} — Creature — Vampire Cleric — 2/2 — uncommon
Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

## Prognostic Sphinx
{3}{U}{U} — Creature — Sphinx — 3/5 — rare
Flying
Discard a card: This creature gains hexproof until end of turn. Tap it.
Whenever this creature attacks, scry 3.

## Revive the Fallen
{1}{B} — Sorcery — uncommon
Return target creature card from a graveyard to its owner's hand. Clash with an opponent. If you win, return Revive the Fallen to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Powerstone Shard
{3} — Artifact — common
{T}: Add {C} for each artifact you control named Powerstone Shard.

## Stitcher's Supplier
{B} — Creature — Zombie — 1/1 — uncommon
When this creature enters or dies, mill three cards. (Put the top three cards of your library into your graveyard.)

## Malicious Advice
{X}{U}{B} — Instant — common
Tap X target artifacts, creatures, and/or lands. You lose X life.

## Gemhide Sliver
{1}{G} — Creature — Sliver — 1/1 — common
All Slivers have "{T}: Add one mana of any color."

## Dazzling Reflection
{1}{W} — Instant — common
You gain life equal to target creature's power. The next time that creature would deal damage this turn, prevent that damage.

## Balduvian Horde
{2}{R}{R} — Creature — Human Barbarian — 5/5 — common
When this creature enters, sacrifice it unless you discard a card at random.

## Fen Stalker
{3}{B} — Creature — Nightstalker — 3/2 — common
This creature has fear as long as you control no untapped lands. (It can't be blocked except by artifact creatures and/or black creatures.)

## Thran Spider
{3} — Artifact Creature — Spider — 2/4 — rare
Reach
When this creature enters, you and target opponent each create a tapped Powerstone token.
{7}: Look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Gleam of Authority
{1}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +1/+1 for each +1/+1 counter on other creatures you control.
Enchanted creature has vigilance and "{W}, {T}: Bolster 1." (To bolster 1, choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Furnace Punisher
{2}{R} — Creature — Phyrexian Warrior — 3/3 — uncommon
Menace
At the beginning of each player's upkeep, this creature deals 2 damage to that player unless they control two or more basic lands.

## Phyrexian Debaser
{3}{B} — Creature — Phyrexian Carrier — 2/2 — common
Flying
{T}, Sacrifice this creature: Target creature gets -2/-2 until end of turn.

## Photon Blast Barrage
{X}{R}{R} — Sorcery — uncommon
When you cast this spell, copy it X times. You may choose new targets for the copies.
Photon Blast Barrage deals 1 damage to target creature.

## Veiled Apparition
{1}{U} — Enchantment — uncommon
When an opponent casts a spell, if this permanent is an enchantment, it becomes a 3/3 Illusion creature with flying and "At the beginning of your upkeep, sacrifice this creature unless you pay {1}{U}."

## Blasphemous Edict
{3}{B}{B} — Sorcery — rare
You may pay {B} rather than pay this spell's mana cost if there are thirteen or more creatures on the battlefield.
Each player sacrifices thirteen creatures of their choice.

## Maraleaf Pixie
{G}{U} — Creature — Faerie — 2/2 — uncommon
Flying
{T}: Add {G} or {U}.

## Robber of the Rich
{1}{R} — Creature — Human Archer Rogue — 2/2 — mythic
Reach, haste
Whenever this creature attacks, if defending player has more cards in hand than you, exile the top card of their library. During any turn you attacked with a Rogue, you may cast that card and you may spend mana as though it were mana of any color to cast that spell.

## Exquisite Blood
{4}{B} — Enchantment — rare
Whenever an opponent loses life, you gain that much life.

## Creeping Crystal Coating
{2}{G} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets +0/+3 and has "Whenever this creature attacks, create a Food token." (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Concerted Defense
{U} — Instant — uncommon
Counter target noncreature spell unless its controller pays {1} plus an additional {1} for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Might Beyond Reason
{3}{G} — Instant — common
Put two +1/+1 counters on target creature.
Delirium — Put three +1/+1 counters on that creature instead if there are four or more card types among cards in your graveyard.

## Fortress Kin-Guard
{1}{W} — Creature — Dog Soldier — 1/2 — common
When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

## Festival of Embers
{4}{R} — Enchantment — rare
During your turn, you may cast instant and sorcery spells from your graveyard by paying 1 life in addition to their other costs.
If a card or token would be put into your graveyard from anywhere, exile it instead.
{1}{R}: Sacrifice this enchantment.

## The Master of Lake-town
{1}{B}{B} — Legendary Creature — Human Advisor — 3/2 — rare
Deathtouch
Whenever a player loses life, that player mills that many cards. (Damage causes loss of life.)
When The Master of Lake-town dies, draw a card for each graveyard with seven or more cards in it.

## Varolz, the Scar-Striped
{1}{B}{G} — Legendary Creature — Troll Warrior — 2/2 — rare
Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
Sacrifice another creature: Regenerate Varolz.

## Immerwolf
{1}{R}{G} — Creature — Wolf — 2/2 — uncommon
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Each other creature you control that's a Wolf or a Werewolf gets +1/+1.
Non-Human Werewolves you control can't transform.

## Flayed One
{2}{B} — Artifact Creature — Necron — 4/1 — uncommon
Lifelink
Flesh Flayer — When this creature enters, mill three cards.

## Baku Altar
{2} — Artifact — rare
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this artifact.
{2}, {T}, Remove a ki counter from this artifact: Create a 1/1 colorless Spirit creature token.

## Harmonic Sliver
{1}{G}{W} — Creature — Sliver — 1/1 — uncommon
All Slivers have "When this permanent enters, destroy target artifact or enchantment."

## Gishath, Sun's Avatar
{5}{R}{G}{W} — Legendary Creature — Dinosaur Avatar — 7/6 — mythic
Vigilance, trample, haste
Whenever Gishath deals combat damage to a player, reveal that many cards from the top of your library. Put any number of Dinosaur creature cards from among them onto the battlefield and the rest on the bottom of your library in a random order.

## Frontline Medic
{2}{W} — Creature — Human Cleric — 3/3 — rare
Battalion — Whenever this creature and at least two other creatures attack, creatures you control gain indestructible until end of turn.
Sacrifice this creature: Counter target spell with {X} in its mana cost unless its controller pays {3}.

## The Creation of Avacyn
{1}{B}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Search your library for a card, exile it face down, then shuffle.
II — Turn the exiled card face up. If it's a creature card, you lose life equal to its mana value.
III — You may put the exiled card onto the battlefield if it's a creature card. If you don't put it onto the battlefield, put it into its owner's hand.

## Mirror Shield
{2} — Artifact — Equipment — uncommon
Equipped creature gets +0/+2 and has hexproof and "Whenever a creature with deathtouch blocks or becomes blocked by this creature, destroy that creature."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Etali, Primal Conqueror // Etali, Primal Sickness
{5}{R}{R} — Legendary Creature — Elder Dinosaur // Legendary Creature — Phyrexian Elder Dinosaur — 7/7 — rare
Trample
When Etali enters, each player exiles cards from the top of their library until they exile a nonland card. You may cast any number of spells from among the nonland cards exiled this way without paying their mana costs.
{9}{G/P}: Transform Etali. Activate only as a sorcery. // Trample, indestructible
Whenever Etali deals combat damage to a player, they get that many poison counters. (A player with ten or more poison counters loses the game.)

## Belonging
{5}{W} — Creature — Elemental Incarnation — 6/6 — rare
When this creature enters, create three 1/1 colorless Shapeshifter creature tokens with changeling. (They're every creature type.)
Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Squelch
{1}{U} — Instant — uncommon
Counter target activated ability. (Mana abilities can't be targeted.)
Draw a card.

## Garenbrig Paladin
{4}{G} — Creature — Giant Knight — 4/4 — common
Adamant — If at least three green mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.
This creature can't be blocked by creatures with power 2 or less.

## Bilbo, Thief in the Night
{1}{U} — Legendary Creature — Halfling Rogue — 2/2 — mythic
Spells you cast from anywhere other than your hand cost {1} less to cast.
Whenever Bilbo attacks, you may cast an artifact, instant, or sorcery spell from your graveyard. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

## Cranial Ram
{B}{R} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +X/+1, where X is the number of artifacts you control.
Equip {2}

## Time Wipe
{2}{W}{W}{U} — Sorcery — rare
Return a creature you control to its owner's hand, then destroy all creatures.

## Depart the Realm
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand.
Foretell {U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Arcane Omens
{4}{B} — Sorcery — uncommon
Converge — Target player discards X cards, where X is the number of colors of mana spent to cast this spell.

## No Quarter
{3}{R} — Enchantment — rare
Whenever a creature becomes blocked by a creature with lesser power, destroy the blocking creature.
Whenever a creature blocks a creature with lesser power, destroy the attacking creature.

## Roar of Jukai
{2}{G} — Instant — Arcane — common
If you control a Forest, each blocked creature gets +2/+2 until end of turn.
Splice onto Arcane—An opponent gains 5 life. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Kor Entanglers
{4}{W} — Creature — Kor Soldier Ally — 3/4 — uncommon
Rally — Whenever this creature or another Ally you control enters, tap target creature an opponent controls.

## Foil
{2}{U}{U} — Instant — common
You may discard an Island card and another card rather than pay this spell's mana cost.
Counter target spell.

## Demon's Horn
{2} — Artifact — uncommon
Whenever a player casts a black spell, you may gain 1 life.

## Rampant Growth
{1}{G} — Sorcery — common
Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Chief of the Edge
{W}{B} — Creature — Human Warrior — 3/2 — uncommon
Other Warrior creatures you control get +1/+0.

## Inniaz, the Gale Force
{3}{U}{U} — Legendary Creature — Djinn — 4/4 — rare
Flying
{2}{W/U}: Attacking creatures with flying get +1/+1 until end of turn. ({W/U} can be paid with either {W} or {U}.)
Whenever three or more creatures you control with flying attack, each player gains control of a nonland permanent of your choice controlled by the player to their right.

## Cosmic Epiphany
{4}{U}{U} — Sorcery — rare
Draw cards equal to the number of instant and sorcery cards in your graveyard.

## Mire Shade
{1}{B} — Creature — Shade — 1/1 — uncommon
{B}, Sacrifice a Swamp: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Deathcurse Ogre
{5}{B} — Creature — Ogre Warrior — 3/3 — common
When this creature dies, each player loses 3 life.

## Scalding Tongs
{2} — Artifact — rare
At the beginning of your upkeep, if you have three or fewer cards in hand, this artifact deals 1 damage to target opponent or planeswalker.

## Ghostblade Eidolon
{2}{W} — Enchantment Creature — Spirit — 1/1 — uncommon
Bestow {5}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Double strike (This creature deals both first-strike and regular combat damage.)
Enchanted creature gets +1/+1 and has double strike.

## Aegis of the Legion
{R}{W} — Artifact — Equipment — rare
Equipped creature gets +1/+1 and has mentor. (Whenever it attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever equipped creature mentors a creature, put a shield counter on that creature. (If that creature would be dealt damage or destroyed, remove a shield counter from it instead.)
Equip {3}

## Test of Conviction
{1}{W} — Sorcery — uncommon
Choose one —
• Battle Stations — Put a +1/+1 counter on each creature you control.
• Begin Negotiations — Target opponent draws a card. You draw two cards.

## Pactdoll Terror
{3}{B} — Artifact Creature — Toy — 3/4 — common
Whenever this creature or another artifact you control enters, each opponent loses 1 life and you gain 1 life.

## Splitting Headache
{3}{B} — Sorcery — common
Choose one —
• Target player discards two cards.
• Target player reveals their hand. You choose a card from it. That player discards that card.

## Historian of Zhalfir
{2}{U}{U} — Creature — Human Wizard — 3/3 — uncommon
Whenever this creature attacks, if you control a Teferi planeswalker, draw a card.

## Super Strength
{4}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +4/+4 and has trample and ward {1}. (Whenever enchanted creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Bloodied Ghost
{1}{W/B}{W/B} — Creature — Spirit — 3/3 — uncommon
Flying
This creature enters with a -1/-1 counter on it.

## Scavenger's Talent
{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever one or more creatures you control die, create a Food token. This ability triggers only once each turn.
{1}{B}: Level 2
Whenever you sacrifice a permanent, target player mills two cards.
{2}{B}: Level 3
At the beginning of your end step, you may sacrifice three other nonland permanents. If you do, return a creature card from your graveyard to the battlefield with a finality counter on it.

## The Weatherseed Treaty
{2}{G} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
II — Create a 1/1 green Saproling creature token.
III — Domain — Target creature you control gets +X/+X and gains trample until end of turn, where X is the number of basic land types among lands you control.

## Drown in Shapelessness
{1}{U} — Instant — common
Return target creature to its owner's hand.

## Pyramid of the Pantheon
{1} — Artifact — rare
{2}, {T}: Add one mana of any color. Put a brick counter on this artifact.
{T}: Add three mana of any one color. Activate only if there are three or more brick counters on this artifact.

## Ripples of Undeath
{1}{B} — Enchantment — rare
At the beginning of your first main phase, mill three cards. Then you may pay {1} and 3 life. If you do, put a card from among those cards into your hand.

## Hematite Talisman
{2} — Artifact — uncommon
Whenever a player casts a red spell, you may pay {3}. If you do, untap target permanent.

## Pit Scorpion
{2}{B} — Creature — Scorpion — 1/1 — common
Whenever this creature deals damage to a player, that player gets a poison counter. (A player with ten or more poison counters loses the game.)

## Captivating Vampire
{1}{B}{B} — Creature — Vampire — 2/2 — rare
Other Vampire creatures you control get +1/+1.
Tap five untapped Vampires you control: Gain control of target creature. It becomes a Vampire in addition to its other types.

## Sorin, Vampire Lord
{4}{B}{B} — Legendary Planeswalker — Sorin — mythic
+1: Up to one target creature gets +2/+0 until end of turn.
−2: Sorin deals 4 damage to any target. You gain 4 life.
−8: Until end of turn, each Vampire you control gains "{T}: Gain control of target creature."

## Suspend
{U} — Instant — rare
Exile target creature and put two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

## Threefold Signal
{3} — Artifact — mythic
When this artifact enters, scry 3.
Each spell you cast that's exactly three colors has replicate {3}. (When you cast it, copy it for each time you paid its replicate cost. You may choose new targets for the copies. A copy of a permanent spell becomes a token.)

## Ultimecia, Time Sorceress // Ultimecia, Omnipotent
{3}{U}{B} — Legendary Creature — Human Warlock // Legendary Creature — Nightmare Warlock — 4/5 — uncommon
Whenever Ultimecia enters or attacks, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
At the beginning of your end step, you may pay {4}{U}{U}{B}{B} and exile eight cards from your graveyard. If you do, transform Ultimecia. // Menace (This creature can't be blocked except by two or more creatures.)
Time Compression — When this creature transforms into Ultimecia, Omnipotent, take an extra turn after this one.

## Vigilant Martyr
{W} — Creature — Human Cleric — 1/1 — uncommon
Sacrifice this creature: Regenerate target creature.
{W}{W}, {T}, Sacrifice this creature: Counter target spell that targets an enchantment.

## Malachite Golem
{6} — Artifact Creature — Golem — 5/3 — common
{1}{G}: This creature gains trample until end of turn.

## Thopter Arrest
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile target artifact or creature an opponent controls until this enchantment leaves the battlefield.

## Uchbenbak, the Great Mistake
{3}{U}{B} — Legendary Creature — Skeleton Horror — 6/4 — uncommon
Vigilance, menace
Descend 8 — {4}{U}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are eight or more permanent cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

## Sinstriker's Will
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: This creature deals damage equal to its power to target attacking or blocking creature."

## Case of the Shifting Visage
{1}{U}{U} — Enchantment — Case — rare
At the beginning of your upkeep, surveil 1.
To solve — There are fifteen or more cards in your graveyard. (If unsolved, solve at the beginning of your end step.)
Solved — Whenever you cast a nonlegendary creature spell, copy that spell. (The copy becomes a token.)

## Quicksilver Gargantuan
{5}{U}{U} — Creature — Shapeshifter — 7/7 — mythic
You may have this creature enter as a copy of any creature on the battlefield, except it's 7/7.

## Stone Giant
{2}{R}{R} — Creature — Giant — 3/4 — uncommon
{T}: Target creature you control with toughness less than this creature's power gains flying until end of turn. Destroy that creature at the beginning of the next end step.

## Lyna, Veil of Vengeance
{W}{U}{B} — Legendary Creature — Soltari Cleric — 2/3 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever a creature you control with shadow deals combat damage to a player, draw a card.
{3}: Put a shadow counter on another target creature. Activate only as a sorcery.

## Magnetic Snuffler
{5} — Artifact Creature — Construct — 4/4 — uncommon
When this creature enters, return target Equipment card from your graveyard to the battlefield attached to this creature.
Whenever you sacrifice an artifact, put a +1/+1 counter on this creature.

## Tal Shiar Analyst
{2}{R} — Creature — Romulan Scientist — 3/2 — common
{T}: This creature deals 1 damage to each opponent.
Whenever you cast a noncreature spell, untap this creature.

## Jet Medallion
{2} — Artifact — rare
Black spells you cast cost {1} less to cast.

## How to Start a Riot
{2}{R} — Instant — Lesson — common
Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
Creatures target player controls get +2/+0 until end of turn.

## Feral Ferocity
{1}{G} — Instant — common
Target creature gets +4/+4 until end of turn.

## Blessed Reversal
{1}{W} — Instant — rare
You gain 3 life for each creature attacking you.

## Agent Bishop, Man in Black
{2}{W} — Legendary Creature — Human Soldier — 1/2 — rare
At the beginning of combat on your turn, put a +1/+1 counter on each of up to two target creatures.

## Abzan Monument
{2} — Artifact — uncommon
When this artifact enters, search your library for a basic Plains, Swamp, or Forest card, reveal it, put it into your hand, then shuffle.
{1}{W}{B}{G}, {T}, Sacrifice this artifact: Create an X/X white Spirit creature token, where X is the greatest toughness among creatures you control. Activate only as a sorcery.

## Oakshade Stalker // Moonlit Ambusher
{2}{G} — Creature — Human Ranger Werewolf // Creature — Werewolf — 3/3 — uncommon
You may cast this spell as though it had flash if you pay {2} more to cast it.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Happily Ever After
{2}{W} — Enchantment — rare
When this enchantment enters, each player gains 5 life and draws a card.
At the beginning of your upkeep, if there are five colors among permanents you control, there are six or more card types among permanents you control and/or cards in your graveyard, and your life total is greater than or equal to your starting life total, you win the game.

## Retreat to Coralhelm
{2}{U} — Enchantment — uncommon
Landfall — Whenever a land you control enters, choose one —
• You may tap or untap target creature.
• Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Hell Mongrel
{3}{B} — Creature — Nightmare Dog — 4/3 — common
Discard a card: This creature gets +1/+1 until end of turn.
Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## The Skullspore Nexus
{6}{G}{G} — Legendary Artifact — mythic
This spell costs {X} less to cast, where X is the greatest power among creatures you control.
Whenever one or more nontoken creatures you control die, create a green Fungus Dinosaur creature token with base power and toughness each equal to the total power of those creatures.
{2}, {T}: Double target creature's power until end of turn.

## Illuminator Virtuoso
{1}{W} — Creature — Human Rogue — 1/1 — uncommon
Double strike
Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Revel Ruiner
{3}{B} — Creature — Octopus Rogue — 3/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Drakuseth, Maw of Flames
{4}{R}{R}{R} — Legendary Creature — Dragon — 7/7 — rare
Flying
Whenever Drakuseth attacks, Drakuseth deals 4 damage to any target and 3 damage to each of up to two other targets.

## Haunting Hymn
{4}{B}{B} — Instant — uncommon
Target player discards two cards. If you cast this spell during your main phase, that player discards four cards instead.

## Thirsting Roots
{G} — Sorcery — common
Choose one —
• Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Elephant Grass
{G} — Enchantment — uncommon
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Black creatures can't attack you.
Nonblack creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

## Grond, the Gatebreaker
{3}{B} — Legendary Artifact — Vehicle — 5/5 — uncommon
Trample
As long as it's your turn and you control an Army, Grond is an artifact creature.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Hibernation's End
{4}{G} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Whenever you pay this enchantment's cumulative upkeep, you may search your library for a creature card with mana value equal to the number of age counters on this enchantment, put it onto the battlefield, then shuffle.

## Pests of Honor
{2}{W} — Creature — Mouse — 2/2 — uncommon
Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, put a +1/+1 counter on this creature.

## Duergar Mine-Captain
{2}{R/W} — Creature — Dwarf Soldier — 2/1 — uncommon
{1}{R/W}, {Q}: Attacking creatures get +1/+0 until end of turn. ({Q} is the untap symbol.)

## Pentad Prism
{2} — Artifact — uncommon
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
Remove a charge counter from this artifact: Add one mana of any color.

## Nacatl Hunt-Pride
{5}{W} — Creature — Cat Warrior — 5/4 — uncommon
Vigilance
{R}, {T}: Target creature can't block this turn.
{G}, {T}: Target creature blocks this turn if able.

## Azor's Gateway // Sanctum of the Sun
{2} — Legendary Artifact // Legendary Land — mythic
{1}, {T}: Draw a card, then exile a card from your hand. If cards with five or more different mana values are exiled with Azor's Gateway, you gain 5 life, untap Azor's Gateway, and transform it. // (Transforms from Azor's Gateway.)
{T}: Add X mana of any one color, where X is your life total.

## Filigree Vector
{3}{W} — Artifact Creature — Phyrexian Construct — 1/1 — rare
When this creature enters, put a +1/+1 counter on each of any number of target creatures and a charge counter on each of any number of target artifacts.
{1}, {T}, Sacrifice another artifact: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Tony Stark // The Invincible Iron Man
{1}{U} — Legendary Creature — Human Artificer Hero // Legendary Artifact Creature — Human Hero — 1/3 — mythic
{1}, {T}: Look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
{4}{U}{R}: Transform Tony Stark. Activate only as a sorcery. // Flying, haste
At the beginning of combat on your turn, you may put an artifact card from your hand onto the battlefield. If it's an Equipment, attach it to The Invincible Iron Man.

## Ember Beast
{2}{R} — Creature — Beast — 3/4 — common
This creature can't attack or block alone.

## Hideous Laughter
{2}{B}{B} — Instant — Arcane — uncommon
All creatures get -2/-2 until end of turn.
Splice onto Arcane {3}{B}{B} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Skyship Buccaneer
{3}{U}{U} — Creature — Human Pirate — 4/3 — uncommon
Flying
Raid — When this creature enters, if you attacked this turn, draw a card.

## Rally the Righteous
{1}{R}{W} — Instant — common
Radiance — Untap target creature and each other creature that shares a color with it. Those creatures get +2/+0 until end of turn.

## Krosan Groundshaker
{4}{G}{G}{G} — Creature — Beast — 6/6 — uncommon
{G}: Target Beast creature gains trample until end of turn.

## Study Break
{1}{W} — Instant — common
Tap up to two target creatures.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Ironpaw Aspirant
{1}{W} — Creature — Cat Warrior — 1/2 — common
When this creature enters, put a +1/+1 counter on target creature.

## Oath of Ghouls
{1}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player whose graveyard has fewer creature cards in it than their graveyard does and is their opponent. The first player may return a creature card from their graveyard to their hand.

## Pinpoint Avalanche
{3}{R}{R} — Instant — common
Pinpoint Avalanche deals 4 damage to target creature. The damage can't be prevented.

## Blizzard Brawl
{G} — Snow Sorcery — uncommon
Choose target creature you control and target creature you don't control. If you control three or more snow permanents, the creature you control gets +1/+0 and gains indestructible until end of turn. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

## Dromar's Cavern
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {W}, {U}, or {B}.

## Moria Marauder
{R}{R} — Creature — Goblin Warrior — 1/1 — rare
Double strike
Whenever a Goblin or Orc you control deals combat damage to a player, exile the top card of your library. You may play that card this turn.

## Swift Warkite
{4}{B}{R} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature enters, you may put a creature card with mana value 3 or less from your hand or graveyard onto the battlefield. That creature gains haste. Return it to your hand at the beginning of the next end step.

## Justice, Vance Astrovik
{2}{U} — Legendary Creature — Mutant Hero — 2/2 — uncommon
Flying
When Justice enters, return up to one target nonland, nontoken permanent to its owner's hand.
Whenever another nonland permanent you control is returned to its owner's hand, put a +1/+1 counter on Justice.

## Elvish Champion
{1}{G}{G} — Creature — Elf — 2/2 — rare
Other Elf creatures get +1/+1 and have forestwalk. (They can't be blocked as long as defending player controls a Forest.)

## Nyxborn Hydra
{X}{G} — Enchantment Creature — Hydra — 0/1 — common
Bestow {X}{G}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Reach, trample
This permanent enters with X +1/+1 counters on it.
Enchanted creature gets +1/+1 for each +1/+1 counter on this Aura and has reach and trample.

## Rootrunner
{2}{G}{G} — Creature — Spirit — 3/3 — uncommon
{G}{G}, Sacrifice this creature: Put target land on top of its owner's library.
Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

## Hadana's Climb // Winged Temple of Orazca
{1}{G}{U} — Legendary Enchantment // Legendary Land — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if that creature has three or more +1/+1 counters on it, transform Hadana's Climb. // (Transforms from Hadana's Climb.)
{T}: Add one mana of any color.
{1}{G}{U}, {T}: Target creature you control gains flying and gets +X/+X until end of turn, where X is its power.

## Zeriam, Golden Wind
{3}{W} — Legendary Creature — Griffin — 3/4 — rare
Flying
Whenever a Griffin you control deals combat damage to a player, create a 2/2 white Griffin creature token with flying.

## Hyena Umbra
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has first strike.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Spirit Bonds
{1}{W} — Enchantment — rare
Whenever a nontoken creature you control enters, you may pay {W}. If you do, create a 1/1 white Spirit creature token with flying.
{1}{W}, Sacrifice a Spirit: Target non-Spirit creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Skyreaping
{1}{G} — Sorcery — uncommon
Skyreaping deals damage to each creature with flying equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Broken Concentration
{1}{U}{U} — Instant — uncommon
Counter target spell.
Madness {3}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## No Way Out
{2}{B} — Sorcery — common
Target opponent discards two cards. You create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Blizzard Elemental
{5}{U}{U} — Creature — Elemental — 5/5 — rare
Flying
{3}{U}: Untap this creature.

## Lunar Mystic
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
Whenever you cast an instant spell, you may pay {1}. If you do, draw a card.

## The Tarrasque
{6}{G}{G}{G} — Legendary Creature — Dinosaur — 10/10 — mythic
The Tarrasque has haste and ward {10} as long as it was cast.
Whenever The Tarrasque attacks, it fights target creature defending player controls.

## Stone Docent
{1}{W} — Creature — Spirit Chimera — 3/1 — common
{W}, Exile this card from your graveyard: You gain 2 life. Surveil 1. Activate only as a sorcery. (Look at the top card of your library. You may put it into your graveyard.)

## Replication Specialist
{4}{U} — Creature — Moonfolk Artificer — 3/4 — uncommon
Flying
Whenever a nontoken artifact you control enters, you may pay {1}{U}. If you do, create a token that's a copy of that artifact.

## Sin Prodder
{2}{R} — Creature — Devil — 3/2 — rare
Menace
At the beginning of your upkeep, reveal the top card of your library. Any opponent may have you put that card into your graveyard. If a player does, this creature deals damage to that player equal to that card's mana value. Otherwise, put that card into your hand.

## Phantom Ninja
{1}{U}{U} — Creature — Illusion Ninja — 2/2 — common
This creature can't be blocked.

## Mycologist
{1}{W} — Creature — Human Druid — 0/2 — uncommon
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: You gain 2 life.

## Bold Biochemist
{1}{U} — Creature — Human Scientist — 1/3 — common
Power-up — {5}{U}: Put a +1/+1 counter on this creature and draw two cards. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Epiphany at the Drownyard
{X}{U} — Instant — rare
Reveal the top X plus one cards of your library and separate them into two piles. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard.

## Last Gasp
{1}{B} — Instant — common
Target creature gets -3/-3 until end of turn.

## Escape to the Wilds
{3}{R}{G} — Sorcery — rare
Exile the top five cards of your library. You may play cards exiled this way until the end of your next turn.
You may play an additional land this turn.

## Warehouse Thief
{3}{R} — Creature — Tiefling Rogue — 4/2 — common
{2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

## Hystrodon
{4}{G} — Creature — Beast — 3/4 — rare
Trample
Whenever this creature deals combat damage to a player, you may draw a card.
Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Wolfsbane, Highland Hero
{1}{G} — Legendary Creature — Mutant Werewolf Hero — 2/2 — common
Trample (This creature can deal excess combat damage to the player she's attacking.)
{2}{G}: Wolfsbane gets +2/+2 until end of turn. Activate only once each turn.

## Sylvan Advocate
{1}{G} — Creature — Elf Druid Ally — 2/3 — rare
Vigilance
As long as you control six or more lands, this creature and land creatures you control get +2/+2.

## Tamiyo Meets the Story Circle
{1}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -2/-0 until end of turn.
II — Discard any number of cards, then investigate twice for each card discarded this way.
III — Shuffle up to three target cards from your graveyard into your library.

## Teferi's Tutelage
{2}{U} — Enchantment — uncommon
When this enchantment enters, draw a card, then discard a card.
Whenever you draw a card, target opponent mills two cards. (They put the top two cards of their library into their graveyard.)

## Casey Jones, Back Alley Brute
{3}{R} — Legendary Creature — Human Berserker — 4/2 — rare
Menace
Whenever Casey Jones attacks, put a +1/+1 counter on target attacking creature.
Whenever you put one or more +1/+1 counters on a creature you control, Casey Jones deals that much damage to target opponent.

## Seal of Cleansing
{1}{W} — Enchantment — common
Sacrifice this enchantment: Destroy target artifact or enchantment.

## Vivien's Invocation
{5}{G}{G} — Sorcery — rare
Look at the top seven cards of your library. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order. When a creature is put onto the battlefield this way, it deals damage equal to its power to target creature an opponent controls.

## Thermopod
{4}{R} — Snow Creature — Slug — 4/3 — common
{S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)
Sacrifice a creature: Add {R}.

## Battalion Foot Soldier
{2}{W} — Creature — Human Soldier — 2/2 — common
When this creature enters, you may search your library for any number of cards named Battalion Foot Soldier, reveal them, put them into your hand, then shuffle.

## Vexing Devil
{R} — Creature — Devil — 4/3 — rare
When this creature enters, any opponent may have it deal 4 damage to them. If a player does, sacrifice this creature.

## Slime Against Humanity
{2}{G} — Sorcery — common
Create a 0/0 green Ooze creature token with trample. Put X +1/+1 counters on it, where X is two plus the total number of cards you own in exile and in your graveyard that are Oozes or are named Slime Against Humanity.
A deck can have any number of cards named Slime Against Humanity.

## Sigarda, Heron's Grace
{3}{G}{W} — Legendary Creature — Angel — 4/5 — mythic
Flying
You and Humans you control have hexproof.
{2}, Exile a card from your graveyard: Create a 1/1 white Human Soldier creature token.

## Rabbit Response
{2}{W}{W} — Instant — common
Creatures you control get +2/+1 until end of turn. If you control a Rabbit, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Rise Again
{4}{B} — Sorcery — common
Return target creature card from your graveyard to the battlefield.

## Fanged Flames
{1}{R} — Sorcery — common
Devoid (This card has no color.)
Fanged Flames deals 4 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

## Mayhem Patrol
{1}{R} — Creature — Devil Warrior — 1/2 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, target creature gets +1/+0 until end of turn.
Blitz {1}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Swarming Goblins
{4}{R} — Creature — Goblin — 4/3 — common
When this creature enters, roll a d20.
1—9 | Create a 1/1 red Goblin creature token.
10—19 | Create two of those tokens.
20 | Create three of those tokens.

## Leaves from the Vine
{1}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Mill three cards, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
II — Put a +1/+1 counter on each of up to two target creatures you control.
III — Draw a card if there's a creature or Lesson card in your graveyard.

## Pirate's Cutlass
{3} — Artifact — Equipment — common
When this Equipment enters, attach it to target Pirate you control.
Equipped creature gets +2/+1.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Esika, God of the Tree // The Prismatic Bridge
{1}{G}{G} — Legendary Creature — God // Legendary Enchantment — 1/4 — mythic
Vigilance
{T}: Add one mana of any color.
Other legendary creatures you control have vigilance and "{T}: Add one mana of any color." // At the beginning of your upkeep, reveal cards from the top of your library until you reveal a creature or planeswalker card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Nearheath Chaplain
{3}{W} — Creature — Human Cleric — 3/1 — uncommon
Lifelink
{2}{W}, Exile this card from your graveyard: Create two 1/1 white Spirit creature tokens with flying. Activate only as a sorcery.

## Hellish Rebuke
{2}{B} — Instant — rare
Until end of turn, permanents your opponents control gain "When this permanent deals damage to the player who cast Hellish Rebuke, sacrifice this permanent. You lose 2 life."

## Requiem Angel
{5}{W} — Creature — Angel — 5/5 — rare
Flying
Whenever another non-Spirit creature you control dies, create a 1/1 white Spirit creature token with flying.

## Spirit Water Revival
{1}{U}{U} — Sorcery — rare
As an additional cost to cast this spell, you may waterbend {6}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Draw two cards. If this spell's additional cost was paid, instead shuffle your graveyard into your library, draw seven cards, and you have no maximum hand size for the rest of the game.
Exile Spirit Water Revival.

## Geth's Verdict
{B}{B} — Instant — common
Target player sacrifices a creature of their choice and loses 1 life.

## Explosive Singularity
{8}{R}{R} — Sorcery — mythic
As an additional cost to cast this spell, you may tap any number of untapped creatures you control. This spell costs {1} less to cast for each creature tapped this way.
Explosive Singularity deals 10 damage to any target.

## Orchard Warden
{4}{G}{G} — Creature — Treefolk Shaman — 4/6 — uncommon
Whenever another Treefolk creature you control enters, you may gain life equal to that creature's toughness.

## Cabaretti Confluence
{3}{R}{G}{W} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Create a token that's a copy of target creature you control. It gains haste. Sacrifice it at the beginning of the next end step.
• Exile target artifact or enchantment.
• Creatures target player controls get +1/+1 and gain first strike until end of turn.

## Barrenton Medic
{4}{W} — Creature — Kithkin Cleric — 0/4 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
Put a -1/-1 counter on this creature: Untap this creature.

## Duggan, Private Detective
{2}{G}{U} — Legendary Creature — Human Detective — */* — rare
Duggan's power and toughness are each equal to the number of cards in your hand.
Whenever Duggan enters or attacks, investigate.
The Most Important Punch in History — {1}{G}, {T}: Duggan deals damage equal to twice its power to another target creature. Activate only once.

## Neurok Hoversail
{1} — Artifact — Equipment — common
Equipped creature has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Avacyn's Pilgrim
{G} — Creature — Human Monk — 1/1 — common
{T}: Add {W}.

## Gargoyle Flock
{2}{G}{U} — Creature — Tyranid Gargoyle — 2/2 — rare
Flying
Skyswarm — At the beginning of your end step, if a creature entered the battlefield under your control this turn, create a 1/1 blue Tyranid Gargoyle creature token with flying.

## Scrollshift
{2}{W} — Instant — common
Exile up to one target artifact, creature, or enchantment you control, then return it to the battlefield under its owner's control.
Draw a card.

## Smelted Chargebug
{1}{R} — Artifact Creature — Insect — 1/3 — common
Menace
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}. If you do, another target attacking creature gets +1/+0 and gains menace until end of turn.

## Watcher of the Roost
{2}{W} — Creature — Bird Soldier — 2/1 — uncommon
Flying
Morph—Reveal a white card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you gain 2 life.

## Spiketail Hatchling
{1}{U} — Creature — Drake — 1/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Sacrifice this creature: Counter target spell unless its controller pays {1}.

## Gust-Skimmer
{2} — Artifact Creature — Insect — 2/1 — common
{U}: This creature gains flying until end of turn.

## Primal Boost
{2}{G} — Instant — common
Target creature gets +4/+4 until end of turn.
Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)
When you cycle this card, you may have target creature get +1/+1 until end of turn.

## Sedge Sliver
{2}{R} — Creature — Sliver — 2/2 — rare
All Sliver creatures have "This creature gets +1/+1 as long as you control a Swamp."
All Slivers have "{B}: Regenerate this permanent." (The next time it would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Invoke the Ancients
{1}{G}{G}{G}{G} — Sorcery — rare
Create two 4/5 green Spirit creature tokens. For each of them, put your choice of a reach counter, a vigilance counter, or a trample counter on it.

## Uba Mask
{4} — Artifact — rare
If a player would draw a card, that player exiles that card face up instead.
Each player may play lands and cast spells from among cards they exiled with this artifact this turn.

## Strandwalker
{5} — Artifact — Equipment — uncommon
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +2/+4 and has reach.
Equip {4}

## Rotting Legion
{4}{B} — Creature — Zombie — 4/5 — common
This creature enters tapped.

## Phantom Flock
{3}{W}{W} — Creature — Bird Soldier Spirit — 0/0 — common
Flying
This creature enters with three +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## Saradoc, Master of Buckland
{3}{W} — Legendary Creature — Halfling Citizen — 2/4 — rare
Whenever Saradoc or another nontoken creature you control with power 2 or less enters, create a 1/1 white Halfling creature token.
Tap two other untapped Halflings you control: Saradoc gets +2/+0 and gains lifelink until end of turn.

## Herald of the Fair
{2}{W} — Creature — Human — 3/2 — common
When this creature enters, target creature you control gets +1/+1 until end of turn.

## Defend the Rider
{G} — Instant — uncommon
Choose one —
• Target permanent you control gains hexproof and indestructible until end of turn.
• Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

## Octoprophet
{3}{U} — Creature — Octopus — 3/3 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Leonin Surveyor
{1}{W} — Creature — Cat Scout — 2/2 — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
During your turn, this creature has first strike.
Max speed — {3}, Exile this card from your graveyard: Draw a card.

## Setessan Training
{1}{G} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, draw a card.
Enchanted creature gets +1/+0 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Send to Sleep
{1}{U} — Instant — common
Tap up to two target creatures.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, those creatures don't untap during their controllers' next untap steps.

## Dissection Tools
{5} — Artifact — Equipment — rare
When this Equipment enters, manifest dread, then attach this Equipment to that creature.
Equipped creature gets +2/+2 and has deathtouch and lifelink.
Equip—Sacrifice a creature.

## The Tale of Tamiyo
{2}{U} — Legendary Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Mill two cards. If two cards that share a card type were milled this way, draw a card and repeat this process.
IV — Exile any number of target instant, sorcery, and/or Tamiyo planeswalker cards from your graveyard. Copy them. You may cast any number of the copies.

## Scalding Tarn
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Mountain card, put it onto the battlefield, then shuffle.

## Vesuvan Duplimancy
{3}{U} — Enchantment — mythic
Whenever you cast a spell that targets only a single artifact or creature you control, create a token that's a copy of that artifact or creature, except it's not legendary.

## Vebulid
{B} — Creature — Phyrexian Horror — 0/0 — rare
This creature enters with a +1/+1 counter on it.
At the beginning of your upkeep, you may put a +1/+1 counter on this creature.
When this creature attacks or blocks, destroy it at end of combat.

## Trash for Treasure
{2}{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Return target artifact card from your graveyard to the battlefield.

## Istvan, Butcher of Eln
{1}{B}{B}{B} — Legendary Creature — Human — 1/3 — rare
Istvan attacks each combat if able.
Prevent all damage that would be dealt to Istvan by creatures.
Whenever a creature an opponent controls dies, put two +1/+1 counters on Istvan.

## Breath of Fury
{2}{R}{R} — Enchantment — Aura — rare
Enchant creature you control
When enchanted creature deals combat damage to a player, sacrifice it and attach this Aura to a creature you control. If you do, untap all creatures you control and after this phase, there is an additional combat phase.

## Cloven Casting
{5}{U}{R} — Enchantment — rare
Whenever you cast a multicolored instant or sorcery spell, you may pay {1}. If you do, copy that spell. You may choose new targets for the copy.

## Voracious Null
{2}{B} — Creature — Zombie — 2/2 — common
{1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

## Undergrowth Champion
{1}{G}{G} — Creature — Elemental — 2/2 — mythic
If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove a +1/+1 counter from this creature.
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Mark of Eviction
{U} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, return enchanted creature and all Auras attached to that creature to their owners' hands.

## Expedition Lookout
{1}{U} — Creature — Merfolk Rogue — 2/3 — common
Defender
As long as an opponent has eight or more cards in their graveyard, this creature can attack as though it didn't have defender and it can't be blocked.

## Turn Inside Out
{R} — Instant — common
Target creature gets +3/+0 until end of turn. When it dies this turn, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Brindle Boar
{2}{G} — Creature — Boar — 2/2 — common
Sacrifice this creature: You gain 4 life.

## Savage Alliance
{2}{R} — Instant — uncommon
Escalate {1} (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Creatures target player controls gain trample until end of turn.
• Savage Alliance deals 2 damage to target creature.
• Savage Alliance deals 1 damage to each creature target opponent controls.

## Ant-Man, Colony Commander
{1}{G}{U} — Legendary Creature — Human Rogue Hero — 2/2 — uncommon
Whenever Ant-Man attacks, you may pay {1}. When you do, put a +1/+1 counter on target creature.
Whenever you put a +1/+1 counter on a creature, create a 1/1 green Insect creature token. This ability triggers only once each turn.

## Giver of Runes
{W} — Creature — Kor Cleric — 1/2 — rare
{T}: Another target creature you control gains protection from colorless or from the color of your choice until end of turn.

## Generous Stray
{2}{G} — Creature — Cat — 1/2 — common
When this creature enters, draw a card.

## Cleaver Riot
{4}{R} — Sorcery — uncommon
Creatures you control gain double strike until end of turn. (They deal both first-strike and regular combat damage.)

## Depower
{2}{U} — Instant — common
This spell costs {2} less to cast if it targets an attacking creature.
Target creature gets -4/-0 until end of turn.
Draw a card.

## Kederekt Leviathan
{6}{U}{U} — Creature — Leviathan — 5/5 — rare
When this creature enters, return all other nonland permanents to their owners' hands.
Unearth {6}{U} ({6}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Nahiri, Storm of Stone
{2}{R/W}{R/W} — Legendary Planeswalker — Nahiri — uncommon
During your turn, creatures you control have first strike and equip abilities you activate cost {1} less to activate.
−X: Nahiri deals X damage to target tapped creature.

## Brimstone Vandal
{2}{R} — Creature — Devil — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, this creature deals 1 damage to each opponent.

## Alpine Houndmaster
{R}{W} — Creature — Human Warrior — 2/2 — uncommon
When this creature enters, you may search your library for a card named Alpine Watchdog and/or a card named Igneous Cur, reveal them, put them into your hand, then shuffle.
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of other attacking creatures.

## Infectious Bloodlust
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1, has haste, and attacks each combat if able.
When enchanted creature dies, you may search your library for a card named Infectious Bloodlust, reveal it, put it into your hand, then shuffle.

## Tolarian Serpent
{5}{U}{U} — Creature — Serpent — 7/7 — rare
At the beginning of your upkeep, mill seven cards.

## Rootless Yew
{3}{G}{G} — Creature — Treefolk — 5/4 — uncommon
When this creature dies, search your library for a creature card with power or toughness 6 or greater, reveal it, put it into your hand, then shuffle.

## Mutagen Man, Living Ooze
{X}{G}{G} — Legendary Creature — Ooze Mutant — 2/3 — rare
Trample
Activated abilities of artifact tokens you control cost {1} less to activate.
When Mutagen Man enters, create X Mutagen tokens. (They're artifacts with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Bronze Sword
{1} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Silverquill Lecturer
{4}{W} — Creature — Kor Wizard — 3/3 — rare
Creature spells you cast have demonstrate. (Whenever you cast a creature spell, you may copy it. If you do, choose an opponent to also copy it. Each copy becomes a token.)

## Abzan Falconer
{2}{W} — Creature — Human Soldier — 2/3 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has flying.

## Lounge
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B} or {G}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Electric Revelation
{2}{R} — Instant — common
As an additional cost to cast this spell, discard a card.
Draw two cards.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Diamond Pick-Axe
{R} — Artifact — Equipment — uncommon
Indestructible (Effects that say "destroy" don't destroy this Equipment.)
Equipped creature gets +1/+1 and has "Whenever this creature attacks, create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equip {2}

## Soothing of Sméagol
{1}{U} — Instant — common
Return target nontoken creature to its owner's hand. The Ring tempts you.

## HYDRA Disintegrator
{4}{B} — Artifact — Equipment — uncommon
When this Equipment enters, create a 2/1 black Villain creature token with menace, then attach this Equipment to it. (A creature with menace can't be blocked except by two or more creatures.)
Equipped creature gets +3/+3.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Frightcrawler
{1}{B} — Creature — Horror — 1/1 — common
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and can't block.

## Speedway Fanatic
{1}{R} — Creature — Human Pilot — 2/1 — uncommon
Haste
Whenever this creature crews a Vehicle, that Vehicle gains haste until end of turn.

## Dread Fugue
{B} — Sorcery — uncommon
Cleave {2}{B} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Target player reveals their hand. You choose a nonland card from it [with mana value 2 or less]. That player discards that card.

## Emberwilde Caliph
{2}{U}{R} — Creature — Djinn — 4/4 — rare
Flying, trample
This creature attacks each combat if able.
Whenever this creature deals damage, you lose that much life.

## Eutropia the Twice-Favored
{1}{G}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
Constellation — Whenever an enchantment you control enters, put a +1/+1 counter on target creature. That creature gains flying until end of turn.

## Quenchable Fire
{3}{R} — Sorcery — common
Quenchable Fire deals 3 damage to target player or planeswalker. It deals an additional 3 damage to that player or planeswalker at the beginning of your next upkeep step unless that player or that planeswalker's controller pays {U} before that step.

## Headliner Scarlett
{3}{R} — Legendary Creature — Human Warlock — 3/3 — rare
Haste
When Headliner Scarlett enters, creatures target player controls can't block this turn.
At the beginning of your upkeep, exile the top card of your library face down. You may look at and play that card this turn.

## Hatred
{3}{B}{B} — Instant — rare
As an additional cost to cast this spell, pay X life.
Target creature gets +X/+0 until end of turn.

## Lifespinner
{3}{G} — Creature — Spirit — 3/3 — uncommon
{T}, Sacrifice three Spirits: Search your library for a legendary Spirit permanent card, put it onto the battlefield, then shuffle.

## Descendant of Soramaro
{3}{U} — Creature — Human Wizard — 2/3 — common
{1}{U}: Look at the top X cards of your library, where X is the number of cards in your hand, then put them back in any order.

## Rime Chill
{6}{U} — Instant — uncommon
Vivid — This spell costs {1} less to cast for each color among permanents you control.
Tap up to two target creatures. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Draw a card.

## Day's Undoing
{2}{U} — Sorcery — rare
Each player shuffles their hand and graveyard into their library, then draws seven cards. If it's your turn, end the turn. (Exile all spells and abilities from the stack, including this card. Discard down to your maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Maze Behemoth
{5}{G} — Creature — Elemental — 5/4 — common
Trample
Multicolored creatures you control have trample.

## Polukranos Reborn // Polukranos, Engine of Ruin
{G}{G}{G} — Legendary Creature — Hydra // Legendary Creature — Phyrexian Hydra — 4/5 — rare
Reach
{6}{W/P}: Transform Polukranos Reborn. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Reach, lifelink
Whenever Polukranos or another nontoken Hydra you control dies, create a 3/3 green and white Phyrexian Hydra creature token with reach and a 3/3 green and white Phyrexian Hydra creature token with lifelink.

## Psychic Membrane
{2}{U} — Creature — Wall — 0/3 — uncommon
Defender (This creature can't attack.)
Whenever this creature blocks, you may draw a card.

## Serpentine Ambush
{1}{U} — Instant — common
Until end of turn, target creature becomes a blue Serpent with base power and toughness 5/5.

## Carnage Gladiator
{2}{B}{R} — Creature — Skeleton Warrior — 4/2 — uncommon
Whenever a creature blocks, that creature's controller loses 1 life.
{1}{B}{R}: Regenerate this creature.

## Cycle of Renewal
{2}{G} — Instant — Lesson — common
Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Ashroot Animist
{2}{R}{G} — Creature — Lizard Druid — 4/4 — rare
Trample
Whenever this creature attacks, another target creature you control gains trample and gets +X/+X until end of turn, where X is this creature's power.

## Kathril, Aspect Warper
{2}{W}{B}{G} — Legendary Creature — Nightmare Insect — 3/3 — mythic
When Kathril enters, put a flying counter on any creature you control if a creature card in your graveyard has flying. Repeat this process for first strike, double strike, deathtouch, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance. Then put a +1/+1 counter on Kathril for each counter put on a creature this way.

## Helm of the Gods
{1} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each enchantment you control.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Twinblade Geist // Twinblade Invocation
{1}{W} — Creature — Spirit Warrior // Enchantment — Aura — 1/1 — uncommon
Double strike
Disturb {2}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has double strike.
If Twinblade Invocation would be put into a graveyard from anywhere, exile it instead.

## Battershield Warrior
{2}{W} — Creature — Human Warrior — 2/2 — uncommon
Boast — {1}{W}: Creatures you control get +1/+1 until end of turn. (Activate only if this creature attacked this turn and only once each turn.)

## Audacious Reshapers
{2}{R} — Creature — Human Artificer — 3/3 — rare
{T}, Sacrifice an artifact: Reveal cards from the top of your library until you reveal an artifact card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. This creature deals damage to you equal to the number of cards revealed this way.

## Wooded Foothills
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Mountain or Forest card, put it onto the battlefield, then shuffle.

## Gluttonous Troll
{2}{B}{G} — Creature — Troll — 3/3 — rare
Trample
When this creature enters, create a number of Food tokens equal to the number of opponents you have. (Food tokens are artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{1}{G}, Sacrifice another nonland permanent: This creature gets +2/+2 until end of turn.

## Rally at the Hornburg
{1}{R} — Sorcery — common
Create two 1/1 white Human Soldier creature tokens. Humans you control gain haste until end of turn.

## Brittle Effigy
{1} — Artifact — rare
{4}, {T}, Exile this artifact: Exile target creature.

## Phyrexian Espionage
{2}{U} — Sorcery — common
Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
Draw two cards. If this spell was kicked, each opponent discards a card.

## Ambitious Farmhand // Seasoned Cathar
{1}{W} — Creature — Human Peasant // Creature — Human Knight — 1/1 — uncommon
When this creature enters, you may search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
Coven — {1}{W}{W}: Transform this creature. Activate only if you control three or more creatures with different powers. // Lifelink

## Doomskar Warrior
{2}{G}{G} — Creature — Human Warrior — 4/3 — rare
Backup 1
Trample
Whenever this creature deals combat damage to a player or battle, look at that many cards from the top of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Phyrexian Reaper
{4}{B} — Creature — Phyrexian Zombie — 3/3 — common
Whenever this creature becomes blocked by a green creature, destroy that creature. It can't be regenerated.

## Sightless Ghoul
{3}{B} — Creature — Zombie Soldier — 2/2 — common
This creature can't block.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Merciless Eviction
{4}{W}{B} — Sorcery — rare
Choose one —
• Exile all artifacts.
• Exile all creatures.
• Exile all enchantments.
• Exile all planeswalkers.

## Tekuthal, Inquiry Dominus
{2}{U}{U} — Legendary Creature — Phyrexian Horror — 3/5 — mythic
Flying
If you would proliferate, proliferate twice instead.
{1}{U/P}{U/P}, Remove three counters from among other artifacts, creatures, and planeswalkers you control: Put an indestructible counter on Tekuthal. ({U/P} can be paid with either {U} or 2 life.)

## Chandra's Firemaw
{3}{R}{R} — Creature — Hellion — 4/2 — rare
Haste
When this creature enters, you may search your library and/or graveyard for a card named Chandra, Flame's Catalyst, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Brood Sliver
{4}{G} — Creature — Sliver — 3/3 — rare
Whenever a Sliver deals combat damage to a player, its controller may create a 1/1 colorless Sliver creature token.

## Rhuk, Hexgold Nabber
{2}{R} — Legendary Creature — Goblin Rebel — 2/2 — rare
Trample, haste
Whenever an equipped creature you control other than Rhuk attacks or dies, you may attach all Equipment attached to that creature to Rhuk.

## Hidden Nursery
(no cost) — Land — Cave — common
This land enters tapped.
{T}: Add {G}.
{4}{G}, {T}, Sacrifice this land: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Undercity Dire Rat
{1}{B} — Creature — Rat — 2/2 — common
Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Sanctuary Wall
{1}{W} — Artifact Creature — Wall — 0/4 — uncommon
Defender
{2}{W}, {T}: Tap target creature. You may put a stun counter on it. If you do, put a stun counter on this creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Floral Spuzzem
{3}{G} — Creature — Elemental — 2/2 — uncommon
Whenever this creature attacks and isn't blocked, you may destroy target artifact defending player controls. If you do, this creature assigns no combat damage this turn.

## Root Cage
{1}{G} — Enchantment — uncommon
Mercenaries don't untap during their controllers' untap steps.

## The Masamune
{3} — Legendary Artifact — Equipment — rare
As long as equipped creature is attacking, it has first strike and must be blocked if able.
Equipped creature has "If a creature dying causes a triggered ability of this creature or an emblem you own to trigger, that ability triggers an additional time."
Equip {2}

## Thoughtweft Charge
{1}{G} — Instant — uncommon
Target creature gets +3/+3 until end of turn. If a creature entered the battlefield under your control this turn, draw a card.

## Kavu Howler
{4}{G}{G} — Creature — Kavu — 4/5 — uncommon
When this creature enters, reveal the top four cards of your library. Put all Kavu cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Warped Tusker
{7} — Creature — Eldrazi Boar Beast — 6/8 — common
Reach
When you cast or cycle Warped Tusker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

## Tiger Shark, Abyssal Hunter
{2}{U/B}{U/B} — Legendary Creature — Shark Human Villain — 2/3 — uncommon
Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
{4}{U/B}: Tiger Shark can't be blocked this turn.

## Raffine's Silencer
{2}{B} — Creature — Human Assassin — 1/1 — uncommon
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

## Malignant Growth
{3}{G}{U} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your upkeep, put a growth counter on this enchantment.
At the beginning of each opponent's draw step, that player draws an additional card for each growth counter on this enchantment, then this enchantment deals damage to the player equal to the number of cards they drew this way.

## Thranduil, Sindarin Liege // Silvan Rally
{2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure — 2/3 — uncommon
Other Elves you control get +1/+1.
Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

## Mentor of the Meek
{2}{W} — Creature — Human Soldier — 2/2 — rare
Whenever another creature you control with power 2 or less enters, you may pay {1}. If you do, draw a card.

## Quintorius, Field Historian
{3}{R}{W} — Legendary Creature — Elephant Cleric — 2/4 — uncommon
Spirits you control get +1/+0.
Whenever one or more cards leave your graveyard, create a 3/2 red and white Spirit creature token.

## Secret Salvage
{3}{B}{B} — Sorcery — rare
Exile target nonland card from your graveyard. Search your library for any number of cards with the same name as that card, reveal them, put them into your hand, then shuffle.

## Promise of Power
{2}{B}{B}{B} — Sorcery — rare
Choose one —
• You draw five cards and you lose 5 life.
• Create an X/X black Demon creature token with flying, where X is the number of cards in your hand.
Entwine {4} (Choose both if you pay the entwine cost.)

## Marrow Shards
{W/P} — Instant — uncommon
({W/P} can be paid with either {W} or 2 life.)
Marrow Shards deals 1 damage to each attacking creature.

## Grindclock
{2} — Artifact — rare
{T}: Put a charge counter on this artifact.
{T}: Target player mills X cards, where X is the number of charge counters on this artifact.

## Moonfolk Puzzlemaker
{2}{U} — Artifact Creature — Moonfolk Wizard — 1/4 — common
Flying
Whenever this creature becomes tapped, scry 1.

## Flopsie, Bumi's Buddy
{4}{G}{G} — Legendary Creature — Ape Goat — 4/4 — uncommon
When Flopsie enters, put a +1/+1 counter on each creature you control.
Each creature you control with power 4 or greater can't be blocked by more than one creature.

## Great Defender
{W} — Instant — uncommon
Target creature gets +0/+X until end of turn, where X is its mana value.
