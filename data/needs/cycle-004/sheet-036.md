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

## Kynaios and Tiro of Meletis
{R}{G}{W}{U} — Legendary Creature — Human Soldier — 2/8 — mythic
At the beginning of your end step, draw a card. Each player may put a land card from their hand onto the battlefield, then each opponent who didn't draws a card.

## Faith's Shield
{W} — Instant — uncommon
Target permanent you control gains protection from the color of your choice until end of turn.
Fateful hour — If you have 5 or less life, instead you and each permanent you control gain protection from the color of your choice until end of turn.

## Hotheaded Giant
{3}{R} — Creature — Giant Warrior — 4/4 — common
Haste
This creature enters with two -1/-1 counters on it unless you've cast another red spell this turn.

## Mayael's Aria
{R}{G}{W} — Enchantment — rare
At the beginning of your upkeep, put a +1/+1 counter on each creature you control if you control a creature with power 5 or greater. Then you gain 10 life if you control a creature with power 10 or greater. Then you win the game if you control a creature with power 20 or greater.

## Take Up Arms
{4}{W} — Instant — uncommon
Create three 1/1 white Warrior creature tokens.

## Corrupted Shapeshifter
{3}{U} — Creature — Eldrazi Shapeshifter — */* — common
Devoid (This card has no color.)
As this creature enters, it becomes your choice of a 3/3 creature with flying, a 2/5 creature with vigilance, or a 0/12 creature with defender.

## Jace's Mindseeker
{4}{U}{U} — Creature — Fish Illusion — 4/4 — rare
Flying
When this creature enters, target opponent mills five cards. You may cast an instant or sorcery spell from among them without paying its mana cost.

## Dynacharge
{R} — Instant — common
Target creature you control gets +2/+0 until end of turn.
Overload {2}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Savage Ventmaw
{4}{R}{G} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever this creature attacks, add {R}{R}{R}{G}{G}{G}. Until end of turn, you don't lose this mana as steps and phases end.

## Sporocyst
{X}{X}{G} — Creature — Tyranid — 0/0 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Defender
Spore Chimney — When this creature enters, search your library for up to X basic land cards, put them onto the battlefield tapped, then shuffle.

## Clear a Path
{R} — Sorcery — common
Destroy target creature with defender.

## Omnath, Locus of All
{W}{U}{B/P}{R}{G} — Legendary Creature — Phyrexian Elemental — 4/4 — rare
If you would lose unspent mana, that mana becomes black instead.
At the beginning of your first main phase, look at the top card of your library. You may reveal that card if it has three or more colored mana symbols in its mana cost. If you do, add three mana in any combination of its colors and put it into your hand. If you don't reveal it, put it into your hand.

## Deadly Derision
{2}{B}{B} — Instant — common
Destroy target creature or planeswalker. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Meloku the Clouded Mirror
{4}{U} — Legendary Creature — Moonfolk Wizard — 2/4 — rare
Flying
{1}, Return a land you control to its owner's hand: Create a 1/1 blue Illusion creature token with flying.

## Hawkeye, Avenging Archer
{2}{U}{R} — Legendary Creature — Human Archer Hero — 3/4 — rare
Reach
Whenever a creature an opponent controls dies, if Hawkeye dealt damage to it this turn, draw a card.
{T}: Hawkeye deals 1 damage to any target.

## Discover the Impossible
{2}{U} — Instant — uncommon
Look at the top five cards of your library. Exile one of them face down and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost if it's an instant spell with mana value 2 or less. If you don't, put that card into your hand.

## Coveted Falcon
{1}{U}{U} — Artifact Creature — Bird — 1/4 — rare
Flying
Whenever this creature attacks, gain control of target permanent you own but don't control.
Disguise {1}{U}
When this creature is turned face up, target opponent gains control of any number of target permanents you control. Draw a card for each one they gained control of this way.

## Wanderwine Distracter
{3}{U} — Creature — Merfolk Wizard — 4/3 — common
Whenever this creature becomes tapped, target creature an opponent controls gets -3/-0 until end of turn.

## Shalai's Acolyte
{4}{W} — Creature — Angel — 3/4 — uncommon
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
Flying
If this creature was kicked, it enters with two +1/+1 counters on it.

## Giant's Skewer
{1}{B} — Artifact — Equipment — common
Equipped creature gets +2/+1.
Whenever equipped creature deals combat damage to a creature, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Pressure Point
{1}{W} — Instant — common
Tap target creature.
Draw a card.

## Electrostatic Infantry
{1}{R} — Creature — Dwarf Wizard — 1/2 — uncommon
Trample
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature.

## Golbez, Crystal Collector
{U}{B} — Legendary Creature — Human Wizard — 1/4 — rare
Whenever an artifact you control enters, surveil 1.
At the beginning of your end step, if you control four or more artifacts, return target creature card from your graveyard to your hand. Then if you control eight or more artifacts, each opponent loses life equal to that card's power.

## Mnemonic Sphere
{1}{U} — Artifact — common
{1}{U}, Sacrifice this artifact: Draw two cards.
Channel — {U}, Discard this card: Draw a card.

## Saint Traft and Rem Karolus
{U}{R}{W} — Legendary Creature — Spirit Human — 3/4 — mythic
Whenever Saint Traft and Rem Karolus becomes tapped, create a 1/1 red Human creature token if this is the first time this ability has resolved this turn. If it's the second time, create a 1/1 blue Spirit creature token with flying. If it's the third time, create a 4/4 white Angel creature token with flying.
Whenever you cast a spell that has convoke, untap Saint Traft and Rem Karolus.

## Dream Thrush
{1}{U} — Creature — Bird — 1/1 — common
Flying
{T}: Target land becomes the basic land type of your choice until end of turn.

## Sheltering Word
{1}{G} — Instant — common
Target creature you control gains hexproof until end of turn. You gain life equal to that creature's toughness. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Burning Inquiry
{R} — Sorcery — common
Each player draws three cards, then discards three cards at random.

## Leitmotif Composer
{2}{U} — Creature — Human Bard — 2/2 — rare
Whenever this creature deals combat damage to a player, draw a card.
Whenever you cast an instant or sorcery spell with mana value 5 or greater, create a token that's a copy of this creature.
{2}{U}: Creatures named Leitmotif Composer can't be blocked this turn.

## Master Symmetrist
{2}{G}{G} — Creature — Rhino Druid — 4/4 — uncommon
Reach
Whenever a creature you control with power equal to its toughness attacks, it gains trample until end of turn.

## Squad Rallier
{3}{W} — Creature — Human Scout — 3/4 — common
{2}{W}: Look at the top four cards of your library. You may reveal a creature card with power 2 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Twinning Staff
{3} — Artifact — rare
If you would copy a spell one or more times, instead copy it that many times plus an additional time. You may choose new targets for the additional copy.
{7}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## War Historian
{2}{G} — Creature — Human Monk — 3/3 — common
Reach
This creature has indestructible as long as it attacked a battle this turn.

## Dragonrage
{2}{R} — Instant — uncommon
Add {R} for each attacking creature you control. Until end of turn, attacking creatures you control gain "{R}: This creature gets +1/+0 until end of turn."

## Warden of the Chained
{1}{R}{G} — Creature — Minotaur Warrior — 4/4 — uncommon
Trample
This creature can't attack unless you control another creature with power 4 or greater.

## Trepanation Blade
{3} — Artifact — Equipment — uncommon
Whenever equipped creature attacks, defending player reveals cards from the top of their library until they reveal a land card. The creature gets +1/+0 until end of turn for each card revealed this way. That player puts the revealed cards into their graveyard.
Equip {2}

## Plague Spores
{4}{B}{R} — Sorcery — common
Destroy target nonblack creature and target land. They can't be regenerated.

## Fell Shepherd
{5}{B}{B} — Creature — Avatar — 8/6 — rare
Whenever this creature deals combat damage to a player, you may return to your hand all creature cards that were put into your graveyard from the battlefield this turn.
{B}, Sacrifice another creature: Target creature gets -2/-2 until end of turn.

## Shadowmage Infiltrator
{1}{U}{B} — Creature — Human Wizard — 1/3 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature deals combat damage to a player, you may draw a card.

## Ulamog's Nullifier
{2}{U}{B} — Creature — Eldrazi Processor — 2/3 — uncommon
Devoid (This card has no color.)
Flash
Flying
When this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, counter target spell.

## Loyal Gryff
{2}{W} — Creature — Hippogriff — 2/2 — uncommon
Flash
Flying
When this creature enters, you may return another creature you control to its owner's hand.

## Skullcap Snail
{1}{B} — Creature — Fungus Snail — 1/1 — common
When this creature enters, target opponent exiles a card from their hand.

## Rapacious One
{5}{R} — Creature — Eldrazi Drone — 5/4 — common
Trample
Whenever this creature deals combat damage to a player, create that many 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Skybind
{3}{W}{W} — Enchantment — rare
Constellation — Whenever this enchantment or another enchantment you control enters, exile target nonenchantment permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Vendilion Clique
{1}{U}{U} — Legendary Creature — Faerie Wizard — 3/1 — mythic
Flash
Flying
When Vendilion Clique enters, look at target player's hand. You may choose a nonland card from it. If you do, that player reveals the chosen card, puts it on the bottom of their library, then draws a card.

## Baithook Angler // Hook-Haunt Drifter
{1}{U} — Creature — Human Peasant // Creature — Spirit — 2/1 — common
Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
If Hook-Haunt Drifter would be put into a graveyard from anywhere, exile it instead.

## Strength of Unity
{3}{W} — Enchantment — Aura — common
Enchant creature
Domain — Enchanted creature gets +1/+1 for each basic land type among lands you control.

## Winter Soldier, Icy Assassin
{W}{B} — Legendary Creature — Human Assassin Villain — 2/2 — rare
Vigilance, menace
Winter Soldier gets +2/+0 for each Equipment attached to him.
{3}{W}{B}: Return this card from your graveyard to the battlefield with a finality counter on him. Then you may attach an Equipment you control to him. (If a creature with a finality counter on it would die, exile it instead.)

## Rancor
{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+0 and has trample.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Call the Scions
{2}{G} — Sorcery — common
Devoid (This card has no color.)
Create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

## Mangara's Tome
{5} — Artifact — Book — rare
When this artifact enters, search your library for five cards, exile them in a face-down pile, and shuffle that pile. Then shuffle your library.
{2}: The next time you would draw a card this turn, instead put the top card of the exiled pile into its owner's hand.

## Haze of Rage
{1}{R} — Sorcery — uncommon
Buyback {2} (You may pay an additional {2} as you cast this spell. If you do, put this card into your hand as it resolves.)
Creatures you control get +1/+0 until end of turn.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Dispeller's Capsule
{W} — Artifact — common
{2}{W}, {T}, Sacrifice this artifact: Destroy target artifact or enchantment.

## Titan Forge
{3} — Artifact — rare
{3}, {T}: Put a charge counter on this artifact.
{T}, Remove three charge counters from this artifact: Create a 9/9 colorless Golem artifact creature token.

## Briarbridge Patrol
{3}{G} — Creature — Human Warrior — 3/3 — uncommon
Whenever this creature deals damage to one or more creatures, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
At the beginning of each end step, if you sacrificed three or more Clues this turn, you may put a creature card from your hand onto the battlefield.

## Feasting Troll King
{2}{G}{G}{G}{G} — Creature — Troll Noble — 7/6 — rare
Vigilance, trample
When this creature enters, if you cast it from your hand, create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Sacrifice three Foods: Return this card from your graveyard to the battlefield. Activate only during your turn.

## Searing Rays
{2}{R} — Sorcery — uncommon
Choose a color. Searing Rays deals damage to each player equal to the number of creatures of that color that player controls.

## Skyrider Elf
{X}{G}{U} — Creature — Elf Warrior Ally — 0/0 — uncommon
Flying
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

## Primal Forcemage
{2}{G} — Creature — Elf Shaman — 2/2 — uncommon
Whenever another creature you control enters, that creature gets +3/+3 until end of turn.

## Sawblade Slinger
{3}{G} — Creature — Human Archer — 4/3 — uncommon
When this creature enters, choose up to one —
• Destroy target artifact an opponent controls.
• This creature fights target Zombie an opponent controls.

## Ondu Giant
{3}{G} — Creature — Giant Druid — 2/4 — common
When this creature enters, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## True Polymorph
{4}{U}{U} — Instant — rare
Target artifact or creature becomes a copy of another target artifact or creature.

## Omnipresent Impostor
{2} — Basic Creature — Shapeshifter — 2/1 — rare
Changeling
Omnipresent Impostor has all card names.
As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

## Suit Up
{2}{U} — Instant — common
Until end of turn, target creature or Vehicle becomes an artifact creature with base power and toughness 4/5.
Draw a card.

## Arcbound Slith
{2} — Artifact Creature — Slith — 0/0 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## The Wise Mothman
{1}{B}{G}{U} — Legendary Creature — Insect Mutant — 3/3 — mythic
Flying
Whenever The Wise Mothman enters or attacks, each player gets a rad counter.
Whenever one or more nonland cards are milled, put a +1/+1 counter on each of up to X target creatures, where X is the number of nonland cards milled this way.

## Oyobi, Who Split the Heavens
{6}{W} — Legendary Creature — Spirit — 3/6 — rare
Flying
Whenever you cast a Spirit or Arcane spell, create a 3/3 white Spirit creature token with flying.

## Howlpack Wolf
{2}{R} — Creature — Wolf — 3/3 — common
This creature can't block unless you control another Wolf or Werewolf.

## Amateur Hero
{2}{W} — Creature — Human Hero — 3/3 — common
When this creature enters, you gain 2 life.

## Azimaet Drake
{2}{U} — Creature — Drake — 1/3 — common
Flying
{U}: This creature gets +1/+0 until end of turn. Activate only once each turn.

## Corrupted Conviction
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Treasury Thrull
{4}{W}{B} — Creature — Thrull — 4/4 — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Whenever this creature attacks, you may return target artifact, creature, or enchantment card from your graveyard to your hand.

## Valentin, Dean of the Vein // Lisette, Dean of the Root
{B} — Legendary Creature — Vampire Warlock // Legendary Creature — Human Druid — 1/1 — rare
Menace, lifelink
If a nontoken creature an opponent controls would die, exile it instead. When you do, you may pay {2}. If you do, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life." // Whenever you gain life, you may pay {1}. If you do, put a +1/+1 counter on each creature you control and those creatures gain trample until end of turn.

## Triumph of Gerrard
{1}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Put a +1/+1 counter on target creature you control with the greatest power.
III — Target creature you control with the greatest power gains flying, first strike, and lifelink until end of turn.

## Froghemoth
{3}{G}{G} — Creature — Frog Horror — 4/4 — rare
Trample, haste
Whenever this creature deals combat damage to a player, exile up to that many target cards from their graveyard. Put a +1/+1 counter on this creature for each creature card exiled this way. You gain 1 life for each noncreature card exiled this way.

## Aven Wind Mage
{2}{U} — Creature — Bird Wizard — 2/2 — common
Flying
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.

## Cabaretti Charm
{R}{G}{W} — Instant — uncommon
Choose one —
• Cabaretti Charm deals damage equal to the number of creatures you control to target creature or planeswalker.
• Creatures you control get +1/+1 and gain trample until end of turn.
• Create two 1/1 green and white Citizen creature tokens.

## Mizzium Transreliquat
{3} — Artifact — rare
{3}: This artifact becomes a copy of target artifact until end of turn.
{1}{U}{R}: This artifact becomes a copy of target artifact, except it has this ability.

## Whirlpool Whelm
{1}{U} — Instant — common
Clash with an opponent, then return target creature to its owner's hand. If you win, you may put that creature on top of its owner's library instead. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Deputy of Detention
{1}{W}{U} — Creature — Vedalken Wizard — 1/3 — rare
When this creature enters, exile target nonland permanent an opponent controls and all other nonland permanents that player controls with the same name as that permanent until this creature leaves the battlefield.

## Knight Watch
{4}{W} — Sorcery — common
Create two 2/2 white Knight creature tokens with vigilance.

## Selesnya Evangel
{G}{W} — Creature — Elf Shaman — 1/2 — uncommon
{1}, {T}, Tap an untapped creature you control: Create a 1/1 green Saproling creature token.

## I.K.S. Negh'Var, Imperial Flagship
{3} — Legendary Artifact — Spacecraft — 6/6 — rare
Klingons and Warriors you control have vigilance.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
10+ | Flying, vigilance

## Minwu, White Mage
{3}{W}{W} — Legendary Creature — Human Cleric — 3/3 — rare
Vigilance, lifelink
Whenever you gain life, put a +1/+1 counter on each Cleric you control.

## Goblin Fire Fiend
{3}{R} — Creature — Goblin Berserker — 1/1 — common
Haste
This creature must be blocked if able.
{R}: This creature gets +1/+0 until end of turn.

## Stockman, Mad Fly-entist
{4}{U} — Legendary Creature — Insect Mutant Scientist — 3/4 — common
Flying
When Stockman enters, draw a card, then discard a card.
Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

## Truck Toss
{2}{R}{R} — Instant — uncommon
This spell costs {2} less to cast if you control a Vehicle.
Truck Toss deals 4 damage to any target.

## Book Burning
{1}{R} — Sorcery — common
Any player may have Book Burning deal 6 damage to them. If no one does, target player mills six cards.

## Orbweaver Kumo
{4}{G}{G} — Creature — Spirit — 3/4 — uncommon
Reach (This creature can block creatures with flying.)
Whenever you cast a Spirit or Arcane spell, this creature gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)

## Relentless Rats
{1}{B}{B} — Creature — Rat — 2/2 — common
This creature gets +1/+1 for each other creature on the battlefield named Relentless Rats.
A deck can have any number of cards named Relentless Rats.

## Bhaal's Invoker
{2}{R} — Creature — Dragon Shaman — 4/2 — common
Scorching Ray — {8}: This creature deals 4 damage to each opponent.

## Gonti, Lord of Luxury
{2}{B}{B} — Legendary Creature — Aetherborn Rogue — 2/3 — rare
Deathtouch
When Gonti enters, look at the top four cards of target opponent's library, exile one of them face down, then put the rest on the bottom of that library in a random order. You may cast that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.

## Elvish Bard
{3}{G}{G} — Creature — Elf Shaman Bard — 2/4 — uncommon
All creatures able to block this creature do so.

## Rakshasa Gravecaller
{4}{B} — Creature — Demon — 3/6 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, create two 2/2 black Zombie creature tokens.

## Tempered Veteran
{1}{W} — Creature — Human Knight — 1/2 — uncommon
{W}, {T}: Put a +1/+1 counter on target creature with a +1/+1 counter on it.
{4}{W}{W}, {T}: Put a +1/+1 counter on target creature.

## Put Away
{2}{U}{U} — Instant — common
Counter target spell. You may shuffle up to one target card from your graveyard into your library.

## Sunder from Within
{2}{R}{R} — Sorcery — Arcane — uncommon
Destroy target artifact or land.

## Assault Suit
{4} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2, has haste, can't attack you or planeswalkers you control, and can't be sacrificed.
At the beginning of each opponent's upkeep, you may have that player gain control of equipped creature until end of turn. If you do, untap it.
Equip {3}

## Retribution of the Meek
{2}{W} — Sorcery — rare
Destroy all creatures with power 4 or greater. They can't be regenerated.

## Duelist of Deep Faith
{1}{W} — Creature — Phyrexian Soldier — 2/2 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
During your turn, this creature has first strike.

## Call the Cavalry
{3}{W} — Sorcery — common
Create two 2/2 white Knight creature tokens with vigilance.

## Skarrgan Skybreaker
{4}{R}{R}{G} — Creature — Giant Shaman — 3/3 — uncommon
Bloodthirst 3 (If an opponent was dealt damage this turn, this creature enters with three +1/+1 counters on it.)
{1}, Sacrifice this creature: It deals damage equal to its power to any target.

## Conjurer's Mantle
{1}{W} — Artifact — Equipment — rare
Equipped creature gets +1/+1 and has vigilance.
Whenever equipped creature attacks, look at the top six cards of your library. You may reveal a card that shares a creature type with that creature from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Equip {1}

## Force Away
{1}{U} — Instant — common
Return target creature to its owner's hand.
Ferocious — If you control a creature with power 4 or greater, you may draw a card. If you do, discard a card.

## Ballista Squad
{3}{W} — Creature — Human Rebel — 2/2 — uncommon
{X}{W}, {T}: This creature deals X damage to target attacking or blocking creature.

## Yorvo, Lord of Garenbrig
{G}{G}{G} — Legendary Creature — Giant Noble — 0/0 — rare
Yorvo enters with four +1/+1 counters on it.
Whenever another green creature you control enters, put a +1/+1 counter on Yorvo. Then if that creature's power is greater than Yorvo's power, put another +1/+1 counter on Yorvo.

## Roshan, Hidden Magister
{3}{B} — Legendary Creature — Human Assassin — 4/4 — uncommon
Other creatures you control are Assassins in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
Face-down creatures you control have menace.
Whenever a permanent you control is turned face up, you draw a card and you lose 1 life.

## Ravenous Bloodseeker
{1}{R} — Creature — Vampire Berserker — 1/3 — uncommon
Discard a card: This creature gets +2/-2 until end of turn.

## Righteous Aura
{1}{W} — Enchantment — uncommon
{W}, Pay 2 life: The next time a source of your choice would deal damage to you this turn, prevent that damage.

## Swirling Sandstorm
{3}{R} — Sorcery — common
Threshold — Swirling Sandstorm deals 5 damage to each creature without flying if there are seven or more cards in your graveyard.

## Phlage, Titan of Fire's Fury
{1}{R}{W} — Legendary Creature — Elder Giant — 6/6 — mythic
When Phlage enters, sacrifice it unless it escaped.
Whenever Phlage enters or attacks, it deals 3 damage to any target and you gain 3 life.
Escape—{R}{R}{W}{W}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Obsidian Charmaw
{3}{R}{R} — Creature — Dragon — 4/4 — rare
This spell costs {1} less to cast for each land your opponents control that could produce {C}.
Flying
When this creature enters, destroy target nonbasic land an opponent controls.

## Backup Agent
{1}{W} — Creature — Human Citizen — 1/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Doom's Servo-Guards
{1}{B} — Artifact Creature — Robot Villain — 2/2 — common
When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

## Weed Strangle
{3}{B}{B} — Sorcery — common
Destroy target creature. Clash with an opponent. If you win, you gain life equal to that creature's toughness. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Death Charmer
{2}{B} — Creature — Worm Mercenary — 2/2 — common
Whenever this creature deals combat damage to a creature, that creature's controller loses 2 life unless they pay {2}.

## Rejoin the Fight
{5}{B} — Sorcery — rare
Mill three cards. Then starting with the next opponent in turn order, each opponent chooses a creature card in your graveyard that hasn't been chosen. Return each card chosen this way to the battlefield under your control.

## Reave Soul
{1}{B} — Sorcery — common
Destroy target creature with power 3 or less.

## Chlorophant
{G}{G}{G} — Creature — Elemental — 1/1 — rare
At the beginning of your upkeep, you may put a +1/+1 counter on this creature.
Threshold — As long as there are seven or more cards in your graveyard, this creature has "At the beginning of your upkeep, you may put another +1/+1 counter on this creature."

## Territorial Maro
{4}{G} — Creature — Elemental — */* — uncommon
Domain — Territorial Maro's power and toughness are each equal to twice the number of basic land types among lands you control.

## Persistent Specimen
{B} — Creature — Skeleton — 1/1 — common
{2}{B}: Return this card from your graveyard to the battlefield tapped.

## Loxodon Punisher
{3}{W} — Creature — Elephant Soldier — 2/2 — rare
This creature gets +2/+2 for each Equipment attached to it.

## Shape the Sands
{G} — Instant — common
Target creature gets +0/+5 and gains reach until end of turn. (It can block creatures with flying.)

## Zack Fair
{W} — Legendary Creature — Human Soldier — 0/1 — uncommon
Zack Fair enters with a +1/+1 counter on it.
{1}, Sacrifice Zack Fair: Target creature you control gains indestructible until end of turn. Put Zack Fair's counters on that creature and attach an Equipment that was attached to Zack Fair to that creature.

## Death-Rattle Oni
{6}{B} — Creature — Demon Spirit — 5/4 — uncommon
Flash
This spell costs {2} less to cast for each creature that died this turn.
When this creature enters, destroy all other creatures that were dealt damage this turn.

## Phantom Wings
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Sacrifice this Aura: Return enchanted creature to its owner's hand.

## Pyric Salamander
{1}{R} — Creature — Salamander — 1/1 — common
{R}: This creature gets +1/+0 until end of turn. Sacrifice this creature at the beginning of the next end step.

## Impact Resonance
{1}{R} — Instant — rare
Impact Resonance deals X damage divided as you choose among any number of target creatures, where X is the greatest amount of damage dealt by a source to a permanent or player this turn.

## Lightning Reaver
{3}{B}{R} — Creature — Zombie Beast — 3/3 — rare
Haste; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature deals combat damage to a player, put a charge counter on it.
At the beginning of your end step, this creature deals damage equal to the number of charge counters on it to each opponent.

## Unifying Theory
{1}{U} — Enchantment — rare
Whenever a player casts a spell, that player may pay {2}. If the player does, they draw a card.

## Adventure Awaits
{1}{G} — Sorcery — common
Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, draw a card.

## Necropolis Fiend
{7}{B}{B} — Creature — Demon — 4/5 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
{X}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

## Cackling Imp
{2}{B}{B} — Creature — Imp — 2/2 — common
Flying
{T}: Target player loses 1 life.

## Xander's Pact
{4}{B}{B} — Sorcery — rare
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell.)
Each opponent exiles the top card of their library. You may cast spells from among those cards this turn. If you cast a spell this way, pay life equal to that spell's mana value rather than pay its mana cost.

## Secret Door
{U} — Artifact Creature — Wall — 0/4 — common
Defender
{4}{U}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

## Mire's Toll
{B} — Sorcery — common
Target player reveals a number of cards from their hand equal to the number of Swamps you control. You choose one of them. That player discards that card.

## Path of Bravery
{2}{W} — Enchantment — rare
As long as your life total is greater than or equal to your starting life total, creatures you control get +1/+1.
Whenever one or more creatures you control attack, you gain life equal to the number of attacking creatures.

## Curse of the Swine
{X}{U}{U} — Sorcery — rare
Exile X target creatures. For each creature exiled this way, its controller creates a 2/2 green Boar creature token.

## Masked Gorgon
{4}{B} — Creature — Gorgon — 5/5 — rare
Green creatures and white creatures have protection from Gorgons.
Threshold — This creature has protection from green and from white as long as there are seven or more cards in your graveyard.

## Spider-Slayer, Hatred Honed
{2} — Legendary Artifact Creature — Human Villain — 2/1 — uncommon
Whenever Spider-Slayer deals damage to a Spider, destroy that creature.
{6}, Exile this card from your graveyard: Create two tapped 1/1 colorless Robot artifact creature tokens with flying.

## Turn the Tables
{3}{W}{W} — Instant — rare
All combat damage that would be dealt to you this turn is dealt to target attacking creature instead.

## Aphetto Runecaster
{3}{U} — Creature — Human Wizard — 2/3 — uncommon
Whenever a permanent is turned face up, you may draw a card.

## Gnawing Zombie
{1}{B} — Creature — Zombie — 1/3 — common
{1}{B}, Sacrifice a creature: Target player loses 1 life and you gain 1 life.

## Mother of Runes
{W} — Creature — Human Cleric — 1/1 — uncommon
{T}: Target creature you control gains protection from the color of your choice until end of turn.

## Bloodbond Vampire
{2}{B}{B} — Creature — Vampire Shaman Ally — 3/3 — uncommon
Whenever you gain life, put a +1/+1 counter on this creature.

## Bucky Barnes, Eager Ally
{1}{W} — Legendary Creature — Human Soldier Hero — 2/2 — uncommon
Vigilance
When Bucky Barnes dies, look at the top four cards of your library. You may reveal an Equipment, Hero, or Soldier card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Hawkeye's Shot
{4}{W} — Sorcery — common
This spell costs {2} less to cast if it targets a tapped creature.
Exile target creature.

## Stoic Rebuttal
{1}{U}{U} — Instant — common
Metalcraft — This spell costs {1} less to cast if you control three or more artifacts.
Counter target spell.

## Sage of the Maze
{2}{G} — Creature — Elf Wizard — 1/3 — rare
{T}: Add two mana in any combination of colors.
{T}: Until end of turn, target land you control becomes an X/X Citizen creature with haste in addition to its other types, where X is twice the number of Gates you control. Activate only as a sorcery.
Tap an untapped Gate you control: Untap this creature.

## Tahngarth's Glare
{R} — Sorcery — common
Look at the top three cards of target opponent's library, then put them back in any order. That player looks at the top three cards of your library, then puts them back in any order.

## On the Trail
{1}{G} — Enchantment — rare
Whenever you draw your second card each turn, you may put a land card from your hand onto the battlefield tapped.

## Serra's Liturgy
{2}{W}{W} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{W}, Sacrifice this enchantment: Destroy up to X target artifacts and/or enchantments, where X is the number of verse counters on this enchantment.

## Wrathful Red Dragon
{3}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
Whenever a Dragon you control is dealt damage, it deals that much damage to any target that isn't a Dragon.

## Basking Rootwalla
{G} — Creature — Lizard — 1/1 — common
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.
Madness {0} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Simic Cluestone
{3} — Artifact — common
{T}: Add {G} or {U}.
{G}{U}, {T}, Sacrifice this artifact: Draw a card.

## Aether Barrier
{2}{U} — Enchantment — rare
Whenever a player casts a creature spell, that player sacrifices a permanent of their choice unless they pay {1}.

## Streetwise Negotiator
{1}{G} — Creature — Cat Citizen — 0/2 — uncommon
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
This creature assigns combat damage equal to its toughness rather than its power.

## Planar Disruption
{1}{W} — Enchantment — Aura — common
Enchant artifact, creature, or planeswalker
Enchanted permanent can't attack or block, and its activated abilities can't be activated.

## Ruins Recluse
{1}{G} — Creature — Spider — 1/1 — uncommon
Reach, deathtouch
{3}{G}: Put a +1/+1 counter on this creature.

## Rhystic Shield
{1}{W} — Instant — common
Creatures you control get +0/+1 until end of turn. They get an additional +0/+2 until end of turn unless any player pays {2}.

## Elf Replica
{3} — Artifact Creature — Elf — 2/2 — common
{1}{G}, Sacrifice this creature: Destroy target enchantment.

## Firebird, Blazing Ranger
{2}{R} — Legendary Creature — Human Ranger Hero — 1/3 — rare
Flying
Whenever Firebird attacks, other attacking creatures get +X/+0 until end of turn, where X is Firebird's power.

## Liliana the Faultless
{W} — Legendary Creature — Human Cleric — 1/1 — rare
Whenever another creature or planeswalker you control enters, you gain 1 life.
{1}, {T}, Discard a card: Another target creature or planeswalker you control gains hexproof until end of turn.

## Greenbelt Guardian
{1}{G} — Creature — Elf Ranger — 2/2 — uncommon
{G}: Target creature gains trample until end of turn.
Exhaust — {3}{G}: Put three +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Toxic Abomination
{1}{B} — Creature — Phyrexian Zombie — 3/2 — common
When this creature enters, you lose 2 life.

## Knight of the Skyward Eye
{1}{W} — Creature — Human Knight — 2/2 — common
{3}{G}: This creature gets +3/+3 until end of turn. Activate only once each turn.

## Sootstoke Kindler
{1}{B/R} — Creature — Elemental Shaman — 1/1 — common
Haste
{T}: Target black or red creature gains haste until end of turn.

## Imskir Iron-Eater
{6}{B}{R} — Legendary Creature — Demon — 5/5 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
When Imskir enters, you draw X cards and you lose X life, where X is half the number of artifacts you control, rounded down.
{3}{R}, Sacrifice an artifact: Imskir deals damage equal to the sacrificed artifact's mana value to any target.

## Wandering Troubadour
{3}{G} — Creature — Dragon Bard — 4/2 — uncommon
At the beginning of your end step, if you had a land enter the battlefield under your control this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

## Ward Sliver
{4}{W} — Creature — Sliver — 2/2 — uncommon
As this creature enters, choose a color.
All Slivers have protection from the chosen color.

## Pestilent Wolf
{1}{G} — Creature — Wolf — 2/2 — common
{2}{G}: This creature gains deathtouch until end of turn.

## The Wondrous Wasp
{1}{U} — Legendary Creature — Human Hero — 2/1 — rare
Flash
Flying
Wasp's Sting — When The Wondrous Wasp enters, tap up to one target creature. It loses all abilities for as long as The Wondrous Wasp remains on the battlefield.

## Ebony Owl Netsuke
{2} — Artifact — uncommon
At the beginning of each opponent's upkeep, if that player has seven or more cards in hand, this artifact deals 4 damage to that player.

## Falcon, Winged Wonder
{4}{U} — Legendary Creature — Human Hero — 3/4 — uncommon
Flying
Avian Telepathy — When Falcon enters, create Redwing, a legendary 1/1 blue Bird Scout creature token with flying and "Whenever Redwing attacks, surveil 1." (Look at the top card of your library. You may put it into your graveyard.)

## Cephalid Scout
{1}{U} — Creature — Octopus Wizard Scout — 1/1 — common
Flying
{2}{U}, Sacrifice a land: Draw a card.

## Widespread Thieving
{2}{R} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
Whenever you cast a multicolored spell, create a Treasure token. Then you may pay {W}{U}{B}{R}{G}. If you do, you may play the exiled card without paying its mana cost.

## Eidolon of Rhetoric
{2}{W} — Enchantment Creature — Spirit — 1/4 — uncommon
Each player can't cast more than one spell each turn.

## Galvanic Relay
{2}{R} — Sorcery — common
Exile the top card of your library. During your next turn, you may play that card.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Undead Warchief
{2}{B}{B} — Creature — Zombie — 1/1 — uncommon
Zombie spells you cast cost {1} less to cast.
Zombie creatures you control get +2/+1.

## Ignite Memories
{4}{R} — Sorcery — uncommon
Target player reveals a card at random from their hand. Ignite Memories deals damage to that player equal to that card's mana value.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Spore Crawler
{2}{G} — Creature — Fungus — 3/2 — common
When this creature dies, draw a card.

## Treetop Sentries
{3}{G} — Creature — Squirrel Archer — 2/4 — common
Reach
When this creature enters, you may forage. If you do, draw a card. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Tower Winder
{1}{G} — Creature — Snake — 1/1 — rare
Reach, deathtouch
When this creature enters, search your library and/or graveyard for a card named Command Tower, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Improvised Weaponry
{2}{R} — Sorcery — common
Improvised Weaponry deals 2 damage to any target. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## The Kenriths' Royal Funeral
{2}{W}{B} — Legendary Enchantment — rare
When The Kenriths' Royal Funeral enters, exile up to two target legendary creature cards from your graveyard. You draw X cards and you lose X life, where X is the greatest mana value among cards exiled this way.
Legendary spells you cast cost {1} less to cast for each card exiled with The Kenriths' Royal Funeral.

## Revival // Revenge
{W/B}{W/B} // {4}{W}{B} — Sorcery // Sorcery — rare
Return target creature card with mana value 3 or less from your graveyard to the battlefield. // Double your life total. Target opponent loses half their life, rounded up.

## Unruly Catapult
{2}{R} — Artifact Creature — Construct — 0/4 — common
Defender
{T}: This creature deals 1 damage to each opponent.
Whenever you cast an instant or sorcery spell, untap this creature.

## There // They're // Their
{U} // {1}{U} // {2}{U} — Instant — Lesson // Instant — Lesson // Instant — Lesson — rare
Exile target creature you control, then return it to the battlefield under its owner's control. // Up to three target creatures can't be blocked this turn. // Target opponent gains control of target creature you control.

## Teapot Slinger
{3}{R} — Creature — Raccoon Warrior — 3/4 — uncommon
Menace
Whenever you expend 4, this creature deals 2 damage to each opponent. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Gollum, Riddle Master
{1}{B} — Legendary Creature — Halfling Horror — 3/1 — mythic
As Gollum enters, choose odd or even. (Zero is even.)
Whenever an opponent casts a spell with mana value of the chosen quality, choose one that hasn't been chosen —
• Put a +1/+1 counter on Gollum.
• Each opponent loses 2 life and you gain 2 life.
• Draw a card.

## Incendiary Oracle
{1}{R} — Creature — Human Shaman — 2/2 — common
{1}{R}: This creature gets +1/+0 until end of turn.
If a creature dealt damage by this creature this turn would die, exile it instead.

## Seasons Past
{4}{G}{G} — Sorcery — mythic
Return any number of cards with different mana values from your graveyard to your hand. Put Seasons Past on the bottom of its owner's library.

## Yasova Dragonclaw
{2}{G} — Legendary Creature — Human Warrior — 4/2 — rare
Trample
At the beginning of combat on your turn, you may pay {1}{U/R}{U/R}. If you do, gain control of target creature an opponent controls with power less than Yasova Dragonclaw's power until end of turn, untap that creature, and it gains haste until end of turn.

## Will Kenrith
{4}{U}{U} — Legendary Planeswalker — Will — mythic
+2: Until your next turn, up to two target creatures each have base power and toughness 0/3 and lose all abilities.
−2: Target player draws two cards. Until your next turn, instant, sorcery, and planeswalker spells that player casts cost {2} less to cast.
−8: Target player gets an emblem with "Whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy."
Partner with Rowan Kenrith
Will Kenrith can be your commander.

## Selfless Squire
{3}{W} — Creature — Human Soldier — 1/1 — rare
Flash
When this creature enters, prevent all damage that would be dealt to you this turn.
Whenever damage that would be dealt to you is prevented, put that many +1/+1 counters on this creature.

## Cruel Deceiver
{1}{B} — Creature — Spirit — 2/1 — common
{1}: Look at the top card of your library.
{2}: Reveal the top card of your library. If it's a land card, this creature gains "Whenever this creature deals damage to a creature, destroy that creature" until end of turn. Activate only once each turn.

## Daru Cavalier
{3}{W} — Creature — Human Soldier — 2/2 — common
First strike
When this creature enters, you may search your library for a card named Daru Cavalier, reveal it, put it into your hand, then shuffle.

## Harvest Season
{2}{G} — Sorcery — rare
Search your library for up to X basic land cards, where X is the number of tapped creatures you control, put those cards onto the battlefield tapped, then shuffle.

## Sabertooth Cobra
{2}{G} — Creature — Snake — 2/2 — common
Whenever this creature deals damage to a player, that player gets a poison counter. The player gets another poison counter at the beginning of their next upkeep unless they pay {2} before that step. (A player with ten or more poison counters loses the game.)

## Aether Herder
{3}{G} — Creature — Elf Artificer Druid — 3/3 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

## Homicidal Seclusion
{4}{B} — Enchantment — uncommon
As long as you control exactly one creature, that creature gets +3/+1 and has lifelink.

## Oblivion Strike
{3}{B} — Sorcery — common
Devoid (This card has no color.)
Exile target creature.

## Smokespew Invoker
{2}{B} — Creature — Zombie Mutant — 3/1 — common
{7}{B}: Target creature gets -3/-3 until end of turn.

## Infernal Grasp
{1}{B} — Instant — uncommon
Destroy target creature. You lose 2 life.

## Terminal Criticism
{1}{B} — Instant — uncommon
Destroy target creature or planeswalker that's blue or red. You gain 1 life.

## Stone Kavu
{4}{G} — Creature — Kavu — 3/3 — common
{R}: This creature gets +1/+0 until end of turn.
{W}: This creature gets +0/+1 until end of turn.

## Dazzling Ramparts
{4}{W} — Creature — Wall — 0/7 — uncommon
Defender
{1}{W}, {T}: Tap target creature.

## Kroxa and Kunoros
{3}{R}{W}{B} — Legendary Creature — Elder Giant Dog — 6/6 — mythic
Vigilance, menace, lifelink
Whenever Kroxa and Kunoros enters or attacks, you may exile five cards from your graveyard. When you do, return target creature card from your graveyard to the battlefield.

## Simian Simulacrum
{3} — Artifact Creature — Ape — 2/1 — rare
When this creature enters, put two +1/+1 counters on target creature you control.
Unearth {2}{G}{G} ({2}{G}{G}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Taii Wakeen, Perfect Shot
{R}{W} — Legendary Creature — Human Mercenary — 2/3 — rare
Whenever a source you control deals noncombat damage to a creature equal to that creature's toughness, draw a card.
{X}, {T}: If a source you control would deal noncombat damage to a permanent or player this turn, it deals that much damage plus X instead.

## Behind the Scenes
{2}{B} — Enchantment — uncommon
Creatures you control have skulk. (They can't be blocked by creatures with greater power.)
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Invasion of Belenon // Belenon War Anthem
{2}{W} — Battle — Siege // Enchantment — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create a 2/2 white and blue Knight creature token with vigilance. // Creatures you control get +1/+1.

## Canyon Crawler
{4}{B}{B} — Creature — Spider Beast — 6/6 — common
Deathtouch
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Reiterate
{1}{R}{R} — Instant — rare
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Eumidian Wastewaker
{2}{B}{B} — Creature — Insect Cleric — 4/4 — rare
Whenever this creature attacks, you and defending player each discard a card or sacrifice a permanent. You draw a card for each land card put into a graveyard this way.
Encore {6}{B}{B} ({6}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Phyrexian Infiltrator
{2}{B} — Creature — Phyrexian Minion — 2/2 — rare
{2}{U}{U}: Exchange control of this creature and target creature. (This effect lasts indefinitely.)

## Fangorn, Tree Shepherd
{4}{G}{G}{G} — Legendary Creature — Treefolk — 4/10 — rare
Treefolk you control have vigilance.
Whenever one or more Treefolk you control attack, add twice that much {G}.
You don't lose unspent green mana as steps and phases end.

## Merfolk Pupil
{1}{U} — Creature — Merfolk Wizard — 1/1 — common
When this creature enters, draw a card, then discard a card.
{1}{U}, Exile this card from your graveyard: Draw a card, then discard a card.

## Divining Witch
{1}{B} — Creature — Human Spellshaper — 1/1 — rare
{1}{B}, {T}, Discard a card: Choose a card name. Exile the top six cards of your library, then reveal cards from the top of your library until you reveal a card with the chosen name. Put that card into your hand and exile all other cards revealed this way.

## The Legend of Roku // Avatar Roku
{2}{R}{R} — Enchantment — Saga // Legendary Creature — Avatar — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Exile the top three cards of your library. Until the end of your next turn, you may play those cards.
II — Add one mana of any color.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Firebending 4 (Whenever this creature attacks, add {R}{R}{R}{R}. This mana lasts until end of combat.)
{8}: Create a 4/4 red Dragon creature token with flying and firebending 4.

## Tetsuko Umezawa, Pursuer
{3}{R} — Legendary Creature — Human Mercenary — 2/4 — uncommon
Double strike
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever a creature an opponent controls with power or toughness 1 or less blocks, Tetsuko Umezawa deals 1 damage to that creature's controller.

## Harnesser of Storms
{2}{R} — Creature — Otter Wizard — 1/4 — uncommon
Whenever you cast a noncreature or Otter spell, you may exile the top card of your library. Until end of turn, you may play that card. This ability triggers only once each turn.

## Leori, Sparktouched Hunter
{U}{R}{W} — Legendary Creature — Elemental Cat — 3/3 — mythic
Flying, vigilance
Whenever Leori deals combat damage to a player, choose a planeswalker type. Until end of turn, whenever you activate an ability of a planeswalker of that type, copy that ability. You may choose new targets for the copies.

## Underworld Fires
{1}{R} — Sorcery — uncommon
Underworld Fires deals 1 damage to each creature and each planeswalker. If a permanent dealt damage this way would die this turn, exile it instead.

## Brightcap Badger // Fungus Frolic
{3}{G} // {2}{G} — Creature — Badger Druid // Instant — Adventure — 3/4 — rare
Each Fungus and Saproling you control has "{T}: Add {G}."
At the beginning of your end step, create a 1/1 green Saproling creature token. // Create two 1/1 green Saproling creature tokens. (Then exile this card. You may cast the creature later from exile.)

## Aeronaut Cavalry
{4}{W} — Creature — Human Soldier — 3/4 — common
Flying
When this creature enters, put a +1/+1 counter on another target Soldier you control.

## Giant Spectacle
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1 and has menace.

## Ray of Revelation
{1}{W} — Instant — common
Destroy target enchantment.
Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Zurgo and Ojutai
{2}{U}{R}{W} — Legendary Creature — Orc Dragon — 4/4 — mythic
Flying, haste
Zurgo and Ojutai has hexproof as long as it entered this turn.
Whenever one or more Dragons you control deal combat damage to a player or battle, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. You may return one of those Dragons to its owner's hand.

## Kytheon, Hero of Akros // Gideon, Battle-Forged
{W} — Legendary Creature — Human Soldier // Legendary Planeswalker — Gideon — 2/1 — mythic
At end of combat, if Kytheon and at least two other creatures attacked this combat, exile Kytheon, then return him to the battlefield transformed under his owner's control.
{2}{W}: Kytheon gains indestructible until end of turn. // +2: Up to one target creature an opponent controls attacks Gideon during its controller's next turn if able.
+1: Until your next turn, target creature gains indestructible. Untap that creature.
0: Until end of turn, Gideon becomes a 4/4 Human Soldier creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.

## Prison Term
{1}{W}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.
Whenever a creature an opponent controls enters, you may attach this Aura to that creature.

## Wing It
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. Put a flying counter on it. Scry 1.

## Valiant Veteran
{1}{W} — Creature — Kor Soldier — 2/2 — rare
Other Soldiers you control get +1/+1.
{3}{W}{W}, Exile this card from your graveyard: Put a +1/+1 counter on each Soldier you control.

## Michiko Konda, Truth Seeker
{3}{W} — Legendary Creature — Human Advisor — 2/2 — rare
Whenever a source an opponent controls deals damage to you, that player sacrifices a permanent of their choice.

## Skittering Invasion
{7} — Kindred Sorcery — Eldrazi — uncommon
Create five 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Spara's Adjudicators
{2}{G}{W}{U} — Creature — Cat Citizen — 4/4 — common
When this creature enters, target creature an opponent controls can't attack or block until your next turn.
{2}, Exile this card from your hand: Target land gains "{T}: Add {G}, {W}, or {U}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Cyclops Superconductor
{1}{U}{R} — Creature — Cyclops Wizard — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, you get {E}{E}{E} (three energy counters).
When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

## Dromoka's Command
{G}{W} — Instant — rare
Choose two —
• Prevent all damage target instant or sorcery spell would deal this turn.
• Target player sacrifices an enchantment of their choice.
• Put a +1/+1 counter on target creature.
• Target creature you control fights target creature you don't control.

## Sold Out
{3}{B} — Instant — common
Exile target creature. If it was dealt damage this turn, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Gustcloak Cavalier
{3}{W}{W} — Creature — Human Knight — 2/2 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
Whenever this creature attacks, you may tap target creature.
Whenever this creature becomes blocked, you may untap this creature and remove it from combat.

## White Dragon
{4}{W}{W} — Creature — Dragon — 4/4 — uncommon
Flying
Cold Breath — When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Borderland Behemoth
{5}{R}{R} — Creature — Giant Warrior — 4/4 — rare
Trample
This creature gets +4/+4 for each other Giant you control.

## Miner's Guidewing
{W} — Creature — Bird — 1/1 — common
Flying, vigilance
When this creature dies, target creature you control explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)

## Transmogrant Altar
{3} — Artifact — uncommon
{B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
{2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

## Beast Hunt
{3}{G} — Sorcery — common
Reveal the top three cards of your library. Put all creature cards revealed this way into your hand and the rest into your graveyard.

## Pelakka Wurm
{4}{G}{G}{G} — Creature — Wurm — 7/7 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature enters, you gain 7 life.
When this creature dies, draw a card.

## Sunken Hope
{3}{U}{U} — Enchantment — rare
At the beginning of each player's upkeep, that player returns a creature they control to its owner's hand.

## Sylvan Scavenging
{1}{G}{G} — Enchantment — rare
At the beginning of your end step, choose one —
• Put a +1/+1 counter on target creature you control.
• Create a 3/3 green Raccoon creature token if you control a creature with power 4 or greater.

## Territory Culler
{4}{G} — Creature — Eldrazi — 7/5 — uncommon
Devoid (This card has no color.)
Reach
Landfall — Whenever a land you control enters, look at the top card of your library. If it's a creature card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

## Dragon Trainer
{3}{R}{R} — Creature — Human — 1/1 — uncommon
When this creature enters, create a 4/4 red Dragon creature token with flying.

## Migratory Greathorn
{3}{G} — Creature — Beast — 3/4 — common
Mutate {2}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Gas Guzzler
{B} — Creature — Vampire Rogue — 2/1 — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
This creature enters tapped.
Max speed — {B}, Sacrifice another creature or Vehicle: Draw a card.

## Jilt
{1}{U} — Instant — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
Return target creature to its owner's hand. If this spell was kicked, it deals 2 damage to another target creature.

## Ahn-Crop Crasher
{2}{R} — Creature — Minotaur Warrior — 3/2 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
You may exert this creature as it attacks. When you do, target creature can't block this turn. (An exerted creature won't untap during your next untap step.)

## Fynn, the Fangbearer
{1}{G} — Legendary Creature — Human Warrior — 1/3 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever a creature you control with deathtouch deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

## Spin Engine
{3} — Artifact Creature — Construct — 3/1 — common
{R}: Target creature can't block this creature this turn.

## Geralf, the Fleshwright
{2}{U} — Legendary Creature — Human Warlock — 2/3 — mythic
Whenever you cast a spell during your turn other than your first spell that turn, create a 2/2 blue and black Zombie Rogue creature token.
Whenever a Zombie you control enters, put a +1/+1 counter on it for each other Zombie that entered the battlefield under your control this turn.

## Mossdog
{G} — Creature — Plant Dog — 1/1 — common
Whenever this creature becomes the target of a spell or ability an opponent controls, put a +1/+1 counter on this creature.

## Vexing Scuttler
{8} — Creature — Eldrazi Crab — 4/5 — uncommon
Emerge {6}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may return target instant or sorcery card from your graveyard to your hand.

## Augur of Autumn
{1}{G}{G} — Creature — Human Druid — 2/3 — rare
You may look at the top card of your library any time.
You may play lands from the top of your library.
Coven — As long as you control three or more creatures with different powers, you may cast creature spells from the top of your library.

## Groundshaker Sliver
{6}{G} — Creature — Sliver — 5/5 — common
Sliver creatures you control have trample. (A creature with trample can deal excess combat damage to the player or planeswalker it's attacking.)

## Diplomatic Escort
{1}{U} — Creature — Human Spellshaper — 1/1 — uncommon
{U}, {T}, Discard a card: Counter target spell or ability that targets a creature.

## Phalanx Leader
{W}{W} — Creature — Human Soldier — 1/1 — uncommon
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on each creature you control.

## Exploding Borders
{2}{R}{G} — Sorcery — common
Domain — Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Exploding Borders deals X damage to target player or planeswalker, where X is the number of basic land types among lands you control.

## Hive Stirrings
{2}{W} — Sorcery — common
Create two 1/1 colorless Sliver creature tokens.

## Rot Shambler
{1}{G} — Creature — Fungus — 1/1 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## School of Piranha
{1}{U} — Creature — Fish — 3/3 — common
At the beginning of your upkeep, sacrifice this creature unless you pay {1}{U}.

## Chromium, the Mutable
{4}{W}{U}{B} — Legendary Creature — Elder Dragon — 7/7 — mythic
Flash
This spell can't be countered.
Flying
Discard a card: Until end of turn, Chromium becomes a Human with base power and toughness 1/1, loses all abilities, and gains hexproof. It can't be blocked this turn.

## Striding Shotcaller // Run the Play
{G}{U} // {X}{G}{U} — Creature — Troll Druid // Sorcery — 0/4 — rare
Reach
Whenever one or more creatures you control deal combat damage to a player, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on each of up to X target creatures. Those creatures gain flying until end of turn. Draw a card.

## Lesser Gargadon
{2}{R}{R} — Creature — Beast — 6/4 — uncommon
Whenever this creature attacks or blocks, sacrifice a land.

## Winds of Rath
{3}{W}{W} — Sorcery — rare
Destroy all creatures that aren't enchanted. They can't be regenerated.

## Ms. Marvel, Elastic Ally
{2}{G/W} — Legendary Creature — Mutant Inhuman Hero — 2/2 — uncommon
Reach
When Ms. Marvel enters, target creature gets +2/+0 until end of turn.
Whenever a creature you control with power greater than its base power deals combat damage to a player, draw a card. This ability triggers only once each turn.

## Wings of Hubris
{2} — Artifact — Equipment — common
Equipped creature has flying.
Sacrifice this Equipment: Equipped creature can't be blocked this turn. Sacrifice it at the beginning of the next end step.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Winter's Intervention
{1}{B} — Instant — common
Winter's Intervention deals 2 damage to target creature. You gain 2 life.

## Prince Imrahil the Fair
{W}{U} — Legendary Creature — Human Noble — 2/2 — uncommon
Whenever you draw your second card each turn, create a 1/1 white Human Soldier creature token.

## Ravenous Squirrel
{B/G} — Creature — Squirrel — 1/1 — uncommon
Whenever you sacrifice an artifact or creature, put a +1/+1 counter on this creature.
{1}{B}{G}, Sacrifice an artifact or creature: You gain 1 life and draw a card.

## Spectacular Spider-Man
{1}{W} — Legendary Creature — Spider Human Hero — 3/2 — rare
Flash
{1}: Spectacular Spider-Man gains flying until end of turn.
{1}, Sacrifice Spectacular Spider-Man: Creatures you control gain hexproof and indestructible until end of turn.

## Commune with Evil
{2}{B} — Sorcery — uncommon
Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain 3 life.

## Acid-Spewer Dragon
{5}{B} — Creature — Dragon — 3/3 — uncommon
Flying, deathtouch
Megamorph {5}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

## Beatrix, Loyal General
{4}{W}{W} — Legendary Creature — Human Soldier — 4/4 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
At the beginning of combat on your turn, you may attach any number of Equipment you control to target creature you control.

## Sifter Wurm
{5}{G}{G} — Creature — Wurm — 7/7 — uncommon
Trample
When this creature enters, scry 3, then reveal the top card of your library. You gain life equal to that card's mana value.

## Hydra Omnivore
{4}{G}{G} — Creature — Hydra — 8/8 — mythic
Whenever this creature deals combat damage to an opponent, it deals that much damage to each other opponent.

## Timberwatch Elf
{2}{G} — Creature — Elf — 1/2 — common
{T}: Target creature gets +X/+X until end of turn, where X is the number of Elves on the battlefield.

## Merfolk Mesmerist
{1}{U} — Creature — Merfolk Wizard — 1/2 — common
{U}, {T}: Target player mills two cards.

## Patriarch's Bidding
{3}{B}{B} — Sorcery — rare
Each player chooses a creature type. Each player returns all creature cards of a type chosen this way from their graveyard to the battlefield.

## Tinybones Joins Up
{B} — Legendary Enchantment — rare
When Tinybones Joins Up enters, any number of target players each discard a card.
Whenever a legendary creature you control enters, any number of target players each mill a card and lose 1 life.

## Combine Chrysalis
{G}{U} — Artifact — uncommon
Creature tokens you control have flying.
{2}{G}{U}, {T}, Sacrifice a token: Create a 4/4 green Beast creature token. Activate only as a sorcery.

## Magnetic Theft
{R} — Instant — uncommon
Attach target Equipment to target creature. (Control of the Equipment doesn't change.)

## Spinner of Souls
{2}{G} — Creature — Spider Spirit — 4/3 — rare
Reach
Whenever another nontoken creature you control dies, you may reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Wilt in the Heat
{2}{R}{W} — Instant — common
This spell costs {2} less to cast if one or more cards left your graveyard this turn.
Wilt in the Heat deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Moogles' Valor
{3}{W}{W} — Instant — rare
For each creature you control, create a 1/2 white Moogle creature token with lifelink. Then creatures you control gain indestructible until end of turn.

## Vedalken Engineer
{1}{U} — Creature — Vedalken Artificer — 1/1 — common
{T}: Add two mana of any one color. Spend this mana only to cast artifact spells or activate abilities of artifacts.

## Reluctant Role Model
{1}{W} — Creature — Human Survivor — 2/2 — rare
Survival — At the beginning of your second main phase, if this creature is tapped, put a flying, lifelink, or +1/+1 counter on it.
Whenever this creature or another creature you control dies, if it had counters on it, put those counters on up to one target creature.

## Miscast
{U} — Instant — uncommon
Counter target instant or sorcery spell unless its controller pays {3}.

## Afterthought Sentry
{2} — Artifact Creature — Gargoyle — 2/2 — common
{2}: This creature gains flying until end of turn.
Whenever this creature attacks, exile up to one target card from a graveyard.

## Bloodsky Berserker
{1}{B} — Creature — Human Berserker — 1/1 — uncommon
Whenever you cast your second spell each turn, put two +1/+1 counters on this creature. It gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Writhing Necromass
{6}{B} — Creature — Zombie Giant — 5/5 — common
This spell costs {1} less to cast for each creature card in your graveyard.
Deathtouch

## Zamriel, Seraph of Steel
{2}{W}{W} — Legendary Creature — Angel — 3/4 — mythic
Flying
During your turn, equipped creatures you control have indestructible.

## Hamletback Goliath
{6}{R} — Creature — Giant Warrior — 6/6 — rare
Whenever another creature enters, you may put X +1/+1 counters on this creature, where X is that creature's power.

## Hull Breach
{R}{G} — Sorcery — common
Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Destroy target artifact and target enchantment.
