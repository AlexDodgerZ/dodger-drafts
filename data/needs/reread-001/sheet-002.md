# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause

## Tags the engine can match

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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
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
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw 
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `artifact-tokens`: Cards that make artifact tokens (for cards that count or reward artifact tokens, not artifacts in general).
- `lands-in-graveyard`: Ways to put your own lands into the graveyard (for cards that count, return or reward land cards there).
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs 
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that do
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:hu
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The p
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Bred for the Hunt
{1}{G}{U} — Enchantment — uncommon
Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, you may draw a card.

## Golden-Tail Trainer
{1}{G}{W} — Creature — Fox Samurai — 1/3 — uncommon
Aura and Equipment spells you cast cost {X} less to cast, where X is this creature's power.
Whenever this creature attacks, other modified creatures you control get +X/+X until end of turn, where X is this creature's power. (Equipment, Auras you control, and counters are modifications.)

## Echo Mage
{1}{U}{U} — Creature — Human Wizard — 2/3 — rare
Level up {1}{U} ({1}{U}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-3
2/4
{U}{U}, {T}: Copy target instant or sorcery spell. You may choose new targets for the copy.
LEVEL 4+
2/5
{U}{U}, {T}: Copy target instant or sorcery spell twice. You may choose new targets for the copies.

## Vren, the Relentless
{2}{U}{B} — Legendary Creature — Rat Rogue — 3/4 — rare
Ward {2}
If a creature an opponent controls would die, exile it instead.
At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

## Splashy Spellcaster
{3}{U} — Creature — Elemental Wizard — 2/4 — uncommon
Whenever you cast an instant or sorcery spell, create a Sorcerer Role token attached to up to one other target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

## Atraxa, Praetors' Voice
{G}{W}{U}{B} — Legendary Creature — Phyrexian Angel Horror — 4/4 — mythic
Flying, vigilance, deathtouch, lifelink
At the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Cemetery Tampering
{2}{B} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
At the beginning of your upkeep, you may mill three cards. Then if there are twenty or more cards in your graveyard, you may play the exiled card without paying its mana cost.

## Postmortem Professor
{1}{B} — Creature — Zombie Warlock — 2/2 — rare
This creature can't block.
Whenever this creature attacks, each opponent loses 1 life and you gain 1 life.
{1}{B}, Exile an instant or sorcery card from your graveyard: Return this card from your graveyard to the battlefield.

## Falkenrath Aristocrat
{2}{B}{R} — Creature — Vampire Noble — 4/1 — rare
Flying, haste
Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

## Ravenous Squirrel
{B/G} — Creature — Squirrel — 1/1 — uncommon
Whenever you sacrifice an artifact or creature, put a +1/+1 counter on this creature.
{1}{B}{G}, Sacrifice an artifact or creature: You gain 1 life and draw a card.

## Display of Power
{1}{R}{R} — Instant — rare
This spell can't be copied.
Copy any number of target instant and/or sorcery spells. You may choose new targets for the copies.

## Industrial Advancement
{3}{R} — Enchantment — rare
At the beginning of your end step, you may sacrifice a creature. If you do, look at the top X cards of your library, where X is that creature's mana value. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Dread Return
{2}{B}{B} — Sorcery — common
Return target creature card from your graveyard to the battlefield.
Flashback—Sacrifice three creatures. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kraven the Hunter
{1}{B}{G} — Legendary Creature — Human Warrior Villain — 4/3 — rare
Trample
Whenever a creature an opponent controls with the greatest power among creatures that player controls dies, draw a card and put a +1/+1 counter on Kraven the Hunter.

## Tergrid's Shadow
{3}{B}{B} — Instant — uncommon
Each player sacrifices two creatures.
Foretell {2}{B}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Volrath, the Shapestealer
{2}{B}{G}{U} — Legendary Creature — Phyrexian Shapeshifter — 7/5 — mythic
At the beginning of combat on your turn, put a -1/-1 counter on up to one target creature.
{1}: Until your next turn, Volrath becomes a copy of target creature with a counter on it, except it's 7/5 and it has this ability.

## Glasspool Mimic // Glasspool Shore
{2}{U} — Creature — Shapeshifter Rogue // Land — 0/0 — rare
You may have this creature enter as a copy of a creature you control, except it's a Shapeshifter Rogue in addition to its other types. // This land enters tapped.
{T}: Add {U}.

## Emperor of Bones
{1}{B} — Creature — Skeleton Noble — 2/2 — rare
At the beginning of combat on your turn, exile up to one target card from a graveyard.
{1}{B}: Adapt 2.
Whenever one or more +1/+1 counters are put on this creature, put a creature card exiled with this creature onto the battlefield under your control with a finality counter on it. It gains haste. Sacrifice it at the beginning of the next end step.

## Scrounge for Eternity
{2}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Return target creature or Spacecraft card with mana value 5 or less from your graveyard to the battlefield. Then create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Ion Storm
{2}{R} — Enchantment — rare
{1}{R}, Remove a +1/+1 counter or a charge counter from a permanent you control: This enchantment deals 2 damage to any target.

## Starport Security
{W} — Artifact Creature — Robot Soldier — 1/1 — common
{3}{W}, {T}: Tap another target creature. This ability costs {2} less to activate if you control a creature with a +1/+1 counter on it.

## Kishla Trawlers
{2}{U} — Creature — Human Citizen — 3/2 — uncommon
When this creature enters, you may exile a creature card from your graveyard. When you do, return target instant or sorcery card from your graveyard to your hand.

## Dramatic Rescue
{W}{U} — Instant — common
Return target creature to its owner's hand. You gain 2 life.

## Blacksnag Buzzard
{2}{B} — Creature — Bird — 2/1 — common
Flying
This creature enters with a +1/+1 counter on it if a creature died this turn.
Plot {1}{B} (You may pay {1}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Esperzoa
{2}{U} — Artifact Creature — Jellyfish — 4/3 — uncommon
Flying
At the beginning of your upkeep, return an artifact you control to its owner's hand.

## The Balrog, Durin's Bane
{5}{B}{R} — Legendary Creature — Avatar Demon — 7/5 — rare
This spell costs {1} less to cast for each permanent sacrificed this turn.
Haste
The Balrog can't be blocked except by legendary creatures.
When The Balrog dies, destroy target artifact or creature an opponent controls.

## Bria, Riptide Rogue
{2}{U}{R} — Legendary Creature — Otter Rogue — 3/3 — mythic
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Other creatures you control have prowess. (If a creature has multiple instances of prowess, each triggers separately.)
Whenever you cast a noncreature spell, target creature you control can't be blocked this turn.

## Altar of Dementia
{2} — Artifact — rare
Sacrifice a creature: Target player mills cards equal to the sacrificed creature's power.

## Archaeomancer
{2}{U}{U} — Creature — Human Wizard — 1/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## O'aka, Traveling Merchant
{1}{U} — Legendary Creature — Human Citizen — 1/2 — rare
{T}, Remove a counter from a nonland permanent you control: Draw a card.

## Kutzil, Malamet Exemplar
{1}{G}{W} — Legendary Creature — Cat Warrior — 3/3 — uncommon
Your opponents can't cast spells during your turn.
Whenever one or more creatures you control each with power greater than its base power deals combat damage to a player, draw a card.

## Toshiro Umezawa
{1}{B}{B} — Legendary Creature — Human Samurai — 2/2 — rare
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
Whenever a creature an opponent controls dies, you may cast target instant card from your graveyard. If that spell would be put into a graveyard, exile it instead.

## Dathon, His Heart Open
{G}{U}{R} — Legendary Creature — Tamarian Officer — 3/3 — rare
Whenever you cast an enchantment spell, draw a card. If it's a Saga spell, Dathon deals 2 damage to each opponent.
{2}: Choose a counter on target enchantment you control. Put another counter of that kind on it. Activate only as a sorcery.

## Gadwick's First Duel
{1}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a Cursed Role token attached to up to one target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)
II — Scry 2.
III — When you next cast an instant or sorcery spell with mana value 3 or less this turn, copy that spell. You may choose new targets for the copy.

## Oroku Saki, Shredder Rising
{2}{B} — Legendary Creature — Human Ninja — 3/1 — common
Sneak {1}{B} (You may cast this spell for {1}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Whenever Oroku Saki deals combat damage to a player, you draw a card and lose 1 life.

## Levitating Statue
{2} — Artifact — uncommon
Flying
Whenever you cast a noncreature spell, put a +1/+1 counter on this artifact.
{2}: This artifact becomes a 1/1 Construct artifact creature until end of turn.

## Innocent Blood
{B} — Sorcery — common
Each player sacrifices a creature of their choice.

## Firebending Student
{1}{R} — Creature — Human Monk — 1/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Firebending X, where X is this creature's power. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)

## Three Tree Scribe
{1}{G} — Creature — Frog Druid — 2/3 — uncommon
Whenever this creature or another creature you control leaves the battlefield without dying, put a +1/+1 counter on target creature you control.

## Syr Vondam, Sunstar Exemplar
{W}{B} — Legendary Creature — Human Knight — 2/2 — rare
Vigilance, menace
Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

## Hylderblade
{B} — Artifact — Equipment — uncommon
Equipped creature gets +3/+1.
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, attach this Equipment to target creature you control.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Tend the Pests
{B}{G} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

## Essence Flux
{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

## Constable of the Realm
{4}{W} — Creature — Giant Soldier — 3/3 — uncommon
Renown 2 (When this creature deals combat damage to a player, if it isn't renowned, put two +1/+1 counters on it and it becomes renowned.)
Whenever one or more +1/+1 counters are put on this creature, exile up to one other target nonland permanent until this creature leaves the battlefield.

## G'raha Tia, Scion Reborn
{W}{U}{B} — Legendary Creature — Cat Wizard — 2/3 — mythic
Lifelink
Throw Wide the Gates — Whenever you cast a noncreature spell, you may pay X life, where X is that spell's mana value. If you do, create a 1/1 colorless Hero creature token and put X +1/+1 counters on it. Do this only once each turn.

## Devouring Hellion
{2}{R} — Creature — Hellion — 2/2 — uncommon
As this creature enters, you may sacrifice any number of creatures and/or planeswalkers. If you do, it enters with twice that many +1/+1 counters on it.

## Vigean Graftmage
{2}{U} — Creature — Vedalken Wizard Mutant — 0/0 — common
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}{U}: Untap target creature with a +1/+1 counter on it.

## Knight of the Last Breath
{5}{W}{B} — Creature — Giant Knight — 4/4 — uncommon
{3}, Sacrifice another nontoken creature: Create a 1/1 white and black Spirit creature token with flying.
Afterlife 3 (When this creature dies, create three 1/1 white and black Spirit creature tokens with flying.)

## Red XIII, Proud Warrior
{1}{R}{G} — Legendary Creature — Beast Warrior — 3/3 — rare
Vigilance, trample
Other modified creatures you control have vigilance and trample. (Equipment, Auras you control, and counters are modifications.)
Cosmo Memory — When Red XIII enters, return target Aura or Equipment card from your graveyard to your hand.

## Mutant's Prey
{G} — Instant — common
Target creature you control with a +1/+1 counter on it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Panicked Bystander // Cackling Culprit
{1}{W} — Creature — Human Peasant // Creature — Human Rogue — 2/2 — uncommon
Whenever this creature or another creature you control dies, you gain 1 life.
At the beginning of your end step, if you gained 3 or more life this turn, transform this creature. // Whenever this creature or another creature you control dies, you gain 1 life.
{1}{B}: This creature gains deathtouch until end of turn.

## Asmira, Holy Avenger
{2}{G}{W} — Legendary Creature — Human Cleric — 2/3 — rare
Flying
At the beginning of each end step, put a +1/+1 counter on Asmira for each creature put into your graveyard from the battlefield this turn.

## Iron Man, Armored Avenger
{3}{U} — Legendary Artifact Creature — Human Hero — 2/2 — rare
Flying
Whenever you draw a card, put a +1/+1 counter on target creature.
Whenever Iron Man attacks, other attacking modified creatures gain flying until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Midgar, City of Mako // Reactor Raid
{2}{B} — Land — Town // Sorcery — Adventure — rare
This land enters tapped.
{T}: Add {B}. // You may sacrifice an artifact or creature. If you do, draw two cards. (Then exile this card. You may play the land later from exile.)

## You're Ambushed on the Road
{W} — Instant — common
Choose one —
• Make a Retreat — Return target creature you control to its owner's hand.
• Stand and Fight — Target creature gets +1/+3 until end of turn.

## Armorcraft Judge
{3}{G} — Creature — Elf Artificer — 3/3 — uncommon
When this creature enters, draw a card for each creature you control with a +1/+1 counter on it.

## Aetherborn Marauder
{3}{B} — Creature — Aetherborn Rogue — 2/2 — uncommon
Flying, lifelink
When this creature enters, move any number of +1/+1 counters from other permanents you control onto this creature.

## Vile Redeemer
{2}{G} — Creature — Eldrazi — 3/3 — rare
Devoid (This card has no color.)
Flash
When you cast this spell, you may pay {C}. If you do, create a 1/1 colorless Eldrazi Scion creature token for each nontoken creature that died under your control this turn. Those tokens have "Sacrifice this token: Add {C}."

## Birthing Ritual
{1}{G} — Enchantment — mythic
At the beginning of your end step, if you control a creature, look at the top seven cards of your library. Then you may sacrifice a creature. If you do, you may put a creature card with mana value X or less from among those cards onto the battlefield, where X is 1 plus the sacrificed creature's mana value. Put the rest on the bottom of your library in a random order.

## Machine Man, Model X-51
{4} — Legendary Artifact Creature — Robot Hero — 2/3 — uncommon
Whenever you cast a noncreature spell, put a +1/+1 counter on Machine Man and he gains flying until end of turn.

## Flash
{1}{U} — Instant — rare
You may put a creature card from your hand onto the battlefield. If you do, sacrifice it unless you pay its mana cost reduced by {2}.

## Contentious Plan
{1}{U} — Sorcery — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Draw a card.

## Eddymurk Crab
{5}{U}{U} — Creature — Elemental Crab — 5/5 — uncommon
Flash
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
This creature enters tapped if it's not your turn.
When this creature enters, tap up to two target creatures.

## Al Bhed Salvagers
{2}{B} — Creature — Human Artificer Warrior — 2/3 — uncommon
Whenever this creature or another creature or artifact you control dies, target opponent loses 1 life and you gain 1 life.

## Overgrowth Elemental
{2}{G} — Creature — Elemental — 3/2 — uncommon
When this creature enters, put a +1/+1 counter on another target Elemental you control.
Whenever another creature you control dies, you gain 1 life. If that creature was an Elemental, put a +1/+1 counter on this creature.

## Echocasting Symposium
{4}{U}{U} — Sorcery — Lesson — mythic
Target player creates a token that's a copy of target creature you control.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Spark Double
{3}{U} — Creature — Illusion — 0/0 — rare
You may have this creature enter as a copy of a creature or planeswalker you control, except it enters with an additional +1/+1 counter on it if it's a creature, it enters with an additional loyalty counter on it if it's a planeswalker, and it isn't legendary.

## Mirror March
{5}{R} — Enchantment — rare
Whenever a nontoken creature you control enters, flip a coin until you lose a flip. For each flip you won, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

## Sadistic Glee
{B} — Enchantment — Aura — common
Enchant creature
Whenever a creature dies, put a +1/+1 counter on enchanted creature.

## Tapestry of the Ages
{4} — Artifact — uncommon
{2}, {T}: Draw a card. Activate only if you've cast a noncreature spell this turn.

## Smoldering Stagecoach
{3}{R} — Artifact — Vehicle — */5 — rare
Smoldering Stagecoach's power is equal to the number of instant and sorcery cards in your graveyard.
Whenever this Vehicle attacks, the next instant spell and the next sorcery spell you cast this turn each have cascade.
Crew 2

## Kardur's Vicious Return
{2}{B}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
II — Each player discards a card.
III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

## Athreos, God of Passage
{1}{W}{B} — Legendary Enchantment Creature — God — 5/4 — mythic
Indestructible
As long as your devotion to white and black is less than seven, Athreos isn't a creature.
Whenever another creature you own dies, return it to your hand unless target opponent pays 3 life.

## Living Tsunami
{2}{U}{U} — Creature — Elemental — 4/4 — uncommon
Flying
At the beginning of your upkeep, sacrifice this creature unless you return a land you control to its owner's hand.

## Merchant of Venom
{3}{B} — Creature — Cat Warlock — 1/1 — rare
Menace
When this creature enters, each player sacrifices a creature of their choice.
Whenever a player sacrifices a permanent, put a +1/+1 counter on this creature.

## Tempest Angler
{1}{U/R}{U/R} — Creature — Otter Wizard — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Ferrafor, Young Yew
{6}{G} — Legendary Creature — Treefolk Druid — 4/7 — rare
When Ferrafor enters, create a number of 1/1 green Saproling creature tokens equal to the number of counters among creatures target player controls.
{T}: Double the number of each kind of counter on target creature.

## Tackle Artist
{3}{R} — Creature — Orc Sorcerer — 4/3 — common
Trample
Opus — Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. If five or more mana was spent to cast that spell, put two +1/+1 counters on this creature instead.

## Ainok Artillerist
{2}{G} — Creature — Dog Archer — 4/1 — common
This creature has reach as long as it has a +1/+1 counter on it. (It can block creatures with flying.)

## Skyskipper Duo
{4}{U} — Creature — Bird Frog — 3/3 — common
Flying
When this creature enters, exile up to one other target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Delta Bloodflies
{1}{B} — Creature — Insect — 1/2 — common
Flying
Whenever this creature attacks, if you control a creature with a counter on it, each opponent loses 1 life.

## Kilo, Apogee Mind
{U}{R}{W} — Legendary Artifact Creature — Robot Artificer — 3/3 — mythic
Haste
Whenever Kilo becomes tapped, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Speed, Young Avenger
{1}{R} — Legendary Creature — Mutant Hero — 2/2 — uncommon
Haste
Whenever you cast a noncreature spell, you may pay {1}. When you do, target creature with haste can't be blocked this turn except by creatures with haste.

## Stitched Drake
{1}{U}{U} — Creature — Zombie Drake — 3/4 — common
As an additional cost to cast this spell, exile a creature card from your graveyard.
Flying

## Abnormal Endurance
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."

## Potioner's Trove
{3} — Artifact — common
{T}: Add one mana of any color.
{T}: You gain 2 life. Activate only if you've cast an instant or sorcery spell this turn.

## Avatar of the Resolute
{G}{G} — Creature — Avatar — 3/2 — rare
Reach, trample
This creature enters with a +1/+1 counter on it for each other creature you control with a +1/+1 counter on it.

## Invasion of Arcavios // Invocation of the Founders
{3}{U}{U} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, search your library, graveyard, and/or outside the game for an instant or sorcery card you own, reveal it, and put it into your hand. If you search your library this way, shuffle. // Whenever you cast an instant or sorcery spell from your hand, you may copy that spell. You may choose new targets for the copy.

## Tasigur, the Golden Fang
{5}{B} — Legendary Creature — Human Shaman — 4/5 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
{2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

## Anchor to Reality
{2}{U}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Search your library for an Equipment or Vehicle card, put that card onto the battlefield, then shuffle. If it has mana value less than the sacrificed permanent's mana value, scry 2.

## Aragorn, Hornburg Hero
{1}{R}{G}{W} — Legendary Creature — Human Soldier — 4/4 — mythic
Attacking creatures you control have first strike and renown 1. (When a creature with renown 1 deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
Whenever a renowned creature you control deals combat damage to a player, double the number of +1/+1 counters on it.

## Shrieking Drake
{U} — Creature — Drake — 1/1 — uncommon
Flying
When this creature enters, return a creature you control to its owner's hand.

## Ruthless Radrat
{1}{B}{B} — Creature — Rat Mutant — 2/2 — uncommon
Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
Menace (This creature can't be blocked except by two or more creatures.)

## Aetherflux Reservoir
{4} — Artifact — rare
Whenever you cast a spell, you gain 1 life for each spell you've cast this turn.
Pay 50 life: This artifact deals 50 damage to any target.

## Xolatoyac, the Smiling Flood
{4}{G}{U} — Legendary Creature — Salamander Serpent — 6/6 — mythic
Whenever Xolatoyac enters or attacks, put a flood counter on target land. That land is an Island in addition to its other types for as long as it has a flood counter on it.
At the beginning of your end step, untap each permanent you control with a counter on it.

## Spellheart Chimera
{1}{U}{R} — Creature — Chimera — */3 — uncommon
Flying, trample
Spellheart Chimera's power is equal to the number of instant and sorcery cards in your graveyard.

## Supplant Form
{4}{U}{U} — Instant — rare
Return target creature to its owner's hand. You create a token that's a copy of that creature.

## Nurturing Pixie
{W} — Creature — Faerie Rogue — 1/1 — uncommon
Flying
When this creature enters, return up to one target non-Faerie, nonland permanent you control to its owner's hand. If a permanent was returned this way, put a +1/+1 counter on this creature.

## Delina, Wild Mage
{3}{R} — Legendary Creature — Elf Shaman — 3/2 — rare
Whenever Delina attacks, choose target creature you control, then roll a d20.
1—14 | Create a tapped and attacking token that's a copy of that creature, except it's not legendary and it has "At end of combat, exile this token."
15—20 | Create one of those tokens. You may roll again.

## Murktide Regent
{5}{U}{U} — Creature — Dragon — 3/3 — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
This creature enters with a +1/+1 counter on it for each instant and sorcery card exiled with it.
Whenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on this creature.

## Nissa's Judgment
{4}{G} — Sorcery — uncommon
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Choose up to one target creature an opponent controls. Each creature you control with a +1/+1 counter on it deals damage equal to its power to that creature.

## Keldon Flamesage
{2}{R} — Creature — Human Shaman — 2/3 — rare
Enlist
Whenever this creature attacks, look at the top X cards of your library, where X is this creature's power. You may exile an instant or sorcery card with mana value X or less from among them. Put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.

## Gideon's Phalanx
{5}{W}{W} — Instant — rare
Create four 2/2 white Knight creature tokens with vigilance.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, creatures you control gain indestructible until end of turn.

## Evolving Door
{2}{G} — Artifact — rare
{1}, {T}, Sacrifice a creature: Count the colors of the sacrificed creature, then search your library for a creature card that's exactly that many colors plus one. Exile that card, then shuffle. You may cast the exiled card. Activate only as a sorcery.

## Scuttletide
{1}{U} — Enchantment — uncommon
{1}, Discard a card: Create a 0/3 blue Crab creature token.
Delirium — Crabs you control get +1/+1 as long as there are four or more card types among cards in your graveyard.

## Aisha of Sparks and Smoke
{1}{R}{R} — Legendary Creature — Human Warrior — 4/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{R/W}: Aisha of Sparks and Smoke gains first strike until end of turn.
Whenever Aisha deals combat damage, you may cast a sorcery spell from your hand with mana value less than or equal to that damage without paying its mana cost.

## Training Regimen
{3}{G} — Enchantment — uncommon
Creatures you control with +1/+1 counters on them have trample.
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.

## Mimic Vat
{3} — Artifact — rare
Imprint — Whenever a nontoken creature dies, you may exile that card. If you do, return each other card exiled with this artifact to its owner's graveyard.
{3}, {T}: Create a token that's a copy of a card exiled with this artifact. It gains haste. Exile it at the beginning of the next end step.

## Voldaren Bloodcaster // Bloodbat Summoner
{1}{B} — Creature — Vampire Wizard // Creature — Vampire Wizard — 2/1 — rare
Flying
Whenever this creature or another nontoken creature you control dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you create a Blood token, if you control five or more Blood tokens, transform this creature. // Flying
At the beginning of combat on your turn, up to one target Blood token you control becomes a 2/2 black Bat creature with flying and haste in addition to its other types.

## Thassa, Deep-Dwelling
{3}{U} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to blue is less than five, Thassa isn't a creature.
At the beginning of your end step, exile up to one other target creature you control, then return that card to the battlefield under your control.
{3}{U}: Tap another target creature.

## Gray and Adira, Forever Joined
{2}{U/R}{U/R} — Legendary Creature — Trill Human Officer — 2/3 — uncommon
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a token that's a copy of target creature you control, except it isn't legendary. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Catapult Fodder // Catapult Captain
{2}{B} — Creature — Zombie // Creature — Zombie — 1/5 — uncommon
At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

## Cyclops Electromancer
{4}{R} — Creature — Cyclops Wizard — 4/2 — common
When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of instant and sorcery cards in your graveyard.

## Arna Kennerüd, Skycaptain
{2}{W}{U}{B} — Legendary Creature — Human Knight — 4/4 — mythic
Flying, lifelink
Ward—Discard a card.
Whenever a modified creature you control attacks, double the number of each kind of counter on it. Then for each nontoken permanent attached to it, create a token that's a copy of that permanent attached to that creature.

## Titanic Brawl
{1}{G} — Instant — common
This spell costs {1} less to cast if it targets a creature you control with a +1/+1 counter on it.
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Prismari Pledgemage
{U/R}{U/R} — Creature — Orc Wizard — 3/3 — common
Defender
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature can attack this turn as though it didn't have defender.

## Necromantic Summons
{4}{B} — Sorcery — uncommon
Put target creature card from a graveyard onto the battlefield under your control.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, that creature enters with two additional +1/+1 counters on it.

## High-Society Hunter
{3}{B}{B} — Creature — Vampire Noble — 5/3 — rare
Flying
Whenever this creature attacks, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature.
Whenever another nontoken creature dies, draw a card.

## The Clone Saga
{3}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Surveil 3.
II — When you next cast a creature spell this turn, copy it, except the copy isn't legendary.
III — Choose a card name. Whenever a creature with the chosen name deals combat damage to a player this turn, draw a card.

## Venom, Eddie Brock
{4}{B}{B} — Legendary Creature — Symbiote Villain — 6/4 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature dies, put a +1/+1 counter on Venom. If that creature was a Villain, draw a card.

## Urborg Scavengers
{2}{B} — Creature — Spirit — 2/2 — rare
Whenever this creature enters or attacks, exile target card from a graveyard. Put a +1/+1 counter on this creature.
This creature has flying as long as a card exiled with it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance.

## Shivan Wurm
{3}{R}{G} — Creature — Wurm — 7/7 — rare
Trample
When this creature enters, return a red or green creature you control to its owner's hand.

## Olórin's Searing Light
{2}{R}{W} — Instant — rare
Each opponent exiles a creature with the greatest power among creatures that player controls.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Olórin's Searing Light deals damage to each opponent equal to the power of the creature they exiled.

## Transmogrant Altar
{3} — Artifact — uncommon
{B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
{2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

## Dead Drop
{9}{B} — Sorcery — uncommon
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Target player sacrifices two creatures of their choice.

## Cackling Counterpart
{1}{U}{U} — Instant — uncommon
Create a token that's a copy of target creature you control.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Bolrac-Clan Crusher
{3}{R}{G} — Creature — Ogre Warrior — 4/4 — uncommon
{T}, Remove a +1/+1 counter from a creature you control: This creature deals 2 damage to any target.

## Fantastic Elasticity
{2}{U} — Sorcery — rare
Choose one —
• Return target nonland permanent to its owner's hand.
• Return target instant or sorcery card from your graveyard to your hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Equilibrium
{1}{U}{U} — Enchantment — rare
Whenever you cast a creature spell, you may pay {1}. If you do, return target creature to its owner's hand.

## Cabal Therapy
{B} — Sorcery — uncommon
Choose a nonland card name. Target player reveals their hand and discards all cards with that name.
Flashback—Sacrifice a creature. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Dreaded Bat-Cloud
{4}{B} — Creature — Bat — 4/2 — uncommon
This spell costs {3} less to cast if a creature died this turn.
Flying, deathtouch

## Lyse Hext
{1}{W}{U} — Legendary Creature — Human Rebel Monk — 2/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Noncreature spells you cast cost {1} less to cast.
As long as you've cast two or more noncreature spells this turn, Lyse Hext has double strike.

## Rottenmouth Viper
{5}{B} — Creature — Elemental Snake — 6/6 — mythic
As an additional cost to cast this spell, you may sacrifice any number of nonland permanents. This spell costs {1} less to cast for each permanent sacrificed this way.
Whenever this creature enters or attacks, put a blight counter on it. Then for each blight counter on it, each opponent loses 4 life unless that player sacrifices a nonland permanent of their choice or discards a card.

## Wishing Well
{3}{U} — Artifact — rare
{T}: Put a coin counter on this artifact. When you do, you may cast target instant or sorcery card with mana value equal to the number of coin counters on this artifact from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

## Extricator of Sin // Extricator of Flesh
{2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror — 0/3 — uncommon
When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
{2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

## Sprouting Vines
{2}{G} — Instant — common
Search your library for a basic land card, reveal that card, put it into your hand, then shuffle.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Zephyr Scribe
{2}{U} — Creature — Human Monk — 2/1 — common
{U}, {T}: Draw a card, then discard a card.
Whenever you cast a noncreature spell, untap this creature.

## Myrkul, Lord of Bones
{4}{W}{B}{G} — Legendary Creature — God — 7/5 — rare
As long as your life total is less than or equal to half your starting life total, Myrkul has indestructible.
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that card, except it's an enchantment and loses all other card types.

## Repeated Reverberation
{2}{R}{R} — Instant — rare
When you next cast an instant spell, cast a sorcery spell, or activate a loyalty ability this turn, copy that spell or ability twice. You may choose new targets for the copies.

## Invade the City
{1}{U}{R} — Sorcery — uncommon
Amass Zombies X, where X is the number of instant and sorcery cards in your graveyard. (Put X +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Staff of Compleation
{3} — Artifact — mythic
{T}, Pay 1 life: Destroy target permanent you own.
{T}, Pay 2 life: Add one mana of any color.
{T}, Pay 3 life: Proliferate.
{T}, Pay 4 life: Draw a card.
{5}: Untap this artifact.

## Geist of Saint Thalia
{1}{U} — Legendary Creature — Spirit Cleric — 1/2 — uncommon
Flying
Noncreature spells you cast cost {1} less to cast.

## Tributary Instructor
{3}{G} — Creature — Merfolk Shaman — 4/4 — rare
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Niko, Light of Hope
{2}{W}{U} — Legendary Creature — Human Wizard — 3/4 — mythic
When Niko enters, create two Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
{2}, {T}: Exile target nonlegendary creature you control. Shards you control become copies of it until the next end step. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Egon, God of Death // Throne of Death
{2}{B} — Legendary Creature — God // Legendary Artifact — 6/6 — rare
Deathtouch
At the beginning of your upkeep, exile two cards from your graveyard. If you can't, sacrifice Egon and draw a card. // At the beginning of your upkeep, mill a card.
{2}{B}, {T}, Exile a creature card from your graveyard: Draw a card.

## Furnace Celebration
{1}{R}{R} — Enchantment — uncommon
Whenever you sacrifice another permanent, you may pay {2}. If you do, this enchantment deals 2 damage to any target.

## Rally the Galadhrim
{2}{G}{U} — Sorcery — rare
Create a token that's a copy of target creature you control.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Fear of Isolation
{1}{U} — Enchantment Creature — Nightmare — 2/3 — uncommon
As an additional cost to cast this spell, return a permanent you control to its owner's hand.
Flying

## Immolating Gyre
{4}{R}{R} — Sorcery — mythic
Immolating Gyre deals X damage to each creature and planeswalker you don't control, where X is the number of instant and sorcery cards in your graveyard.

## Badgermole
{4}{G} — Creature — Badger Mole — 4/4 — common
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Creatures you control with +1/+1 counters on them have trample.

## The Meathook Massacre
{X}{B}{B} — Legendary Enchantment — mythic
When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
Whenever a creature you control dies, each opponent loses 1 life.
Whenever a creature an opponent controls dies, you gain 1 life.

## Tom, Bert, and William
{3}{B}{G} — Legendary Creature — Troll — 5/5 — rare
{1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

## Wandering Mind
{1}{U}{R} — Creature — Horror — 2/1 — uncommon
Flying
When this creature enters, look at the top six cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## The Guardian of Forever
{3} — Legendary Artifact Creature — Construct — 0/6 — rare
Defender
{4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Rise from the Tides
{5}{U} — Sorcery — uncommon
Create a tapped 2/2 black Zombie creature token for each instant and sorcery card in your graveyard.

## Bloodfire Enforcers
{3}{R} — Creature — Human Monk — 5/2 — uncommon
This creature has first strike and trample as long as an instant card and a sorcery card are in your graveyard.

## Lasting Tarfire
{1}{R} — Enchantment — uncommon
At the beginning of each end step, if you put a counter on a creature this turn, this enchantment deals 2 damage to each opponent.

## Blood Aspirant
{1}{R} — Creature — Satyr Berserker — 1/1 — common
Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
{1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

## Sudden Insight
{4}{U}{U} — Instant — uncommon
Draw a card for each different mana value among nonland cards in your graveyard.

## Repudiate // Replicate
{G/U}{G/U} // {1}{G}{U} — Instant // Sorcery — rare
Counter target activated or triggered ability. (Mana abilities can't be targeted.) // Create a token that's a copy of target creature you control.

## Variable Chaser // Arc of Fortune
{2}{U} // {2}{U} — Creature — Human Wizard // Sorcery — 2/3 — rare
Flying, prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each player may discard their hand and draw seven cards.

## Blade of the Bloodchief
{1} — Artifact — Equipment — rare
Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead.
Equip {1}

## Bite Down on Crime
{3}{G} — Sorcery — common
As an additional cost to cast this spell, you may collect evidence 6. This spell costs {2} less to cast if evidence was collected. (To collect evidence 6, exile cards with total mana value 6 or greater from your graveyard.)
Target creature you control gets +2/+0 until end of turn. It deals damage equal to its power to target creature you don't control.

## Wildfire Devils
{3}{R} — Creature — Devil — 4/2 — rare
When this creature enters and at the beginning of your upkeep, choose a player at random. That player exiles an instant or sorcery card from their graveyard. Copy that card. You may cast the copy without paying its mana cost.

## Octavia, Living Thesis
{8}{U}{U} — Legendary Creature — Elemental Octopus — 8/8 — rare
This spell costs {8} less to cast if you have eight or more instant and/or sorcery cards in your graveyard.
Ward {8}
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature has base power and toughness 8/8 until end of turn.

## Corpseberry Cultivator
{1}{B/G}{B/G} — Creature — Squirrel Warlock — 2/3 — common
At the beginning of combat on your turn, you may forage. (Exile three cards from your graveyard or sacrifice a Food.)
Whenever you forage, put a +1/+1 counter on this creature.

## Ahriman
{2}{B} — Creature — Eye Horror — 2/2 — common
Flying, deathtouch
{3}, Sacrifice another creature or artifact: Draw a card.

## Aethersquall Ancient
{5}{U}{U} — Creature — Leviathan — 6/6 — rare
Flying
At the beginning of your upkeep, you get {E}{E}{E} (three energy counters).
Pay eight {E}: Return all other creatures to their owners' hands. Activate only as a sorcery.

## Ravenous Rotbelly
{4}{B} — Creature — Zombie Horror — 4/5 — rare
When this creature enters, you may sacrifice up to three Zombies. When you sacrifice one or more Zombies this way, each opponent sacrifices that many creatures of their choice.

## Contractual Safeguard
{2}{W} — Instant — rare
Addendum — If you cast this spell during your main phase, put a shield counter on a creature you control. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Choose a kind of counter on a creature you control. Put a counter of that kind on each other creature you control.

## Ironheart, Clever Champion
{4}{U} — Legendary Artifact Creature — Human Hero — 3/4 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Flying
Noncreature spells you cast have improvise.

## Gift of Doom
{4}{B} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has deathtouch and indestructible.
Morph—Sacrifice another creature. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
As this Aura is turned face up, you may attach it to a creature.

## Fire Lord Ozai
{3}{B} — Legendary Creature — Human Noble — 4/4 — mythic
Whenever Fire Lord Ozai attacks, you may sacrifice another creature. If you do, add an amount of {R} equal to the sacrificed creature's power. Until end of combat, you don't lose this mana as steps end.
{6}: Exile the top card of each opponent's library. Until end of turn, you may play one of those cards without paying its mana cost.

## Sample Collector
{2}{G} — Creature — Troll Detective — 2/3 — uncommon
Whenever this creature attacks, you may collect evidence 3. When you do, put a +1/+1 counter on target creature you control. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

## Woodland Bellower
{4}{G}{G} — Creature — Beast — 6/5 — mythic
When this creature enters, you may search your library for a nonlegendary green creature card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Backstreet Bruiser
{1}{U} — Creature — Octopus Rogue — 3/3 — common
Defender
As long as there are two or more counters among creatures you control, this creature can attack as though it didn't have defender.

## Ingenious Skaab
{2}{U} — Creature — Zombie Horror — 2/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{U}: This creature gets +1/-1 until end of turn.

## Skirsdag High Priest
{1}{B} — Creature — Human Cleric — 1/2 — rare
Morbid — {T}, Tap two untapped creatures you control: Create a 5/5 black Demon creature token with flying. Activate only if a creature died this turn.

## Heirloom Auntie
{2}{B} — Creature — Goblin Warlock — 4/4 — common
This creature enters with two -1/-1 counters on it.
Whenever another creature you control dies, surveil 1, then remove a -1/-1 counter from this creature. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Thundertrap Trainer
{1}{U} — Creature — Otter Wizard — 1/2 — rare
Offspring {4} (You may pay an additional {4} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Wee Dragonauts
{1}{U}{R} — Creature — Faerie Wizard — 1/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Dueling Coach
{3}{W} — Creature — Human Monk — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
{4}{W}, {T}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Rune-Brand Juggler
{B}{R} — Creature — Human Shaman — 2/2 — uncommon
When this creature enters, suspect up to one target creature you control. (A suspected creature has menace and can't block.)
{3}{B}{R}, Sacrifice a suspected creature: Target creature gets -5/-5 until end of turn.

## Jar of Eyeballs
{3} — Artifact — rare
Whenever a creature you control dies, put two eyeball counters on this artifact.
{3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

## Serum-Core Chimera
{2}{U}{R} — Creature — Phyrexian Chimera — 2/4 — uncommon
Flying
Whenever you cast a noncreature spell, put an oil counter on this creature.
Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

## Kindly Stranger // Demon-Possessed Witch
{2}{B} — Creature — Human // Creature — Human Shaman — 2/3 — uncommon
Delirium — {2}{B}: Transform this creature. Activate only if there are four or more card types among cards in your graveyard. // When this creature transforms into Demon-Possessed Witch, you may destroy target creature.

## Duelist of the Mind
{1}{U} — Creature — Human Advisor — */3 — rare
Flying, vigilance
Duelist of the Mind's power is equal to the number of cards you've drawn this turn.
Whenever you commit a crime, you may draw a card. If you do, discard a card. This ability triggers only once each turn.

## Stormchaser's Talent
{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 1/1 blue and red Otter creature token with prowess.
{3}{U}: Level 2
When this Class becomes level 2, return target instant or sorcery card from your graveyard to your hand.
{5}{U}: Level 3
Whenever you cast an instant or sorcery spell, create a 1/1 blue and red Otter creature token with prowess.

## Tellah, Great Sage
{3}{U}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Whenever you cast a noncreature spell, create a 1/1 colorless Hero creature token. If four or more mana was spent to cast that spell, draw two cards. If eight or more mana was spent to cast that spell, sacrifice Tellah and it deals that much damage to each opponent.

## Drown in Ichor
{1}{B} — Sorcery — uncommon
Target creature gets -4/-4 until end of turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Falkenrath Torturer
{2}{B} — Creature — Vampire — 2/1 — common
Sacrifice a creature: This creature gains flying until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

## Pearl Lake Ancient
{5}{U}{U} — Creature — Leviathan — 6/7 — mythic
Flash
This spell can't be countered.
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Return three lands you control to their owner's hand: Return this creature to its owner's hand.

## Pridemalkin
{2}{G} — Creature — Cat — 2/1 — common
When this creature enters, put a +1/+1 counter on target creature you control.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Wanderer's Strike
{4}{W} — Sorcery — common
Exile target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Wickerfolk Indomitable
{3}{B} — Artifact Creature — Scarecrow — 4/3 — uncommon
You may cast this card from your graveyard by paying 2 life and sacrificing an artifact or creature in addition to paying its other costs.

## Bilbo, Retired Burglar
{1}{U}{R} — Legendary Creature — Halfling Rogue — 1/3 — uncommon
When Bilbo enters or leaves the battlefield, the Ring tempts you.
Whenever Bilbo deals combat damage to a player, create a Treasure token.

## Disruptor of Currents
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — rare
Flash
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, return up to one other target nonland permanent to its owner's hand.

## Wirewood Symbiote
{G} — Creature — Insect — 1/1 — uncommon
Return an Elf you control to its owner's hand: Untap target creature. Activate only once each turn.

## Anafenza, Unyielding Lineage
{2}{W} — Legendary Creature — Spirit Soldier — 2/2 — rare
Flash
First strike
Whenever another nontoken creature you control dies, Anafenza endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

## Chandra, Hope's Beacon
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
Whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy. This ability triggers only once each turn.
+2: Add two mana in any combination of colors.
+1: Exile the top five cards of your library. Until the end of your next turn, you may cast an instant or sorcery spell from among those exiled cards.
−X: Chandra deals X damage to each of up to two targets.

## Mowu, Loyal Companion
{3}{G} — Legendary Creature — Dog — 3/3 — uncommon
Vigilance, trample
If one or more +1/+1 counters would be put on Mowu, that many plus one +1/+1 counters are put on it instead.
