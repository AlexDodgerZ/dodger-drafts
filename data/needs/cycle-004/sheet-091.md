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

## Sandstone Oracle
{7} — Artifact Creature — Sphinx — 4/4 — uncommon
Flying
When this creature enters, choose an opponent. If that player has more cards in hand than you, draw cards equal to the difference.

## Act of Aggression
{3}{R/P}{R/P} — Instant — uncommon
({R/P} can be paid with either {R} or 2 life.)
Gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.

## Germination Practicum
{3}{G}{G} — Sorcery — Lesson — mythic
Put two +1/+1 counters on each creature you control.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Ancient Spring
(no cost) — Land — common
This land enters tapped.
{T}: Add {U}.
{T}, Sacrifice this land: Add {W}{B}.

## Corpseberry Cultivator
{1}{B/G}{B/G} — Creature — Squirrel Warlock — 2/3 — common
At the beginning of combat on your turn, you may forage. (Exile three cards from your graveyard or sacrifice a Food.)
Whenever you forage, put a +1/+1 counter on this creature.

## Samite Healer
{1}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Think Twice
{1}{U} — Instant — common
Draw a card.
Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Locthwain Lancer
{4}{B} — Creature — Human Knight — 5/5 — rare
Menace
Whenever a nontoken Knight you control dies, each opponent loses 1 life and you draw a card.

## Song-Mad Treachery // Song-Mad Ruins
{3}{R}{R} — Sorcery // Land — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. // This land enters tapped.
{T}: Add {R}.

## Karai's Technique
{1}{W}{B} — Sorcery — uncommon
Sneak {W}{B} (You may cast this spell for {W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Choose one or both —
• Target creature gets +3/+3 until end of turn.
• Target creature gets -3/-3 until end of turn.

## Pacification Array
{1} — Artifact — uncommon
{2}, {T}: Tap target artifact or creature.

## Drover Grizzly
{2}{G} — Creature — Bear Mount — 4/2 — common
Whenever this creature attacks while saddled, creatures you control gain trample until end of turn.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Sanity Grinding
{U}{U}{U} — Sorcery — rare
Chroma — Reveal the top ten cards of your library. For each blue mana symbol in the mana costs of the revealed cards, target opponent mills a card. Then put the cards you revealed this way on the bottom of your library in any order.

## Tempest Harvester
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
When this creature enters, you get {E}{E} (two energy counters).
{T}, Pay {E}: Draw a card, then discard a card.

## Screeching Soulbreaker
{2}{B} — Creature — Siren Bard — 1/4 — common
Flying
Whenever this creature attacks, it deals 1 damage to each opponent and you gain 1 life.

## Demolition Stomper
{6} — Artifact — Vehicle — 10/7 — uncommon
This Vehicle can't be blocked by creatures with power 2 or less.
Crew 5 (Tap any number of creatures you control with total power 5 or more: This Vehicle becomes an artifact creature until end of turn.)

## Brace for Impact
{4}{W} — Instant — uncommon
Prevent all damage that would be dealt to target multicolored creature this turn. For each 1 damage prevented this way, put a +1/+1 counter on that creature.

## Become Immense
{5}{G} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Target creature gets +6/+6 until end of turn.

## Besotted Knight // Betroth the Beast
{3}{W} // {W} — Creature — Human Knight // Sorcery — Adventure — 3/3 — common
// Create a Royal Role token attached to target creature you control. (Enchanted creature gets +1/+1 and has ward {1}.)

## Caldera Pyremaw
{3}{R}{R} — Creature — Dragon — 3/3 — rare
Flying
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. Then this creature deals damage equal to its power to target opponent.

## Hostile Realm
{2}{R} — Enchantment — Aura — common
Enchant land
Enchanted land has "{T}: Target creature can't block this turn."

## Ultron, Machine Overlord
{5} — Legendary Artifact Creature — Robot Villain — 4/4 — rare
Flying
Other Robots and Constructs you control get +2/+2.

## Constricting Tendrils
{U} — Instant — common
Target creature gets -3/-0 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Death Cloud
{X}{B}{B}{B} — Sorcery — rare
Each player loses X life, discards X cards, sacrifices X creatures of their choice, then sacrifices X lands of their choice.

## Hungry Ridgewolf
{1}{R} — Creature — Wolf — 2/2 — common
As long as you control another Wolf or Werewolf, this creature gets +1/+0 and has trample.

## Visage Bandit
{3}{U} — Creature — Shapeshifter Rogue — 2/2 — uncommon
You may have this creature enter as a copy of a creature you control, except it's a Shapeshifter Rogue in addition to its other types.
Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Elemental Summoning
{3}{U/R}{U/R} — Sorcery — Lesson — common
Create a 4/4 blue and red Elemental creature token.

## Gloryscale Viashino
{1}{R}{G}{W} — Creature — Lizard Soldier — 3/3 — uncommon
Whenever you cast a multicolored spell, this creature gets +3/+3 until end of turn.

## Threats Around Every Corner
{3}{G} — Enchantment — uncommon
When this enchantment enters, manifest dread.
Whenever a face-down permanent you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Ethersworn Adjudicator
{4}{U} — Artifact Creature — Vedalken Knight — 4/4 — mythic
Flying
{1}{W}{B}, {T}: Destroy target creature or enchantment.
{2}{U}: Untap this creature.

## Griffin Guide
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying.
When enchanted creature dies, create a 2/2 white Griffin creature token with flying.

## Falkenrath Celebrants
{4}{R} — Creature — Vampire — 4/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Soul Link
{1}{W}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals damage, you gain that much life.
Whenever enchanted creature is dealt damage, you gain that much life.

## Chandra's Embercat
{1}{R} — Creature — Elemental Cat — 2/2 — common
{T}: Add {R}. Spend this mana only to cast an Elemental spell or a Chandra planeswalker spell.

## Skygames
{1}{U} — Enchantment — Aura — common
Enchant land
Enchanted land has "{T}: Target creature gains flying until end of turn. Activate only as a sorcery."

## Enshrouding Mist
{W} — Instant — common
Target creature gets +1/+1 until end of turn. Prevent all damage that would be dealt to it this turn. If it's renowned, untap it.

## Splitting Slime
{3}{G}{G} — Creature — Ooze — 3/3 — rare
{4}{G}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, create a token that's a copy of this creature. (The token has no counters and isn't monstrous.)

## Marker Beetles
{1}{G}{G} — Creature — Insect — 2/3 — common
When this creature dies, target creature gets +1/+1 until end of turn.
{2}, Sacrifice this creature: Draw a card.

## Geyser Glider
{3}{R}{R} — Creature — Elemental Beast — 4/4 — uncommon
Landfall — Whenever a land you control enters, this creature gains flying until end of turn.

## Kaalia of the Vast
{1}{R}{W}{B} — Legendary Creature — Human Cleric — 2/2 — mythic
Flying
Whenever Kaalia attacks an opponent, you may put an Angel, Demon, or Dragon creature card from your hand onto the battlefield tapped and attacking that opponent.

## Aang, Airbending Master
{4}{W} — Legendary Creature — Human Avatar Ally — 4/4 — mythic
When Aang enters, airbend another target creature. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Whenever one or more creatures you control leave the battlefield without dying, you get an experience counter.
At the beginning of your upkeep, create a 1/1 white Ally creature token for each experience counter you have.

## Blossoming Bogbeast
{4}{G} — Creature — Beast — 3/3 — rare
Whenever this creature attacks, you gain 2 life. Then creatures you control gain trample and get +X/+X until end of turn, where X is the amount of life you gained this turn.

## Storm the Festival
{3}{G}{G}{G} — Sorcery — rare
Look at the top five cards of your library. You may put up to two permanent cards with mana value 5 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.
Flashback {7}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Invasion of Vryn // Overloaded Mage-Ring
{3}{U} — Battle — Siege // Artifact — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, draw three cards, then discard a card. // {1}, {T}, Sacrifice this artifact: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Molten Frame
{1}{R} — Instant — common
Destroy target artifact creature.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Formless Genesis
{2}{G} — Kindred Sorcery — Shapeshifter — rare
Changeling (This card is every creature type.)
Create an X/X colorless Shapeshifter creature token with changeling and deathtouch, where X is the number of land cards in your graveyard.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Aggravated Assault
{2}{R} — Enchantment — rare
{3}{R}{R}: Untap all creatures you control. After this main phase, there is an additional combat phase followed by an additional main phase. Activate only as a sorcery.

## Emperor Crocodile
{3}{G} — Creature — Crocodile — 5/5 — common
When you control no other creatures, sacrifice this creature.

## Paragon of the Amesha
{2}{W} — Creature — Human Knight — 2/2 — uncommon
First strike
{W}{U}{B}{R}{G}: Until end of turn, this creature becomes an Angel, gets +3/+3, and gains flying and lifelink.

## Splash Lasher
{3}{U} — Creature — Frog Wizard — 3/3 — uncommon
Offspring {1}{U} (You may pay an additional {1}{U} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, tap up to one target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Emerald Charm
{G} — Instant — common
Choose one —
• Untap target permanent.
• Destroy target non-Aura enchantment.
• Target creature loses flying until end of turn.

## Cephalid Retainer
{2}{U}{U} — Creature — Octopus — 2/3 — rare
{U}{U}: Tap target creature without flying.

## Talon Sliver
{1}{W} — Creature — Sliver — 1/1 — common
All Sliver creatures have first strike.

## Heirloom Blade
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+1.
Whenever equipped creature dies, you may reveal cards from the top of your library until you reveal a creature card that shares a creature type with it. Put that card into your hand and the rest on the bottom of your library in a random order.
Equip {1}

## Sigarda's Splendor
{2}{W}{W} — Enchantment — rare
As this enchantment enters, note your life total.
At the beginning of your upkeep, draw a card if your life total is greater than or equal to the last noted life total for this enchantment. Then note your life total.
Whenever you cast a white spell, you gain 1 life.

## Joraga Warcaller
{G} — Creature — Elf Warrior — 1/1 — rare
Multikicker {1}{G} (You may pay an additional {1}{G} any number of times as you cast this spell.)
This creature enters with a +1/+1 counter on it for each time it was kicked.
Other Elf creatures you control get +1/+1 for each +1/+1 counter on this creature.

## Ruthless Cullblade
{1}{B} — Creature — Vampire Warrior — 2/1 — common
This creature gets +2/+1 as long as an opponent has 10 or less life.

## Eerie Ultimatum
{W}{W}{B}{B}{B}{G}{G} — Sorcery — rare
Return any number of permanent cards with different names from your graveyard to the battlefield.

## Wall of Faith
{3}{W} — Creature — Wall — 0/5 — common
Defender (This creature can't attack.)
{W}: This creature gets +0/+1 until end of turn.

## Voidforged Titan
{4}{B} — Artifact Creature — Robot Warrior — 5/4 — uncommon
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, you draw a card and lose 1 life.

## Cloudgoat Ranger
{3}{W}{W} — Creature — Giant Warrior Ranger — 3/3 — uncommon
When this creature enters, create three 1/1 white Kithkin Soldier creature tokens.
Tap three untapped Kithkin you control: This creature gets +2/+0 and gains flying until end of turn.

## Trenchpost
(no cost) — Land — Locus — rare
{T}: Add {C}.
{3}, {T}: Target player mills a card for each Locus you control.

## Unstable Experiment
{1}{U} — Instant — common
Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Argothian Enchantress
{1}{G} — Creature — Human Druid — 0/1 — mythic
Shroud (This creature can't be the target of spells or abilities.)
Whenever you cast an enchantment spell, draw a card.

## Vulcan Mind-Meld
{U} — Sorcery — uncommon
Target opponent looks at the top card of your library, then exiles it face down. You look at the top two cards of their library, then exile them face down. For each card exiled this way, the player who exiled it may play it for as long as it remains exiled. Mana of any type can be spent to cast spells this way.

## Surging Dementia
{1}{B} — Sorcery — common
Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)
Target player discards a card.

## Drag the Canal
{U}{B} — Instant — rare
Create a 2/2 white and blue Detective creature token. If a creature died this turn, you gain 2 life, surveil 2, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Gomazoa
{2}{U} — Creature — Jellyfish — 0/3 — uncommon
Defender, flying
{T}: Put this creature and each creature it's blocking on top of their owners' libraries, then those players shuffle.

## Agent of Shauku
{1}{B} — Creature — Human Mercenary — 1/1 — common
{1}{B}, Sacrifice a land: Target creature gets +2/+0 until end of turn.

## Serene Steward
{1}{W} — Creature — Human Cleric Ally — 2/2 — uncommon
Whenever you gain life, you may pay {W}. If you do, put a +1/+1 counter on target creature.

## Overwhelmed Apprentice
{U} — Creature — Human Wizard — 1/2 — uncommon
When this creature enters, each opponent mills two cards. Then you scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Anax, Hardened in the Forge
{1}{R}{R} — Legendary Enchantment Creature — Demigod — */3 — uncommon
Anax's power is equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)
Whenever Anax or another nontoken creature you control dies, create a 1/1 red Satyr creature token with "This token can't block." If the creature had power 4 or greater, create two of those tokens instead.

## Don't Blink
{1}{U} — Instant — uncommon
Until end of turn, if one or more creatures would enter from exile or after being cast from exile, their owners shuffle them into their libraries instead.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Citanul Hierophants
{3}{G} — Creature — Human Druid — 3/2 — rare
Creatures you control have "{T}: Add {G}."

## Fandaniel, Telophoroi Ascian
{4}{B} — Legendary Creature — Elder Wizard — 4/5 — rare
Whenever you cast an instant or sorcery spell, surveil 1.
At the beginning of your end step, each opponent may sacrifice a nontoken creature of their choice. Each opponent who doesn't loses 2 life for each instant and sorcery card in your graveyard.

## Sanctum of Tranquil Light
{W} — Legendary Enchantment — Shrine — uncommon
{5}{W}: Tap target creature. This ability costs {1} less to activate for each Shrine you control.

## Hieroglyphic Illumination
{3}{U} — Instant — common
Draw two cards.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Ghostly Pilferer
{1}{U} — Creature — Spirit Rogue — 2/1 — rare
Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card.
Whenever an opponent casts a spell from anywhere other than their hand, draw a card.
Discard a card: This creature can't be blocked this turn.

## Elite Arrester
{W} — Creature — Human Soldier — 0/3 — common
{1}{U}, {T}: Tap target creature.

## Mana Vapors
{1}{U} — Sorcery — uncommon
Lands target player controls don't untap during their next untap step.

## Unwelcome Sprite
{1}{U} — Creature — Faerie Rogue — 2/1 — uncommon
Flying
Whenever you cast a spell during an opponent's turn, surveil 2. (Look at the top two cards of your library. You may put any number of them into your graveyard and the rest on top of your library in any order.)

## Swift Response
{1}{W} — Instant — common
Destroy target tapped creature.

## Safewright Quest
{G/W} — Sorcery — common
Search your library for a Forest or Plains card, reveal it, put it into your hand, then shuffle.

## Ramirez DePietro, Pillager
{2}{U}{B} — Legendary Creature — Human Pirate — 4/3 — uncommon
When Ramirez DePietro enters, you lose 2 life and create two Treasure tokens.
Whenever one or more Pirates you control deal combat damage to a player, exile the top card of that player's library. You may cast that card for as long as it remains exiled.

## Bind the Monster
{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature. It deals damage to you equal to its power.
Enchanted creature doesn't untap during its controller's untap step.

## Incarnation Technique
{4}{B} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it.)
Mill five cards, then return a creature card from your graveyard to the battlefield.

## Focus the Mind
{4}{U} — Instant — common
This spell costs {2} less to cast if you've cast another spell this turn.
Draw three cards, then discard a card.

## Electro's Bolt
{2}{R} — Sorcery — common
Electro's Bolt deals 4 damage to target creature.
Mayhem {1}{R} (You may cast this card from your graveyard for {1}{R} if you discarded it this turn. Timing rules still apply.)

## Meeting of the Five
{3}{W}{U}{B}{R}{G} — Sorcery — mythic
Exile the top ten cards of your library. You may cast spells with exactly three colors from among them this turn. Add {W}{W}{U}{U}{B}{B}{R}{R}{G}{G}. Spend this mana only to cast spells with exactly three colors.

## Namor, Atlantean King
{1}{W}{U} — Legendary Creature — Mutant Merfolk Noble — 2/2 — rare
Flying
Whenever you cast a noncreature spell, create a 1/1 blue Merfolk creature token.
Whenever Namor attacks a player who has more life than you, other creatures you control attacking that player get +2/+0 until end of turn.

## Wort, the Raidmother
{4}{R/G}{R/G} — Legendary Creature — Goblin Shaman — 3/3 — rare
When Wort enters, create two 1/1 red and green Goblin Warrior creature tokens.
Each red or green instant or sorcery spell you cast has conspire. (As you cast the spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy.)

## Jan Jansen, Chaos Crafter
{R}{W}{B} — Legendary Creature — Gnome Artificer — 3/3 — rare
Haste
{T}, Sacrifice an artifact creature: Create two Treasure tokens.
{T}, Sacrifice a noncreature artifact: Create two 1/1 colorless Construct artifact creature tokens.

## Haruspex
{3}{G} — Creature — Tyranid — 2/2 — rare
Rapacious Hunger — Whenever another creature dies, put a +1/+1 counter on this creature.
Devouring Monster — {T}, Remove X +1/+1 counters from this creature: Add X mana of any one color.

## Staggershock
{2}{R} — Instant — uncommon
Staggershock deals 2 damage to any target.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Snarespinner
{1}{G} — Creature — Spider — 1/3 — common
Reach
Whenever this creature blocks a creature with flying, this creature gets +2/+0 until end of turn.

## Face Yourself
{5}{R}{R} — Sorcery — rare
For each creature target player controls, create a token that's a copy of that creature, except it has haste and "At the beginning of the end step, if you don't control a planeswalker, sacrifice this token."

## Rampaging Ferocidon
{2}{R} — Creature — Dinosaur — 3/3 — rare
Menace
Players can't gain life.
Whenever another creature enters, this creature deals 1 damage to that creature's controller.

## Invasion of Muraganda // Primordial Plasm
{4}{G} — Battle — Siege // Creature — Ooze — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, put a +1/+1 counter on target creature you control. Then that creature fights up to one target creature you don't control. // At the beginning of combat on your turn, another target creature gets +2/+2 and loses all abilities until end of turn.

## Deathmark
{B} — Sorcery — uncommon
Destroy target green or white creature.

## Essence Harvest
{2}{B} — Sorcery — common
Target player loses X life and you gain X life, where X is the greatest power among creatures you control.

## Serra the Benevolent
{2}{W}{W} — Legendary Planeswalker — Serra — mythic
+2: Creatures you control with flying get +1/+1 until end of turn.
−3: Create a 4/4 white Angel creature token with flying and vigilance.
−6: You get an emblem with "If you control a creature, damage that would reduce your life total to less than 1 reduces it to 1 instead."

## Molten Exhale
{1}{R} — Sorcery — common
You may cast this spell as though it had flash if you behold a Dragon as an additional cost to cast it. (To behold a Dragon, choose a Dragon you control or reveal a Dragon card from your hand.)
Molten Exhale deals 4 damage to target creature or planeswalker.

## Ardenvale Tactician // Dizzying Swoop
{1}{W}{W} // {1}{W} — Creature — Human Knight // Instant — Adventure — 2/3 — common
Flying // Tap up to two target creatures. (Then exile this card. You may cast the creature later from exile.)

## Dimir Informant
{2}{U} — Creature — Human Rogue — 1/4 — common
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Midnight Mayhem
{2}{R}{W} — Sorcery — uncommon
Create three 1/1 red Gremlin creature tokens. Gremlins you control gain menace, lifelink, and haste until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Vastlands Scavenger // Bind to Life
{1}{G}{G} // {4}{G} — Creature — Bear Druid // Instant — 4/4 — rare
Deathtouch
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill seven cards. Then put a creature card from among them onto the battlefield.

## Life // Death
{G} // {1}{B} — Sorcery // Sorcery — uncommon
All lands you control become 1/1 creatures until end of turn. They're still lands. // Return target creature card from your graveyard to the battlefield. You lose life equal to its mana value.

## Ray Fillet, Wave Warrior
{2}{U} — Legendary Creature — Fish Mutant — 0/2 — rare
Flying
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever a creature you control with a counter on it deals combat damage to a player, draw a card.

## Vodalian Serpent
{3}{U} — Creature — Serpent — 2/2 — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
This creature can't attack unless defending player controls an Island.
If this creature was kicked, it enters with four +1/+1 counters on it.

## High Sentinels of Arashin
{3}{W} — Creature — Bird Soldier — 3/4 — rare
Flying
This creature gets +1/+1 for each other creature you control with a +1/+1 counter on it.
{3}{W}: Put a +1/+1 counter on target creature.

## Sage's Row Savant
{1}{U} — Creature — Vedalken Wizard — 2/1 — common
When this creature enters, scry 2.

## Phyrexian Soulgorger
{3} — Snow Artifact Creature — Phyrexian Construct — 8/8 — rare
Cumulative upkeep—Sacrifice a creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Ovika, Enigma Goliath
{5}{U}{R} — Legendary Creature — Phyrexian Nightmare — 6/6 — rare
Flying
Ward—{3}, Pay 3 life.
Whenever you cast a noncreature spell, create X 1/1 red Phyrexian Goblin creature tokens, where X is the mana value of that spell. They gain haste until end of turn.

## Agoraphobia
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -5/-0.
{2}{U}: Return this Aura to its owner's hand.

## Cloudspire Captain
{2}{W} — Creature — Human Pilot — 2/3 — uncommon
Mounts and Vehicles you control get +1/+1.
This creature saddles Mounts and crews Vehicles as though its power were 2 greater.

## Gatherer of Graces
{1}{G} — Creature — Human Druid — 1/2 — uncommon
This creature gets +1/+1 for each Aura attached to it.
Sacrifice an Aura: Regenerate this creature.

## Psychic Corrosion
{2}{U} — Enchantment — uncommon
Whenever you draw a card, each opponent mills two cards.

## Angelic Sleuth
{2}{W} — Creature — Angel Advisor — 2/3 — rare
Flying
Whenever another permanent you control leaves the battlefield, if it had counters on it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Goblin Vandal
{R} — Creature — Goblin Rogue — 1/1 — common
Whenever this creature attacks and isn't blocked, you may pay {R}. If you do, destroy target artifact defending player controls and this creature assigns no combat damage this turn.

## Leyline Axe
{4} — Artifact — Equipment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Equipped creature gets +1/+1 and has double strike and trample.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Liliana's Shade
{2}{B}{B} — Creature — Shade — 1/1 — common
When this creature enters, you may search your library for a Swamp card, reveal it, put it into your hand, then shuffle.
{B}: This creature gets +1/+1 until end of turn.

## Arco-Flagellant
{2}{B} — Creature — Human — 3/1 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
This creature can't block.
Endurant — Pay 3 life: This creature gains indestructible until end of turn.

## Environmental Sciences
{2} — Sorcery — Lesson — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You gain 2 life.

## Topplegeist
{W} — Creature — Spirit — 1/1 — uncommon
Flying
When this creature enters, tap target creature an opponent controls.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, tap target creature that player controls.

## Wall of Stolen Identity
{3}{U} — Creature — Shapeshifter Wall — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it's a Wall in addition to its other types and has defender. When you do, tap the copied creature and it doesn't untap during its controller's untap step for as long as you control this creature.

## Hagra Mauling // Hagra Broodpit
{2}{B}{B} — Instant // Land — rare
This spell costs {1} less to cast if an opponent controls no basic lands.
Destroy target creature. // This land enters tapped.
{T}: Add {B}.

## Steely Resolve
{1}{G} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures of the chosen type have shroud. (They can't be the targets of spells or abilities.)

## Brambleguard Captain
{3}{R} — Creature — Mouse Soldier — 2/3 — uncommon
At the beginning of combat on your turn, target creature you control gets +X/+0 until end of turn, where X is this creature's power.

## Voice of the Blessed
{W}{W} — Creature — Spirit Cleric — 2/2 — rare
Whenever you gain life, put a +1/+1 counter on this creature.
As long as this creature has four or more +1/+1 counters on it, it has flying and vigilance.
As long as this creature has ten or more +1/+1 counters on it, it has indestructible.

## Loyal Sentry
{W} — Creature — Human Soldier — 1/1 — common
When this creature blocks a creature, destroy that creature and this creature.

## Vela the Night-Clad
{4}{U}{B} — Legendary Creature — Human Wizard — 4/4 — mythic
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Other creatures you control have intimidate.
Whenever Vela or another creature you control leaves the battlefield, each opponent loses 1 life.

## Lost in the Mist
{3}{U}{U} — Instant — common
Counter target spell. Return target permanent to its owner's hand.

## Marut
{8} — Artifact Creature — Construct — 7/7 — common
Trample
When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Memorial to Genius
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U}.
{4}{U}, {T}, Sacrifice this land: Draw two cards.

## Soul Bleed
{2}{B} — Enchantment — Aura — common
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player loses 1 life.

## Noble Vestige
{2}{W} — Creature — Spirit — 1/2 — common
Flying
{T}: Prevent the next 1 damage that would be dealt to target player or planeswalker this turn.

## Hawkeye, Trick Shot
{3}{R} — Legendary Creature — Human Archer Hero — 3/4 — rare
Reach, first strike
Whenever Hawkeye or another Hero you control enters, it deals damage equal to the number of Heroes you control to any target.

## Sephiroth's Intervention
{3}{B} — Instant — common
Destroy target creature. You gain 2 life.

## Blazing Salvo
{R} — Instant — common
Blazing Salvo deals 3 damage to target creature unless that creature's controller has Blazing Salvo deal 5 damage to them.

## Heated Debate
{2}{R} — Instant — common
This spell can't be countered. (This includes by the ward ability.)
Heated Debate deals 4 damage to target creature or planeswalker.

## Mindblade Render
{1}{B} — Creature — Azra Warrior — 1/3 — rare
Whenever your opponents are dealt combat damage, if any of that damage was dealt by a Warrior, you draw a card and you lose 1 life.

## Soulblade Corrupter
{4}{B} — Creature — Human Warrior — 3/3 — uncommon
Partner with Soulblade Renewer (When this creature enters, target player may put Soulblade Renewer into their hand from their library, then shuffle.)
Deathtouch
Whenever a creature with a +1/+1 counter on it attacks one of your opponents, that creature gains deathtouch until end of turn.

## Rhox Pummeler
{5}{G} — Creature — Rhino Soldier — 6/3 — common
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
This creature has trample as long as it has a shield counter on it.

## Verdant Outrider
{2}{G} — Creature — Human Knight — 4/2 — common
{1}{G}: This creature can't be blocked by creatures with power 2 or less this turn.

## Skulking Killer
{3}{B} — Creature — Vampire Assassin — 4/2 — uncommon
When this creature enters, target creature an opponent controls gets -2/-2 until end of turn if that opponent controls no other creatures.

## Shaper Parasite
{1}{U}{U} — Creature — Illusion — 2/3 — uncommon
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gets +2/-2 or -2/+2 until end of turn.

## Lurking Roper
{2}{G} — Creature — Horror — 4/5 — uncommon
This creature doesn't untap during your untap step.
Whenever you gain life, untap this creature.

## Moonlight Geist
{2}{W} — Creature — Spirit — 2/1 — common
Flying
{3}{W}: Prevent all combat damage that would be dealt to and dealt by this creature this turn.

## Burning Vengeance
{2}{R} — Enchantment — uncommon
Whenever you cast a spell from your graveyard, this enchantment deals 2 damage to any target.

## Dark Heart of the Wood
{B}{G} — Enchantment — uncommon
Sacrifice a Forest: You gain 3 life.

## Descendant of Masumaro
{2}{G} — Creature — Human Monk — 1/1 — uncommon
At the beginning of your upkeep, put a +1/+1 counter on this creature for each card in your hand, then remove a +1/+1 counter from this creature for each card in target opponent's hand.

## Pentarch Ward
{2}{W} — Enchantment — Aura — common
Enchant creature
As this Aura enters, choose a color.
When this Aura enters, draw a card.
Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.

## Spiteful Visions
{2}{B/R}{B/R} — Enchantment — rare
At the beginning of each player's draw step, that player draws an additional card.
Whenever a player draws a card, this enchantment deals 1 damage to that player.

## Rootwater Diver
{U} — Creature — Merfolk — 1/1 — uncommon
{T}, Sacrifice this creature: Return target artifact card from your graveyard to your hand.

## Wingrattle Scarecrow
{3} — Artifact Creature — Scarecrow — 2/2 — common
This creature has flying as long as you control a blue creature.
This creature has persist as long as you control a black creature. (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Vampirism
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card at the beginning of the next turn's upkeep.
Enchanted creature gets +1/+1 for each other creature you control.
Other creatures you control get -1/-1.

## Detained by Legionnaires
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.

## Eccentric Farmer
{2}{G} — Creature — Human Peasant — 2/3 — common
When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

## Hired Torturer
{2}{B} — Creature — Human Rogue — 2/3 — common
Defender
{3}{B}, {T}: Target opponent loses 2 life, then reveals a card at random from their hand.

## Silverwing Squadron
{5}{W} — Creature — Human Knight — */* — rare
Flying, vigilance
Silverwing Squadron's power and toughness are each equal to the number of creatures you control.
Whenever this creature attacks, create a number of 2/2 white Knight creature tokens with vigilance equal to the number of opponents you have.

## Begin the Invasion
{X}{W}{U}{B}{R}{G} — Sorcery — mythic
Search your library for up to X battle cards with different names, put them onto the battlefield, then shuffle.

## Silk, Web Weaver
{2}{G}{W} — Legendary Creature — Spider Human Hero — 3/5 — rare
Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
Whenever you cast a creature spell, create a 1/1 green and white Human Citizen creature token.
{3}{G}{W}: Creatures you control get +2/+2 and gain vigilance until end of turn.

## Eladamri, Lord of Leaves
{G}{G} — Legendary Creature — Elf Warrior — 2/2 — rare
Other Elf creatures have forestwalk. (They can't be blocked as long as defending player controls a Forest.)
Other Elves have shroud. (They can't be the targets of spells or abilities.)

## Filthy Cur
{1}{B} — Creature — Dog — 2/2 — common
Whenever this creature is dealt damage, you lose that much life.

## Hei Bai, Forest Guardian
{3}{G} — Legendary Creature — Bear Spirit — 4/4 — mythic
When Hei Bai enters, reveal cards from the top of your library until you reveal a Shrine card. You may put that card onto the battlefield. Then shuffle.
{W}{U}{B}{R}{G}, {T}: For each legendary enchantment you control, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."

## Serpent of the Endless Sea
{4}{U} — Creature — Serpent — */* — common
Serpent of the Endless Sea's power and toughness are each equal to the number of Islands you control.
This creature can't attack unless defending player controls an Island.

## Erdwal Ripper
{1}{R}{R} — Creature — Vampire — 2/1 — common
Haste
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Selective Memory
{3}{U} — Sorcery — rare
Search your library for any number of nonland cards, exile them, then shuffle.

## Glimmervoid
(no cost) — Land — rare
At the beginning of the end step, if you control no artifacts, sacrifice this land.
{T}: Add one mana of any color.

## Planar Void
{B} — Enchantment — uncommon
Whenever another card is put into a graveyard from anywhere, exile that card.

## Urianger Augurelt
{W}{U} — Legendary Creature — Elf Advisor — 1/3 — rare
Whenever you play a land from exile or cast a spell from exile, you gain 2 life.
Draw Arcanum — {T}: Look at the top card of your library. You may exile it face down.
Play Arcanum — {T}: Until end of turn, you may play cards exiled with Urianger Augurelt. Spells you cast this way cost {2} less to cast.

## Sundering Vitae
{2}{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target artifact or enchantment.

## Scapegoat
{W} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Return any number of target creatures you control to their owner's hand.

## Kavu Glider
{2}{R} — Creature — Kavu — 2/1 — common
{W}: This creature gets +0/+1 until end of turn.
{U}: This creature gains flying until end of turn.

## Shambling Goblin
{B} — Creature — Zombie Goblin — 1/1 — common
When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

## Escape from Orthanc
{W} — Instant — common
Target creature gets +1/+3 and gains flying until end of turn. Untap it.

## Presence of Gond
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: Create a 1/1 green Elf Warrior creature token."

## Dancing Sword
{1}{W} — Artifact — Equipment — rare
Equipped creature gets +2/+1.
When equipped creature dies, you may have this Equipment become a 2/1 Construct artifact creature with flying and ward {1}. If you do, it isn't an Equipment.
Equip {1}

## Doomskar Titan
{4}{R}{R} — Creature — Giant Berserker — 4/4 — uncommon
When this creature enters, creatures you control get +1/+0 and gain haste until end of turn.
Foretell {4}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Lightning Mare
{R}{R} — Creature — Elemental Horse — 3/1 — uncommon
This spell can't be countered.
This creature can't be blocked by blue creatures.
{1}{R}: This creature gets +1/+0 until end of turn.

## Ashiok's Erasure
{2}{U}{U} — Enchantment — rare
Flash
When this enchantment enters, exile target spell.
Your opponents can't cast spells with the same name as the exiled card.
When this enchantment leaves the battlefield, return the exiled card to its owner's hand.

## Farmstead
{W}{W}{W} — Enchantment — Aura — rare
Enchant land
Enchanted land has "At the beginning of your upkeep, you may pay {W}{W}. If you do, you gain 1 life."

## Rakdos Riteknife
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+0 for each blood counter on this Equipment and has "{T}, Sacrifice a creature: Put a blood counter on Rakdos Riteknife."
{B}{R}, Sacrifice this Equipment: Target player sacrifices a permanent of their choice for each blood counter on this Equipment.
Equip {2}

## Heroic Defiance
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3 unless it shares a color with the most common color among all permanents or a color tied for most common.

## Destiny Spinner
{1}{G} — Enchantment Creature — Human — 2/3 — uncommon
Creature and enchantment spells you control can't be countered.
{3}{G}: Target land you control becomes an X/X Elemental creature with trample and haste until end of turn, where X is the number of enchantments you control. It's still a land.

## Splendid Agony
{2}{B} — Instant — common
Distribute two -1/-1 counters among one or two target creatures.

## Lazav, Wearer of Faces
{U}{B} — Legendary Creature — Shapeshifter Detective — 2/3 — rare
Whenever Lazav attacks, exile target card from a graveyard, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, you may have Lazav become a copy of a creature card exiled with it until end of turn.

## Antagonize
{1}{R} — Instant — common
Target creature gets +4/+3 until end of turn.

## Wildsize
{2}{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn.
Draw a card.

## Unfriendly Fire
{4}{R} — Instant — common
Unfriendly Fire deals 4 damage to any target.

## Jaya's Phoenix
{4}{R} — Creature — Phoenix — 3/3 — rare
Flying, haste
Whenever this creature deals combat damage to a player or planeswalker, copy the next loyalty ability you activate this turn when you activate it. You may choose new targets for the copy.
Whenever you cast a planeswalker spell, you may return this card from your graveyard to the battlefield.

## Infernal Reckoning
{B} — Instant — rare
Exile target colorless creature. You gain life equal to its power.

## Stunning Shot
{1}{W} — Sorcery — uncommon
Put two +1/+1 counters on up to one target creature you control. Tap up to one target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Rapid Fire
{3}{W} — Instant — rare
Cast this spell only before blockers are declared.
Target creature gains first strike until end of turn. If it doesn't have rampage, that creature gains rampage 2 until end of turn. (Whenever the creature becomes blocked, it gets +2/+2 until end of turn for each creature blocking it beyond the first.)

## Gravblade Heavy
{3}{B} — Creature — Human Soldier — 3/4 — common
As long as you control an artifact, this creature gets +1/+0 and has deathtouch.

## Channel
{G}{G} — Sorcery — mythic
Until end of turn, any time you could activate a mana ability, you may pay 1 life. If you do, add {C}.

## Midnight Mangler
{1}{U} — Artifact — Vehicle — 3/3 — common
During turns other than yours, this Vehicle is an artifact creature.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Knockout Maneuver
{2}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control, then it deals damage equal to its power to target creature an opponent controls.

## Aesthir Glider
{3} — Artifact Creature — Bird Construct — 2/1 — common
Flying
This creature can't block.

## Alchemist's Gambit
{1}{R}{R} — Sorcery — rare
Cleave {4}{U}{U}{R} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Take an extra turn after this one. During that turn, damage can't be prevented. [At the beginning of that turn's end step, you lose the game.]
Exile Alchemist's Gambit.

## Eidolon of Countless Battles
{1}{W}{W} — Enchantment Creature — Spirit — 0/0 — rare
Bestow {2}{W}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature and enchanted creature each get +1/+1 for each creature you control and +1/+1 for each Aura you control.

## Mindleech Ghoul
{1}{B} — Creature — Zombie — 2/2 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, each opponent exiles a card from their hand.

## Winter's Grasp
{1}{G}{G} — Sorcery — uncommon
Destroy target land.

## Serra's Boon
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+2 as long as it's white. Otherwise, it gets -2/-1.

## River Serpent
{5}{U} — Creature — Serpent — 5/5 — common
This creature can't attack unless there are five or more cards in your graveyard.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Artificial Evolution
{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one creature type with another. The new creature type can't be Wall. (This effect lasts indefinitely.)

## Boggart Mob
{3}{B} — Creature — Goblin Warrior — 5/5 — rare
Champion a Goblin (When this enters, sacrifice it unless you exile another Goblin you control. When this leaves the battlefield, that card returns to the battlefield.)
Whenever a Goblin you control deals combat damage to a player, you may create a 1/1 black Goblin Rogue creature token.

## Lightning Surge
{3}{R}{R} — Sorcery — rare
Lightning Surge deals 4 damage to any target.
Threshold — If there are seven or more cards in your graveyard, instead Lightning Surge deals 6 damage to that permanent or player and the damage can't be prevented.
Flashback {5}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Aang's Defense
{W} — Instant — common
Target blocking creature you control gets +2/+2 until end of turn.
Draw a card.

## Masked Bandits
{3}{B}{R}{G} — Creature — Raccoon Rogue — 5/5 — common
Vigilance
Menace (This creature can't be blocked except by two or more creatures.)
{2}, Exile this card from your hand: Target land gains "{T}: Add {B}, {R}, or {G}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Sage's Row Denizen
{2}{U} — Creature — Vedalken Wizard — 2/3 — common
Whenever another blue creature you control enters, target player mills two cards.

## Utvara Hellkite
{6}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying
Whenever a Dragon you control attacks, create a 6/6 red Dragon creature token with flying.

## Gargoyle Sentinel
{3} — Artifact Creature — Gargoyle — 3/3 — uncommon
Defender (This creature can't attack.)
{3}: Until end of turn, this creature loses defender and gains flying.

## Haven of the Spirit Dragon
(no cost) — Land — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast a Dragon creature spell.
{2}, {T}, Sacrifice this land: Return target Dragon creature card or Ugin planeswalker card from your graveyard to your hand.

## Darksteel Colossus
{11} — Artifact Creature — Golem — 11/11 — mythic
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Indestructible (Damage and effects that say "destroy" don't destroy this creature.)
If Darksteel Colossus would be put into a graveyard from anywhere, reveal Darksteel Colossus and shuffle it into its owner's library instead.

## Dermotaxi
{2} — Artifact — Vehicle — 0/0 — rare
Imprint — As this Vehicle enters, exile a creature card from a graveyard.
Tap two untapped creatures you control: Until end of turn, this Vehicle becomes a copy of the exiled card, except it's a Vehicle artifact in addition to its other types.

## Dreadhound
{4}{B}{B} — Creature — Demon Dog — 6/6 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

## Scatter Ray
{1}{U} — Instant — common
Counter target artifact or creature spell unless its controller pays {4}.

## D-7 Battle Cruiser
{1}{R} — Artifact — Spacecraft — 3/3 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
3+ | At the beginning of combat on your turn, create a 2/1 red Klingon Warrior creature token with haste. Sacrifice it at the beginning of the next end step.
8+ | Flying

## Razaketh, the Foulblooded
{5}{B}{B}{B} — Legendary Creature — Demon — 8/8 — mythic
Flying, trample
Pay 2 life, Sacrifice another creature: Search your library for a card, put that card into your hand, then shuffle.

## Fleeting Image
{2}{U} — Creature — Illusion — 2/1 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
{1}{U}: Return this creature to its owner's hand.

## Mind Rot
{2}{B} — Sorcery — common
Target player discards two cards.

## Ultron, Unlimited
{1}{U}{B} — Legendary Artifact Creature — Robot Villain — 2/2 — rare
Flying
Whenever Ultron attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Whenever a creature you control connives, you may pay {1}. If you do, create a 2/2 colorless Robot Villain artifact creature token.

## Gnawing Vermin
{B} — Creature — Rat — 1/1 — uncommon
When this creature enters, target player mills two cards.
When this creature dies, target creature you don't control gets -1/-1 until end of turn.

## Rootcoil Creeper
{G}{U} — Creature — Plant Horror — 2/2 — uncommon
{T}: Add one mana of any color.
{T}: Add two mana of any one color. Spend this mana only to cast spells from your graveyard.
{G}{U}, {T}, Exile this creature: Return target card with flashback you own from exile to your hand.

## Providence
{5}{W}{W} — Sorcery — rare
You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, your life total becomes 26.
Your life total becomes 26.

## Summon: Brynhildr
{1}{R} — Enchantment Creature — Saga Knight — 2/1 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Chain — Exile the top card of your library. During any turn you put a lore counter on this Saga, you may play that card.
II, III — Gestalt Mode — When you next cast a creature spell this turn, it gains haste until end of turn.

## Tremble
{1}{R} — Sorcery — common
Each player sacrifices a land of their choice.

## Baloth Null
{4}{B}{G} — Creature — Zombie Beast — 4/5 — uncommon
When this creature enters, return up to two target creature cards from your graveyard to your hand.

## Kheru Mind-Eater
{2}{B} — Creature — Vampire — 1/3 — rare
Menace
Whenever this creature deals combat damage to a player, that player exiles a card from their hand face down.
You may look at cards exiled with this creature, and you may play lands and cast spells from among those cards.

## Inspired Inventor
{2}{W} — Creature — Human Artificer — 2/2 — common
When this creature enters, choose one —
• You get {E}{E}{E} (three energy counters).
• Put a +1/+1 counter on target creature.
• Create a 1/1 colorless Servo artifact creature token.

## Gluttonous Hellkite
{X}{X}{B}{R}{G} — Creature — Dragon — 3/3 — rare
When you cast this spell, each player sacrifices X creatures. This creature enters with two +1/+1 counters on it for each creature sacrificed this way.
Flying, trample

## Shatter the Sky
{2}{W}{W} — Sorcery — rare
Each player who controls a creature with power 4 or greater draws a card. Then destroy all creatures.

## Reckless Cohort
{1}{R} — Creature — Human Warrior Ally — 2/2 — common
This creature attacks each combat if able unless you control another Ally.

## Bond of Insight
{3}{U} — Sorcery — uncommon
Each player mills four cards. Return up to two instant and/or sorcery cards from your graveyard to your hand. Exile Bond of Insight.

## Collision // Colossus
{1}{R/G} // {R}{G} — Instant // Instant — uncommon
Collision deals 6 damage to target creature with flying. // Target creature gets +4/+2 and gains trample until end of turn.

## Glittermonger
{3}{G} — Creature — Elf Rogue — 1/4 — common
{T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Deglamer
{1}{G} — Instant — common
Choose target artifact or enchantment. Its owner shuffles it into their library.

## Momo, Rambunctious Rascal
{2}{W} — Legendary Creature — Lemur Bat Ally — 1/1 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When Momo enters, he deals 4 damage to target tapped creature an opponent controls.

## Cartouche of Zeal
{R} — Enchantment — Aura Cartouche — common
Enchant creature you control
When this Aura enters, target creature can't block this turn.
Enchanted creature gets +1/+1 and has haste. (It can attack and {T} no matter when it came under your control.)

## The Ten Rings
{8} — Legendary Artifact — mythic
Your maximum hand size is ten.
At the beginning of your end step, if you have fewer than ten cards in hand, draw cards equal to the difference.

## Rhys the Redeemed
{G/W} — Legendary Creature — Elf Warrior — 1/1 — rare
{2}{G/W}, {T}: Create a 1/1 green and white Elf Warrior creature token.
{4}{G/W}{G/W}, {T}: For each creature token you control, create a token that's a copy of that creature.

## Promise of Aclazotz // Foul Rebirth
{1}{B} // {2}{B} — Enchantment // Sorcery — Adventure — rare
At the beginning of your end step, you may sacrifice a non-Demon creature. If you do, populate. (Create a token that's a copy of a creature token you control.) // Sacrifice a non-Demon creature. If you do, create a 4/3 white and black Vampire Demon creature token with flying.

## Wyll's Reversal
{2}{R} — Instant — rare
Choose target spell or ability with one or more targets. Roll a d20 and add the greatest power among creatures you control.
1—14 | You may choose new targets for that spell or ability.
15+ | You may choose new targets for that spell or ability. Then copy it. You may choose new targets for the copy.

## Madame Masque
{4}{B} — Legendary Creature — Human Villain — 3/2 — uncommon
When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Mithril Coat
{3} — Legendary Artifact — Equipment — rare
Flash
Indestructible
When Mithril Coat enters, attach it to target legendary creature you control.
Equipped creature has indestructible.
Equip {3}

## Soul Stair Expedition
{B} — Enchantment — common
Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Return up to two target creature cards from your graveyard to your hand.

## Umori, the Collector
{2}{B/G}{B/G} — Legendary Creature — Ooze — 4/5 — rare
Companion — Each nonland card in your starting deck shares a card type. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
As Umori enters, choose a card type.
Spells you cast of the chosen type cost {1} less to cast.

## Roc Egg
{2}{W} — Creature — Bird Egg — 0/3 — uncommon
Defender (This creature can't attack.)
When this creature dies, create a 3/3 white Bird creature token with flying.

## Songbird, Sonic Screamer
{1}{B} — Legendary Creature — Human Villain — 2/1 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

## Maestros Diabolist
{U}{B}{R} — Creature — Vampire Warrior — 1/4 — rare
Deathtouch, haste
Whenever this creature attacks, if you don't control a Devil token, create a tapped and attacking 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

## Hunters' Feast
{3}{G} — Sorcery — common
Any number of target players each gain 6 life.

## Banish from Edoras
{4}{W} — Sorcery — common
This spell costs {2} less to cast if it targets a tapped creature.
Exile target creature.

## Siegfried, Famed Swordsman
{3}{B} — Legendary Creature — Human Warrior Rogue — 2/2 — rare
Menace
When Siegfried enters, mill three cards. Then put X +1/+1 counters on Siegfried, where X is twice the number of creature cards in your graveyard.

## Murderous Rider // Swift End
{1}{B}{B} // {1}{B}{B} — Creature — Zombie Knight // Instant — Adventure — 2/3 — rare
Lifelink
When this creature dies, put it on the bottom of its owner's library. // Destroy target creature or planeswalker. You lose 2 life. (Then exile this card. You may cast the creature later from exile.)

## Old Hob, Alleycat Blues
{4}{R} — Legendary Creature — Cat Mutant Rebel — 4/4 — uncommon
At the beginning of combat on your turn, create a 2/2 red Mutant creature token. It gains haste until end of turn. Destroy it at the beginning of the next end step.
{1}{W}: Target attacking creature token gains indestructible until end of turn.

## Rune-Sealed Wall
{2}{U} — Artifact Creature — Wall — 0/6 — uncommon
Defender
{T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Cloudthresher
{2}{G}{G}{G}{G} — Creature — Elemental — 7/7 — rare
Flash
Reach
When this creature enters, it deals 2 damage to each creature with flying and each player.
Evoke {2}{G}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Arbor Adherent
{3}{G} — Creature — Dog Druid — 2/4 — rare
{T}: Add one mana of any color.
{T}: Add X mana of any one color, where X is the greatest toughness among other creatures you control.

## Freejam Regent
{4}{R}{R} — Creature — Cat Dragon — 4/4 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Flying
{1}{R}: This creature gets +2/+0 until end of turn.

## Lizard Blades
{1}{R} — Artifact Creature — Equipment Lizard — 1/1 — rare
Double strike
Equipped creature has double strike.
Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Secret Invasion
{1}{U}{U} — Enchantment — Aura — rare
Enchant creature you control
When this Aura enters, exile up to one target creature other than enchanted creature until this Aura leaves the battlefield. Enchanted creature becomes a copy of that creature until this Aura leaves the battlefield.
Enchanted creature has ward {2}.

## Brandywine Farmer
{2}{G} — Creature — Halfling Peasant — 1/1 — common
When this creature enters or leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Monastery Siege
{2}{U} — Enchantment — rare
As this enchantment enters, choose Khans or Dragons.
• Khans — At the beginning of your draw step, draw an additional card, then discard a card.
• Dragons — Spells your opponents cast that target you or a permanent you control cost {2} more to cast.

## Zaffai, Thunder Conductor
{2}{U}{R} — Legendary Creature — Human Shaman — 1/4 — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, scry 1. If that spell's mana value is 5 or greater, create a 4/4 blue and red Elemental creature token. If that spell's mana value is 10 or greater, Zaffai deals 10 damage to an opponent chosen at random.

## Ojer Axonil, Deepest Might // Temple of Power
{2}{R}{R} — Legendary Creature — God // Land — 4/4 — mythic
Trample
If a red source you control would deal an amount of noncombat damage less than Ojer Axonil's power to an opponent, that source deals damage equal to Ojer Axonil's power instead.
When Ojer Axonil dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Ojer Axonil, Deepest Might.)
{T}: Add {R}.
{2}{R}, {T}: Transform this land. Activate only if red sources you controlled dealt 4 or more noncombat damage this turn and only as a sorcery.

## The Three Seasons
{G}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Mill three cards.
II — Return up to two target snow permanent cards from your graveyard to your hand.
III — Choose three cards in each graveyard. Their owners shuffle those cards into their libraries.

## Bloodvial Purveyor
{2}{B}{B} — Creature — Vampire — 5/6 — rare
Flying, trample
Whenever an opponent casts a spell, that player creates a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever this creature attacks, it gets +1/+0 until end of turn for each Blood token defending player controls.

## Darling of the Masses
{2}{G}{W} — Creature — Elf Citizen — 2/4 — uncommon
Other Citizens you control get +1/+0.
Whenever this creature attacks, create a 1/1 green and white Citizen creature token.

## Combustion Technique
{1}{R} — Instant — Lesson — uncommon
Combustion Technique deals damage equal to 2 plus the number of Lesson cards in your graveyard to target creature. If that creature would die this turn, exile it instead.

## Broodheart Engine
{B}{G} — Artifact — uncommon
At the beginning of your upkeep, surveil 1.
{2}{B}{G}, {T}, Sacrifice this artifact: Return target creature or Vehicle card from your graveyard to the battlefield. Activate only as a sorcery.

## Stromkirk Noble
{R} — Creature — Vampire Noble — 1/1 — rare
This creature can't be blocked by Humans.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Seasoned Pyromancer
{1}{R}{R} — Creature — Human Shaman — 2/2 — mythic
When this creature enters, discard two cards, then draw two cards. For each nonland card discarded this way, create a 1/1 red Elemental creature token.
{3}{R}{R}, Exile this card from your graveyard: Create two 1/1 red Elemental creature tokens.

## Ancestors' Aid
{1}{R} — Instant — common
Target creature gets +2/+0 and gains first strike until end of turn.
Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Flanking Licid
{1}{R} — Summon Licid — 1/1 — rare
{R}, {T}: Flanking Licid loses this ability and becomes a creature enchantment that reads "Enchanted creature gains flanking" instead of a creature. Move Flanking Licid onto target creature. You may pay {R} to end this effect.

## Rigging Runner
{R} — Creature — Goblin Pirate — 1/1 — uncommon
First strike
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

## Hammer of Bogardan
{1}{R}{R} — Sorcery — rare
Hammer of Bogardan deals 3 damage to any target.
{2}{R}{R}{R}: Return this card from your graveyard to your hand. Activate only during your upkeep.

## Tragic Slip
{B} — Instant — common
Target creature gets -1/-1 until end of turn.
Morbid — That creature gets -13/-13 until end of turn instead if a creature died this turn.

## Embalmed Brawler
{2}{B} — Creature — Zombie — 2/2 — common
Amplify 1 (As this creature enters, put a +1/+1 counter on it for each Zombie card you reveal in your hand.)
Whenever this creature attacks or blocks, you lose 1 life for each +1/+1 counter on it.

## Ursapine
{3}{G}{G} — Creature — Beast — 3/3 — rare
{G}: Target creature gets +1/+1 until end of turn.

## Voyager Quickwelder
{2}{W} — Artifact Creature — Robot Artificer — 2/4 — common
Artifact spells you cast cost {1} less to cast.

## General Kudro of Drannith
{1}{W}{B} — Legendary Creature — Human Soldier — 3/3 — mythic
Other Humans you control get +1/+1.
Whenever General Kudro or another Human you control enters, exile target card from an opponent's graveyard.
{2}, Sacrifice two Humans: Destroy target creature with power 4 or greater.

## Yosei, the Morning Star
{4}{W}{W} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying
When Yosei dies, target player skips their next untap step. Tap up to five target permanents that player controls.

## Insatiable Skittermaw
{2}{B} — Creature — Insect Horror — 2/2 — common
Menace (This creature can't be blocked except by two or more creatures.)
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

## Mina and Denn, Wildborn
{2}{R}{G} — Legendary Creature — Elf Ally — 4/4 — rare
You may play an additional land on each of your turns.
{R}{G}, Return a land you control to its owner's hand: Target creature gains trample until end of turn.

## Veldrane of Sengir
{5}{B}{B} — Legendary Creature — Human Rogue — 5/5 — rare
{1}{B}{B}: Veldrane gets -3/-0 and gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)

## Goblin Matron
{2}{R} — Creature — Goblin — 1/1 — common
When this creature enters, you may search your library for a Goblin card, reveal that card, put it into your hand, then shuffle.

## Instrument of the Bards
{G} — Legendary Artifact — rare
At the beginning of your upkeep, you may put a harmony counter on Instrument of the Bards.
{3}{G}, {T}: Search your library for a creature card with mana value equal to the number of harmony counters on Instrument of the Bards, reveal it, and put it into your hand. If that card is legendary, create a Treasure token. Then shuffle.

## Gix, Yawgmoth Praetor
{1}{B}{B} — Legendary Creature — Phyrexian Praetor — 3/3 — mythic
Whenever a creature deals combat damage to one of your opponents, its controller may pay 1 life. If they do, they draw a card.
{4}{B}{B}{B}, Discard X cards: Exile the top X cards of target opponent's library. You may play lands and cast spells from among cards exiled this way without paying their mana costs.

## Emergency Medical Hologram
{W} — Artifact Creature — Illusion Doctor — 0/1 — common
When this creature enters, put a +1/+1 counter on target creature. You gain 1 life.

## Deathknell Berserker
{1}{B} — Creature — Elf Berserker — 2/2 — common
When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

## Valley Questcaller
{1}{W} — Creature — Rabbit Warrior — 2/3 — rare
Whenever one or more other Rabbits, Bats, Birds, and/or Mice you control enter, scry 1.
Other Rabbits, Bats, Birds, and Mice you control get +1/+1.

## Skorpekh Destroyer
{2}{B}{B} — Artifact Creature — Necron — 4/2 — uncommon
Deathtouch
Hyperphase Threshers — Whenever an artifact you control enters, this creature gains first strike until end of turn.

## Ordeal of Purphoros
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
When you sacrifice this Aura, it deals 3 damage to any target.

## Burglar Rat
{1}{B} — Creature — Rat — 1/1 — common
When this creature enters, each opponent discards a card.

## Collector Ouphe
{1}{G} — Creature — Ouphe — 2/2 — rare
Activated abilities of artifacts can't be activated.

## Thorn Elemental
{5}{G}{G} — Creature — Elemental — 7/7 — uncommon
You may have this creature assign its combat damage as though it weren't blocked.

## Master the Way
{3}{U}{R} — Sorcery — uncommon
Draw a card. Master the Way deals damage to any target equal to the number of cards in your hand.

## Netter en-Dal
{W} — Creature — Human Spellshaper — 1/1 — common
{W}, {T}, Discard a card: Target creature can't attack this turn.

## Corpse Traders
{3}{B} — Creature — Human Rogue — 3/3 — uncommon
{2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.
