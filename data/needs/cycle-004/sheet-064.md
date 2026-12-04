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

## Sudden Death
{1}{B}{B} — Instant — uncommon
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Target creature gets -4/-4 until end of turn.

## Nissa's Zendikon
{3}{G} — Enchantment — Aura — common
Enchant land
Enchanted land is a 4/4 Elemental creature with reach and haste. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Vannifar, Evolved Enigma
{2}{G}{U} — Legendary Creature — Elf Ooze Wizard — 3/4 — mythic
At the beginning of combat on your turn, choose one —
• Cloak a card from your hand. (Put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)
• Put a +1/+1 counter on each colorless creature you control.

## Highspire Bell-Ringer
{2}{U} — Creature — Djinn Monk — 1/4 — common
Flying
The second spell you cast each turn costs {1} less to cast.

## Inquisitor's Snare
{1}{W} — Instant — common
Prevent all damage target attacking or blocking creature would deal this turn. If that creature is black or red, destroy it.

## Prismatic Ending
{X}{W} — Sorcery — uncommon
Converge — Exile target nonland permanent if its mana value is less than or equal to the number of colors of mana spent to cast this spell.

## Compulsory Rest
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
Enchanted creature has "{2}, Sacrifice this creature: You gain 2 life."

## River's Grasp
{3}{U/B} — Sorcery — uncommon
If {U} was spent to cast this spell, return up to one target creature to its owner's hand. If {B} was spent to cast this spell, target player reveals their hand, you choose a nonland card from it, then that player discards that card. (Do both if {U}{B} was spent.)

## Surveillance Phantasm
{1}{U} — Creature — Bird Illusion — 2/3 — common
Defender, flying, vigilance
As long as you've scried or surveilled this turn, this creature can attack as though it didn't have defender.
{3}{U}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Archon of Redemption
{3}{W}{W} — Creature — Archon — 3/4 — rare
Flying
Whenever this creature or another creature you control with flying enters, you may gain life equal to that creature's power.

## Unfathomable Truths
{4}{U} — Instant — common
Devoid (This card has no color.)
Draw three cards and create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Sparring Golem
{3} — Artifact Creature — Golem — 2/2 — uncommon
Whenever this creature becomes blocked, it gets +1/+1 until end of turn for each creature blocking it.

## Bladestitched Skaab
{U}{B} — Creature — Zombie Soldier — 2/3 — uncommon
Other Zombies you control get +1/+0.

## Fireflux Squad
{3}{R} — Creature — Human Soldier — 4/3 — rare
Haste
Whenever this creature attacks, you may exile another target attacking creature you control. If you do, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield tapped and attacking and the rest on the bottom of your library in a random order.

## Break Through the Line
{1}{R} — Enchantment — uncommon
{R}: Target creature with power 2 or less gains haste until end of turn and can't be blocked this turn.

## Anointer of Champions
{W} — Creature — Human Cleric — 1/1 — uncommon
{T}: Target attacking creature gets +1/+1 until end of turn.

## Gollum, Silent Slinker // Meager Meal
{3}{B} // {B} — Legendary Creature — Halfling Horror // Sorcery — Adventure — 4/3 — common
Menace (This creature can't be blocked except by two or more creatures.) // Put a +1/+1 counter on up to one target creature. Target player gains 2 life. (Then exile this card. You may cast the creature later from exile.)

## Ajani, Mentor of Heroes
{3}{G}{W} — Legendary Planeswalker — Ajani — mythic
+1: Distribute three +1/+1 counters among one, two, or three target creatures you control.
+1: Look at the top four cards of your library. You may reveal an Aura, creature, or planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
−8: You gain 100 life.

## Lotleth Troll
{B}{G} — Creature — Zombie Troll — 2/1 — uncommon
Trample
Discard a creature card: Put a +1/+1 counter on this creature.
{B}: Regenerate this creature.

## Slaughter-Priest of Mogis
{B}{R} — Creature — Minotaur Shaman — 2/2 — uncommon
Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
{2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

## Blood-Toll Harpy
{2}{B} — Creature — Harpy — 2/1 — common
Flying
When this creature enters, each player loses 1 life.

## Grim Contest
{1}{B}{G} — Instant — common
Choose target creature you control and target creature an opponent controls. Each of those creatures deals damage equal to its toughness to the other.

## Avenging Druid
{2}{G} — Creature — Human Druid — 1/3 — common
Whenever this creature deals damage to an opponent, you may reveal cards from the top of your library until you reveal a land card. If you do, put that card onto the battlefield and put all other cards revealed this way into your graveyard.

## Citywide Bust
{1}{W}{W} — Sorcery — rare
Destroy all creatures with toughness 4 or greater.

## Ian the Reckless
{1}{R} — Legendary Creature — Human Warrior — 2/1 — uncommon
Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

## Crooked Custodian
{1}{B} — Creature — Ogre Rogue — 3/2 — common
This creature enters tapped.

## Garruk's Warsteed
{3}{G}{G} — Creature — Rhino — 3/5 — rare
Vigilance
When this creature enters, you may search your library and/or graveyard for a card named Garruk, Savage Herald, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Azorius Ploy
{1}{W}{W}{U} — Instant — uncommon
Prevent all combat damage target creature would deal this turn.
Prevent all combat damage that would be dealt to target creature this turn.

## Aang, at the Crossroads // Aang, Destined Savior
{2}{G}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Ally — 3/3 — rare
Flying
When Aang enters, look at the top five cards of your library. You may put a creature card with mana value 4 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.
When another creature you control leaves the battlefield, transform Aang at the beginning of the next upkeep. // Flying
Land creatures you control have vigilance.
At the beginning of combat on your turn, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Rakdos Guildmage
{B/R}{B/R} — Creature — Zombie Shaman — 2/2 — uncommon
({B/R} can be paid with either {B} or {R}.)
{3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
{3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

## Thunder Salvo
{1}{R} — Instant — common
Thunder Salvo deals X damage to target creature, where X is 2 plus the number of other spells you've cast this turn.

## Mikey & Don, Party Planners
{2}{G/U}{G/U} — Legendary Creature — Mutant Ninja Turtle — 3/3 — rare
Ward {2}
You may look at the top card of your library any time.
You may play lands and cast Mutant, Ninja, or Turtle spells from the top of your library. If you cast a creature spell this way, that creature enters with an additional +1/+1 counter on it.

## Maha, Its Feathers Night
{3}{B}{B} — Legendary Creature — Elemental Bird — 6/5 — mythic
Flying, trample
Ward—Discard a card.
Creatures your opponents control have base toughness 1.

## Phyrexian Broodlings
{1}{B}{B} — Creature — Phyrexian Minion — 2/2 — common
{1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

## Atarka Monument
{3} — Artifact — uncommon
{T}: Add {R} or {G}.
{4}{R}{G}: This artifact becomes a 4/4 red and green Dragon artifact creature with flying until end of turn.

## Kukemssa Pirates
{3}{U} — Creature — Human Pirate — 2/2 — rare
Whenever this creature attacks and isn't blocked, you may gain control of target artifact defending player controls. If you do, this creature assigns no combat damage this turn.

## Hardbristle Bandit
{1}{G} — Creature — Plant Rogue — 1/1 — common
{T}: Add one mana of any color.
Whenever you commit a crime, untap this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Angel's Tomb
{3} — Artifact — uncommon
Whenever a creature you control enters, you may have this artifact become a 3/3 white Angel artifact creature with flying until end of turn.

## Wildgrowth Walker
{1}{G} — Creature — Elemental — 1/3 — uncommon
Whenever a creature you control explores, put a +1/+1 counter on this creature and you gain 3 life.

## Undercity Upheaval
{1}{G}{G} — Sorcery — uncommon
Undergrowth — Distribute X +1/+1 counters among any number of target creatures you control, where X is the number of creature cards in your graveyard as you cast this spell. Creatures you control gain vigilance until end of turn.

## Ironroot Warlord
{1}{G}{W} — Creature — Treefolk Soldier — */5 — uncommon
Ironroot Warlord's power is equal to the number of creatures you control.
{3}{G}{W}: Create a 1/1 white Soldier creature token.

## Fire Covenant
{1}{B}{R} — Instant — uncommon
As an additional cost to cast this spell, pay X life.
Fire Covenant deals X damage divided as you choose among any number of target creatures.

## Dawning Purist
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
Whenever this creature deals combat damage to a player, you may destroy target enchantment that player controls.
Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Confusticate and Bebother
{2}{U} — Instant — common
Choose one —
• Counter target spell unless its controller pays {4}.
• Draw two cards, then discard a card.

## Profane Procession // Tomb of the Dusk Rose
{1}{W}{B} — Legendary Enchantment // Legendary Land — rare
{3}{W}{B}: Exile target creature. Then if there are three or more cards exiled with Profane Procession, transform it. // (Transforms from Profane Procession.)
{T}: Add one mana of any color.
{2}{W}{B}, {T}: Put a creature card exiled with this permanent onto the battlefield under your control.

## Barbarian Bully
{2}{R} — Creature — Human Barbarian — 2/2 — common
Discard a card at random: This creature gets +2/+2 until end of turn unless a player has this creature deal 4 damage to them. Activate only once each turn.

## Chomping Changeling
{2}{G} — Creature — Shapeshifter — 1/2 — uncommon
Changeling (This card is every creature type.)
When this creature enters, destroy up to one target artifact or enchantment.

## The Eleventh Doctor
{1}{W}{U} — Legendary Creature — Time Lord Doctor — 3/2 — rare
I. AM. TALKING! — Whenever The Eleventh Doctor deals combat damage to a player, you may exile a card from your hand with a number of time counters on it equal to its mana value. If it doesn't have suspend, it gains suspend.
{2}: Target creature with power 3 or less can't be blocked this turn.

## Sentinel Tower
{4} — Artifact — rare
Whenever an instant or sorcery spell is cast during your turn, this artifact deals damage to any target equal to 1 plus the number of instant and sorcery spells cast before that spell this turn.

## Shockmaw Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever this creature deals combat damage to a player, it deals 1 damage to each creature that player controls.

## Oracle of Mul Daya
{3}{G} — Creature — Elf Shaman — 2/2 — rare
You may play an additional land on each of your turns.
Play with the top card of your library revealed.
You may play lands from the top of your library.

## Aveline de Grandpré
{2}{G}{G} — Legendary Creature — Human Assassin — 3/3 — rare
Deathtouch
Whenever a creature you control with deathtouch deals combat damage to a player, put that many +1/+1 counters on that creature.
Disguise {B}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Defiant Vanguard
{2}{W} — Creature — Human Rebel — 2/2 — special
When this creature blocks, at end of combat, destroy it and all creatures it blocked this turn.
{5}, {T}: Search your library for a Rebel permanent card with mana value 4 or less, put it onto the battlefield, then shuffle.

## Demonmail Hauberk
{4} — Artifact — Equipment — uncommon
Equipped creature gets +4/+2.
Equip—Sacrifice a creature.

## Insidious Bookworms
{B} — Creature — Worm — 1/1 — common
When this creature dies, you may pay {1}{B}. If you do, target player discards a card at random.

## Tonic Peddler
{1}{W} — Creature — Human Spellshaper — 1/1 — uncommon
{W}, {T}, Discard a card: Target player gains 3 life.

## Neyith of the Dire Hunt
{2}{G}{G} — Legendary Creature — Human Warrior — 3/3 — rare
Whenever one or more creatures you control fight or become blocked, draw a card.
At the beginning of combat on your turn, you may pay {2}{R/G}. If you do, double target creature's power until end of turn. That creature must be blocked this combat if able. ({R/G} can be paid with either {R} or {G}.)

## Ball Lightning
{R}{R}{R} — Creature — Elemental — 6/1 — rare
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Haste (This creature can attack and {T} as soon as it comes under your control.)
At the beginning of the end step, sacrifice this creature.

## Cursed Courtier
{2}{W} — Creature — Human Noble — 3/3 — uncommon
Lifelink
When this creature enters, create a Cursed Role token attached to it. (Enchanted creature is 1/1.)

## Mobilized District
(no cost) — Land — rare
{T}: Add {C}.
{4}: This land becomes a 3/3 Citizen creature with vigilance until end of turn. It's still a land. This ability costs {1} less to activate for each legendary creature and planeswalker you control.

## Appa, Loyal Sky Bison
{4}{W}{W} — Legendary Creature — Bison Ally — 4/4 — uncommon
Flying
Whenever Appa enters or attacks, choose one —
• Target creature you control gains flying until end of turn.
• Airbend another target nonland permanent you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Agent of Kotis
{1}{U} — Creature — Human Rogue — 2/1 — common
Renew — {3}{U}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Keldon Vandals
{2}{R} — Creature — Human Rogue — 4/1 — common
Echo {2}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, destroy target artifact.

## Canyon Crab
{1}{U} — Creature — Crab — 0/5 — uncommon
{1}{U}: This creature gets +2/-2 until end of turn.
At the beginning of your end step, if you haven't cast a spell from your hand this turn, draw a card, then discard a card.

## Nevinyrral, Urborg Tyrant
{3}{W}{U}{B} — Legendary Creature — Zombie Wizard — 3/6 — rare
Hexproof from artifacts, creatures, and enchantments
When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn.
When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

## Arachnogenesis
{2}{G} — Instant — rare
Create X 1/2 green Spider creature tokens with reach, where X is the number of creatures attacking you. Prevent all combat damage that would be dealt this turn by non-Spider creatures.

## Elvish Rejuvenator
{2}{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, look at the top five cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.

## Oltec Matterweaver
{2}{W} — Creature — Human Artificer — 2/4 — mythic
Whenever you cast a creature spell, choose one —
• Create a 1/1 colorless Gnome artifact creature token.
• Create a token that's a copy of target artifact token you control.

## Blitz Hellion
{3}{R}{G} — Creature — Hellion — 7/7 — rare
Trample, haste
At the beginning of the end step, this creature's owner shuffles it into their library.

## Jacked Rabbit
{X}{1}{W} — Creature — Rabbit Warrior — 1/2 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Whenever this creature attacks, create a number of 1/1 white Rabbit creature tokens equal to this creature's power.

## Recover
{2}{B} — Sorcery — common
Return target creature card from your graveyard to your hand.
Draw a card.

## Delay
{1}{U} — Instant — uncommon
Counter target spell. If the spell is countered this way, exile it with three time counters on it instead of putting it into its owner's graveyard. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

## Vulture, Scheming Scavenger
{5}{U/B} — Legendary Creature — Human Artificer Villain — 4/6 — uncommon
Flying
Whenever Vulture attacks, other Villains you control gain flying until end of turn.

## Summoning Materia
{2}{G} — Artifact — Equipment — rare
You may look at the top card of your library any time.
As long as this Equipment is attached to a creature, you may cast creature spells from the top of your library.
Equipped creature gets +2/+2 and has vigilance and "{T}: Add {G}."
Equip {2}

## Get the Point
{3}{B}{R} — Instant — common
Destroy target creature. Scry 1.

## Atlantean Cavalry
{2}{U} — Creature — Merfolk Soldier — 3/2 — common
Vigilance
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Captain Ripley Vance
{2}{R} — Legendary Creature — Human Pirate — 3/2 — uncommon
Whenever you cast your third spell each turn, put a +1/+1 counter on Captain Ripley Vance, then it deals damage equal to its power to any target.

## Tsabo's Decree
{5}{B} — Instant — rare
Choose a creature type. Target player reveals their hand and discards all creature cards of that type. Then destroy all creatures of that type that player controls. They can't be regenerated.

## Murk Dwellers
{3}{B} — Creature — Zombie — 2/2 — common
Whenever this creature attacks and isn't blocked, it gets +2/+0 until end of combat.

## Knickknack Ouphe
{X}{G} — Creature — Ouphe — 1/1 — rare
This creature enters with X +1/+1 counters on it.
When this creature enters, reveal the top X cards of your library. You may put any number of Aura cards with mana value X or less from among them onto the battlefield. Then put all cards revealed this way that weren't put onto the battlefield on the bottom of your library in a random order.

## Ribbons of Night
{4}{B} — Sorcery — uncommon
Ribbons of Night deals 4 damage to target creature and you gain 4 life. If {U} was spent to cast this spell, draw a card.

## Serpentine Kavu
{4}{G} — Creature — Kavu — 4/4 — common
{R}: This creature gains haste until end of turn.

## Hall
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R} or {W}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Moment of Truth
{1}{U} — Instant — common
Look at the top three cards of your library. Put one of those cards into your hand, one into your graveyard, and one on the bottom of your library.

## Astral Dragon
{6}{U}{U} — Creature — Dragon — 4/4 — rare
Flying
Project Image — When this creature enters, create two tokens that are copies of target noncreature permanent, except they're 3/3 Dragon creatures in addition to their other types, and they have flying.

## Selkie Hedge-Mage
{2}{G/U} — Creature — Merfolk Wizard — 2/2 — uncommon
When this creature enters, if you control two or more Forests, you may gain 3 life.
When this creature enters, if you control two or more Islands, you may return target tapped creature to its owner's hand.

## Faceless Butcher
{2}{B}{B} — Creature — Nightmare Horror — 2/3 — uncommon
When this creature enters, exile another target creature.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Serra Paladin
{2}{W}{W} — Creature — Human Knight — 2/2 — uncommon
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
{1}{W}{W}, {T}: Target creature gains vigilance until end of turn.

## Blinkmoth Urn
{5} — Artifact — rare
At the beginning of each player's first main phase, if this artifact is untapped, that player adds {C} for each artifact they control.

## Aven Farseer
{1}{W} — Creature — Bird Soldier — 1/1 — common
Flying
Whenever a permanent is turned face up, put a +1/+1 counter on this creature.

## Zuran Enchanter
{1}{U} — Creature — Human Wizard — 1/1 — common
{2}{B}, {T}: Target player discards a card. Activate only during your turn.

## Detritivore
{2}{R}{R} — Creature — Lhurgoyf — */* — rare
Detritivore's power and toughness are each equal to the number of nonbasic land cards in your opponents' graveyards.
Suspend X—{X}{3}{R}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{3}{R} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever a time counter is removed from this card while it's exiled, destroy target nonbasic land.

## Vulpikeet
{3}{W} — Creature — Fox Bird — 2/3 — common
Mutate {2}{W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying
Whenever this creature mutates, put a +1/+1 counter on it.

## Guru Pathik
{2}{G/U}{G/U} — Legendary Creature — Human Monk Ally — 2/4 — uncommon
When Guru Pathik enters, look at the top five cards of your library. You may reveal a Lesson, Saga, or Shrine card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Whenever you cast a Lesson, Saga, or Shrine spell, put a +1/+1 counter on another target creature you control.

## Redemptor Dreadnought
{5} — Artifact Creature — Astartes Dreadnought — 4/4 — rare
Fallen Warrior — As an additional cost to cast this spell, you may exile a creature card from your graveyard.
Trample
Plasma Incinerator — Whenever this creature attacks, if a card is exiled with it, it gets +X/+X until end of turn, where X is the power of the exiled card.

## Skrelv's Hive
{1}{W} — Enchantment — rare
At the beginning of your upkeep, you lose 1 life and create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."
Corrupted — As long as an opponent has three or more poison counters, creatures you control with toxic have lifelink.

## Yggdrasil, Rebirth Engine
{3} — Legendary Artifact — mythic
When Yggdrasil enters, exile all creature cards from your graveyard.
{T}: Exile the top three cards of your library.
{4}, {T}: Put a creature card exiled with Yggdrasil onto the battlefield under your control. It gains haste until end of turn. Activate only as a sorcery.

## Snarling Wolf
{G} — Creature — Wolf — 1/1 — common
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Battle Rampart
{2}{R} — Creature — Wall — 1/3 — common
Defender
{T}: Target creature gains haste until end of turn.

## Goblin Festival
{1}{R} — Enchantment — rare
{2}: This enchantment deals 1 damage to any target. Flip a coin. If you lose the flip, choose one of your opponents. That player gains control of this enchantment.

## Reckless Fireweaver
{1}{R} — Creature — Human Artificer — 1/3 — common
Whenever an artifact you control enters, this creature deals 1 damage to each opponent.

## Narset, Enlightened Master
{3}{U}{R}{W} — Legendary Creature — Human Monk — 3/2 — mythic
First strike, hexproof
Whenever Narset attacks, exile the top four cards of your library. Until end of turn, you may cast noncreature spells from among those cards without paying their mana costs.

## Colossal Clone Master
{5}{U} — Creature — Giant — 0/0 — rare
Strange new worlds — You may have this creature enter as a copy of any creature on the battlefield, except it isn't legendary and it has "This creature's power and toughness are each equal to the number of differently named lands you control."

## Hazoret's Favor
{2}{R} — Enchantment — rare
At the beginning of combat on your turn, you may have target creature you control get +2/+0 and gain haste until end of turn. If you do, sacrifice it at the beginning of the next end step.

## Crime Novelist
{2}{R} — Creature — Goblin Bard — 1/3 — uncommon
Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and add {R}.

## Flamehold Grappler
{U}{R}{W} — Creature — Human Monk — 3/3 — rare
First strike
When this creature enters, copy the next spell you cast this turn when you cast it. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Deep Reconnaissance
{2}{G} — Sorcery — uncommon
Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## World Queller
{3}{W}{W} — Creature — Avatar — 4/4 — rare
At the beginning of your upkeep, you may choose a card type. If you do, each player sacrifices a permanent of their choice of that type.

## Faerie Vandal
{1}{U} — Creature — Faerie Rogue — 1/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Shrieking Drake
{U} — Creature — Drake — 1/1 — uncommon
Flying
When this creature enters, return a creature you control to its owner's hand.

## Fanatic of the Harrowing
{3}{B} — Creature — Human Cleric — 2/2 — common
When this creature enters, each player discards a card. If you discarded a card this way, draw a card.

## Leyline of Anticipation
{2}{U}{U} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
You may cast spells as though they had flash.

## Rishadan Cutpurse
{2}{U} — Creature — Human Pirate — 1/1 — common
When this creature enters, each opponent sacrifices a permanent of their choice unless they pay {1}.

## Unauthorized Exit
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Death in Heaven
{3}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Target player mills two cards, then exiles their graveyard.
III — Put all creature cards exiled with this enchantment onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.

## Imperial Aerosaur
{3}{W} — Creature — Dinosaur — 3/3 — uncommon
Flying
When this creature enters, another target creature you control gets +1/+1 and gains flying until end of turn.

## Archon of Falling Stars
{4}{W}{W} — Creature — Archon — 4/4 — uncommon
Flying
When this creature dies, you may return target enchantment card from your graveyard to the battlefield.

## Summoner's Egg
{4} — Artifact Creature — Egg — 0/4 — rare
Imprint — When this creature enters, you may exile a card from your hand face down.
When this creature dies, turn the exiled card face up. If it's a creature card, put it onto the battlefield under your control.

## Atraxa, Grand Unifier
{3}{G}{W}{U}{B} — Legendary Creature — Phyrexian Angel — 7/7 — mythic
Flying, vigilance, deathtouch, lifelink
When Atraxa enters, reveal the top ten cards of your library. For each card type, you may put a card of that type from among the revealed cards into your hand. Put the rest on the bottom of your library in a random order. (Artifact, battle, creature, enchantment, instant, land, planeswalker, and sorcery are card types.)

## Mercadia's Downfall
{2}{R} — Instant — uncommon
Each attacking creature gets +1/+0 until end of turn for each nonbasic land defending player controls.

## Kaervek, the Spiteful
{2}{B}{B} — Legendary Creature — Human Warlock — 3/2 — rare
Other creatures get -1/-1.

## Totentanz, Swarm Piper
{1}{B}{R} — Legendary Creature — Human Warlock Bard — 2/3 — uncommon
Whenever Totentanz or another nontoken creature you control dies, create a 1/1 black Rat creature token with "This token can't block."
{1}{B}: Target attacking Rat you control gains deathtouch until end of turn.

## Roamer's Routine
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Harmonize {4}{G} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Weapon Rack
{4} — Artifact — common
This artifact enters with three +1/+1 counters on it.
{T}: Move a +1/+1 counter from this artifact onto target creature. Activate only as a sorcery.

## Sunblast Angel
{4}{W}{W} — Creature — Angel — 4/5 — rare
Flying
When this creature enters, destroy all tapped creatures.

## Colfenor's Plans
{2}{B}{B} — Enchantment — rare
When this enchantment enters, exile the top seven cards of your library face down.
You may look at the cards exiled with this enchantment, and you may play lands and cast spells from among those cards.
Skip your draw step.
You can't cast more than one spell each turn.

## Flinthoof Boar
{1}{G} — Creature — Boar — 2/2 — uncommon
This creature gets +1/+1 as long as you control a Mountain.
{R}: This creature gains haste until end of turn. (It can attack and {T} this turn.)

## Nettle Drone
{2}{R} — Creature — Eldrazi Drone — 3/1 — common
Devoid (This card has no color.)
{T}: This creature deals 1 damage to each opponent.
Whenever you cast a colorless spell, untap this creature.

## Chevill, Bane of Monsters
{B}{G} — Legendary Creature — Human Rogue — 1/3 — mythic
Deathtouch
At the beginning of your upkeep, if your opponents control no permanents with bounty counters on them, put a bounty counter on target creature or planeswalker an opponent controls.
Whenever a permanent an opponent controls with a bounty counter on it dies, you gain 3 life and draw a card.

## Catapult Squad
{1}{W} — Creature — Human Soldier — 2/1 — uncommon
Tap two untapped Soldiers you control: This creature deals 2 damage to target attacking or blocking creature.

## Casey Jones, Asphalt Hooligan
{2}{R} — Legendary Creature — Human Berserker — 2/2 — rare
Double strike (This creature deals both first-strike and regular combat damage.)
{4}: Double Casey Jones's power until end of turn. Any player may activate this ability.

## Argothian Sprite
{1}{G} — Creature — Faerie — 2/2 — common
This creature can't be blocked by artifact creatures.
{7}: Put two +1/+1 counters on this creature.

## Azorius Keyrune
{3} — Artifact — uncommon
{T}: Add {W} or {U}.
{W}{U}: This artifact becomes a 2/2 white and blue Bird artifact creature with flying until end of turn.

## Plow Under
{3}{G}{G} — Sorcery — rare
Put two target lands on top of their owners' libraries.

## Longshot Squad
{3}{G} — Creature — Dog Archer — 3/3 — common
Outlast {1}{G} ({1}{G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has reach. (A creature with reach can block creatures with flying.)

## Agent of Horizons
{2}{G} — Creature — Human Rogue — 3/2 — common
{2}{U}: This creature can't be blocked this turn.

## Bounding Felidar
{5}{W} — Creature — Cat Beast Mount — 4/7 — uncommon
Whenever this creature attacks while saddled, put a +1/+1 counter on each other creature you control. You gain 1 life for each of those creatures.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Cruel Administrator
{3}{B}{R} — Creature — Human Soldier — 5/4 — uncommon
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.
Whenever this creature attacks, create a 2/2 red Soldier creature token with firebending 1. (Whenever it attacks, add {R}. This mana lasts until end of combat.)

## Brutal Expulsion
{2}{U}{R} — Instant — rare
Devoid (This card has no color.)
Choose one or both —
• Return target spell or creature to its owner's hand.
• Brutal Expulsion deals 2 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

## Sunhome Guildmage
{R}{W} — Creature — Human Wizard — 2/2 — uncommon
{1}{R}{W}: Creatures you control get +1/+0 until end of turn.
{2}{R}{W}: Create a 1/1 red and white Soldier creature token with haste.

## Truefire Captain
{R}{R}{W}{W} — Creature — Human Knight — 4/3 — uncommon
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever this creature is dealt damage, it deals that much damage to target player.

## Journeyer's Kite
{2} — Artifact — rare
{3}, {T}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Lightshield Parry
{W} — Instant — common
Target creature gets +2/+2 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Keeper of the Crown // Coronation of the Wilds
{2}{L} // {2}{G} — Creature — Human Noble // Sorcery — Adventure — 3/4 — rare
({L} can be paid with one mana from a legendary source.)
Other legendary creatures you control get +1/+1 and have indestructible. // Target creature you control becomes a legendary Noble in addition to its other types and gains "{T}: Add one mana of any color."
Draw a card.

## Herald of Secret Streams
{3}{U} — Creature — Merfolk Warrior — 2/3 — rare
Creatures you control with +1/+1 counters on them can't be blocked.

## Seton, Krosan Protector
{G}{G}{G} — Legendary Creature — Centaur Druid — 2/2 — rare
Tap an untapped Druid you control: Add {G}.

## Fire Nation Warship
{3} — Artifact — Vehicle — 4/4 — uncommon
Reach
When this Vehicle dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Prudent Fateseer // Peer Review
{1}{W/U}{W/U} // {2}{W/U} — Creature — Dwarf Wizard // Sorcery — 1/4 — uncommon
This creature enters prepared.
Whenever you scry or surveil, creatures you control get +1/+0 until end of turn. This ability triggers only once each turn. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

## Knightly Valor
{4}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, create a 2/2 white Knight creature token with vigilance. (Attacking doesn't cause it to tap.)
Enchanted creature gets +2/+2 and has vigilance.

## Smokebraider
{1}{R} — Creature — Elemental Shaman — 1/1 — common
{T}: Add two mana in any combination of colors. Spend this mana only to cast Elemental spells or activate abilities of Elementals.

## Tanglewalker
{2}{G} — Creature — Dryad — 2/2 — uncommon
Each creature you control can't be blocked as long as defending player controls an artifact land.

## Peerless Samurai
{2}{R} — Creature — Human Samurai — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever a Samurai or Warrior you control attacks alone, the next spell you cast this turn costs {1} less to cast.

## Sphinx Summoner
{3}{U}{B} — Artifact Creature — Sphinx — 3/3 — uncommon
Flying
When this creature enters, you may search your library for an artifact creature card, reveal it, put it into your hand, then shuffle.

## Electrostatic Pummeler
{3} — Artifact Creature — Construct — 1/1 — rare
When this creature enters, you get {E}{E}{E} (three energy counters).
Pay {E}{E}{E}: This creature gets +X/+X until end of turn, where X is its power.

## Port Razer
{3}{R}{R} — Creature — Orc Pirate — 4/4 — mythic
Whenever this creature deals combat damage to a player, untap each creature you control. After this phase, there is an additional combat phase.
This creature can't attack a player it has already attacked this turn.

## Spoils of Victory
{2}{G} — Sorcery — uncommon
Search your library for a Plains, Island, Swamp, Mountain, or Forest card and put that card onto the battlefield. Then shuffle.

## Burrenton Shield-Bearers
{4}{W} — Creature — Kithkin Soldier — 3/3 — common
Whenever this creature attacks, target creature gets +0/+3 until end of turn.

## Manor Skeleton
{1}{B} — Creature — Skeleton — 1/1 — common
Haste
{1}{B}: Regenerate this creature.

## Court Cleric
{W} — Creature — Human Cleric — 1/1 — uncommon
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
This creature gets +1/+1 as long as you control an Ajani planeswalker.

## Hardened Scales
{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.

## Great Sable Stag
{1}{G}{G} — Creature — Elk — 3/3 — rare
This spell can't be countered.
Protection from blue and from black (This creature can't be blocked, targeted, dealt damage, or enchanted by anything blue or black.)

## Gift of Wrath
{3}{R} — Enchantment — Aura — common
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
When this Aura leaves the battlefield, create a 2/2 red Spirit creature token with menace.

## Pyroclastic Hellion
{4}{R} — Creature — Hellion — 4/5 — common
When this creature enters, you may return a land you control to its owner's hand. When you do, this creature deals 2 damage to each opponent.

## Neverwinter Dryad
{G} — Creature — Dryad — 1/1 — common
{2}, Sacrifice this creature: Search your library for a basic Forest card, put it onto the battlefield tapped, then shuffle.

## Mob Mentality
{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has trample.
Whenever all non-Wall creatures you control attack, enchanted creature gets +X/+0 until end of turn, where X is the number of attacking creatures.

## Gorex, the Tombshell
{6}{B}{B} — Legendary Creature — Zombie Turtle — 4/4 — rare
As an additional cost to cast this spell, you may exile any number of creature cards from your graveyard. This spell costs {2} less to cast for each card exiled this way.
Deathtouch
Whenever Gorex attacks or dies, choose a card at random exiled with Gorex and put that card into its owner's hand.

## Search the City
{4}{U} — Enchantment — rare
When this enchantment enters, exile the top five cards of your library.
Whenever you play a card with the same name as one of the exiled cards, you may put one of those cards with that name into its owner's hand. Then if there are no cards exiled with this enchantment, sacrifice it. If you do, take an extra turn after this one.

## Welder Automaton
{2} — Artifact Creature — Construct — 2/1 — common
{3}{R}: This creature deals 1 damage to each opponent.

## Endbringer
{5}{C} — Creature — Eldrazi — 5/5 — rare
Untap this creature during each other player's untap step.
{T}: This creature deals 1 damage to any target.
{C}, {T}: Target creature can't attack or block this turn.
{C}{C}, {T}: Draw a card.

## Necron Monolith
{7} — Artifact — Vehicle — 7/7 — rare
Flying, indestructible
Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

## Half-Elf Monk
{3}{W} — Creature — Human Elf Monk — 1/4 — common
Vigilance
Stunning Strike — {1}{W}, {T}: Tap target creature.

## Consuming Bonfire
{3}{R}{R} — Kindred Sorcery — Elemental — common
Choose one —
• Consuming Bonfire deals 4 damage to target non-Elemental creature.
• Consuming Bonfire deals 7 damage to target Treefolk creature.

## Flow of Ideas
{5}{U} — Sorcery — uncommon
Draw a card for each Island you control.

## Hornet Nest
{2}{G} — Creature — Insect — 0/2 — rare
Defender (This creature can't attack.)
Whenever this creature is dealt damage, create that many 1/1 green Insect creature tokens with flying and deathtouch. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

## Uruk-hai Berserker
{2}{B} — Creature — Orc Berserker — 3/2 — common
When this creature enters, the Ring tempts you.

## SP//dr, Piloted by Peni
{3}{W}{U} — Legendary Artifact Creature — Spider Hero — 4/4 — uncommon
Vigilance
When SP//dr enters, put a +1/+1 counter on target creature.
Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Chosen by Heliod
{1}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +0/+2.

## Confounding Riddle
{2}{U} — Instant — uncommon
Choose one —
• Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
• Counter target spell unless its controller pays {4}.

## Ruthless Instincts
{2}{G} — Instant — uncommon
Choose one —
• Target nonattacking creature gains reach and deathtouch until end of turn. Untap it.
• Target attacking creature gets +2/+2 and gains trample until end of turn.

## Mardu Roughrider
{2}{R}{W}{B} — Creature — Orc Warrior — 5/4 — uncommon
Whenever this creature attacks, target creature can't block this turn.

## Necklace of Girion
{2}{G} — Legendary Artifact — rare
Whenever you cast a green spell and whenever a Forest you control enters, put a +1/+1 counter on target creature you control.
{T}: Add {G}.

## Daughter of Autumn
{2}{G}{G} — Legendary Creature — Avatar — 2/4 — rare
{W}: The next 1 damage that would be dealt to target white creature this turn is dealt to Daughter of Autumn instead.

## Idol of False Gods
{2} — Kindred Artifact — Eldrazi — uncommon
{1}{C}, {T}: Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
Whenever another Eldrazi you control dies, put a +1/+1 counter on this artifact.
As long as this artifact has eight or more +1/+1 counters on it, it's a 0/0 creature in addition to its other types and it has annihilator 2.

## Weeping Angel
{1}{U}{B} — Artifact Creature — Alien Angel — 2/2 — rare
Flash
First strike, vigilance
Whenever an opponent casts a creature spell, this creature isn't a creature until end of turn.
If this creature would deal combat damage to a creature, prevent that damage and that creature's owner shuffles it into their library.

## Rusted Slasher
{4} — Artifact Creature — Phyrexian Horror — 4/1 — common
Sacrifice an artifact: Regenerate this creature.

## Debilitating Injury
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -2/-2.

## Ureni, the Song Unending
{5}{G}{U}{R} — Legendary Creature — Spirit Dragon — 10/10 — mythic
Flying, protection from white and from black
When Ureni enters, it deals X damage divided as you choose among any number of target creatures and/or planeswalkers your opponents control, where X is the number of lands you control.

## Captive Audience
{5}{B}{R} — Enchantment — mythic
This enchantment enters under the control of an opponent of your choice.
At the beginning of your upkeep, choose one that hasn't been chosen —
• Your life total becomes 4.
• Discard your hand.
• Each opponent creates five 2/2 black Zombie creature tokens.

## Singing Bell Strike
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
Enchanted creature has "{6}: Untap this creature."

## Stronghold Biologist
{2}{U} — Creature — Human Spellshaper — 1/1 — uncommon
{U}{U}, {T}, Discard a card: Counter target creature spell.

## Kavaron, Memorial World
(no cost) — Land — Planet — mythic
This land enters tapped.
{T}: Add {R}.
Station (Tap another creature you control: Put charge counters equal to its power on this Planet. Station only as a sorcery.)
12+ | {1}{R}, {T}, Sacrifice a land: Create a 2/2 colorless Robot artifact creature token, then creatures you control get +1/+0 and gain haste until end of turn.

## Jousting Lance
{2} — Artifact — Equipment — common
Equipped creature gets +2/+0.
During your turn, equipped creature has first strike.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Talent of the Telepath
{2}{U}{U} — Sorcery — rare
Target opponent reveals the top seven cards of their library. You may cast an instant or sorcery spell from among them without paying its mana cost. Then that player puts the rest into their graveyard.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may cast up to two instant and/or sorcery spells from among the revealed cards instead of one.

## Bristlepack Sentry
{1}{G} — Creature — Plant Wolf — 3/3 — common
Defender
As long as you control a creature with power 4 or greater, this creature can attack as though it didn't have defender.

## Aerial Extortionist
{3}{W}{W} — Creature — Bird Soldier — 4/3 — rare
Flying
Whenever this creature enters or deals combat damage to a player, exile up to one target nonland permanent. For as long as that card remains exiled, its owner may cast it.
Whenever another player casts a spell from anywhere other than their hand, draw a card.

## Avatar Roku, Firebender
{3}{R}{R}{R} — Legendary Creature — Human Avatar — 6/6 — mythic
Whenever a player attacks, add six {R}. Until end of combat, you don't lose this mana as steps end.
{R}{R}{R}: Target creature gets +3/+0 until end of turn.

## Myr Servitor
{1} — Artifact Creature — Myr — 1/1 — common
At the beginning of your upkeep, if this creature is on the battlefield, each player returns all cards named Myr Servitor from their graveyard to the battlefield.

## Destroy the Evidence
{4}{B} — Sorcery — common
Destroy target land. Its controller reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Graven Lore
{3}{U}{U} — Snow Instant — rare
Scry X, where X is the amount of {S} spent to cast this spell, then draw three cards. ({S} is mana from a snow source.)

## Flayed Nim
{3}{B} — Creature — Skeleton — 2/2 — uncommon
Whenever this creature deals combat damage to a creature, that creature's controller loses that much life.
{2}{B}: Regenerate this creature.

## Rally for the Throne
{2}{W} — Instant — uncommon
Create two 1/1 white Human creature tokens.
Adamant — If at least three white mana was spent to cast this spell, you gain 1 life for each creature you control.

## Whisper of the Dross
{B} — Instant — common
Target creature gets -1/-1 until end of turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Daysquad Marshal
{3}{W} — Creature — Human Soldier — 3/3 — common
When this creature enters, create a 1/1 white Human Soldier creature token.

## Rona's Vortex
{U} — Instant — uncommon
Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
Return target creature or planeswalker you don't control to its owner's hand. If this spell was kicked, put that permanent on the bottom of its owner's library instead.

## Sandskitter Outrider
{3}{B} — Creature — Goblin Soldier — 2/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, it endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

## Awaken the Honored Dead
{B}{G}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target nonland permanent.
II — Mill three cards.
III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

## Repulsive Mutation
{X}{G}{U} — Instant — uncommon
Put X +1/+1 counters on target creature you control. Then counter up to one target spell unless its controller pays mana equal to the greatest power among creatures you control.

## Invasion of Ixalan // Belligerent Regisaur
{1}{G} — Battle — Siege // Creature — Dinosaur — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, look at the top five cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // Trample
Whenever you cast a spell, this creature gains indestructible until end of turn.

## Leonin Snarecaster
{1}{W} — Creature — Cat Soldier — 2/1 — common
When this creature enters, you may tap target creature.

## Ketria Crystal
{3} — Artifact — uncommon
{T}: Add {G}, {U}, or {R}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Raphael, Tough Turtle
{1}{R} — Legendary Creature — Mutant Ninja Turtle — 1/3 — common
Alliance — Whenever another creature you control enters, Raphael deals 1 damage to target opponent.

## Fyndhorn Bow
{2} — Artifact — uncommon
{3}, {T}: Target creature gains first strike until end of turn.

## Eater of Days
{4} — Artifact Creature — Leviathan — 9/8 — rare
Flying, trample
When this creature enters, you skip your next two turns.

## Bionic Blow
{X}{R}{R} — Sorcery — uncommon
Target creature you control gets +X/+0 until end of turn. Then it deals damage equal to its power to up to one other target creature.

## Shadows of the Past
{1}{B} — Enchantment — uncommon
Whenever a creature dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{4}{B}: Each opponent loses 2 life and you gain 2 life. Activate only if there are four or more creature cards in your graveyard.

## Chamber Sentry
{X} — Artifact Creature — Construct — 0/0 — rare
This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
{X}, {T}, Remove X +1/+1 counters from this creature: It deals X damage to any target.
{W}{U}{B}{R}{G}: Return this card from your graveyard to your hand.

## Essence Bottle
{2} — Artifact — uncommon
{3}, {T}: Put an elixir counter on this artifact.
{T}, Remove all elixir counters from this artifact: You gain 2 life for each elixir counter removed this way.

## Tarox Bladewing
{2}{R}{R}{R} — Legendary Creature — Dragon — 4/3 — rare
Flying, haste
Grandeur — Discard another card named Tarox Bladewing: Tarox Bladewing gets +X/+X until end of turn, where X is its power.

## Toshiro Umezawa
{1}{B}{B} — Legendary Creature — Human Samurai — 2/2 — rare
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
Whenever a creature an opponent controls dies, you may cast target instant card from your graveyard. If that spell would be put into a graveyard, exile it instead.

## Birthing Boughs
{3} — Artifact — uncommon
{4}, {T}: Create a 2/2 colorless Shapeshifter creature token with changeling. (It is every creature type.)

## Magmatic Galleon
{3}{R}{R} — Artifact — Vehicle — 5/5 — rare
When this Vehicle enters, it deals 5 damage to target creature an opponent controls.
Whenever one or more creatures your opponents control are dealt excess noncombat damage, create a Treasure token.
Crew 2

## Thermal Blast
{4}{R} — Instant — common
Thermal Blast deals 3 damage to target creature.
Threshold — Thermal Blast deals 5 damage instead if there are seven or more cards in your graveyard.

## Benthic Criminologists
{4}{U} — Creature — Merfolk Wizard — 4/5 — common
Whenever this creature enters or attacks, you may sacrifice an artifact. If you do, draw a card.

## Interceptor, Shadow's Hound
{2}{B}{B} — Legendary Creature — Dog — 4/3 — rare
Menace
Assassins you control have menace.
Whenever you attack with one or more legendary creatures, you may pay {2}{B}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

## Hammer of Purphoros
{1}{R}{R} — Legendary Enchantment Artifact — rare
Creatures you control have haste.
{2}{R}, {T}, Sacrifice a land: Create a 3/3 colorless Golem enchantment artifact creature token.

## World at War
{3}{R}{R} — Sorcery — rare
After the second main phase this turn, there's an additional combat phase followed by an additional main phase. At the beginning of that combat, untap all creatures that attacked this turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Tin Street Market
{4}{R} — Enchantment — Aura — common
Enchant land
Enchanted land has "{T}, Discard a card: Draw a card."

## Folk Medicine
{2}{G} — Instant — common
You gain 1 life for each creature you control.
Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Imminent Doom
{2}{R} — Enchantment — rare
This enchantment enters with a doom counter on it.
Whenever you cast a spell with mana value equal to the number of doom counters on this enchantment, this enchantment deals that much damage to any target. Then put a doom counter on this enchantment.

## Crown of Flames
{R} — Enchantment — Aura — common
Enchant creature
{R}: Enchanted creature gets +1/+0 until end of turn.
{R}: Return this Aura to its owner's hand.

## Keldon Overseer
{2}{R} — Creature — Human Warrior — 3/1 — common
Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
Haste
When this creature enters, if it was kicked, gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Starfall
{4}{R} — Instant — common
Starfall deals 3 damage to target creature. If that creature is an enchantment, Starfall deals 3 damage to that creature's controller.

## Albino Troll
{1}{G} — Creature — Troll — 3/3 — uncommon
Echo {1}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{1}{G}: Regenerate this creature.

## McCoy, Not a Bricklayer
{3}{G}{W} — Legendary Creature — Human Doctor — 0/4 — rare
Whenever McCoy or another Doctor you control enters, put a +1/+1 counter on each creature you control.
Creatures you control with counters on them have lifelink.

## Tom, Bert, and William
{3}{B}{G} — Legendary Creature — Troll — 5/5 — rare
{1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

## Devouring Swarm
{1}{B}{B} — Creature — Insect — 2/1 — common
Flying
Sacrifice a creature: This creature gets +1/+1 until end of turn.

## Emissary Escort
{1}{U} — Artifact Creature — Robot Soldier — 0/4 — rare
This creature gets +X/+0, where X is the greatest mana value among other artifacts you control.

## Aura Thief
{3}{U} — Creature — Illusion — 2/2 — rare
Flying
When this creature dies, you gain control of all enchantments. (You don't get to move Auras.)

## The Aesir Escape Valhalla
{2}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — Exile a permanent card from your graveyard. You gain life equal to its mana value.
II — Put a number of +1/+1 counters on target creature you control equal to the mana value of the exiled card.
III — Return this Saga and the exiled card to their owner's hand.

## Legolas's Quick Reflexes
{G} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Untap target creature. Until end of turn, it gains reach, hexproof, and "Whenever this creature becomes tapped, it deals damage equal to its power to up to one target creature."

## Red Hulk
{4}{R}{R} — Legendary Creature — Gamma Berserker Villain — 6/7 — uncommon
Reach, trample
Enrage — Whenever Red Hulk is dealt damage, put a +1/+1 counter on him. When you do, he deals damage equal to the number of +1/+1 counters on him to any other target.

## Overflow Submatrix
{2}{B} — Artifact Creature — Borg — 3/3 — rare
Once during each of your turns, you may cast an artifact creature spell from your graveyard. If you cast a spell this way, that artifact creature enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Worldheart Phoenix
{3}{R} — Creature — Phoenix — 2/2 — uncommon
Flying
You may cast this card from your graveyard by paying {W}{U}{B}{R}{G} rather than paying its mana cost. If you do, it enters with two +1/+1 counters on it.

## Rowdy Snowballers
{2}{U} — Creature — Human Peasant Ally — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Sandstone Deadfall
{3} — Artifact — uncommon
{T}, Sacrifice two lands and this artifact: Destroy target attacking creature.

## Arc Reactor
{5} — Artifact — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
This artifact enters tapped.
{T}: Add {C}{C}{C}.

## Marang River Regent // Coil and Catch
{4}{U}{U} // {3}{U} — Creature — Dragon // Instant — Omen — 6/7 — rare
Flying
When this creature enters, return up to two other target nonland permanents to their owners' hands. // Draw three cards, then discard a card. (Then shuffle this card into its owner's library.)

## Jackhammer
{1}{R} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Masumaro, First to Live
{3}{G}{G}{G} — Legendary Creature — Spirit — */* — rare
Masumaro's power and toughness are each equal to twice the number of cards in your hand.

## Mm'menon, Uthros Exile
{1}{U}{R} — Legendary Creature — Jellyfish Advisor — 1/3 — uncommon
Flying
Whenever an artifact you control enters, put a +1/+1 counter on target creature.

## Kresh the Bloodbraided
{2}{B}{R}{G} — Legendary Creature — Human Warrior — 3/3 — mythic
Whenever another creature dies, you may put X +1/+1 counters on Kresh, where X is that creature's power.

## Dawnhand Dissident
{B} — Creature — Elf Warlock — 1/2 — rare
{T}, Blight 1: Surveil 1.
{T}, Blight 2: Exile target card from a graveyard.
During your turn, you may cast creature spells from among cards you own exiled with this creature by removing three counters from among creatures you control in addition to paying their other costs.

## Fledgling Osprey
{U} — Creature — Bird — 1/1 — common
This creature has flying as long as it's enchanted.

## Temur Battle Rage
{1}{R} — Instant — common
Target creature gains double strike until end of turn.
Ferocious — That creature also gains trample until end of turn if you control a creature with power 4 or greater.

## Group Project
{1}{W} — Sorcery — uncommon
Create a 2/2 red and white Spirit creature token.
Flashback—Tap three untapped creatures you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Hermes, Overseer of Elpis
{3}{U} — Legendary Creature — Elder Wizard — 2/4 — rare
Whenever you cast a noncreature spell, create a 1/1 blue Bird creature token with flying and vigilance.
Whenever you attack with one or more Birds, scry 2.

## Moon-Boy, Dino Rider
{1}{G} — Legendary Creature — Ape Human — 2/2 — uncommon
Dinosaur spells you cast cost {1} less to cast.
Whenever Moon-Boy attacks while you control a Dinosaur, Moon-Boy gets +1/+1 until end of turn.

## Sanctum Lurker
{2}{B} — Creature — Horror — 3/2 — rare
When this creature enters, empower Jace 1.
Planeswalkers you control aren't put into their owners' graveyards for having 0 loyalty.
Planeswalkers you control have "[+2]: This planeswalker deals 1 damage to each opponent and you gain 1 life."

## Vigilance
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has vigilance. (Attacking doesn't cause it to tap.)

## Glint-Sleeve Siphoner
{1}{B} — Creature — Human Rogue — 2/1 — rare
Menace
Whenever this creature enters or attacks, you get {E} (an energy counter).
At the beginning of your upkeep, you may pay {E}{E}. If you do, you draw a card and you lose 1 life.

## Ashnod's Harvester
{2} — Artifact Creature — Construct — 3/1 — uncommon
Whenever this creature attacks, exile target card from a graveyard.
Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Zoo Escapees
{1}{G} — Creature — Boar Rhino — 2/2 — common
When this creature leaves the battlefield, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Blightwing Bandit
{3}{B} — Creature — Faerie Rogue — 2/2 — rare
Flying, deathtouch
Whenever you cast your first spell during each opponent's turn, look at the top card of that player's library, then exile it face down. You may play that card for as long as it remains exiled, and mana of any type can be spent to cast it.

## Unbreathing Horde
{2}{B} — Creature — Zombie — 0/0 — rare
This creature enters with a +1/+1 counter on it for each other Zombie you control and each Zombie card in your graveyard.
If this creature would be dealt damage, prevent that damage and remove a +1/+1 counter from it.

## Nahiri, Forged in Fury
{4}{R}{W} — Legendary Creature — Kor Artificer — 5/4 — mythic
Affinity for Equipment (This spell costs {1} less to cast for each Equipment you control.)
Whenever an equipped creature you control attacks, exile the top card of your library. You may play that card this turn. You may cast Equipment spells this way without paying their mana costs.

## Invasion of Regatha // Disciples of the Inferno
{2}{R} — Battle — Siege // Creature — Human Monk — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, it deals 4 damage to another target battle or opponent and 1 damage to up to one target creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
If a noncreature source you control would deal damage to a creature, battle, or opponent, it deals that much damage plus 2 instead.

## Gatstaf Shepherd // Gatstaf Howler
{1}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Exava, Rakdos Blood Witch
{2}{B}{R} — Legendary Creature — Human Cleric — 3/3 — rare
First strike, haste
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
Each other creature you control with a +1/+1 counter on it has haste.

## Verazol, the Split Current
{X}{G}{U} — Legendary Creature — Serpent — 0/0 — rare
Verazol enters with a +1/+1 counter on it for each mana spent to cast it.
Whenever you cast a kicked spell, you may remove two +1/+1 counters from Verazol. If you do, copy that spell. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Ezekiel Sims, Spider-Totem
{4}{G} — Legendary Creature — Spider Human Advisor — 3/5 — uncommon
Reach
At the beginning of combat on your turn, target Spider you control gets +2/+2 until end of turn.

## Noggle Bridgebreaker
{2}{U/R}{U/R} — Creature — Noggle Rogue — 4/3 — common
When this creature enters, return a land you control to its owner's hand.

## Skarrgan Firebird
{4}{R}{R} — Creature — Phoenix — 3/3 — uncommon
Bloodthirst 3 (If an opponent was dealt damage this turn, this creature enters with three +1/+1 counters on it.)
Flying
{R}{R}{R}: Return this card from your graveyard to your hand. Activate only if an opponent was dealt damage this turn.

## Summoner's Bane
{2}{U}{U} — Instant — uncommon
Counter target creature spell. Create a 2/2 blue Illusion creature token.

## Titan of Eternal Fire
{5}{R} — Creature — Giant — 5/6 — rare
Each Human creature you control has "{R}, {T}: This creature deals 1 damage to any target."

## Puca's Covenant
{2}{G} — Enchantment — rare
Whenever a creature you control with a counter on it dies, you may return another target permanent card with mana value less than or equal to the number of counters on that creature from your graveyard to your hand. Do this only once each turn.

## Coral Atoll
(no cost) — Land — uncommon
This land enters tapped.
When this land enters, sacrifice it unless you return an untapped Island you control to its owner's hand.
{T}: Add {C}{U}.

## Brokers Charm
{G}{W}{U} — Instant — uncommon
Choose one —
• Target creature you control gets +1/+0 until end of turn. It deals damage equal to its power to target creature or planeswalker an opponent controls.
• Destroy target enchantment.
• Draw two cards.

## Obsessive Stitcher
{1}{U}{B} — Creature — Human Wizard — 0/3 — uncommon
{T}: Draw a card, then discard a card.
{2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

## Souvenir Snatcher
{4}{U} — Creature — Bird — 4/4 — rare
Mutate {5}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying
Whenever this creature mutates, gain control of target noncreature artifact.

## Archon of Emeria
{2}{W} — Creature — Archon — 2/3 — rare
Flying
Each player can't cast more than one spell each turn.
Nonbasic lands your opponents control enter tapped.

## Placid Rottentail
{G} — Creature — Fungus Rabbit — 1/1 — common
Vigilance
{2}{G}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Hands of Binding
{1}{U} — Sorcery — common
Tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Karn's Touch
{U}{U} — Instant — rare
Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn. (It retains its abilities.)

## Stratozeppelid
{4}{U} — Creature — Beast — 4/4 — uncommon
Flying
This creature can block only creatures with flying.

## Might of Alara
{G} — Instant — common
Domain — Target creature gets +1/+1 until end of turn for each basic land type among lands you control.

## Kelpie Guide
{2}{U} — Creature — Beast — 2/2 — uncommon
{T}: Untap another target permanent you control.
{T}: Tap target permanent. Activate only if you control eight or more lands.

## Snow Villiers
{2}{W} — Legendary Creature — Human Rebel Monk — */3 — uncommon
Vigilance
Snow Villiers's power is equal to the number of creatures you control.

## Impostor Syndrome
{4}{U}{U} — Enchantment — mythic
Whenever a nontoken creature you control deals combat damage to a player, create a token that's a copy of it, except it isn't legendary.

## Harmonized Trio // Brainstorm
{U} // {U} — Creature — Merfolk Bard Wizard // Instant — 1/1 — rare
{T}, Tap two untapped creatures you control: This creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw three cards, then put two cards from your hand on top of your library in any order.

## Frodo, Adventurous Hobbit
{W}{B} — Legendary Creature — Halfling Scout — 1/3 — mythic
Partner with Sam, Loyal Attendant
Vigilance
Whenever Frodo attacks, if you gained 3 or more life this turn, the Ring tempts you. Then if Frodo is your Ring-bearer and the Ring has tempted you two or more times this game, draw a card.

## Transmogrifying Wand
{3} — Artifact — rare
This artifact enters with three charge counters on it.
{1}, {T}, Remove a charge counter from this artifact: Destroy target creature. Its controller creates a 2/4 white Ox creature token. Activate only as a sorcery.

## Spiritmonger
{3}{B}{G} — Creature — Beast — 6/6 — uncommon
Whenever this creature deals damage to a creature, put a +1/+1 counter on this creature.
{B}: Regenerate this creature.
{G}: This creature becomes the color of your choice until end of turn.

## Nyla, Shirshu Sleuth
{4}{B} — Legendary Creature — Mole Beast — 4/5 — rare
When Nyla enters, exile up to one target creature card from your graveyard. If you do, you lose X life and create X Clue tokens, where X is that card's mana value. (A Clue token is an artifact with "{2}, Sacrifice this token: Draw a card.")
At the beginning of your end step, if you control no Clues, return target card exiled with Nyla to its owner's hand.

## Belligerent Sliver
{2}{R} — Creature — Sliver — 2/2 — uncommon
Sliver creatures you control have menace. (They can't be blocked except by two or more creatures.)

## Ghost-Spider, Gwen Stacy
{3}{R}{R} — Legendary Creature — Spider Human Hero — 4/4 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Ghost-Spider attacks, she deals X damage to defending player, where X is the number of attacking creatures.

## Devoted Crop-Mate
{2}{W} — Creature — Human Warrior — 3/2 — uncommon
You may exert this creature as it attacks. When you do, return target creature card with mana value 2 or less from your graveyard to the battlefield. (An exerted creature won't untap during your next untap step.)

## Spectral Snatcher
{4}{B}{B} — Creature — Spirit — 6/5 — common
Ward—Discard a card. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card.)
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Glimmer Lens
{1}{W} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Whenever equipped creature and at least one other creature attack, draw a card.
Equip {1}{W}

## Boiling Rock Prison
(no cost) — Land — common
This land enters tapped.
{T}: Add {B} or {R}.
{4}, {T}, Sacrifice this land: Draw a card.

## Narci, Fable Singer
{1}{W}{B}{G} — Legendary Creature — Human Bard — 3/3 — mythic
Lifelink
Whenever you sacrifice an enchantment, draw a card.
Whenever the final chapter ability of a Saga you control resolves, each opponent loses X life and you gain X life, where X is that Saga's mana value.
