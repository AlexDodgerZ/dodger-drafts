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

## Meriadoc Brandybuck
{1}{G} — Legendary Creature — Halfling Citizen — 2/2 — uncommon
Whenever one or more Halflings you control attack a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Leap
{U} — Instant — common
Target creature gains flying until end of turn.
Draw a card.

## Excavation
{1}{U} — Enchantment — uncommon
{1}, Sacrifice a land: Draw a card. Any player may activate this ability.

## Mistform Warchief
{2}{U} — Creature — Illusion — 1/3 — uncommon
Creature spells you cast that share a creature type with this creature cost {1} less to cast.
{T}: This creature becomes the creature type of your choice until end of turn.

## Shattergang Brothers
{1}{B}{R}{G} — Legendary Creature — Goblin Artificer — 3/3 — rare
{2}{B}, Sacrifice a creature: Each other player sacrifices a creature.
{2}{R}, Sacrifice an artifact: Each other player sacrifices an artifact.
{2}{G}, Sacrifice an enchantment: Each other player sacrifices an enchantment.

## Phase Dolphin
{2}{U} — Creature — Elemental Whale — 1/4 — common
Whenever this creature attacks, another target attacking creature can't be blocked this turn.

## Invasion Submersible
{2}{U} — Artifact — Vehicle — 0/0 — uncommon
When this Vehicle enters, return up to one other target nonland permanent to its owner's hand.
Exhaust — Waterbend {3}: This Vehicle becomes an artifact creature. Put three +1/+1 counters on it. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

## Dredging Claw
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
Whenever a creature enters from your graveyard, you may attach this Equipment to it.
Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

## Rhox Meditant
{3}{W} — Creature — Rhino Monk — 2/4 — common
When this creature enters, if you control a green permanent, draw a card.

## Skitter of Lizards
{R} — Creature — Lizard — 1/1 — common
Multikicker {1}{R} (You may pay an additional {1}{R} any number of times as you cast this spell.)
Haste
This creature enters with a +1/+1 counter on it for each time it was kicked.

## Thraben Foulbloods
{2}{B} — Creature — Zombie Dog — 3/2 — common
Delirium — This creature gets +1/+1 and has menace as long as there are four or more card types among cards in your graveyard. (A creature with menace can't be blocked except by two or more creatures.)

## Gossamer Phantasm
{1}{U} — Creature — Illusion — 2/1 — common
Flying
When this creature becomes the target of a spell or ability, sacrifice it.

## Rumor Gatherer
{1}{W}{W} — Creature — Elf Wizard — 2/1 — uncommon
Alliance — Whenever another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, draw a card instead.

## Orc Sureshot
{3}{B} — Creature — Orc Archer — 4/2 — uncommon
Whenever another creature you control enters, target creature an opponent controls gets -1/-1 until end of turn.

## Druidic Ritual
{2}{G} — Sorcery — common
You may mill three cards. Then return up to one creature card and up to one land card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

## Cinder Strike
{R} — Sorcery — common
As an additional cost to cast this spell, you may blight 1. (You may put a -1/-1 counter on a creature you control.)
Cinder Strike deals 2 damage to target creature. It deals 4 damage to that creature instead if this spell's additional cost was paid.

## Turtle Power!
{2}{G} — Enchantment — rare
Flash
Turtles you control get +2/+2.

## Vengeant Earth
{1}{G} — Instant — common
Target creature or land you control becomes a 4/4 Elemental creature with haste in addition to its other types until end of turn. It must be blocked this turn if able.

## Necroduality
{3}{U} — Enchantment — mythic
Whenever a nontoken Zombie you control enters, create a token that's a copy of that creature.

## Stern Judge
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
{T}: Each player loses 1 life for each Swamp they control.

## Noetic Scales
{4} — Artifact — rare
At the beginning of each player's upkeep, return to its owner's hand each creature that player controls with power greater than the number of cards in their hand.

## Gust Walker
{1}{W} — Creature — Human Wizard — 2/2 — common
You may exert this creature as it attacks. When you do, it gets +1/+1 and gains flying until end of turn. (An exerted creature won't untap during your next untap step.)

## Tolarian Kraken
{4}{U}{U} — Creature — Kraken — 4/6 — uncommon
Whenever you draw a card, you may pay {1}. When you do, you may tap or untap target creature.

## Plague Witch
{1}{B} — Creature — Elf Spellshaper — 1/1 — common
{B}, {T}, Discard a card: Target creature gets -1/-1 until end of turn.

## Thopter Fabricator
{2}{U} — Artifact — Vehicle — 4/4 — rare
Flying
Whenever you draw your second card each turn, create a 1/1 colorless Thopter artifact creature token with flying.
Crew 2

## Battle Screech
{2}{W}{W} — Sorcery — common
Create two 1/1 white Bird creature tokens with flying.
Flashback—Tap three untapped white creatures you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Doctor Doom, Unrivaled
{2}{B}{B} — Legendary Creature — Human Sorcerer Villain — 4/4 — mythic
Lifelink
{T}: You draw a card and lose 1 life. Then if your library has no cards in it, you win the game. (You win even if you have 0 life or didn't draw a card.)

## Kiora's Dismissal
{U} — Instant — uncommon
Strive — This spell costs {U} more to cast for each target beyond the first.
Return any number of target enchantments to their owners' hands.

## Tablet of Compleation
{2} — Artifact — rare
{T}: Put an oil counter on this artifact.
{T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
{1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

## Blind Hunter
{2}{W}{B} — Creature — Bat — 2/2 — common
Flying
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, target player loses 2 life and you gain 2 life.

## Winnow
{1}{W} — Instant — rare
Destroy target nonland permanent if another permanent with the same name is on the battlefield.
Draw a card.

## Fangblade Brigand // Fangblade Eviscerator
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 3/4 — uncommon
{1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
{4}{R}: Creatures you control get +2/+0 until end of turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Resistance Is Futile
{1}{B} — Sorcery — uncommon
Choose one —
• Destroy target nonartifact creature.
• Return target artifact creature card with mana value 3 or less from your graveyard to the battlefield.

## Illustrious Historian
{1}{R} — Creature — Human Shaman — 2/1 — common
{5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

## Invisible Force Field
{1}{W} — Instant — rare
Up to four target permanents you control gain indestructible until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Mudhole
{2}{R} — Instant — rare
Target player exiles all land cards from their graveyard.

## Shivan Phoenix
{4}{R}{R} — Creature — Phoenix — 3/4 — rare
Flying
When this creature dies, return it to its owner's hand.

## Midsummer Revel
{3}{G}{G} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{G}, Sacrifice this enchantment: Create X 3/3 green Beast creature tokens, where X is the number of verse counters on this enchantment.

## Patchwork Automaton
{2} — Artifact Creature — Construct — 1/1 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Whenever you cast an artifact spell, put a +1/+1 counter on this creature.

## Matsu-Tribe Sniper
{1}{G} — Creature — Snake Warrior Archer — 1/1 — common
{T}: This creature deals 1 damage to target creature with flying.
Whenever this creature deals damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## Tidings
{3}{U}{U} — Sorcery — uncommon
Draw four cards.

## Helm of Possession
{4} — Artifact — rare
You may choose not to untap this artifact during your untap step.
{2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

## Force of Will
{3}{U}{U} — Instant — mythic
You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost.
Counter target spell.

## Fervent Paincaster
{2}{R} — Creature — Human Wizard — 3/1 — uncommon
{T}: This creature deals 1 damage to target player or planeswalker.
{T}, Exert this creature: It deals 1 damage to target creature. (An exerted creature won't untap during your next untap step.)

## Lifecrafter's Bestiary
{3} — Artifact — rare
At the beginning of your upkeep, scry 1.
Whenever you cast a creature spell, you may pay {G}. If you do, draw a card.

## Offer Immortality
{1}{B} — Instant — common
Target creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Militia's Pride
{1}{W} — Kindred Enchantment — Kithkin — rare
Whenever a nontoken creature you control attacks, you may pay {W}. If you do, create a 1/1 white Kithkin Soldier creature token that's tapped and attacking.

## Phabine, Boss's Confidant
{3}{R}{G}{W} — Legendary Creature — Cat Advisor — 3/6 — mythic
Creature tokens you control have haste.
Parley — At the beginning of combat on your turn, each player reveals the top card of their library. For each land card revealed this way, you create a 1/1 green and white Citizen creature token. Then creatures you control get +1/+1 until end of turn for each nonland card revealed this way. Then each player draws a card.

## Torch the Witness
{X}{R} — Sorcery — uncommon
Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Bruvac the Grandiloquent
{2}{U} — Legendary Creature — Human Advisor — 1/4 — mythic
If an opponent would mill one or more cards, they mill twice that many cards instead. (To mill a card, a player puts the top card of their library into their graveyard.)

## Patron of the Moon
{5}{U}{U} — Legendary Creature — Spirit — 5/4 — rare
Moonfolk offering (You may cast this spell any time you could cast an instant by sacrificing a Moonfolk and paying the difference in mana costs between this and the sacrificed Moonfolk. Mana cost includes color.)
Flying
{1}: Put up to two land cards from your hand onto the battlefield tapped.

## Crown of Ascension
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Sacrifice this Aura: Enchanted creature and other creatures that share a creature type with it gain flying until end of turn.

## Vulshok Heartstoker
{2}{R} — Creature — Human Shaman — 2/2 — common
When this creature enters, target creature gets +2/+0 until end of turn.

## Hex Magic
{2}{R} — Sorcery — Arcane — uncommon
Exile all the cards from your hand, then draw that many cards. Until the end of your next turn, you may play cards exiled this way.

## Titania's Chosen
{2}{G} — Creature — Elf Archer — 1/1 — uncommon
Whenever a player casts a green spell, put a +1/+1 counter on this creature.

## Black Oak of Odunos
{2}{B} — Creature — Zombie Treefolk — 0/5 — uncommon
Defender
{B}, Tap another untapped creature you control: This creature gets +1/+1 until end of turn.

## Denizen of the Deep
{6}{U}{U} — Creature — Serpent — 11/11 — rare
When this creature enters, return each other creature you control to its owner's hand.

## Adherent of Hope
{1}{W} — Creature — Human Soldier — 2/1 — common
At the beginning of combat on your turn, if you control a Basri planeswalker, put a +1/+1 counter on this creature.

## Tattered Haunter
{1}{U} — Creature — Spirit — 2/1 — common
Flying
This creature can block only creatures with flying.

## Flowstone Thopter
{7} — Artifact Creature — Thopter — 4/4 — uncommon
{1}: This creature gets +1/-1 and gains flying until end of turn.

## Talisman of Curiosity
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {G} or {U}. This artifact deals 1 damage to you.

## Phantasmal Dragon
{2}{U}{U} — Creature — Dragon Illusion — 5/5 — uncommon
Flying
When this creature becomes the target of a spell or ability, sacrifice it.

## Twining Twins // Swift Spiral
{2}{U}{U} // {1}{W} — Creature — Faerie Wizard // Instant — Adventure — 4/4 — rare
Flying, vigilance, ward {1} // Exile target nontoken creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Unstable Mutation
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3.
At the beginning of the upkeep of enchanted creature's controller, put a -1/-1 counter on that creature.

## Coralhelm Commander
{U}{U} — Creature — Merfolk Soldier — 2/2 — rare
Level up {1} ({1}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-3
3/3
Flying
LEVEL 4+
4/4
Flying
Other Merfolk creatures you control get +1/+1.

## Glassblower's Puzzleknot
{2} — Artifact — common
When this artifact enters, scry 2, then you get {E}{E}. (You get two energy counters. To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{2}{U}, Sacrifice this artifact: Scry 2, then you get {E}{E}.

## Ghostly Prison
{2}{W} — Enchantment — uncommon
Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

## Gempalm Avenger
{5}{W} — Creature — Human Soldier — 3/5 — common
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)
When you cycle this card, Soldier creatures get +1/+1 and gain first strike until end of turn.

## Ancestral Vengeance
{B}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, put a +1/+1 counter on target creature you control.
Enchanted creature gets -1/-1.

## Razia, Boros Archangel
{4}{R}{R}{W}{W} — Legendary Creature — Angel — 6/3 — rare
Flying, vigilance, haste
{T}: The next 3 damage that would be dealt to target creature you control this turn is dealt to another target creature instead.

## Anointer of Valor
{5}{W} — Creature — Angel — 3/5 — common
Flying
Whenever a creature attacks, you may pay {3}. When you do, put a +1/+1 counter on that creature.

## Front Porch Sentries
{1}{B} — Creature — Goblin Soldier — 2/2 — common
When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

## Cuombajj Witches
{B}{B} — Creature — Human Wizard — 1/3 — uncommon
{T}: This creature deals 1 damage to any target and 1 damage to any target of an opponent's choice.

## Consult the Necrosages
{1}{U}{B} — Sorcery — common
Choose one —
• Target player draws two cards.
• Target player discards two cards.

## Academy Researchers
{1}{U}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may put an Aura card from your hand onto the battlefield attached to this creature.

## Winter's Chill
{X}{U} — Instant — rare
Cast this spell only during combat before blockers are declared.
X can't be greater than the number of snow lands you control.
Choose X target attacking creatures. For each of those creatures, its controller may pay {1} or {2}. If that player doesn't, destroy that creature at end of combat. If that player pays only {1}, prevent all combat damage that would be dealt to and dealt by that creature this combat.

## Song of the Dryads
{2}{G} — Enchantment — Aura — rare
Enchant permanent
Enchanted permanent is a colorless Forest land.

## Matoya, Archon Elder
{2}{U} — Legendary Creature — Human Warlock — 1/4 — rare
Whenever you scry or surveil, draw a card. (Draw after you scry or surveil.)

## Attendant of Vraska
{1}{B}{G} — Creature — Zombie Soldier — 3/3 — uncommon
When this creature dies, if you control a Vraska planeswalker, you gain life equal to this creature's power.

## Altar's Reap
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Academy Rector
{3}{W} — Creature — Human Cleric — 1/2 — rare
When this creature dies, you may exile it. If you do, search your library for an enchantment card, put that card onto the battlefield, then shuffle.

## Madame Hydra, Reanimated
{3}{B} — Legendary Creature — Human Horror Villain — 2/2 — rare
Menace (This creature can't be blocked except by two or more creatures.)
Madame Hydra gets +1/+1 for each creature card in your graveyard.
Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

## Of Herbs and Stewed Rabbit
{2}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Put a +1/+1 counter on up to one target creature. Create a Food token.
II — Draw a card. Create a Food token.
III — Create a 1/1 white Halfling creature token for each Food you control.

## Tyrranax Rex
{4}{G}{G}{G} — Creature — Phyrexian Dinosaur — 8/8 — mythic
This spell can't be countered.
Trample, ward {4}, haste
Toxic 4 (Players dealt combat damage by this creature also get four poison counters.)

## Falcon's Wing Harness
{1}{U} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+1 and has flying and ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Equip {2}{U} ({2}{U}: Attach to target creature you control. Equip only as a sorcery.)

## Archipelagore
{5}{U}{U} — Creature — Leviathan — 7/7 — uncommon
Mutate {5}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, tap up to X target creatures, where X is the number of times this creature has mutated. Those creatures don't untap during their controller's next untap step.

## Titan's Revenge
{X}{R}{R} — Sorcery — rare
Titan's Revenge deals X damage to any target. Clash with an opponent. If you win, return Titan's Revenge to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Barbflare Gremlin
{3}{R} — Creature — Gremlin — 3/2 — rare
First strike, haste
Whenever a player taps a land for mana, if this creature is tapped, that player adds one mana of any type that land produced. Then that land deals 1 damage to that player.

## Court Street Denizen
{2}{W} — Creature — Human Soldier — 2/2 — common
Whenever another white creature you control enters, tap target creature an opponent controls.

## Llanowar Cavalry
{2}{G} — Creature — Human Soldier — 1/4 — common
{W}: This creature gains vigilance until end of turn.

## Cathartic Reunion
{1}{R} — Sorcery — common
As an additional cost to cast this spell, discard two cards.
Draw three cards.

## Disposal Mummy
{2}{W} — Creature — Zombie Jackal — 2/3 — common
When this creature enters, exile target card from an opponent's graveyard.

## Tourach's Canticle
{3}{B} — Sorcery — common
Target opponent reveals their hand. You choose a card from it. That player discards that card, then discards a card at random.

## Tip the Scales
{2}{B} — Sorcery — rare
Sacrifice a creature. When you do, all creatures get -X/-X until end of turn, where X is the sacrificed creature's toughness.

## Agonizing Syphon
{3}{B} — Sorcery — common
Agonizing Syphon deals 3 damage to any target and you gain 3 life.

## Keen-Eyed Curator
{G}{G} — Creature — Raccoon Scout — 3/3 — rare
As long as there are four or more card types among cards exiled with this creature, it gets +4/+4 and has trample.
{1}: Exile target card from a graveyard.

## Jump
{U} — Instant — common
Target creature gains flying until end of turn.

## Slash of Light
{1}{W} — Instant — common
Slash of Light deals damage equal to the number of creatures you control plus the number of Equipment you control to target creature.

## Reaver Drone
{B} — Creature — Eldrazi Drone — 2/1 — uncommon
Devoid (This card has no color.)
At the beginning of your upkeep, you lose 1 life unless you control another colorless creature.

## Protean Hydra
{X}{G} — Creature — Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage and remove that many +1/+1 counters from it.
Whenever a +1/+1 counter is removed from this creature, put two +1/+1 counters on it at the beginning of the next end step.

## Gangrenous Goliath
{3}{B}{B} — Creature — Zombie Giant — 4/4 — rare
Tap three untapped Clerics you control: Return this card from your graveyard to your hand.

## Quirion Sentinel
{1}{G} — Creature — Elf Druid — 2/1 — common
When this creature enters, add one mana of any color.

## Tymaret, Chosen from Death
{B}{B} — Legendary Enchantment Creature — Demigod — 2/* — uncommon
Tymaret's toughness is equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
{1}{B}: Exile up to two target cards from graveyards. You gain 1 life for each creature card exiled this way.

## Dogged Detective
{1}{B} — Creature — Human Rogue — 2/1 — rare
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Whenever an opponent draws their second card each turn, you may return this card from your graveyard to your hand.

## Serpent Specialist
{G} — Creature — Human Snake Villain — 1/1 — common
Deathtouch
Power-up — {3}{G}: Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Odds // Ends
{U}{R} // {3}{R}{W} — Instant // Instant — rare
Flip a coin. If it comes up heads, counter target instant or sorcery spell. If it comes up tails, copy that spell and you may choose new targets for the copy. // Target player sacrifices two attacking creatures of their choice.

## Entangling Vines
{3}{G} — Enchantment — Aura — common
Enchant tapped creature
Enchanted creature doesn't untap during its controller's untap step.

## Queen Allenal of Ruadach
{G}{W}{W} — Legendary Creature — Elf Noble — */* — uncommon
Queen Allenal of Ruadach's power and toughness are each equal to the number of creatures you control.
If one or more creature tokens would be created under your control, those tokens plus a 1/1 white Soldier creature token are created instead.

## Splinter's Technique
{3}{B} — Sorcery — rare
Sneak {1}{B} (You may cast this spell for {1}{B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Search your library for a card, put that card into your hand, then shuffle.

## War's Toll
{3}{R} — Enchantment — rare
Whenever an opponent taps a land for mana, tap all lands that player controls.
If a creature an opponent controls attacks, all creatures that opponent controls attack if able.

## Fit of Rage
{1}{R} — Sorcery — common
Target creature gets +3/+3 and gains first strike until end of turn.

## Sentinel Sarah Lyons
{3}{R}{W} — Legendary Creature — Human Knight — 4/4 — rare
Haste
As long as an artifact entered the battlefield under your control this turn, creatures you control get +2/+2.
Battalion — Whenever Sentinel Sarah Lyons and at least two other creatures attack, Sentinel Sarah Lyons deals damage equal to the number of artifacts you control to target player.

## Oaken Siren
{1}{U} — Artifact Creature — Siren Pirate — 1/2 — common
Flying, vigilance
{T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.

## Into the Roil
{1}{U} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

## Iron Fist, Hero for Hire
{1}{R} — Legendary Creature — Human Mercenary Hero — 2/2 — rare
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Power-up — {7}{R}: Iron Fist deals 5 damage divided as you choose among up to five targets. Put five +1/+1 counters on Iron Fist. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Cait Sith, Fortune Teller
{3}{R} — Legendary Artifact Creature — Cat Moogle — 3/3 — rare
Lucky Slots — At the beginning of combat on your turn, scry 1, then exile the top card of your library. You may play that card this turn. When you exile a card this way, target creature you control gets +X/+0 until end of turn, where X is that card's mana value.

## Riftmarked Knight
{1}{W}{W} — Creature — Human Rebel Knight — 2/2 — uncommon
Protection from black; flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
Suspend 3—{1}{W}{W}
When the last time counter is removed from this card while it's exiled, create a 2/2 black Knight creature token with flanking, protection from white, and haste.

## Muad'Dib, Prophet Foretold
{G}{U}{R} — Legendary Creature — Human Noble Warrior — 3/3 — mythic
You may look at the top card of your library any time.
Landfall — Whenever a land you control enters, you may mill a card.
Delirium — As long as there are four or more card types among cards in your graveyard, you may play the top card of your library.

## Lost Legacy
{1}{B}{B} — Sorcery — rare
Choose a nonartifact, nonland card name. Search target player's graveyard, hand, and library for any number of cards with that name and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Thieving Magpie
{2}{U}{U} — Creature — Bird — 1/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature deals damage to an opponent, draw a card.

## Jaws of Stone
{5}{R} — Sorcery — uncommon
Jaws of Stone deals X damage divided as you choose among any number of targets, where X is the number of Mountains you control as you cast this spell.

## Mythos of Brokkos
{2}{G}{G} — Sorcery — rare
If {U}{B} was spent to cast this spell, search your library for a card, put that card into your graveyard, then shuffle.
Return up to two permanent cards from your graveyard to your hand.

## Infinity Formula
{2}{W} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+2 and has "Whenever this creature attacks, you gain 2 life."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Elspeth's Smite
{W} — Instant — uncommon
Elspeth's Smite deals 3 damage to target attacking or blocking creature. If that creature would die this turn, exile it instead.

## Disperse
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand.

## Molten Rain
{1}{R}{R} — Sorcery — uncommon
Destroy target land. If that land was nonbasic, Molten Rain deals 2 damage to the land's controller.

## Warren Torchmaster
{1}{R} — Creature — Goblin Warrior — 2/2 — uncommon
At the beginning of combat on your turn, you may blight 1. When you do, target creature gains haste until end of turn. (To blight 1, put a -1/-1 counter on a creature you control.)

## Commander Mustard
{3}{R}{W} — Legendary Creature — Human Soldier — 5/5 — rare
Vigilance
Other Soldiers you control have vigilance, trample, and haste.
{2}{R}{W}: Until end of turn, Soldiers you control gain "Whenever this creature attacks, it deals 1 damage to defending player."

## Obsessive Search
{U} — Instant — common
Draw a card.
Madness {U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Lightning-Rig Crew
{2}{R} — Creature — Goblin Pirate — 0/5 — uncommon
{T}: This creature deals 1 damage to each opponent.
Whenever you cast a Pirate spell, untap this creature.

## Strength Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{3}, {T}: Put X +1/+1 counters on target creature, where X is the number of Bobbleheads you control. Activate only as a sorcery.

## Snakeskin Veil
{G} — Instant — common
Put a +1/+1 counter on target creature you control. It gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## The Spot, Living Portal
{3}{W}{B} — Legendary Creature — Human Scientist Villain — 4/4 — rare
When The Spot enters, exile up to one target nonland permanent and up to one target nonland permanent card from a graveyard.
When The Spot dies, put him on the bottom of his owner's library. If you do, return the exiled cards to their owners' hands.

## Plague Belcher
{2}{B} — Creature — Zombie Beast — 5/4 — rare
Menace
When this creature enters, put two -1/-1 counters on target creature you control.
Whenever another Zombie you control dies, each opponent loses 1 life.

## Frontline Rush
{R}{W} — Instant — uncommon
Choose one —
• Create two 1/1 red Goblin creature tokens.
• Target creature gets +X/+X until end of turn, where X is the number of creatures you control.

## Betrayal at the Vault
{4}{G}{G} — Instant — uncommon
Target creature you control deals damage equal to its power to each of two other target creatures.

## Arlinn, the Pack's Hope // Arlinn, the Moon's Fury
{2}{R}{G} — Legendary Planeswalker — Arlinn // Legendary Planeswalker — Arlinn — mythic
Daybound (If a player casts no spells during their own turn, it becomes night next turn.)
+1: Until your next turn, you may cast creature spells as though they had flash, and each creature you control enters with an additional +1/+1 counter on it.
−3: Create two 2/2 green Wolf creature tokens. // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)
+2: Add {R}{G}.
0: Until end of turn, Arlinn becomes a 5/5 Werewolf creature with trample, indestructible, and haste.

## Mystic Genesis
{2}{G}{U}{U} — Instant — uncommon
Counter target spell. Create an X/X green Ooze creature token, where X is that spell's mana value.

## Nine-Lives Familiar
{1}{B}{B} — Creature — Cat — 1/1 — rare
This creature enters with eight revival counters on it if you cast it.
When this creature dies, if it had a revival counter on it, return it to the battlefield with one fewer revival counter on it at the beginning of the next end step.

## Panacea
{4} — Artifact — uncommon
{X}{X}, {T}: Prevent the next X damage that would be dealt to any target this turn.

## Ravenous Intruder
{1}{R} — Creature — Gremlin — 1/2 — uncommon
Sacrifice an artifact: This creature gets +2/+2 until end of turn.

## Guardians of Koilos
{5} — Artifact Creature — Construct — 4/4 — common
When this creature enters, you may return another target historic permanent you control to its owner's hand. (Artifacts, legendaries, and Sagas are historic.)

## Mesa Lynx
{1}{W} — Creature — Cat — 2/1 — common
During turns other than yours, this creature gets +0/+2.

## Brallin, Skyshark Rider
{3}{R} — Legendary Creature — Human Shaman — 3/3 — mythic
Partner with Shabraz, the Skyshark (When this creature enters, target player may put Shabraz into their hand from their library, then shuffle.)
Whenever you discard a card, put a +1/+1 counter on Brallin and it deals 1 damage to each opponent.
{R}: Target Shark gains trample until end of turn.

## Jund Hackblade
{B/G}{R} — Creature — Goblin Berserker — 2/1 — common
As long as you control another multicolored permanent, this creature gets +1/+1 and has haste.

## Glamdring, Foe-hammer // Gleam of Death
{2} // {3}{U} — Legendary Artifact — Equipment // Sorcery — Adventure — rare
Instant and sorcery spells you cast cost {X} less to cast, where X is equipped creature's power.
Equip {2} // Mill six cards, then put all instant and sorcery cards from among them into your hand. (Then exile this card. You may cast the artifact later from exile.)

## Deceptive Frostkite
{U}{U} — Creature — Dragon — 1/1 — rare
Flying
You may have this creature enter as a copy of a creature you control with power 4 or greater, except it's a Dragon in addition to its other types and it has flying.

## Dynavolt Tower
{3} — Artifact — rare
Whenever you cast an instant or sorcery spell, you get {E}{E} (two energy counters).
{T}, Pay {E}{E}{E}{E}{E}: This artifact deals 3 damage to any target.

## Mind Drill Assailant
{2}{U/B}{U/B} — Creature — Rat Warlock — 2/5 — common
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+0.
{2}{U/B}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Foriysian Interceptor
{3}{W} — Creature — Human Soldier — 0/5 — common
Flash (You may cast this spell any time you could cast an instant.)
Defender
This creature can block an additional creature each combat.

## Consider the Prime Directive
{2}{U} — Instant — common
Choose one —
• Interfere — Counter target spell unless its controller pays {3}.
• Observe — Tap up to one target creature and put a stun counter on it. Draw a card. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Fight or Flight
{3}{W} — Enchantment — rare
At the beginning of combat on each opponent's turn, separate all creatures that player controls into two piles. Only creatures in the pile of their choice can attack this turn.

## Seal of Strength
{G} — Enchantment — common
Sacrifice this enchantment: Target creature gets +3/+3 until end of turn.

## Fiery Annihilation
{2}{R} — Instant — uncommon
Fiery Annihilation deals 5 damage to target creature. Exile up to one target Equipment attached to that creature. If that creature would die this turn, exile it instead.

## The Howling Commandos
{1}{W} — Legendary Creature — Human Soldier Hero — 3/1 — common
{5}: Creatures you control get +1/+1 until end of turn. Soldiers you control gain vigilance until end of turn.

## Ravenform
{2}{U} — Sorcery — common
Exile target artifact or creature. Its controller creates a 1/1 blue Bird creature token with flying.
Foretell {U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Brush with Death
{2}{B} — Sorcery — common
Buyback {2}{B}{B} (You may pay an additional {2}{B}{B} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target opponent loses 2 life. You gain 2 life.

## Majestic Heliopterus
{3}{W} — Creature — Dinosaur — 2/2 — uncommon
Flying
Whenever this creature attacks, another target Dinosaur you control gains flying until end of turn.

## Student of Ojutai
{3}{W} — Creature — Human Monk — 2/4 — common
Whenever you cast a noncreature spell, you gain 2 life.

## Ingot Chewer
{4}{R} — Creature — Elemental — 3/3 — common
When this creature enters, destroy target artifact.
Evoke {R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Noxious Revival
{G/P} — Instant — uncommon
({G/P} can be paid with either {G} or 2 life.)
Put target card from a graveyard on top of its owner's library.

## Beverly Crusher, Ship's Doctor
{2}{W} — Legendary Creature — Human Doctor — 2/2 — rare
Seek out — Whenever you draw your second card each turn, put a +1/+1 counter on each of up to three target creatures.

## Hermitic Herbalist
{G}{U} — Creature — Human Druid Ally — 2/3 — uncommon
{T}: Add one mana of any color.
{T}: Add two mana in any combination of colors. Spend this mana only to cast Lesson spells.

## Pact of the Titan
{0} — Instant — rare
Create a 4/4 red Giant creature token.
At the beginning of your next upkeep, pay {4}{R}. If you don't, you lose the game.

## Sethron, Hurloon General
{3}{R}{R} — Legendary Creature — Minotaur Warrior — 4/4 — rare
Whenever Sethron or another nontoken Minotaur you control enters, create a 2/3 red Minotaur creature token.
{2}{B/R}: Minotaurs you control get +1/+0 and gain menace and haste until end of turn. ({B/R} can be paid with either {B} or {R}.)

## Goblin Masons
{1}{R} — Creature — Goblin — 2/1 — common
When this creature dies, destroy target Wall.

## Frost Bite
{R} — Snow Instant — common
Frost Bite deals 2 damage to target creature or planeswalker. If you control three or more snow permanents, it deals 3 damage instead.

## Godtracker of Jund
{1}{R}{G} — Creature — Elf Shaman — 2/2 — common
Whenever a creature you control with power 5 or greater enters, you may put a +1/+1 counter on this creature.

## Machine Over Matter
{1}{U} — Instant — common
This spell costs {1} less to cast if you control an artifact creature.
Return target nonland permanent to its owner's hand.

## Heavy Ballista
{3}{W} — Creature — Human Soldier — 2/3 — uncommon
{T}: This creature deals 2 damage to target attacking or blocking creature.

## Wall of Wonder
{2}{U}{U} — Creature — Wall — 1/5 — rare
Defender (This creature can't attack.)
{2}{U}{U}: This creature gets +4/-4 until end of turn and can attack this turn as though it didn't have defender.

## Nyx Weaver
{1}{B}{G} — Enchantment Creature — Spider — 2/3 — uncommon
Reach
At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
{1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

## Fearsome Goblin Pair
{2}{B/R} — Creature — Goblin Soldier — 1/1 — uncommon
When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Bolg's Company
{B}{R} — Creature — Goblin Soldier — 2/2 — rare
This creature has haste as long as you control another Goblin.
{T}, Sacrifice another Goblin: Add {B}{R}.

## Undead Executioner
{3}{B} — Creature — Zombie — 2/2 — common
When this creature dies, you may have target creature get -2/-2 until end of turn.

## Vision, Synthezoid Avenger
{4} — Legendary Artifact Creature — Robot Hero — 3/3 — rare
Flying
Whenever a player casts a spell, if it isn't that player's turn, choose one —
• Put a +1/+1 counter on Vision.
• Vision phases out. (Treat him and anything attached to him as though they don't exist until your next turn.)

## Pollenbright Wings
{4}{G}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has flying.
Whenever enchanted creature deals combat damage to a player, create that many 1/1 green Saproling creature tokens.

## Status // Statue
{B/G} // {2}{B}{G} — Instant // Instant — uncommon
Target creature gets +1/+1 and gains deathtouch until end of turn. // Destroy target artifact, creature, or enchantment.

## Immersturm Predator
{2}{B}{R} — Creature — Vampire Dragon — 3/3 — rare
Flying
Whenever this creature becomes tapped, exile up to one target card from a graveyard and put a +1/+1 counter on this creature.
Sacrifice another creature: This creature gains indestructible until end of turn. Tap it.

## Horn of Gondor
{3} — Legendary Artifact — rare
When Horn of Gondor enters, create a 1/1 white Human Soldier creature token.
{3}, {T}: Create X 1/1 white Human Soldier creature tokens, where X is the number of Humans you control.

## Thraben Heretic
{1}{W} — Creature — Human Wizard — 2/2 — uncommon
{T}: Exile target creature card from a graveyard.

## Say Its Name
{1}{G} — Sorcery — common
Mill three cards. Then you may return a creature or land card from your graveyard to your hand.
Exile this card and two other cards named Say Its Name from your graveyard: Search your graveyard, hand, and/or library for a card named Altanak, the Thrice-Called and put it onto the battlefield. If you search your library this way, shuffle. Activate only as a sorcery.

## Prowling Pangolin
{3}{B}{B} — Creature — Pangolin Beast — 6/5 — common
When this creature enters, any player may sacrifice two creatures of their choice. If a player does, sacrifice this creature.

## Ember-Fist Zubera
{1}{R} — Creature — Zubera Spirit — 1/2 — common
When this creature dies, it deals damage to any target equal to the number of Zubera that died this turn.

## Prowler, Clawed Thief
{1}{U}{B} — Legendary Creature — Human Rogue Villain — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Boggart Shenanigans
{2}{R} — Kindred Enchantment — Goblin — uncommon
Whenever another Goblin you control is put into a graveyard from the battlefield, you may have this enchantment deal 1 damage to target player or planeswalker.

## Goblin Razerunners
{2}{R}{R} — Creature — Goblin Warrior — 3/4 — rare
{1}{R}, Sacrifice a land: Put a +1/+1 counter on this creature.
At the beginning of your end step, you may have this creature deal damage equal to the number of +1/+1 counters on it to target player or planeswalker.

## Savor the Moment
{1}{U}{U} — Sorcery — rare
Take an extra turn after this one. Skip the untap step of that turn.

## Solemn Simulacrum
{4} — Artifact Creature — Golem — 2/2 — rare
When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
When this creature dies, you may draw a card.

## Samite Sanctuary
{2}{W} — Enchantment — rare
{2}: Prevent the next 1 damage that would be dealt to target creature this turn. Any player may activate this ability.

## Villainous Wealth
{X}{B}{G}{U} — Sorcery — rare
Target opponent exiles the top X cards of their library. You may cast any number of spells with mana value X or less from among them without paying their mana costs.

## Mwonvuli Ooze
{G} — Creature — Ooze — 1+*/1+* — rare
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay {2} for each age counter on it.)
Mwonvuli Ooze's power and toughness are each equal to 1 plus twice the number of age counters on it.

## Rakdos Headliner
{B}{R} — Creature — Devil — 3/3 — uncommon
Haste
Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

## Silent Specter
{4}{B}{B} — Creature — Specter — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, that player discards two cards.
Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Malamet Battle Glyph
{G} — Sorcery — uncommon
Choose target creature you control and target creature you don't control. If the creature you control entered this turn, put a +1/+1 counter on it. Then those creatures fight each other.

## Phage the Untouchable
{3}{B}{B}{B}{B} — Legendary Creature — Avatar Minion — 4/4 — mythic
When Phage enters, if you didn't cast it from your hand, you lose the game.
Whenever Phage deals combat damage to a creature, destroy that creature. It can't be regenerated.
Whenever Phage deals combat damage to a player, that player loses the game.

## Nezumi Shortfang // Stabwhisker the Odious
{1}{B} — Creature — Rat Rogue // Legendary Creature — Rat Shaman — 1/1 — rare
{1}{B}, {T}: Target opponent discards a card. Then if that player has no cards in hand, flip this creature. // At the beginning of each opponent's upkeep, that player loses 1 life for each card fewer than three in their hand.

## Courage in Crisis
{2}{G} — Sorcery — common
Put a +1/+1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Palliation Accord
{3}{W}{U} — Enchantment — uncommon
Whenever a creature an opponent controls becomes tapped, put a palliation counter on this enchantment.
Remove a palliation counter from this enchantment: Prevent the next 1 damage that would be dealt to you this turn.

## Transcendent Message
{X}{U}{U}{U}{U} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Draw X cards.

## The Meep
{2}{B} — Legendary Creature — Alien — 0/4 — rare
Ward—Pay 3 life.
Whenever The Meep attacks, you may sacrifice another creature. If you do, creatures you control have base power and toughness X/X until end of turn, where X is the sacrificed creature's mana value.

## Talisman of Dominance
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {U} or {B}. This artifact deals 1 damage to you.

## Fleshbag Marauder
{2}{B} — Creature — Zombie Warrior — 3/1 — common
When this creature enters, each player sacrifices a creature of their choice.

## Set Adrift
{5}{U} — Sorcery — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Put target nonland permanent on top of its owner's library.

## Jace's Machinations
{2}{U} — Instant — rare
Until end of turn, you may activate loyalty abilities of Jace planeswalkers you control on any player's turn any time you could cast an instant.
Empower Jace 8. (Put eight loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Etherium Astrolabe
{2}{U} — Artifact — uncommon
Flash
{B}, {T}, Sacrifice an artifact: Draw a card.

## Destructive Digger
{2}{R} — Creature — Goblin — 3/2 — common
{3}, {T}, Sacrifice an artifact or land: Draw a card.

## Galestrike
{2}{U} — Instant — common
Return target tapped creature to its owner's hand.
Draw a card.

## Dual Casting
{1}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{R}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy."

## Volcanic Upheaval
{3}{R} — Instant — common
Destroy target land.

## Losheel, Clockwork Scholar
{2}{W} — Legendary Creature — Elephant Artificer — 2/4 — uncommon
Prevent all combat damage that would be dealt to attacking artifact creatures you control.
Whenever one or more artifact creatures you control enter, draw a card. This ability triggers only once each turn.

## Spider-Man 2099, Miguel O'Hara
{4}{U} — Legendary Creature — Spider Human Hero — 4/4 — mythic
When Spider-Man 2099 enters, return up to one target creature to its owner's hand.
Whenever one or more creatures you control deal combat damage to a player, draw a card.

## Nadu, Winged Wisdom
{1}{G}{U} — Legendary Creature — Bird Wizard — 3/4 — rare
Flying
Creatures you control have "Whenever this creature becomes the target of a spell or ability, reveal the top card of your library. If it's a land card, put it onto the battlefield. Otherwise, put it into your hand. This ability triggers only twice each turn."

## Prophet of the Peak
{6} — Artifact Creature — Cat — 5/5 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Repel Calamity
{1}{W} — Instant — uncommon
Destroy target creature with power or toughness 4 or greater.

## Endbringer's Revel
{2}{B} — Enchantment — uncommon
{4}: Return target creature card from a graveyard to its owner's hand. Any player may activate this ability but only as a sorcery.

## Lodestone Myr
{4} — Artifact Creature — Myr — 2/2 — rare
Trample
Tap an untapped artifact you control: This creature gets +1/+1 until end of turn.

## Embolden
{2}{W} — Instant — common
Prevent the next 4 damage that would be dealt this turn to any number of targets, divided as you choose.
Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Resolute Reinforcements
{1}{W} — Creature — Human Soldier — 1/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, create a 1/1 white Soldier creature token.

## Path to the World Tree
{1}{G} — Enchantment — uncommon
When this enchantment enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{2}{W}{U}{B}{R}{G}, Sacrifice this enchantment: You gain 2 life and draw two cards. Target opponent loses 2 life. This enchantment deals 2 damage to up to one target creature. You create a 2/2 green Bear creature token.

## Dega Disciple
{W} — Creature — Human Wizard — 1/1 — common
{B}, {T}: Target creature gets -2/-0 until end of turn.
{R}, {T}: Target creature gets +2/+0 until end of turn.

## Glint-Horn Buccaneer
{1}{R}{R} — Creature — Minotaur Pirate — 2/4 — rare
Haste
Whenever you discard a card, this creature deals 1 damage to each opponent.
{1}{R}, Discard a card: Draw a card. Activate only if this creature is attacking.

## Evasive Action
{1}{U} — Instant — uncommon
Domain — Counter target spell unless its controller pays {1} for each basic land type among lands you control.

## Showstopping Surprise
{3}{R}{R} — Instant — rare
Choose target creature you control. Turn it face up if it's face down. Then it deals damage equal to its power to each other creature.

## Grakmaw, Skyclave Ravager
{1}{B}{G} — Legendary Creature — Hydra Horror — 0/0 — rare
Grakmaw enters with three +1/+1 counters on it.
Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

## Reckless Waif // Merciless Predator
{R} — Creature — Human Rogue Werewolf // Creature — Werewolf — 1/1 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Spymaster's Vault
(no cost) — Land — rare
This land enters tapped unless you control a Swamp.
{T}: Add {B}.
{B}, {T}: Target creature you control connives X, where X is the number of creatures that died this turn. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)

## Defiler of Souls
{3}{B}{B}{R} — Creature — Demon — 5/5 — mythic
Flying
At the beginning of each player's upkeep, that player sacrifices a monocolored creature of their choice.

## Painsmith
{1}{B} — Creature — Human Artificer — 2/1 — uncommon
Whenever you cast an artifact spell, you may have target creature get +2/+0 and gain deathtouch until end of turn.

## Tainted Strike
{B} — Instant — common
Target creature gets +1/+0 and gains infect until end of turn. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Spider-Woman, Stunning Savior
{1}{W/U} — Legendary Creature — Spider Human Hero — 2/2 — rare
Flying
Venom Blast — Artifacts and creatures your opponents control enter tapped.

## Buy Your Silence
{4}{W} — Sorcery — common
Exile target nonland permanent. Its controller creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## See Double
{2}{U}{U} — Instant — rare
This spell can't be copied.
Choose one. If an opponent has eight or more cards in their graveyard, you may choose both instead.
• Copy target spell. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)
• Create a token that's a copy of target creature.

## Way of the Warlord
{2}{R} — Legendary Enchantment — uncommon
When Way of the Warlord enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−4]: This planeswalker deals 2 damage to up to one target creature or planeswalker and 2 damage to target player."

## Elder Auntie
{2}{R} — Creature — Goblin Warlock — 2/2 — common
When this creature enters, create a 1/1 black and red Goblin creature token.

## Aethersnatch
{4}{U}{U} — Instant — rare
Gain control of target spell. You may choose new targets for it. (If that spell becomes a permanent, it enters under your control.)

## Showstopper
{1}{B}{R} — Instant — uncommon
Until end of turn, creatures you control gain "When this creature dies, it deals 2 damage to target creature an opponent controls."

## Radiant Flames
{2}{R} — Sorcery — rare
Converge — Radiant Flames deals X damage to each creature, where X is the number of colors of mana spent to cast this spell.

## Chaplain of Alms // Chapel Shieldgeist
{W} — Creature — Human Cleric // Creature — Spirit Cleric — 1/1 — uncommon
First strike
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, first strike
Each creature you control has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
If Chapel Shieldgeist would be put into a graveyard from anywhere, exile it instead.

## Return of the Mole Man
{1}{G} — Enchantment — mythic
Landfall — Whenever a land you control enters, you may mill two cards.
{5}{G}, Sacrifice this enchantment: Create X 1/1 green Minion creature tokens named Moloid, where X is the number of permanent cards in your graveyard. The tokens have "Whenever this token attacks, you may mill a card." Activate only as a sorcery.

## Forfend
{1}{W} — Instant — common
Prevent all damage that would be dealt to creatures this turn.

## Witch Hunter
{2}{W}{W} — Creature — Human Cleric — 1/1 — special
{T}: This creature deals 1 damage to target player or planeswalker.
{1}{W}{W}, {T}: Return target creature an opponent controls to its owner's hand.

## Hibernation Sliver
{U}{B} — Creature — Sliver — 2/2 — uncommon
All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

## Plague Nurse
{3}{G} — Creature — Phyrexian Cleric — 3/4 — common
Toxic 2
{2}{G}: Each other creature you control with toxic gains toxic 1 until end of turn. Activate only once each turn. (A player dealt combat damage by a creature with toxic also gets poison counters equal to that creature's total toxic value.)

## Glaring Fleshraker
{2}{C} — Creature — Eldrazi Drone — 2/2 — uncommon
Whenever you cast a colorless spell, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
Whenever another colorless creature you control enters, this creature deals 1 damage to each opponent.

## Reckless Assault
{2}{B}{R} — Enchantment — rare
{1}, Pay 2 life: This enchantment deals 1 damage to any target.

## Furious Strength
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)

## Inner Struggle
{3}{R} — Instant — uncommon
Target creature deals damage to itself equal to its power.

## Proft, Sinister Mastermind
{2}{B} — Legendary Creature — Human Rogue — 5/5 — uncommon
Threshold — You can't cast this spell unless there are seven or more cards in your graveyard.
Menace
{B}, Discard this card: Target creature gets -3/-1 until end of turn.

## Mystic Enforcer
{2}{G}{W} — Creature — Human Nomad Mystic — 3/3 — uncommon
Protection from black
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+3 and has flying.

## Revivify
{2}{W} — Instant — rare
Roll a d20 and add the number of creature cards in your graveyard that were put there from the battlefield this turn.
1—14 | Return all creature cards in your graveyard that were put there from the battlefield this turn to your hand.
15+ | Return those cards from your graveyard to the battlefield.

## Night Clubber
{1}{B}{B} — Creature — Human Warrior — 2/2 — uncommon
When this creature enters, creatures your opponents control get -1/-1 until end of turn.
Blitz {2}{B} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## The Blackstaff of Waterdeep
{U} — Legendary Artifact — rare
You may choose not to untap The Blackstaff of Waterdeep during your untap step.
Animate Walking Statue — {1}{U}, {T}: Another target nontoken artifact you control becomes a 4/4 artifact creature for as long as The Blackstaff of Waterdeep remains tapped. Activate only as a sorcery.

## Neyali, Suns' Vanguard
{2}{R}{W} — Legendary Creature — Human Rebel — 3/3 — mythic
Attacking tokens you control have double strike.
Whenever one or more tokens you control attack a player, exile the top card of your library. During any turn you attacked with a token, you may play that card.

## Interjection
{W} — Instant — common
Target creature gets +2/+2 and gains first strike until end of turn.

## Burst of Strength
{G} — Instant — common
Put a +1/+1 counter on target creature and untap it.

## Havoc Festival
{4}{B}{R} — Enchantment — rare
Players can't gain life.
At the beginning of each player's upkeep, that player loses half their life, rounded up.

## Lim-Dûl the Necromancer
{5}{B}{B} — Legendary Creature — Human Wizard — 4/4 — rare
Whenever a creature an opponent controls dies, you may pay {1}{B}. If you do, return that card to the battlefield under your control. If it's a creature, it's a Zombie in addition to its other creature types.
{1}{B}: Regenerate target Zombie.

## Pillory of the Sleepless
{1}{W}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't attack or block.
Enchanted creature has "At the beginning of your upkeep, you lose 1 life."

## Giant Growth
{G} — Instant — common
Target creature gets +3/+3 until end of turn.

## Quest for the Gemblades
{1}{G} — Enchantment — uncommon
Whenever a creature you control deals combat damage to a creature, you may put a quest counter on this enchantment.
Remove a quest counter from this enchantment and sacrifice it: Put four +1/+1 counters on target creature.

## Cobbled Wings
{2} — Artifact — Equipment — common
Equipped creature has flying.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Prodigious Growth
{4}{G}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +7/+7 and has trample.

## Sword of Fire and Ice
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from red and from blue.
Whenever equipped creature deals combat damage to a player, this Equipment deals 2 damage to any target and you draw a card.
Equip {2}

## Leviathan
{5}{U}{U}{U}{U} — Creature — Leviathan — 10/10 — special
Trample
This creature enters tapped and doesn't untap during your untap step.
At the beginning of your upkeep, you may sacrifice two Islands. If you do, untap this creature.
This creature can't attack unless you sacrifice two Islands. (This cost is paid as attackers are declared.)

## Sheltering Prayers
{W} — Enchantment — rare
Basic lands each player controls have shroud as long as that player controls three or fewer lands. (They can't be the targets of spells or abilities.)

## Popular Egotist
{2}{B} — Creature — Human Rogue — 3/2 — uncommon
{1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

## Bag End Porter
{3}{G} — Creature — Dwarf — 4/4 — common
Whenever this creature attacks, it gets +X/+X until end of turn, where X is the number of legendary creatures you control.

## Borough Backup
{4}{W} — Sorcery — common
Create two 3/2 white Hero creature tokens with vigilance.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Rebel Informer
{2}{B} — Creature — Human Mercenary Rebel — 1/2 — rare
This creature can't be the target of white spells or abilities from white sources.
{3}: Put target nontoken Rebel on the bottom of its owner's library.

## Dragon Breath
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has haste.
{R}: Enchanted creature gets +1/+0 until end of turn.
When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Frilled Mystic
{G}{G}{U}{U} — Creature — Elf Lizard Wizard — 3/2 — uncommon
Flash
When this creature enters, you may counter target spell.

## Jade Mage
{1}{G} — Creature — Human Shaman — 2/1 — uncommon
{2}{G}: Create a 1/1 green Saproling creature token.

## Wolf's Quarry
{4}{G}{G} — Sorcery — common
Create three 1/1 green Boar creature tokens with "When this token dies, create a Food token." (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Halana and Alena, Partners
{2}{R}{G} — Legendary Creature — Human Ranger — 2/3 — rare
Reach (This creature can block creatures with flying.)
First strike (This creature deals combat damage before creatures without first strike.)
At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is Halana and Alena's power. That creature gains haste until end of turn.

## Pirate Hat
{1}{U} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has "Whenever this creature attacks, draw a card, then discard a card."
Equip Pirate {1}
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Adeline, Resplendent Cathar
{1}{W}{W} — Legendary Creature — Human Knight — */4 — rare
Vigilance
Adeline's power is equal to the number of creatures you control.
Whenever you attack, for each opponent, create a 1/1 white Human creature token that's tapped and attacking that player or a planeswalker they control.

## Krosan Grip
{2}{G} — Instant — uncommon
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Destroy target artifact or enchantment.

## Void Snare
{U} — Sorcery — common
Return target nonland permanent to its owner's hand.

## Balemurk Leech
{1}{B} — Creature — Leech — 2/2 — common
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, each opponent loses 1 life.

## Doubling Cube
{2} — Artifact — rare
{3}, {T}: Double the amount of each type of unspent mana you have.

## Ogre Enforcer
{3}{R}{R} — Creature — Ogre — 4/4 — rare
This creature can't be destroyed by lethal damage unless lethal damage dealt by a single source is marked on it.

## Traveler's Cloak
{2}{U} — Enchantment — Aura — common
Enchant creature
As this Aura enters, choose a land type.
When this Aura enters, draw a card.
Enchanted creature has landwalk of the chosen type. (It can't be blocked as long as defending player controls a land of that type.)

## Obscura Storefront
(no cost) — Land — common
When this land enters, sacrifice it. When you do, search your library for a basic Plains, Island, or Swamp card, put it onto the battlefield tapped, then shuffle and you gain 1 life.

## Huatli, the Sun's Heart
{2}{G/W} — Legendary Planeswalker — Huatli — uncommon
Each creature you control assigns combat damage equal to its toughness rather than its power.
−3: You gain life equal to the greatest toughness among creatures you control.

## Nascent Metamorph
{1}{U} — Creature — Shapeshifter — 1/1 — rare
Whenever this creature attacks or blocks, target opponent reveals cards from the top of their library until they reveal a creature card. This creature becomes a copy of that card until end of turn. Then that player puts all cards revealed this way on the bottom of their library in a random order.

## Last Rites
{2}{B} — Sorcery — common
Discard any number of cards. Target player reveals their hand, then you choose a nonland card from it for each card discarded this way. That player discards those cards.

## Grave Peril
{1}{B} — Enchantment — common
When a nonblack creature enters, sacrifice this enchantment. If you do, destroy that creature.

## Duergar Cave-Guard
{3}{R} — Creature — Dwarf Warrior — 1/3 — uncommon
Wither (This deals damage to creatures in the form of -1/-1 counters.)
{R/W}: This creature gets +1/+0 until end of turn.

## Burning-Rune Demon
{4}{B}{B} — Creature — Demon Berserker — 6/6 — mythic
Flying
When this creature enters, you may search your library for exactly two cards not named Burning-Rune Demon that have different names. If you do, reveal those cards. An opponent chooses one of them. Put the chosen card into your hand and the other into your graveyard, then shuffle.

## Ekundu Cyclops
{3}{R} — Creature — Cyclops — 3/4 — common
If a creature you control attacks, this creature also attacks if able.

## Harness by Force
{1}{R}{R} — Sorcery — rare
Strive — This spell costs {2}{R} more to cast for each target beyond the first.
Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

## Supply-Line Cranes
{3}{W}{W} — Creature — Bird — 2/4 — common
Flying
When this creature enters, put a +1/+1 counter on target creature.

## Haunting Misery
{1}{B}{B} — Sorcery — common
As an additional cost to cast this spell, exile X creature cards from your graveyard.
Haunting Misery deals X damage to target player or planeswalker.

## Psionic Gift
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to any target."

## Nightkin Ambusher
{2}{U}{B} — Creature — Mutant Warrior — 4/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, target player gets four rad counters.
This creature can't be blocked as long as defending player has a rad counter.

## Stormchaser Drake
{1}{U} — Creature — Drake — 2/1 — uncommon
Flying
Whenever this creature becomes the target of a spell you control, draw a card.

## Undulating Witness
{4}{U} — Creature — Serpent — 3/5 — common
Flying
{2}: This creature gets +1/-1 until end of turn.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Strongarm Monk
{4}{W} — Creature — Human Monk — 3/3 — uncommon
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

## Citywatch Sphinx
{5}{U} — Creature — Sphinx — 5/4 — uncommon
Flying
When this creature dies, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
