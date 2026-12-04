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

## Wall of Water
{1}{U}{U} — Creature — Wall — 0/5 — uncommon
Defender (This creature can't attack.)
{U}: This creature gets +1/+0 until end of turn.

## White Auracite
{2}{W}{W} — Artifact — common
When this artifact enters, exile target nonland permanent an opponent controls until this artifact leaves the battlefield.
{T}: Add {W}.

## Tajuru Beastmaster
{5}{G} — Creature — Elf Warrior Ally — 5/5 — common
Rally — Whenever this creature or another Ally you control enters, creatures you control get +1/+1 until end of turn.

## Vulshok Sorcerer
{1}{R}{R} — Creature — Human Shaman Sorcerer — 1/1 — common
Haste
{T}: This creature deals 1 damage to any target.

## Vicious Conquistador
{B} — Creature — Vampire Soldier — 1/2 — uncommon
Whenever this creature attacks, each opponent loses 1 life.

## Merry, Esquire of Rohan
{R}{W} — Legendary Creature — Halfling Knight — 2/2 — rare
Haste
Merry has first strike as long as it's equipped.
Whenever you attack with Merry and another legendary creature, draw a card.

## Oketra's Last Mercy
{1}{W}{W} — Sorcery — rare
Your life total becomes equal to your starting life total. Lands you control don't untap during your next untap step.

## Phyrexian Marauder
{X} — Artifact Creature — Phyrexian Construct — 0/0 — rare
This creature enters with X +1/+1 counters on it.
This creature can't block.
This creature can't attack unless you pay {1} for each +1/+1 counter on it.

## Scion Summoner
{2}{G} — Creature — Eldrazi Drone — 2/2 — common
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

## Siegehorn Ceratops
{G}{W} — Creature — Dinosaur — 2/2 — rare
Enrage — Whenever this creature is dealt damage, put two +1/+1 counters on it. (It must survive the damage to get the counters.)

## Synchronous Sliver
{4}{U} — Creature — Sliver — 3/3 — common
All Sliver creatures have vigilance.

## Enigma Sphinx
{4}{W}{U}{B} — Artifact Creature — Sphinx — 5/4 — rare
Flying
When this creature is put into your graveyard from the battlefield, put it into your library third from the top.
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Explorer's Scope
{1} — Artifact — Equipment — common
Whenever equipped creature attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## The Sixth Doctor
{4}{G}{U} — Legendary Creature — Time Lord Doctor — 3/3 — rare
Time Lord's Prerogative — Whenever you cast a historic spell, copy it, except the copy isn't legendary. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic. A copy of a permanent spell becomes a token.)

## Scheming Silvertongue // Sign in Blood
{1}{B} // {B}{B} — Creature — Vampire Warlock // Sorcery — 1/3 — rare
Flying, lifelink
At the beginning of your second main phase, if you gained 2 or more life this turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player draws two cards and loses 2 life.

## Crown of Suspicion
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/-1.
Sacrifice this Aura: Enchanted creature and other creatures that share a creature type with it get +2/-1 until end of turn.

## Resilient Roadrunner
{1}{R} — Creature — Bird — 2/2 — uncommon
Haste, protection from Coyotes
{3}: This creature can't be blocked this turn except by creatures with haste.

## Arcbound Condor
{2}{B}{B} — Artifact Creature — Bird — 0/0 — uncommon
Flying
Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
Whenever another artifact you control enters, target creature an opponent controls gets -1/-1 until end of turn.

## Kheru Spellsnatcher
{3}{U} — Creature — Snake Wizard — 3/3 — rare
Morph {4}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard. You may cast that card without paying its mana cost for as long as it remains exiled.

## Mogg Sentry
{R} — Creature — Goblin Warrior — 1/1 — rare
Whenever an opponent casts a spell, this creature gets +2/+2 until end of turn.

## Priest of Forgotten Gods
{1}{B} — Creature — Human Cleric — 1/2 — rare
{T}, Sacrifice two other creatures: Any number of target players each lose 2 life and sacrifice a creature of their choice. You add {B}{B} and draw a card. (Activate only as an instant.)

## Summon: Choco/Mog
{2}{W} — Enchantment Creature — Saga Bird Moogle — 3/3 — common
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III, IV — Stampede! — Other creatures you control get +1/+0 until end of turn.

## Frilled Deathspitter
{2}{R} — Creature — Dinosaur — 3/2 — common
Enrage — Whenever this creature is dealt damage, it deals 2 damage to target opponent or planeswalker.

## Seismic Assault
{R}{R}{R} — Enchantment — rare
Discard a land card: This enchantment deals 2 damage to any target.

## Gilded Lotus
{5} — Artifact — rare
{T}: Add three mana of any one color.

## Trade Caravan
{W} — Creature — Human Nomad — 1/1 — common
At the beginning of your upkeep, put a currency counter on this creature.
Remove two currency counters from this creature: Untap target basic land. Activate only during an opponent's upkeep.

## Lys Alana Dignitary
{1}{G} — Creature — Elf Advisor — 2/3 — uncommon
As an additional cost to cast this spell, behold an Elf or pay {2}. (To behold an Elf, choose an Elf you control or reveal an Elf card from your hand.)
{T}: Add {G}{G}. Activate only if there is an Elf card in your graveyard.

## Pharika's Spawn
{3}{B} — Creature — Gorgon — 3/4 — uncommon
Escape—{5}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with two +1/+1 counters on it. When it enters this way, each opponent sacrifices a non-Gorgon creature of their choice.

## Oath of Lieges
{1}{W} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player who controls more lands than they do and is their opponent. The first player may search their library for a basic land card, put that card onto the battlefield, then shuffle.

## Archon of Valor's Reach
{4}{G}{W} — Creature — Archon — 5/6 — rare
Flying, vigilance, trample
As this creature enters, choose artifact, enchantment, instant, sorcery, or planeswalker.
Players can't cast spells of the chosen type.

## Colossal Plow
{2} — Artifact — Vehicle — 6/3 — uncommon
Whenever this Vehicle attacks, add {W}{W}{W} and you gain 3 life. Until end of turn, you don't lose this mana as steps and phases end.
Crew 6 (Tap any number of creatures you control with total power 6 or more: This Vehicle becomes an artifact creature until end of turn.)

## Crystal Fragments // Summon: Alexander
{W} — Artifact — Equipment // Enchantment Creature — Saga Construct — uncommon
Equipped creature gets +1/+1.
{5}{W}{W}: Exile this Equipment, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery.
Equip {1} // (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Prevent all damage that would be dealt to creatures you control this turn.
III — Tap all creatures your opponents control.
Flying

## Decree of Pain
{6}{B}{B} — Sorcery — rare
Destroy all creatures. They can't be regenerated. Draw a card for each creature destroyed this way.
Cycling {3}{B}{B} ({3}{B}{B}, Discard this card: Draw a card.)
When you cycle this card, all creatures get -2/-2 until end of turn.

## Tumbleweed Rising
{1}{G} — Sorcery — common
Create an X/X green Elemental creature token, where X is the greatest power among creatures you control.
Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Rushwood Grove
(no cost) — Land — uncommon
This land enters tapped.
{T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {G} for each storage counter removed this way.

## Paradox Shaper // Omit Variables
{1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery — 1/3 — uncommon
At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
{2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

## Shuko
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0.
Equip {0} ({0}: Attach to target creature you control. Equip only as a sorcery.)

## Reveillark
{4}{W} — Creature — Elemental — 4/3 — rare
Flying
When this creature leaves the battlefield, return up to two target creature cards with power 2 or less from your graveyard to the battlefield.
Evoke {5}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Brainspoil
{3}{B}{B} — Sorcery — common
Destroy target creature that isn't enchanted. It can't be regenerated.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Archghoul of Thraben
{2}{B} — Creature — Zombie Cleric — 3/2 — uncommon
Whenever this creature or another Zombie you control dies, look at the top card of your library. If it's a Zombie card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

## Bayou Groff
{1}{G} — Creature — Plant Dog — 5/4 — common
As an additional cost to cast this spell, sacrifice a creature or pay {3}.

## Dragon Mantle
{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has "{R}: This creature gets +1/+0 until end of turn."

## Barrage Ogre
{3}{R}{R} — Creature — Ogre Warrior — 3/3 — uncommon
{T}, Sacrifice an artifact: This creature deals 2 damage to any target.

## Faramir, Field Commander
{3}{W} — Legendary Creature — Human Soldier — 3/3 — uncommon
At the beginning of your end step, if a creature died under your control this turn, draw a card.
Whenever the Ring tempts you, if you chose a creature other than Faramir as your Ring-bearer, create a 1/1 white Human Soldier creature token.

## Yavimaya Steelcrusher
{1}{R} — Creature — Ape Warrior — 2/2 — common
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
{1}, Sacrifice this creature: Destroy target artifact.

## Illusionary Servant
{1}{U}{U} — Creature — Illusion — 3/4 — common
Flying
When this creature becomes the target of a spell or ability, sacrifice it.

## Gathering of Darkness
{3}{B} — Sorcery — uncommon
Return up to one target creature card from your graveyard to your hand.
Amass Goblins 3. (Put three +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Queen's Agent
{5}{B} — Creature — Vampire Scout — 3/3 — common
Lifelink
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Gateway Shade
{2}{B} — Creature — Shade — 1/1 — uncommon
{B}: This creature gets +1/+1 until end of turn.
Tap an untapped Gate you control: This creature gets +2/+2 until end of turn.

## Exalted Angel
{4}{W}{W} — Creature — Angel — 4/5 — rare
Flying
Whenever this creature deals damage, you gain that much life.
Morph {2}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Keldon Mantle
{1}{R} — Enchantment — Aura — common
Enchant creature
{B}: Regenerate enchanted creature.
{R}: Enchanted creature gets +1/+0 until end of turn.
{G}: Enchanted creature gains trample until end of turn.

## Zero, Incorporeal Sensate
{1}{W/B}{W/B} — Legendary Artifact Creature — Medusan Scientist — 2/2 — uncommon
Lifelink
When Zero enters, look at target opponent's hand. You may exile a nonland card from it. For as long as that card remains exiled, its owner may play it. A spell cast this way costs {2} more to cast.

## Gloomshrieker
{1}{B}{G} — Enchantment Creature — Cat Beast — 2/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, return target permanent card from your graveyard to your hand.
If this creature would die, exile it instead.

## Snakeform
{2}{G/U} — Instant — common
Until end of turn, target creature loses all abilities and becomes a green Snake with base power and toughness 1/1.
Draw a card.

## Tocasia's Onulet
{5} — Artifact Creature — Construct — 4/4 — common
When this creature leaves the battlefield, you gain 2 life.
Unearth {3}{W} ({3}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Treacherous Blessing
{2}{B} — Enchantment — rare
When this enchantment enters, draw three cards.
Whenever you cast a spell, you lose 1 life.
When this enchantment becomes the target of a spell or ability, sacrifice it.

## Welcome to the Fold
{2}{U}{U} — Sorcery — rare
Madness {X}{U}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
Gain control of target creature if its toughness is 2 or less. If this spell's madness cost was paid, instead gain control of that creature if its toughness is X or less.

## Narcomoeba
{1}{U} — Creature — Illusion — 1/1 — rare
Flying
When this card is put into your graveyard from your library, you may put it onto the battlefield.

## Bovine Intervention
{1}{W} — Instant — uncommon
Destroy target artifact or creature. Its controller creates a 2/2 white Ox creature token.

## Reroute
{1}{R} — Instant — uncommon
Change the target of target activated ability with a single target. (Mana abilities can't be targeted.)
Draw a card.

## Reflective Golem
{3} — Artifact Creature — Golem — 2/3 — uncommon
Whenever you cast an instant or sorcery spell that targets only this creature, you may pay {2}. If you do, copy that spell. You may choose new targets for the copy.

## Valor of the Worthy
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
When enchanted creature leaves the battlefield, create a 1/1 white Spirit creature token with flying.

## Reach Through Mists
{U} — Instant — Arcane — common
Draw a card.

## Colfenor, the Last Yew
{3}{W}{B}{G} — Legendary Creature — Treefolk Shaman — 3/7 — rare
Reach, vigilance
Whenever Colfenor or another creature you control dies, return up to one other target creature card with lesser toughness from your graveyard to your hand.

## Impatience
{2}{R} — Enchantment — rare
At the beginning of each player's end step, if that player didn't cast a spell this turn, this enchantment deals 2 damage to that player.

## Phytoburst
{1}{G} — Sorcery — common
Target creature gets +5/+5 until end of turn.

## Outrage Shaman
{3}{R}{R} — Creature — Goblin Shaman — 2/2 — uncommon
Chroma — When this creature enters, it deals damage to target creature equal to the number of red mana symbols in the mana costs of permanents you control.

## Auriok Transfixer
{W} — Creature — Human Scout — 1/1 — common
{W}, {T}: Tap target artifact.

## Plague Mare
{1}{B}{B} — Creature — Nightmare Horse — 2/2 — uncommon
This creature can't be blocked by white creatures.
When this creature enters, creatures your opponents control get -1/-1 until end of turn.

## Canyon Vaulter
{1}{W} — Creature — Kor Pilot — 3/1 — uncommon
Whenever this creature saddles a Mount or crews a Vehicle during your main phase, that Mount or Vehicle gains flying until end of turn.

## Bonescythe Sliver
{3}{W} — Creature — Sliver — 2/2 — rare
Sliver creatures you control have double strike. (They deal both first-strike and regular combat damage.)

## Ondu Inversion // Ondu Skyruins
{6}{W}{W} — Sorcery // Land — rare
Destroy all nonland permanents. // This land enters tapped.
{T}: Add {W}.

## Molder Slug
{3}{G}{G} — Creature — Slug Beast — 4/6 — rare
At the beginning of each player's upkeep, that player sacrifices an artifact of their choice.

## Hidden Stockpile
{W}{B} — Enchantment — uncommon
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
{1}, Sacrifice a creature: Scry 1.

## Imagecrafter
{U} — Creature — Human Wizard — 1/1 — common
{T}: Choose a creature type other than Wall. Target creature becomes that type until end of turn.

## Star Athlete
{1}{R}{R} — Creature — Human Warrior — 3/2 — rare
Menace
Whenever this creature attacks, choose up to one target nonland permanent. Its controller may sacrifice it. If they don't, this creature deals 5 damage to that player.
Blitz {3}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Yarok, the Desecrated
{2}{B}{G}{U} — Legendary Creature — Elemental Horror — 3/5 — mythic
Deathtouch, lifelink
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Survivor's Med Kit
{1} — Artifact — uncommon
{1}, {T}: Choose one that hasn't been chosen —
• Stimpak — Draw a card.
• Fancy Lads Snack Cakes — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
• RadAway — Target player loses all rad counters. Sacrifice this artifact.

## Dragonlord's Servant
{1}{R} — Creature — Goblin Shaman — 1/3 — uncommon
Dragon spells you cast cost {1} less to cast.

## Drown in Ichor
{1}{B} — Sorcery — uncommon
Target creature gets -4/-4 until end of turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Cayth, Famed Mechanist
{1}{U}{R}{W} — Legendary Creature — Dwarf Artificer — 3/3 — mythic
Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
Other nontoken creatures you control have fabricate 1.
{2}, {T}: Choose one —
• Populate.
• Proliferate.

## Kami of Celebration
{4}{R} — Creature — Spirit — 3/3 — rare
Whenever a modified creature you control attacks, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)
Whenever you cast a spell from exile, put a +1/+1 counter on target creature you control.

## Magnetic Web
{2} — Artifact — rare
If a creature with a magnet counter on it attacks, all creatures with magnet counters on them attack if able.
Whenever a creature with a magnet counter on it attacks, all creatures with magnet counters on them block that creature this turn if able.
{1}, {T}: Put a magnet counter on target creature.

## Dai Li Censor
{1}{B} — Creature — Human Soldier Advisor — 2/1 — common
{1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Freya Crescent
{R} — Legendary Creature — Rat Knight — 1/1 — uncommon
Jump — During your turn, Freya Crescent has flying.
{T}: Add {R}. Spend this mana only to cast an Equipment spell or activate an equip ability.

## Pretender's Claim
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature becomes blocked, tap all lands defending player controls.

## Controlled Instincts
{U} — Enchantment — Aura — uncommon
Enchant red or green creature
Enchanted creature doesn't untap during its controller's untap step.

## Rude Awakening
{4}{G} — Sorcery — rare
Choose one —
• Untap all lands you control.
• Until end of turn, lands you control become 2/2 creatures that are still lands.
Entwine {2}{G} (Choose both if you pay the entwine cost.)

## Encounter the Unknown
{1}{R}{R} — Instant — rare
Choose one —
• Come in Peace — Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
• Shoot to Kill — Encounter the Unknown deals 2 damage to each creature and each player.

## Gerrard Capashen
{3}{W}{W} — Legendary Creature — Human Soldier — 3/4 — rare
At the beginning of your upkeep, you gain 1 life for each card in target opponent's hand.
{3}{W}: Tap target creature. Activate only if Gerrard Capashen is attacking.

## Azlask, the Swelling Scourge
{3} — Legendary Creature — Eldrazi — 2/2 — mythic
Whenever Azlask or another colorless creature you control dies, you get an experience counter.
{W}{U}{B}{R}{G}: Creatures you control get +X/+X until end of turn, where X is the number of experience counters you have. Scions and Spawns you control gain indestructible and annihilator 1 until end of turn.

## Thriving Rats
{1}{B} — Creature — Rat — 1/2 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Floodpits Drowner
{1}{U} — Creature — Merfolk — 2/1 — uncommon
Flash
Vigilance
When this creature enters, tap target creature an opponent controls and put a stun counter on it.
{1}{U}, {T}: Shuffle this creature and target creature with a stun counter on it into their owners' libraries.

## Roiling Horror
{3}{B}{B} — Creature — Horror — */* — rare
Roiling Horror's power and toughness are each equal to your life total minus the life total of an opponent with the most life.
Suspend X—{X}{B}{B}{B}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{B}{B}{B} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever a time counter is removed from this card while it's exiled, target player loses 1 life and you gain 1 life.

## Ruthless Radrat
{1}{B}{B} — Creature — Rat Mutant — 2/2 — uncommon
Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
Menace (This creature can't be blocked except by two or more creatures.)

## Witch's Web
{1}{G} — Instant — common
Target creature gets +3/+3 and gains reach until end of turn. Untap it.

## Discordant Dirge
{3}{B}{B} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{B}, Sacrifice this enchantment: Look at target opponent's hand and choose up to X cards from it, where X is the number of verse counters on this enchantment. That player discards those cards.

## Shaman of the Great Hunt
{3}{R} — Creature — Orc Shaman — 4/2 — mythic
Haste
Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on it.
Ferocious — {2}{G/U}{G/U}: Draw a card for each creature you control with power 4 or greater.

## Wand of Ith
{4} — Artifact — uncommon
{3}, {T}: Target player reveals a card at random from their hand. If it's a land card, that player discards it unless they pay 1 life. If it isn't a land card, the player discards it unless they pay life equal to its mana value. Activate only during your turn.

## Sands of Time
{4} — Artifact — rare
Each player skips their untap step.
At the beginning of each player's upkeep, that player simultaneously untaps each tapped artifact, creature, and land they control and taps each untapped artifact, creature, and land they control.

## Fblthp, the Lost
{1}{U} — Legendary Creature — Homunculus — 1/1 — rare
When Fblthp enters, draw a card. If it entered from your library or was cast from your library, draw two cards instead.
When Fblthp becomes the target of a spell, shuffle Fblthp into its owner's library.

## Yavimaya Granger
{2}{G} — Creature — Elf — 2/2 — common
Echo {2}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Dress Down
{1}{U} — Enchantment — rare
Flash
When this enchantment enters, draw a card.
Creatures lose all abilities.
At the beginning of the end step, sacrifice this enchantment.

## Clachan Festival
{2}{W} — Kindred Enchantment — Kithkin — uncommon
When this enchantment enters, create two 1/1 green and white Kithkin creature tokens.
{4}{W}: Create a 1/1 green and white Kithkin creature token.

## Tower Worker
{3} — Artifact Creature — Assembly-Worker — 1/3 — common
Reach
{T}: Add {C}. If you control creatures named Mine Worker and Power Plant Worker, add {C}{C}{C} instead.

## Dromar's Attendant
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}, Sacrifice this creature: Add {W}{U}{B}.

## Tragic Fall
{1}{B} — Instant — common
Target creature gets -3/-3 until end of turn.
Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

## Yuma, Proud Protector
{5}{R}{G}{W} — Legendary Creature — Human Ranger — 6/6 — mythic
This spell costs {1} less to cast for each land card in your graveyard.
Whenever Yuma enters or attacks, you may sacrifice a land. If you do, draw a card.
Whenever a Desert card is put into your graveyard from anywhere, create a 4/2 green Plant Warrior creature token with reach.

## Maximus, Knight Apparent
{3}{R} — Legendary Creature — Human Knight — 4/4 — mythic
Trample
When Maximus enters, you may search your library for an Equipment card with mana value 2, reveal it, put it into your hand, then shuffle.
{1}, Sacrifice an artifact: You get {E}{E} (two energy counters).

## Swirl the Mists
{2}{U}{U} — Enchantment — rare
As this enchantment enters, choose a color word.
All instances of color words in the text of spells and permanents are changed to the chosen color word.

## Namora, the Sea Queen
{2}{U} — Legendary Creature — Mutant Merfolk Hero — 2/3 — uncommon
Flying
Power-up — {5}{U}: Put a +1/+1 counter on Namora. Create two 1/1 blue Merfolk creature tokens. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Minotaur Sureshot
{2}{R} — Creature — Minotaur Archer — 2/3 — common
Reach (This creature can block creatures with flying.)
{1}{R}: This creature gets +1/+0 until end of turn.

## All-Fates Stalker
{3}{W} — Creature — Drix Assassin — 2/3 — uncommon
When this creature enters, exile up to one target non-Assassin creature until this creature leaves the battlefield.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Darksteel Brute
{2} — Artifact — uncommon
Indestructible (Damage and effects that say "destroy" don't destroy this artifact.)
{3}: This artifact becomes a 2/2 Beast artifact creature until end of turn.

## Angel of the Dire Hour
{5}{W}{W} — Creature — Angel — 5/4 — rare
Flash
Flying
When this creature enters, if you cast it from your hand, exile all attacking creatures.

## Centaur Glade
{3}{G}{G} — Enchantment — uncommon
{2}{G}{G}: Create a 3/3 green Centaur creature token.

## Gutsplitter Gang
{3}{B} — Creature — Goblin Berserker — 6/6 — uncommon
At the beginning of your first main phase, you may blight 2. If you don't, you lose 3 life. (To blight 2, put two -1/-1 counters on a creature you control.)

## Immobilizing Ink
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
Enchanted creature has "{1}, Discard a card: Untap this creature."

## Redirect
{U}{U} — Instant — rare
You may choose new targets for target spell.

## Wildwood Rebirth
{1}{G} — Instant — common
Return target creature card from your graveyard to your hand.

## Overwhelming Instinct
{2}{G} — Enchantment — uncommon
Whenever you attack with three or more creatures, draw a card.

## Blood Researcher
{1}{B}{G} — Creature — Vampire Druid — 2/2 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever you gain life, put a +1/+1 counter on this creature.

## Angelfire Ignition
{1}{R}{W} — Sorcery — rare
Put two +1/+1 counters on target creature. It gains vigilance, trample, lifelink, indestructible, and haste until end of turn.
Flashback {2}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Species 8472
{4}{G}{G} — Creature — Insect Beast — 7/5 — uncommon
Strange new worlds — When this creature enters, you gain life equal to the number of differently named lands you control.
This creature can't be blocked by artifact creatures.
This creature can't be the target of abilities from artifact sources your opponents control.

## Barreling Attack
{2}{R}{R} — Instant — rare
Target creature gains trample until end of turn. When that creature becomes blocked this turn, it gets +1/+1 until end of turn for each creature blocking it.

## Trueheart Twins
{4}{R} — Creature — Jackal Warrior — 4/4 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.)
Whenever you exert a creature, creatures you control get +1/+0 until end of turn.

## Belltoll Dragon
{5}{U} — Creature — Dragon — 3/3 — uncommon
Flying, hexproof
Megamorph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

## Orcish Settlers
{1}{R} — Creature — Orc — 1/1 — uncommon
{X}{X}{R}, {T}, Sacrifice this creature: Destroy X target lands.

## Flickering Hound
{3}{W} — Creature — Dog — 2/2 — rare
Whenever you cast a creature spell, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

## Yavimaya's Embrace
{5}{G}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
Enchanted creature gets +2/+2 and has trample.

## Extruder
{4} — Artifact Creature — Juggernaut — 4/3 — uncommon
Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
Sacrifice an artifact: Put a +1/+1 counter on target creature.

## Pestbrood Sloth
{3}{G} — Creature — Plant Sloth — 4/4 — uncommon
Reach
When this creature dies, create two 1/1 black and green Pest creature tokens with "Whenever this token attacks, you gain 1 life."

## One Dozen Eyes
{5}{G} — Sorcery — uncommon
Choose one —
• Create a 5/5 green Beast creature token.
• Create five 1/1 green Insect creature tokens.
Entwine {G}{G}{G} (Choose both if you pay the entwine cost.)

## Psychic Spiral
{4}{U} — Instant — uncommon
Shuffle all cards from your graveyard into your library. Target player mills that many cards.

## Coffin Purge
{B} — Instant — common
Exile target card from a graveyard.
Flashback {B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Starfall Invocation
{3}{W}{W} — Sorcery — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Destroy all creatures. If the gift was promised, return a creature card put into your graveyard this way to the battlefield under your control.

## Solemnity
{2}{W} — Enchantment — rare
Players can't get counters.
Counters can't be put on artifacts, creatures, enchantments, or lands.

## Miming Slime
{2}{G} — Sorcery — common
Create an X/X green Ooze creature token, where X is the greatest power among creatures you control.

## Childhood Horror
{3}{B} — Creature — Horror — 2/2 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and can't block.

## Sarkhan's Whelp
{2}{R} — Creature — Dragon — 2/2 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever you activate an ability of a Sarkhan planeswalker, this creature deals 1 damage to any target.

## Teferi's Time Twist
{1}{U} — Instant — common
Exile target permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step. If it enters as a creature, it enters with an additional +1/+1 counter on it.

## Implement of Examination
{3} — Artifact — common
{U}, Sacrifice this artifact: Draw a card.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Lunar Convocation
{W}{B} — Enchantment — rare
At the beginning of your end step, if you gained life this turn, each opponent loses 1 life.
At the beginning of your end step, if you gained and lost life this turn, create a 1/1 black Bat creature token with flying.
{1}{B}, Pay 2 life: Draw a card.

## Beacon Bolt
{1}{U}{R} — Sorcery — uncommon
Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Psychic Surgery
{1}{U} — Enchantment — rare
Whenever an opponent shuffles their library, you may look at the top two cards of that library. You may exile one of those cards. Then put the rest on top of that library in any order.

## Humiliate
{W}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. Put a +1/+1 counter on a creature you control.

## Icewind Elemental
{4}{U} — Creature — Elemental — 3/4 — common
Flying
When this creature enters, draw a card, then discard a card.

## Crossbow Ambush
{G} — Instant — common
Creatures you control gain reach until end of turn. (They can block creatures with flying.)

## You Cannot Pass!
{W} — Instant — uncommon
Destroy target creature that blocked or was blocked by a legendary creature this turn.

## Reminisce
{2}{U} — Sorcery — uncommon
Target player shuffles their graveyard into their library.

## Dwarven Blastminer
{1}{R} — Creature — Dwarf — 1/1 — uncommon
{2}{R}, {T}: Destroy target nonbasic land.
Morph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Daxos of Meletis
{1}{W}{U} — Legendary Creature — Human Soldier — 2/2 — rare
Daxos can't be blocked by creatures with power 3 or greater.
Whenever Daxos deals combat damage to a player, exile the top card of that player's library. You gain life equal to that card's mana value. Until end of turn, you may cast that card and you may spend mana as though it were mana of any color to cast that spell.

## Ram Through
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature you don't control. If the creature you control has trample, excess damage is dealt to that creature's controller instead.

## Syr Vondam, the Lucent
{2}{W}{B}{B} — Legendary Creature — Human Knight — 4/4 — uncommon
Deathtouch, lifelink
Whenever Syr Vondam enters or attacks, other creatures you control get +1/+0 and gain deathtouch until end of turn.

## Forum Necroscribe
{5}{B} — Creature — Troll Warlock — 5/4 — uncommon
Ward—Discard a card.
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, return target creature card from your graveyard to the battlefield.

## Ashenmoor Liege
{1}{B/R}{B/R}{B/R} — Creature — Elemental Knight — 4/1 — rare
Other black creatures you control get +1/+1.
Other red creatures you control get +1/+1.
Whenever this creature becomes the target of a spell or ability an opponent controls, that player loses 4 life.

## Collision Course
{1}{W} — Sorcery — common
Choose one —
• Collision Course deals X damage to target creature, where X is the number of permanents you control that are creatures and/or Vehicles.
• Destroy target artifact.

## Throttle
{4}{B} — Instant — common
Target creature gets -4/-4 until end of turn.

## Primo, the Unbounded
{X}{G}{G}{U} — Legendary Creature — Fractal Wolf — 0/0 — mythic
Trample
Primo enters with twice X +1/+1 counters on it.
Whenever one or more creatures you control with base power 0 deal combat damage to a player, create a 0/0 green and blue Fractal creature token. Put a number of +1/+1 counters on it equal to the damage dealt.

## Blood Age General
{1}{R} — Creature — Spirit Warrior — 2/2 — common
{T}: Attacking Spirits get +1/+0 until end of turn.

## Priest of Yawgmoth
{1}{B} — Creature — Phyrexian Human Cleric — 1/2 — common
{T}, Sacrifice an artifact: Add an amount of {B} equal to the sacrificed artifact's mana value.

## Redirect Lightning
{R} — Instant — Lesson — rare
As an additional cost to cast this spell, pay 5 life or pay {2}.
Change the target of target spell or ability with a single target.

## Needle Specter
{1}{B}{B} — Creature — Specter — 1/1 — rare
Flying
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever this creature deals combat damage to a player, that player discards that many cards.

## Sanwell, Avenger Ace
{1}{W} — Legendary Creature — Human Pilot — 3/1 — rare
As long as an artifact creature you control is attacking, prevent all damage that would be dealt to Sanwell.
Whenever Sanwell becomes tapped, exile the top six cards of your library. You may cast a Vehicle or artifact creature spell from among them. Then put the rest on the bottom of your library in a random order.

## Thunderous Wrath
{4}{R}{R} — Instant — common
Thunderous Wrath deals 5 damage to any target.
Miracle {R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Prophetic Flamespeaker
{1}{R}{R} — Creature — Human Shaman — 1/3 — mythic
Double strike, trample
Whenever this creature deals combat damage to a player, exile the top card of your library. You may play it this turn.

## Acidic Slime
{3}{G}{G} — Creature — Ooze — 2/2 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
When this creature enters, destroy target artifact, enchantment, or land.

## Eldrazi Mimic
{2} — Creature — Eldrazi — 2/1 — rare
Whenever another colorless creature you control enters, you may have this creature's base power and toughness become equal to that creature's power and toughness until end of turn.

## Old Thrush
{2} — Creature — Bird — 1/2 — common
Flying
When this creature enters, you gain 2 life. You may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Looter il-Kor
{1}{U} — Creature — Kor Rogue — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature deals damage to an opponent, draw a card, then discard a card.

## Exocrine
{X}{2}{R} — Creature — Tyranid — 2/2 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Bio-plasmic Barrage — When this creature enters, it deals X damage to each player and each other creature.

## Wrath of the Skies
{X}{W}{W} — Sorcery — rare
You get X {E} (energy counters), then you may pay any amount of {E}. Destroy each artifact, creature, and enchantment with mana value less than or equal to the amount of {E} paid this way.

## Dire Fleet Interloper
{3}{B} — Creature — Human Pirate — 2/2 — common
Menace
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Faerie Duelist
{1}{U} — Creature — Faerie Rogue — 1/2 — common
Flash
Flying
When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

## Sand Strangler
{3}{R} — Creature — Beast — 3/3 — uncommon
When this creature enters, if you control a Desert or there is a Desert card in your graveyard, you may have this creature deal 3 damage to target creature.

## Arms of Hadar
{3}{B} — Sorcery — common
Creatures target player controls get -2/-2 until end of turn.

## Tavern Scoundrel
{1}{R} — Creature — Human Rogue — 1/3 — common
Whenever you win a coin flip, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
{1}, {T}, Sacrifice another permanent: Flip a coin.

## Bast, Panther Goddess
{2}{G}{W} — Legendary Creature — Cat God — 4/4 — rare
Reach, trample, indestructible
Bast can't attack or block unless you control three or more creatures.
Whenever you attack, target attacking creature gets +X/+X until end of turn, where X is the number of creatures you control.

## Gnawing Crescendo
{2}{R} — Instant — common
Creatures you control get +2/+0 until end of turn. Whenever a nontoken creature you control dies this turn, create a 1/1 black Rat creature token with "This token can't block."

## Wishful Merfolk
{1}{U} — Creature — Merfolk — 3/2 — common
Defender
{1}{U}: This creature loses defender and becomes a Human until end of turn.

## Fateshaper Aspirant
{4}{W} — Creature — Rhino Cleric — 3/4 — common
When this creature enters, choose one —
• Return target legendary card from your graveyard to your hand.
• Put a +1/+1 counter on target creature. It gains vigilance and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Tempest Hart // Scan the Clouds
{3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure — 3/4 — uncommon
Trample
Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

## Pileated Provisioner
{4}{W} — Creature — Bird Scout — 3/4 — common
Flying
When this creature enters, put a +1/+1 counter on target creature you control without flying.

## Dream Cache
{2}{U} — Sorcery — common
Draw three cards, then put two cards from your hand both on top of your library or both on the bottom of your library.

## Sentinel of the Eternal Watch
{5}{W} — Creature — Giant Soldier — 4/6 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
At the beginning of combat on each opponent's turn, tap target creature that player controls.

## Innocuous Rat
{1}{B} — Creature — Rat — 1/1 — common
When this creature dies, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Spine of Ish Sah
{7} — Artifact — rare
When this artifact enters, destroy target permanent.
When this artifact is put into a graveyard from the battlefield, return it to its owner's hand.

## Vanquish the Horde
{6}{W}{W} — Sorcery — rare
This spell costs {1} less to cast for each creature on the battlefield.
Destroy all creatures.

## Burning Fields
{4}{R} — Sorcery — common
Burning Fields deals 5 damage to target opponent or planeswalker.

## Dragonsoul Knight
{2}{R} — Creature — Human Knight — 2/2 — common
First strike
{W}{U}{B}{R}{G}: Until end of turn, this creature becomes a Dragon, gets +5/+3, and gains flying and trample.

## Biomass Mutation
{X}{G/U}{G/U} — Instant — rare
Creatures you control have base power and toughness X/X until end of turn.

## Past in Flames
{3}{R} — Sorcery — mythic
Each instant and sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Surly Farrier
{1}{G} — Creature — Kithkin Citizen — 2/2 — common
{T}: Target creature you control gets +1/+1 and gains vigilance until end of turn. Activate only as a sorcery.

## Scent of Ivy
{G} — Instant — common
Reveal any number of green cards in your hand. Target creature gets +X/+X until end of turn, where X is the number of cards revealed this way.

## Shay Cormac
{W}{B} — Legendary Creature — Human Knight Rogue — 1/1 — uncommon
{1}: Permanents your opponents control lose hexproof, indestructible, protection, shroud, and ward until end of turn.
Whenever a creature an opponent controls becomes the target of a spell or ability you control, put a bounty counter on that creature.
Whenever a creature with a bounty counter on it dies, put two +1/+1 counters on Shay Cormac.

## Skyclave Squid
{1}{U} — Creature — Squid — 3/2 — common
Defender
Landfall — Whenever a land you control enters, this creature can attack this turn as though it didn't have defender.

## Silent Dart
{1} — Artifact — uncommon
{4}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

## Alms of the Vein
{2}{B} — Sorcery — common
Target opponent loses 3 life and you gain 3 life.
Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Whispersteel Dagger
{2}{B} — Artifact — Equipment — rare
Equipped creature gets +2/+0.
Whenever equipped creature deals combat damage to a player, you may cast a creature spell from that player's graveyard this turn, and you may spend mana as though it were mana of any color to cast that spell.
Equip {3}

## Woodland Mystic
{1}{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {G}.

## Kindred Judgment
{5}{W}{W} — Sorcery — rare
Choose a creature type. Destroy all creatures that aren't of the chosen type.

## Lurker
{2}{G} — Creature — Beast — 2/3 — rare
This creature can't be the target of spells unless it attacked or blocked this turn.

## Gelatinous Cube
{2}{B}{B} — Creature — Ooze — 4/3 — rare
Engulf — When this creature enters, exile target non-Ooze creature an opponent controls until this creature leaves the battlefield.
Dissolve — {X}{B}: Put target creature card with mana value X exiled with this creature into its owner's graveyard.

## Shard of the Void Dragon
{4}{B}{B}{B} — Creature — C'tan — 7/7 — rare
Flying
Spear of the Void Dragon — Whenever this creature attacks, each opponent sacrifices a nonland permanent of their choice.
Matter Absorption — Whenever an artifact is put into a graveyard from the battlefield or is put into exile from the battlefield, put two +1/+1 counters on this creature.

## Bounty of Skemfar
{2}{G} — Sorcery — uncommon
Reveal the top six cards of your library. You may put up to one land card from among them onto the battlefield tapped and up to one Elf card from among them into your hand. Put the rest on the bottom of your library in a random order.

## Cylian Sunsinger
{1}{G} — Creature — Elf Shaman — 2/2 — rare
{R}{G}{W}: This creature and each other creature with the same name as it get +3/+3 until end of turn.

## Pitiless Plunderer
{3}{B} — Creature — Human Pirate — 1/4 — uncommon
Whenever another creature you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Invincible Hymn
{6}{W}{W} — Sorcery — rare
Count the number of cards in your library. Your life total becomes that number.

## Wingspan Stride
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flying.
{2}{U}: Return this Aura to its owner's hand.

## Rotfeaster Maggot
{4}{B} — Creature — Insect — 3/5 — common
When this creature enters, exile target creature card from a graveyard. You gain life equal to that card's toughness.

## Needletooth Pack
{3}{G}{G} — Creature — Dinosaur — 4/5 — uncommon
Morbid — At the beginning of your end step, if a creature died this turn, put two +1/+1 counters on target creature you control.

## Haunting Figment
{1}{U} — Creature — Illusion — 2/1 — common
Vigilance
This creature can't be blocked as long as you've cast an instant or sorcery spell this turn.

## Roil Elemental
{3}{U}{U}{U} — Creature — Elemental — 3/2 — rare
Flying
Landfall — Whenever a land you control enters, you may gain control of target creature for as long as you control this creature.

## Tribute to the World Tree
{G}{G}{G} — Enchantment — rare
Whenever a creature you control enters, draw a card if its power is 3 or greater. Otherwise, put two +1/+1 counters on it.

## Bilbo, Luckwearer // Burglar's Plot
{1}{U} // {4}{U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure — 1/1 — uncommon
Bilbo can't be blocked.
Whenever Bilbo deals combat damage to a player, draw a card, then discard a card. // Exchange control of two target nonland permanents that share a card type. (Then exile this card. You may cast the creature later from exile.)

## Kathari Remnant
{2}{U}{B} — Creature — Bird Skeleton — 0/1 — uncommon
Flying
{B}: Regenerate this creature.
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Jhoira's Familiar
{4} — Artifact Creature — Bird — 2/2 — uncommon
Flying
Historic spells you cast cost {1} less to cast. (Artifacts, legendaries, and Sagas are historic.)

## Glyph of Life
{W} — Instant — common
Choose target Wall creature. Whenever that creature is dealt damage by an attacking creature this turn, you gain that much life.

## Timid Drake
{2}{U} — Creature — Drake — 3/3 — uncommon
Flying
When another creature enters, return this creature to its owner's hand.

## Tidus, Yuna's Guardian
{G}{W}{U} — Legendary Creature — Human Warrior — 3/3 — mythic
At the beginning of combat on your turn, you may move a counter from target creature you control onto a second target creature you control.
Cheer — Whenever one or more creatures you control with counters on them deal combat damage to a player, you may draw a card and proliferate. Do this only once each turn.

## Stir the Grave
{X}{B} — Sorcery — common
Return target creature card with mana value X or less from your graveyard to the battlefield.

## Teferi's Realm
{1}{U}{U} — World Enchantment — rare
At the beginning of each player's upkeep, that player chooses artifact, creature, land, or non-Aura enchantment. All nontoken permanents of that type phase out. (While they're phased out, they're treated as though they don't exist. Each one phases in before its controller untaps during their next untap step.)

## Fateful Handoff
{3}{B} — Sorcery — rare
Draw cards equal to the mana value of target artifact or creature you control. An opponent gains control of that permanent.

## Dimir Guildmage
{U/B}{U/B} — Creature — Human Wizard — 2/2 — uncommon
({U/B} can be paid with either {U} or {B}.)
{3}{U}: Target player draws a card. Activate only as a sorcery.
{3}{B}: Target player discards a card. Activate only as a sorcery.

## Spark Double
{3}{U} — Creature — Illusion — 0/0 — rare
You may have this creature enter as a copy of a creature or planeswalker you control, except it enters with an additional +1/+1 counter on it if it's a creature, it enters with an additional loyalty counter on it if it's a planeswalker, and it isn't legendary.

## Supreme Phantom
{1}{U} — Creature — Spirit — 1/3 — rare
Flying
Other Spirits you control get +1/+1.

## Dark Leo & Shredder
{W}{B} — Legendary Creature — Mutant Ninja Turtle Human — 1/3 — mythic
Sneak {W}{B}
Attacking Ninjas you control have deathtouch.
Whenever Dark Leo & Shredder deal combat damage to a player, create a 1/1 black Ninja creature token. Then if you control five or more Ninjas, that player loses half their life, rounded up.

## Blight Mamba
{1}{G} — Creature — Phyrexian Snake — 1/1 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{1}{G}: Regenerate this creature.

## Machinesmith Automaton
{2}{R} — Artifact Creature — Robot Villain — 2/2 — common
Trample
Whenever another artifact you control enters, put a +1/+1 counter on this creature.

## Gustcloak Harrier
{1}{W}{W} — Creature — Bird Soldier — 2/2 — common
Flying
Whenever this creature becomes blocked, you may untap it and remove it from combat.

## Deathreap Ritual
{2}{B}{G} — Enchantment — uncommon
Morbid — At the beginning of each end step, if a creature died this turn, you may draw a card.

## Floodgate
{3}{U} — Creature — Wall — 0/5 — uncommon
Defender
When this creature has flying, sacrifice it.
When this creature leaves the battlefield, it deals damage to each nonblue creature without flying equal to half the number of Islands you control, rounded down.

## Dub
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2, has first strike, and is a Knight in addition to its other types. (It deals combat damage before creatures without first strike.)

## Fog
{G} — Instant — common
Prevent all combat damage that would be dealt this turn.

## Lead Astray
{1}{W} — Instant — common
Tap up to two target creatures.

## Tackle Artist
{3}{R} — Creature — Orc Sorcerer — 4/3 — common
Trample
Opus — Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. If five or more mana was spent to cast that spell, put two +1/+1 counters on this creature instead.

## Monstrous Growth
{1}{G} — Sorcery — common
Target creature gets +4/+4 until end of turn.

## Keymaster Rogue
{3}{U} — Creature — Human Rogue — 3/2 — common
This creature can't be blocked.
When this creature enters, return a creature you control to its owner's hand.

## Oracle's Vault
{4} — Artifact — rare
{2}, {T}: Exile the top card of your library. Until end of turn, you may play that card. Put a brick counter on this artifact.
{T}: Exile the top card of your library. Until end of turn, you may play that card without paying its mana cost. Activate only if there are three or more brick counters on this artifact.

## Abigale, Poet Laureate // Heroic Stanza
{1}{W}{B} // {1}{W/B} — Legendary Creature — Bird Bard // Sorcery — 2/3 — uncommon
Flying
Whenever you cast a creature spell, Abigale becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature.

## Moria Scavenger
{1}{B}{R} — Creature — Orc Rogue — 1/4 — rare
Deathtouch, haste
{T}, Discard a card: Draw a card. If the discarded card was a creature card, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## See the Unwritten
{4}{G}{G} — Sorcery — mythic
Reveal the top eight cards of your library. You may put a creature card from among them onto the battlefield. Put the rest into your graveyard.
Ferocious — If you control a creature with power 4 or greater, you may put two creature cards onto the battlefield instead of one.

## Searing Wind
{8}{R} — Instant — rare
Searing Wind deals 10 damage to any target.

## Maralen, Fae Ascendant
{2}{B}{G}{U} — Legendary Creature — Elf Faerie Noble — 4/5 — rare
Flying
Whenever Maralen or another Elf or Faerie you control enters, exile the top two cards of target opponent's library.
Once each turn, you may cast a spell with mana value less than or equal to the number of Elves and Faeries you control from among cards exiled with Maralen this turn without paying its mana cost.

## Zephyr Boots
{1} — Artifact — Equipment — uncommon
Equipped creature has flying.
Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Devour in Shadow
{B}{B} — Instant — uncommon
Destroy target creature. It can't be regenerated. You lose life equal to that creature's toughness.

## Traxos, Scourge Eternal
{4} — Legendary Artifact Creature — Dragon Construct — 5/4 — uncommon
Trample
Traxos doesn't untap during your untap step.
Whenever you cast an artifact or creature spell, untap Traxos.

## Ordeal of Thassa
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
When you sacrifice this Aura, draw two cards.

## Seeds of Innocence
{1}{G}{G} — Sorcery — rare
Destroy all artifacts. They can't be regenerated. The controller of each of those artifacts gains life equal to its mana value.

## Merry, Warden of Isengard
{1}{G}{W} — Legendary Creature — Halfling Advisor — 1/4 — rare
Partner with Pippin, Warden of Isengard (When this creature enters, target player may put Pippin into their hand from their library, then shuffle.)
Whenever one or more artifacts you control enter, create a 1/1 white Soldier creature token with lifelink. This ability triggers only once each turn.

## Lurking Nightstalker
{B}{B} — Creature — Nightstalker — 1/1 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Vivien, Arkbow Ranger
{1}{G}{G}{G} — Legendary Planeswalker — Vivien — mythic
+1: Distribute two +1/+1 counters among up to two target creatures. They gain trample until end of turn.
−3: Target creature you control deals damage equal to its power to target creature or planeswalker.
−5: You may reveal a creature card you own from outside the game and put it into your hand.

## Wandering Graybeard
{3}{W}{W} — Creature — Giant Wizard — 4/4 — uncommon
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, you gain 4 life.

## Tom Paris, Risk-Taker
{4}{U}{R} — Legendary Creature — Human Pilot — 4/4 — rare
Seek out — Whenever you draw your second card each turn, creatures you control gain flying, double strike, vigilance, and haste until end of turn.

## Equilibrium
{1}{U}{U} — Enchantment — rare
Whenever you cast a creature spell, you may pay {1}. If you do, return target creature to its owner's hand.

## Cyclone Summoner
{5}{U}{U} — Creature — Giant Wizard — 7/7 — rare
When this creature enters, if you cast it from your hand, return all permanents to their owners' hands except for Giants, Wizards, and lands.

## Thryx, the Sudden Storm
{3}{U}{U} — Legendary Creature — Elemental Giant — 4/5 — rare
Flash (You may cast this spell any time you could cast an instant.)
Flying
Spells you cast with mana value 5 or greater cost {1} less to cast and can't be countered.

## Moldgraf Scavenger
{1}{G} — Creature — Fungus — 0/4 — common
Delirium — This creature gets +3/+0 as long as there are four or more card types among cards in your graveyard.

## Landscaper Colos
{5}{W} — Creature — Goat Beast — 4/6 — common
When this creature enters, put target card from an opponent's graveyard on the bottom of their library.
Basic landcycling {1}{W} ({1}{W}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Deadlock Trap
{3} — Artifact — rare
This artifact enters tapped.
When this artifact enters, you get {E}{E} (two energy counters).
{T}, Pay {E}: Tap target creature or planeswalker. Its activated abilities can't be activated this turn.

## Riveteers Decoy
{1}{G} — Creature — Human Warrior — 3/1 — uncommon
This creature must be blocked if able.
Blitz {3}{G} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Qasali Pridemage
{G}{W} — Creature — Cat Wizard — 2/2 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Destructive Force
{5}{R}{R} — Sorcery — rare
Each player sacrifices five lands of their choice. Destructive Force deals 5 damage to each creature.

## Skirk Prospector
{R} — Creature — Goblin — 1/1 — common
Sacrifice a Goblin: Add {R}.

## Bygone Marvels
{G}{G} — Sorcery — rare
Descend 8 — When you cast this spell, if there are eight or more permanent cards in your graveyard, copy this spell twice. You may choose new targets for the copies.
Return target permanent card from your graveyard to your hand. Exile Bygone Marvels.

## Scarscale Ritual
{1}{U/B} — Sorcery — common
As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
Draw two cards.

## Beast of Burden
{6} — Artifact Creature — Golem — */* — rare
Beast of Burden's power and toughness are each equal to the number of creatures on the battlefield.

## Heir of the Ancient Fang
{2}{G} — Creature — Snake Samurai — 2/3 — common
This creature enters with a +1/+1 counter on it if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

## Durable Handicraft
{1}{G} — Enchantment — uncommon
Whenever a creature you control enters, you may pay {1}. If you do, put a +1/+1 counter on that creature.
{5}{G}, Sacrifice this enchantment: Put a +1/+1 counter on each creature you control.

## Kyren Glider
{1}{R} — Creature — Goblin — 1/1 — common
Flying
This creature can't block.

## Trenching Steed
{3}{W} — Creature — Horse Rebel — 2/3 — common
Sacrifice a land: This creature gets +0/+3 until end of turn.

## Reckoner Bankbuster
{2} — Artifact — Vehicle — 4/4 — rare
This Vehicle enters with three charge counters on it.
{2}, {T}, Remove a charge counter from this Vehicle: Draw a card. Then if there are no charge counters on this Vehicle, create a Treasure token and a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
Crew 3

## Infuse with Vitality
{B}{G} — Instant — common
Until end of turn, target creature gains deathtouch and "When this creature dies, return it to the battlefield tapped under its owner's control."
You gain 2 life.

## Jungleborn Pioneer
{2}{G} — Creature — Merfolk Scout — 2/2 — common
When this creature enters, create a 1/1 blue Merfolk creature token with hexproof. (It can't be the target of spells or abilities your opponents control.)

## Songcrafter Mage
{G}{U}{R} — Creature — Human Bard — 3/2 — rare
Flash
When this creature enters, target instant or sorcery card in your graveyard gains harmonize until end of turn. Its harmonize cost is equal to its mana cost. (You may cast that card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile the spell.)

## Pallimud
{2}{R} — Creature — Beast — */3 — rare
As this creature enters, choose an opponent.
Pallimud's power is equal to the number of tapped lands the chosen player controls.

## Entrancing Melody
{X}{U}{U} — Sorcery — rare
Gain control of target creature with mana value X.

## Izzet Locket
{3} — Artifact — common
{T}: Add {U} or {R}.
{U/R}{U/R}{U/R}{U/R}, {T}, Sacrifice this artifact: Draw two cards.

## Chandra's Triumph
{1}{R} — Instant — uncommon
Chandra's Triumph deals 3 damage to target creature or planeswalker an opponent controls. Chandra's Triumph deals 5 damage instead if you control a Chandra planeswalker.

## The Queen of Dale
{1}{W} — Legendary Creature — Human Noble — 2/1 — mythic
Whenever an opponent casts their first noncreature spell each turn, you recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## The Witch's Vanity
{1}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target creature an opponent controls with mana value 2 or less.
II — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
III — Create a Wicked Role token attached to target creature you control.

## Lord of the Forsaken
{4}{B}{B} — Creature — Demon — 6/6 — mythic
Flying, trample
{B}, Sacrifice another creature: Target player mills three cards.
Pay 1 life: Add {C}. Spend this mana only to cast a spell from your graveyard.

## Horror of Horrors
{3}{B}{B} — Enchantment — uncommon
Sacrifice a Swamp: Regenerate target black creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Containment Construct
{2} — Artifact Creature — Construct — 2/1 — uncommon
Whenever you discard a card, you may exile that card from your graveyard. If you do, you may play that card this turn.

## Fabricate
{2}{U} — Sorcery — uncommon
Search your library for an artifact card, reveal it, put it into your hand, then shuffle.

## See Beyond
{1}{U} — Sorcery — common
Draw two cards, then shuffle a card from your hand into your library.

## Redrock Sentinel
{3} — Artifact Creature — Golem — 2/4 — uncommon
Defender
{2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Honden of Infinite Rage
{2}{R} — Legendary Enchantment — Shrine — uncommon
At the beginning of your upkeep, Honden of Infinite Rage deals damage to any target equal to the number of Shrines you control.

## Abolish
{1}{W}{W} — Instant — uncommon
You may discard a Plains card rather than pay this spell's mana cost.
Destroy target artifact or enchantment.

## Increasing Ambition
{4}{B} — Sorcery — rare
Search your library for a card and put that card into your hand. If this spell was cast from a graveyard, instead search your library for two cards and put those cards into your hand. Then shuffle.
Flashback {7}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Urabrask's Forge
{2}{R} — Artifact — rare
At the beginning of combat on your turn, put an oil counter on this artifact, then create an X/1 red Phyrexian Horror creature token with trample and haste, where X is the number of oil counters on this artifact. Sacrifice that token at the beginning of the next end step.

## Nyx Infusion
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 as long as it's an enchantment. Otherwise, it gets -2/-2.

## Atarka, World Render
{5}{R}{G} — Legendary Creature — Dragon — 6/4 — rare
Flying, trample
Whenever a Dragon you control attacks, it gains double strike until end of turn.

## Pulmonic Sliver
{3}{W}{W} — Creature — Sliver — 3/3 — rare
All Sliver creatures have flying.
All Slivers have "If this permanent would be put into a graveyard, you may put it on top of its owner's library instead."

## Spirit Summoning
{1}{R/W}{R/W} — Sorcery — Lesson — common
Create a 3/2 red and white Spirit creature token.

## Dega Sanctuary
{2}{W} — Enchantment — uncommon
At the beginning of your upkeep, if you control a black or red permanent, you gain 2 life. If you control a black permanent and a red permanent, you gain 4 life instead.

## Skyclave Relic
{3} — Artifact — rare
Kicker {3}
Indestructible
When this artifact enters, if it was kicked, create two tapped tokens that are copies of this artifact.
{T}: Add one mana of any color.

## Sphinx's Herald
{U} — Artifact Creature — Vedalken Wizard — 1/1 — uncommon
{2}{U}, {T}, Sacrifice a white creature, a blue creature, and a black creature: Search your library for a card named Sphinx Sovereign, put it onto the battlefield, then shuffle.

## Hellkite Igniter
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying, haste
{1}{R}: This creature gets +X/+0 until end of turn, where X is the number of artifacts you control.

## Nature's Embrace
{2}{G} — Enchantment — Aura — common
Enchant creature or land
As long as enchanted permanent is a creature, it gets +2/+2.
As long as enchanted permanent is a land, it has "{T}: Add two mana of any one color."
