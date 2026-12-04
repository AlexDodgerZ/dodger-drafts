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

## Ravenous Rotbelly
{4}{B} — Creature — Zombie Horror — 4/5 — rare
When this creature enters, you may sacrifice up to three Zombies. When you sacrifice one or more Zombies this way, each opponent sacrifices that many creatures of their choice.

## Black Cat, Cunning Thief
{3}{B}{B} — Legendary Creature — Human Rogue Villain — 2/3 — rare
When Black Cat enters, look at the top nine cards of target opponent's library, exile two of them face down, then put the rest on the bottom of their library in a random order. You may play the exiled cards for as long as they remain exiled. Mana of any type can be spent to cast spells this way.

## Aven Interrupter
{1}{W}{W} — Creature — Bird Rogue — 2/2 — rare
Flash
Flying
When this creature enters, exile target spell. It becomes plotted. (Its owner may cast it as a sorcery on a later turn without paying its mana cost.)
Spells your opponents cast from graveyards or from exile cost {2} more to cast.

## Bone Splinters
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature.

## Old Stickfingers
{X}{B}{G} — Legendary Creature — Horror — */* — rare
When you cast this spell, reveal cards from the top of your library until you reveal X creature cards. Put all creature cards revealed this way into your graveyard, then put the rest on the bottom of your library in a random order.
Old Stickfingers's power and toughness are each equal to the number of creature cards in your graveyard.

## Spinneret and Spiderling
{R} — Legendary Creature — Spider Human Hero — 1/2 — rare
Whenever you attack with two or more Spiders, put a +1/+1 counter on Spinneret and Spiderling.
Whenever Spinneret and Spiderling deals 4 or more damage, exile the top card of your library. Until the end of your next turn, you may play that card.

## Dread Cacodemon
{7}{B}{B}{B} — Creature — Demon — 8/8 — rare
When this creature enters, if you cast it from your hand, destroy all creatures your opponents control, then tap all other creatures you control.

## Zombie Assassin
{4}{B} — Creature — Zombie Assassin — 3/2 — common
{T}, Exile two cards from your graveyard and this creature: Destroy target nonblack creature. It can't be regenerated.

## Icatian Store
(no cost) — Land — rare
This land enters tapped.
You may choose not to untap this land during your untap step.
At the beginning of your upkeep, if this land is tapped, put a storage counter on it.
{T}, Remove any number of storage counters from this land: Add {W} for each storage counter removed this way.

## Caradora, Heart of Alacria
{2}{G}{W} — Legendary Creature — Human Knight — 4/2 — rare
When Caradora enters, you may search your library for a Mount or Vehicle card, reveal it, put it into your hand, then shuffle.
If one or more +1/+1 counters would be put on a creature or Vehicle you control, that many plus one +1/+1 counters are put on it instead.

## Highland Game
{1}{G} — Creature — Elk — 2/1 — common
When this creature dies, you gain 2 life.

## Saved by the Shell
{1}{G} — Instant — uncommon
This spell costs {1} less to cast if you control a Turtle.
Put a +1/+1 counter on target creature you control. It gains trample, hexproof, and indestructible until end of turn.

## Mizzix's Mastery
{3}{R} — Sorcery — rare
Exile target card that's an instant or sorcery from your graveyard. For each card exiled this way, copy it, and you may cast the copy without paying its mana cost. Exile Mizzix's Mastery.
Overload {5}{R}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Fear of Burning Alive
{4}{R}{R} — Enchantment Creature — Nightmare — 4/4 — uncommon
When this creature enters, it deals 4 damage to each opponent.
Delirium — Whenever a source you control deals noncombat damage to an opponent, if there are four or more card types among cards in your graveyard, this creature deals that amount of damage to target creature that player controls.

## Roar of the Crowd
{3}{R} — Sorcery — common
Choose a creature type. Roar of the Crowd deals damage to any target equal to the number of permanents you control of the chosen type.

## Hei Bai, Spirit of Balance
{2}{W/B}{W/B} — Legendary Creature — Bear Spirit — 3/3 — uncommon
Whenever Hei Bai enters or attacks, you may sacrifice another creature or artifact. If you do, put two +1/+1 counters on Hei Bai.
When Hei Bai leaves the battlefield, put its counters on target creature you control.

## Devastating Mastery
{2}{W}{W}{W}{W} — Sorcery — rare
You may pay {2}{W}{W} rather than pay this spell's mana cost.
If the {2}{W}{W} cost was paid, an opponent chooses up to two nonland permanents they control and returns them to their owner's hand.
Destroy all nonland permanents.

## Baton of Morale
{2} — Artifact — uncommon
{2}: Target creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding a player controls are blocking or being blocked by a creature, that player divides that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Wicked Wolf
{2}{G}{G} — Creature — Wolf — 3/3 — rare
When this creature enters, it fights up to one target creature you don't control.
Sacrifice a Food: Put a +1/+1 counter on this creature. It gains indestructible until end of turn. Tap it.

## Kirk, Man of Action
{2}{G}{W}{U} — Legendary Creature — Human Officer — 3/3 — rare
Other Officers, Artificers, Doctors, Pilots, Scientists, and Spacecraft creatures you control get +2/+2.

## Eliminate the Impossible
{1}{U} — Instant — uncommon
Investigate. Creatures your opponents control get -2/-0 until end of turn. If any of them are suspected, they're no longer suspected. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Parker Luck
{2}{B} — Enchantment — rare
At the beginning of your end step, two target players each reveal the top card of their library. They each lose life equal to the mana value of the card revealed by the other player. Then they each put the card they revealed into their hand.

## North Wind Avatar
{2}{U}{U}{R} — Creature — Dragon Spirit Avatar — 5/5 — mythic
Flying
When this creature enters, if you cast it, you may put a card you own from outside the game into your hand.

## Brokers Hideout
(no cost) — Land — common
When this land enters, sacrifice it. When you do, search your library for a basic Forest, Plains, or Island card, put it onto the battlefield tapped, then shuffle and you gain 1 life.

## Rainbow Efreet
{3}{U} — Creature — Efreet — 3/1 — rare
Flying
{U}{U}: This creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Undergrowth Recon
{1}{G}{G} — Enchantment — mythic
At the beginning of your upkeep, return target land card from your graveyard to the battlefield tapped.

## Living Twister
{R}{R}{G} — Creature — Elemental — 2/5 — rare
{1}{R}, Discard a land card: This creature deals 2 damage to any target.
{G}: Return a tapped land you control to its owner's hand.

## Militant Monk
{1}{W}{W} — Creature — Human Monk Cleric — 2/1 — common
Vigilance
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Tidal Influence
{2}{U} — Enchantment — uncommon
Cast this spell only if no permanents named Tidal Influence are on the battlefield.
This enchantment enters with a tide counter on it.
At the beginning of your upkeep, put a tide counter on this enchantment.
As long as there is exactly one tide counter on this enchantment, all blue creatures get -2/-0.
As long as there are exactly three tide counters on this enchantment, all blue creatures get +2/+0.
Whenever there are four or more tide counters on this enchantment, remove all tide counters from it.

## Reason // Believe
{U} // {4}{G} — Sorcery // Sorcery — rare
Scry 3. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Look at the top card of your library. You may put it onto the battlefield if it's a creature card. If you don't, put it into your hand.

## Alert Heedbonder
{1}{G/W}{G/W} — Creature — Human Scout — 2/4 — uncommon
Vigilance
At the beginning of your end step, you gain 1 life for each creature you control with vigilance.

## Future Sight
{2}{U}{U}{U} — Enchantment — rare
Play with the top card of your library revealed.
You may play lands and cast spells from the top of your library.

## Rakish Revelers
{2}{R}{G}{W} — Creature — Elf Druid Rogue — 5/3 — common
When this creature enters, create a 1/1 green and white Citizen creature token.
{2}, Exile this card from your hand: Target land gains "{T}: Add {R}, {G}, or {W}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Grim Flayer
{B}{G} — Creature — Human Warrior — 2/2 — mythic
Trample
Whenever this creature deals combat damage to a player, surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Delirium — This creature gets +2/+2 as long as there are four or more card types among cards in your graveyard.

## Phyrexian Hydra
{3}{G}{G} — Creature — Phyrexian Hydra — 7/7 — rare
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
If damage would be dealt to this creature, prevent that damage. Put a -1/-1 counter on this creature for each 1 damage prevented this way.

## Akroan Conscriptor
{4}{R} — Creature — Human Shaman — 3/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, gain control of another target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Mending Hands
{W} — Instant — common
Prevent the next 4 damage that would be dealt to any target this turn.

## Kodama's Reach
{2}{G} — Sorcery — Arcane — common
Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

## Exploding Barrel
{3} — Artifact — rare
{T}: Add one mana of any color. Put a pressure counter on this artifact.
{8}, {T}, Sacrifice this artifact: It deals 20 damage to target creature. This ability costs {1} less to activate for each pressure counter on this artifact. Activate only as a sorcery.

## Tergrid's Shadow
{3}{B}{B} — Instant — uncommon
Each player sacrifices two creatures.
Foretell {2}{B}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Cartographer's Companion
{3} — Artifact Creature — Gnome — 2/1 — common
When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Cleric of Life's Bond
{W}{B} — Creature — Vampire Cleric — 2/2 — uncommon
Whenever another Cleric you control enters, you gain 1 life.
Whenever you gain life for the first time each turn, put a +1/+1 counter on this creature.

## Kozilek, the Great Distortion
{8}{C}{C} — Legendary Creature — Eldrazi — 12/12 — mythic
When you cast this spell, if you have fewer than seven cards in hand, draw cards equal to the difference.
Menace
Discard a card with mana value X: Counter target spell with mana value X.

## Presumed Dead
{1}{B} — Instant — uncommon
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control and suspect it." (A suspected creature has menace and can't block.)

## Rat Colony
{1}{B} — Creature — Rat — 2/1 — common
This creature gets +1/+0 for each other Rat you control.
A deck can have any number of cards named Rat Colony.

## Infectious Inquiry
{2}{B} — Sorcery — common
You draw two cards and you lose 2 life. Each opponent gets a poison counter.

## Triplicate Spirits
{4}{W}{W} — Sorcery — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Create three 1/1 white Spirit creature tokens with flying.

## Spellgorger Barbarian
{3}{R} — Creature — Human Nightmare Barbarian — 3/1 — common
When this creature enters, discard a card at random.
When this creature leaves the battlefield, draw a card.

## Howling Gale
{1}{G} — Instant — uncommon
Howling Gale deals 1 damage to each creature with flying and each player.
Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Spirit of the Hearth
{4}{W}{W} — Creature — Cat Spirit — 4/5 — rare
Flying
You have hexproof. (You can't be the target of spells or abilities your opponents control.)

## Ornery Goblin
{1}{R} — Creature — Goblin Warrior — 2/1 — common
Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature.

## Cache Grab
{1}{G} — Instant — common
Mill four cards. You may put a permanent card from among the cards milled this way into your hand. If you control a Squirrel or returned a Squirrel card to your hand this way, create a Food token. (To mill four cards, put the top four cards of your library into your graveyard. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Order of Yawgmoth
{2}{B}{B} — Creature — Phyrexian Zombie Knight — 2/2 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature deals damage to a player, that player discards a card.

## Stromgald Spy
{3}{B} — Creature — Human Rogue — 2/4 — uncommon
Whenever this creature attacks and isn't blocked, you may have defending player play with their hand revealed for as long as this creature remains on the battlefield. If you do, this creature assigns no combat damage this turn.

## Bellowing Crier
{1}{U} — Creature — Frog Advisor — 2/1 — common
When this creature enters, draw a card, then discard a card.

## Frilled Oculus
{1}{U} — Creature — Homunculus — 1/3 — common
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Firewake Sliver
{1}{R}{G} — Creature — Sliver — 1/1 — uncommon
All Sliver creatures have haste.
All Slivers have "{1}, Sacrifice this permanent: Target Sliver creature gets +2/+2 until end of turn."

## Luminarch Ascension
{1}{W} — Enchantment — rare
At the beginning of each opponent's end step, if you didn't lose life this turn, you may put a quest counter on this enchantment. (Damage causes loss of life.)
{1}{W}: Create a 4/4 white Angel creature token with flying. Activate only if this enchantment has four or more quest counters on it.

## Rekindled Flame
{2}{R}{R} — Sorcery — rare
Rekindled Flame deals 4 damage to any target.
At the beginning of your upkeep, if an opponent has no cards in hand, you may return this card from your graveyard to your hand.

## Niveous Wisps
{W} — Instant — common
Target creature becomes white until end of turn. Tap that creature.
Draw a card.

## Surveillance Monitor
{3}{U} — Creature — Vedalken Detective — 3/3 — uncommon
When this creature enters, you may collect evidence 4. (Exile cards with total mana value 4 or greater from your graveyard.)
Whenever you collect evidence, create a 1/1 colorless Thopter artifact creature token with flying.

## Ray of Dissolution
{2}{W} — Instant — common
Destroy target enchantment. You gain 3 life.

## Malevolent Noble
{1}{B} — Creature — Human Noble — 2/2 — common
{2}, Sacrifice an artifact or another creature: Put a +1/+1 counter on this creature.

## Supply // Demand
{X}{G}{W} // {1}{W}{U} — Sorcery // Sorcery — uncommon
Create X 1/1 green Saproling creature tokens. // Search your library for a multicolored card, reveal it, put it into your hand, then shuffle.

## Mold Adder
{G} — Creature — Fungus Snake — 1/1 — uncommon
Whenever an opponent casts a blue or black spell, you may put a +1/+1 counter on this creature.

## Repeating Barrage
{1}{R}{R} — Sorcery — rare
Repeating Barrage deals 3 damage to any target.
Raid — {3}{R}{R}: Return this card from your graveyard to your hand. Activate only if you attacked this turn.

## Angel of Grace
{3}{W}{W} — Creature — Angel — 5/4 — mythic
Flash
Flying
When this creature enters, until end of turn, damage that would reduce your life total to less than 1 reduces it to 1 instead.
{4}{W}{W}, Exile this card from your graveyard: Your life total becomes 10.

## Mystic of the Hidden Way
{4}{U} — Creature — Human Monk — 3/2 — common
This creature can't be blocked.
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Open the Graves
{3}{B}{B} — Enchantment — rare
Whenever a nontoken creature you control dies, create a 2/2 black Zombie creature token.

## Doomed Necromancer
{2}{B} — Creature — Human Cleric Mercenary — 2/2 — rare
{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

## T'Challa, the Black Panther
{1}{G}{W} — Legendary Creature — Human Noble Hero — 2/2 — mythic
Whenever T'Challa enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
Whenever you cast an artifact spell with mana value 4 or greater, put two +1/+1 counters on T'Challa.

## Ghostfire Slice
{2}{R} — Instant — uncommon
Devoid (This card has no color.)
This spell costs {2} less to cast if an opponent controls a multicolored permanent.
Ghostfire Slice deals 4 damage to any target.

## Void Shatter
{1}{U}{U} — Instant — uncommon
Devoid (This card has no color.)
Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Drake-Skull Cameo
{3} — Artifact — uncommon
{T}: Add {U} or {B}.

## Loyal Gyrfalcon
{3}{W} — Creature — Bird — 3/3 — uncommon
Defender, flying
Whenever you cast a white spell, this creature loses defender until end of turn.

## Avatar of Will
{6}{U}{U} — Creature — Avatar — 5/6 — rare
If an opponent has no cards in hand, this spell costs {6} less to cast.
Flying

## Mite Overseer
{3}{W} — Creature — Phyrexian Soldier — 4/2 — rare
First strike
During your turn, creature tokens you control get +1/+0 and have first strike.
{3}{W/P}: Create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block." (Players dealt combat damage by it also get a poison counter. {W/P} can be paid with either {W} or 2 life.)

## Vengeful Regrowth
{4}{G}{G} — Sorcery — rare
Return up to three target land cards from your graveyard to the battlefield tapped. Create that many 4/2 green Plant Warrior creature tokens with reach.
Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## S.H.I.E.L.D. Flying Car
{2}{U} — Artifact — Vehicle — 3/3 — rare
Flash
Flying
When this Vehicle enters, exile up to one target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
Crew 1

## Fanatic of Mogis
{3}{R} — Creature — Minotaur Shaman — 4/2 — uncommon
When this creature enters, it deals damage to each opponent equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)

## Dormant Grove // Gnarled Grovestrider
{3}{G} — Enchantment // Creature — Treefolk — uncommon
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if that creature has toughness 6 or greater, transform this enchantment. // Vigilance
Other creatures you control have vigilance.

## Outpost Siege
{3}{R} — Enchantment — rare
As this enchantment enters, choose Khans or Dragons.
• Khans — At the beginning of your upkeep, exile the top card of your library. Until end of turn, you may play that card.
• Dragons — Whenever a creature you control leaves the battlefield, this enchantment deals 1 damage to any target.

## Gwenom, Remorseless
{3}{B}{B} — Legendary Creature — Symbiote Spider Hero — 4/4 — mythic
Deathtouch, lifelink
Whenever Gwenom attacks, until end of turn, you may look at the top card of your library any time and you may play cards from the top of your library. If you cast a spell this way, pay life equal to its mana value rather than pay its mana cost.

## Favor of the Woods
{2}{G} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature blocks, you gain 3 life.

## Jaspera Sentinel
{G} — Creature — Elf Rogue — 1/2 — common
Reach
{T}, Tap an untapped creature you control: Add one mana of any color.

## Glacial Dragonhunt
{U}{R} — Sorcery — uncommon
Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Battlefield Percher
{3}{B}{B} — Creature — Bird — 2/2 — uncommon
Flying
This creature can block only creatures with flying.
{1}{B}: This creature gets +1/+1 until end of turn.

## Oltec Archaeologists
{4}{W} — Creature — Human Artificer Scout — 4/4 — common
When this creature enters, choose one —
• Return target artifact card from your graveyard to your hand.
• Scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Spectacular Pileup
{3}{W}{W} — Sorcery — rare
All creatures and Vehicles lose indestructible until end of turn, then destroy all creatures and Vehicles.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Duergar Hedge-Mage
{2}{R/W} — Creature — Dwarf Shaman — 2/2 — uncommon
When this creature enters, if you control two or more Mountains, you may destroy target artifact.
When this creature enters, if you control two or more Plains, you may destroy target enchantment.

## Rikala, Homarid King
{1}{G}{U} — Legendary Creature — Lobster Noble — 0/4 — rare
At the beginning of your upkeep, put a tide counter on Rikala. Then if there are four or more tide counters on Rikala, remove them.
Creatures you control get +1/+0 for each tide counter on Rikala.
Whenever you tap an Island for mana, if there are three or more tide counters on Rikala, add an additional {U}.

## Aphemia, the Cacophony
{1}{B} — Legendary Enchantment Creature — Harpy — 2/1 — rare
Flying
At the beginning of your end step, you may exile an enchantment card from your graveyard. If you do, create a 2/2 black Zombie creature token.

## Curse of Hospitality
{2}{R} — Enchantment — Aura Curse — rare
Enchant player
Creatures attacking enchanted player have trample.
Whenever a creature deals combat damage to enchanted player, that player exiles the top card of their library. Until end of turn, that creature's controller may play that card and they may spend mana as though it were mana of any color to cast that spell.

## Natural Reclamation
{4}{G} — Instant — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Destroy target artifact or enchantment.

## Extricator of Sin // Extricator of Flesh
{2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror — 0/3 — uncommon
When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
{2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

## Invoke the Firemind
{X}{U}{U}{R} — Sorcery — rare
Choose one —
• Draw X cards.
• Invoke the Firemind deals X damage to any target.

## Ashnod, Flesh Mechanist
{B} — Legendary Creature — Human Artificer — 1/1 — rare
Deathtouch
Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
{5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

## Dragon Hatchling
{1}{R} — Creature — Dragon — 0/1 — common
Flying
{R}: This creature gets +1/+0 until end of turn.

## Angel of the Dawn
{4}{W} — Creature — Angel — 3/3 — common
Flying
When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.

## Reclamation Sage
{2}{G} — Creature — Elf Shaman — 2/1 — uncommon
When this creature enters, you may destroy target artifact or enchantment.

## Feed the Flames
{3}{R} — Instant — common
Feed the Flames deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Mirkwood Channeler
{3}{G} — Creature — Elf Druid — 3/3 — rare
At the beginning of combat on your turn, target Elf you control gains trample and gets +X/+X until end of turn, where X is the number of Forests you control.

## Geistflame Reservoir
{2}{R} — Artifact — rare
Whenever you cast an instant or sorcery spell, put a charge counter on this artifact.
{1}{R}, {T}, Remove any number of charge counters from this artifact: It deals that much damage to any target.
{1}{R}, {T}: Exile the top card of your library. You may play that card this turn.

## Master of Dark Rites
{B} — Creature — Vampire Cleric — 1/1 — rare
{T}, Sacrifice another creature: Add {B}{B}{B}. Spend this mana only to cast Vampire, Cleric, and/or Demon spells.

## Nimble Hobbit
{1}{W} — Creature — Halfling Peasant — 1/3 — common
Whenever this creature attacks, you may sacrifice a Food or pay {2}{W}. When you do, tap target creature an opponent controls.

## Sprouting Phytohydra
{4}{G} — Creature — Plant Hydra — 0/2 — rare
Defender (This creature can't attack.)
Whenever this creature is dealt damage, you may create a token that's a copy of this creature.

## Bigger on the Inside
{3}{R}{G} — Enchantment — Aura — uncommon
Enchant artifact or land
Enchanted permanent has "{T}: Target player adds two mana of any one color. The next spell they cast this turn has cascade." (When they cast their next spell, they exile cards from the top of their library until they exile a nonland card that costs less. They may cast it without paying its mana cost. They put the exiled cards on the bottom in a random order.)

## Compel Brutality
{1}{G} — Instant — common
Choose one —
• Target creature you control deals damage equal to its power to target creature or planeswalker an opponent controls.
• Target planeswalker you control deals damage equal to its loyalty to target creature or planeswalker an opponent controls.

## Teyo, Lightshield Expert
{1}{W} — Legendary Creature — Human Cleric — 1/1 — uncommon
Flash
When Teyo enters, target permanent you control gains hexproof until end of turn. Put a +1/+1 counter on it if it's a creature. Put a loyalty counter on it if it's a planeswalker. (It can't be the target of spells or abilities your opponents control.)

## Collector's Cage
{1}{W} — Artifact — mythic
Hideaway 5 (When this artifact enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
{1}, {T}: Put a +1/+1 counter on target creature you control. Then if you control three or more creatures with different powers, you may play the exiled card without paying its mana cost.

## Revive
{1}{G} — Sorcery — common
Return target green card from your graveyard to your hand.

## Dark Dabbling
{2}{B} — Instant — common
Regenerate target creature. Draw a card. (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, also regenerate each other creature you control.

## Wrecking Ogre
{4}{R} — Creature — Ogre Warrior — 3/3 — rare
Double strike
Bloodrush — {3}{R}{R}, Discard this card: Target attacking creature gets +3/+3 and gains double strike until end of turn.

## Hallowed Healer
{2}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next 2 damage that would be dealt to any target this turn.
Threshold — {T}: Prevent the next 4 damage that would be dealt to any target this turn. Activate only if there are seven or more cards in your graveyard.

## Vengeful Devil
{1}{R} — Creature — Devil — 1/1 — uncommon
Haste
Morbid — {T}: This creature deals 1 damage to any target. Activate only if a creature died this turn.

## Waterknot
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Seraph of the Sword
{3}{W} — Creature — Angel — 3/3 — rare
Flying
Prevent all combat damage that would be dealt to this creature.

## Rumbleweed
{10}{G} — Creature — Plant Elemental — 8/8 — rare
This spell costs {1} less to cast for each land card in your graveyard.
Reach, vigilance, trample
When this creature enters, other creatures you control get +3/+3 and gain trample until end of turn.

## Dirtcowl Wurm
{4}{G} — Creature — Wurm — 3/4 — rare
Whenever an opponent plays a land, put a +1/+1 counter on this creature.

## Rangers' Refueler
{1}{U} — Artifact — Vehicle — 3/3 — uncommon
Whenever you activate an exhaust ability, draw a card.
Exhaust — {4}: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it. (Activate each exhaust ability only once.)
Crew 2

## Festival Crasher
{1}{R} — Creature — Devil — 1/3 — common
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Daring Buccaneer
{R} — Creature — Human Pirate — 2/2 — uncommon
As an additional cost to cast this spell, reveal a Pirate card from your hand or pay {2}.

## Blink of an Eye
{1}{U} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

## Entrust the Spark
{3}{G}{U} — Sorcery — rare
You may sacrifice a planeswalker. If you do, search your library for a planeswalker card, put it onto the battlefield, then shuffle.

## Holy Armor
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +0/+2.
{W}: Enchanted creature gets +0/+1 until end of turn.

## Songbirds' Blessing
{3}{W} — Enchantment — Aura — rare
Enchant creature
Whenever enchanted creature attacks, reveal cards from the top of your library until you reveal an Aura card. You may put that card onto the battlefield. If you don't, put it into your hand. Put the rest on the bottom of your library in a random order.

## Solar Blaze
{2}{R}{W} — Sorcery — rare
Each creature deals damage to itself equal to its power.

## Kaza, Roil Chaser
{U}{R} — Legendary Creature — Human Wizard — 1/2 — rare
Flying, haste
{T}: The next instant or sorcery spell you cast this turn costs {X} less to cast, where X is the number of Wizards you control as this ability resolves.

## Living Lore
{3}{U} — Creature — Avatar — */* — uncommon
As this creature enters, exile an instant or sorcery card from your graveyard.
Living Lore's power and toughness are each equal to the exiled card's mana value.
Whenever this creature deals combat damage, you may sacrifice it. If you do, you may cast the exiled card without paying its mana cost.

## Twinstrike
{3}{B}{R} — Instant — uncommon
Twinstrike deals 2 damage to each of two target creatures.
Hellbent — Destroy those creatures instead if you have no cards in hand.

## Lorcan, Warlock Collector
{5}{B}{B} — Legendary Creature — Devil — 6/6 — rare
Flying
Whenever a creature card is put into an opponent's graveyard from anywhere, you may pay life equal to its mana value. If you do, put it onto the battlefield under your control. It's a Warlock in addition to its other types.
If a Warlock you control would die, exile it instead.

## Sift
{3}{U} — Sorcery — common
Draw three cards, then discard a card.

## Aven Mindcensor
{2}{W} — Creature — Bird Wizard — 2/1 — uncommon
Flash
Flying
If an opponent would search a library, that player searches the top four cards of that library instead.

## Cartographer's Survey
{3}{G} — Sorcery — uncommon
Look at the top seven cards of your library. Put up to two land cards from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.

## Surge of Brilliance
{1}{U} — Instant — uncommon
Paradox — Draw a card for each spell you've cast this turn from anywhere other than your hand.
Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Sunfall
{3}{W}{W} — Sorcery — rare
Exile all creatures. Incubate X, where X is the number of creatures exiled this way. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Cloud Sprite
{U} — Creature — Faerie — 1/1 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
This creature can block only creatures with flying.

## Stir the Sands
{4}{B}{B} — Sorcery — uncommon
Create three 2/2 black Zombie creature tokens.
Cycling {3}{B} ({3}{B}, Discard this card: Draw a card.)
When you cycle this card, create a 2/2 black Zombie creature token.

## Reality Scramble
{2}{R}{R} — Sorcery — rare
Put target permanent you own on the bottom of your library. Reveal cards from the top of your library until you reveal a card that shares a card type with that permanent. Put that card onto the battlefield and the rest on the bottom of your library in a random order.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Increasing Devotion
{3}{W}{W} — Sorcery — rare
Create five 1/1 white Human creature tokens. If this spell was cast from a graveyard, create ten of those tokens instead.
Flashback {7}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Touch of Death
{2}{B} — Sorcery — common
Touch of Death deals 1 damage to target player or planeswalker. You gain 1 life.
Draw a card at the beginning of the next turn's upkeep.

## Sokenzan Renegade
{2}{R} — Creature — Ogre Samurai Mercenary — 3/3 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
At the beginning of your upkeep, if a player has more cards in hand than each other player, the player who has the most cards in hand gains control of this creature.

## Steal the Show
{2}{R} — Sorcery — rare
Choose one or both —
• Target player discards any number of cards, then draws that many cards.
• Steal the Show deals damage equal to the number of instant and sorcery cards in your graveyard to target creature or planeswalker.

## Teferi, Temporal Pilgrim
{3}{U}{U} — Legendary Planeswalker — Teferi — mythic
Whenever you draw a card, put a loyalty counter on Teferi.
0: Draw a card.
−2: Create a 2/2 blue Spirit creature token with vigilance and "Whenever you draw a card, put a +1/+1 counter on this token."
−12: Target opponent chooses a permanent they control and returns it to its owner's hand. Then they shuffle each nonland permanent they control into its owner's library.

## Slinking Giant
{2}{R}{R} — Creature — Giant Rogue — 4/4 — uncommon
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever this creature blocks or becomes blocked, it gets -3/-0 until end of turn.

## Nantuko Shade
{B}{B} — Creature — Insect Shade — 2/1 — rare
{B}: This creature gets +1/+1 until end of turn.

## Glaring Aegis
{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap target creature an opponent controls.
Enchanted creature gets +1/+3.

## Thieving Sprite
{2}{B} — Creature — Faerie Rogue — 1/1 — common
Flying
When this creature enters, target player reveals X cards from their hand, where X is the number of Faeries you control. You choose one of those cards. That player discards that card.

## Jeweled Amulet
{0} — Artifact — uncommon
{1}, {T}: Put a charge counter on this artifact. Note the type of mana spent to pay this activation cost. Activate only if there are no charge counters on this artifact.
{T}, Remove a charge counter from this artifact: Add one mana of this artifact's last noted type.

## Fan Bearer
{W} — Creature — Zombie — 1/2 — common
{2}, {T}: Tap target creature.

## Zealots en-Dal
{3}{W} — Creature — Human Soldier — 2/4 — uncommon
At the beginning of your upkeep, if all nonland permanents you control are white, you gain 1 life.

## Uktabi Wildcats
{4}{G} — Creature — Cat — */* — rare
Uktabi Wildcats's power and toughness are each equal to the number of Forests you control.
{G}, Sacrifice a Forest: Regenerate this creature.

## Drownyard Amalgam
{4}{U} — Creature — Zombie Horror — 3/6 — common
When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
{2}{U}: This creature can't be blocked this turn.

## Walking Sponge
{1}{U} — Creature — Sponge — 1/1 — uncommon
{T}: Target creature loses your choice of flying, first strike, or trample until end of turn.

## Possibility Storm
{3}{R}{R} — Enchantment — rare
Whenever a player casts a spell from their hand, that player exiles it, then exiles cards from the top of their library until they exile a card that shares a card type with it. That player may cast that card without paying its mana cost. Then they put all cards exiled with this enchantment on the bottom of their library in a random order.

## Whisper Agent
{1}{U/B}{U/B} — Creature — Human Rogue — 3/2 — common
Flash
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Unlucky Witness
{R} — Creature — Human Citizen — 1/1 — uncommon
When this creature dies, exile the top two cards of your library. Until your next end step, you may play one of those cards.

## Cold Case Cracker
{3}{U} — Creature — Spirit Detective — 3/3 — common
Flying
When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ral, Storm Conduit
{2}{U}{R} — Legendary Planeswalker — Ral — rare
Whenever you cast or copy an instant or sorcery spell, Ral deals 1 damage to target opponent or planeswalker.
+2: Scry 1.
−2: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Phyrexian Dragon Engine
{3} — Artifact Creature — Phyrexian Dragon — 2/2 — rare
Double strike
When this creature enters from your graveyard, you may discard your hand. If you do, draw three cards.
Unearth {3}{R}{R}
(Melds with Mishra, Claimed by Gix.)

## Defiler of Flesh
{2}{B}{B} — Creature — Phyrexian Horror — 4/4 — rare
Menace
As an additional cost to cast black permanent spells, you may pay 2 life. Those spells cost {B} less to cast if you paid life this way. This effect reduces only the amount of black mana you pay.
Whenever you cast a black permanent spell, target creature you control gets +1/+1 and gains menace until end of turn.

## Feisty Spikeling
{1}{R/W} — Creature — Shapeshifter — 2/1 — common
Changeling (This card is every creature type.)
During your turn, this creature has first strike.

## Sawback Manticore
{3}{R}{G} — Creature — Manticore — 2/4 — rare
{4}: This creature gains flying until end of turn.
{1}: This creature deals 2 damage to target attacking or blocking creature. Activate only if this creature is attacking or blocking and only once each turn.

## Feign Death
{B} — Instant — common
Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

## Camel
{W} — Creature — Camel — 0/1 — common
Banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
As long as this creature is attacking, prevent all damage Deserts would deal to this creature and to creatures banded with this creature.

## Ajani's Chosen
{2}{W}{W} — Creature — Cat Soldier — 3/3 — rare
Whenever an enchantment you control enters, create a 2/2 white Cat creature token. If that enchantment is an Aura, you may attach it to the token.

## Jeweled Spirit
{3}{W}{W} — Creature — Spirit — 3/3 — rare
Flying
Sacrifice two lands: This creature gains protection from artifacts or from the color of your choice until end of turn.

## Knight of Dusk's Shadow
{1}{B} — Creature — Human Knight — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Your opponents can't gain life.
{1}{B}: This creature gets +1/+1 until end of turn.

## Famished Foragers
{3}{R} — Creature — Vampire — 4/3 — common
When this creature enters, if an opponent lost life this turn, add {R}{R}{R}.
{2}{R}, Discard a card: Draw a card.

## The Legend of Kuruk // Avatar Kuruk
{2}{U}{U} — Enchantment — Saga // Legendary Creature — Avatar — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Scry 2, then draw a card.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever you cast a spell, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."
Exhaust — Waterbend {20}: Take an extra turn after this one. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

## Skull Skaab
{U}{B} — Creature — Zombie — 2/2 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
Whenever a creature you control exploits a nontoken creature, create a 2/2 black Zombie creature token.

## Rumbling Crescendo
{3}{R}{R} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{R}, Sacrifice this enchantment: Destroy up to X target lands, where X is the number of verse counters on this enchantment.

## Curator of Sun's Creation
{3}{R} — Creature — Human Artificer — 3/3 — uncommon
Whenever you discover, discover again for the same value. This ability triggers only once each turn.

## Stenchskipper
{3}{B} — Creature — Elemental — 6/5 — rare
Flying
At the beginning of the end step, if you control no Goblins, sacrifice this creature.

## Helm of Kaldra
{3} — Legendary Artifact — Equipment — rare
Equipped creature has first strike, trample, and haste.
{1}: If you control Equipment named Helm of Kaldra, Sword of Kaldra, and Shield of Kaldra, create Kaldra, a legendary 4/4 colorless Avatar creature token. Attach those Equipment to it.
Equip {2}

## Nivix Barrier
{3}{U} — Creature — Illusion Wall — 0/4 — common
Flash (You may cast this spell any time you could cast an instant.)
Defender (This creature can't attack.)
When this creature enters, target attacking creature gets -4/-0 until end of turn.

## Dust Elemental
{2}{W}{W} — Creature — Elemental — 6/6 — rare
Flash (You may cast this spell any time you could cast an instant.)
Flying; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
When this creature enters, return three creatures you control to their owner's hand.

## Mana Reflection
{4}{G}{G} — Enchantment — rare
If you tap a permanent for mana, it produces twice as much of that mana instead.

## Unmake
{W/B}{W/B}{W/B} — Instant — common
Exile target creature.

## Natural Spring
{3}{G}{G} — Sorcery — common
Target player gains 8 life.

## Blood Divination
{3}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Draw three cards.

## Storrev, Devkarin Lich
{1}{B}{B}{G} — Legendary Creature — Zombie Elf Wizard — 5/4 — rare
Trample
Whenever Storrev deals combat damage to a player or planeswalker, return to your hand target creature or planeswalker card in your graveyard that wasn't put there this combat.

## Recoup
{1}{R} — Sorcery — uncommon
Target sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (Mana cost includes color.)
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Nomadic Elf
{1}{G} — Creature — Elf Nomad — 2/2 — common
{1}{G}: Add one mana of any color.

## Winter, Team Player
{4}{R} — Legendary Creature — Human Warrior — 3/3 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Whenever you cast a noncreature spell, creatures you control get +1/+0 until end of turn.

## Broken Fall
{2}{G} — Enchantment — common
Return this enchantment to its owner's hand: Regenerate target creature.

## Gruul Ragebeast
{5}{R}{G} — Creature — Beast — 6/6 — rare
Whenever this creature or another creature you control enters, that creature fights target creature an opponent controls.

## Forgotten Ancient
{3}{G} — Creature — Elemental — 0/3 — rare
Whenever a player casts a spell, you may put a +1/+1 counter on this creature.
At the beginning of your upkeep, you may move any number of +1/+1 counters from this creature onto other creatures.

## Eldrazi Displacer
{2}{W} — Creature — Eldrazi — 3/3 — rare
Devoid (This card has no color.)
{2}{C}: Exile another target creature, then return it to the battlefield tapped under its owner's control. ({C} represents colorless mana.)

## Tromp the Domains
{5}{G} — Sorcery — uncommon
Domain — Until end of turn, creatures you control gain trample and get +1/+1 for each basic land type among lands you control.

## Belfry Spirit
{3}{W}{W} — Creature — Spirit — 1/1 — uncommon
Flying
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, create two 1/1 black Bat creature tokens with flying.

## Blinkmoth Infusion
{12}{U}{U} — Instant — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Untap all artifacts.

## Avacyn's Collar, the Symbol of Her Church
{1}{W} — Artifact — Equipment — rare
Equipped creature can't attack, block, or transform, and its activated abilities can't be activated.
Shackle {3} ({3}: Attach to target creature you don't control. Shackle only as a sorcery.)

## Barroom Brawl
{1}{G} — Sorcery — rare
Target creature you control fights target creature the opponent to your left controls. Then that player may copy this spell and may choose new targets for the copy.

## Corrosive Mentor
{2}{B} — Creature — Elemental Rogue — 1/3 — uncommon
Black creatures you control have wither. (They deal damage to creatures in the form of -1/-1 counters.)

## Intelligence Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{5}, {T}: Draw X cards, where X is the number of Bobbleheads you control.

## Songs of the Damned
{B} — Instant — uncommon
Add {B} for each creature card in your graveyard.

## Searchlight Geist
{2}{B} — Creature — Spirit — 2/1 — common
Flying
{3}{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Glimmerburst
{3}{U} — Instant — common
Draw two cards. Create a 1/1 white Glimmer enchantment creature token.

## Kiora Bests the Sea God
{5}{U}{U} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create an 8/8 blue Kraken creature token with hexproof.
II — Tap all nonland permanents target opponent controls. They don't untap during their controller's next untap step.
III — Gain control of target permanent an opponent controls. Untap it.

## Moonveil Regent
{3}{R} — Creature — Dragon — 4/4 — mythic
Flying
Whenever you cast a spell, you may discard your hand. If you do, draw a card for each of that spell's colors.
When this creature dies, it deals X damage to any target, where X is the number of colors among permanents you control.

## Hedonist's Trove
{5}{B}{B} — Enchantment — rare
When this enchantment enters, exile target opponent's graveyard.
You may play lands from among cards exiled with this enchantment.
You may cast spells from among cards exiled with this enchantment. You can't cast more than one spell this way each turn.

## Whipkeeper
{2}{R}{R} — Creature — Dwarf — 1/1 — uncommon
{T}: This creature deals damage to target creature equal to the damage already dealt to it this turn.

## All-Fates Scroll
{3} — Artifact — uncommon
{T}: Add one mana of any color.
{7}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of differently named lands you control.

## Canonized in Blood
{1}{B} — Enchantment — uncommon
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on target creature you control. (You descended if a permanent card was put into your graveyard from anywhere.)
{5}{B}{B}, Sacrifice this enchantment: Create a 4/3 white and black Vampire Demon creature token with flying.

## Coliseum Behemoth
{5}{G}{G} — Creature — Beast — 7/7 — uncommon
Trample
When this creature enters, choose one —
• Destroy target artifact or enchantment.
• Draw a card.

## Foul Watcher
{1}{U} — Creature — Nightmare Bird — 1/2 — common
Flying
When this creature enters, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
Delirium — This creature gets +1/+0 as long as there are four or more card types among cards in your graveyard.

## Rhox Veteran
{3}{W} — Creature — Rhino Soldier — 2/4 — common
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Whenever this creature attacks, tap target creature an opponent controls.

## Rex, Cyber-Hound
{1}{W}{U} — Legendary Artifact Creature — Robot Dog — 2/2 — rare
Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
Rex has all activated abilities of all cards in exile with brain counters on them.

## Misthios's Fury
{1}{R} — Instant — common
Misthios's Fury deals 3 damage to target creature. If you control an Equipment, Misthios's Fury also deals 2 damage to that creature's controller.

## Sutured Ghoul
{4}{B}{B}{B} — Creature — Zombie — */* — rare
Trample
As this creature enters, exile any number of creature cards from your graveyard.
Sutured Ghoul's power is equal to the total power of the exiled cards and its toughness is equal to their total toughness.

## Merchant Ship
{U} — Creature — Human — 0/2 — uncommon
This creature can't attack unless defending player controls an Island.
Whenever this creature attacks and isn't blocked, you gain 2 life.
When you control no Islands, sacrifice this creature.

## Majestic Metamorphosis
{2}{U} — Instant — common
Until end of turn, target artifact or creature becomes a 4/4 Angel artifact creature and gains flying.
Draw a card.

## Intrepid Paleontologist
{1}{G} — Creature — Human Druid — 2/2 — rare
{T}: Add one mana of any color.
{2}: Exile target card from a graveyard.
You may cast Dinosaur creature spells from among cards you own exiled with this creature. If you cast a spell this way, that creature enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Bloodhall Ooze
{R} — Creature — Ooze — 1/1 — rare
At the beginning of your upkeep, if you control a black permanent, you may put a +1/+1 counter on this creature.
At the beginning of your upkeep, if you control a green permanent, you may put a +1/+1 counter on this creature.

## Oread of Mountain's Blaze
{1}{R} — Enchantment Creature — Nymph — 1/3 — common
{2}{R}, Discard a card: Draw a card.

## Hideous End
{1}{B}{B} — Instant — common
Destroy target nonblack creature. Its controller loses 2 life.

## Archon of Justice
{3}{W}{W} — Creature — Archon — 4/4 — rare
Flying
When this creature dies, exile target permanent.

## Allay
{1}{W} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Destroy target enchantment.

## Polyraptor
{6}{G}{G} — Creature — Dinosaur — 5/5 — mythic
Enrage — Whenever this creature is dealt damage, create a token that's a copy of this creature.

## Devout Monk
{W} — Creature — Human Monk Cleric — 1/1 — common
When this creature enters, you gain 1 life.

## Prized Elephant
{3}{W} — Creature — Elephant — 3/3 — uncommon
This creature gets +1/+1 as long as you control a Forest.
{G}: This creature gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Paladin Elizabeth Taggerdy
{1}{R}{W} — Legendary Creature — Human Knight — 3/2 — rare
Battalion — Whenever Paladin Elizabeth Taggerdy and at least two other creatures attack, draw a card, then you may put a creature card with mana value X or less from your hand onto the battlefield tapped and attacking, where X is Paladin Elizabeth Taggerdy's power.

## Cruel Truths
{3}{B} — Instant — common
Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Myr Custodian
{3} — Artifact Creature — Myr — 2/3 — common
When this creature enters, scry 2. Then each opponent may scry 1. (To scry X, a player looks at the top X cards of their library, then puts any number of them on the bottom and the rest on top in any order.)

## Samite Archer
{1}{W}{U} — Creature — Human Cleric Archer — 1/1 — uncommon
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
{T}: This creature deals 1 damage to any target.

## Quandrix, the Proof
{4}{G}{U} — Legendary Creature — Elder Dragon — 6/6 — mythic
Flying, trample
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Instant and sorcery spells you cast from your hand have cascade.

## Thrashing Brontodon
{1}{G}{G} — Creature — Dinosaur — 3/4 — uncommon
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Purging Scythe
{5} — Artifact — rare
At the beginning of your upkeep, this artifact deals 2 damage to the creature with the least toughness. If two or more creatures are tied for least toughness, you choose one of them.

## New Way Forward
{2}{U}{R}{W} — Instant — rare
The next time a source of your choice would deal damage to you this turn, prevent that damage. When damage is prevented this way, New Way Forward deals that much damage to that source's controller and you draw that many cards.

## Behind the Mask
{U} — Instant — common
As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
Until end of turn, target artifact or creature becomes an artifact creature with base power and toughness 4/3. If evidence was collected, it has base power and toughness 1/1 until end of turn instead.

## Kyren Negotiations
{2}{R}{R} — Enchantment — uncommon
Tap an untapped creature you control: This enchantment deals 1 damage to target player or planeswalker.

## Dinotomaton
{3}{R} — Artifact Creature — Dinosaur Gnome — 4/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, target creature you control gains menace until end of turn.

## Sygg, River Cutthroat
{U/B}{U/B} — Legendary Creature — Merfolk Rogue — 1/3 — rare
At the beginning of each end step, if an opponent lost 3 or more life this turn, you may draw a card. (Damage causes loss of life.)

## Court Hussar
{2}{U} — Creature — Vedalken Knight — 1/3 — common
Vigilance
When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest on the bottom of your library in any order.
When this creature enters, sacrifice it unless {W} was spent to cast it.

## Reckless Embermage
{3}{R} — Creature — Human Wizard — 2/2 — rare
{1}{R}: This creature deals 1 damage to any target and 1 damage to itself.

## Soul's Fire
{2}{R} — Instant — common
Target creature you control deals damage equal to its power to any target.

## Yoshimaru, Beloved Companion
{2}{W} — Legendary Creature — Dog — 2/2 — uncommon
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.
{6}: Put a +1/+1 counter on target legendary creature.

## Shocking Grasp
{1}{U} — Instant — common
Target creature gets -2/-0 until end of turn.
Draw a card.

## Soul Burn
{X}{2}{B} — Sorcery — common
Spend only black and/or red mana on X.
Soul Burn deals X damage to any target. You gain life equal to the damage dealt, but not more than the amount of {B} spent on X, the player's life total before the damage was dealt, the planeswalker's loyalty before the damage was dealt, or the creature's toughness.

## Foreboding Steamboat
{3}{B}{B} — Artifact — Vehicle — 5/7 — rare
When this Vehicle enters, each player chooses two nontoken, non-Vehicle creatures they control. Exile them until this Vehicle leaves the battlefield.
Whenever this Vehicle attacks, put a card exiled with it into its owner's graveyard. If you do, investigate.
Crew 2

## Snake Pit
{3}{G} — Enchantment — uncommon
Whenever an opponent casts a blue or black spell, you may create a 1/1 green Snake creature token.

## Renegade's Getaway
{2}{B} — Instant — common
Target permanent gains indestructible until end of turn. Create a 1/1 colorless Servo artifact creature token. (Effects that say "destroy" don't destroy a permanent with indestructible, and if it's a creature, it can't be destroyed by damage.)

## Arwen's Gift
{3}{U} — Sorcery — common
This spell costs {1} less to cast if you control two or more legendary creatures.
Scry 2, then draw two cards.

## Trueheart Duelist
{1}{W} — Creature — Human Warrior — 2/2 — uncommon
This creature can block an additional creature each combat.
Embalm {2}{W} ({2}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Human Warrior with no mana cost. Embalm only as a sorcery.)

## Armorcraft Judge
{3}{G} — Creature — Elf Artificer — 3/3 — uncommon
When this creature enters, draw a card for each creature you control with a +1/+1 counter on it.

## Council of Echoes
{4}{U}{U} — Creature — Spirit Advisor — 4/4 — uncommon
Flying
Descend 4 — When this creature enters, if there are four or more permanent cards in your graveyard, return up to one target nonland permanent other than this creature to its owner's hand.

## Thirsting Axe
{3} — Artifact — Equipment — uncommon
Equipped creature gets +4/+0.
At the beginning of your end step, if equipped creature didn't deal combat damage to a creature this turn, sacrifice it.
Equip {2}

## Rise from the Grave
{4}{B} — Sorcery — uncommon
Put target creature card from a graveyard onto the battlefield under your control. That creature is a black Zombie in addition to its other colors and types.

## Arm the Cathars
{1}{W}{W} — Sorcery — uncommon
Until end of turn, target creature gets +3/+3, up to one other target creature gets +2/+2, and up to one other target creature gets +1/+1. Those creatures gain vigilance until end of turn.

## Sozin's Comet
{3}{R}{R} — Sorcery — mythic
Each creature you control gains firebending 5 until end of turn. (Whenever it attacks, add {R}{R}{R}{R}{R}. This mana lasts until end of combat.)
Foretell {2}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## U.S.S. Cerritos, Following Up
{5} — Legendary Artifact — Spacecraft — 4/4 — uncommon
When U.S.S. Cerritos enters, create two 1/1 red Officer creature tokens.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying

## Chainer, Nightmare Adept
{2}{B}{R} — Legendary Creature — Human Minion — 3/2 — rare
Discard a card: You may cast a creature spell from your graveyard this turn. Activate only once each turn.
Whenever a nontoken creature you control enters, if you didn't cast it from your hand, it gains haste until your next turn.

## Hydra's Growth
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
At the beginning of your upkeep, double the number of +1/+1 counters on enchanted creature.

## Terisian Mindbreaker
{7} — Artifact Creature — Juggernaut — 6/4 — rare
Whenever this creature attacks, defending player mills half their library, rounded up.
Unearth {1}{U}{U}{U} ({1}{U}{U}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Mind Unbound
{4}{U}{U} — Enchantment — rare
At the beginning of your upkeep, put a lore counter on this enchantment, then draw a card for each lore counter on this enchantment.

## Courier of Comestibles
{1}{G} — Creature — Human Citizen — 1/2 — uncommon
When this creature enters, you may search your library for a Food card, reveal it, put it into your hand, then shuffle. If you don't put a card into your hand this way, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Vow of Flight
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has flying, and can't attack you or planeswalkers you control.

## Gwafa Hazid, Profiteer
{1}{W}{U} — Legendary Creature — Human Rogue — 2/2 — rare
{W}{U}, {T}: Put a bribery counter on target creature you don't control. Its controller draws a card.
Creatures with bribery counters on them can't attack or block.

## Jace's Archivist
{1}{U}{U} — Creature — Vedalken Wizard — 2/2 — rare
{U}, {T}: Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.

## Mannichi, the Fevered Dream
{2}{R} — Legendary Creature — Spirit — 1/2 — rare
{1}{R}: Switch each creature's power and toughness until end of turn.

## Duskmantle Operative
{1}{B} — Creature — Human Rogue — 2/2 — common
This creature can't be blocked by creatures with power 4 or greater.

## Fleetfeather Sandals
{2} — Artifact — Equipment — common
Equipped creature has flying and haste.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Luxior, Ignited
{4} — Legendary Artifact Planeswalker — Equipment Luxior — rare
Equipped creature gets +1/+1 for each counter on Luxior, Ignited.
+1: Attach this Equipment to up to one target creature you control.
−2: Equipped creature gets +2/+2 and gains double strike until end of turn.

## Perilous Vault
{4} — Artifact — mythic
{5}, {T}, Exile this artifact: Exile all nonland permanents.

## Nissa, Vital Force
{3}{G}{G} — Legendary Planeswalker — Nissa — mythic
+1: Untap target land you control. Until your next turn, it becomes a 5/5 Elemental creature with haste. It's still a land.
−3: Return target permanent card from your graveyard to your hand.
−6: You get an emblem with "Whenever a land you control enters, you may draw a card."

## Colos Yearling
{2}{R} — Creature — Goat Beast — 1/1 — common
Mountainwalk (This creature can't be blocked as long as defending player controls a Mountain.)
{R}: This creature gets +1/+0 until end of turn.

## Unnatural Moonrise
{R}{G} — Sorcery — uncommon
It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Boiling Rock Rioter
{2}{B} — Creature — Human Rogue Ally — 3/3 — rare
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Tap an untapped Ally you control: Exile target card from a graveyard.
Whenever this creature attacks, you may cast an Ally spell from among cards you own exiled with this creature.

## Soul of Emancipation
{4}{G}{W}{U} — Creature — Avatar — 5/7 — rare
When this creature enters, destroy up to three other target nonland permanents. For each of those permanents, its controller creates a 3/3 white Angel creature token with flying.

## Animate Land
{G} — Instant — uncommon
Until end of turn, target land becomes a 3/3 creature that's still a land.

## Kapsho Kitefins
{4}{U}{U} — Creature — Fish — 3/3 — uncommon
Flying
Whenever this creature or another creature you control enters, tap target creature an opponent controls.

## Discombobulate
{2}{U}{U} — Instant — uncommon
Counter target spell. Look at the top four cards of your library, then put them back in any order.

## Exosuit Savior
{2}{W} — Creature — Human Soldier — 2/2 — common
Flying
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Goobbue Gardener
{1}{G} — Creature — Plant Beast — 1/3 — common
{T}: Add {G}.

## Mortiphobia
{1}{B}{B} — Enchantment — uncommon
{1}{B}, Discard a card: Exile target card from a graveyard.
{1}{B}, Sacrifice this enchantment: Exile target card from a graveyard.

## Four Knocks
{2}{W} — Enchantment — rare
Vanishing 4 (This enchantment enters with four time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
At the beginning of your first main phase, draw a card.

## Sphinx's Approach
{1}{U}{U} — Instant — common
Draw two cards. Then you may exile this spell and four cards named Sphinx's Approach from your graveyard. If you do, search your library for a Sphinx creature card, put it onto the battlefield, then shuffle.
A deck can have any number of cards named Sphinx's Approach.

## Relic's Roar
{U} — Instant — common
Until end of turn, target artifact or creature becomes a Dinosaur artifact creature with base power and toughness 4/3 in addition to its other types.

## Circuitous Route
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards and/or Gate cards, put them onto the battlefield tapped, then shuffle.

## Second Thoughts
{4}{W} — Instant — common
Exile target attacking creature.
Draw a card.

## Staff of the Wild Magus
{3} — Artifact — uncommon
Whenever you cast a green spell or a Forest you control enters, you gain 1 life.

## Mana Sculpt
{1}{U}{U} — Instant — rare
Counter target spell. If you control a Wizard, add an amount of {C} equal to the amount of mana spent to cast that spell at the beginning of your next main phase.

## Ajani Vengeant
{2}{R}{W} — Legendary Planeswalker — Ajani — mythic
+1: Target permanent doesn't untap during its controller's next untap step.
−2: Ajani deals 3 damage to any target and you gain 3 life.
−7: Destroy all lands target player controls.

## Enlightened Confidant
{1}{W} — Creature — Kor Cleric — 2/1 — mythic
Lifelink
At the beginning of your end step, if you gained life this turn, surveil 1. If you put a card with mana value less than or equal to the amount of life you gained this turn into your graveyard this way, put that card into your hand.

## Dross Ripper
{4} — Artifact Creature — Phyrexian Dog — 3/3 — common
{2}{B}: This creature gets +1/+1 until end of turn.

## Viashivan Dragon
{2}{R}{R}{G}{G} — Creature — Dragon — 4/4 — rare
Flying
{R}: This creature gets +1/+0 until end of turn.
{G}: This creature gets +0/+1 until end of turn.

## Ecologist's Terrarium
{2} — Artifact — common
When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{2}, {T}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.

## Kaervek's Purge
{X}{B}{R} — Sorcery — uncommon
Destroy target creature with mana value X. If that creature dies this way, Kaervek's Purge deals damage equal to the creature's power to the creature's controller.

## Confront the Unknown
{G} — Instant — common
Investigate, then target creature gets +1/+1 until end of turn for each Clue you control. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Death Denied
{X}{B}{B} — Instant — Arcane — common
Return X target creature cards from your graveyard to your hand.

## Pterafractyl
{X}{G}{U} — Creature — Dinosaur Fractal — 1/0 — common
Flying
This creature enters with X +1/+1 counters on it.
When this creature enters, you gain 2 life.

## Ruin Raider
{2}{B} — Creature — Orc Pirate — 3/2 — rare
Raid — At the beginning of your end step, if you attacked this turn, reveal the top card of your library and put that card into your hand. You lose life equal to the card's mana value.

## Totem Speaker
{4}{G} — Creature — Elf Druid — 3/3 — uncommon
Whenever a Beast enters, you may gain 3 life.

## The Rollercrusher Ride
{X}{2}{R} — Legendary Enchantment — mythic
Delirium — If a source you control would deal noncombat damage to a permanent or player while there are four or more card types among cards in your graveyard, it deals double that damage instead.
When The Rollercrusher Ride enters, it deals X damage to each of up to X target creatures.

## Wrangler of the Damned
{3}{W}{U} — Creature — Human Soldier — 1/4 — uncommon
Flash
At the beginning of your end step, if you haven't cast a spell from your hand this turn, create a 2/2 white Spirit creature token with flying.

## Claws of Valakut
{1}{R}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0 for each Mountain you control and has first strike.

## Surgical Suite // Hospital Room
{1}{W} // {3}{W} — Enchantment — Room // Enchantment — Room — uncommon
When you unlock this door, return target creature card with mana value 3 or less from your graveyard to the battlefield.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, put a +1/+1 counter on target attacking creature.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Keeper of the Mind
{U}{U} — Creature — Human Wizard — 1/2 — uncommon
{U}, {T}: Choose target opponent who has at least two more cards in hand than you do as you activate this ability. Draw a card.

## Seal of Fire
{R} — Enchantment — common
Sacrifice this enchantment: It deals 2 damage to any target.
