# Pairing audit cycle-014b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-014b/A1.txt.

## What the tags mean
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
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters` is for cards that want creatures with counters on them.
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
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says "instant or sorcery" asks for `spells` instead.
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C011
**Dreg Recycler** {1}{B} — Creature — Phyrexian Beast 2/2
> {T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`

**P011a** — for `tokens` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

**P011b** — for `tokens` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P011c** — for `death-trigger` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P011d** — for `death-trigger` the engine would bring:
**Filigree Familiar** {3} — Artifact Creature — Fox 2/2
> When this creature enters, you gain 2 life.
> When this creature dies, draw a card.

**P011e** — for `death-payoff` the engine would bring:
**Vein Ripper** {3}{B}{B}{B} — Creature — Vampire Assassin 6/5
> Flying
> Ward—Sacrifice a creature.
> Whenever a creature dies, target opponent loses 2 life and you gain 2 life.

**P011f** — for `death-payoff` the engine would bring:
**Black Market** {3}{B}{B} — Enchantment
> Whenever a creature dies, put a charge counter on this enchantment.
> At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

---

### C020
**Cyclops Superconductor** {1}{U}{R} — Creature — Cyclops Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you get {E}{E}{E} (three energy counters).
> When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

The engine says it looks for: `noncreature`, `sac-outlet`

**P020a** — for `noncreature` the engine would bring:
**Seismic Shift** {3}{R} — Sorcery
> Destroy target land. Up to two target creatures can't block this turn.

**P020b** — for `noncreature` the engine would bring:
**Colossal Might** {R}{G} — Instant
> Target creature gets +4/+2 and gains trample until end of turn.

**P020c** — for `sac-outlet` the engine would bring:
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

**P020d** — for `sac-outlet` the engine would bring:
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

---

### C049
**Swooping Pteranodon** {3}{R}{W} — Creature — Dinosaur 3/3
> Flying, haste
> Whenever this creature or another Dinosaur you control with flying enters, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains flying and haste until end of turn. At the beginning of the next end step, target land deals 3 damage to that creature.

The engine says it looks for: `sac-outlet`, `saboteur`, `tribe-dinosaur`

**P049a** — for `saboteur` the engine would bring:
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

**P049b** — for `saboteur` the engine would bring:
**Crimson Caravaneer** {2}{R} — Creature — Human Scout 1/2
> Double strike, trample
> Whenever this creature deals combat damage to a player, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P049c** — for `tribe-dinosaur` the engine would bring:
**Panicked Altisaur** {4}{R} — Creature — Dinosaur 4/5
> Reach
> {T}: This creature deals 2 damage to each opponent.

**P049d** — for `tribe-dinosaur` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

**P049e** — for `sac-outlet` the engine would bring:
**Butcher of the Horde** {1}{R}{W}{B} — Creature — Demon 5/4
> Flying
> Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

**P049f** — for `sac-outlet` the engine would bring:
**Thud** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Thud deals damage equal to the sacrificed creature's power to any target.

---

### C057
**Teysa, Orzhov Scion** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Sacrifice three white creatures: Exile target creature.
> Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `tokens`, `death-trigger`, `has:creature+black`, `death-payoff`

**P057a** — for `tokens` the engine would bring:
**Warchanter Skald** {2}{W} — Creature — Dwarf Cleric 2/3
> Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

**P057b** — for `tokens` the engine would bring:
**Grim Reaper's Scythe** {2}{B} — Legendary Artifact
> Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
> {3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P057c** — for `has:creature+black` the engine would bring:
**Marvo, Deep Operative** {3}{U}{B} — Legendary Creature — Octopus Rogue 1/8
> Whenever Marvo attacks, clash with defending player. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)
> Whenever you win a clash, draw a card. Then you may cast a spell from your hand with mana value 8 or less without paying its mana cost.

**P057d** — for `has:creature+black` the engine would bring:
**Starscape Cleric** {1}{B} — Creature — Bat Cleric 2/1
> Offspring {2}{B} (You may pay an additional {2}{B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Flying
> This creature can't block.
> Whenever you gain life, each opponent loses 1 life.

**P057e** — for `death-payoff` the engine would bring:
**Battle-Scarred Survivalist** {1}{B} — Creature — Klingon Scout 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature dies, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P057f** — for `death-payoff` the engine would bring:
**Sadistic Glee** {B} — Enchantment — Aura
> Enchant creature
> Whenever a creature dies, put a +1/+1 counter on enchanted creature.

---

### C059
**Hellish Sideswipe** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `vehicles`, `has:card+treasure|food|clues`, `death-payoff`

**P059a** — for `vehicles` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059b** — for `vehicles` the engine would bring:
**Sleek Schooner** {3} — Artifact — Vehicle 4/3
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059c** — for `death-payoff` the engine would bring:
**Warteye Witch** {2}{B} — Creature — Goblin Shaman 3/2
> Whenever this creature or another creature you control dies, scry 1.

**P059d** — for `death-payoff` the engine would bring:
**Kinzu of the Bleak Coven** {4}{B} — Legendary Creature — Phyrexian Vampire 5/4
> Flying
> Whenever another nontoken creature you control dies, you may pay 2 life and exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and has toxic 1. (Players dealt combat damage by it also get a poison counter.)

**P059e** — for `has:card+treasure|food|clues` the engine would bring:
**Foreboding Fruit** {2}{B} — Sorcery
> Target player draws two cards and loses 2 life.
> Adamant — If at least three black mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P059f** — for `has:card+treasure|food|clues` the engine would bring:
**Bake into a Pie** {2}{B}{B} — Instant
> Destroy target creature. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C067
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

The engine says it looks for: `opp-discard`, `discard`

**P067a** — for `opp-discard` the engine would bring:
**Strands of Undeath** {3}{B} — Enchantment — Aura
> Enchant creature
> When this Aura enters, target player discards two cards.
> {B}: Regenerate enchanted creature.

**P067b** — for `opp-discard` the engine would bring:
**Soul Search** {W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the card's mana value is 1 or less, create a 1/1 white and black Spirit creature token with flying.

**P067c** — for `discard` the engine would bring:
**Bloodvial Purveyor** {2}{B}{B} — Creature — Vampire 5/6
> Flying, trample
> Whenever an opponent casts a spell, that player creates a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, it gets +1/+0 until end of turn for each Blood token defending player controls.

**P067d** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

---

### C077
**Embrace Oblivion** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Spacecraft.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`

**P077a** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P077b** — for `death-trigger` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P077c** — for `has:card+treasure|food|clues` the engine would bring:
**Boneyard Desecrator** {3}{B} — Creature — Zombie Mercenary 3/4
> Menace
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P077d** — for `has:card+treasure|food|clues` the engine would bring:
**Fain, the Broker** {2}{B} — Legendary Creature — Human Warlock 3/3
> {T}, Sacrifice a creature: Put two +1/+1 counters on target creature.
> {T}, Remove a counter from a creature you control: Create a Treasure token.
> {T}, Sacrifice an artifact: Create a 2/1 white and black Inkling creature token with flying.
> {3}{B}: Untap Fain.

**P077e** — for `death-payoff` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P077f** — for `death-payoff` the engine would bring:
**Bastion of Remembrance** {2}{B} — Enchantment
> When this enchantment enters, create a 1/1 white Human Soldier creature token.
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

---

### C088
**Vanguard of the Rose** {1}{W} — Creature — Vampire Knight 3/1
> {1}, Sacrifice another creature or artifact: This creature gains indestructible until end of turn. Tap it.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P088a** — for `tokens` the engine would bring:
**Captain's Call** {3}{W} — Sorcery
> Create three 1/1 white Soldier creature tokens.

**P088b** — for `tokens` the engine would bring:
**Keldon Strike Team** {2}{R} — Creature — Human Warrior 3/1
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
> As long as this creature entered this turn, creatures you control have haste.

**P088c** — for `death-trigger` the engine would bring:
**Jötun Owl Keeper** {2}{W} — Creature — Giant 3/3
> Cumulative upkeep {W} or {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, create a 1/1 white Bird creature token with flying for each age counter on it.

**P088d** — for `death-trigger` the engine would bring:
**Protective Parents** {2}{W} — Creature — Human Peasant 3/2
> When this creature dies, create a Young Hero Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

**P088e** — for `death-payoff` the engine would bring:
**Syr Vondam, Sunstar Exemplar** {W}{B} — Legendary Creature — Human Knight 2/2
> Vigilance, menace
> Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
> When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

**P088f** — for `death-payoff` the engine would bring:
**Thraben Sentry // Thraben Militia** {3}{W} — Creature — Human Soldier // Creature — Human Soldier 2/2
> Vigilance
> Whenever another creature you control dies, you may transform this creature. // Trample

---

### C118
**Writ of Return** {3}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield tapped.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P118a** — for `discard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

**P118b** — for `discard` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P118c** — for `has:creature+mv>=5` the engine would bring:
**Shadow of Mortality** {13}{B}{B} — Creature — Avatar 7/7
> If your life total is less than your starting life total, this spell costs {X} less to cast, where X is the difference.

**P118d** — for `has:creature+mv>=5` the engine would bring:
**Kolaghan, the Storm's Fury** {3}{B}{R} — Legendary Creature — Dragon 4/5
> Flying
> Whenever a Dragon you control attacks, creatures you control get +1/+0 until end of turn.
> Dash {3}{B}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P118e** — for `graveyard` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P118f** — for `graveyard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.
