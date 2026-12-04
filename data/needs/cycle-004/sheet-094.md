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

## Glyph of Delusion
{U} — Instant — common
Put X glyph counters on target creature that target Wall blocked this turn, where X is the power of that blocked creature. The creature gains "This creature doesn't untap during your untap step if it has a glyph counter on it" and "At the beginning of your upkeep, remove a glyph counter from this creature."

## Lethal Vapors
{2}{B}{B} — Enchantment — rare
Whenever a creature enters, destroy it.
{0}: Destroy this enchantment. You skip your next turn. Any player may activate this ability.

## Vindictive Triumph
{W}{B}{B} — Instant — rare
Exile target creature or planeswalker. If that permanent's mana value was 3 or less, return it to the battlefield tapped under your control. Exile it at the beginning of the next end step.

## Creeperhulk
{3}{G}{G} — Creature — Plant Elemental — 5/5 — rare
Trample
{1}{G}: Until end of turn, target creature you control has base power and toughness 5/5 and gains trample.

## Guarded Heir
{5}{W} — Creature — Human Noble — 1/1 — uncommon
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, create two 3/3 white Knight creature tokens.

## Oculus
{1}{U} — Creature — Phyrexian Homunculus — 1/1 — common
When this creature dies, you may draw a card.

## Torens, Fist of the Angels
{1}{G}{W} — Legendary Creature — Human Cleric — 2/2 — rare
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever you cast a creature spell, create a 1/1 green and white Human Soldier creature token with training.

## Anhelo, the Painter
{U}{B}{R} — Legendary Creature — Vampire Assassin — 1/3 — mythic
Deathtouch
The first instant or sorcery spell you cast each turn has casualty 2. (As you cast that spell, you may sacrifice a creature with power 2 or greater. When you do, copy the spell and you may choose new targets for the copy.)

## Dragonclaw Strike
{2/G}{2/U}{2/R} — Sorcery — uncommon
Double the power and toughness of target creature you control until end of turn. Then it fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Sami, Ship's Engineer
{2}{R}{W} — Legendary Creature — Human Artificer — 2/4 — uncommon
At the beginning of your end step, if you control two or more tapped creatures, create a tapped 2/2 colorless Robot artifact creature token.

## Jack of Hearts, Volatile Hero
{1}{R}{R} — Legendary Creature — Alien Human Hero — 2/2 — rare
Flying, haste
When Jack of Hearts dies, he deals damage equal to his power to each creature.
Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Halt Order
{2}{U} — Instant — uncommon
Counter target artifact spell.
Draw a card.

## Flow of Maggots
{2}{B} — Creature — Insect — 2/2 — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
This creature can't be blocked by non-Wall creatures.

## Atraxa, Praetors' Voice
{G}{W}{U}{B} — Legendary Creature — Phyrexian Angel Horror — 4/4 — mythic
Flying, vigilance, deathtouch, lifelink
At the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Painter's Servant
{2} — Artifact Creature — Scarecrow — 1/3 — rare
As this creature enters, choose a color.
All cards that aren't on the battlefield, spells, and permanents are the chosen color in addition to their other colors.

## Decaying Soil
{1}{B}{B} — Enchantment — rare
At the beginning of your upkeep, exile a card from your graveyard.
Threshold — As long as there are seven or more cards in your graveyard, this enchantment has "Whenever a nontoken creature is put into your graveyard from the battlefield, you may pay {1}. If you do, return that card to your hand."

## Muddle the Mixture
{U}{U} — Instant — uncommon
Counter target instant or sorcery spell.
Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Orcish Cannonade
{1}{R}{R} — Instant — common
Orcish Cannonade deals 2 damage to any target and 3 damage to you.
Draw a card.

## Mirran Spy
{2}{U} — Creature — Drone — 1/3 — common
Flying
Whenever you cast an artifact spell, you may untap target creature.

## Voltaic Key
{1} — Artifact — uncommon
{1}, {T}: Untap target artifact.

## Savage Punch
{1}{G} — Sorcery — common
Target creature you control fights target creature you don't control.
Ferocious — The creature you control gets +2/+2 until end of turn before it fights if you control a creature with power 4 or greater.

## Tenured Oilcaster
{3}{B} — Creature — Phyrexian Wizard — 2/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
This creature gets +3/+0 as long as an opponent has eight or more cards in their graveyard.
Whenever this creature attacks or blocks, each player mills a card.

## Emeria Captain
{3}{W} — Creature — Angel Warrior — 1/1 — uncommon
Flying, vigilance
When this creature enters, put a +1/+1 counter on it for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Deekah, Fractal Theorist
{4}{U} — Legendary Creature — Human Wizard — 3/3 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is that spell's mana value.
{3}{U}: Target creature token can't be blocked this turn.

## Withered Wretch
{B}{B} — Creature — Zombie Cleric — 2/2 — uncommon
{1}: Exile target card from a graveyard.

## Mortivore
{2}{B}{B} — Creature — Lhurgoyf — */* — rare
Mortivore's power and toughness are each equal to the number of creature cards in all graveyards.
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Knowledge Is Power
{3}{W}{U} — Enchantment — rare
Creatures you control get +X/+X, where X is the number of cards you've drawn this turn.

## Garna, Bloodfist of Keld
{1}{B}{R}{R} — Legendary Creature — Human Berserker — 4/3 — uncommon
Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

## Marang River Skeleton
{1}{B} — Creature — Skeleton — 1/1 — uncommon
{B}: Regenerate this creature.
Megamorph {3}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Trufflesnout
{2}{G} — Creature — Boar — 2/2 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• You gain 4 life.

## Dwarven Berserker
{1}{R} — Creature — Dwarf Berserker — 1/1 — common
Whenever this creature becomes blocked, it gets +3/+0 and gains trample until end of turn.

## Super State
{7} — Legendary Enchantment — Aura — mythic
Enchant creature you control
Enchanted creature has base power and toughness 9/9 and has flying, first strike, trample, and haste.
Whenever enchanted creature deals combat damage to an opponent, it deals that much damage to each other opponent.

## Vessel of Nascency
{G} — Enchantment — common
{1}{G}, Sacrifice this enchantment: Reveal the top four cards of your library. You may put an artifact, creature, enchantment, land, or planeswalker card from among them into your hand. Put the rest into your graveyard.

## Razorjaw Oni
{3}{B} — Creature — Demon Spirit — 4/5 — uncommon
Black creatures can't block.

## Archfiend of Ifnir
{3}{B}{B} — Creature — Demon — 5/4 — rare
Flying
Whenever you cycle or discard another card, put a -1/-1 counter on each creature your opponents control.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sphinx-Bone Wand
{7} — Artifact — rare
Whenever you cast an instant or sorcery spell, you may put a charge counter on this artifact. If you do, this artifact deals damage equal to the number of charge counters on it to any target.

## Salvation Engine
{4}{W} — Artifact — Vehicle — 6/10 — mythic
Other artifact creatures you control get +2/+2.
Whenever this Vehicle attacks, return up to one target artifact card from your graveyard to the battlefield.
Crew 6

## Grand Nagus Zek
{2}{B} — Legendary Creature — Ferengi Noble — 1/1 — rare
Grand Nagus Zek gets +1/+1 for each Treasure you control.
Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## No Rest for the Wicked
{1}{B} — Enchantment — uncommon
Sacrifice this enchantment: Return to your hand all creature cards in your graveyard that were put there from the battlefield this turn.

## Vagrant Plowbeasts
{5}{G}{W} — Creature — Beast — 6/6 — uncommon
{1}: Regenerate target creature with power 5 or greater.

## Blade of the Oni
{1}{B} — Artifact Creature — Equipment Demon — 3/1 — mythic
Menace
Equipped creature has base power and toughness 5/5, has menace, and is a black Demon in addition to its other colors and types.
Reconfigure {2}{B}{B} ({2}{B}{B}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## General's Regalia
{3} — Artifact — rare
{3}: The next time a source of your choice would deal damage to you this turn, that damage is dealt to target creature you control instead.

## Forensic Researcher
{2}{U} — Creature — Merfolk Detective — 1/3 — uncommon
{T}: Untap another target permanent you control.
{T}, Collect evidence 3: Tap target creature you don't control. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

## Hraesvelgr of the First Brood
{4}{U} — Legendary Creature — Elder Dragon — 5/5 — rare
Flying, vigilance, ward {2}
Shiva's Aid — When Hraesvelgr enters and whenever you cast a noncreature spell, target creature gets +1/+0 until end of turn and can't be blocked this turn.

## Abandoned Outpost
(no cost) — Land — common
This land enters tapped.
{T}: Add {W}.
{T}, Sacrifice this land: Add one mana of any color.

## Exert Influence
{4}{U} — Sorcery — rare
Converge — Gain control of target creature if its power is less than or equal to the number of colors of mana spent to cast this spell.

## Tattered Mummy
{1}{B} — Creature — Zombie Jackal — 1/2 — common
When this creature dies, each opponent loses 2 life.

## Barkhide Troll
{G}{G} — Creature — Troll — 2/2 — uncommon
This creature enters with a +1/+1 counter on it.
{1}, Remove a +1/+1 counter from this creature: This creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
