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

## Fossil Find
{R/G} — Sorcery — uncommon
Return a card at random from your graveyard to your hand, then reorder your graveyard as you choose.

## Consumptive Goo
{B}{B} — Creature — Ooze — 1/1 — rare
{2}{B}{B}: Target creature gets -1/-1 until end of turn. Put a +1/+1 counter on this creature.

## Flooded Strand
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Island card, put it onto the battlefield, then shuffle.

## Tannuk, Steadfast Second
{2}{R}{R} — Legendary Creature — Kavu Pilot — 3/5 — mythic
Other creatures you control have haste.
Artifact cards and red creature cards in your hand have warp {2}{R}. (You may cast a card from your hand for its warp cost. Exile that permanent at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Hunter Sliver
{1}{R} — Creature — Sliver — 1/1 — common
All Sliver creatures have provoke. (Whenever a Sliver attacks, its controller may have target creature defending player controls untap and block it if able.)

## Susurian Voidborn
{2}{B} — Creature — Vampire Soldier — 2/2 — uncommon
Whenever this creature or another creature or artifact you control dies, target opponent loses 1 life and you gain 1 life.
Warp {B} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Thran Weaponry
{4} — Artifact — rare
Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
You may choose not to untap this artifact during your untap step.
{2}, {T}: All creatures get +2/+2 for as long as this artifact remains tapped.

## Pearl Medallion
{2} — Artifact — rare
White spells you cast cost {1} less to cast.

## Rogue's Gloves
{2} — Artifact — Equipment — uncommon
Whenever equipped creature deals combat damage to a player, you may draw a card.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Environmental Scientist
{1}{G} — Creature — Human Druid — 2/2 — uncommon
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Disrupting Scepter
{3} — Artifact — rare
{3}, {T}: Target player discards a card. Activate only during your turn.

## Release the Dogs
{3}{W} — Sorcery — uncommon
Create four 1/1 white Dog creature tokens.

## Trailblazing Historian
{1}{R} — Creature — Human Shaman — 1/3 — common
Haste
{T}: Another target creature gains haste until end of turn.

## Diary of Dreams
{2} — Artifact — Book — uncommon
Whenever you cast an instant or sorcery spell, put a page counter on this artifact.
{5}, {T}: Draw a card. This ability costs {1} less to activate for each page counter on this artifact.

## Duty-Bound Dead
{B} — Creature — Skeleton — 0/2 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{3}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Pia and Kiran Nalaar
{2}{R}{R} — Legendary Creature — Human Artificer — 2/2 — rare
When Pia and Kiran Nalaar enters, create two 1/1 colorless Thopter artifact creature tokens with flying.
{2}{R}, Sacrifice an artifact: Pia and Kiran Nalaar deals 2 damage to any target.

## Lion Vulture
{3}{B} — Creature — Cat Bird — 2/2 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on this creature and draw a card. (Damage causes loss of life.)

## Felidar Savior
{3}{W} — Creature — Cat Beast — 2/3 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, put a +1/+1 counter on each of up to two other target creatures you control.

## The Traveler
{G}{U} — Legendary Creature — Scout — */3 — uncommon
Reach, vigilance
Strange new worlds — The Traveler's power is equal to the number of differently named lands you control.

## Nomad Stadium
(no cost) — Land — uncommon
{T}: Add {W}. This land deals 1 damage to you.
Threshold — {W}, {T}, Sacrifice this land: You gain 4 life. Activate only if there are seven or more cards in your graveyard.

## Goblin Fireslinger
{R} — Creature — Goblin Warrior — 1/1 — common
{T}: This creature deals 1 damage to target player or planeswalker.

## Way of the Pyromancer
{1}{R} — Legendary Enchantment — uncommon
When Way of the Pyromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[+1]: Add {R}."

## Absorb Identity
{1}{U} — Instant — uncommon
Return target creature to its owner's hand. You may have Shapeshifters you control become copies of that creature until end of turn.

## General Ferrous Rokiric
{1}{R}{W} — Legendary Creature — Human Soldier — 3/1 — rare
Hexproof from monocolored
Whenever you cast a multicolored spell, create a 4/4 red and white Golem artifact creature token.

## Undercover Crocodelf
{4}{G}{U} — Creature — Elf Crocodile Detective — 5/5 — common
Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Into the Flood Maw
{U} — Instant — uncommon
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
Return target creature an opponent controls to its owner's hand. If the gift was promised, instead return target nonland permanent an opponent controls to its owner's hand.

## Ooze Garden
{1}{G} — Enchantment — rare
{1}{G}, Sacrifice a non-Ooze creature: Create an X/X green Ooze creature token, where X is the sacrificed creature's power. Activate only as a sorcery.

## Stomp and Howl
{2}{G} — Sorcery — uncommon
Destroy target artifact and target enchantment.

## Backslide
{1}{U} — Instant — common
Turn target creature with a morph ability face down.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Void Squall
{4}{U} — Sorcery — uncommon
Return target nonland permanent to its owner's hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Verdant Field
{2}{G} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Target creature gets +1/+1 until end of turn."

## Scythe Specter
{4}{B}{B} — Creature — Specter — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, each opponent discards a card. Each player who discarded a card with the greatest mana value among cards discarded this way loses life equal to that mana value.

## Famished Paladin
{1}{W} — Creature — Vampire Knight — 3/3 — uncommon
This creature doesn't untap during your untap step.
Whenever you gain life, untap this creature.

## Fey Steed
{2}{W}{W} — Creature — Elk — 4/4 — rare
Whenever this creature attacks, another target attacking creature you control gains indestructible until end of turn.
Whenever a creature or planeswalker you control becomes the target of a spell or ability an opponent controls, you may draw a card.

## Briarhorn
{3}{G} — Creature — Elemental — 3/3 — uncommon
Flash
When this creature enters, target creature gets +3/+3 until end of turn.
Evoke {1}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Construct a Cosmic Cube
{2}{B} — Enchantment — Plan — rare
Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace and put a plan counter on this enchantment.
When the seventh plan counter is put on this enchantment, sacrifice it. When you do, you control target opponent during their next turn. (You see all cards that player could see and make all decisions for them.)

## Cursed Ronin
{3}{B} — Creature — Human Samurai — 1/1 — common
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{B}: This creature gets +1/+1 until end of turn.

## Evil's Thrall
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. If you control a Villain with greater mana value than that creature, gain control of that creature until the end of your next turn instead. Untap that creature. It gains haste until end of turn.

## Melira, the Living Cure
{G}{W} — Legendary Creature — Human Scout — 3/3 — rare
If you would get one or more poison counters, instead you get one poison counter and you can't get additional poison counters this turn.
Exile Melira: Choose another target creature or artifact. When it's put into a graveyard this turn, return that card to the battlefield under its owner's control.

## Silburlind Snapper
{5}{U} — Creature — Turtle — 6/6 — common
This creature can't attack unless you've cast a noncreature spell this turn.

## Attentive Skywarden
{2}{W} — Creature — Phyrexian Kor — 2/2 — common
Flying
Whenever this creature deals combat damage to a player or battle, transform up to one target Incubator token you control.

## Generous Patron
{2}{G} — Creature — Elf Advisor — 1/4 — rare
When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)
Whenever you put one or more counters on a creature you don't control, draw a card.

## Door of Destinies
{4} — Artifact — rare
As this artifact enters, choose a creature type.
Whenever you cast a spell of the chosen type, put a charge counter on this artifact.
Creatures you control of the chosen type get +1/+1 for each charge counter on this artifact.

## Crypt Cobra
{3}{B} — Creature — Snake — 3/3 — uncommon
Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

## Ghalma's Warden
{3}{W} — Creature — Elephant Soldier — 2/4 — common
Metalcraft — This creature gets +2/+2 as long as you control three or more artifacts.

## Snowfall
{2}{U} — Enchantment — common
Cumulative upkeep {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Whenever an Island is tapped for mana, its controller may add an additional {U}. If that Island is snow, its controller may add an additional {U}{U} instead. Spend this mana only to pay cumulative upkeep costs.

## Teyo, the Shieldmage
{2}{W} — Legendary Planeswalker — Teyo — uncommon
You have hexproof. (You can't be the target of spells or abilities your opponents control.)
−2: Create a 0/3 white Wall creature token with defender.

## Arna Kennerüd, Skycaptain
{2}{W}{U}{B} — Legendary Creature — Human Knight — 4/4 — mythic
Flying, lifelink
Ward—Discard a card.
Whenever a modified creature you control attacks, double the number of each kind of counter on it. Then for each nontoken permanent attached to it, create a token that's a copy of that permanent attached to that creature.

## Corpse Churn
{1}{B} — Instant — common
Mill three cards, then you may return a creature card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

## Mindcrank
{2} — Artifact — uncommon
Whenever an opponent loses life, that player mills that many cards. (Damage causes loss of life.)

## Whispering Shade
{3}{B} — Creature — Shade — 1/1 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
{B}: This creature gets +1/+1 until end of turn.

## Rampant Rejuvenator
{3}{G} — Creature — Plant Hydra — 0/0 — rare
This creature enters with two +1/+1 counters on it.
When this creature dies, search your library for up to X basic land cards, where X is this creature's power, put them onto the battlefield, then shuffle.

## Oil-Gorger Troll
{3}{G}{G} — Creature — Phyrexian Troll Warrior — 3/4 — common
When this creature enters, you gain 3 life. Then if you control a permanent with an oil counter on it, draw a card.

## Terrapact Intimidator
{1}{R} — Creature — Kavu Scout — 2/1 — uncommon
When this creature enters, target opponent may have you create two Lander tokens. If they don't, put two +1/+1 counters on this creature. (A Lander token is an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Oriss, Samite Guardian
{1}{W}{W} — Legendary Creature — Human Cleric — 1/3 — rare
{T}: Prevent all damage that would be dealt to target creature this turn.
Grandeur — Discard another card named Oriss, Samite Guardian: Target player can't cast spells this turn, and creatures that player controls can't attack this turn.

## Ruinous Gremlin
{R} — Creature — Gremlin — 1/1 — common
{2}{R}, Sacrifice this creature: Destroy target artifact.

## Distress
{B}{B} — Sorcery — common
Target player reveals their hand. You choose a nonland card from it. That player discards that card.

## Thunderscape Master
{2}{R}{R} — Creature — Human Wizard — 2/2 — rare
{B}{B}, {T}: Target player loses 2 life and you gain 2 life.
{G}{G}, {T}: Creatures you control get +2/+2 until end of turn.

## Medomai the Ageless
{4}{W}{U} — Legendary Creature — Sphinx — 4/4 — mythic
Flying
Whenever Medomai deals combat damage to a player, take an extra turn after this one.
Medomai can't attack during extra turns.

## Raggadragga, Goreguts Boss
{2}{R}{G} — Legendary Creature — Human Boar — 4/4 — rare
Each creature you control with a mana ability gets +2/+2.
Whenever a creature you control with a mana ability attacks, untap it.
Whenever you cast a spell, if at least seven mana was spent to cast it, untap target creature. It gets +7/+7 and gains trample until end of turn.

## Kor Duelist
{W} — Creature — Kor Soldier — 1/1 — uncommon
As long as this creature is equipped, it has double strike. (It deals both first-strike and regular combat damage.)

## Noggin Whack
{2}{B}{B} — Kindred Sorcery — Rogue — uncommon
Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Rogue.)
Target player reveals three cards from their hand. You choose two of them. That player discards those cards.

## Thassa's Intervention
{X}{U}{U} — Instant — rare
Choose one —
• Look at the top X cards of your library. Put up to two of them into your hand and the rest on the bottom of your library in a random order.
• Counter target spell unless its controller pays twice {X}.

## Drawn from Dreams
{2}{U}{U} — Sorcery — rare
Look at the top seven cards of your library. Put two of them into your hand and the rest on the bottom of your library in a random order.

## Super Intelligence
{U} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player draws a card.

## Tentative Connection
{3}{R} — Sorcery — common
This spell costs {3} less to cast if you control a creature with menace.
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

## War Screecher
{1}{W} — Creature — Bird — 1/3 — common
Flying
{5}{W}, {T}: Other creatures you control get +1/+1 until end of turn.

## Valkyrie Harbinger
{4}{W}{W} — Creature — Angel Cleric — 4/5 — rare
Flying
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
At the beginning of each end step, if you gained 4 or more life this turn, create a 4/4 white Angel creature token with flying and vigilance.

## Start from Scratch
{2}{R} — Sorcery — Lesson — uncommon
Choose one —
• Start from Scratch deals 1 damage to any target.
• Destroy target artifact.

## Splitskin Doll
{1}{W} — Artifact Creature — Toy — 2/1 — uncommon
When this creature enters, draw a card. Then discard a card unless you control another creature with power 2 or less.

## Mirkwood Meditator
{2}{U} — Creature — Elf Druid — 2/4 — common
Landfall — Whenever a land you control enters, you may have this creature's base power and toughness become 4/2 until end of turn.

## Raven's Crime
{B} — Sorcery — common
Target player discards a card.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Collective Effort
{1}{W}{W} — Sorcery — rare
Escalate—Tap an untapped creature you control. (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Destroy target creature with power 4 or greater.
• Destroy target enchantment.
• Put a +1/+1 counter on each creature target player controls.

## Aether Refinery
{4}{R}{R} — Artifact — rare
If you would get one or more {E} (energy counters), you get twice that many {E} instead.
{T}: You get {E}, then you may pay one or more {E}. If you do, create an X/X black Aetherborn creature token, where X is the amount of {E} paid this way.

## Returned Centaur
{3}{B} — Creature — Zombie Centaur — 2/4 — common
When this creature enters, target player mills four cards.

## Crackling Doom
{R}{W}{B} — Instant — uncommon
Crackling Doom deals 2 damage to each opponent. Each opponent sacrifices a creature with the greatest power among creatures that player controls.

## Sizzling Soloist
{3}{R} — Creature — Human Citizen — 3/2 — uncommon
Alliance — Whenever another creature you control enters, target creature an opponent controls can't block this turn. If this is the second time this ability has resolved this turn, that creature attacks during its controller's next combat phase if able.

## Herd Migration
{6}{G} — Sorcery — rare
Domain — Create a 3/3 green Beast creature token for each basic land type among lands you control.
{1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You gain 3 life.

## Supreme Inquisitor
{3}{U}{U} — Creature — Human Wizard — 1/3 — rare
Tap five untapped Wizards you control: Search target player's library for up to five cards and exile them. Then that player shuffles.

## Dauthi Horror
{1}{B} — Creature — Dauthi Horror — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
This creature can't be blocked by white creatures.

## Chromatic Star
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: Add one mana of any color.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Uncle's Musings
{2}{G}{G} — Sorcery — rare
Converge — Return up to X permanent cards from your graveyard to your hand, where X is the number of colors of mana spent to cast this spell.
Exile Uncle's Musings.

## Through the Forest Gate
{6}{G}{G} — Sorcery — rare
Look at the top twenty cards of your library, put any number of land cards from among them onto the battlefield tapped, then shuffle. You gain 8 life.

## Mineshaft Spider
{3}{G} — Creature — Spider — 3/4 — common
Reach
When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

## Patient Instructor
{2}{W/U} — Creature — Human Citizen — 2/2 — common
Vigilance
When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Strange Augmentation
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
Delirium — Enchanted creature gets an additional +2/+2 as long as there are four or more card types among cards in your graveyard.

## Sonorous Howlbonder
{1}{B/R}{B/R} — Creature — Human Warrior — 2/2 — uncommon
Menace
Each creature you control with menace can't be blocked except by three or more creatures.

## Pure Reflection
{2}{W} — Enchantment — rare
Whenever a player casts a creature spell, destroy all Reflections. Then that player creates an X/X white Reflection creature token, where X is the mana value of that spell.

## Overwrite the Multiverse
{4}{B}{B} — Sorcery — mythic
Exile all creatures. Empower Jace X, where X is the number of creatures exiled this way. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Marketback Walker
{X}{X} — Artifact Creature — Construct — 0/0 — rare
This creature enters with X +1/+1 counters on it.
{4}: Put a +1/+1 counter on this creature.
When this creature dies, draw a card for each +1/+1 counter on it.

## Tactical Officer
{1}{W} — Creature — Human Officer — 2/1 — common
Whenever you attack while creatures you control have total power 8 or greater, put a +1/+1 counter on this creature. Untap it.

## Ennis, Debate Moderator
{1}{W} — Legendary Creature — Human Cleric — 1/1 — uncommon
When Ennis enters, exile up to one other target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
At the beginning of your end step, if one or more cards were put into exile this turn, put a +1/+1 counter on Ennis.

## Discerning Taste
{2}{B} — Sorcery — common
Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

## Conduct Electricity
{4}{R} — Instant — common
Conduct Electricity deals 6 damage to target creature and 2 damage to up to one target creature token.

## Glistening Sphere
{3} — Artifact — rare
This artifact enters tapped.
When this artifact enters, proliferate.
{T}: Add one mana of any color.
Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

## Ojutai Monument
{3} — Artifact — uncommon
{T}: Add {W} or {U}.
{4}{W}{U}: This artifact becomes a 4/4 white and blue Dragon artifact creature with flying until end of turn.

## Crusader of Odric
{2}{W} — Creature — Human Soldier — */* — common
Crusader of Odric's power and toughness are each equal to the number of creatures you control.

## Swampsnare Trap
{2}{B} — Enchantment — Aura — common
This spell costs {1} less to cast if it targets a creature with flying.
Enchant creature
Enchanted creature gets -5/-3.

## Defiling Daemogoth
{3}{B}{B} — Creature — Demon — 5/4 — rare
Menace
Whenever a creature you control deals combat damage to a player, you gain 1 life.
At the beginning of your end step, each opponent loses X life, where X is the amount of life you gained this turn.

## Heretic's Punishment
{4}{R} — Enchantment — rare
{3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

## Deadeye Tormentor
{2}{B} — Creature — Human Pirate — 2/2 — common
Raid — When this creature enters, if you attacked this turn, target opponent discards a card.

## Maraxus of Keld
{4}{R}{R} — Legendary Creature — Human Warrior — */* — rare
Maraxus's power and toughness are each equal to the number of untapped artifacts, creatures, and lands you control.

## Raze
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a land.
Destroy target land.

## Lost Hours
{1}{B} — Sorcery — common
Target player reveals their hand. You choose a nonland card from it. That player puts that card into their library third from the top.

## Phyrexian Etchings
{B}{B}{B} — Enchantment — rare
Cumulative upkeep {B} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your end step, draw a card for each age counter on this enchantment.
When this enchantment is put into a graveyard from the battlefield, you lose 2 life for each age counter on it.

## Drossclaw
{1}{B} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1.
Whenever equipped creature attacks, each opponent loses 1 life.
Equip {2}

## Lure
{1}{G}{G} — Enchantment — Aura — uncommon
Enchant creature
All creatures able to block enchanted creature do so.

## Flame Elemental
{2}{R}{R} — Creature — Elemental — 3/2 — uncommon
{R}, {T}, Sacrifice this creature: It deals damage equal to its power to target creature.

## Omen of the Sun
{2}{W} — Enchantment — common
Flash
When this enchantment enters, create two 1/1 white Human Soldier creature tokens and you gain 2 life.
{2}{W}, Sacrifice this enchantment: Scry 2.

## Centaur Omenreader
{3}{G} — Snow Creature — Centaur Shaman — 3/3 — uncommon
As long as this creature is tapped, creature spells you cast cost {2} less to cast.

## Mindreaver
{U}{U} — Creature — Human Wizard — 2/1 — rare
Heroic — Whenever you cast a spell that targets this creature, exile the top three cards of target player's library.
{U}{U}, Sacrifice this creature: Counter target spell with the same name as a card exiled with this creature.

## Nezahal, Primal Tide
{5}{U}{U} — Legendary Creature — Elder Dinosaur — 7/7 — rare
This spell can't be countered.
You have no maximum hand size.
Whenever an opponent casts a noncreature spell, draw a card.
Discard three cards: Exile Nezahal. Return it to the battlefield tapped under its owner's control at the beginning of the next end step.

## Groundling Pouncer
{1}{G/U} — Creature — Faerie — 2/1 — uncommon
{G/U}: This creature gets +1/+3 and gains flying until end of turn. Activate only once each turn and only if an opponent controls a creature with flying.

## Unctus's Retrofitter
{2}{U} — Creature — Phyrexian Artificer — 2/3 — uncommon
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, up to one target artifact you control becomes an artifact creature with base power and toughness 4/4 for as long as this creature remains on the battlefield.

## Charging Troll
{2}{G}{W} — Creature — Troll — 3/3 — uncommon
Vigilance
{G}: Regenerate this creature.

## Charging Cinderhorn
{3}{R} — Creature — Elemental Ox — 4/2 — rare
Haste
At the beginning of each player's end step, if no creatures attacked this turn, put a fury counter on this creature. Then this creature deals damage equal to the number of fury counters on it to that player.

## Murder
{1}{B}{B} — Instant — common
Destroy target creature.

## Liberty Prime, Recharged
{2}{U}{R}{W} — Legendary Artifact Creature — Robot — 8/8 — mythic
Vigilance, trample, haste
Whenever Liberty Prime attacks or blocks, sacrifice it unless you pay {E}{E} (two energy counters).
{2}, {T}, Sacrifice an artifact: You get {E}{E} and draw a card.

## Storm Fleet Swashbuckler
{1}{R} — Creature — Human Pirate — 2/2 — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
This creature has double strike as long as you have the city's blessing.

## Disruptive Stormbrood // Petty Revenge
{4}{G} // {1}{B} — Creature — Dragon // Sorcery — Omen — 3/3 — uncommon
Flying
When this creature enters, destroy up to one target artifact or enchantment. // Destroy target creature with power 3 or less. (Then shuffle this card into its owner's library.)

## Stonerise Spirit
{1}{W} — Creature — Spirit Bird — 1/2 — common
Flying
{4}, Exile a card from your graveyard: Target creature gains flying until end of turn.

## Kheru Goldkeeper
{1}{B}{G}{U} — Creature — Dragon — 3/3 — uncommon
Flying
Whenever one or more cards leave your graveyard during your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Renew — {2}{B}{G}{U}, Exile this card from your graveyard: Put two +1/+1 counters and a flying counter on target creature. Activate only as a sorcery.

## Toxicrene
{3}{G} — Creature — Tyranid — 2/4 — rare
Reach, deathtouch
Hypertoxic Miasma — All lands have "{T}: Add one mana of any color" and lose all other abilities.

## Attentive Sunscribe
{1}{W} — Artifact Creature — Gnome — 2/2 — common
Whenever this creature becomes tapped, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Noxious Vapors
{1}{B}{B} — Sorcery — uncommon
Each player reveals their hand, chooses one card of each color from it, then discards all other nonland cards.

## Ran and Shaw
{3}{R}{R} — Legendary Creature — Dragon — 4/4 — rare
Flying, firebending 2
When Ran and Shaw enter, if you cast them and there are three or more Dragon and/or Lesson cards in your graveyard, create a token that's a copy of Ran and Shaw, except it's not legendary.
{3}{R}: Dragons you control get +2/+0 until end of turn.

## Xantid Swarm
{G} — Creature — Insect — 0/1 — rare
Flying
Whenever this creature attacks, defending player can't cast spells this turn.

## The Watcher in the Water
{3}{U}{U} — Legendary Creature — Kraken — 9/9 — mythic
The Watcher in the Water enters tapped with nine stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you draw a card during an opponent's turn, create a 1/1 blue Tentacle creature token.
Whenever a Tentacle you control dies, untap up to one target Kraken and put a stun counter on up to one target nonland permanent.

## Plant a Sapling // Fully-Grown Treefolk
{G} — Sorcery // Creature — Treefolk — rare
Search your library for a basic land card, reveal it, put it into your hand, then shuffle this spell into its owner's library transformed. (For playtesting purposes, put it into its sleeve upside down.) // (You can't cast this face unless it's been transformed by the front face.)
Fully-Grown Treefolk's power and toughness are each equal to the number of lands you control.

## Pestilence Rats
{2}{B} — Creature — Rat — */3 — common
Pestilence Rats's power is equal to the number of other Rats on the battlefield. (For example, as long as there are two other Rats on the battlefield, Pestilence Rats's power and toughness are 2/3.)

## Vessel of Endless Rest
{3} — Artifact — common
When this artifact enters, put target card from a graveyard on the bottom of its owner's library.
{T}: Add one mana of any color.

## Wax // Wane
{G} // {W} — Instant // Instant — uncommon
Target creature gets +2/+2 until end of turn. // Destroy target enchantment.

## Phyrexian Rager
{2}{B} — Creature — Phyrexian Horror — 2/2 — common
When this creature enters, you draw a card and you lose 1 life.

## Gallant Fowlknight
{3}{W} — Creature — Kithkin Knight — 3/4 — common
When this creature enters, creatures you control get +1/+0 until end of turn. Kithkin creatures you control also gain first strike until end of turn.

## Furnace Skullbomb
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card.
{1}{R}, Sacrifice this artifact: Put two oil counters on target artifact or creature you control. Draw a card. Activate only as a sorcery.

## Steam Augury
{2}{U}{R} — Instant — rare
Reveal the top five cards of your library and separate them into two piles. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard.

## Overblaze
{3}{R} — Instant — Arcane — uncommon
Each time target permanent would deal damage to a permanent or player this turn, it deals double that damage to that permanent or player instead.
Splice onto Arcane {2}{R}{R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Martyr's Bond
{4}{W}{W} — Enchantment — rare
Whenever this enchantment or another nonland permanent you control is put into a graveyard from the battlefield, each opponent sacrifices a permanent of their choice that shares a card type with it.

## Dáin's Company
{R}{W} — Creature — Dwarf Warrior — 2/2 — rare
This creature has lifelink as long as you control another Dwarf.
When this creature enters, look at the top four cards of your library. You may reveal a Dwarf or Equipment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Davvol, Evincar of Rath
{2}{B}{G} — Legendary Creature — Phyrexian Noble — 2/2 — rare
Whenever another creature you control enters, you lose 1 life and add {B}.

## Ignoble Soldier
{2}{W} — Creature — Human Soldier — 3/1 — uncommon
Whenever this creature becomes blocked, prevent all combat damage that would be dealt by it this turn.

## Relentless Raptor
{R}{W} — Creature — Dinosaur — 3/3 — uncommon
Vigilance
This creature attacks or blocks each combat if able.

## Pouncing Kavu
{1}{R} — Creature — Kavu — 1/1 — common
Kicker {2}{R} (You may pay an additional {2}{R} as you cast this spell.)
First strike
If this creature was kicked, it enters with two +1/+1 counters on it and with haste.

## Urabrask, Heretic Praetor
{3}{R}{R} — Legendary Creature — Phyrexian Praetor — 4/4 — mythic
Haste
At the beginning of your upkeep, exile the top card of your library. You may play it this turn.
At the beginning of each opponent's upkeep, the next time they would draw a card this turn, instead they exile the top card of their library. They may play it this turn.

## Abomination of Gudul
{3}{B}{G}{U} — Creature — Horror — 3/4 — common
Flying
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Failure // Comply
{1}{U} // {W} — Instant // Sorcery — rare
Return target spell to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Choose a card name. Until your next turn, your opponents can't cast spells with the chosen name.

## Wall of Forgotten Pharaohs
{2} — Artifact Creature — Wall — 0/4 — common
Defender
{T}: This creature deals 1 damage to target player or planeswalker. Activate only if you control a Desert or there is a Desert card in your graveyard.

## Urza's Armor
{6} — Artifact — rare
If a source would deal damage to you, prevent 1 of that damage.

## Brokers Ascendancy
{G}{W}{U} — Enchantment — rare
At the beginning of your end step, put a +1/+1 counter on each creature you control and a loyalty counter on each planeswalker you control.

## Iceman and Firestar
{2}{U/R}{U/R} — Legendary Creature — Mutant Hero — 3/3 — uncommon
Flying
Whenever you cast a blue spell, tap up to one target creature.
Whenever you cast a red spell, you may discard a card. If you do, draw a card.

## Space-Time Anomaly
{2}{W}{U} — Sorcery — rare
Target player mills cards equal to your life total.

## Wild Wurm
{3}{R} — Creature — Wurm — 5/4 — uncommon
When this creature enters, flip a coin. If you lose the flip, return this creature to its owner's hand.

## War Priest of Thune
{1}{W} — Creature — Human Cleric — 2/2 — uncommon
When this creature enters, you may destroy target enchantment.

## Rin and Seri, Inseparable
{1}{R}{G}{W} — Legendary Creature — Dog Cat — 4/4 — mythic
Whenever you cast a Dog spell, create a 1/1 green Cat creature token.
Whenever you cast a Cat spell, create a 1/1 white Dog creature token.
{R}{G}{W}, {T}: Rin and Seri deals damage to any target equal to the number of Dogs you control. You gain life equal to the number of Cats you control.

## Emeria Shepherd
{5}{W}{W} — Creature — Angel — 4/4 — rare
Flying
Landfall — Whenever a land you control enters, you may return target nonland permanent card from your graveyard to your hand. If that land is a Plains, you may return that nonland permanent card to the battlefield instead.

## Iona's Judgment
{4}{W} — Sorcery — common
Exile target creature or enchantment.

## Kayla's Music Box
{2} — Legendary Artifact — rare
{W}, {T}: Look at the top card of your library, then exile it face down. (You may look at it any time.)
{T}: Until end of turn, you may play cards you own exiled with Kayla's Music Box.

## Kiln Fiend
{1}{R} — Creature — Elemental Beast — 1/2 — common
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn.

## Reap the Seagraf
{2}{B} — Sorcery — common
Create a 2/2 black Zombie creature token.
Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Grappling Sundew
{1}{G} — Creature — Plant — 0/4 — uncommon
Defender, reach
{4}{G}: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy this creature.)

## Living End
(no cost) — Sorcery — mythic
Suspend 3—{2}{B}{B}
Each player exiles all creature cards from their graveyard, then sacrifices all creatures they control, then puts all cards they exiled this way onto the battlefield.

## Aven Trailblazer
{2}{W} — Creature — Bird Soldier — 2/* — common
Flying
Domain — Aven Trailblazer's toughness is equal to the number of basic land types among lands you control.

## Floral Evoker
{2}{G} — Creature — Snake Druid — 2/3 — rare
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.
{G}, Discard a creature card: Return target land card from your graveyard to the battlefield tapped.

## Archfiend of Despair
{6}{B}{B} — Creature — Demon — 6/6 — mythic
Flying
Your opponents can't gain life.
At the beginning of each end step, each opponent loses life equal to the life that player lost this turn. (Damage causes loss of life.)

## Return of the Wildspeaker
{4}{G} — Instant — rare
Choose one —
• Draw cards equal to the greatest power among non-Human creatures you control.
• Non-Human creatures you control get +3/+3 until end of turn.

## Gryff Vanguard
{4}{U} — Creature — Human Knight — 3/2 — common
Flying
When this creature enters, draw a card.

## Atomic Microsizer
{U} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0.
Whenever equipped creature attacks, choose up to one target creature. That creature can't be blocked this turn and has base power and toughness 1/1 until end of turn.
Equip {2}

## Scepter of Fugue
{B}{B} — Artifact — rare
{1}{B}, {T}: Target player discards a card. Activate only during your turn.

## Gate Hound
{2}{W} — Creature — Dog — 1/1 — common
Creatures you control have vigilance as long as this creature is enchanted.

## Bat'leth
{2}{B} — Artifact — Equipment — uncommon
When this Equipment enters, target creature an opponent controls gets -2/-2 until end of turn.
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Adamant Will
{1}{W} — Instant — common
Target creature gets +2/+2 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Murderous Cut
{4}{B} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Destroy target creature.

## Knight of Lost Causes
{W}{W} — Creature — Human Knight — 2/2 — rare
Vigilance
As long as you are way behind, Knight of Lost Causes gets +3/+3 and has indestructible. (You are way behind if, at any point during this turn, an opponent had 10 or more life than you, controlled at least three more creatures than you, or had at least three more cards in hand than you.)

## Repentant Vampire
{3}{B}{B} — Creature — Vampire — 3/3 — rare
Flying
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.
Threshold — As long as there are seven or more cards in your graveyard, this creature is white and has "{T}: Destroy target black creature."

## Borrowed Malevolence
{B} — Instant — common
Escalate {2} (Pay this cost for each mode chosen beyond the first.)
Choose one or both —
• Target creature gets +1/+1 until end of turn.
• Target creature gets -1/-1 until end of turn.

## Nissa's Pilgrimage
{2}{G} — Sorcery — common
Search your library for up to two basic Forest cards, reveal those cards, and put one onto the battlefield tapped and the rest into your hand. Then shuffle.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, search your library for up to three basic Forest cards instead of two.

## Retaliator Griffin
{1}{R}{G}{W} — Creature — Griffin — 2/2 — rare
Flying
Whenever a source an opponent controls deals damage to you, you may put that many +1/+1 counters on this creature.

## Gibbering Barricade
{2}{B} — Creature — Nightmare Wall — 2/4 — common
Defender
{2}{B}, Sacrifice a creature: You gain 1 life and draw a card.

## Lavinia of the Tenth
{3}{W}{U} — Legendary Creature — Human Soldier — 4/4 — rare
Protection from red
When Lavinia enters, detain each nonland permanent your opponents control with mana value 4 or less. (Until your next turn, those permanents can't attack or block and their activated abilities can't be activated.)

## Incite
{R} — Instant — common
Target creature becomes red until end of turn and attacks this turn if able.

## Price of Knowledge
{6}{B} — Enchantment — rare
Players have no maximum hand size.
At the beginning of each opponent's upkeep, this enchantment deals damage to that player equal to the number of cards in that player's hand.

## Boon Satyr
{1}{G}{G} — Enchantment Creature — Satyr — 4/2 — rare
Flash
Bestow {3}{G}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +4/+2.

## Rambling Possum
{2}{G} — Creature — Possum Mount — 3/3 — uncommon
Whenever this creature attacks while saddled, it gets +1/+2 until end of turn. Then you may return any number of creatures that saddled it this turn to their owner's hand.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## The Tenth Doctor
{3}{U}{R} — Legendary Creature — Time Lord Doctor — 3/5 — mythic
Allons-y! — Whenever you attack, exile cards from the top of your library until you exile a nonland card. Put three time counters on it. If it doesn't have suspend, it gains suspend.
Timey-Wimey — {7}: Time travel three times. Activate only as a sorcery. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter. Then do it two more times.)

## Metathran Transport
{1}{U}{U} — Creature — Metathran — 1/3 — uncommon
Flying
This creature can't be blocked by blue creatures.
{U}: Target creature becomes blue until end of turn.

## T'Pring, Never Parted
{3}{G}{U} — Legendary Creature — Vulcan Citizen — 3/3 — rare
Kal-if-fee — When T'Pring enters, choose another target creature you control and target creature an opponent controls. You may have the chosen creatures fight each other. Whenever a creature that fought this way dies this turn, you draw a card.

## Manta Riders
{U} — Creature — Merfolk — 1/1 — common
{U}: This creature gains flying until end of turn.

## Fathom Fleet Captain
{1}{B} — Creature — Human Pirate — 2/1 — rare
Menace
Whenever this creature attacks, if you control another nontoken Pirate, you may pay {2}. If you do, create a 2/2 black Pirate creature token with menace.

## Tamiyo's Journal
{5} — Legendary Artifact — Book — rare
At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{T}, Sacrifice three Clues: Search your library for a card, put that card into your hand, then shuffle.

## Honored Knight-Captain
{1}{W} — Creature — Human Advisor Knight — 1/1 — uncommon
When this creature enters, create a 1/1 white Human Soldier creature token.
{4}{W}{W}, Sacrifice this creature: Search your library for an Equipment card, put it onto the battlefield, then shuffle.

## Oko, Lorwyn Liege // Oko, Shadowmoor Scion
{2}{U} — Legendary Planeswalker — Oko // Legendary Planeswalker — Oko — mythic
At the beginning of your first main phase, you may pay {G}. If you do, transform Oko.
+2: Up to one target creature gains all creature types. (This effect doesn't end.)
+1: Target creature gets -2/-0 until your next turn. // At the beginning of your first main phase, you may pay {U}. If you do, transform Oko.
−1: Mill three cards. You may put a permanent card from among them into your hand.
−3: Create two 3/3 green Elk creature tokens.
−6: Choose a creature type. You get an emblem with "Creatures you control of the chosen type get +3/+3 and have vigilance and hexproof."

## From Father to Son
{1}{W} — Sorcery — rare
Search your library for a Vehicle card, reveal it, and put it into your hand. If this spell was cast from a graveyard, put that card onto the battlefield instead. Then shuffle.
Flashback {4}{W}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Lychguard
{2}{B} — Artifact Creature — Necron — 2/3 — rare
Guardian Protocols — {3}{B}, Sacrifice this creature: Return all legendary creature cards from your graveyard to your hand.

## Extinguish
{1}{U} — Instant — common
Counter target sorcery spell.

## Hanna, Ship's Navigator
{1}{W}{U} — Legendary Creature — Human Artificer — 1/2 — rare
{1}{W}{U}, {T}: Return target artifact or enchantment card from your graveyard to your hand.

## Leonin Iconoclast
{3}{W} — Creature — Cat Monk — 3/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, destroy target enchantment creature an opponent controls.

## Invasion of Ravnica // Guildpact Paragon
{5} — Battle — Siege // Artifact Creature — Construct — mythic
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, exile target nonland permanent an opponent controls that isn't exactly two colors. // Whenever you cast a spell that's exactly two colors, look at the top six cards of your library. You may reveal a card that's exactly two colors from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Yuna's Whistle
{1}{G}{G} — Instant — rare
Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order. When you reveal a creature card this way, put X +1/+1 counters on target creature you control, where X is the mana value of that card.

## Diplomatic Relations
{2}{G} — Instant — common
Target creature you control gets +1/+0 and gains vigilance until end of turn. It deals damage equal to its power to target creature an opponent controls.

## Stormchaser's Talent
{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 1/1 blue and red Otter creature token with prowess.
{3}{U}: Level 2
When this Class becomes level 2, return target instant or sorcery card from your graveyard to your hand.
{5}{U}: Level 3
Whenever you cast an instant or sorcery spell, create a 1/1 blue and red Otter creature token with prowess.

## Darkness Descends
{2}{B}{B} — Sorcery — uncommon
Put two -1/-1 counters on each creature.

## Illustrious Wanderglyph
{4}{W} — Artifact Creature — Golem — 2/2 — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Other artifact creatures you control get +2/+2 as long as you have the city's blessing.
At the beginning of each upkeep, create a 1/1 colorless Gnome artifact creature token.

## Diver Skaab
{3}{U}{U} — Creature — Zombie — 3/5 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target creature's owner puts it on their choice of the top or bottom of their library.

## Thran Tome
{4} — Artifact — Book — rare
{5}, {T}: Reveal the top three cards of your library. Target opponent chooses one of those cards. Put that card into your graveyard, then draw two cards.

## Rain of Salt
{4}{R}{R} — Sorcery — uncommon
Destroy two target lands.

## Patrol Hound
{1}{W} — Creature — Dog — 2/2 — common
Discard a card: This creature gains first strike until end of turn.

## Nocturnal Feeder
{2}{B} — Creature — Vampire Rogue — 2/1 — common
Flying
When this creature dies, each opponent loses 2 life and you gain 2 life.

## Stonehorn Dignitary
{3}{W} — Creature — Rhino Soldier — 1/4 — common
When this creature enters, target opponent skips their next combat phase.

## S.H.I.E.L.D. Deployment Drone
{2}{U} — Artifact Creature — Robot — 2/2 — common
Flying
When this creature enters, create a 1/1 white Soldier creature token.

## Taigam's Scheming
{1}{U} — Sorcery — common
Surveil 5. (Look at the top five cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Kami of Transience
{1}{G} — Creature — Spirit — 2/2 — rare
Trample
Whenever you cast an enchantment spell, put a +1/+1 counter on this creature.
At the beginning of each end step, if an enchantment was put into your graveyard from the battlefield this turn, you may return this card from your graveyard to your hand.

## Mourning
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -2/-0.
{B}: Return this Aura to its owner's hand.

## Pardic Swordsmith
{2}{R} — Creature — Dwarf — 1/1 — common
{R}, Discard a card at random: This creature gets +2/+0 until end of turn.

## Expose to Daylight
{2}{W} — Instant — common
Destroy target artifact or enchantment. Scry 1.

## Zuko, Exiled Prince
{3}{R} — Legendary Creature — Human Noble — 4/3 — uncommon
Firebending 3 (Whenever this creature attacks, add {R}{R}{R}. This mana lasts until end of combat.)
{3}: Exile the top card of your library. You may play that card this turn.

## Rushwood Elemental
{G}{G}{G}{G}{G} — Creature — Elemental — 4/4 — rare
Trample
At the beginning of your upkeep, you may put a +1/+1 counter on this creature.

## Shimmering Efreet
{2}{U} — Creature — Efreet — 2/2 — uncommon
Flying
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
Whenever this creature phases in, target creature phases out. (It phases in before its controller untaps during their next untap step.)

## Elven Raft-Steerer
{2}{U} — Creature — Elf Pilot — 3/2 — uncommon
Landfall — Whenever a land you control enters, choose one —
• Tap target creature an opponent controls.
• Untap target creature you control.

## Roar of Endless Song
{2}{G}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create a 5/5 green Elephant creature token.
III — Double the power and toughness of each creature you control until end of turn.

## Kitesail Corsair
{1}{U} — Creature — Human Pirate — 2/1 — common
This creature has flying as long as it's attacking.

## Nekrataal
{2}{B}{B} — Creature — Human Assassin — 2/1 — uncommon
First strike
When this creature enters, destroy target nonartifact, nonblack creature. That creature can't be regenerated.

## Radiant's Dragoons
{3}{W} — Creature — Human Soldier — 2/5 — uncommon
Echo {3}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, you gain 5 life.

## Captain N'ghathrod
{3}{U}{B} — Legendary Creature — Horror Pirate — 3/6 — mythic
Horrors you control have menace.
Whenever a Horror you control deals combat damage to a player, that player mills that many cards.
At the beginning of your end step, choose target artifact or creature card in an opponent's graveyard that was put there from their library this turn. Put it onto the battlefield under your control.

## Carnage Altar
{2} — Artifact — uncommon
{3}, Sacrifice a creature: Draw a card.

## Conjurer's Closet
{5} — Artifact — rare
At the beginning of your end step, you may exile target creature you control, then return that card to the battlefield under your control.

## Cut // Ribbons
{1}{R} // {X}{B}{B} — Sorcery // Sorcery — rare
Cut deals 4 damage to target creature. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Each opponent loses X life.

## Return to Action
{1}{B} — Instant — common
Until end of turn, target creature gets +1/+0 and gains lifelink and "When this creature dies, return it to the battlefield tapped under its owner's control."

## Lethargy Trap
{3}{U} — Instant — Trap — common
If three or more creatures are attacking, you may pay {U} rather than pay this spell's mana cost.
Attacking creatures get -3/-0 until end of turn.

## Sorin, Imperious Bloodlord
{2}{B} — Legendary Planeswalker — Sorin — mythic
+1: Target creature you control gains deathtouch and lifelink until end of turn. If it's a Vampire, put a +1/+1 counter on it.
+1: You may sacrifice a Vampire. When you do, Sorin deals 3 damage to any target and you gain 3 life.
−3: You may put a Vampire creature card from your hand onto the battlefield.

## Goblin Scouts
{3}{R}{R} — Sorcery — uncommon
Create three 1/1 red Goblin Scout creature tokens with mountainwalk. (They can't be blocked as long as defending player controls a Mountain.)

## Jessica Jones, Private Eye
{2}{R} — Legendary Creature — Human Detective Hero — 2/3 — uncommon
{T}, Put a stun counter on Jessica Jones: Exile the top X cards of your library, where X is Jessica Jones's power. You may play those cards this turn. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Fugitive Druid
{3}{G} — Creature — Human Druid — 3/2 — rare
Whenever this creature becomes the target of an Aura spell, you draw a card.

## Mechanical Glider
{1} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature has flying. (It can't be blocked except by creatures with flying or reach.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Yeva's Forcemage
{2}{G} — Creature — Elf Shaman — 2/2 — common
When this creature enters, target creature gets +2/+2 until end of turn.

## Scorched Rusalka
{R} — Creature — Spirit — 1/1 — common
{R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

## Well Rested
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever this creature becomes untapped, put two +1/+1 counters on it, then you gain 2 life and draw a card. This ability triggers only once each turn."

## Hoard-Smelter Dragon
{4}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
{3}{R}: Destroy target artifact. This creature gets +X/+0 until end of turn, where X is that artifact's mana value.

## Baleful Strix
{U}{B} — Artifact Creature — Bird — 1/1 — rare
Flying, deathtouch
When this creature enters, draw a card.

## Evolution Charm
{1}{G} — Instant — common
Choose one —
• Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
• Return target creature card from your graveyard to your hand.
• Target creature gains flying until end of turn.

## Five-Alarm Fire
{1}{R}{R} — Enchantment — rare
Whenever a creature you control deals combat damage, put a blaze counter on this enchantment.
Remove five blaze counters from this enchantment: It deals 5 damage to any target.

## TARDIS
{2} — Artifact — Vehicle — 2/4 — uncommon
Flying
Whenever this Vehicle attacks, if you control a Time Lord, the next spell you cast this turn has cascade and you may planeswalk.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Druid of the Cowl
{1}{G} — Creature — Elf Druid — 1/3 — common
{T}: Add {G}.

## Surge Engine
{2} — Artifact Creature — Construct — 3/2 — mythic
Defender
{U}: This creature loses defender and gains "This creature can't be blocked."
{2}{U}: This creature becomes blue and has base power and toughness 5/4. Activate only if this creature doesn't have defender.
{4}{U}{U}: Draw three cards. Activate only if this creature is blue and only once.

## Puresight Merrow
{W/U}{W/U} — Creature — Merfolk Wizard — 2/2 — uncommon
{W/U}, {Q}: Look at the top card of your library. You may exile that card. ({Q} is the untap symbol.)

## Calcite Snapper
{1}{U}{U} — Creature — Turtle — 1/4 — common
Shroud (This creature can't be the target of spells or abilities.)
Landfall — Whenever a land you control enters, you may switch this creature's power and toughness until end of turn.

## Sorin, Vengeful Bloodlord
{2}{W}{B} — Legendary Planeswalker — Sorin — rare
During your turn, creatures and planeswalkers you control have lifelink.
+2: Sorin deals 1 damage to target player or planeswalker.
−X: Return target creature card with mana value X from your graveyard to the battlefield. That creature is a Vampire in addition to its other types.

## Dawn to Dusk
{2}{W}{W} — Sorcery — uncommon
Choose one or both —
• Return target enchantment card from your graveyard to your hand.
• Destroy target enchantment.

## Dodgy Jalopy
{2}{G} — Artifact — Vehicle — */5 — rare
Trample
Dodgy Jalopy's power is equal to the greatest mana value among creatures you control.
Crew 3
Scavenge {2}{G} ({2}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

## Aven Fogbringer
{3}{U} — Creature — Bird Wizard — 2/1 — common
Flying
When this creature enters, return target land to its owner's hand.

## Devilish Valet
{2}{R} — Creature — Devil Warrior — 1/3 — rare
Trample, haste
Alliance — Whenever another creature you control enters, double this creature's power until end of turn.

## Turtle Van
{3} — Artifact — Vehicle — 4/4 — rare
Whenever this Vehicle attacks, put a +1/+1 counter on target creature that crewed it this turn. Then if that creature is a Mutant, Ninja, or Turtle, double the number of +1/+1 counters on it.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Vow of Lightning
{2}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has first strike, and can't attack you or planeswalkers you control.

## Cloudreader Sphinx
{4}{U} — Creature — Sphinx — 3/4 — common
Flying
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Angel's Feather
{2} — Artifact — uncommon
Whenever a player casts a white spell, you may gain 1 life.

## Thirsting Shade
{B} — Creature — Shade — 1/1 — common
Lifelink
{2}{B}: This creature gets +1/+1 until end of turn.

## Yuriko, Blade of the Mighty
{3}{W} — Legendary Creature — Human Samurai — 2/3 — uncommon
During combat, players can't cast spells or activate abilities that aren't mana abilities.
Whenever a creature you control attacks a player alone, it gains double strike until end of turn.

## Esoteric Duplicator
{2}{U} — Artifact — Clue — mythic
Whenever you sacrifice this artifact or another artifact, you may pay {2}. If you do, at the beginning of the next end step, create a token that's a copy of that artifact.
{2}, Sacrifice this artifact: Draw a card.

## Potion of Healing
{1}{W} — Artifact — common
When this artifact enters, draw a card.
{W}, {T}, Sacrifice this artifact: You gain 3 life.

## Nissa, Who Shakes the World
{3}{G}{G} — Legendary Planeswalker — Nissa — rare
Whenever you tap a Forest for mana, add an additional {G}.
+1: Put three +1/+1 counters on up to one target noncreature land you control. Untap it. It becomes a 0/0 Elemental creature with vigilance and haste that's still a land.
−8: You get an emblem with "Lands you control have indestructible." Search your library for any number of Forest cards, put them onto the battlefield tapped, then shuffle.

## Slumbering Tora
{3} — Artifact — rare
{2}, Discard a Spirit or Arcane card: This artifact becomes an X/X Cat artifact creature until end of turn, where X is the discarded card's mana value.

## Untamed Might
{X}{G} — Instant — common
Target creature gets +X/+X until end of turn.

## Summoner's Grimoire
{3}{G} — Artifact — Book Equipment — rare
Job select
Equipped creature is a Shaman in addition to its other types and has "Whenever this creature attacks, you may put a creature card from your hand onto the battlefield. If that card is an enchantment card, it enters tapped and attacking."
Abraxas — Equip {3}

## Otherworld Atlas
{4} — Artifact — Book — rare
{T}: Put a charge counter on this artifact.
{T}: Each player draws a card for each charge counter on this artifact.

## Gaze of Pain
{1}{B} — Sorcery — common
Until end of turn, whenever a creature you control attacks and isn't blocked, you may choose to have it deal damage equal to its power to a target creature. If you do, it assigns no combat damage this turn.

## Hunter's Edge
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature you don't control.

## War of the Last Alliance
{3}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Search your library for a legendary creature card, reveal it, put it into your hand, then shuffle.
III — Creatures you control gain double strike until end of turn. The Ring tempts you.

## Disembowel
{X}{B} — Instant — common
Destroy target creature with mana value X.

## Arsenal Thresher
{2}{W/B}{U} — Artifact Creature — Construct — 2/2 — common
As this creature enters, you may reveal any number of other artifact cards from your hand. This creature enters with a +1/+1 counter on it for each card revealed this way.

## Tamiyo, Collector of Tales
{2}{G}{U} — Legendary Planeswalker — Tamiyo — rare
Spells and abilities your opponents control can't cause you to discard cards or sacrifice permanents.
+1: Choose a nonland card name, then reveal the top four cards of your library. Put all cards with the chosen name from among them into your hand and the rest into your graveyard.
−3: Return target card from your graveyard to your hand.

## Witherbloom Command
{B}{G} — Sorcery — rare
Choose two —
• Target player mills three cards, then you return a land card from your graveyard to your hand.
• Destroy target noncreature, nonland permanent with mana value 2 or less.
• Target creature gets -3/-1 until end of turn.
• Target opponent loses 2 life and you gain 2 life.

## Memnarch
{7} — Legendary Artifact Creature — Wizard — 4/5 — rare
{1}{U}{U}: Target permanent becomes an artifact in addition to its other types. (This effect lasts indefinitely.)
{3}{U}: Gain control of target artifact. (This effect lasts indefinitely.)

## Willow Geist
{G} — Creature — Treefolk Spirit — 1/1 — rare
Trample
Whenever one or more cards leave your graveyard, put a +1/+1 counter on this creature.
When this creature dies, you gain life equal to its power.

## Take Possession
{5}{U}{U} — Enchantment — Aura — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Enchant permanent
You control enchanted permanent.

## Sleeper Dart
{2} — Artifact — common
When this artifact enters, draw a card.
{T}, Sacrifice this artifact: Target creature doesn't untap during its controller's next untap step.

## Scorching Winds
{R} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Scorching Winds deals 1 damage to each attacking creature.

## Dutiful Griffin
{3}{W}{W} — Creature — Griffin — 4/4 — uncommon
Flying
{2}{W}, Sacrifice two enchantments: Return this card from your graveyard to your hand.

## Fear of Abduction
{4}{W}{W} — Enchantment Creature — Nightmare — 5/5 — uncommon
As an additional cost to cast this spell, exile a creature you control.
Flying
When this creature enters, exile target creature an opponent controls.
When this creature leaves the battlefield, put each card exiled with it into its owner's hand.

## Dimir Strandcatcher
{2}{U/B}{U/B} — Creature — Faerie Rogue — 3/3 — rare
Flying
Whenever you attack, surveil X, where X is the number of opponents being attacked.
At the beginning of each end step, if three or more cards were put into your graveyard from anywhere other than the battlefield this turn, draw a card.

## Thought Monitor
{6}{U} — Artifact Creature — Construct — 2/2 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
When this creature enters, draw two cards.

## Ureni's Rebuff
{1}{U} — Sorcery — uncommon
Return target creature to its owner's hand.
Harmonize {5}{U} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Shadow of the Goblin
{1}{R} — Enchantment — rare
Unreliable Visions — At the beginning of your first main phase, discard a card. If you do, draw a card.
Undying Vengeance — Whenever you play a land or cast a spell from anywhere other than your hand, this enchantment deals 1 damage to each opponent.

## Silver Bolt
{1} — Artifact — common
{3}, {T}, Sacrifice this artifact: It deals 3 damage to target creature. If a Werewolf is dealt damage this way, destroy it.

## Training Grounds
{U} — Enchantment — rare
Activated abilities of creatures you control cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.

## Stormbound Geist
{1}{U}{U} — Creature — Spirit — 2/2 — common
Flying
This creature can block only creatures with flying.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Sparkmage Apprentice
{1}{R} — Creature — Human Wizard — 1/1 — common
When this creature enters, it deals 1 damage to any target.

## Karsus Depthguard
{2}{R} — Creature — Lizard Warrior — 4/3 — common
Defender
As long as this creature's power is 5 or greater, it can attack as though it didn't have defender.

## Vault Guardsman
{5}{W} — Artifact Creature — Human Advisor — 3/4 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, exile target artifact or creature an opponent controls until this creature leaves the battlefield.

## Sygg, Wanderwine Wisdom // Sygg, Wanderbrine Shield
{1}{U} — Legendary Creature — Merfolk Wizard // Legendary Creature — Merfolk Rogue — 2/2 — rare
Sygg can't be blocked.
Whenever this creature enters or transforms into Sygg, Wanderwine Wisdom, target creature gains "Whenever this creature deals combat damage to a player or planeswalker, draw a card" until end of turn.
At the beginning of your first main phase, you may pay {W}. If you do, transform Sygg. // Sygg can't be blocked.
Whenever this creature transforms into Sygg, Wanderbrine Shield, target creature you control gains protection from each color until your next turn.
At the beginning of your first main phase, you may pay {U}. If you do, transform Sygg.

## Static Orb
{3} — Artifact — rare
As long as this artifact is untapped, players can't untap more than two permanents during their untap steps.

## Surge Conductor
{3} — Artifact Creature — Robot — 3/2 — rare
Whenever another nontoken artifact you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Elite Instructor
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, draw a card, then discard a card.

## Death Rattle
{5}{B} — Instant — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Destroy target nongreen creature. It can't be regenerated.

## Unruly Mob
{1}{W} — Creature — Human — 1/1 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Fetid Horror
{3}{B} — Creature — Shade Horror — 1/2 — common
{B}: This creature gets +1/+1 until end of turn.

## Strionic Resonator
{2} — Artifact — rare
{2}, {T}: Copy target triggered ability you control. You may choose new targets for the copy. (A triggered ability uses the words "when," "whenever," or "at.")

## Goblin Soothsayer
{R} — Creature — Goblin Shaman — 1/1 — uncommon
{R}, {T}, Sacrifice a Goblin: Red creatures get +1/+1 until end of turn.

## Sinister Gnarlbark
{2}{B} — Creature — Treefolk Warlock — 0/4 — rare
At the beginning of your end step, draw a card and blight 1. (Put a -1/-1 counter on a creature you control.)

## Dragonborn Looter
{1}{U} — Creature — Dragon Rogue — 1/2 — common
{1}, {T}: Draw a card, then discard a card.

## Pinion Feast
{4}{G} — Instant — common
Destroy target creature with flying. Bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

## You Find a Cursed Idol
{1}{G} — Sorcery — common
Choose one —
• Smash It — Destroy target artifact.
• Lift the Curse — Destroy target enchantment.
• Steal Its Eyes — Create a Treasure token and venture into the dungeon. (Enter the first room or advance to the next room.)
