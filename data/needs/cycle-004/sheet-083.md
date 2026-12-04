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

## Justice
{2}{W}{W} — Enchantment — uncommon
At the beginning of your upkeep, sacrifice this enchantment unless you pay {W}{W}.
Whenever a red creature or spell deals damage, this enchantment deals that much damage to that creature's or spell's controller.

## Radiant Grace // Radiant Restraints
{W} — Enchantment — Aura // Enchantment — Aura Curse — uncommon
Enchant creature
Enchanted creature gets +1/+0 and has vigilance.
When enchanted creature dies, return this card to the battlefield transformed under your control attached to target opponent. // Enchant player
Creatures enchanted player controls enter tapped.

## Where Ancients Tread
{4}{R} — Enchantment — rare
Whenever a creature you control with power 5 or greater enters, you may have this enchantment deal 5 damage to any target.

## Railway Brawler
{3}{G}{G} — Creature — Rhino Warrior — 5/5 — mythic
Reach, trample
Whenever another creature you control enters, put X +1/+1 counters on it, where X is its power.
Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Unification
{3}{W}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — The owner of up to one target creature draws two cards, then shuffles that creature into their library.
II — You may put a Spacecraft card from your hand or graveyard onto the battlefield.
III — You and target opponent each draw two cards.

## Escape Velocity
{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+0 and has haste.
Escape—{1}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Steadfast Sentry
{2}{W} — Creature — Human Soldier — 3/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature dies, put a +1/+1 counter on target creature you control.

## Sapphire Medallion
{2} — Artifact — rare
Blue spells you cast cost {1} less to cast.

## Moment of Reckoning
{3}{W}{W}{B}{B} — Sorcery — rare
Choose up to four. You may choose the same mode more than once.
• Destroy target nonland permanent.
• Return target nonland permanent card from your graveyard to the battlefield.

## Chronostutter
{5}{U} — Instant — common
Put target creature into its owner's library second from the top.

## Baleful Ammit
{2}{B} — Creature — Crocodile Demon — 4/3 — uncommon
Lifelink
When this creature enters, put a -1/-1 counter on target creature you control.

## Dragonfire Blade
{1} — Artifact — Equipment — rare
Equipped creature gets +2/+2 and has hexproof from monocolored.
Equip {4}. This ability costs {1} less to activate for each color of the creature it targets.

## Essence Scatter
{1}{U} — Instant — common
Counter target creature spell.

## Llanowar Dead
{B}{G} — Creature — Zombie Elf — 2/2 — common
{T}: Add {B}.

## Counterspell
{U}{U} — Instant — uncommon
Counter target spell.

## Frontier Mastodon
{2}{G} — Creature — Elephant — 3/2 — common
Ferocious — This creature enters with a +1/+1 counter on it if you control a creature with power 4 or greater.

## Light Up the Stage
{2}{R} — Sorcery — uncommon
Spectacle {R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

## Ingenious Artillerist
{2}{R} — Creature — Human Artificer — 3/1 — common
Whenever one or more artifacts you control enter, this creature deals that much damage to each opponent.

## The Duke, Rebel Sentry
{W} — Legendary Creature — Human Rebel Ally — 0/1 — uncommon
The Duke enters with a +1/+1 counter on him.
{T}, Remove a counter from The Duke: Put a +1/+1 counter on another target creature you control. It gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Despondency
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -2/-0.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Avenging Huntbonder
{3}{W}{W} — Creature — Human Warrior — 3/3 — rare
Double strike
Whenever this creature attacks, put a double strike counter on another target attacking creature.

## Artillery Blast
{1}{W} — Instant — common
Domain — Artillery Blast deals X damage to target tapped creature, where X is 1 plus the number of basic land types among lands you control.

## Inkling Summoning
{1}{W/B}{W/B} — Sorcery — Lesson — common
Create a 2/1 white and black Inkling creature token with flying.

## Meteor Blast
{X}{R}{R}{R} — Sorcery — uncommon
Meteor Blast deals 4 damage to each of X targets.

## Genesis Effect
{4}{R} — Instant — common
Genesis Effect deals 6 damage to target creature. Destroy target land you control. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Slinking Skirge
{3}{B} — Creature — Phyrexian Imp — 2/1 — common
Flying
{2}, Sacrifice this creature: Draw a card.

## The Master, Formed Anew
{U}{B} — Legendary Creature — Time Lord Rogue — 0/1 — rare
Body Thief — When you cast this spell, you may exile a creature you control and put a takeover counter on it.
You may have The Master enter as a copy of a creature card in exile with a takeover counter on it.

## Reaper of Night // Harvest Fear
{5}{B}{B} // {3}{B} — Creature — Specter // Sorcery — Adventure — 4/5 — common
Whenever this creature attacks, if defending player has two or fewer cards in hand, it gains flying until end of turn. // Target opponent discards two cards. (Then exile this card. You may cast the creature later from exile.)

## Secretkeeper
{3}{U} — Creature — Spirit — 2/2 — uncommon
As long as you have more cards in hand than each opponent, this creature gets +2/+2 and has flying.

## Worry Beads
{3} — Artifact — rare
At the beginning of each player's upkeep, that player mills a card.

## Revive the Shire
{1}{G} — Sorcery — common
Return target permanent card from your graveyard to your hand. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Stillness in Motion
{1}{U} — Enchantment — rare
At the beginning of your upkeep, mill three cards. Then if your library has no cards in it, exile this enchantment and put five cards from your graveyard on top of your library in any order.

## Silvergill Mentor
{1}{U} — Creature — Merfolk Wizard — 2/1 — uncommon
As an additional cost to cast this spell, behold a Merfolk or pay {2}. (To behold a Merfolk, choose a Merfolk you control or reveal a Merfolk card from your hand.)
When this creature enters, create a 1/1 white and blue Merfolk creature token.

## Iron Will
{W} — Instant — common
Target creature gets +0/+4 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Earth Kingdom Jailer
{2}{W} — Creature — Human Soldier Ally — 3/3 — uncommon
When this creature enters, exile up to one target artifact, creature, or enchantment an opponent controls with mana value 3 or greater until this creature leaves the battlefield.

## Reluctant Dounguard
{2}{W} — Creature — Kithkin Soldier — 4/4 — common
This creature enters with two -1/-1 counters on it.
Whenever another creature you control enters while this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

## Forge Armor
{4}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Put X +1/+1 counters on target creature, where X is the sacrificed artifact's mana value.

## Hex Parasite
{1} — Artifact Creature — Phyrexian Insect — 1/1 — rare
{X}{B/P}: Remove up to X counters from target permanent. For each counter removed this way, this creature gets +1/+0 until end of turn. ({B/P} can be paid with either {B} or 2 life.)

## Resurrection
{2}{W}{W} — Sorcery — common
Return target creature card from your graveyard to the battlefield.

## Yotian Dissident
{G}{W} — Creature — Human Artificer — 1/1 — uncommon
Whenever an artifact you control enters, put a +1/+1 counter on target creature you control.

## Befoul
{2}{B}{B} — Sorcery — common
Destroy target land or nonblack creature. It can't be regenerated.

## Quillspike
{2}{B/G} — Creature — Beast — 1/1 — uncommon
{B/G}, Remove a -1/-1 counter from a creature you control: This creature gets +3/+3 until end of turn.

## Sleep Magic
{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
When enchanted creature is dealt damage, sacrifice this Aura.

## Endless Evil
{2}{U} — Enchantment — Aura — rare
Enchant creature you control
At the beginning of your upkeep, create a token that's a copy of enchanted creature, except the token is 1/1.
When enchanted creature dies, if that creature was a Horror, return this card to its owner's hand.

## Rivals' Duel
{3}{R} — Sorcery — uncommon
Choose two target creatures that share no creature types. Those creatures fight each other. (Each deals damage equal to its power to the other.)

## Mageta's Boon
{1}{W} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+2.

## Spurred Wolverine
{4}{R} — Creature — Wolverine Beast — 3/2 — common
Tap two untapped Beasts you control: Target creature gains first strike until end of turn.

## Domri, City Smasher
{4}{R}{G} — Legendary Planeswalker — Domri — mythic
+2: Creatures you control get +1/+1 and gain haste until end of turn.
−3: Domri deals 3 damage to any target.
−8: Put three +1/+1 counters on each creature you control. Those creatures gain trample until end of turn.

## Trynn, Champion of Freedom
{3}{W} — Legendary Creature — Human Soldier — 3/3 — mythic
Partner with Silvar, Devourer of the Free (When this creature enters, target player may put Silvar into their hand from their library, then shuffle.)
At the beginning of your end step, if you attacked this turn, create a 1/1 white Human Soldier creature token.

## Furnace of Rath
{1}{R}{R}{R} — Enchantment — rare
If a source would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## The Circle of Loyalty
{4}{W}{W} — Legendary Artifact — mythic
Affinity for Knights (This spell costs {1} less to cast for each Knight you control.)
Creatures you control get +1/+1.
Whenever you cast a legendary spell, create a 2/2 white Knight creature token with vigilance.
{3}{W}, {T}: Create a 2/2 white Knight creature token with vigilance.

## Choco-Comet
{X}{R}{R} — Sorcery — uncommon
Choco-Comet deals X damage to any target.
Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."

## Pestilent Spirit
{2}{B} — Creature — Spirit — 3/2 — rare
Menace, deathtouch
Instant and sorcery spells you control have deathtouch. (Any amount of damage they deal to a creature is enough to destroy it.)

## Swimmer in Nightmares
{2}{U} — Creature — Nightmare Merfolk — 1/4 — uncommon
This creature gets +3/+0 as long as there are ten or more cards in a single graveyard.
This creature can't be blocked as long as you control an Ashiok planeswalker.

## Darigaaz Reincarnated
{4}{B}{R}{G} — Legendary Creature — Dragon — 7/7 — mythic
Flying, trample, haste
If Darigaaz would die, instead exile it with three egg counters on it.
At the beginning of your upkeep, if this card is exiled with an egg counter on it, remove an egg counter from it. Then if this card has no egg counters on it, return it to the battlefield.

## Quickening Licid
{1}{W} — Creature — Licid — 1/1 — uncommon
{1}{W}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {W} to end this effect.
Enchanted creature has first strike.

## Angel of Suffering
{3}{B}{B} — Creature — Nightmare Angel — 5/3 — mythic
Flying
If damage would be dealt to you, prevent that damage and mill twice that many cards.

## Foul Emissary
{2}{G} — Creature — Human Horror — 1/1 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
When you sacrifice this creature while casting a spell with emerge, create a 3/2 colorless Eldrazi Horror creature token.

## Armored Transport
{3} — Artifact Creature — Construct — 2/1 — common
Prevent all combat damage that would be dealt to this creature by creatures blocking it.

## Berserker's Frenzy
{2}{R} — Instant — rare
Cast this spell only before combat or during combat before blockers are declared.
Roll two d20 and ignore the lower roll.
1—14 | Choose any number of creatures. They block this turn if able.
15—20 | You choose which creatures block this turn and how those creatures block.

## Ramunap Hydra
{3}{G} — Creature — Snake Hydra — 3/3 — rare
Reach, vigilance, trample
This creature gets +1/+1 as long as you control a Desert.
This creature gets +1/+1 as long as there is a Desert card in your graveyard.

## Assert Authority
{5}{U}{U} — Instant — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Flavor Disaster
{4}{G} — Enchantment Creature — Elemental Pirate — 4/3 — rare
Reach
When Flavor Disaster enters the battlefield or when it's turned face up, target creature gets +X/+X until end of turn, where X is Flavor Disaster's power.
Negamorph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its negamorph cost and put a -1/-1 counter on it.)

## Heir of the Wilds
{1}{G} — Creature — Human Warrior — 2/2 — uncommon
Deathtouch
Ferocious — Whenever this creature attacks, if you control a creature with power 4 or greater, this creature gets +1/+1 until end of turn.

## Flowstone Overseer
{2}{R}{R}{R} — Creature — Beast — 4/4 — rare
{R}{R}: Target creature gets +1/-1 until end of turn.

## Tervigon
{X}{1}{G} — Creature — Tyranid — 0/0 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Trample
Spawn Termagants — Whenever this creature deals combat damage to a player, create that many 1/1 green Tyranid creature tokens.

## Hamato Guardian Stance
{W} — Instant — common
Target creature gets +1/+3 and gains flying until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Eluge, the Shoreless Sea
{1}{U}{U}{U} — Legendary Creature — Elemental Fish — */* — mythic
Eluge's power and toughness are each equal to the number of Islands you control.
Whenever Eluge enters or attacks, put a flood counter on target land. It's an Island in addition to its other types for as long as it has a flood counter on it.
The first instant or sorcery spell you cast each turn costs {U} (or {1}) less to cast for each land you control with a flood counter on it.

## Enslaved Horror
{3}{B} — Creature — Horror — 4/4 — uncommon
When this creature enters, each other player may return a creature card from their graveyard to the battlefield.

## Unblinking Bleb
{3}{U} — Creature — Illusion — 1/3 — common
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
Whenever this creature or another permanent is turned face up, you may scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## The Lunar Whale
{3}{U} — Legendary Artifact — Vehicle — 3/5 — rare
Flying
You may look at the top card of your library any time.
As long as The Lunar Whale attacked this turn, you may play the top card of your library.
Crew 1

## Brad Boimler, Eager Ensign
{1}{W} — Legendary Creature — Human Officer — 2/2 — uncommon
Lifelink
Whenever Brad Boimler becomes tapped, until end of turn, if one or more counters would be put on a permanent you control, that many plus one of each of those kinds of counters are put on that permanent instead.

## Afterlife Insurance
{1}{W/B} — Instant — uncommon
Creatures you control gain afterlife 1 until end of turn. Draw a card. (When a creature with afterlife 1 dies, create a 1/1 white and black Spirit creature token with flying.)

## Prosperous Partnership
{1}{R}{W} — Enchantment — rare
When this enchantment enters, create two 1/1 green and white Citizen creature tokens.
Tap three untapped creatures you control: Create a Treasure token.

## Aven Heartstabber
{U}{B} — Creature — Bird Assassin — 1/1 — rare
Flying
As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2 and has deathtouch.
When this creature dies, mill two cards, then draw a card.

## Mindless Automaton
{4} — Artifact Creature — Construct — 0/0 — uncommon
This creature enters with two +1/+1 counters on it.
{1}, Discard a card: Put a +1/+1 counter on this creature.
Remove two +1/+1 counters from this creature: Draw a card.

## Civilized Scholar // Homicidal Brute
{2}{U} — Creature — Human Advisor // Creature — Human Mutant — 0/1 — uncommon
{T}: Draw a card, then discard a card. If a creature card is discarded this way, untap this creature, then transform it. // At the beginning of your end step, if this creature didn't attack this turn, tap this creature, then transform it.

## Concord with the Kami
{3}{G} — Enchantment — rare
At the beginning of your end step, choose one or more —
• Put a +1/+1 counter on target creature with a counter on it.
• Draw a card if you control an enchanted creature.
• Create a 1/1 colorless Spirit creature token if you control an equipped creature.

## Bone Saw
{0} — Artifact — Equipment — common
Equipped creature gets +1/+0.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## False Dawn
{1}{W} — Sorcery — rare
Until end of turn, spells and abilities you control that would add colored mana instead add that much white mana. Until end of turn, you may spend white mana as though it were mana of any color.
Draw a card.

## Yawgmoth's Agenda
{3}{B}{B} — Enchantment — rare
You can't cast more than one spell each turn.
You may play lands and cast spells from your graveyard.
If a card would be put into your graveyard from anywhere, exile it instead.

## Grub's Command
{3}{B}{R} — Kindred Sorcery — Goblin — rare
Choose two —
• Create a token that's a copy of target Goblin you control.
• Creatures target player controls get +1/+1 and gain haste until end of turn.
• Destroy target artifact or creature.
• Target player mills five cards, then puts each Goblin card milled this way into their hand.

## Courageous Resolve
{2}{W} — Instant — rare
Up to one target creature you control gains protection from each of your opponents until end of turn. Draw a card. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything controlled by those players.)
Fateful hour — If you have 5 or less life, you can't lose life this turn, you can't lose the game this turn, and your opponents can't win the game this turn.

## Streaking Oilgorger
{4}{B} — Creature — Vampire — 3/3 — common
Flying, haste
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — This creature has lifelink.

## Lightmine Field
{2}{W}{W} — Enchantment — rare
Whenever one or more creatures attack, this enchantment deals damage to each of those creatures equal to the number of attacking creatures.

## Unburial Rites
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield.
Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Douse in Gloom
{2}{B} — Instant — common
Douse in Gloom deals 2 damage to target creature and you gain 2 life.

## Horizon Chimera
{2}{G}{U} — Creature — Chimera — 3/2 — uncommon
Flash
Flying, trample
Whenever you draw a card, you gain 1 life.

## Gearbane Orangutan
{2}{R} — Creature — Ape — 2/2 — common
Reach
When this creature enters, choose one —
• Destroy up to one target artifact.
• Sacrifice an artifact. If you do, put two +1/+1 counters on this creature.

## Dragon's Disciple
{1}{W} — Creature — Human Monk — 1/3 — uncommon
As this creature enters, you may reveal a Dragon card from your hand. If you do or if you control a Dragon, this creature enters with a +1/+1 counter on it.
Dragons you control have ward {1}. (Whenever a Dragon you control becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Undead Alchemist
{3}{U} — Creature — Zombie — 4/2 — rare
If a Zombie you control would deal combat damage to a player, instead that player mills that many cards.
Whenever a creature card is put into an opponent's graveyard from their library, exile that card and create a 2/2 black Zombie creature token.

## Crisis of Conscience
{4}{W}{W} — Sorcery — rare
Choose one —
• Destroy all tokens.
• Destroy all nonland, nontoken permanents.

## Appetite for Brains
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a card from it with mana value 4 or greater and exile that card.

## Jorn, God of Winter // Kaldring, the Rimestaff
{2}{G} — Legendary Snow Creature — God // Legendary Snow Artifact — 3/3 — rare
Whenever Jorn attacks, untap each snow permanent you control. // {T}: You may play target snow permanent card from your graveyard this turn. If you do, it enters tapped.

## Erdwal Illuminator
{1}{U} — Creature — Spirit — 1/3 — uncommon
Flying
Whenever you investigate for the first time each turn, investigate an additional time.

## Make Your Mark
{R/W} — Instant — common
Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

## Aerial Volley
{G} — Instant — common
Aerial Volley deals 3 damage divided as you choose among one, two, or three target creatures with flying.

## Obelisk of Jund
{3} — Artifact — common
{T}: Add {B}, {R}, or {G}.

## Ertai's Meddling
{X}{U} — Instant — rare
X can't be 0.
Target spell's controller exiles it with X delay counters on it.
At the beginning of each of that player's upkeeps, if that card is exiled, remove a delay counter from it. If the card has no delay counters on it, the player puts it onto the stack as a copy of the original spell.

## Reef Roads
(no cost) — Land — uncommon
This land enters tapped unless you control a Mount or Vehicle.
{T}: Add {U}.
{1}{U}, {T}, Sacrifice this land: Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater." Activate only as a sorcery.

## Deserter's Disciple
{1}{R} — Creature — Human Rebel Ally — 2/2 — common
{T}: Another target creature you control with power 2 or less can't be blocked this turn.

## Amugaba
{5}{U}{U} — Creature — Illusion — 6/6 — rare
Flying
{2}{U}, Discard a card: Return this creature to its owner's hand.

## Rage into the Valley
{2}{B} — Sorcery — common
You draw a card and lose 1 life.
Amass Goblins 2. (Put two +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Harbinger of the Tides
{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
When this creature enters, you may return target tapped creature an opponent controls to its owner's hand.

## Sudden Substitution
{2}{U}{U} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Exchange control of target noncreature spell and target creature. Then the spell's controller may choose new targets for it.

## Fecundity
{2}{G} — Enchantment — uncommon
Whenever a creature dies, that creature's controller may draw a card.

## Labyrinth Raptor
{B}{R} — Creature — Nightmare Dinosaur — 2/2 — rare
Menace
Whenever a creature you control with menace becomes blocked, defending player sacrifices a creature of their choice that's blocking it.
{B}{R}: Creatures you control with menace get +1/+0 until end of turn.

## Resculpt
{1}{U} — Instant — common
Exile target artifact or creature. Its controller creates a 4/4 blue and red Elemental creature token.

## Leonin Battlemage
{3}{W} — Creature — Cat Wizard — 2/3 — uncommon
{T}: Target creature gets +1/+1 until end of turn.
Whenever you cast a spell, you may untap this creature.

## Seer's Sundial
{4} — Artifact — rare
Landfall — Whenever a land you control enters, you may pay {2}. If you do, draw a card.

## Break Under Pressure
{2}{B} — Instant — uncommon
Target opponent sacrifices a creature or planeswalker with the greatest mana value among creatures and planeswalkers they control. You gain 2 life.

## Caustic Tar
{4}{B}{B} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Target player loses 3 life."

## Akki Ronin
{1}{R} — Creature — Goblin Samurai — 1/3 — common
Whenever a Samurai or Warrior you control attacks alone, you may discard a card. If you do, draw a card.

## Mistform Seaswift
{3}{U} — Creature — Illusion — 3/1 — common
Flying
{1}: This creature becomes the creature type of your choice until end of turn.
Morph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Green Goblin, Revenant
{3}{B}{R} — Legendary Creature — Goblin Human Villain — 3/3 — uncommon
Flying, deathtouch
Whenever Green Goblin attacks, discard a card. Then draw a card for each card you've discarded this turn.

## Spiteful Hexmage
{B} — Creature — Human Warlock — 3/2 — rare
When this creature enters, create a Cursed Role token attached to target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

## Edea, Possessed Sorceress
{2}{U}{B}{R} — Legendary Creature — Human Warlock — 2/5 — rare
Ward {2}
At the beginning of combat on your turn, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.
Whenever a creature you control but don't own dies, return it to the battlefield under its owner's control and you draw a card.

## Zimone, Infinite Analyst
{1}{G}{U} — Legendary Creature — Human Wizard — 0/4 — mythic
The first spell you cast with {X} in its mana cost each turn costs {1} less to cast for each +1/+1 counter on Zimone.
Whenever you cast your first spell with {X} in its mana cost each turn, put two +1/+1 counters on Zimone.

## Arterial Flow
{1}{B}{B} — Sorcery — uncommon
Each opponent discards two cards. If you control a Vampire, each opponent loses 2 life and you gain 2 life.

## Morsel Theft
{2}{B}{B} — Kindred Sorcery — Rogue — common
Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Rogue.)
Target player loses 3 life and you gain 3 life. If this spell's prowl cost was paid, draw a card.

## Zodiark, Umbral God
{B}{B}{B}{B}{B} — Legendary Creature — God — 5/5 — rare
Indestructible
When Zodiark enters, each player sacrifices half the non-God creatures they control of their choice, rounded down.
Whenever a player sacrifices another creature, put a +1/+1 counter on Zodiark.

## Jaheira's Respite
{4}{G} — Instant — rare
Search your library for up to X basic land cards, where X is the number of creatures attacking you, put those cards onto the battlefield tapped, then shuffle.
Prevent all combat damage that would be dealt this turn.

## Kiora, Sovereign of the Deep
{3}{G}{U} — Legendary Creature — Merfolk Noble — 4/5 — mythic
Vigilance, ward {3}
Whenever you cast a Kraken, Leviathan, Octopus, or Serpent spell from your hand, look at the top X cards of your library, where X is that spell's mana value. You may cast a spell with mana value less than X from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Proud Mentor
{2}{W} — Creature — Human Warrior — 1/1 — uncommon
Partner with Impetuous Protege (When this creature enters, target player may put Impetuous Protege into their hand from their library, then shuffle.)
{W}, {T}: Tap target creature.

## Wayfarer's Bauble
{1} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Domri, Anarch of Bolas
{1}{R}{G} — Legendary Planeswalker — Domri — rare
Creatures you control get +1/+0.
+1: Add {R} or {G}. Creature spells you cast this turn can't be countered.
−2: Target creature you control fights target creature you don't control.

## Ward of Piety
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
{1}{W}: The next 1 damage that would be dealt to enchanted creature this turn is dealt to any target instead.

## Goblin Anarchomancer
{R}{G} — Creature — Goblin Shaman — 2/2 — common
Each spell you cast that's red or green costs {1} less to cast.

## Split Up
{1}{W}{W} — Sorcery — rare
Choose one —
• Destroy all tapped creatures.
• Destroy all untapped creatures.

## Ride the Shoopuf
{1}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control.
{5}{G}{G}: This enchantment becomes a 7/7 Beast creature in addition to its other types.

## Melting
{3}{R} — Enchantment — uncommon
All lands are no longer snow.

## Chani, Blade of Sietch Tabr
{3}{R}{G} — Legendary Creature — Human Warrior — 3/3 — mythic
Double strike
You may play an additional land on each of your turns.
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature. If that land is a Desert, that creature gains vigilance, hexproof, and haste until end of turn.

## Protector of Gondor
{3}{W} — Creature — Human Soldier — 3/3 — common
When this creature enters, create a 1/1 white Human Soldier creature token.

## Dream Stalker
{1}{U} — Creature — Illusion — 1/5 — common
When this creature enters, return a permanent you control to its owner's hand.

## Charging Slateback
{4}{R} — Creature — Beast — 4/3 — common
This creature can't block.
Morph {4}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Patagia Tiger
{4}{W} — Creature — Cat — 3/4 — common
Flying
When this creature enters, target Human you control gets +2/+2 until end of turn.

## Heaped Harvest
{2}{G} — Artifact — Food — common
When this artifact enters and when you sacrifice it, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Hero's Heirloom
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
As long as equipped creature is legendary, it has trample and haste.
Equip {2}

## Nazahn, Revered Bladesmith
{4}{G}{W} — Legendary Creature — Cat Artificer — 5/4 — mythic
When Nazahn enters, search your library for an Equipment card and reveal it. If you reveal a card named Hammer of Nazahn this way, put it onto the battlefield. Otherwise, put that card into your hand. Then shuffle.
Whenever an equipped creature you control attacks, you may tap target creature defending player controls.

## Essence Capture
{U}{U} — Instant — uncommon
Counter target creature spell. Put a +1/+1 counter on up to one target creature you control.

## Frillscare Mentor
{2}{R} — Creature — Human Warrior — 3/2 — uncommon
When this creature enters, put a menace counter on target non-Human creature you control. (It can't be blocked except by two or more creatures.)
{2}{R}, {T}: Put a +1/+1 counter on each creature you control with menace.

## Mold Shambler
{3}{G} — Creature — Fungus Beast — 3/3 — common
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
When this creature enters, if it was kicked, destroy target noncreature permanent.

## Introduction to Prophecy
{3} — Sorcery — Lesson — common
Scry 2, then draw a card.

## Kithkeeper
{6}{W} — Creature — Elemental — 3/3 — uncommon
Vivid — When this creature enters, create X 1/1 green and white Kithkin creature tokens, where X is the number of colors among permanents you control.
Tap three untapped creatures you control: This creature gets +3/+0 and gains flying until end of turn.

## Overwhelming Remorse
{4}{B} — Instant — common
This spell costs {1} less to cast for each creature card in your graveyard.
Exile target creature or planeswalker.

## Fan Favorite
{3}{B} — Creature — Human Rogue — 2/2 — common
Assist (Another player can pay up to {3} of this spell's cost.)
{2}: This creature gets +1/+1 until end of turn. Any player may activate this ability.

## Scavenging Ooze
{1}{G} — Creature — Ooze — 2/2 — rare
{G}: Exile target card from a graveyard. If it was a creature card, put a +1/+1 counter on this creature and you gain 1 life.

## Unmask
{3}{B} — Sorcery — rare
You may exile a black card from your hand rather than pay this spell's mana cost.
Target player reveals their hand. You choose a nonland card from it. That player discards that card.

## Rust Monster
{2}{R} — Creature — Beast — 2/1 — uncommon
First strike
Sacrifice an artifact: This creature gets +2/+0 until end of turn.

## Moltensteel Dragon
{4}{R/P}{R/P} — Artifact Creature — Phyrexian Dragon — 4/4 — rare
({R/P} can be paid with either {R} or 2 life.)
Flying
{R/P}: This creature gets +1/+0 until end of turn.

## Whitesun's Passage
{1}{W} — Instant — common
You gain 5 life.

## Appeal // Authority
{G} // {1}{W} — Sorcery // Sorcery — uncommon
Until end of turn, target creature gains trample and gets +X/+X, where X is the number of creatures you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Tap up to two target creatures your opponents control. Creatures you control gain vigilance until end of turn.

## Fiery Hellhound
{1}{R}{R} — Creature — Elemental Dog — 2/2 — common
{R}: This creature gets +1/+0 until end of turn.

## Tidebinder Mage
{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
When this creature enters, tap target red or green creature an opponent controls. That creature doesn't untap during its controller's untap step for as long as you control this creature.

## Reject Imperfection
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Sepulcher Ghoul
{1}{B} — Creature — Zombie — 2/1 — common
Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Woodland Champion
{1}{G} — Creature — Elf Scout — 2/2 — uncommon
Whenever one or more tokens you control enter, put that many +1/+1 counters on this creature.

## Book of Mazarbul
{2}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
II — Amass Orcs 2.
III — Creatures you control get +1/+0 and gain menace until end of turn.

## Sidequest: Play Blitzball // World Champion, Celestial Weapon
{2}{R} — Enchantment // Legendary Artifact — Equipment — uncommon
At the beginning of combat on your turn, target creature you control gets +2/+0 until end of turn.
At the end of combat on your turn, if a player was dealt 6 or more combat damage this turn, transform this enchantment, then attach it to a creature you control. // Double Overdrive — Equipped creature gets +2/+0 and has double strike.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Kogla, the Titan Ape
{3}{G}{G}{G} — Legendary Creature — Ape — 7/6 — rare
When Kogla enters, it fights up to one target creature you don't control.
Whenever Kogla attacks, destroy target artifact or enchantment defending player controls.
{1}{G}: Return target Human you control to its owner's hand. Kogla gains indestructible until end of turn.

## Braulios of Pheres Band
{3}{G}{G} — Legendary Creature — Centaur Scout — */* — uncommon
Braulios's power and toughness are each equal to the number of lands you control.
Whenever Braulios attacks, draw a card, then you may put a land card from your hand onto the battlefield.

## Heartseeker
{4} — Artifact — Equipment — rare
Equipped creature gets +2/+1 and has "{T}, Unattach Heartseeker: Destroy target creature."
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Crawlspace
{3} — Artifact — rare
No more than two creatures can attack you each combat.

## Vulshok Gauntlets
{2} — Artifact — Equipment — common
Equipped creature gets +4/+2 and doesn't untap during its controller's untap step.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Vona's Hunger
{2}{B} — Instant — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Each opponent sacrifices a creature of their choice. If you have the city's blessing, instead each opponent sacrifices half the creatures they control of their choice, rounded up.

## Common Black Removal
{2}{B}{B} — Instant — rare
Choose one. Destroy target creature, then —
• Create a Food token.
• Create a Treasure token.
• Put a menace counter on a creature you control.
• That creature's controller mills cards equal to its power.

## Weldfast Engineer
{1}{B}{R} — Creature — Human Artificer — 3/3 — uncommon
At the beginning of combat on your turn, target artifact creature you control gets +2/+0 until end of turn.

## Superior Numbers
{G}{G} — Sorcery — uncommon
Superior Numbers deals damage to target creature equal to the number of creatures you control in excess of the number of creatures target opponent controls.

## Master of Death
{1}{U}{B} — Creature — Zombie Wizard — 3/1 — rare
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
At the beginning of your upkeep, if this card is in your graveyard, you may pay 1 life. If you do, return it to your hand.

## Seascape Aerialist
{4}{U} — Creature — Merfolk Wizard Ally — 2/3 — uncommon
Whenever this creature or another Ally you control enters, you may have Ally creatures you control gain flying until end of turn.

## Aether Channeler
{2}{U} — Creature — Human Wizard — 2/1 — rare
When this creature enters, choose one —
• Create a 1/1 white Bird creature token with flying.
• Return another target nonland permanent to its owner's hand.
• Draw a card.

## Thought Devourer
{2}{U}{U} — Creature — Beast — 4/4 — rare
Flying
Your maximum hand size is reduced by four.

## Coiling Oracle
{G}{U} — Creature — Snake Elf Druid — 1/1 — common
When this creature enters, reveal the top card of your library. If it's a land card, put it onto the battlefield. Otherwise, put that card into your hand.

## Diaochan, Artful Beauty
{3}{R} — Legendary Creature — Human Advisor — 1/1 — rare
{T}: Destroy target creature of your choice, then destroy target creature of an opponent's choice. Activate only during your turn, before attackers are declared.

## Rule of Law
{2}{W} — Enchantment — uncommon
Each player can't cast more than one spell each turn.

## Sphinx of the Revelation
{3}{W}{U} — Artifact Creature — Sphinx — 4/5 — rare
Flying, lifelink
Whenever you gain life, you get that many {E} (energy counters).
{W}{U}{U}, {T}, Pay X {E}: Draw X cards.

## Karametra's Favor
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has "{T}: Add one mana of any color."

## Containment Breach
{2}{G} — Sorcery — Lesson — uncommon
Destroy target artifact or enchantment. If its mana value is 2 or less, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Blighted Burgeoning
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Balefire Liege
{2}{R/W}{R/W}{R/W} — Creature — Spirit Horror — 2/4 — rare
Other red creatures you control get +1/+1.
Other white creatures you control get +1/+1.
Whenever you cast a red spell, this creature deals 3 damage to target player or planeswalker.
Whenever you cast a white spell, you gain 3 life.

## Ziatora's Envoy
{1}{B}{R}{G} — Creature — Lizard Warrior — 5/4 — rare
Trample
Whenever this creature deals combat damage to a player, look at the top card of your library. You may play a land from the top of your library or cast a spell with mana value less than or equal to the damage dealt from the top of your library without paying its mana cost. If you don't, put that card into your hand.
Blitz {2}{B}{R}{G}

## Tegwyll, Duke of Splendor
{1}{U}{B} — Legendary Creature — Faerie Noble — 2/3 — mythic
Flying, deathtouch
Other Faeries you control get +1/+1.
Whenever another Faerie you control dies, you draw a card and you lose 1 life.

## Sly Requisitioner
{4}{B} — Creature — Human Artificer — 2/2 — uncommon
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Whenever a nontoken artifact you control is put into a graveyard from the battlefield, create a 1/1 colorless Servo artifact creature token.

## Mausoleum Wanderer
{U} — Creature — Spirit — 1/1 — rare
Flying
Whenever another Spirit you control enters, this creature gets +1/+1 until end of turn.
Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {X}, where X is this creature's power.

## Thwart the Grave
{4}{B}{B} — Sorcery — uncommon
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
Return target creature card and up to one target Cleric, Rogue, Warrior, or Wizard creature card from your graveyard to the battlefield.

## Howl of the Horde
{2}{R} — Sorcery — rare
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Raid — If you attacked this turn, when you next cast an instant or sorcery spell this turn, copy that spell an additional time. You may choose new targets for the copy.

## Chaotic Strike
{1}{R} — Instant — uncommon
Cast this spell only during combat after blockers are declared.
Flip a coin. If you win the flip, target creature gets +1/+1 until end of turn.
Draw a card.

## Now for Wrath, Now for Ruin!
{3}{W} — Sorcery — common
Put a +1/+1 counter on each creature you control. They gain vigilance until end of turn. The Ring tempts you.

## Living Library
{2} — Artifact Creature — Book Illusion — 0/4 — common
{6}, Sacrifice this creature: Choose target creature or planeswalker an opponent controls. Its owner shuffles it into their library.

## Henge Walker
{3} — Artifact Creature — Golem — 2/2 — common
Adamant — If at least three mana of the same color was spent to cast this spell, this creature enters with a +1/+1 counter on it.

## Green Dragon
{4}{G}{G} — Creature — Dragon — 4/4 — uncommon
Flying
Poison Breath — When this creature enters, until end of turn, whenever a creature an opponent controls is dealt damage, destroy it.

## Savage Firecat
{3}{R}{R} — Creature — Elemental Cat — 0/0 — rare
Trample
This creature enters with seven +1/+1 counters on it.
Whenever you tap a land for mana, remove a +1/+1 counter from this creature.

## Body Snatcher
{2}{B}{B} — Creature — Phyrexian Minion — 2/2 — rare
When this creature enters, exile it unless you discard a creature card.
When this creature dies, exile it and return target creature card from your graveyard to the battlefield.

## Fell the Profane // Fell Mire
{2}{B}{B} — Instant // Land — uncommon
Destroy target creature or planeswalker. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {B}.

## First Response
{3}{W} — Enchantment — uncommon
At the beginning of each upkeep, if you lost life last turn, create a 1/1 white Soldier creature token.

## Council of the Absolute
{2}{W}{U} — Creature — Human Advisor — 2/4 — mythic
As this creature enters, choose a noncreature, nonland card name.
Your opponents can't cast spells with the chosen name.
Spells with the chosen name you cast cost {2} less to cast.

## Artist's Talent
{1}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever you cast a noncreature spell, you may discard a card. If you do, draw a card.
{2}{R}: Level 2
Noncreature spells you cast cost {1} less to cast.
{2}{R}: Level 3
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.

## Teferi's Puzzle Box
{4} — Artifact — rare
At the beginning of each player's draw step, that player puts the cards in their hand on the bottom of their library in any order, then draws that many cards.

## Mana Echoes
{2}{R}{R} — Enchantment — mythic
Whenever a creature enters, you may add an amount of {C} equal to the number of creatures you control that share a creature type with it.

## Essence Reliquary
{2}{W} — Artifact — uncommon
{T}: Return another target permanent you control and all Auras you control attached to it to their owner's hand. Activate only during your turn.

## Tithebearer Giant
{5}{B} — Creature — Giant Warrior — 4/5 — common
When this creature enters, you draw a card and you lose 1 life.

## Tormentor's Helm
{R} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature becomes blocked, it deals 1 damage to defending player.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Snake Cult Initiation
{3}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has poisonous 3. (Whenever it deals combat damage to a player, that player gets three poison counters. A player with ten or more poison counters loses the game.)

## Barrenton Cragtreads
{2}{W/U}{W/U} — Creature — Kithkin Scout — 3/3 — common
This creature can't be blocked by red creatures.

## Slippery Bogbonder
{3}{G} — Creature — Human Druid — 3/3 — rare
Flash
Hexproof
When this creature enters, put a hexproof counter on target creature. Then move any number of counters from among creatures you control onto that creature.

## Rootgrapple
{4}{G} — Kindred Instant — Treefolk — common
Destroy target noncreature permanent. If you control a Treefolk, draw a card.

## Grasslands
(no cost) — Land — uncommon
This land enters tapped.
{T}, Sacrifice this land: Search your library for a Forest or Plains card, put it onto the battlefield, then shuffle.

## Ezuri's Predation
{5}{G}{G}{G} — Sorcery — rare
For each creature your opponents control, create a 4/4 green Phyrexian Beast creature token. Each of those tokens fights a different one of those creatures.

## Mist-Syndicate Naga
{2}{U} — Creature — Snake Ninja — 3/1 — rare
Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

## Archaeomancer's Map
{2}{W} — Artifact — rare
When this artifact enters, search your library for up to two basic Plains cards, reveal them, put them into your hand, then shuffle.
Whenever a land an opponent controls enters, if that player controls more lands than you, you may put a land card from your hand onto the battlefield.

## Bestial Bloodline
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
{4}{G}: Return this card from your graveyard to your hand.

## Veinfire Borderpost
{1}{B}{R} — Artifact — common
You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
This artifact enters tapped.
{T}: Add {B} or {R}.

## Short Bow
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has reach and vigilance.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Coin of Mastery
{4} — Artifact — rare
Each creature you control enters with an additional +1/+1 counter on it for each mana from an artifact source spent to cast it.
{T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Grakk the Pacifist
{1}{W} — Legendary Creature — Orc — 4/3 — rare
Grakk can't attack or block.
Whenever you cast an Aura spell that targets a creature an opponent controls, draw a card. This ability triggers only once each turn.

## Flame Rift
{1}{R} — Sorcery — uncommon
Flame Rift deals 4 damage to each player.

## Snapping Voidcraw
{1}{G}{U} — Creature — Eldrazi Turtle — 1/3 — common
Devoid (This card has no color.)
{T}: Add {C}{C}.
{3}{C}, {T}: Draw a card.

## Grifter's Blade
{3} — Artifact — Equipment — uncommon
Flash
As this Equipment enters, choose a creature you control it could be attached to. If you do, it enters attached to that creature.
Equipped creature gets +1/+1.
Equip {1}

## Radha, Coalition Warlord
{2}{R}{G} — Legendary Creature — Elf Warrior — 3/3 — uncommon
Domain — Whenever Radha becomes tapped, another target creature you control gets +X/+X until end of turn, where X is the number of basic land types among lands you control.

## Wildfire Howl
{1}{R}{R} — Sorcery — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Wildfire Howl deals 2 damage to each creature. If the gift was promised, instead Wildfire Howl deals 1 damage to any target and 2 damage to each creature.

## Volcanic Submersion
{4}{R} — Sorcery — common
Destroy target artifact or land.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Earth Rumble Wrestlers
{3}{R/G} — Creature — Human Warrior Performer — 3/4 — common
Reach
This creature gets +1/+0 and has trample as long as you control a land creature or a land entered the battlefield under your control this turn.

## Firion, Wild Rose Warrior
{2}{R} — Legendary Creature — Human Rebel Warrior — 3/3 — rare
Equipped creatures you control have haste.
Whenever a nontoken Equipment you control enters, create a token that's a copy of it, except it has "This Equipment's equip abilities cost {2} less to activate." Sacrifice that token at the beginning of the next upkeep.

## Captain Janeway, Endgame
{1}{U}{R}{W} — Legendary Creature — Human Officer — 3/3 — mythic
Whenever one or more Officers you control deal combat damage to a player, you draw a card and create a 1/1 red Officer creature token.
{2}, Tap an untapped creature you control: Captain Janeway can't be blocked this turn.

## Soul Swallower
{2}{G}{G} — Creature — Wurm — 3/3 — rare
Trample
Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, put three +1/+1 counters on this creature.

## Turret Ogre
{3}{R} — Creature — Ogre Warrior — 4/3 — common
Reach (This creature can block creatures with flying.)
When this creature enters, if you control another creature with power 4 or greater, this creature deals 2 damage to each opponent.

## Venser's Journal
{5} — Artifact — Book — rare
You have no maximum hand size.
At the beginning of your upkeep, you gain 1 life for each card in your hand.

## Daemogoth Titan
{B/G}{B/G}{B/G}{B/G} — Creature — Demon — 11/10 — rare
Whenever this creature attacks or blocks, sacrifice a creature.

## League Guildmage
{U}{R} — Creature — Human Wizard — 2/2 — uncommon
{3}{U}, {T}: Draw a card.
{X}{R}, {T}: Copy target instant or sorcery spell you control with mana value X. You may choose new targets for the copy.

## Melkotian Adjudicator
{2}{U} — Creature — Melkotian Advisor — 2/1 — common
Flying, vigilance
Whenever you face a dilemma, put a +1/+1 counter on this creature. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Predator's Howl
{3}{G} — Instant — uncommon
Create a 2/2 green Wolf creature token.
Morbid — Create three 2/2 green Wolf creature tokens instead if a creature died this turn.

## Alirios, Enraptured
{2}{U} — Legendary Creature — Human — 2/3 — uncommon
Alirios enters tapped.
Alirios doesn't untap during your untap step if you control a Reflection.
When Alirios enters, create a 3/2 blue Reflection creature token.

## Coursers' Accord
{4}{G}{W} — Sorcery — common
Create a 3/3 green Centaur creature token, then populate. (Create a token that's a copy of a creature token you control.)

## Extract
{U} — Sorcery — rare
Search target player's library for a card and exile it. Then that player shuffles.

## Banisher Priest
{1}{W}{W} — Creature — Human Cleric — 2/2 — uncommon
When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield.

## The Masters of Evil
{5}{B} — Legendary Creature — Human Villain — 5/6 — uncommon
Other Villains you control get +2/+1.
{1}{B}, Discard this card: Search your library for a Plan card, reveal it, put it into your hand, then shuffle.

## Garruk's Packleader
{4}{G} — Creature — Beast — 4/4 — uncommon
Whenever another creature you control with power 3 or greater enters, you may draw a card.

## Does Machines
{1}{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, mill two cards, draw two cards, then discard two cards.
{1}{U}: Level 2
When this Class becomes level 2, return up to two target artifact cards from your graveyard to your hand.
{4}{U}: Level 3
At the beginning of combat on your turn, put three +1/+1 counters on target artifact you control. If it isn't a creature, it becomes a 0/0 Robot creature in addition to its other types.

## Shroofus Sproutsire
{2}{G} — Legendary Creature — Saproling — 1/1 — rare
Trample
Whenever a Saproling you control deals combat damage to a player, create that many 1/1 green Saproling creature tokens.

## Paraselene
{2}{W} — Sorcery — uncommon
Destroy all enchantments. You gain 1 life for each enchantment destroyed this way.

## Aether Web
{1}{G} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +1/+1, has reach, and can block creatures with shadow as though they didn't have shadow. (Creatures with reach can block creatures with flying.)

## Cryoclasm
{2}{R} — Sorcery — uncommon
Destroy target Plains or Island. Cryoclasm deals 3 damage to that land's controller.

## Daring Thunder-Thief
{3}{U} — Creature — Turtle Rogue — 4/4 — common
Flash
This creature enters tapped.

## Cranial Plating
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 for each artifact you control.
{B}{B}: Attach this Equipment to target creature you control.
Equip {1}

## Moonwing Moth
{1}{W}{W} — Creature — Insect — 2/1 — common
Flying
{W}: This creature gets +0/+1 until end of turn.

## Ferocification
{2}{R} — Enchantment — uncommon
At the beginning of combat on your turn, choose one —
• Target creature you control gets +2/+0 until end of turn.
• Target creature you control gains menace and haste until end of turn.

## Downdraft
{2}{G} — Enchantment — uncommon
{G}: Target creature loses flying until end of turn.
Sacrifice this enchantment: It deals 2 damage to each creature with flying.

## Charred Graverobber
{2}{B} — Creature — Skeleton Mercenary — 3/1 — rare
When this creature enters, return target outlaw card from your graveyard to your hand.
Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with a +1/+1 counter on it.

## Eventide's Shadow
{4}{B} — Sorcery — rare
Remove any number of counters from among permanents on the battlefield. You draw cards and lose life equal to the number of counters removed this way.

## Scout for Survivors
{2}{W} — Sorcery — uncommon
Return up to three target creature cards with total mana value 3 or less from your graveyard to the battlefield. Put a +1/+1 counter on each of them.

## Deadly Tempest
{4}{B}{B} — Sorcery — rare
Destroy all creatures. Each player loses life equal to the number of creatures they controlled that were destroyed this way.

## Poison the Blade
{1}{G} — Instant — common
Target creature gains deathtouch until end of turn.
Draw a card.

## Creeping Trailblazer
{R}{G} — Creature — Elemental — 2/2 — uncommon
Other Elementals you control get +1/+0.
{2}{R}{G}: This creature gets +1/+1 until end of turn for each Elemental you control.

## Rank and File
{2}{B}{B} — Creature — Zombie — 3/3 — uncommon
When this creature enters, green creatures get -1/-1 until end of turn.

## Wyleth, Soul of Steel
{1}{R}{W} — Legendary Creature — Human Warrior — 2/2 — mythic
Trample
Whenever Wyleth attacks, draw a card for each Aura and Equipment attached to it.

## Crag Puca
{U/R}{U/R}{U/R} — Creature — Shapeshifter — 2/4 — uncommon
{U/R}: Switch this creature's power and toughness until end of turn.

## Ajani's Response
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Destroy target creature.

## Spawning Kraken
{5}{U} — Creature — Kraken — 6/6 — rare
Whenever a Kraken, Leviathan, Octopus, or Serpent you control deals combat damage to a player, create a 9/9 blue Kraken creature token.

## Dawnfeather Eagle
{4}{W} — Creature — Bird — 3/3 — common
Flying
When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.

## Shriekhorn
{1} — Artifact — common
This artifact enters with three charge counters on it.
{T}, Remove a charge counter from this artifact: Target player mills two cards.

## Nylea's Emissary
{3}{G} — Enchantment Creature — Cat — 3/3 — uncommon
Bestow {5}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Trample
Enchanted creature gets +3/+3 and has trample.

## Metastatic Evangel
{1}{W} — Creature — Phyrexian Human Cleric — 3/1 — uncommon
Whenever another nontoken creature you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Outland Colossus
{3}{G}{G} — Creature — Giant — 6/6 — rare
Renown 6 (When this creature deals combat damage to a player, if it isn't renowned, put six +1/+1 counters on it and it becomes renowned.)
This creature can't be blocked by more than one creature.

## Triumphant Surge
{3}{W} — Instant — common
Destroy target creature with power 4 or greater. You gain 3 life.

## Grolnok, the Omnivore
{2}{G}{U} — Legendary Creature — Frog — 3/3 — rare
Whenever a Frog you control attacks, mill three cards.
Whenever a permanent card is put into your graveyard from your library, exile it with a croak counter on it.
You may play lands and cast spells from among cards you own in exile with croak counters on them.

## Rhystic Syphon
{3}{B}{B} — Sorcery — uncommon
Unless target player pays {3}, that player loses 5 life and you gain 5 life.

## Bronze Bombshell
{4} — Artifact Creature — Construct — 4/1 — rare
When a player other than this creature's owner controls it, that player sacrifices it. If the player does, this creature deals 7 damage to the player.

## Index
{U} — Sorcery — common
Look at the top five cards of your library, then put them back in any order.

## Throne of Eldraine
{5} — Legendary Artifact — rare
As Throne of Eldraine enters, choose a color.
{T}: Add four mana of the chosen color. Spend this mana only to cast monocolored spells of that color.
{3}, {T}: Draw two cards. Spend only mana of the chosen color to activate this ability.

## Neutralize
{1}{U}{U} — Instant — uncommon
Counter target spell.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Muerra, Trash Tactician
{1}{R}{G} — Legendary Creature — Raccoon Warrior — 2/4 — rare
At the beginning of your first main phase, add {R} or {G} for each Raccoon you control.
Whenever you expend 4, you gain 3 life. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
Whenever you expend 8, exile the top two cards of your library. Until the end of your next turn, you may play those cards.

## Into the Pit
{2}{B} — Enchantment — rare
You may look at the top card of your library any time.
You may cast spells from the top of your library by sacrificing a nonland permanent in addition to paying their other costs.

## Wormfang Crab
{3}{U} — Creature — Nightmare Crab — 3/6 — uncommon
This creature can't be blocked.
When this creature enters, an opponent chooses a permanent you control other than this creature and exiles it.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Dauntless Onslaught
{2}{W} — Instant — uncommon
Up to two target creatures each get +2/+2 until end of turn.

## Vial of Poison
{1} — Artifact — uncommon
{1}, Sacrifice this artifact: Target creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Consulate Crackdown
{3}{W}{W} — Enchantment — rare
When this enchantment enters, exile all artifacts your opponents control until this enchantment leaves the battlefield.

## Keepsake Gorgon
{3}{B}{B} — Creature — Gorgon — 2/5 — uncommon
Deathtouch
{5}{B}{B}: Monstrosity 1. (If this creature isn't monstrous, put a +1/+1 counter on it and it becomes monstrous.)
When this creature becomes monstrous, destroy target non-Gorgon creature an opponent controls.

## Ravenous Lindwurm
{4}{G}{G} — Creature — Wurm — 6/6 — common
When this creature enters, you gain 4 life.

## Tidal Force
{5}{U}{U}{U} — Creature — Elemental — 7/7 — rare
At the beginning of each upkeep, you may tap or untap target permanent.

## Karametra's Blessing
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's an enchanted creature or enchantment creature, it also gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

## Tundra Tank
{2}{B} — Artifact — Vehicle — 4/4 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
When this Vehicle enters, target creature you control gains indestructible until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Erg Raiders
{1}{B} — Creature — Human Warrior — 2/3 — common
At the beginning of your end step, if this creature didn't attack this turn, it deals 2 damage to you unless it came under your control this turn.

## Bloodtithe Harvester
{B}{R} — Creature — Vampire — 3/2 — uncommon
When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

## Commune with Nature
{G} — Sorcery — common
Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Mind Shatter
{X}{B}{B} — Sorcery — rare
Target player discards X cards at random.

## Dominating Vampire
{1}{R}{R} — Creature — Vampire — 3/3 — rare
When this creature enters, gain control of target creature with mana value less than or equal to the number of Vampires you control until end of turn. Untap that creature. It gains haste until end of turn.

## Seekers' Squire
{1}{B} — Creature — Human Scout — 1/2 — common
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Brotherhood Regalia
{2} — Artifact — Equipment — uncommon
Equipped creature has ward {2}, is an Assassin in addition to its other types, and can't be blocked.
Equip legendary creature {1}
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Beluna's Gatekeeper // Entry Denied
{5}{U} // {1}{U} — Creature — Giant Soldier // Sorcery — Adventure — 6/5 — common
// Return target creature you don't control with mana value 3 or less to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Squirming Emergence
{1}{B}{G} — Sorcery — rare
Fathomless descent — Return to the battlefield target nonland permanent card in your graveyard with mana value less than or equal to the number of permanent cards in your graveyard.

## Cloudspire Coordinator
{R}{W} — Creature — Human Pilot — 3/1 — uncommon
When this creature enters, scry 2.
{T}: Create X 1/1 colorless Pilot creature tokens, where X is the number of Mounts and/or Vehicles that entered the battlefield under your control this turn. The tokens have "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

## Oko's Hospitality
{3}{G}{U} — Instant — rare
Creatures you control have base power and toughness 3/3 until end of turn. You may search your library and/or graveyard for a card named Oko, the Trickster, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Nature's Chant
{1}{G/W} — Instant — common
Destroy target artifact or enchantment.

## Pestermite
{2}{U} — Creature — Faerie Rogue — 2/1 — common
Flash
Flying
When this creature enters, you may tap or untap target permanent.

## Lawless Broker
{2}{B} — Creature — Aetherborn Rogue — 3/2 — common
When this creature dies, put a +1/+1 counter on target creature you control.

## Divination
{2}{U} — Sorcery — common
Draw two cards.

## Howlgeist
{5}{G} — Creature — Spirit Wolf — 4/2 — uncommon
Creatures with power less than this creature's power can't block it.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Salvage Scuttler
{4}{U} — Creature — Crab — 4/4 — uncommon
Whenever this creature attacks, return an artifact you control to its owner's hand.

## Kinjalli's Caller
{W} — Creature — Human Cleric — 0/3 — common
Dinosaur spells you cast cost {1} less to cast.

## Kemba, Kha Enduring
{1}{W} — Legendary Creature — Cat Cleric — 2/2 — rare
Whenever Kemba or another Cat you control enters, attach up to one target Equipment you control to that creature.
Equipped creatures you control get +1/+1.
{3}{W}{W}: Create a 2/2 white Cat creature token.
