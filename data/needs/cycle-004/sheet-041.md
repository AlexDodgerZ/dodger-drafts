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

## Immolation
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/-2.

## Banshee's Blade
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 for each charge counter on this Equipment.
Whenever equipped creature deals combat damage, put a charge counter on this Equipment.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Baral and Kari Zev
{1}{U}{R} — Legendary Creature — Human — 2/4 — rare
First strike, menace
Whenever you cast your first instant or sorcery spell each turn, you may cast a spell with lesser mana value that shares a card type with it from your hand without paying its mana cost. If you don't, create First Mate Ragavan, a legendary 2/1 red Monkey Pirate creature token. It gains haste until end of turn.

## Ugin's Binding
{2}{U} — Instant — mythic
Devoid (This card has no color.)
Return target nonland permanent you don't control to its owner's hand.
Whenever you cast a colorless spell with mana value 7 or greater, you may exile this card from your graveyard. When you do, return each nonland permanent you don't control to its owner's hand.

## Edgewall Pack
{3}{R} — Creature — Dog — 3/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, create a 1/1 black Rat creature token with "This token can't block."

## Prince of Thralls
{4}{U}{B}{B}{R} — Creature — Demon — 7/7 — mythic
Whenever a permanent an opponent controls is put into a graveyard, put that card onto the battlefield under your control unless that opponent pays 3 life.

## Mire Boa
{1}{G} — Creature — Snake — 2/1 — uncommon
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Pyrewild Shaman
{2}{R} — Creature — Goblin Shaman — 3/1 — uncommon
Bloodrush — {1}{R}, Discard this card: Target attacking creature gets +3/+1 until end of turn.
Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {3}. If you do, return this card to your hand.

## Khalni Gem
{4} — Artifact — uncommon
When this artifact enters, return two lands you control to their owner's hand.
{T}: Add two mana of any one color.

## Lashweed Lurker
{8} — Creature — Eldrazi Horror — 5/4 — uncommon
Emerge {5}{G}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may put target nonland permanent on top of its owner's library.

## Fade from History
{2}{G}{G} — Sorcery — rare
Each player who controls an artifact or enchantment creates a 2/2 green Bear creature token. Then destroy all artifacts and enchantments.

## Taxi Driver
{1}{R} — Creature — Human Pilot — 3/1 — common
{1}, {T}: Target creature gains haste until end of turn.

## DOT-7 Repair Squad
{3}{W} — Artifact Creature — Robot — 3/3 — common
Flying
{1}{W}: Untap target creature. Activate only as a sorcery and only once each turn.

## Barbed-Back Wurm
{4}{B} — Creature — Wurm — 4/3 — uncommon
{B}: Target green creature blocking this creature gets -1/-1 until end of turn.

## Metropolis Angel
{2}{W}{U} — Creature — Angel Soldier — 3/1 — uncommon
Flying
Whenever you attack with one or more creatures with counters on them, draw a card.

## Jaya Ballard, Task Mage
{1}{R}{R} — Legendary Creature — Human Spellshaper — 2/2 — rare
{R}, {T}, Discard a card: Destroy target blue permanent.
{1}{R}, {T}, Discard a card: Jaya Ballard deals 3 damage to any target. A creature dealt damage this way can't be regenerated this turn.
{5}{R}{R}, {T}, Discard a card: Jaya Ballard deals 6 damage to each creature and each player.

## Jadar, Ghoulcaller of Nephalia
{1}{B} — Legendary Creature — Human Wizard — 1/1 — rare
At the beginning of your end step, if you control no creatures with decayed, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Ardent Dustspeaker
{4}{R} — Creature — Minotaur Shaman — 3/4 — uncommon
Whenever this creature attacks, you may put an instant or sorcery card from your graveyard on the bottom of your library. If you do, exile the top two cards of your library. You may play those cards this turn.

## Creakwood Ghoul
{4}{B} — Creature — Plant Zombie — 3/3 — uncommon
{B/G}{B/G}: Exile target card from a graveyard. You gain 1 life.

## Marauding Dreadship
{2}{R} — Artifact — Vehicle — 4/1 — common
Haste
When this Vehicle enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Crippling Blight
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/-1 and can't block.

## Stronghold Zeppelin
{2}{U}{U} — Creature — Human — 3/3 — uncommon
Flying
This creature can block only creatures with flying.

## Tail Swipe
{G} — Instant — uncommon
Choose target creature you control and target creature you don't control. If you cast this spell during your main phase, the creature you control gets +1/+1 until end of turn. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

## Norman Osborn // Green Goblin
{1}{U} — Legendary Creature — Human Scientist Villain // Legendary Creature — Goblin Human Villain — 1/1 — mythic
Norman Osborn can't be blocked.
Whenever Norman Osborn deals combat damage to a player, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
{1}{U}{B}{R}: Transform Norman Osborn. Activate only as a sorcery. // Flying, menace
Spells you cast from your graveyard cost {2} less to cast.
Goblin Formula — Each nonland card in your graveyard has mayhem. The mayhem cost is equal to its mana cost. (You may cast a card from your graveyard for its mayhem cost if you discarded it this turn. Timing rules still apply.)

## Kiku's Shadow
{B}{B} — Sorcery — uncommon
Target creature deals damage to itself equal to its power.

## Vivien, Monsters' Advocate
{3}{G}{G} — Legendary Planeswalker — Vivien — mythic
You may look at the top card of your library any time.
You may cast creature spells from the top of your library.
+1: Create a 3/3 green Beast creature token. Put your choice of a reach counter, a vigilance counter, or a trample counter on it.
−2: When you next cast a creature spell this turn, search your library for a creature card with lesser mana value, put it onto the battlefield, then shuffle.

## Megatog
{4}{R}{R} — Creature — Atog — 3/4 — rare
Sacrifice an artifact: This creature gets +3/+3 and gains trample until end of turn.

## Lapse of Certainty
{2}{W} — Instant — common
Counter target spell. If that spell is countered this way, put it on top of its owner's library instead of into that player's graveyard.

## Umbral Collar Zealot
{1}{B} — Creature — Human Cleric — 3/2 — uncommon
Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Nessian Wilds Ravager
{4}{G}{G} — Creature — Hydra — 6/6 — rare
Tribute 6 (As this creature enters, an opponent of your choice may put six +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, you may have this creature fight another target creature. (Each deals damage equal to its power to the other.)

## Animist's Might
{2}{G} — Sorcery — uncommon
This spell costs {2} less to cast if it targets a legendary creature you control.
Target creature you control deals damage equal to twice its power to target creature or planeswalker you don't control.

## Callous Deceiver
{2}{U} — Creature — Spirit — 1/3 — common
{1}: Look at the top card of your library.
{2}: Reveal the top card of your library. If it's a land card, this creature gets +1/+0 and gains flying until end of turn. Activate only once each turn.

## Vote Out
{3}{B} — Sorcery — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target creature.

## Emissary of Grudges
{5}{R} — Creature — Efreet — 6/5 — rare
Flying, haste
As this creature enters, secretly choose an opponent.
Reveal the player you chose: Choose new targets for target spell or ability if it's controlled by the chosen player and if it targets you or a permanent you control. Activate only once.

## Matterbending Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, return up to one other target creature to its owner's hand.
Whenever you cast a spell with {X} in its mana cost, this creature can't be blocked this turn.

## Nazgûl Battle-Mace
{5} — Artifact — Equipment — rare
Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
Equip {3}

## Goliath Truck
{4} — Artifact — Vehicle — 4/4 — uncommon
Stowage — Whenever this Vehicle attacks, put two +1/+1 counters on another target attacking creature.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Phyrexian Tribute
{2}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice two creatures.
Destroy target artifact.

## Quillmane Baku
{4}{U} — Creature — Spirit — 3/3 — common
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
{1}, {T}, Remove X ki counters from this creature: Return target creature with mana value X or less to its owner's hand.

## Abduction
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, untap enchanted creature.
You control enchanted creature.
When enchanted creature dies, return that card to the battlefield under its owner's control.

## Air Nomad Legacy
{W}{U} — Enchantment — uncommon
When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Creatures you control with flying get +1/+1.

## Supply Runners
{4}{W} — Creature — Dog — 2/2 — common
When this creature enters, put a +1/+1 counter on each other creature you control.

## Fractured Powerstone
{2} — Artifact — common
{T}: Add {C}.
{T}: Roll the planar die. Activate only as a sorcery.

## Iron Myr
{2} — Artifact Creature — Myr — 1/1 — common
{T}: Add {R}.

## Ashiok's Reaper
{3}{B} — Creature — Nightmare — 3/3 — uncommon
Whenever an enchantment you control is put into a graveyard from the battlefield, draw a card.

## Abrade
{1}{R} — Instant — uncommon
Choose one —
• Abrade deals 3 damage to target creature.
• Destroy target artifact.

## Watchdog
{3} — Artifact Creature — Dog — 1/2 — uncommon
This creature blocks each combat if able.
As long as this creature is untapped, all creatures attacking you get -1/-0.

## Atarka Pummeler
{4}{R} — Creature — Ogre Warrior — 4/5 — uncommon
Formidable — {3}{R}{R}: Creatures you control gain menace until end of turn. Activate only if creatures you control have total power 8 or greater. (They can't be blocked except by two or more creatures.)

## Elder Cathar
{2}{W} — Creature — Human Soldier — 2/2 — common
When this creature dies, put a +1/+1 counter on target creature you control. If that creature is a Human, put two +1/+1 counters on it instead.

## Cloistered Youth // Unholy Fiend
{1}{W} — Creature — Human // Creature — Horror — 1/1 — uncommon
At the beginning of your upkeep, you may transform this creature. // At the beginning of your end step, you lose 1 life.

## Portal Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
Flash
When this creature enters during the declare attackers step, you may reselect which player or permanent target attacking creature is attacking. (It can't attack its controller or their permanents.)

## Skulking Ghost
{1}{B} — Creature — Spirit — 2/1 — common
Flying
When this creature becomes the target of a spell or ability, sacrifice it.

## Fierce Invocation
{4}{R} — Sorcery — common
Manifest the top card of your library, then put two +1/+1 counters on it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Anguished Unmaking
{1}{W}{B} — Instant — rare
Exile target nonland permanent. You lose 3 life.

## Kemba's Legion
{5}{W}{W} — Creature — Cat Soldier — 4/6 — uncommon
Vigilance
This creature can block an additional creature each combat for each Equipment attached to this creature.

## Seafloor Stalker
{2}{U} — Creature — Merfolk Rogue — 2/3 — common
{4}{U}: This creature gets +1/+0 until end of turn and can't be blocked this turn. This ability costs {1} less to activate for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Guttersnipe
{2}{R} — Creature — Goblin Shaman — 2/2 — uncommon
Whenever you cast an instant or sorcery spell, this creature deals 2 damage to each opponent.

## Calamity Bearer
{2}{R}{R} — Creature — Giant Berserker — 3/4 — rare
If a Giant source you control would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## Stromkirk Captain
{1}{B}{R} — Creature — Vampire Soldier — 2/2 — uncommon
First strike
Other Vampire creatures you control get +1/+1 and have first strike.

## Shrine of Boundless Growth
{3} — Artifact — uncommon
At the beginning of your upkeep and whenever you cast a green spell, put a charge counter on this artifact.
{T}, Sacrifice this artifact: Add {C} for each charge counter on this artifact.

## Birgi, God of Storytelling // Harnfel, Horn of Bounty
{2}{R} — Legendary Creature — God // Legendary Artifact — 3/3 — rare
Whenever you cast a spell, add {R}. Until end of turn, you don't lose this mana as steps and phases end.
Creatures you control can boast twice during each of your turns rather than once. // Discard a card: Exile the top two cards of your library. You may play those cards this turn.

## Bloodbriar
{2}{G} — Creature — Plant Elemental — 2/3 — common
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

## Karai, Future of the Foot
{1}{W}{B} — Legendary Creature — Human Ninja — 3/3 — uncommon
Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
Whenever Karai deals combat damage to a player, return target creature card from your graveyard to your hand. If her sneak cost was paid this turn, instead return that card to the battlefield.

## Memory Erosion
{1}{U}{U} — Enchantment — rare
Whenever an opponent casts a spell, that player mills two cards.

## Knights' Charge
{1}{W}{B} — Enchantment — rare
Whenever a Knight you control attacks, each opponent loses 1 life and you gain 1 life.
{6}{W}{B}, Sacrifice this enchantment: Return all Knight creature cards from your graveyard to the battlefield.

## Lead Pipe
{B} — Artifact — Clue Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature dies, each opponent loses 1 life.
{2}, Sacrifice this Equipment: Draw a card.
Equip {2}

## Hearts on Fire
{1}{R} — Instant — common
One or two target creatures each get +2/+1 until end of turn.

## Stoic Farmer
{3}{W} — Creature — Dwarf Peasant — 3/3 — rare
When this creature enters, search your library for a basic Plains card and reveal it. If an opponent controls more lands than you, put it onto the battlefield tapped. Otherwise, put it into your hand. Then shuffle.
Foretell {1}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Torch Breath
{X}{R} — Instant — uncommon
This spell costs {2} less to cast if it targets a blue permanent.
This spell can't be countered.
Torch Breath deals X damage to target creature or planeswalker.

## Brave the Elements
{W} — Instant — uncommon
Choose a color. White creatures you control gain protection from the chosen color until end of turn.

## Ultimate Nullification
{4}{W} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a legendary creature.
Exile all creatures and graveyards. Put Ultimate Nullification on the bottom of its owner's library.

## Goblin Recruiter
{1}{R} — Creature — Goblin — 1/1 — uncommon
When this creature enters, search your library for any number of Goblin cards, reveal them, then shuffle and put those cards on top in any order.

## Charnel Troll
{1}{B}{G} — Creature — Troll — 4/4 — rare
Trample
At the beginning of your upkeep, exile a creature card from your graveyard. If you do, put a +1/+1 counter on this creature. Otherwise, sacrifice it.
{B}{G}, Discard a creature card: Put a +1/+1 counter on this creature.

## Monastery Loremaster
{3}{U} — Creature — Djinn Wizard — 3/2 — common
Megamorph {5}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, return target noncreature, nonland card from your graveyard to your hand.

## Lazotep Chancellor
{U}{B} — Creature — Zombie Wizard — 1/3 — uncommon
Whenever you discard a card, you may pay {1}. If you do, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## N'Yami-Class Mother Ship
{6} — Artifact — Vehicle — 5/7 — rare
Flying, vigilance, haste
Whenever this Vehicle deals combat damage to a player, look at the top card of your library. If it's a permanent card, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
Crew 3

## Infected Vermin
{2}{B} — Creature — Rat — 1/1 — uncommon
{2}{B}: This creature deals 1 damage to each creature and each player.
Threshold — {3}{B}: This creature deals 3 damage to each creature and each player. Activate only if there are seven or more cards in your graveyard.

## Barrage Tyrant
{4}{R} — Creature — Eldrazi — 5/3 — rare
Devoid (This card has no color.)
{2}{R}, Sacrifice another colorless creature: This creature deals damage equal to the sacrificed creature's power to any target.

## Etched Familiar
{2}{B} — Artifact Creature — Phyrexian Fox — 3/2 — common
When this creature dies, each opponent loses 2 life and you gain 2 life.

## Exoskeletal Armor
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +X/+X, where X is the number of creature cards in all graveyards.

## Bonebind Orator
{1}{B} — Creature — Squirrel Warlock Bard — 2/2 — common
{3}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

## Geistwave
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

## Callous Bloodmage
{2}{B} — Creature — Vampire Warlock — 2/1 — rare
When this creature enters, choose one —
• Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
• You draw a card and you lose 1 life.
• Exile target player's graveyard.

## Jagged Poppet
{1}{B}{R} — Creature — Ogre Warrior — 3/4 — uncommon
Whenever this creature is dealt damage, discard that many cards.
Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

## Emeritus of Woe // Demonic Tutor
{3}{B} // {1}{B} — Creature — Vampire Warlock // Sorcery — 5/4 — mythic
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
At the beginning of your end step, if two or more creatures died this turn, this creature becomes prepared. // Search your library for a card, put that card into your hand, then shuffle.

## Selective Snare
{X}{U} — Sorcery — uncommon
Return X target creatures of the creature type of your choice to their owner's hand.

## Wurm's Tooth
{2} — Artifact — uncommon
Whenever a player casts a green spell, you may gain 1 life.

## Cloudstone Curio
{3} — Artifact — mythic
Whenever a nonartifact permanent you control enters, you may return another permanent you control that shares a permanent type with it to its owner's hand.

## Basal Sliver
{2}{B} — Creature — Sliver — 2/2 — common
All Slivers have "Sacrifice this permanent: Add {B}{B}."

## Phantom Train
{3}{B} — Artifact — Vehicle — 4/4 — uncommon
Trample
Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle. It becomes a Spirit artifact creature in addition to its other types until end of turn.

## Farmer Cotton
{X}{G}{W} — Legendary Creature — Halfling Peasant — 1/1 — rare
When this creature enters, create X 1/1 white Halfling creature tokens and X Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Reverberating Summons
{1}{R} — Enchantment — uncommon
At the beginning of each combat, if you've cast two or more spells this turn, this enchantment becomes a 3/3 Monk creature with haste in addition to its other types until end of turn.
{1}{R}, Discard your hand, Sacrifice this enchantment: Draw two cards.

## Kitsune, Dragon's Daughter
{4}{U}{U} — Legendary Creature — Fox Warlock Avatar — 6/6 — rare
Vigilance
Whenever Kitsune enters or deals combat damage to a player, you may exchange control of two other target creatures controlled by different players.

## Commune with Dinosaurs
{G} — Sorcery — common
Look at the top five cards of your library. You may reveal a Dinosaur or land card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Silhana Ledgewalker
{1}{G} — Creature — Elf Rogue — 1/1 — common
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
This creature can't be blocked except by creatures with flying.

## Heliod's Punishment
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
This Aura enters with four task counters on it.
Enchanted creature can't attack or block. It loses all abilities and has "{T}: Remove a task counter from Heliod's Punishment. Then if it has no task counters on it, destroy Heliod's Punishment."

## Invade the City
{1}{U}{R} — Sorcery — uncommon
Amass Zombies X, where X is the number of instant and sorcery cards in your graveyard. (Put X +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Sanctum of All
{W}{U}{B}{R}{G} — Legendary Enchantment — Shrine — rare
At the beginning of your upkeep, you may search your library and/or graveyard for a Shrine card and put it onto the battlefield. If you search your library this way, shuffle.
If a triggered ability of another Shrine you control triggers while you control six or more Shrines, that ability triggers an additional time.

## The Last Ronin's Technique
{3}{W} — Instant — uncommon
Sneak {1}{W} (You may cast this spell for {1}{W} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Create three 1/1 white Ninja Turtle Spirit creature tokens. If this spell's sneak cost was paid, they enter tapped and attacking.

## Ajani, Wise Counselor
{3}{W}{W} — Legendary Planeswalker — Ajani — mythic
+2: You gain 1 life for each creature you control.
−3: Creatures you control get +2/+2 until end of turn.
−9: Put X +1/+1 counters on target creature, where X is your life total.

## Graaz, Unstoppable Juggernaut
{8} — Legendary Artifact Creature — Juggernaut — 7/5 — rare
Juggernauts you control attack each combat if able.
Juggernauts you control can't be blocked by Walls.
Other creatures you control have base power and toughness 5/3 and are Juggernauts in addition to their other creature types.

## Prying Eyes
{4}{U}{U} — Instant — common
Draw four cards, then discard two cards.

## Tidings of War
{R} — Sorcery — common
Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Demogorgon's Clutches
{2}{B} — Sorcery — uncommon
Target opponent discards two cards, mills two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

## Etched Host Doombringer
{4}{B} — Creature — Phyrexian Demon — 3/5 — common
When this creature enters, choose one —
• Target opponent loses 2 life and you gain 2 life.
• Choose target battle. If an opponent protects it, remove three defense counters from it. Otherwise, put three defense counters on it.

## Support Mission
{2}{G} — Enchantment — uncommon
Whenever a creature you control enters, put a quest counter on this enchantment. Put a +1/+1 counter on that creature. If this enchantment has five or more quest counters on it, instead put two +1/+1 counters on that creature.

## Blazing Torch
{1} — Artifact — Equipment — common
Equipped creature can't be blocked by Vampires or Zombies.
Equipped creature has "{T}, Sacrifice Blazing Torch: Blazing Torch deals 2 damage to any target."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Tithe
{W} — Instant — rare
Search your library for a Plains card. If target opponent controls more lands than you, you may search your library for an additional Plains card. Reveal those cards, put them into your hand, then shuffle.

## Dueling Rapier
{R} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+0.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Acolyte of Xathrid
{B} — Creature — Human Cleric — 0/1 — common
{1}{B}, {T}: Target player loses 1 life.

## Armored Scrapgorger
{1}{G} — Creature — Phyrexian Beast — 0/3 — uncommon
This creature gets +3/+0 as long as it has three or more oil counters on it.
{T}: Add one mana of any color.
Whenever this creature becomes tapped, exile target card from a graveyard and put an oil counter on this creature.

## Dovin's Dismissal
{2}{W}{U} — Instant — rare
Put up to one target tapped creature on top of its owner's library. You may search your library and/or graveyard for a card named Dovin, Architect of Law, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Dinosaurs on a Spaceship
{4}{R}{W} — Creature — Dinosaur — 7/7 — rare
Vigilance, trample
Other Dinosaurs you control get +1/+1 and have vigilance and trample.
Suspend 4—{3}{R}{W}
Whenever a time counter is removed from this card while it's exiled, create a 2/2 red and white Dinosaur creature token with flying and haste.

## Ceaseless Searblades
{3}{R} — Creature — Elemental Warrior — 2/4 — uncommon
Whenever you activate an ability of an Elemental, this creature gets +1/+0 until end of turn.

## Duskwatch Hunter
{2}{B/G} — Creature — Wolf — 3/1 — common
This creature can't be blocked by tokens.
When this creature enters, put a +1/+1 counter on target creature.

## South Pole Voyager
{1}{W} — Creature — Human Scout Ally — 2/2 — rare
Whenever this creature or another Ally you control enters, you gain 1 life. If this is the second time this ability has resolved this turn, draw a card.

## Ashiok, Nightmare Weaver
{1}{U}{B} — Legendary Planeswalker — Ashiok — mythic
+2: Exile the top three cards of target opponent's library.
−X: Put a creature card with mana value X exiled with Ashiok onto the battlefield under your control. That creature is a Nightmare in addition to its other types.
−10: Exile all cards from all opponents' hands and graveyards.

## Dreamspoiler Witches
{3}{B} — Creature — Faerie Wizard — 2/2 — common
Flying
Whenever you cast a spell during an opponent's turn, you may have target creature get -1/-1 until end of turn.

## Draconic Visitor
{3}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
If one or more artifact tokens would be created under your control, that many 5/5 red Dragon creature tokens with flying are created instead.

## Dichotomancy
{7}{U}{U} — Sorcery — rare
For each tapped nonland permanent target opponent controls, search that player's library for a card with the same name as that permanent. Put those cards onto the battlefield under your control, then that player shuffles.
Suspend 3—{1}{U}{U} (Rather than cast this card from your hand, you may pay {1}{U}{U} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Ghitu Firebreathing
{1}{R} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
{R}: Enchanted creature gets +1/+0 until end of turn.
{R}: Return this Aura to its owner's hand.

## Benthicore
{6}{U} — Creature — Elemental — 5/5 — uncommon
When this creature enters, create two 1/1 blue Merfolk Wizard creature tokens.
Tap two untapped Merfolk you control: Untap this creature. It gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Tempest Owl
{1}{U} — Creature — Bird — 1/2 — common
Kicker {4}{U} (You may pay an additional {4}{U} as you cast this spell.)
Flying
When this creature enters, if it was kicked, tap up to three target permanents.

## Kederekt Parasite
{B} — Creature — Horror — 1/1 — rare
Whenever an opponent draws a card, if you control a red permanent, you may have this creature deal 1 damage to that player.

## Wrong Turn
{2}{U} — Instant — rare
Target opponent gains control of target creature. (If an attacking or blocking creature changes controllers, it's removed from combat.)

## Binding Mummy
{1}{W} — Creature — Zombie — 2/2 — common
Whenever another Zombie you control enters, you may tap target artifact or creature.

## Dead Drop
{9}{B} — Sorcery — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Target player sacrifices two creatures of their choice.

## Golden Demise
{1}{B}{B} — Sorcery — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
All creatures get -2/-2 until end of turn. If you have the city's blessing, instead only creatures your opponents control get -2/-2 until end of turn.

## Guul Draz Mucklord
{2}{B} — Creature — Crocodile — 2/3 — common
When this creature dies, put a +1/+1 counter on target creature you control.

## Cunning Advisor
{3}{B} — Creature — Human Advisor — 1/1 — uncommon
{T}: Target opponent discards a card. Activate only during your turn, before attackers are declared.

## Fresh Start
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets -5/-0 and loses all abilities.

## Degavolver
{1}{W} — Creature — Volver — 1/1 — rare
Kicker {1}{B} and/or {R} (You may pay an additional {1}{B} and/or {R} as you cast this spell.)
If this creature was kicked with its {1}{B} kicker, it enters with two +1/+1 counters on it and with "Pay 3 life: Regenerate this creature."
If this creature was kicked with its {R} kicker, it enters with a +1/+1 counter on it and with first strike.

## Burst Lightning
{R} — Instant — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Burst Lightning deals 2 damage to any target. If this spell was kicked, it deals 4 damage instead.

## Elvish Doomsayer
{1}{B} — Creature — Elf Shaman — 1/1 — common
When this creature dies, each opponent discards a card.

## Psychic Transfer
{4}{U} — Sorcery — rare
If the difference between your life total and target player's life total is 5 or less, exchange life totals with that player.

## Living Lightning
{3}{R} — Creature — Elemental Shaman — 3/2 — uncommon
When this creature dies, return target instant or sorcery card from your graveyard to your hand.

## Cunning
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3.
When enchanted creature attacks or blocks, sacrifice this Aura at the beginning of the next cleanup step.

## Ixidor's Will
{2}{U} — Instant — common
Counter target spell unless its controller pays {2} for each Wizard on the battlefield.

## Bred for the Hunt
{1}{G}{U} — Enchantment — uncommon
Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, you may draw a card.

## Venser, the Sojourner
{3}{W}{U} — Legendary Planeswalker — Venser — mythic
+2: Exile target permanent you own. Return it to the battlefield under your control at the beginning of the next end step.
−1: Creatures can't be blocked this turn.
−8: You get an emblem with "Whenever you cast a spell, exile target permanent."

## Chelonian Tackle
{2}{G} — Sorcery — uncommon
Target creature you control gets +0/+10 until end of turn. Then it fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Henry Wu, InGen Geneticist
{B}{G}{U} — Legendary Creature — Human Scientist — 1/4 — rare
Henry Wu and other Human creatures you control have exploit. (When a creature with exploit enters, you may sacrifice a creature.)
Whenever a creature you control exploits a non-Human creature, draw a card. If the exploited creature had power 3 or greater, create a Treasure token.

## Path of Peril
{1}{B}{B} — Sorcery — rare
Cleave {4}{W}{B} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Destroy all creatures [with mana value 2 or less].

## Rampaging Growth
{3}{G} — Instant — uncommon
Search your library for a basic land card, put it onto the battlefield, then shuffle. Until end of turn, that land becomes a 4/3 Insect creature with reach and haste. It's still a land.

## Fylamarid
{1}{U}{U} — Creature — Squid Beast — 1/3 — uncommon
Flying
This creature can't be blocked by blue creatures.
{U}: Target creature becomes blue until end of turn.

## Flow State
{1}{U} — Sorcery — uncommon
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. If there is an instant card and a sorcery card in your graveyard, instead put two of them into your hand and the rest on the bottom of your library in any order.

## Vivien's Grizzly
{2}{G} — Creature — Bear Spirit — 2/3 — common
{3}{G}: Look at the top card of your library. If it's a creature or planeswalker card, you may reveal it and put it into your hand. If you don't put the card into your hand, put it on the bottom of your library.

## Shrine of Loyal Legions
{2} — Artifact — uncommon
At the beginning of your upkeep and whenever you cast a white spell, put a charge counter on this artifact.
{3}, {T}, Sacrifice this artifact: Create a 1/1 colorless Phyrexian Myr artifact creature token for each charge counter on this artifact.

## Guided Passage
{G}{U}{R} — Sorcery — rare
Reveal the cards in your library. An opponent chooses from among them a creature card, a land card, and a noncreature, nonland card. You put the chosen cards into your hand. Then shuffle.

## Sworn Defender
{2}{W}{W} — Creature — Human Knight — 1/3 — rare
{1}: This creature's power becomes the toughness of target creature blocking or being blocked by this creature minus 1 until end of turn, and its toughness becomes 1 plus the power of that creature until end of turn.

## Haunting Voyage
{4}{B}{B} — Sorcery — mythic
Choose a creature type. Return up to two creature cards of that type from your graveyard to the battlefield. If this spell was foretold, return all creature cards of that type from your graveyard to the battlefield instead.
Foretell {5}{B}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Thicket Elemental
{3}{G}{G} — Creature — Elemental — 4/4 — rare
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
When this creature enters, if it was kicked, you may reveal cards from the top of your library until you reveal a creature card. If you do, put that card onto the battlefield and shuffle all other cards revealed this way into your library.

## Joraga Invocation
{4}{G}{G} — Sorcery — uncommon
Each creature you control gets +3/+3 until end of turn and must be blocked this turn if able.

## Veilstone Amulet
{3} — Artifact — rare
Whenever you cast a spell, creatures you control can't be the targets of spells or abilities your opponents control this turn.

## Riptide Director
{2}{U}{U} — Creature — Human Wizard — 2/3 — rare
{2}{U}{U}, {T}: Draw a card for each Wizard you control.

## Through the Breach
{4}{R} — Instant — Arcane — mythic
You may put a creature card from your hand onto the battlefield. That creature gains haste. Sacrifice that creature at the beginning of the next end step.
Splice onto Arcane {2}{R}{R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Harmonious Emergence
{3}{G} — Enchantment — Aura — common
Enchant land you control
Enchanted land is a 4/5 green Spirit creature with vigilance and haste. It's still a land.
If enchanted land would be destroyed, instead sacrifice this Aura and that land gains indestructible until end of turn.

## Dromar, the Banisher
{3}{W}{U}{B} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Dromar deals combat damage to a player, you may pay {2}{U}. If you do, choose a color, then return all creatures of that color to their owners' hands.

## Grave Researcher // Reanimate
{2}{B} // {B} — Creature — Troll Warlock // Sorcery — 3/3 — rare
At the beginning of your upkeep, surveil 1. Then if there are three or more creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

## Aquus Steed
{3}{U} — Creature — Beast — 1/3 — uncommon
{2}{U}, {T}: Target creature gets -2/-0 until end of turn.

## Teshar, Ancestor's Apostle
{3}{W} — Legendary Creature — Bird Cleric — 2/2 — uncommon
Flying
Whenever you cast a historic spell, return target creature card with mana value 3 or less from your graveyard to the battlefield. (Artifacts, legendaries, and Sagas are historic.)

## Savage Order
{2}{G}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature with power 4 or greater.
Search your library for a Dinosaur creature card, put it onto the battlefield, then shuffle. It gains indestructible until your next turn.

## Murderous Spoils
{5}{B} — Instant — uncommon
Destroy target nonblack creature. It can't be regenerated. You gain control of all Equipment that were attached to it. (This effect lasts indefinitely.)

## Ty Lee, Chi Blocker
{2}{U} — Legendary Creature — Human Performer Ally — 2/1 — rare
Flash
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When Ty Lee enters, tap up to one target creature. It doesn't untap during its controller's untap step for as long as you control Ty Lee.

## Satyr Nyx-Smith
{2}{R} — Creature — Satyr Shaman — 2/1 — uncommon
Haste
Inspired — Whenever this creature becomes untapped, you may pay {2}{R}. If you do, create a 3/1 red Elemental enchantment creature token with haste.

## Transporter Malfunction
{1}{R} — Sorcery — uncommon
Transporter Malfunction deals 3 damage to any target.
Beam me up {3}{R}{R}{R} (You may cast this card from your graveyard for {3}{R}{R}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Haakon, Stromgald Scourge
{1}{B}{B} — Legendary Creature — Zombie Knight — 3/3 — rare
You may cast this card from your graveyard, but not from anywhere else.
As long as Haakon is on the battlefield, you may cast Knight spells from your graveyard.
When Haakon dies, you lose 2 life.

## Temper
{X}{1}{W} — Instant — uncommon
Prevent the next X damage that would be dealt to target creature this turn. For each 1 damage prevented this way, put a +1/+1 counter on that creature.

## Starwinder
{5}{U}{U} — Creature — Leviathan — 7/7 — rare
Whenever a creature you control deals combat damage to a player, you may draw that many cards.
Warp {2}{U}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Boneyard Parley
{5}{B}{B} — Sorcery — mythic
Exile up to five target creature cards from graveyards. An opponent separates those cards into two piles. Put all cards from the pile of your choice onto the battlefield under your control and the rest into their owners' graveyards.

## Temporal Conqueror
{2}{G} — Creature — Na'kuhl Warrior — 2/3 — common
When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

## Resentful Revelation
{1}{B} — Sorcery — common
Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Rampart Smasher
{R/G}{R/G}{R/G}{R/G} — Creature — Giant — 5/5 — uncommon
This creature can't be blocked by Knights or Walls.

## Firja, Judge of Valor
{2}{W}{B}{B} — Legendary Creature — Angel Cleric — 2/4 — uncommon
Flying, lifelink
Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Acolyte Hybrid
{2}{R} — Creature — Tyranid Human — 2/2 — uncommon
Heavy Rock Cutter — Whenever this creature attacks, destroy up to one target artifact. If an artifact is destroyed this way, its controller draws a card.

## Celebrate the Mountain-king
{3}{W} — Enchantment — uncommon
When this enchantment enters, for each opponent, exile up to one target nonland permanent that player controls until this enchantment leaves the battlefield.
When this enchantment enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Tempered in Solitude
{1}{R} — Enchantment — uncommon
Whenever a creature you control attacks alone, exile the top card of your library. You may play that card this turn.

## Crosis's Catacombs
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {U}, {B}, or {R}.

## Warrior's Charge
{2}{W} — Sorcery — common
Creatures you control get +1/+1 until end of turn.

## Armadillo Cloak
{1}{G}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has trample.
Whenever enchanted creature deals damage, you gain that much life.

## Rimekin Recluse
{2}{U} — Creature — Elemental Wizard — 3/2 — uncommon
When this creature enters, return up to one other target creature to its owner's hand.

## Worthy Cost
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Exile target creature or planeswalker.

## Naiad of Hidden Coves
{2}{U} — Enchantment Creature — Nymph — 2/3 — common
During turns other than yours, spells you cast cost {1} less to cast.

## Cemetery Gatekeeper
{1}{R} — Creature — Vampire — 2/1 — mythic
First strike
When this creature enters, exile a card from a graveyard.
Whenever a player plays a land or casts a spell, if it shares a card type with the exiled card, this creature deals 2 damage to that player.

## Hyperion Blacksmith
{1}{R}{R} — Creature — Human Artificer — 2/2 — uncommon
{T}: You may tap or untap target artifact an opponent controls.

## Assault Intercessor
{1}{W}{B} — Creature — Astartes Warrior — 3/2 — rare
First strike, menace
Chainsword — Whenever a creature an opponent controls dies, that player loses 2 life.

## Brotherhood Scribe
{1}{W} — Creature — Human Artificer — 1/3 — rare
Metalcraft — {T}: You get {E} (an energy counter). Activate only if you control three or more artifacts.
Whenever you get one or more {E} during your turn, creatures you control get +1/+1 until end of turn.

## War-Torch Goblin
{R} — Creature — Goblin Warrior — 1/1 — common
{R}, Sacrifice this creature: It deals 2 damage to target blocking creature.

## Commune with the Gods
{1}{G} — Sorcery — common
Reveal the top five cards of your library. You may put a creature or enchantment card from among them into your hand. Put the rest into your graveyard.

## Mana Leak
{1}{U} — Instant — common
Counter target spell unless its controller pays {3}.

## Battle Frenzy
{2}{R} — Instant — common
Green creatures you control get +1/+1 until end of turn.
Nongreen creatures you control get +1/+0 until end of turn.

## Drider
{4}{B} — Creature — Elf Spider — 4/3 — uncommon
Reach
Whenever this creature deals combat damage to a player, create a 2/1 black Spider creature token with reach and menace.

## Latch Seeker
{1}{U}{U} — Creature — Spirit — 3/1 — uncommon
This creature can't be blocked.

## Vortex Elemental
{U} — Creature — Elemental — 0/1 — uncommon
{U}: Put this creature and each creature blocking or blocked by it on top of their owners' libraries, then those players shuffle.
{3}{U}{U}: Target creature blocks this creature this turn if able.

## Halcyon Glaze
{1}{U}{U} — Enchantment — uncommon
Whenever you cast a creature spell, this enchantment becomes a 4/4 Illusion creature with flying in addition to its other types until end of turn.

## Luxior, Giada's Gift
{1} — Legendary Artifact — Equipment — mythic
Equipped creature gets +1/+1 for each counter on it.
Equipped permanent isn't a planeswalker and is a creature in addition to its other types. (Loyalty abilities can still be activated.)
Equip planeswalker {1}
Equip {3}

## Zhentarim Bandit
{1}{B} — Creature — Halfling Rogue — 2/1 — common
Whenever this creature attacks, you may pay 1 life. If you do, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Narod, the Beige Flower
{W}{U}{B} — Legendary Creature — Plant Rogue — 0/5 — rare
Each creature assigns combat damage equal to its mana value rather than its power.

## Lightning Helix
{R}{W} — Instant — uncommon
Lightning Helix deals 3 damage to any target and you gain 3 life.

## Black Market Tycoon
{R}{G} — Creature — Cat Rogue — 2/2 — rare
At the beginning of your upkeep, this creature deals 2 damage to you for each Treasure you control.
{T}: Create a Treasure token.

## Sigiled Skink
{1}{R} — Creature — Lizard — 2/1 — common
Whenever this creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Wasp of the Bitter End
{1}{B} — Creature — Insect Horror — 2/1 — uncommon
Flying
Whenever you cast a Bolas planeswalker spell, you may sacrifice this creature. If you do, destroy target creature.

## Hired Claw
{R} — Creature — Lizard Mercenary — 1/2 — rare
Whenever you attack with one or more Lizards, this creature deals 1 damage to target opponent.
{1}{R}: Put a +1/+1 counter on this creature. Activate only if an opponent lost life this turn and only once each turn.

## Lathnu Hellion
{2}{R} — Creature — Hellion — 4/4 — rare
Haste
When this creature enters, you get {E}{E} (two energy counters).
At the beginning of your end step, sacrifice this creature unless you pay {E}{E}.

## Ceta Disciple
{U} — Creature — Merfolk Wizard — 1/1 — common
{R}, {T}: Target creature gets +2/+0 until end of turn.
{G}, {T}: Add one mana of any color.

## Rumbling Aftershocks
{4}{R} — Enchantment — uncommon
Whenever you cast a kicked spell, you may have this enchantment deal damage to any target equal to the number of times that spell was kicked.

## Wojek Investigator
{2}{W} — Creature — Angel Detective — 2/4 — rare
Flying, vigilance
At the beginning of your upkeep, investigate once for each opponent who has more cards in hand than you. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Lamplighter of Selhoff
{4}{U} — Creature — Zombie Horror — 3/5 — common
When this creature enters, if you control another Zombie, you may draw a card. If you do, discard a card.

## Mister Immortal
{1}{G} — Legendary Creature — Mutant Hero — 2/1 — rare
{2}{G}: Return this card from your graveyard or from exile to the battlefield tapped.

## Peat Bog
(no cost) — Land — common
This land enters tapped with two depletion counters on it.
{T}, Remove a depletion counter from this land: Add {B}{B}. If there are no depletion counters on this land, sacrifice it.

## Creepy Doll
{5} — Artifact Creature — Construct — 1/1 — rare
Indestructible
Whenever this creature deals combat damage to a creature, flip a coin. If you win the flip, destroy that creature.

## Thraben Standard Bearer
{W} — Creature — Human Soldier — 1/1 — common
{1}{W}, {T}, Discard a card: Create a 1/1 white Human Soldier creature token.

## Omen of the Sea
{1}{U} — Enchantment — common
Flash (You may cast this spell any time you could cast an instant.)
When this enchantment enters, scry 2, then draw a card.
{2}{U}, Sacrifice this enchantment: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Ruthless Lawbringer
{1}{W}{B} — Creature — Vampire Assassin — 3/2 — uncommon
When this creature enters, you may sacrifice another creature. When you do, destroy target nonland permanent.

## Griffin Aerie
{1}{W} — Enchantment — uncommon
At the beginning of your end step, if you gained 3 or more life this turn, create a 2/2 white Griffin creature token with flying.

## Kinscaer Sentry
{1}{W} — Creature — Kithkin Soldier — 2/2 — rare
First strike, lifelink
Whenever this creature attacks, you may put a creature card with mana value X or less from your hand onto the battlefield tapped and attacking, where X is the number of attacking creatures you control.

## Reverent Hoplite
{4}{W} — Creature — Human Soldier — 1/2 — uncommon
When this creature enters, create a number of 1/1 white Human Soldier creature tokens equal to your devotion to white. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)

## Sunstreak Phoenix
{2}{R}{R} — Creature — Phoenix — 4/2 — mythic
Flying
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, you may pay {1}{R}. If you do, return this card from your graveyard to the battlefield tapped.

## Corpse Explosion
{1}{B}{R} — Sorcery — rare
As an additional cost to cast this spell, exile a creature card from your graveyard.
Corpse Explosion deals damage equal to the exiled card's power to each creature and each planeswalker.

## Fight as One
{W} — Instant — uncommon
Choose one or both —
• Target Human creature you control gets +1/+1 and gains indestructible until end of turn.
• Target non-Human creature you control gets +1/+1 and gains indestructible until end of turn.

## Take Vengeance
{1}{W} — Sorcery — common
Destroy target tapped creature.

## Zuri, Warrior of Wakanda
{1}{G} — Legendary Creature — Human Warrior Hero — 2/2 — rare
Trample
Whenever you cast an artifact spell with mana value 4 or greater, put a +1/+1 counter on each creature you control.

## Aspect of Lamprey
{3}{B} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, target opponent discards two cards.
Enchanted creature has lifelink.

## Pack Hunt
{3}{G} — Sorcery — rare
Search your library for up to three cards with the same name as target creature, reveal them, put them into your hand, then shuffle.

## Tyrannize
{3}{B/R}{B/R} — Sorcery — rare
Target player discards their hand unless they pay 7 life.

## Ominous Sphinx
{3}{U}{U} — Creature — Sphinx — 4/4 — uncommon
Flying
Whenever you cycle or discard a card, target creature an opponent controls gets -2/-0 until end of turn.

## Pain Magnification
{1}{B}{R} — Enchantment — uncommon
Whenever an opponent is dealt 3 or more damage by a single source, that player discards a card.

## Tremor
{R} — Sorcery — common
Tremor deals 1 damage to each creature without flying.

## Chill to the Bone
{3}{B} — Instant — common
Destroy target nonsnow creature.

## Gristleback
{2}{G} — Creature — Boar Beast — 2/2 — uncommon
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
Sacrifice this creature: You gain life equal to this creature's power.

## Smuggler's Copter
{2} — Artifact — Vehicle — 3/3 — rare
Flying
Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Archangel Elspeth
{2}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+1: Create a 1/1 white Soldier creature token with lifelink.
−2: Put two +1/+1 counters on target creature. It becomes an Angel in addition to its other types and gains flying.
−6: Return all nonland permanent cards with mana value 3 or less from your graveyard to the battlefield.

## B'Elanna Torres, Scrapper
{1}{U}{R} — Legendary Creature — Klingon Human Artificer — 2/2 — rare
Vigilance, trample
{2}, {T}: Surveil 2, then you may reveal the top card of your library. If an artifact card is revealed this way, draw a card. If you don't draw a card this way, put two +1/+1 counters on B'Elanna Torres.

## Blood Curdle
{3}{B} — Instant — common
Destroy target creature. Put a menace counter on a creature you control. (It can't be blocked except by two or more creatures.)

## Clout of the Dominus
{U/R} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
As long as enchanted creature is red, it gets +1/+1 and has haste.

## Basic Conjuration
{1}{G}{G} — Sorcery — Lesson — rare
Look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. You gain 3 life.

## Jeskai Charm
{U}{R}{W} — Instant — uncommon
Choose one —
• Put target creature on top of its owner's library.
• Jeskai Charm deals 4 damage to target opponent or planeswalker.
• Creatures you control get +1/+1 and gain lifelink until end of turn.

## Springleaf Drum
{1} — Artifact — uncommon
{T}, Tap an untapped creature you control: Add one mana of any color.

## Boros Elite
{W} — Creature — Human Soldier — 1/1 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gets +2/+2 until end of turn.

## Chained Brute
{1}{R} — Creature — Devil — 4/3 — uncommon
This creature doesn't untap during your untap step.
{1}, Sacrifice another creature: Untap this creature. Activate only during your turn.

## Incendiary Flow
{1}{R} — Sorcery — uncommon
Incendiary Flow deals 3 damage to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Clergy en-Vec
{1}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Chainflinger
{3}{R} — Creature — Beast — 2/2 — common
{1}{R}, {T}: This creature deals 1 damage to any target.
Threshold — {2}{R}, {T}: This creature deals 2 damage to any target. Activate only if there are seven or more cards in your graveyard.

## Take for a Ride
{2}{R} — Sorcery — uncommon
Take for a Ride has flash as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Virus Beetle
{1}{B} — Artifact Creature — Insect — 1/1 — common
When this creature enters, each opponent discards a card.

## Overwhelming Stampede
{3}{G}{G} — Sorcery — rare
Until end of turn, creatures you control gain trample and get +X/+X, where X is the greatest power among creatures you control.

## Clinging Darkness
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -4/-1.

## Power Armor
{4} — Artifact — uncommon
Domain — {3}, {T}: Target creature gets +1/+1 until end of turn for each basic land type among lands you control.

## Ironshell Beetle
{1}{G} — Creature — Insect — 1/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Pyromancer's Swath
{2}{R} — Enchantment — rare
If an instant or sorcery source you control would deal damage to a permanent or player, it deals that much damage plus 2 to that permanent or player instead.
At the beginning of each end step, discard your hand.

## Roku's Mastery
{X}{R}{R} — Instant — uncommon
Roku's Mastery deals X damage to target creature. If X is 4 or more, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Glint-Eye Nephilim
{U}{B}{R}{G} — Creature — Nephilim — 2/2 — rare
Whenever this creature deals combat damage to a player, draw that many cards.
{1}, Discard a card: This creature gets +1/+1 until end of turn.

## Quest for the Necropolis
{B} — Enchantment — uncommon
Landfall — Whenever a land you control enters, put a quest counter on this enchantment.
{5}{B}, Sacrifice this enchantment: Put target creature card from a graveyard onto the battlefield under your control. This ability costs {1} less to activate for each quest counter on this enchantment. Activate only as a sorcery.

## Opportunity
{4}{U}{U} — Instant — uncommon
Target player draws four cards.

## Quietus Spike
{3} — Artifact — Equipment — rare
Equipped creature has deathtouch.
Whenever equipped creature deals combat damage to a player, that player loses half their life, rounded up.
Equip {3}

## Inner Demons Gangsters
{3}{B} — Creature — Human Rogue Villain — 3/4 — common
Discard a card: This creature gets +1/+0 and gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

## Camera Launcher
{3} — Artifact Creature — Construct — 2/2 — common
Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

## Grand Entryway // Elegant Rotunda
{1}{W} // {2}{W} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, create a 1/1 white Glimmer enchantment creature token.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, put a +1/+1 counter on each of up to two target creatures.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Wan Shi Tong, Librarian
{X}{U}{U} — Legendary Creature — Bird Spirit — 1/1 — mythic
Flash
Flying, vigilance
When Wan Shi Tong enters, put X +1/+1 counters on him. Then draw half X cards, rounded down.
Whenever an opponent searches their library, put a +1/+1 counter on Wan Shi Tong and draw a card.

## Heightened Awareness
{3}{U}{U} — Enchantment — rare
As this enchantment enters, discard your hand.
At the beginning of your draw step, draw an additional card.

## Ethereal Ambush
{3}{G}{U} — Instant — common
Manifest the top two cards of your library. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Urza's Engine
{5} — Artifact Creature — Juggernaut — 1/5 — uncommon
Trample
{3}: This creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
{3}: Attacking creatures banded with this creature gain trample until end of turn.

## Sledge-Class Seedship
{2}{G} — Artifact — Spacecraft — 4/5 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying
Whenever this Spacecraft attacks, you may put a creature card from your hand onto the battlefield.

## Stir the Pride
{4}{W} — Instant — uncommon
Choose one —
• Creatures you control get +2/+2 until end of turn.
• Until end of turn, creatures you control gain "Whenever this creature deals damage, you gain that much life."
Entwine {1}{W} (Choose both if you pay the entwine cost.)

## Autumn Willow, Harmony
{3}{G}{G} — Legendary Creature — Avatar — 3/3 — rare
Hexproof
When Autumn Willow enters, create a 1/1 green Forest Dryad land creature token. (It's affected by summoning sickness.)
Whenever you tap a land creature for mana, add an additional {G}.

## Jeskai Barricade
{1}{W} — Creature — Wall — 0/4 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Defender
When this creature enters, you may return another target creature you control to its owner's hand.

## Giant's Ire
{3}{R} — Kindred Sorcery — Giant — common
Giant's Ire deals 4 damage to target player or planeswalker. If you control a Giant, draw a card.

## Skyseer's Chariot
{1}{W} — Artifact — Vehicle — 3/3 — rare
Flying
As this Vehicle enters, choose a nonland card name.
Activated abilities of sources with the chosen name cost {2} more to activate.
Crew 2

## Cavalry Master
{2}{W}{W} — Creature — Human Knight — 3/3 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
Other creatures you control with flanking have flanking. (Each instance of flanking triggers separately.)

## Anim Pakal, Thousandth Moon
{1}{R}{W} — Legendary Creature — Human Soldier — 1/2 — rare
Whenever you attack with one or more non-Gnome creatures, put a +1/+1 counter on Anim Pakal, then create X 1/1 colorless Gnome artifact creature tokens that are tapped and attacking, where X is the number of +1/+1 counters on Anim Pakal.

## Omo, Queen of Vesuva
{2}{G/U} — Legendary Creature — Shapeshifter Noble — 1/5 — mythic
Whenever Omo enters or attacks, put an everything counter on each of up to one target land and up to one target creature.
Each land with an everything counter on it is every land type in addition to its other types.
Each nonland creature with an everything counter on it is every creature type.

## Minions' Murmurs
{2}{B}{B} — Sorcery — uncommon
You draw X cards and you lose X life, where X is the number of creatures you control.

## Wave of Terror
{2}{B} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your draw step, destroy each creature with mana value equal to the number of age counters on this enchantment. They can't be regenerated.

## Bombadil's Song
{1}{G} — Instant — common
Target creature you control gets +1/+1 and gains hexproof until end of turn. The Ring tempts you. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Imaginary Pet
{1}{U} — Creature — Illusion — 4/4 — rare
At the beginning of your upkeep, if you have a card in hand, return this creature to its owner's hand.

## Paradise Druid
{1}{G} — Creature — Elf Druid — 2/1 — uncommon
This creature has hexproof as long as it's untapped. (It can't be the target of spells or abilities your opponents control.)
{T}: Add one mana of any color.

## Quicksilver Elemental
{3}{U}{U} — Creature — Elemental — 3/4 — rare
{U}: This creature gains all activated abilities of target creature until end of turn. (If any of the abilities use that creature's name, use this creature's name instead.)
You may spend blue mana as though it were mana of any color to pay the activation costs of this creature's abilities.

## Summit Apes
{3}{G} — Creature — Ape — 5/2 — uncommon
As long as you control a Mountain, this creature has menace. (It can't be blocked except by two or more creatures.)

## Hollow One
{5} — Artifact Creature — Golem — 4/4 — rare
This spell costs {2} less to cast for each card you've cycled or discarded this turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Tiger-Tribe Hunter
{3}{R}{R} — Creature — Human Barbarian — 4/4 — uncommon
Trample
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to target creature.

## Kemba's Banner
{3}{W} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +1/+1 for each creature you control.
Equip {2}{W}

## Double Vision
{3}{R}{R} — Enchantment — rare
Whenever you cast your first instant or sorcery spell each turn, copy that spell. You may choose new targets for the copy.

## Shefet Dunes
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{T}, Pay 1 life: Add {W}.
{2}{W}{W}, {T}, Sacrifice a Desert: Creatures you control get +1/+1 until end of turn. Activate only as a sorcery.

## The Underworld Cookbook
{1} — Artifact — Book — uncommon
{T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

## Hulking Cyclops
{3}{R}{R} — Creature — Cyclops — 5/5 — uncommon
This creature can't block.

## Mortify
{1}{W}{B} — Instant — uncommon
Destroy target creature or enchantment.

## Slith Firewalker
{R}{R} — Creature — Slith — 1/1 — uncommon
Haste
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Awaken the Inferno
{4}{R} — Sorcery — common
Awaken the Inferno deals 6 damage to target creature or planeswalker an opponent controls. Put a +1/+1 counter on up to one target creature you control.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Moss-Pit Skeleton
{B}{G} — Creature — Plant Skeleton — 2/2 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
If this creature was kicked, it enters with three +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on a creature you control, if this card is in your graveyard, you may put this card on top of your library.

## Pox Plague
{B}{B}{B}{B}{B} — Sorcery — rare
Each player loses half their life, then discards half the cards in their hand, then sacrifices half the permanents they control of their choice. Round down each time.

## Plummet
{1}{G} — Instant — common
Destroy target creature with flying.

## Beastrider Vanguard
{1}{G} — Creature — Human Knight — 2/2 — common
{4}{G}: Look at the top three cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Dead Ringers
{4}{B} — Sorcery — common
Destroy two target nonblack creatures unless either one is a color the other isn't. They can't be regenerated.

## Jolrael, Voice of Zhalfir
{2}{G}{U} — Legendary Creature — Human Druid — 3/3 — rare
At the beginning of combat on your turn, up to one target land you control becomes an X/X green and blue Bird creature with flying and haste until end of turn, where X is the number of cards in your hand. It's still a land.
Whenever a land creature you control deals combat damage to a player, draw a card.

## Tamiyo's Safekeeping
{G} — Instant — common
Target permanent you control gains hexproof and indestructible until end of turn. You gain 2 life. (A permanent with hexproof and indestructible can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

## White Shield Crusader
{W}{W} — Creature — Human Knight — 2/1 — uncommon
Protection from black
{W}: This creature gains flying until end of turn.
{W}{W}: This creature gets +1/+0 until end of turn.

## Daretti, Rocketeer Engineer
{4}{R} — Legendary Creature — Goblin Artificer — */5 — rare
Daretti's power is equal to the greatest mana value among artifacts you control.
Whenever Daretti enters or attacks, choose target artifact card in your graveyard. You may sacrifice an artifact. If you do, return the chosen card to the battlefield.

## Corpse Hauler
{1}{B} — Creature — Human Rogue — 2/1 — common
{2}{B}, Sacrifice this creature: Return target creature card from your graveyard to your hand.

## Deepwood Wolverine
{G} — Creature — Wolverine — 1/1 — common
Whenever this creature becomes blocked, it gets +2/+0 until end of turn.

## Infested Roothold
{4}{G} — Creature — Wall — 0/3 — uncommon
Defender (This creature can't attack.)
Protection from artifacts
Whenever an opponent casts an artifact spell, you may create a 1/1 green Insect creature token.
