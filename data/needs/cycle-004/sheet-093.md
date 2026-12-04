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

## Vodalian War Machine
{1}{U}{U} — Creature — Wall — 0/4 — rare
Defender (This creature can't attack.)
Tap an untapped Merfolk you control: This creature can attack this turn as though it didn't have defender.
Tap an untapped Merfolk you control: This creature gets +2/+1 until end of turn.
When this creature dies, destroy all Merfolk tapped this turn to pay for its abilities.

## Reclusive Wight
{3}{B} — Creature — Zombie Minion — 4/4 — uncommon
At the beginning of your upkeep, if you control another nonland permanent, sacrifice this creature.

## Well of Discovery
{6} — Artifact — rare
At the beginning of your end step, if you control no untapped lands, draw a card.

## Loran of the Third Path
{2}{W} — Legendary Creature — Human Artificer — 2/1 — rare
Vigilance
When Loran enters, destroy up to one target artifact or enchantment.
{T}: You and target opponent each draw a card.

## Smoldering Stagecoach
{3}{R} — Artifact — Vehicle — */5 — rare
Smoldering Stagecoach's power is equal to the number of instant and sorcery cards in your graveyard.
Whenever this Vehicle attacks, the next instant spell and the next sorcery spell you cast this turn each have cascade.
Crew 2

## Greed
{3}{B} — Enchantment — uncommon
{B}, Pay 2 life: Draw a card.

## Essence Channeler
{1}{W} — Creature — Bat Cleric — 2/1 — rare
As long as you've lost life this turn, this creature has flying and vigilance.
Whenever you gain life, put a +1/+1 counter on this creature.
When this creature dies, put its counters on target creature you control.

## Kheru Lich Lord
{3}{B}{G}{U} — Creature — Zombie Wizard — 4/4 — rare
At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

## Obeka, Brute Chronologist
{1}{U}{B}{R} — Legendary Creature — Ogre Wizard — 3/4 — rare
{T}: The player whose turn it is may end the turn. (Exile all spells and abilities from the stack. The player whose turn it is discards down to their maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Gleam of Battle
{4}{R}{W} — Enchantment — uncommon
Whenever a creature you control attacks, put a +1/+1 counter on it.

## Iron Man, Modern Marvel
{2}{U}{U} — Legendary Artifact Creature — Human Hero — 3/3 — mythic
Flying (This creature can't be blocked except by creatures with flying or reach.)
Other artifact creatures you control get +1/+1.
Whenever Iron Man attacks, if you control another artifact creature, draw a card.

## Writ of Passage
{U} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature attacks, if its power is 2 or less, it can't be blocked this turn.
Forecast — {1}{U}, Reveal this card from your hand: Target creature with power 2 or less can't be blocked this turn. (Activate only during your upkeep and only once each turn.)

## Indicate
{0} — Sorcery — rare
Target permanent.

## Coral Fighters
{1}{U} — Creature — Merfolk Soldier — 1/1 — uncommon
Whenever this creature attacks and isn't blocked, look at the top card of defending player's library. You may put that card on the bottom of that player's library.

## Vulpine Harvester
{3}{W} — Creature — Phyrexian Fox — 3/3 — rare
Whenever one or more Phyrexians you control attack, return target artifact card from your graveyard to the battlefield if its mana value is less than or equal to their total power.

## Bilbo's Ring
{3} — Legendary Artifact — Equipment — rare
During your turn, equipped creature has hexproof and can't be blocked.
Whenever equipped creature attacks alone, you draw a card and you lose 1 life.
Equip Halfling {1} ({1}: Attach to target Halfling you control. Equip only as a sorcery.)
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Speedball, New Warrior
{2}{U/R} — Legendary Creature — Human Hero — 2/2 — uncommon
Whenever a player casts a spell that targets Speedball, he gets +2/+2 until end of turn. You may choose new targets for that spell.

## Fanatical Devotion
{2}{W} — Enchantment — common
Sacrifice a creature: Regenerate target creature.

## The Frightful Four
{3}{B} — Legendary Creature — Villain — 4/4 — rare
Menace
Whenever an opponent casts their first noncreature spell each turn, that player loses life equal to that spell's mana value.

## Rhino, Terrible Trampler
{4}{G}{G} — Legendary Creature — Human Villain — 7/6 — rare
Trample
When Rhino enters, destroy target artifact or land. Distribute three +1/+1 counters among up to three other target creatures. They gain trample until end of turn.

## Structural Distortion
{3}{R} — Sorcery — common
Exile target artifact or land. Structural Distortion deals 2 damage to that permanent's controller.

## Detainment Spell
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature's activated abilities can't be activated.
{1}{W}: Attach this Aura to target creature.

## Sengir Autocrat
{3}{B} — Creature — Human — 2/2 — uncommon
When this creature enters, create three 0/1 black Serf creature tokens.
When this creature leaves the battlefield, exile all Serf tokens.

## Bounce Off
{U} — Instant — common
Return target creature or Vehicle to its owner's hand.

## Dying to Serve
{2}{B} — Enchantment — rare
Whenever you discard one or more cards, create a tapped 2/2 black Zombie creature token. This ability triggers only once each turn.

## Dragonspark Reactor
{1}{R} — Artifact — uncommon
Whenever this artifact or another artifact you control enters, put a charge counter on this artifact.
{4}, Sacrifice this artifact: It deals damage equal to the number of charge counters on it to target player and that much damage to up to one target creature.

## Golden Hind
{1}{G} — Creature — Elk — 2/1 — common
{T}: Add {G}.

## Reef Shaman
{U} — Creature — Merfolk Shaman — 0/2 — common
{T}: Target land becomes the basic land type of your choice until end of turn.

## Fragmentize
{W} — Sorcery — common
Destroy target artifact or enchantment with mana value 4 or less.

## Market Gnome
{W} — Artifact Creature — Gnome — 0/3 — uncommon
When this creature dies, you gain 1 life and draw a card.
When this creature is exiled from the battlefield while you're activating a craft ability, you gain 1 life and draw a card.

## Soulcage Fiend
{1}{B}{B} — Creature — Demon — 3/2 — common
When this creature dies, each player loses 3 life.

## Granite Grip
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0 for each Mountain you control.

## Mists of Lórien
{2}{U} — Sorcery — rare
Replicate {U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Return target nonland permanent and each other nonland permanent with the same mana value as that permanent to their owners' hands.

## Suppress
{2}{B} — Sorcery — uncommon
Target player exiles all cards from their hand face down. At the beginning of the end step of that player's next turn, that player returns those cards to their hand.

## Dehydration
{3}{U} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature doesn't untap during its controller's untap step.

## Bloodtallow Candle
{1} — Artifact — common
{6}, {T}, Sacrifice this artifact: Target creature gets -5/-5 until end of turn.

## Infested Fleshcutter
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature attacks, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block." (Players dealt combat damage by it also get a poison counter.)
Equip {2}{W}

## Thorin, Mountain-king
{3}{R} — Legendary Creature — Dwarf Noble — 3/4 — mythic
Trample
When Thorin enters, attach any number of target Equipment you control to target creature you control. When one or more Equipment become attached to that creature this way, that creature deals damage equal to its power to up to one target creature.

## Warhost's Frenzy
{2}{R} — Instant — uncommon
Kicker {B} (You may pay an additional {B} as you cast this spell.)
Creatures you control get +2/+0 until end of turn. If this spell was kicked, whenever a creature you control dies this turn, draw a card.

## Witherscale Wurm
{4}{G}{G} — Creature — Wurm — 9/9 — rare
Whenever this creature blocks or becomes blocked by a creature, that creature gains wither until end of turn. (It deals damage to creatures in the form of -1/-1 counters.)
Whenever this creature deals damage to an opponent, remove all -1/-1 counters from it.

## Rimewind Cryomancer
{3}{U} — Creature — Human Wizard — 2/3 — uncommon
{1}, {T}: Counter target activated ability. Activate only if you control four or more snow permanents. (Mana abilities can't be targeted.)

## Doublecast
{R}{R} — Sorcery — uncommon
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Disentomb
{B} — Sorcery — common
Return target creature card from your graveyard to your hand.

## God-Pharaoh's Gift
{7} — Artifact — rare
At the beginning of combat on your turn, you may exile a creature card from your graveyard. If you do, create a token that's a copy of that card, except it's a 4/4 black Zombie. It gains haste until end of turn.

## Benalish Honor Guard
{1}{W} — Creature — Human Knight — 2/2 — common
This creature gets +1/+0 for each legendary creature you control.

## Tek
{5} — Artifact Creature — Dragon — 2/2 — rare
This creature gets +0/+2 as long as you control a Plains, has flying as long as you control an Island, gets +2/+0 as long as you control a Swamp, has first strike as long as you control a Mountain, and has trample as long as you control a Forest.

## Whispering Madness
{2}{U}{B} — Sorcery — rare
Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Volcanic Wind
{4}{R}{R} — Sorcery — uncommon
Volcanic Wind deals X damage divided as you choose among any number of target creatures, where X is the number of creatures on the battlefield as you cast this spell.

## Steadfastness
{1}{W} — Sorcery — common
Creatures you control get +0/+3 until end of turn.

## Suspicious Detonation
{4}{R} — Sorcery — common
This spell costs {3} less to cast if you've sacrificed an artifact this turn.
This spell can't be countered. (This includes by the ward ability.)
Suspicious Detonation deals 4 damage to target creature.

## Leaping Master
{1}{R} — Creature — Human Monk — 2/1 — common
{2}{W}: This creature gains flying until end of turn.

## Kami of the Honored Dead
{5}{W}{W} — Creature — Spirit — 3/5 — uncommon
Flying
Whenever this creature is dealt damage, you gain that much life.
Soulshift 6 (When this creature dies, you may return target Spirit card with mana value 6 or less from your graveyard to your hand.)

## Gideon's Intervention
{2}{W}{W} — Enchantment — rare
As this enchantment enters, choose a card name.
Your opponents can't cast spells with the chosen name.
Prevent all damage that would be dealt to you and permanents you control by sources with the chosen name.

## Madrush Cyclops
{1}{B}{R}{G} — Creature — Cyclops Warrior — 3/4 — rare
Creatures you control have haste.

## Nature's Claim
{G} — Instant — common
Destroy target artifact or enchantment. Its controller gains 4 life.

## Cabaretti Courtyard
(no cost) — Land — common
When this land enters, sacrifice it. When you do, search your library for a basic Mountain, Forest, or Plains card, put it onto the battlefield tapped, then shuffle and you gain 1 life.

## Convalescence
{1}{W} — Enchantment — rare
At the beginning of your upkeep, if you have 10 or less life, you gain 1 life.

## Thelon of Havenwood
{G}{G} — Legendary Creature — Elf Druid — 2/2 — rare
Each Fungus creature gets +1/+1 for each spore counter on it.
{B}{G}, Exile a Fungus card from a graveyard: Put a spore counter on each Fungus on the battlefield.

## Melt Terrain
{2}{R}{R} — Sorcery — common
Destroy target land. Melt Terrain deals 2 damage to that land's controller.

## Campsite Cuisine
{1}{G} — Enchantment — rare
Whenever this enchantment or a legendary creature you control enters, create a Food token.
Whenever you attack, you may sacrifice X Foods. When you do, up to X target attacking creatures each get +3/+3 and gain trample and indestructible until end of turn.

## Gundabad Opportunist
{3}{R} — Creature — Goblin Rogue — 4/2 — common
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

## Mandate of Peace
{1}{W} — Instant — rare
Cast this spell only during combat.
Your opponents can't cast spells this turn.
End the combat phase. (Remove all attackers and blockers from combat. Exile all spells and abilities from the stack, including this spell.)

## Alpharael, Dreaming Acolyte
{1}{U}{B} — Legendary Creature — Human Cleric — 2/3 — uncommon
When Alpharael enters, draw two cards. Then discard two cards unless you discard an artifact card.
During your turn, Alpharael has deathtouch.

## Sleep
{2}{U}{U} — Sorcery — uncommon
Tap all creatures target player controls. Those creatures don't untap during that player's next untap step.

## Markov Blademaster
{1}{R}{R} — Creature — Vampire Warrior — 1/1 — rare
Double strike (This creature deals both first-strike and regular combat damage.)
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Llanowar Augur
{G} — Creature — Elf Shaman — 0/3 — common
Sacrifice this creature: Target creature gets +3/+3 and gains trample until end of turn. Activate only during your upkeep.

## Final Reward
{4}{B} — Instant — common
Exile target creature.

## Rage Reflection
{4}{R}{R} — Enchantment — rare
Creatures you control have double strike.

## Lumen-Class Frigate
{1}{W} — Artifact — Spacecraft — 3/5 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
2+ | Other creatures you control get +1/+1.
12+ | Flying, lifelink

## Welcome to Sweettooth
{1}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 white Human creature token.
II — Create a Food token.
III — Put X +1/+1 counters on target creature you control, where X is one plus the number of Foods you control.

## Undying Beast
{3}{B} — Creature — Beast — 3/2 — common
When this creature dies, put it on top of its owner's library.

## Nim Abomination
{2}{B} — Creature — Zombie — 3/4 — uncommon
At the beginning of your end step, if this creature is untapped, you lose 3 life.

## Zhur-Taa Druid
{R}{G} — Creature — Human Druid — 1/1 — common
{T}: Add {G}.
Whenever you tap this creature for mana, it deals 1 damage to each opponent.

## Cordial Vampire
{B}{B} — Creature — Vampire — 1/1 — rare
Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.

## Horde Ambusher
{1}{R} — Creature — Human Berserker — 2/2 — uncommon
Whenever this creature blocks, it deals 1 damage to you.
Morph—Reveal a red card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature can't block this turn.

## Collar the Culprit
{3}{W} — Instant — common
Destroy target creature with toughness 4 or greater.

## Caldera Hellion
{3}{R}{R} — Creature — Hellion — 3/3 — rare
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
When this creature enters, it deals 3 damage to each creature.

## Vault 112: Sadistic Simulation
{2}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Tap up to one target creature and put a stun counter on it. You get {E}{E} (two energy counters).
III — Pay any amount of {E}. If you paid one or more {E} this way, shuffle your library, then exile that many cards from the top. You may play one of those cards without paying its mana cost.

## Phalanx Tactics
{1}{W} — Instant — uncommon
Target creature you control gets +2/+1 until end of turn. Each other creature you control gets +1/+1 until end of turn.

## Prowler's Helm
{2} — Artifact — Equipment — uncommon
Equipped creature can't be blocked except by Walls.
Equip {2}

## Gilgamesh, Master-at-Arms
{4}{R}{R} — Legendary Creature — Human Samurai — 6/6 — rare
Whenever Gilgamesh enters or attacks, look at the top six cards of your library. You may put any number of Equipment cards from among them onto the battlefield. Put the rest on the bottom of your library in a random order. When you put one or more Equipment onto the battlefield this way, you may attach one of them to a Samurai you control.

## Traproot Kami
{G} — Creature — Spirit — 0/* — common
Defender; reach (This creature can block creatures with flying.)
Traproot Kami's toughness is equal to the number of Forests on the battlefield.

## Hoarding Ogre
{3}{R} — Creature — Ogre — 3/3 — common
Whenever this creature attacks, roll a d20.
1—9 | Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
10—19 | Create two Treasure tokens.
20 | Create three Treasure tokens.

## Unerring Sling
{3} — Artifact — uncommon
{3}, {T}, Tap an untapped creature you control: This artifact deals damage equal to the tapped creature's power to target attacking or blocking creature with flying.

## Loran, Disciple of History
{3}{W} — Legendary Creature — Human Artificer — 3/3 — uncommon
Whenever Loran or another legendary creature you control enters, return target artifact card from your graveyard to your hand.

## Malevolent Whispers
{3}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gets +2/+0 and gains haste until end of turn.
Madness {3}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Circular Logic
{2}{U} — Instant — uncommon
Counter target spell unless its controller pays {1} for each card in your graveyard.
Madness {U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Magus of the Balance
{1}{W} — Creature — Human Wizard — 2/2 — rare
{4}{W}, {T}, Sacrifice this creature: Each player chooses a number of lands they control equal to the number of lands controlled by the player who controls the fewest, then sacrifices the rest. Players discard cards and sacrifice creatures the same way.

## Scrapwork Mutt
{2} — Artifact Creature — Dog — 2/1 — common
When this creature enters, you may discard a card. If you do, draw a card.
Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Crabomination
{4}{B}{B} — Creature — Crab Demon — 5/5 — rare
Emerge from artifact {5}{B}{B} (You may cast this spell by sacrificing an artifact and paying the emerge cost reduced by that artifact's mana value.)
When this creature enters, target opponent exiles the top card of their library, a card at random from their graveyard, and a card at random from their hand. You may cast a spell from among cards exiled this way without paying its mana cost.

## Elven Cache
{2}{G}{G} — Sorcery — common
Return target card from your graveyard to your hand.

## Torch Song
{2}{R} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{2}{R}, Sacrifice this enchantment: It deals X damage to any target, where X is the number of verse counters on this enchantment.

## Loam Dryad
{G} — Creature — Dryad Horror — 1/2 — common
{T}, Tap an untapped creature you control: Add one mana of any color.

## Transcendent Archaic
{7} — Creature — Avatar — 6/6 — uncommon
Vigilance
Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

## Choco, Seeker of Paradise
{1}{G}{W}{U} — Legendary Creature — Bird — 3/5 — rare
Whenever one or more Birds you control attack, look at that many cards from the top of your library. You may put one of them into your hand. Then put any number of land cards from among them onto the battlefield tapped and the rest into your graveyard.
Landfall — Whenever a land you control enters, Choco gets +1/+0 until end of turn.

## Vow of Duty
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has vigilance, and can't attack you or planeswalkers you control.

## Rumbling Rockslide
{3}{R} — Sorcery — common
Rumbling Rockslide deals damage to target creature equal to the number of lands you control.

## Thoughtbound Phantasm
{U} — Creature — Spirit — 2/2 — uncommon
Defender
Whenever you surveil, put a +1/+1 counter on this creature.
As long as this creature has three or more +1/+1 counters on it, it can attack as though it didn't have defender.

## Binding the Old Gods
{2}{B}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target nonland permanent an opponent controls.
II — Search your library for a Forest card, put it onto the battlefield tapped, then shuffle.
III — Creatures you control gain deathtouch until end of turn.

## Prismari Apprentice
{U}{R} — Creature — Human Shaman — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature can't be blocked this turn. If that spell has mana value 5 or greater, put a +1/+1 counter on this creature.

## Kraven's Last Hunt
{3}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
II — Target creature you control gets +2/+2 until end of turn.
III — Return target creature card from your graveyard to your hand.

## Molt Tender
{G} — Creature — Insect Druid — 1/1 — uncommon
{T}: Mill a card. (Put the top card of your library into your graveyard.)
{T}, Exile a card from your graveyard: Add one mana of any color.

## Phyrexian Missionary
{1}{W} — Creature — Phyrexian Human Cleric — 2/3 — uncommon
Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
Lifelink
When this creature enters, if it was kicked, return target creature card from your graveyard to your hand.

## Off Balance
{W} — Instant — common
Target creature can't attack or block this turn.

## Makeshift Binding
{2}{W} — Enchantment — common
When this enchantment enters, exile target creature an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

## Miirym, Sentinel Wyrm
{3}{G}{U}{R} — Legendary Creature — Dragon Spirit — 6/6 — rare
Flying, ward {2}
Whenever another nontoken Dragon you control enters, create a token that's a copy of it, except the token isn't legendary.

## Face of Fear
{5}{B} — Creature — Horror — 3/4 — uncommon
{2}{B}, Discard a card: This creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Terror Ballista
{7} — Artifact Creature — Construct — 5/3 — rare
Menace
Whenever this creature attacks, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
Unearth {3}{B}{B} ({3}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Divine Presence
{2}{W} — Enchantment — rare
If a source would deal 4 or more damage to a permanent or player, that source deals 3 damage to that permanent or player instead.

## Magus of the Disk
{2}{W}{W} — Creature — Human Wizard — 2/4 — rare
This creature enters tapped.
{1}, {T}: Destroy all artifacts, creatures, and enchantments.

## Semester's End
{3}{W} — Instant — rare
Exile any number of target creatures and/or planeswalkers you control. At the beginning of the next end step, return each of them to the battlefield under its owner's control. Each of them enters with an additional +1/+1 counter on it if it's a creature and an additional loyalty counter on it if it's a planeswalker.

## Burning Cloak
{R} — Sorcery — common
Target creature gets +2/+0 until end of turn. Burning Cloak deals 2 damage to that creature.

## Sidisi, Regent of the Mire
{1}{B} — Legendary Creature — Zombie Snake Warlock — 1/3 — rare
{T}, Sacrifice a creature you control with mana value X other than Sidisi: Return target creature card with mana value X plus 1 from your graveyard to the battlefield. Activate only as a sorcery.

## Lantern Bearer // Lanterns' Lift
{U} — Creature — Spirit // Enchantment — Aura — 1/1 — common
Flying
Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature gets +1/+1 and has flying.
If Lanterns' Lift would be put into a graveyard from anywhere, exile it instead.

## Piston Sledge
{3} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +3/+1.
Equip—Sacrifice an artifact.

## Walk the Aeons
{4}{U}{U} — Sorcery — rare
Buyback—Sacrifice three Islands. (You may sacrifice three Islands in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Target player takes an extra turn after this one.

## Hoarding Broodlord
{5}{B}{B}{B} — Creature — Dragon — 7/6 — rare
Convoke
Flying
When this creature enters, search your library for a card, exile it face down, then shuffle. For as long as that card remains exiled, you may play it.
Spells you cast from exile have convoke.

## Diregraf Scavenger
{3}{B} — Creature — Zombie Bear — 2/3 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
When this creature enters, exile up to one target card from a graveyard. If a creature card was exiled this way, each opponent loses 2 life and you gain 2 life.

## Magmaquake
{X}{R}{R} — Instant — rare
Magmaquake deals X damage to each creature without flying and each planeswalker.

## The Fair Basilica
(no cost) — Land — Sphere — common
This land enters tapped.
{T}: Add {W}.
{1}{W}, {T}, Sacrifice this land: Draw a card.

## Possessed Goat
{W} — Creature — Goat — 1/1 — common
{3}, Discard a card: Put three +1/+1 counters on this creature and it becomes a black Demon in addition to its other colors and types. Activate only once.

## Smother
{1}{B} — Instant — uncommon
Destroy target creature with mana value 3 or less. It can't be regenerated.

## Stern Scolding
{U} — Instant — uncommon
Counter target creature spell with power or toughness 2 or less.

## Spidersilk Armor
{2}{G} — Enchantment — common
Creatures you control get +0/+1 and have reach. (They can block creatures with flying.)

## Extravagant Replication
{4}{U}{U} — Enchantment — rare
At the beginning of your upkeep, create a token that's a copy of another target nonland permanent you control.

## Ohran Yeti
{3}{R} — Snow Creature — Yeti — 3/3 — common
{2}{S}: Target snow creature gains first strike until end of turn. ({S} can be paid with one mana from a snow source.)

## Twinned Vision
{1}{U/R} — Instant — common
Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Scrapskin Drake
{2}{U} — Creature — Zombie Drake — 2/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
This creature can block only creatures with flying.

## The Immortal Weapons
{4}{R} — Legendary Creature — Human Warrior Hero — 4/4 — rare
When The Immortal Weapons enter, return target instant or sorcery card from your graveyard to your hand.
Whenever you cast a noncreature spell, target creature gets +2/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Sab-Sunen, Luxa Embodied
{3}{G}{U} — Legendary Creature — God — 6/6 — mythic
Reach, trample, indestructible
Sab-Sunen can't attack or block unless it has an even number of counters on it. (Zero is even.)
At the beginning of your first main phase, put a +1/+1 counter on Sab-Sunen. Then if it has an odd number of counters on it, draw two cards.

## Deadapult
{2}{R} — Enchantment — uncommon
{R}, Sacrifice a Zombie: This enchantment deals 2 damage to any target.

## Goblin Marshal
{4}{R}{R} — Creature — Goblin Warrior — 3/3 — rare
Echo {4}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters or dies, create two 1/1 red Goblin creature tokens.

## Skitterskin
{3}{B} — Creature — Eldrazi Drone — 4/3 — uncommon
Devoid (This card has no color.)
This creature can't block.
{1}{B}: Regenerate this creature. Activate only if you control another colorless creature.

## Strong Back
{2}{G} — Enchantment — Aura — rare
Enchant creature
Equip abilities you activate that target enchanted creature cost {3} less to activate.
Aura spells you cast that target enchanted creature cost {3} less to cast.
Enchanted creature gets +2/+2 for each Aura and Equipment attached to it.

## Primal Amulet // Primal Wellspring
{4} — Artifact // Land — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, put a charge counter on this artifact. Then if there are four or more charge counters on it, you may remove those counters and transform it. // (Transforms from Primal Amulet.)
{T}: Add one mana of any color. When that mana is spent to cast an instant or sorcery spell, copy that spell and you may choose new targets for the copy.

## Vengeful Creeper
{4}{G} — Creature — Plant Elemental — 5/5 — common
Disguise {5}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, destroy target artifact or enchantment an opponent controls.

## Spellheart Chimera
{1}{U}{R} — Creature — Chimera — */3 — uncommon
Flying, trample
Spellheart Chimera's power is equal to the number of instant and sorcery cards in your graveyard.

## Adept Watershaper
{2}{W} — Creature — Merfolk Cleric — 3/4 — rare
Other tapped creatures you control have indestructible.

## Eclipsed Kithkin
{G/W}{G/W} — Creature — Kithkin Scout — 2/1 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a Kithkin, Forest, or Plains card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Pulse of Llanowar
{3}{G} — Enchantment — uncommon
If a basic land you control is tapped for mana, it produces mana of a color of your choice instead of any other type.

## The Fall of Kroog
{4}{R}{R} — Sorcery — uncommon
Choose target opponent. Destroy target land that player controls. The Fall of Kroog deals 3 damage to that player and 1 damage to each creature they control.

## Way of the Healer
{3}{W} — Legendary Enchantment — uncommon
When Way of the Healer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−2]: Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1."

## Dark Favor
{1}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, you lose 1 life.
Enchanted creature gets +3/+1.

## Thawbringer
{2}{G} — Creature — Insect Scout — 4/2 — common
When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Callous Inspector
{B} — Creature — Human Soldier — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature dies, it deals 1 damage to you. Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Magma Jet
{1}{R} — Instant — uncommon
Magma Jet deals 2 damage to any target. Scry 2.

## Grabby Giant // That's Mine
{3}{R} // {1}{R} — Creature — Giant // Instant — Adventure — 4/3 — common
Reach
{2}{R}, Sacrifice an artifact or land: Draw a card. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

## Rending Volley
{R} — Instant — uncommon
This spell can't be countered.
Rending Volley deals 4 damage to target white or blue creature.

## Birthing Ritual
{1}{G} — Enchantment — mythic
At the beginning of your end step, if you control a creature, look at the top seven cards of your library. Then you may sacrifice a creature. If you do, you may put a creature card with mana value X or less from among those cards onto the battlefield, where X is 1 plus the sacrificed creature's mana value. Put the rest on the bottom of your library in a random order.

## Tempting Wurm
{1}{G} — Creature — Wurm — 5/5 — rare
When this creature enters, each opponent may put any number of artifact, creature, enchantment, and/or land cards from their hand onto the battlefield.

## Quantum Riddler
{3}{U}{U} — Creature — Sphinx — 4/6 — mythic
Flying
When this creature enters, draw a card.
As long as you have one or fewer cards in hand, if you would draw one or more cards, you draw that many cards plus one instead.
Warp {1}{U}

## Mine Worker
{2} — Artifact Creature — Assembly-Worker — 2/1 — common
{T}: You gain 1 life. If you control creatures named Power Plant Worker and Tower Worker, you gain 3 life instead.

## Karplusan Yeti
{3}{R}{R} — Creature — Yeti — 3/3 — rare
{T}: This creature deals damage equal to its power to target creature. That creature deals damage equal to its power to this creature.

## Blessed Sanctuary
{3}{W}{W} — Enchantment — rare
Prevent all noncombat damage that would be dealt to you and creatures you control.
Whenever a nontoken creature you control enters, create a 2/2 white Unicorn creature token.

## Crystalline Giant
{3} — Artifact Creature — Giant — 3/3 — rare
At the beginning of combat on your turn, choose a kind of counter at random that this creature doesn't have on it from among flying, first strike, deathtouch, hexproof, lifelink, menace, reach, trample, vigilance, and +1/+1. Put a counter of that kind on this creature.

## Majestic Auricorn
{4}{W} — Creature — Unicorn — 4/4 — uncommon
Mutate {3}{W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Vigilance
Whenever this creature mutates, you gain 4 life.

## Scouring Swarm
{1}{B}{G} — Creature — Insect — 1/1 — rare
Flying
Whenever you sacrifice a land, create a tapped token that's a copy of this creature if seven or more land cards are in your graveyard. Otherwise, create a tapped 1/1 black Insect creature token with flying.

## Harnessed Lightning
{1}{R} — Instant — uncommon
Choose target creature. You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}. Harnessed Lightning deals that much damage to that creature.

## Crystalline Nautilus
{2}{U} — Enchantment Creature — Nautilus — 4/4 — uncommon
Bestow {3}{U}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
When this permanent becomes the target of a spell or ability, sacrifice it.
Enchanted creature gets +4/+4 and has "When this creature becomes the target of a spell or ability, sacrifice it."

## Rushwood Legate
{2}{G} — Creature — Dryad — 2/1 — uncommon
If an opponent controls an Island and you control a Forest, you may cast this spell without paying its mana cost.

## Oaken Brawler
{3}{W} — Creature — Treefolk Warrior — 2/4 — common
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Acid Web Spider
{3}{G}{G} — Creature — Spider — 3/5 — uncommon
Reach
When this creature enters, you may destroy target Equipment.

## Vindictive Warden
{2}{B/R} — Creature — Human Soldier — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
{3}: This creature deals 1 damage to each opponent.

## Loaming Shaman
{2}{G} — Creature — Centaur Shaman — 3/2 — uncommon
When this creature enters, target player shuffles any number of target cards from their graveyard into their library.

## Stronghold Machinist
{2}{U} — Creature — Human Spellshaper — 1/1 — uncommon
{U}{U}, {T}, Discard a card: Counter target noncreature spell.

## Inkfathom Infiltrator
{U/B}{U/B} — Creature — Merfolk Rogue — 2/1 — uncommon
This creature can't block and can't be blocked.

## Steady Progress
{2}{U} — Instant — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Draw a card.

## Wiccan, Rising Magician
{4}{U} — Legendary Creature — Mutant Warlock Hero — 4/4 — uncommon
Flying
Whenever you cast a noncreature spell, exile another target nonland, nontoken permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Fleetwheel Cruiser
{4} — Artifact — Vehicle — 5/3 — rare
Trample, haste
When this Vehicle enters, it becomes an artifact creature until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Temporal Manipulation
{3}{U}{U} — Sorcery — mythic
Take an extra turn after this one.

## Wander Off
{3}{B} — Instant — common
Exile target creature.

## Vincent Valentine // Galian Beast
{2}{B}{B} — Legendary Creature — Assassin // Legendary Creature — Werewolf Beast — 2/2 — rare
Whenever a creature an opponent controls dies, put a number of +1/+1 counters on Vincent Valentine equal to that creature's power.
Whenever Vincent Valentine attacks, you may transform it. // Trample, lifelink
When Galian Beast dies, return it to the battlefield tapped (front face up).

## Isolate
{W} — Instant — rare
Exile target permanent with mana value 1.

## Precise Strike
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn.

## Hollowhenge Overlord
{4}{G}{G} — Creature — Wolf — 4/4 — rare
Flash
At the beginning of your upkeep, for each creature you control that's a Wolf or a Werewolf, create a 2/2 green Wolf creature token.

## Angelic Skirmisher
{4}{W}{W} — Creature — Angel — 4/4 — rare
Flying
At the beginning of each combat, choose first strike, vigilance, or lifelink. Creatures you control gain that ability until end of turn.

## Burrenton Forge-Tender
{W} — Creature — Kithkin Wizard — 1/1 — uncommon
Protection from red
Sacrifice this creature: Prevent all damage a red source of your choice would deal this turn.

## Silent Arbiter
{4} — Artifact Creature — Construct — 1/5 — rare
No more than one creature can attack each combat.
No more than one creature can block each combat.

## Scrappy Bruiser
{3}{R} — Creature — Raccoon Warrior — 3/4 — uncommon
Whenever this creature attacks, up to one target attacking creature gets +2/+0 and gains trample until end of turn. Return that creature to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Spirit of the Spires
{3}{W} — Creature — Spirit — 2/4 — uncommon
Flying
Other creatures you control with flying get +0/+1.

## Tempest Hawk
{2}{W} — Creature — Bird — 2/2 — common
Flying
Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
A deck can have any number of cards named Tempest Hawk.

## Rotting Regisaur
{2}{B} — Creature — Zombie Dinosaur — 7/6 — rare
At the beginning of your upkeep, discard a card.

## Kor Sky Climber
{2}{W} — Creature — Kor Soldier Ally — 3/2 — common
{1}{W}: This creature gains flying until end of turn.

## Phyrexian Dreadnought
{1} — Artifact Creature — Phyrexian Dreadnought — 12/12 — rare
Trample
When this creature enters, sacrifice it unless you sacrifice any number of creatures with total power 12 or greater.

## Cleric of the Forward Order
{1}{W} — Creature — Human Cleric — 2/2 — common
When this creature enters, you gain 2 life for each creature you control named Cleric of the Forward Order.

## Artisan's Sorrow
{3}{G} — Instant — uncommon
Destroy target artifact or enchantment. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Gloom Sower
{5}{B}{B} — Creature — Horror — 8/6 — common
Whenever this creature becomes blocked by a creature, that creature's controller loses 2 life and you gain 2 life.

## Hooded Assassin
{2}{B} — Creature — Human Assassin — 1/2 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Destroy target creature that was dealt damage this turn.

## Gardenize
{1}{G}{G} — Enchantment — rare
Whenever a creature you control dies, put a charge counter on this enchantment.
At the beginning of your first main phase, add {G} for each charge counter on this enchantment.

## Rakdos Joins Up
{3}{B}{R} — Legendary Enchantment — rare
When Rakdos Joins Up enters, return target creature card from your graveyard to the battlefield with two additional +1/+1 counters on it.
Whenever a legendary creature you control dies, Rakdos Joins Up deals damage equal to that creature's power to target opponent.

## Custody Battle
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "At the beginning of your upkeep, target opponent gains control of this creature unless you sacrifice a land."

## Mephitic Vapors
{2}{B} — Sorcery — common
All creatures get -1/-1 until end of turn.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Mutant's Prey
{G} — Instant — common
Target creature you control with a +1/+1 counter on it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Under the Skin
{2}{G} — Sorcery — uncommon
Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
You may return a permanent card from your graveyard to your hand.

## Liliana's Contract
{3}{B}{B} — Enchantment — rare
When this enchantment enters, you draw four cards and you lose 4 life.
At the beginning of your upkeep, if you control four or more Demons with different names, you win the game.

## Armor of Shadows
{B} — Instant — common
Until end of turn, target creature gets +1/+0 and gains indestructible. (Damage and effects that say "destroy" don't destroy it.)

## Hunter's Bow
{1}{G} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control. That creature deals damage equal to its power to up to one target creature you don't control.
Equipped creature has reach and ward {2}.
Equip {1}

## Deepwater Hypnotist
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
Inspired — Whenever this creature becomes untapped, target creature an opponent controls gets -3/-0 until end of turn.

## Voidpouncer
{1}{R} — Creature — Eldrazi — 3/1 — common
Devoid (This card has no color.)
Kicker {2}{C} (You may pay an additional {2}{C} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters and a trample counter on it and with haste.

## Thriving Rhino
{2}{G} — Creature — Rhino — 2/3 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Thieving Amalgam
{5}{B}{B} — Creature — Ape Snake — 6/7 — rare
At the beginning of each opponent's upkeep, you manifest the top card of that player's library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Whenever a creature you control but don't own dies, its owner loses 2 life and you gain 2 life.

## Spinneret Sliver
{1}{G} — Creature — Sliver — 2/2 — common
All Sliver creatures have reach.

## Brood Keeper
{3}{R} — Creature — Human Shaman — 2/3 — uncommon
Whenever an Aura becomes attached to this creature, create a 2/2 red Dragon creature token with flying. It has "{R}: This creature gets +1/+0 until end of turn."

## Indentured Oaf
{3}{R} — Creature — Ogre Warrior — 4/3 — uncommon
Prevent all damage that this creature would deal to red creatures.

## Mardu Monument
{2} — Artifact — uncommon
When this artifact enters, search your library for a basic Mountain, Plains, or Swamp card, reveal it, put it into your hand, then shuffle.
{2}{R}{W}{B}, {T}, Sacrifice this artifact: Create three 1/1 red Warrior creature tokens. They gain menace and haste until end of turn. Activate only as a sorcery. (A creature with menace can't be blocked except by two or more creatures.)

## Cauldron's Gift
{4}{B} — Sorcery — uncommon
Adamant — If at least three black mana was spent to cast this spell, mill four cards.
You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

## Bull's Strength
{1}{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn. Untap it.

## Brass Secretary
{3} — Artifact Creature — Construct — 2/1 — uncommon
{2}, Sacrifice this creature: Draw a card.

## Alchemist's Vial
{2} — Artifact — common
When this artifact enters, draw a card.
{1}, {T}, Sacrifice this artifact: Target creature can't attack or block this turn.

## Unraveling Mummy
{1}{W}{B} — Creature — Zombie — 2/3 — uncommon
{1}{W}: Target attacking Zombie gains lifelink until end of turn.
{1}{B}: Target attacking Zombie gains deathtouch until end of turn.

## Oreskos Explorer
{1}{W} — Creature — Cat Scout — 2/2 — uncommon
When this creature enters, search your library for up to X Plains cards, where X is the number of players who control more lands than you. Reveal those cards, put them into your hand, then shuffle.

## Feral Hydra
{X}{G} — Creature — Hydra Beast — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
{3}: Put a +1/+1 counter on this creature. Any player may activate this ability.

## Unstoppable Slasher
{2}{B} — Creature — Zombie Assassin — 2/3 — rare
Deathtouch
Whenever this creature deals combat damage to a player, they lose half their life, rounded up.
When this creature dies, if it had no counters on it, return it to the battlefield tapped under its owner's control with two stun counters on it.

## Perilous Myr
{2} — Artifact Creature — Phyrexian Myr — 1/1 — common
When this creature dies, it deals 2 damage to any target.

## Abbot of the Sacred Meeple
{1}{W} — Creature — Human Monk — 2/2 — rare
Sinecure (This creature can occupy a space two spaces higher on the Monk Track than its power.)
Once on each of your odd-numbered (beige) production phases, you may spend two additional sheep when constructing a building. If you do, you may activate the lesser production ability of any building of prestige 5 or lower you control. Exceptions: Apiary, Cobbler (but not Shoemaker), Wainwright.

## Progenitus
{W}{W}{U}{U}{B}{B}{R}{R}{G}{G} — Legendary Creature — Hydra Avatar — 10/10 — mythic
Protection from everything
If Progenitus would be put into a graveyard from anywhere, reveal Progenitus and shuffle it into its owner's library instead.

## Disaster Radius
{5}{R}{R} — Sorcery — rare
As an additional cost to cast this spell, reveal a creature card from your hand.
Disaster Radius deals X damage to each creature your opponents control, where X is the revealed card's mana value.

## Crystal Skull, Isu Spyglass
{2}{U}{U} — Legendary Artifact — rare
You may look at the top card of your library any time.
You may play historic lands and cast historic spells from the top of your library. (Artifacts, legendaries, and Sagas are historic.)
{T}: Add {U}.

## Serum Snare
{1}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. If that permanent had mana value 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Slaughter Drone
{1}{B} — Creature — Eldrazi Drone — 2/2 — common
Devoid (This card has no color.)
{C}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it. {C} represents colorless mana.)

## Mayor of Avabruck // Howlpack Alpha
{1}{G} — Creature — Human Advisor Werewolf // Creature — Werewolf — 1/1 — rare
Other Human creatures you control get +1/+1.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Each other creature you control that's a Werewolf or a Wolf gets +1/+1.
At the beginning of your end step, create a 2/2 green Wolf creature token.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Wildgrowth Archaic
{2/G}{2/G} — Creature — Avatar — 0/0 — rare
Reach, trample
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
Whenever you cast a creature spell, that creature enters with X additional +1/+1 counters on it, where X is the number of colors of mana spent to cast it.

## Master's Call
{2}{W} — Instant — common
Create two 1/1 colorless Myr artifact creature tokens.

## Think Tank
{2}{U} — Enchantment — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Vile Consumption
{1}{U}{B} — Enchantment — rare
All creatures have "At the beginning of your upkeep, sacrifice this creature unless you pay 1 life."

## Applied Geometry
{2}{G}{U} — Sorcery — rare
Create a token that's a copy of target non-Aura permanent you control, except it's a 0/0 Fractal creature in addition to its other types. Put six +1/+1 counters on it.

## Homer, the Hermit
{B}{G}{U} — Legendary Creature — Crab Druid — 0/9 — rare
Landfall — Whenever a land you control enters, any number of target players each mill X cards, where X is twice the number of Crabs, Lobsters, Nautiluses, Starfish, and/or Trilobites you control.

## Artificer's Assistant
{U} — Creature — Bird — 1/1 — common
Flying
Whenever you cast a historic spell, scry 1. (Artifacts, legendaries, and Sagas are historic. To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Emissary of Soulfire
{1}{W}{U} — Creature — Djinn Monk — 1/4 — uncommon
When this creature enters, you get {E}{E}{E} (three energy counters).
Pay {E}{E}: Put an exalted counter on target creature you control. Activate only as a sorcery. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Forgotten Creation
{3}{U} — Creature — Zombie Horror — 3/3 — rare
Skulk (This creature can't be blocked by creatures with greater power.)
At the beginning of your upkeep, you may discard all the cards in your hand. If you do, draw that many cards.

## Tezzeret's Strider
{3} — Artifact Creature — Golem — 3/1 — uncommon
As long as you control a Tezzeret planeswalker, this creature has menace. (It can't be blocked except by two or more creatures.)

## Thassa's Ire
{U} — Enchantment — uncommon
{3}{U}: You may tap or untap target creature.

## Borderland Explorer
{1}{G} — Creature — Elf Scout — 3/1 — common
When this creature enters, each player may discard a card. Each player who discarded a card this way may search their library for a basic land card, reveal it, put it into their hand, then shuffle.

## Dig Through Time
{6}{U}{U} — Instant — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Look at the top seven cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order.

## Akroan Line Breaker
{2}{R} — Creature — Human Warrior — 2/1 — uncommon
Heroic — Whenever you cast a spell that targets this creature, this creature gets +2/+0 and gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Ithilien Kingfisher
{2}{U} — Creature — Bird — 2/1 — common
Flying
When this creature dies, draw a card.

## Human Frailty
{B} — Instant — uncommon
Destroy target Human creature.

## Wall of Opposition
{3}{R}{R} — Creature — Wall — 0/6 — uncommon
Defender (This creature can't attack.)
{1}: This creature gets +1/+0 until end of turn.

## Atarka Efreet
{3}{R} — Creature — Efreet Shaman — 5/1 — common
Megamorph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, it deals 1 damage to any target.

## Paradoxical Outcome
{3}{U} — Instant — rare
Return any number of target nonland, nontoken permanents you control to their owners' hands. Draw a card for each card returned to your hand this way.

## Personal Sanctuary
{2}{W} — Enchantment — rare
During your turn, prevent all damage that would be dealt to you.

## Flawless Forgery
{3}{U}{U} — Sorcery — rare
Casualty 3 (As you cast this spell, you may sacrifice a creature with power 3 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Exile target instant or sorcery card from an opponent's graveyard. Copy that card. You may cast the copy without paying its mana cost.

## Wildwood Mentor
{2}{G} — Creature — Treefolk — 1/1 — rare
Whenever a token you control enters, put a +1/+1 counter on this creature.
Whenever this creature attacks, another target attacking creature gets +X/+X until end of turn, where X is this creature's power.

## Labyrinth Adversary
{3}{R} — Creature — Minotaur — 4/3 — uncommon
Trample (This creature can deal excess combat damage to the player it's attacking.)
Whenever you attack, you may pay {1}{R}. When you do, target creature can't block this turn.

## Raven Wings
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Githzerai Monk
{4}{W} — Creature — Gith Monk — 3/2 — uncommon
Flash
Flying
Psychic Defense — When this creature enters, tap all creatures you don't control.

## Feed the Infection
{3}{B} — Sorcery — uncommon
You draw three cards and you lose 3 life.
Corrupted — Each opponent who has three or more poison counters loses 3 life.

## Necrogen Rotpriest
{2}{B}{G} — Creature — Phyrexian Zombie Cleric — 1/5 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
Whenever a creature you control with toxic deals combat damage to a player, that player gets an additional poison counter.
{1}{B}{G}: Target creature you control with toxic gains deathtouch until end of turn.

## Minotaur, Roxxon CEO
{4}{B}{B} — Legendary Creature — Minotaur Villain — 4/4 — rare
Whenever Minotaur, Roxxon CEO or another nontoken creature dies, you create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Satoru, the Infiltrator
{U}{B} — Legendary Creature — Human Ninja Rogue — 2/3 — rare
Menace
Whenever Satoru and/or one or more other nontoken creatures you control enter, if none of them were cast or no mana was spent to cast them, draw a card.

## Dreadwing
{B} — Creature — Zombie — 1/1 — uncommon
{1}{U}{R}: This creature gets +3/+0 and gains flying until end of turn.

## Siren's Ruse
{1}{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. If a Pirate was exiled this way, draw a card.

## Champion of Wits
{2}{U} — Creature — Snake Wizard — 2/1 — rare
When this creature enters, you may draw cards equal to its power. If you do, discard two cards.
Eternalize {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Wizard with no mana cost. Eternalize only as a sorcery.)

## Thassa's Rebuff
{1}{U} — Instant — uncommon
Counter target spell unless its controller pays {X}, where X is your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)

## Adelbert Steiner
{1}{W} — Legendary Creature — Human Knight — 2/1 — uncommon
Lifelink
Adelbert Steiner gets +1/+1 for each Equipment you control.

## The Gitrog Monster
{3}{B}{G} — Legendary Creature — Frog Horror — 6/6 — mythic
Deathtouch
At the beginning of your upkeep, sacrifice The Gitrog Monster unless you sacrifice a land.
You may play an additional land on each of your turns.
Whenever one or more land cards are put into your graveyard from anywhere, draw a card.

## Torpid Moloch
{R} — Creature — Lizard — 3/2 — common
Defender (This creature can't attack.)
Sacrifice three lands: This creature loses defender until end of turn.

## Vivify
{2}{G} — Instant — uncommon
Target land becomes a 3/3 creature until end of turn. It's still a land.
Draw a card.

## Haunted Plate Mail
{4} — Artifact — Equipment — rare
Equipped creature gets +4/+4.
{0}: Until end of turn, this permanent becomes a 4/4 Spirit artifact creature that's no longer an Equipment. Activate only if you control no creatures.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Gixian Infiltrator
{1}{B} — Creature — Phyrexian Human — 2/1 — common
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

## Orcish Bloodpainter
{2}{R} — Creature — Orc Shaman — 2/1 — common
{T}, Sacrifice a creature: This creature deals 1 damage to any target.

## Agadeem Occultist
{2}{B} — Creature — Human Shaman Ally — 0/2 — rare
{T}: Put target creature card from an opponent's graveyard onto the battlefield under your control if its mana value is less than or equal to the number of Allies you control.

## Idol of Oblivion
{2} — Artifact — rare
{T}: Draw a card. Activate only if you created a token this turn.
{8}, {T}, Sacrifice this artifact: Create a 10/10 colorless Eldrazi creature token.

## Curse of Opulence
{R} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever enchanted player is attacked, create a Gold token. Each opponent attacking that player does the same. (A Gold token is an artifact with "Sacrifice this token: Add one mana of any color.")

## Kytheon's Irregulars
{2}{W}{W} — Creature — Human Soldier — 4/3 — rare
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
{W}{W}: Tap target creature.

## Protection of the Hekma
{4}{W} — Enchantment — uncommon
If a source an opponent controls would deal damage to you, prevent 1 of that damage.

## Aetherize
{3}{U} — Instant — uncommon
Return all attacking creatures to their owner's hand.

## Marchesa's Smuggler
{U}{R} — Creature — Human Rogue — 1/1 — uncommon
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
{1}{U}{R}: Target creature you control gains haste until end of turn and can't be blocked this turn.

## Vastwood Surge
{3}{G} — Sorcery — uncommon
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. If this spell was kicked, put two +1/+1 counters on each creature you control.

## In the Presence of Ages
{2}{G} — Instant — common
Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

## Shuri, Vibranium Technologist
{2}{W/U} — Legendary Creature — Human Artificer Hero — 2/2 — uncommon
Vigilance
When Shuri enters, choose one —
• Create a 1/1 colorless Robot Hero artifact creature token with flying.
• Draw a card.

## Hidden Herd
{G} — Enchantment — rare
When an opponent plays a nonbasic land, if this permanent is an enchantment, it becomes a 3/3 Beast creature.

## Firespout
{2}{R/G} — Sorcery — uncommon
Firespout deals 3 damage to each creature without flying if {R} was spent to cast this spell and 3 damage to each creature with flying if {G} was spent to cast this spell. (Do both if {R}{G} was spent.)

## Shimatsu the Bloodcloaked
{3}{R} — Legendary Creature — Demon Spirit — 0/0 — rare
As Shimatsu enters, sacrifice any number of permanents. Shimatsu enters with that many +1/+1 counters on it.

## Fiendlash
{1}{R} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has reach.
Whenever equipped creature is dealt damage, it deals damage equal to its power to target player or planeswalker.
Equip {2}{R}

## Innocuous Researcher
{3}{G} — Creature — Centaur Detective — 3/4 — rare
Parley — Whenever this creature attacks, each player reveals the top card of their library. For each nonland card revealed this way, you investigate. Then each player draws a card.
At the beginning of your end step, you may untap all lands you control. If you do, you can't cast spells until your next turn.

## Fulgent Distraction
{2}{W} — Instant — common
Choose two target creatures. Tap those creatures, then unattach all Equipment from them.

## Carnage Interpreter
{1}{B/R}{B/R} — Creature — Devil Detective — 3/3 — rare
When this creature enters, discard your hand, then investigate four times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
As long as you have one or fewer cards in hand, this creature gets +2/+2 and has menace.

## Evendo, Waking Haven
(no cost) — Land — Planet — mythic
This land enters tapped.
{T}: Add {G}.
Station (Tap another creature you control: Put charge counters equal to its power on this Planet. Station only as a sorcery.)
12+ | {G}, {T}: Add {G} for each creature you control.

## Dragonhawk, Fate's Tempest
{3}{R}{R} — Legendary Creature — Bird Dragon — 5/5 — mythic
Flying
Whenever Dragonhawk enters or attacks, exile the top X cards of your library, where X is the number of creatures you control with power 4 or greater. You may play those cards until your next end step. At the beginning of your next end step, Dragonhawk deals 2 damage to each opponent for each of those cards that are still exiled.

## Springjack Knight
{2}{W} — Creature — Kithkin Knight — 2/1 — common
Whenever this creature attacks, clash with an opponent. If you win, target creature gains double strike until end of turn. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Barrels of Blasting Jelly
{1} — Artifact — common
{1}: Add one mana of any color. Activate only once each turn.
{5}, {T}, Sacrifice this artifact: It deals 5 damage to target creature.

## Lo and Li, Twin Tutors
{4}{B} — Legendary Creature — Human Advisor — 2/2 — uncommon
When Lo and Li enter, search your library for a Lesson or Noble card, reveal it, put it into your hand, then shuffle.
Noble creatures you control and Lesson spells you control have lifelink.

## Elturgard Ranger
{4}{G} — Creature — Human Elf Ranger — 4/1 — common
Reach
When this creature enters, create a 2/2 green Wolf creature token.

## Kithkin Spellduster
{4}{W} — Creature — Kithkin Wizard — 2/3 — common
Flying
{1}{W}, Sacrifice this creature: Destroy target enchantment.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Expel from Orazca
{1}{U} — Instant — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Return target nonland permanent to its owner's hand. If you have the city's blessing, you may put that permanent on top of its owner's library instead.

## Fuming Effigy
{3}{R} — Creature — Spirit — 4/3 — common
Whenever one or more cards leave your graveyard, this creature deals 1 damage to each opponent.

## Fin Fang Foom
{2}{R}{R} — Legendary Creature — Alien Dragon Villain — 3/5 — rare
Flying
Whenever you cast an instant or sorcery spell that targets an artifact or land, copy that spell. You may choose new targets for the copy. Put two +1/+1 counters on Fin Fang Foom.

## Howlsquad Heavy
{2}{R} — Creature — Goblin Mercenary — 2/3 — rare
Start your engines!
Other Goblins you control have haste.
At the beginning of combat on your turn, create a 1/1 red Goblin creature token. That token attacks this combat if able.
Max speed — {T}: Add {R} for each Goblin you control.

## Insatiable Hemophage
{3}{B} — Creature — Nightmare — 3/3 — uncommon
Mutate {2}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Deathtouch
Whenever this creature mutates, each opponent loses X life and you gain X life, where X is the number of times this creature has mutated.

## Markov Crusader
{4}{B} — Creature — Vampire Knight — 4/3 — uncommon
Lifelink
This creature has haste as long as you control another Vampire.

## Moira and Teshar
{3}{W}{B} — Legendary Creature — Phyrexian Spirit Bird — 4/5 — mythic
Flying
Whenever you cast a historic spell, return target nonland permanent card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step. If it would leave the battlefield, exile it instead of putting it anywhere else. (Artifacts, legendaries, and Sagas are historic.)

## Fleetfoot Panther
{1}{G}{W} — Creature — Cat — 3/4 — uncommon
Flash
When this creature enters, return a green or white creature you control to its owner's hand.

## Captain Sisay
{2}{G}{W} — Legendary Creature — Human Soldier — 2/2 — rare
{T}: Search your library for a legendary card, reveal that card, put it into your hand, then shuffle.

## Emberstrike Duo
{1}{B/R} — Creature — Elemental Warrior Shaman — 1/1 — common
Whenever you cast a black spell, this creature gets +1/+1 until end of turn.
Whenever you cast a red spell, this creature gains first strike until end of turn.

## Fertilid's Favor
{3}{G} — Instant — common
Target player searches their library for a basic land card, puts it onto the battlefield tapped, then shuffles. Put two +1/+1 counters on up to one target artifact or creature.

## Baird, Steward of Argive
{2}{W}{W} — Legendary Creature — Human Soldier — 2/4 — uncommon
Vigilance
Creatures can't attack you or planeswalkers you control unless their controller pays {1} for each of those creatures.

## Unburied Earthcarver
{1}{B} — Creature — Human Warrior — 2/2 — common
{2}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Roar of Challenge
{2}{G} — Sorcery — uncommon
All creatures able to block target creature this turn do so.
Ferocious — That creature gains indestructible until end of turn if you control a creature with power 4 or greater.

## Tawnos's Tinkering
{3}{G} — Instant — common
Put two +1/+1 counters on target artifact, creature, or land you control. Untap that permanent. If it isn't a creature, it becomes a 0/0 creature in addition to its other types.
