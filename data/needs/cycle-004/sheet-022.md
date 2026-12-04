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

## Artisan of Forms
{1}{U} — Creature — Human Wizard — 1/1 — rare
Heroic — Whenever you cast a spell that targets this creature, you may have this creature become a copy of target creature, except it has this ability.

## Marwyn, the Nurturer
{2}{G} — Legendary Creature — Elf Druid — 1/1 — rare
Whenever another Elf you control enters, put a +1/+1 counter on Marwyn.
{T}: Add an amount of {G} equal to Marwyn's power.

## Mouth of Ronom
(no cost) — Snow Land — uncommon
{T}: Add {C}.
{4}{S}, {T}, Sacrifice this land: It deals 4 damage to target creature. ({S} can be paid with one mana from a snow source.)

## Mauhúr, Uruk-hai Captain
{B}{R} — Legendary Creature — Orc Soldier — 2/2 — uncommon
Menace
If one or more +1/+1 counters would be put on an Army, Goblin, or Orc you control, that many plus one +1/+1 counters are put on it instead.

## Dovin's Automaton
{4} — Artifact Creature — Homunculus — 3/3 — uncommon
As long as you control a Dovin planeswalker, this creature gets +2/+2 and has vigilance. (Attacking doesn't cause it to tap.)

## Teardrop Kami
{U} — Creature — Spirit — 1/1 — common
Sacrifice this creature: You may tap or untap target creature.

## Unmarked Grave
{1}{B} — Sorcery — rare
Search your library for a nonlegendary card, put that card into your graveyard, then shuffle.

## Cavern Harpy
{U}{B} — Creature — Harpy Beast — 2/1 — common
Flying
When this creature enters, return a blue or black creature you control to its owner's hand.
Pay 1 life: Return this creature to its owner's hand.

## Sting, Bilbo's Sword
{2} — Legendary Artifact — Equipment — rare
Flash
When Sting enters, put a hone counter on Sting for each creature target opponent controls. Attach Sting to up to one target creature you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)
Equip {3}

## Masked Blackguard
{1}{B} — Creature — Human Rogue — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.)
{2}{B}: This creature gets +1/+1 until end of turn.

## Prismari Command
{1}{U}{R} — Instant — rare
Choose two —
• Prismari Command deals 2 damage to any target.
• Target player draws two cards, then discards two cards.
• Target player creates a Treasure token.
• Destroy target artifact.

## Mastery of the Unseen
{1}{W} — Enchantment — rare
Whenever a permanent you control is turned face up, you gain 1 life for each creature you control.
{3}{W}: Manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Rage Forger
{2}{R} — Creature — Elemental Shaman — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on each other Shaman creature you control.
Whenever a creature you control with a +1/+1 counter on it attacks, you may have that creature deal 1 damage to target player or planeswalker.

## Corpse Cur
{4} — Artifact Creature — Phyrexian Dog — 2/2 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
When this creature enters, you may return target creature card with infect from your graveyard to your hand.

## Rielle, the Everwise
{1}{U}{R} — Legendary Creature — Human Wizard — 0/3 — mythic
Rielle gets +1/+0 for each instant and sorcery card in your graveyard.
Whenever you discard one or more cards for the first time each turn, draw that many cards.

## Cephalid Vandal
{1}{U} — Creature — Octopus Rogue — 1/1 — rare
At the beginning of your upkeep, put a shred counter on this creature. Then mill a card for each shred counter on this creature.

## Exterminatus
{5}{W}{B} — Sorcery — rare
Nonland permanents your opponents control lose indestructible until end of turn.
Destroy all nonland permanents.

## Vizier of Many Faces
{2}{U}{U} — Creature — Shapeshifter Cleric — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except if this creature was embalmed, the token has no mana cost, it's white, and it's a Zombie in addition to its other types.
Embalm {3}{U}{U}

## Wanted Griffin
{3}{W} — Creature — Griffin — 3/2 — common
Flying
When this creature dies, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Ivy Lane Denizen
{3}{G} — Creature — Elf Warrior — 2/3 — common
Whenever another green creature you control enters, put a +1/+1 counter on target creature.

## Sunset Revelry
{1}{W} — Sorcery — uncommon
If an opponent has more life than you, you gain 4 life.
If an opponent controls more creatures than you, create two 1/1 white Human creature tokens.
If an opponent has more cards in hand than you, draw a card.

## Sergeant John Benton
{1}{G}{W} — Legendary Creature — Human Soldier — 2/4 — rare
Trample, haste
Share Intelligence — Whenever Sergeant John Benton deals combat damage to a player, you and that player each draw that many cards.

## Nova Cleric
{W} — Creature — Human Cleric — 1/2 — uncommon
{2}{W}, {T}, Sacrifice this creature: Destroy all enchantments.

## Thornado
{2}{G} — Instant — common
Destroy target creature with flying.
Cycling {1}{G} ({1}{G}, Discard this card: Draw a card.)

## Goblin Elite Infantry
{1}{R} — Creature — Goblin Warrior — 2/2 — common
Whenever this creature blocks or becomes blocked, it gets -1/-1 until end of turn.

## Arms Race
{3}{R} — Enchantment — uncommon
{3}{R}: You may put an artifact card from your hand onto the battlefield. That artifact gains haste. Sacrifice it at the beginning of the next end step.

## Poison the Well
{2}{B/R}{B/R} — Sorcery — common
Destroy target land. Poison the Well deals 2 damage to that land's controller.

## Gravkill
{3}{B} — Instant — common
Exile target creature or Spacecraft.

## Dewdrop Cure
{2}{W} — Sorcery — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Return up to two target creature cards each with mana value 2 or less from your graveyard to the battlefield. If the gift was promised, instead return up to three target creature cards each with mana value 2 or less from your graveyard to the battlefield.

## Swiftwing Assailant
{3}{W} — Creature — Bird Warrior — 3/3 — common
Flying
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — This creature gets +0/+1 and has vigilance.

## Flame Lash
{3}{R} — Instant — common
Flame Lash deals 4 damage to any target.

## Armory Guard
{3}{W} — Creature — Giant Soldier — 2/5 — common
This creature has vigilance as long as you control a Gate.

## Eyeblight Massacre
{2}{B}{B} — Sorcery — uncommon
Non-Elf creatures get -2/-2 until end of turn.

## Callous Sell-Sword // Burn Together
{1}{B} // {R} — Creature — Human Soldier // Sorcery — Adventure — 2/2 — uncommon
This creature enters with a +1/+1 counter on it for each creature that died under your control this turn. // Target creature you control deals damage equal to its power to any other target. Then sacrifice it.

## Rimebound Dead
{B} — Snow Creature — Skeleton — 1/1 — common
{S}: Regenerate this creature. ({S} can be paid with one mana from a snow source.)

## Aria of Flame
{2}{R} — Enchantment — rare
When this enchantment enters, each opponent gains 10 life.
Whenever you cast an instant or sorcery spell, put a verse counter on this enchantment, then it deals damage equal to the number of verse counters on it to target player or planeswalker.

## Helitrooper
{1}{W} — Creature — Human Soldier — 1/2 — rare
Flying
Whenever this creature attacks, another target attacking creature gains flying until end of turn.
Equip abilities you activate that target this creature cost {2} less to activate.

## Medic's Kitesail
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## River Song's Diary
{3} — Artifact — Book — rare
Imprint — Whenever a player casts an instant or sorcery spell from their hand, exile it instead of putting it into a graveyard as it resolves.
At the beginning of your upkeep, if there are four or more cards exiled with this artifact, choose one of them at random. You may cast it without paying its mana cost.

## Celeborn the Wise
{3}{G} — Legendary Creature — Elf Noble — 3/3 — uncommon
Whenever you attack with one or more Elves, scry 1.
Whenever you scry, Celeborn gets +1/+1 until end of turn for each card looked at while scrying this way.

## Battlefield Improvisation
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. If that creature is attacking, you may attach any number of Equipment you control to it.

## Cynette, Jelly Drover
{3}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
When Cynette enters or dies, create a 1/1 blue Jellyfish creature token with flying.
Creatures you control with flying get +1/+1.

## Chimney Imp
{4}{B} — Creature — Imp — 1/2 — common
Flying
When this creature dies, target opponent puts a card from their hand on top of their library.

## Hot Soup
{1} — Artifact — Equipment — uncommon
Equipped creature can't be blocked.
Whenever equipped creature is dealt damage, destroy it.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Zephyr Winder
{1}{U} — Creature — Elemental — 2/1 — common
Flying
Whenever this creature deals combat damage to a player, untap up to one target creature.

## Keeper of Secrets
{5}{R} — Creature — Demon — 6/4 — rare
First strike, haste
Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

## Papercraft Decoy
{2} — Artifact Creature — Frog — 2/1 — common
When this creature leaves the battlefield, you may pay {2}. If you do, draw a card.

## Whimwader
{4}{U} — Creature — Elemental — 6/4 — common
This creature can't attack unless defending player controls a blue permanent.

## Wormfang Manta
{5}{U}{U} — Creature — Nightmare Fish Beast — 6/1 — rare
Flying
When this creature enters, you skip your next turn.
When this creature leaves the battlefield, you take an extra turn after this one.

## Path of Mettle // Metzali, Tower of Triumph
{R}{W} — Legendary Enchantment // Legendary Land — rare
When Path of Mettle enters, it deals 1 damage to each creature that doesn't have first strike, double strike, vigilance, or haste.
Whenever you attack with at least two creatures that have first strike, double strike, vigilance, and/or haste, transform Path of Mettle. // (Transforms from Path of Mettle.)
{T}: Add one mana of any color.
{1}{R}, {T}: Metzali deals 2 damage to each opponent.
{2}{W}, {T}: Choose a creature at random that attacked this turn. Destroy that creature.

## Rosethorn Acolyte // Seasonal Ritual
{2}{G} // {G} — Creature — Elf Druid // Sorcery — Adventure — 2/3 — common
{T}: Add one mana of any color. // Add one mana of any color. (Then exile this card. You may cast the creature later from exile.)

## Hollowhenge Spirit
{3}{W} — Creature — Spirit — 2/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
When this creature enters, remove target attacking or blocking creature from combat.

## Galadriel of Lothlórien
{1}{G}{U} — Legendary Creature — Elf Noble — 3/3 — rare
Whenever the Ring tempts you, if you chose a creature other than Galadriel as your Ring-bearer, scry 3.
Whenever you scry, you may reveal the top card of your library. If a land card is revealed this way, put it onto the battlefield tapped.

## Gryffwing Cavalry
{3}{W} — Creature — Human Knight — 2/2 — uncommon
Flying
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever this creature attacks, you may pay {1}{W}. If you do, target attacking creature without flying gains flying until end of turn.

## Plan for All Outcomes
{3}{U} — Enchantment — uncommon
When this enchantment enters, the owner of up to one other target nonland permanent puts it on their choice of the top or bottom of their library.
Whenever you cast your first noncreature spell each turn, empower Jace 1. (Put a loyalty counter on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Tsabo Tavoc
{5}{B}{R} — Legendary Creature — Phyrexian Horror — 7/4 — rare
First strike, protection from legendary creatures
{B}{B}, {T}: Destroy target legendary creature. It can't be regenerated.

## Kumano Faces Kakkazan // Etching of Kumano
{R} — Enchantment — Saga // Enchantment Creature — Human Shaman — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — This Saga deals 1 damage to each opponent and each planeswalker they control.
II — When you next cast a creature spell this turn, that creature enters with an additional +1/+1 counter on it.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Haste
If a creature dealt damage this turn by a source you controlled would die, exile it instead.

## Senu, Keen-Eyed Protector
{1}{W} — Legendary Creature — Bird Scout — 2/1 — rare
Flying, vigilance
{T}, Exile Senu: You gain 2 life and scry 2.
When a legendary creature you control attacks and isn't blocked, if this card is exiled, put it onto the battlefield attacking.

## Boosted Sloop
{1}{U}{R} — Artifact — Vehicle — 3/3 — uncommon
Menace
Whenever you attack, draw a card, then discard a card.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Kronch Wrangler
{1}{G} — Creature — Human Warrior — 2/1 — common
Trample
Whenever a creature you control with power 4 or greater enters, put a +1/+1 counter on this creature.

## Dismiss
{2}{U}{U} — Instant — uncommon
Counter target spell.
Draw a card.

## Waterkin Shaman
{1}{U} — Creature — Elemental Shaman — 2/1 — common
Whenever a creature you control with flying enters, this creature gets +1/+1 until end of turn.

## Accelerate
{1}{R} — Instant — common
Target creature gains haste until end of turn.
Draw a card.

## Syr Vondam, Sunstar Exemplar
{W}{B} — Legendary Creature — Human Knight — 2/2 — rare
Vigilance, menace
Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

## Berserkers' Onslaught
{3}{R}{R} — Enchantment — rare
Attacking creatures you control have double strike.

## Trygon Predator
{1}{G}{U} — Creature — Beast — 2/3 — uncommon
Flying
Whenever this creature deals combat damage to a player, you may destroy target artifact or enchantment that player controls.

## Ghoulcaller's Bell
{1} — Artifact — common
{T}: Each player mills a card.

## Atraxa's Skitterfang
{3} — Artifact Creature — Phyrexian Insect — 2/2 — uncommon
This creature enters with three oil counters on it.
At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

## Ashiok's Forerunner
{3}{U}{B} — Creature — Human Wizard — 3/3 — rare
Flash
When this creature enters, you may search your library and/or graveyard for a card named Ashiok, Sculptor of Fears, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Immaculate Magistrate
{3}{G} — Creature — Elf Shaman — 2/2 — rare
{T}: Put a +1/+1 counter on target creature for each Elf you control.

## Ambling Stormshell
{3}{U}{U} — Creature — Turtle — 5/9 — rare
Ward {2}
Whenever this creature attacks, put three stun counters on it and draw three cards. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you cast a Turtle spell, untap this creature.

## Diamond Mare
{2} — Artifact Creature — Horse — 1/3 — uncommon
As this creature enters, choose a color.
Whenever you cast a spell of the chosen color, you gain 1 life.

## Horrifying Revelation
{B} — Sorcery — common
Target player discards a card, then mills a card.

## Jace, Mirror Mage
{1}{U}{U} — Legendary Planeswalker — Jace — mythic
Kicker {2}
When Jace enters, if Jace was kicked, create a token that's a copy of Jace, except it's not legendary and its starting loyalty is 1.
+1: Scry 2.
0: Draw a card and reveal it. Remove a number of loyalty counters equal to that card's mana value from Jace.

## Agonasaur Rex
{3}{G}{G} — Creature — Dinosaur — 8/8 — rare
Trample
Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)
When you cycle this card, put two +1/+1 counters on up to one target creature or Vehicle. It gains trample and indestructible until end of turn.

## Stonewise Fortifier
{1}{W} — Creature — Human Wizard — 2/2 — common
{4}{W}: Prevent all damage that would be dealt to this creature by target creature this turn.

## Aerith Rescue Mission
{3}{W} — Sorcery — common
Choose one —
• Take the Elevator — Create three 1/1 colorless Hero creature tokens.
• Take 59 Flights of Stairs — Tap up to three target creatures. Put a stun counter on one of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Pathbreaker Wurm
{4}{G}{G} — Creature — Wurm — 6/4 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have trample.

## Valakut, the Molten Pinnacle
(no cost) — Land — rare
This land enters tapped.
Whenever a Mountain you control enters, if you control at least five other Mountains, you may have this land deal 3 damage to any target.
{T}: Add {R}.

## Rootweaver Druid
{2}{G} — Creature — Elf Druid — 2/1 — rare
When this creature enters, each opponent may search their library for up to three basic land cards. They each put one of those cards onto the battlefield tapped under your control and the rest onto the battlefield tapped under their control. Then each player who searched their library this way shuffles.

## Descendant of Kiyomaro
{1}{W}{W} — Creature — Human Soldier — 2/3 — uncommon
As long as you have more cards in hand than each opponent, this creature gets +1/+2 and has "Whenever this creature deals combat damage, you gain 3 life."

## Cerulean Drake
{1}{U} — Creature — Drake — 1/1 — uncommon
Flying
Protection from red (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything red.)
Sacrifice this creature: Counter target spell that targets you.

## Shelob, Child of Ungoliant
{4}{B}{G} — Legendary Creature — Spider Demon — 8/8 — rare
Deathtouch, ward {2}
Other Spiders you control have deathtouch and ward {2}.
Whenever another creature dealt damage this turn by a Spider you controlled dies, create a token that's a copy of that creature, except it's a Food artifact with "{2}, {T}, Sacrifice this token: You gain 3 life," and it loses all other card types.

## Lay Claim
{5}{U}{U} — Enchantment — Aura — uncommon
Enchant permanent
You control enchanted permanent.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Chitinous Cloak
{3} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
Equip {3}

## Daring Sleuth // Bearer of Overwhelming Truths
{1}{U} — Creature — Human Rogue // Creature — Human Wizard — 2/1 — uncommon
When you sacrifice a Clue, transform this creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Gargantuan Leech
{7}{B} — Creature — Leech — 5/5 — uncommon
This spell costs {1} less to cast for each Cave you control and each Cave card in your graveyard.
Lifelink

## Duskmantle Seer
{2}{U}{B} — Creature — Vampire Wizard — 4/4 — mythic
Flying
At the beginning of your upkeep, each player reveals the top card of their library, loses life equal to that card's mana value, then puts it into their hand.

## Lurebound Scarecrow
{3} — Artifact Creature — Scarecrow — 4/4 — uncommon
As this creature enters, choose a color.
When you control no permanents of the chosen color, sacrifice this creature.

## Necropede
{2} — Artifact Creature — Phyrexian Insect — 1/1 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
When this creature dies, you may put a -1/-1 counter on target creature.

## Ophidian Eye
{2}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Whenever enchanted creature deals damage to an opponent, you may draw a card.

## Hazardous Conditions
{2}{B}{G} — Sorcery — uncommon
Creatures with no counters on them get -2/-2 until end of turn.

## Gruesome Fate
{2}{B} — Sorcery — common
Each opponent loses 1 life for each creature you control.

## Frilled Sparkshooter
{3}{R} — Creature — Lizard Archer — 3/3 — common
Reach, menace
This creature enters with a +1/+1 counter on it if an opponent lost life this turn.

## Goblin Surveyor
{2}{R} — Creature — Goblin Scout — 3/2 — common
Trample
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {3}, Exile this card from your graveyard: Draw a card.

## Sleep with the Fishes
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, tap enchanted creature and you create a 1/1 blue Fish creature token with "This token can't be blocked."
Enchanted creature doesn't untap during its controller's untap step.

## Bonehoard Dracosaur
{3}{R}{R} — Creature — Dinosaur Dragon — 5/5 — mythic
Flying, first strike
At the beginning of your upkeep, exile the top two cards of your library. You may play them this turn. If you exiled a land card this way, create a 3/1 red Dinosaur creature token. If you exiled a nonland card this way, create a Treasure token.

## Tectonic Fiend
{4}{R}{R} — Creature — Elemental — 7/7 — uncommon
Echo {4}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
This creature attacks each combat if able.

## Death's Shadow
{B} — Creature — Avatar — 13/13 — rare
This creature gets -X/-X, where X is your life total.

## Sandstalker Moloch
{1}{G}{G} — Creature — Lizard — 4/2 — uncommon
Flash
When this creature enters, if an opponent cast a blue and/or black spell this turn, look at the top four cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Rust Tick
{3} — Artifact Creature — Insect — 1/3 — uncommon
You may choose not to untap this creature during your untap step.
{1}, {T}: Tap target artifact. It doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Sai of the Shinobi
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1.
Whenever a creature you control enters, you may attach this Equipment to it.
Equip {2}

## Basri's Acolyte
{2}{W}{W} — Creature — Cat Cleric — 2/3 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, put a +1/+1 counter on each of up to two other target creatures you control.

## Unquenchable Thirst
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, if you control a Desert or there is a Desert card in your graveyard, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Rory Williams
{W}{U} — Legendary Creature — Human Soldier — 3/3 — rare
Partner with Amy Pond
First strike, lifelink
The Last Centurion — When you cast this spell from anywhere other than exile, exile it with three time counters on it. It gains suspend. Then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ent's Fury
{1}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control if its power is 4 or greater. Then that creature gets +1/+1 until end of turn and fights target creature you don't control.

## Demon Bolt
{2}{R} — Instant — common
Demon Bolt deals 4 damage to target creature or planeswalker.
Foretell {R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Invasion of Tarkir // Defiant Thundermaw
{1}{R} — Battle — Siege // Creature — Dragon — mythic
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, reveal any number of Dragon cards from your hand. When you do, this Siege deals X plus 2 damage to any other target, where X is the number of cards revealed this way. (X can be 0.) // Flying, trample
Whenever a Dragon you control attacks, it deals 2 damage to any target.

## Syndicate Heavy
{2}{W/B}{W/B} — Creature — Giant Rogue — 4/4 — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
At the beginning of each end step, if you gained 4 or more life this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Urabrask's Anointer
{3}{R} — Artifact Creature — Phyrexian Wizard — 4/2 — uncommon
When this creature enters, it deals X damage to any target, where X is the number of permanents you control with oil counters on them.

## Ink-Treader Nephilim
{R}{G}{W}{U} — Creature — Nephilim — 3/3 — rare
Whenever a player casts an instant or sorcery spell, if that spell targets only this creature, copy the spell for each other creature that spell could target. Each copy targets a different one of those creatures.

## Scour
{2}{W}{W} — Instant — uncommon
Exile target enchantment. Search its controller's graveyard, hand, and library for all cards with the same name as that enchantment and exile them. Then that player shuffles.

## Surging Might
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)

## Invoke Prejudice
{U}{U}{U}{U} — Enchantment — rare
Whenever an opponent casts a creature spell that doesn't share a color with a creature you control, counter that spell unless that player pays {X}, where X is its mana value.

## Redshift, Rocketeer Chief
{R}{G} — Legendary Creature — Goblin Pilot — 2/3 — rare
Vigilance
{T}: Add X mana of any one color, where X is Redshift's power. Spend this mana only to activate abilities.
Exhaust — {10}{R}{G}: Put any number of permanent cards from your hand onto the battlefield. (Activate each exhaust ability only once.)

## Enter the Infinite
{8}{U}{U}{U}{U} — Sorcery — mythic
Draw cards equal to the number of cards in your library, then put a card from your hand on top of your library. You have no maximum hand size until your next turn.

## Trace of Abundance
{R/W}{G} — Enchantment — Aura — common
Enchant land
Enchanted land has shroud. (It can't be the target of spells or abilities.)
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Tin Street Gossip
{2}{R}{G} — Creature — Lizard Advisor — 4/4 — uncommon
Vigilance
{T}: Add {R}{G}. Spend this mana only to cast face-down spells or to turn creatures face up.

## Harvester of Souls
{4}{B}{B} — Creature — Demon — 5/5 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever another nontoken creature dies, you may draw a card.

## Silkbind Faerie
{2}{W/U} — Creature — Faerie Rogue — 1/3 — common
Flying
{1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

## Geyserfield Stalker
{4}{B} — Creature — Elemental — 3/2 — common
Menace (This creature can't be blocked except by two or more creatures.)
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Cactuar
{G} — Creature — Plant — 3/3 — uncommon
Trample
At the beginning of your end step, if this creature didn't enter the battlefield this turn, return it to its owner's hand.

## Quilled Charger
{3}{R} — Creature — Porcupine Mount — 4/3 — common
Whenever this creature attacks while saddled, it gets +1/+2 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Retraction Helix
{U} — Instant — common
Until end of turn, target creature gains "{T}: Return target nonland permanent to its owner's hand."

## Briarberry Cohort
{1}{U} — Creature — Faerie Soldier — 1/1 — common
Flying
This creature gets +1/+1 as long as you control another blue creature.

## Avarice Totem
{1} — Artifact — uncommon
{5}: Exchange control of this artifact and target nonland permanent.

## Brotherhood Patriarch
{3}{B} — Creature — Human Assassin — 4/1 — common
When this creature dies, each opponent loses 2 life and you gain 2 life.

## Sun-Blessed Mount
{3}{R}{W} — Creature — Dinosaur — 4/4 — rare
When this creature enters, you may search your library and/or graveyard for a card named Huatli, Dinosaur Knight, reveal it, then put it into your hand. If you search your library this way, shuffle.

## Burdened Aerialist
{2}{U} — Creature — Human Pirate — 3/1 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever you sacrifice a token, this creature gains flying until end of turn.

## Symbiosis
{1}{G} — Instant — common
Two target creatures each get +2/+2 until end of turn.

## Itazura, Lingering Wick
{2}{U}{R} — Legendary Creature — Spirit — 1/5 — rare
At the beginning of your upkeep, exile the top three cards of your library. Each opponent secretly chooses a number 0 or greater. Then those numbers are revealed. Choose an opponent with the highest number. Itazura deals that much damage to them, then they may cast a spell from among those cards without paying its mana cost. You put a card from among them that wasn't cast this way into your hand.

## Lithoform Blight
{1}{B} — Enchantment — Aura — uncommon
Enchant land
When this Aura enters, draw a card.
Enchanted land loses all land types and abilities and has "{T}: Add {C}" and "{T}, Pay 1 life: Add one mana of any color."

## Make a Wish
{3}{G} — Sorcery — uncommon
Return two cards at random from your graveyard to your hand.

## Pit Fight
{1}{R/G} — Instant — common
Target creature you control fights another target creature. (Each deals damage equal to its power to the other.)

## Kinbinding
{3}{W}{W} — Enchantment — rare
Creatures you control get +X/+X, where X is the number of creatures that entered the battlefield under your control this turn.
At the beginning of combat on your turn, create a 1/1 green and white Kithkin creature token.

## Valkyrie's Call
{3}{W}{W} — Enchantment — mythic
Whenever a nontoken, non-Angel creature you control dies, return that card to the battlefield under its owner's control with a +1/+1 counter on it. It has flying and is an Angel in addition to its other types.

## Changeling Wayfinder
{3} — Creature — Shapeshifter — 1/2 — common
Changeling (This card is every creature type.)
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Mardu Runemark
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature has first strike as long as you control a white or black permanent.

## Dreadwing Scavenger
{1}{U}{B} — Creature — Nightmare Bird — 2/2 — uncommon
Flying
Whenever this creature enters or attacks, draw a card, then discard a card.
Threshold — This creature gets +1/+1 and has deathtouch as long as there are seven or more cards in your graveyard.

## Suppression Ray // Orderly Plaza
{3}{W/U}{W/U} — Sorcery // Land — uncommon
Tap all creatures target player controls. You may pay any amount of {E}. If you do, choose up to that many creatures tapped this way. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.) // This land enters tapped.
{T}: Add {W} or {U}.

## Ingris Stingerquill
{B}{R}{R} — Legendary Creature — Elder Sphinx — 1/4 — mythic
Flying
Whenever a creature you control attacks, that creature deals 1 damage to each opponent.
{4}: Create a 2/2 colorless Wizard Soldier creature token named Cadet. Then creatures you control gain haste until end of turn.

## Rush of Battle
{3}{W} — Sorcery — common
Creatures you control get +2/+1 until end of turn. Warrior creatures you control gain lifelink until end of turn. (Damage dealt by those Warriors also causes their controller to gain that much life.)

## Scent of Brine
{1}{U} — Instant — common
Reveal any number of blue cards in your hand. Counter target spell unless its controller pays {1} for each card revealed this way.

## Wildwood Tracker
{G} — Creature — Elf Warrior — 1/1 — common
Whenever this creature attacks or blocks, if you control another non-Human creature, this creature gets +1/+1 until end of turn.

## Solstice Zealot
{2}{W} — Creature — Rhino Cleric — 2/3 — common
When this creature enters, you get {E}{E} (two energy counters).
{T}, Pay {E}: Tap target creature.

## Multani, Yavimaya's Avatar
{4}{G}{G} — Legendary Creature — Elemental Avatar — 0/0 — mythic
Reach, trample
Multani gets +1/+1 for each land you control and each land card in your graveyard.
{1}{G}, Return two lands you control to their owner's hand: Return this card from your graveyard to your hand.

## Barrin's Unmaking
{1}{U} — Instant — common
Return target permanent to its owner's hand if that permanent shares a color with the most common color among all permanents or a color tied for most common.

## Rootcast Apprenticeship
{3}{G} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Put two +1/+1 counters on target creature.
• Create a token that's a copy of target token you control.
• Target player creates a 1/1 green Squirrel creature token.
• Target opponent sacrifices a nontoken artifact of their choice.

## Talrand's Invocation
{2}{U}{U} — Sorcery — uncommon
Create two 2/2 blue Drake creature tokens with flying.

## Behold the Sinister Six!
{6}{B} — Sorcery — mythic
Return up to six target creature cards with different names from your graveyard to the battlefield.

## Rediscover the Way
{U}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
III — Whenever you cast a noncreature spell this turn, target creature you control gains double strike until end of turn.

## Utopia Tree
{1}{G} — Creature — Plant — 0/2 — rare
{T}: Add one mana of any color.

## Kappa Tech-Wrecker
{1}{G} — Creature — Turtle Ninja — 1/3 — uncommon
Ninjutsu {1}{G}
This creature enters with a deathtouch counter on it.
Whenever this creature deals combat damage to a player, you may remove a deathtouch counter from it. When you do, exile target artifact or enchantment that player controls.

## Mazzy, Truesword Paladin
{1}{R}{G}{W} — Legendary Creature — Halfling Knight — 3/4 — rare
Whenever an enchanted creature attacks one of your opponents, it gets +2/+0 and gains trample until end of turn.
Whenever an Aura you control is put into your graveyard from the battlefield, exile it. Until the end of your next turn, you may cast that card.

## Moritte of the Frost
{2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter — 0/0 — uncommon
Changeling (This card is every creature type.)
You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

## Dismissive Denial
{2}{U}{U} — Instant — common
Counter target spell.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Mind's Dilation
{5}{U}{U} — Enchantment — mythic
Whenever an opponent casts their first spell each turn, that player exiles the top card of their library. If it's a nonland card, you may cast it without paying its mana cost.

## Spawning Grounds
{6}{G}{G} — Enchantment — Aura — rare
Enchant land
Enchanted land has "{T}: Create a 5/5 green Beast creature token with trample."

## Oblivion Ring
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile another target nonland permanent.
When this enchantment leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Ondu Spiritdancer
{4}{W} — Creature — Kor Cleric — 3/3 — rare
Whenever an enchantment you control enters, you may create a token that's a copy of it. Do this only once each turn.

## Nature's Kiss
{1}{G} — Enchantment — Aura — common
Enchant creature
{1}, Exile the top card of your graveyard: Enchanted creature gets +1/+1 until end of turn.

## Suspension Field
{1}{W} — Enchantment — uncommon
When this enchantment enters, you may exile target creature with toughness 3 or greater until this enchantment leaves the battlefield. (That creature returns under its owner's control.)

## Moggcatcher
{2}{R}{R} — Creature — Human Mercenary — 2/2 — rare
{3}, {T}: Search your library for a Goblin permanent card, put it onto the battlefield, then shuffle.

## Disfigure
{B} — Instant — common
Target creature gets -2/-2 until end of turn.

## Flood of Recollection
{U}{U} — Sorcery — common
Return target instant or sorcery card from your graveyard to your hand. Exile Flood of Recollection.

## Afiya Grove
{1}{G} — Enchantment — rare
This enchantment enters with three +1/+1 counters on it.
At the beginning of your upkeep, move a +1/+1 counter from this enchantment onto target creature.
When this enchantment has no +1/+1 counters on it, sacrifice it.

## Nimana Skitter-Sneak
{3}{B} — Creature — Human Rogue — 3/4 — common
As long as an opponent has eight or more cards in their graveyard, this creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)

## Merfolk Assassin
{U}{U} — Creature — Merfolk Assassin — 1/2 — special
{T}: Destroy target creature with islandwalk.

## Cold-Eyed Selkie
{1}{G/U}{G/U} — Creature — Merfolk Rogue — 1/1 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever this creature deals combat damage to a player, you may draw that many cards.

## The Sea Devils
{2}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create a 2/2 green Alien Salamander creature token with islandwalk. (It can't be blocked as long as defending player controls an Island.)
III — Until end of turn, whenever a Salamander deals combat damage to a player, it deals that much damage to target creature that player controls.

## Signpost Scarecrow
{4} — Artifact Creature — Scarecrow — 2/4 — common
Vigilance
{2}: Add one mana of any color.

## Rally the Peasants
{2}{W} — Instant — uncommon
Creatures you control get +2/+0 until end of turn.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Battleflight Eagle
{4}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, target creature gets +2/+2 and gains flying until end of turn.

## Coal Stoker
{3}{R} — Creature — Elemental — 3/3 — common
When this creature enters, if you cast it from your hand, add {R}{R}{R}.

## Lumbering Megasloth
{10}{G}{G} — Creature — Sloth Mutant — 8/8 — uncommon
This spell costs {1} less to cast for each counter among players and permanents.
Trample
This creature enters tapped.

## Buried Ruin
(no cost) — Land — uncommon
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Return target artifact card from your graveyard to your hand.

## Strong, the Brutish Thespian
{4}{G}{G} — Legendary Creature — Mutant Berserker — 7/7 — rare
Ward {2}
Enrage — Whenever Strong is dealt damage, you get three rad counters and put three +1/+1 counters on Strong.
You gain life rather than lose life from radiation.

## Scourglass
{3}{W}{W} — Artifact — rare
{T}, Sacrifice this artifact: Destroy all permanents except for artifacts and lands. Activate only during your upkeep.

## Temur Charm
{G}{U}{R} — Instant — uncommon
Choose one —
• Target creature you control gets +1/+1 until end of turn. It fights target creature you don't control.
• Counter target spell unless its controller pays {3}.
• Creatures with power 3 or less can't block this turn.

## Wayward Angel
{4}{W}{W} — Creature — Angel Horror — 4/4 — rare
Flying, vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+3, is black, has trample, and has "At the beginning of your upkeep, sacrifice a creature."

## Haazda Exonerator
{W} — Creature — Human Cleric — 1/1 — common
{T}, Sacrifice this creature: Destroy target Aura.

## Augur of Bolas
{1}{U} — Creature — Merfolk Wizard — 1/3 — uncommon
When this creature enters, look at the top three cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Shadowcloak Vampire
{4}{B} — Creature — Vampire — 4/3 — common
Pay 2 life: This creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)

## Mirri's Guile
{G} — Enchantment — rare
At the beginning of your upkeep, you may look at the top three cards of your library, then put them back in any order.

## Tishana's Tidebinder
{2}{U} — Creature — Merfolk Wizard — 3/2 — rare
Flash
When this creature enters, counter up to one target activated or triggered ability. If an ability of an artifact, creature, or planeswalker is countered this way, that permanent loses all abilities for as long as this creature remains on the battlefield. (Mana abilities can't be targeted.)

## Zektar Shrine Expedition
{1}{R} — Enchantment — common
Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Create a 7/1 red Elemental creature token with trample and haste. Exile it at the beginning of the next end step.

## Restless Cottage
(no cost) — Land — rare
This land enters tapped.
{T}: Add {B} or {G}.
{2}{B}{G}: This land becomes a 4/4 black and green Horror creature until end of turn. It's still a land.
Whenever this land attacks, create a Food token and exile up to one target card from a graveyard.

## Nacatl War-Pride
{3}{G}{G}{G} — Creature — Cat Warrior — 3/3 — uncommon
This creature must be blocked by exactly one creature if able.
Whenever this creature attacks, create X tokens that are copies of it and that are tapped and attacking, where X is the number of creatures defending player controls. Exile the tokens at the beginning of the next end step.

## Simic Keyrune
{3} — Artifact — uncommon
{T}: Add {G} or {U}.
{G}{U}: This artifact becomes a 2/3 green and blue Crab artifact creature with hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Annihilate
{3}{B}{B} — Instant — uncommon
Destroy target nonblack creature. It can't be regenerated.
Draw a card.

## Rhystic Deluge
{2}{U} — Enchantment — common
{U}: Tap target creature unless its controller pays {1}.

## Wild Nacatl
{G} — Creature — Cat Warrior — 1/1 — common
This creature gets +1/+1 as long as you control a Mountain.
This creature gets +1/+1 as long as you control a Plains.

## Nefarox, Overlord of Grixis
{4}{B}{B} — Legendary Creature — Demon — 5/5 — rare
Flying
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever Nefarox attacks alone, defending player sacrifices a creature of their choice.

## Frondland Felidar
{2}{G}{W} — Creature — Cat Beast — 3/5 — rare
Vigilance
Creatures you control with vigilance have "{1}, {T}: Tap target creature."

## Escape Protocol
{1}{U} — Enchantment — uncommon
Whenever you cycle a card, you may pay {1}. When you do, exile target artifact or creature you control, then return it to the battlefield under its owner's control.

## Lavafume Invoker
{2}{R} — Creature — Goblin Shaman — 2/2 — common
{8}: Creatures you control get +3/+0 until end of turn.

## Titanium Man
{2}{B}{B} — Legendary Artifact Creature — Human Villain — 3/4 — uncommon
Whenever Titanium Man attacks, choose one —
• Titanium Man gains flying until end of turn.
• Titanium Man deals 1 damage to any target.

## Snapping Sailback
{4}{G} — Creature — Dinosaur — 4/4 — uncommon
Flash
Enrage — Whenever this creature is dealt damage, put a +1/+1 counter on it. (It must survive the damage to get the counter.)

## Rising Waters
{3}{U} — Enchantment — rare
Lands don't untap during their controllers' untap steps.
At the beginning of each player's upkeep, that player untaps a land they control.

## Remorseful Cleric
{1}{W} — Creature — Spirit Cleric — 2/1 — rare
Flying
Sacrifice this creature: Exile target player's graveyard.

## Rampart Hunter
{3}{B} — Creature — Horror — 3/3 — common
Deathtouch
When this creature enters, target creature gets +2/+2 and gains deathtouch until end of turn.

## Koma, World-Eater
{3}{G}{G}{U}{U} — Legendary Creature — Serpent — 8/12 — rare
This spell can't be countered.
Trample, ward {4}
Whenever Koma deals combat damage to a player, create four 3/3 blue Serpent creature tokens named Koma's Coil.

## Canyon Drake
{2}{R}{R} — Creature — Drake — 1/2 — rare
Flying
{1}, Discard a card at random: This creature gets +2/+0 until end of turn.

## Soul Spike
{5}{B}{B} — Instant — rare
You may exile two black cards from your hand rather than pay this spell's mana cost.
Soul Spike deals 4 damage to any target and you gain 4 life.

## Kitsune Palliator
{2}{W} — Creature — Fox Cleric — 0/2 — uncommon
{T}: Prevent the next 1 damage that would be dealt to each creature and each player this turn.

## Rune-Scarred Demon
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying
When this creature enters, search your library for a card, put it into your hand, then shuffle.

## Brave Brawler
{1}{W} — Creature — Human Warrior Hero — 2/1 — common
Lifelink
Power-up — {4}{W}: Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Contest of Claws
{1}{G} — Sorcery — rare
Target creature you control deals damage equal to its power to another target creature. If excess damage was dealt this way, discover X, where X is that excess damage. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Primal Cocoon
{G} — Enchantment — Aura — common
Enchant creature
At the beginning of your upkeep, put a +1/+1 counter on enchanted creature.
When enchanted creature attacks or blocks, sacrifice this Aura.

## Lantern Scout
{2}{W} — Creature — Human Scout Ally — 3/2 — rare
Rally — Whenever this creature or another Ally you control enters, creatures you control gain lifelink until end of turn.

## Blightbeetle
{1}{B} — Creature — Insect — 1/1 — uncommon
Protection from green (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything green.)
Creatures your opponents control can't have +1/+1 counters put on them.

## Guard Dogs
{3}{W} — Creature — Dog — 2/2 — uncommon
{2}{W}, {T}: Choose a permanent you control. Prevent all combat damage target creature would deal this turn if it shares a color with that permanent.

## Dúnedain Blade
{1}{W} — Artifact — Equipment — common
Equipped creature gets +2/+1.
Equip Human {1}
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Spider-Woman, Secret Agent
{3}{W/U} — Legendary Creature — Spider Human Spy Hero — 1/4 — uncommon
Flash
When Spider-Woman enters, tap target creature an opponent controls. That creature can't become untapped for as long as you control Spider-Woman.

## Spikeshell Harrier
{4}{U} — Artifact Creature — Robot Turtle — 4/4 — uncommon
When this creature enters, return target creature or Vehicle an opponent controls to its owner's hand. If that opponent's speed is greater than each other player's speed, reduce that opponent's speed by 1. This effect can't reduce their speed below 1.

## Extraction Integrant
{1}{B} — Artifact Creature — Borg — 1/1 — rare
Artifact creatures you control have menace and "Whenever a creature blocks this creature, that creature gets -1/-1 until end of turn."

## Wrathful Raptors
{4}{R} — Creature — Dinosaur — 5/5 — rare
Trample
Whenever a Dinosaur you control is dealt damage, it deals that much damage to any target that isn't a Dinosaur.

## Shivan Emissary
{2}{R} — Creature — Human Wizard — 1/1 — uncommon
Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
When this creature enters, if it was kicked, destroy target nonblack creature. It can't be regenerated.

## Passenger Ferry
{3} — Artifact — Vehicle — 4/3 — common
Whenever this Vehicle attacks, you may pay {U}. When you do, another target attacking creature can't be blocked this turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Flourishing Hunter
{4}{G}{G} — Creature — Wolf Spirit — 6/6 — common
When this creature enters, you gain life equal to the greatest toughness among other creatures you control.

## Grotag Bug-Catcher
{1}{R} — Creature — Goblin Warrior — 1/2 — common
Trample
Whenever this creature attacks, it gets +1/+0 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Optimistic Scavenger
{W} — Creature — Human Scout — 1/1 — uncommon
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, put a +1/+1 counter on target creature.

## Murktide Regent
{5}{U}{U} — Creature — Dragon — 3/3 — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
This creature enters with a +1/+1 counter on it for each instant and sorcery card exiled with it.
Whenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on this creature.

## Heartwood Storyteller
{1}{G}{G} — Creature — Treefolk — 2/3 — rare
Whenever a player casts a noncreature spell, each of that player's opponents may draw a card.

## Brushwagg
{1}{G}{G} — Creature — Brushwagg — 3/2 — rare
Whenever this creature blocks or becomes blocked, it gets -2/+2 until end of turn.

## Gravedigger
{3}{B} — Creature — Zombie — 2/2 — common
When this creature enters, you may return target creature card from your graveyard to your hand.

## Omnipresence
{5}{G}{G}{G} — Enchantment — mythic
You may cast spells with mana value less than or equal to the number of creatures you control from your hand without paying their mana costs.

## Krenko's Command
{1}{R} — Sorcery — common
Create two 1/1 red Goblin creature tokens.

## Treetop Freedom Fighters
{2}{R} — Creature — Human Rebel Ally — 2/1 — common
Haste
When this creature enters, create a 1/1 white Ally creature token.

## Flash Foliage
{2}{G} — Instant — uncommon
Cast this spell only during combat after blockers are declared.
Create a 1/1 green Saproling creature token that's blocking target creature attacking you.
Draw a card.

## Shackle Slinger
{2}{U} — Creature — Human Soldier — 3/2 — uncommon
Whenever you cast your second spell each turn, choose target creature an opponent controls. If it's tapped, put a stun counter on it. Otherwise, tap it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Eliminate the Competition
{4}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice X creatures.
Destroy X target creatures.

## Arcbond
{2}{R} — Instant — rare
Choose target creature. Whenever that creature is dealt damage this turn, it deals that much damage to each other creature and each player.

## Nyxborn Behemoth
{10}{G}{G} — Enchantment Creature — Beast — 10/10 — rare
This spell costs {X} less to cast, where X is the total mana value of noncreature enchantments you control.
Trample
{1}{G}, Sacrifice another enchantment: This creature gains indestructible until end of turn.

## Emperor of Bones
{1}{B} — Creature — Skeleton Noble — 2/2 — rare
At the beginning of combat on your turn, exile up to one target card from a graveyard.
{1}{B}: Adapt 2.
Whenever one or more +1/+1 counters are put on this creature, put a creature card exiled with this creature onto the battlefield under your control with a finality counter on it. It gains haste. Sacrifice it at the beginning of the next end step.

## Arbiter of the Ideal
{4}{U}{U} — Creature — Sphinx — 4/5 — rare
Flying
Inspired — Whenever this creature becomes untapped, reveal the top card of your library. If it's an artifact, creature, or land card, you may put it onto the battlefield with a manifestation counter on it. That permanent is an enchantment in addition to its other types.

## Mobilize
{G} — Sorcery — common
Untap all creatures you control.

## Armament Dragon
{3}{W}{B}{G} — Creature — Dragon — 3/4 — uncommon
Flying
When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures you control.

## Drifting Djinn
{4}{U}{U} — Creature — Djinn — 5/5 — rare
Flying
At the beginning of your upkeep, sacrifice this creature unless you pay {1}{U}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Snapcaster Mage
{1}{U} — Creature — Human Wizard — 2/1 — mythic
Flash
When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Loch Korrigan
{3}{B} — Creature — Spirit — 1/1 — common
{U/B}: This creature gets +1/+1 until end of turn.

## Fling
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Fling deals damage equal to the sacrificed creature's power to any target.

## Wood Elves
{2}{G} — Creature — Elf Scout — 1/1 — common
When this creature enters, search your library for a Forest card, put that card onto the battlefield, then shuffle.

## Plaxcaster Frogling
{1}{G}{U} — Creature — Frog Mutant — 0/0 — uncommon
Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{2}: Target creature with a +1/+1 counter on it gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Killing Glare
{X}{B} — Instant — uncommon
Destroy target creature with power X or less.

## Relief Captain
{2}{W}{W} — Creature — Kor Knight Ally — 3/2 — uncommon
When this creature enters, support 3. (Put a +1/+1 counter on each of up to three other target creatures.)

## Depth Charge Colossus
{9} — Artifact Creature — Dreadnought — 9/9 — common
Prototype {4}{U}{U} — 6/6 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
This creature doesn't untap during your untap step.
{3}: Untap this creature.

## Conqueror's Pledge
{2}{W}{W}{W} — Sorcery — rare
Kicker {6} (You may pay an additional {6} as you cast this spell.)
Create six 1/1 white Kor Soldier creature tokens. If this spell was kicked, create twelve of those tokens instead.

## Trailblazer
{2}{G}{G} — Instant — rare
Target creature can't be blocked this turn.

## Waterlogged Grove
(no cost) — Land — rare
{T}, Pay 1 life: Add {G} or {U}.
{1}, {T}, Sacrifice this land: Draw a card.

## Honorable Passage
{1}{W} — Instant — special
The next time a source of your choice would deal damage to any target this turn, prevent that damage. If damage from a red source is prevented this way, Honorable Passage deals that much damage to the source's controller.

## Fblthp, Knows the Way
{X}{G}{G} — Legendary Creature — Homunculus Scout — */2 — uncommon
Domain — Fblthp's power is equal to the number of basic land types among lands you control.
When Fblthp enters, search your library for up to X basic land cards with different names, reveal them, put them into your hand, then shuffle.

## Toxin Analysis
{B} — Instant — common
Target creature gains deathtouch and lifelink until end of turn. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ruinous Waterbending
{1}{B}{B} — Sorcery — Lesson — uncommon
As an additional cost to cast this spell, you may waterbend {4}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
All creatures get -2/-2 until end of turn. If this spell's additional cost was paid, whenever a creature dies this turn, you gain 1 life.

## Failed Fording
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. If you control a Desert, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Thousand Moons Smithy // Barracks of the Thousand
{2}{W}{W} — Legendary Artifact // Legendary Artifact Land — rare
When Thousand Moons Smithy enters, create a white Gnome Soldier artifact creature token with "This token's power and toughness are each equal to the number of artifacts and/or creatures you control."
At the beginning of your first main phase, you may tap five untapped artifacts and/or creatures you control. If you do, transform Thousand Moons Smithy. // (Transforms from Thousand Moons Smithy.)
{T}: Add {W}.
Whenever you cast an artifact or creature spell using mana produced by Barracks of the Thousand, create a white Gnome Soldier artifact creature token with "This token's power and toughness are each equal to the number of artifacts and/or creatures you control."

## Frantic Scapegoat
{R} — Creature — Goat — 1/1 — uncommon
Haste
When this creature enters, suspect it. (It has menace and can't block.)
Whenever one or more other creatures you control enter, if this creature is suspected, you may suspect one of the other creatures. If you do, this creature is no longer suspected.

## Embodiment of Insight
{4}{G} — Creature — Elemental — 4/4 — uncommon
Vigilance
Land creatures you control have vigilance.
Landfall — Whenever a land you control enters, you may have target land you control become a 3/3 Elemental creature with haste until end of turn. It's still a land.

## Aphetto Vulture
{4}{B}{B} — Creature — Zombie Bird — 3/2 — uncommon
Flying
When this creature dies, you may put target Zombie card from your graveyard on top of your library.

## Dragon's Fire
{1}{R} — Instant — common
As an additional cost to cast this spell, you may reveal a Dragon card from your hand or choose a Dragon you control.
Dragon's Fire deals 3 damage to target creature or planeswalker. If you revealed a Dragon card or chose a Dragon as you cast this spell, Dragon's Fire deals damage equal to the power of that card or creature instead.

## U.S.S. Farragut, Bold Explorer
{6} — Legendary Artifact — Spacecraft — 4/4 — rare
Landfall — Whenever a land you control enters, you may put a creature card from your hand onto the battlefield. That creature gains haste. At the beginning of the next end step, put it on the bottom of your library. When you do, draw a card.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying

## Henchbots
{4} — Artifact Creature — Robot — 2/3 — uncommon
When this creature enters, exile target tapped creature an opponent controls until this creature leaves the battlefield.

## Displace
{2}{U} — Instant — common
Exile up to two target creatures you control, then return those cards to the battlefield under their owner's control.

## Stormscape Apprentice
{U} — Creature — Human Wizard — 1/1 — common
{W}, {T}: Tap target creature.
{B}, {T}: Target player loses 1 life.

## Return of the Nightstalkers
{5}{B}{B} — Sorcery — rare
Return all Nightstalker permanent cards from your graveyard to the battlefield. Then destroy all Swamps you control.

## Searing Flesh
{6}{R} — Sorcery — uncommon
Searing Flesh deals 7 damage to target opponent or planeswalker.

## Thought Gorger
{2}{B}{B} — Creature — Horror — 2/2 — rare
Trample
When this creature enters, put a +1/+1 counter on it for each card in your hand. If you do, discard your hand.
When this creature leaves the battlefield, draw a card for each +1/+1 counter on it.

## Infiltrate
{U} — Instant — common
Target creature can't be blocked this turn.

## Frostling
{R} — Creature — Spirit — 1/1 — common
Sacrifice this creature: It deals 1 damage to target creature.

## Grim Feast
{1}{B}{G} — Enchantment — rare
At the beginning of your upkeep, this enchantment deals 1 damage to you.
Whenever a creature is put into an opponent's graveyard from the battlefield, you gain life equal to its toughness.

## Solitary Sanctuary
{2}{W} — Enchantment — uncommon
When this enchantment enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you tap an untapped creature an opponent controls, put a +1/+1 counter on target creature you control.

## Ancient Runes
{2}{R} — Enchantment — uncommon
At the beginning of each player's upkeep, this enchantment deals damage to that player equal to the number of artifacts they control.

## Dundoolin Weaver
{1}{G} — Creature — Kithkin Druid — 2/1 — uncommon
When this creature enters, if you control three or more creatures, return target permanent card from your graveyard to your hand.

## Bristling Hydra
{2}{G}{G} — Creature — Hydra — 4/3 — rare
When this creature enters, you get {E}{E}{E} (three energy counters).
Pay {E}{E}{E}: Put a +1/+1 counter on this creature. It gains hexproof until end of turn.

## Vengeful Firebrand
{3}{R} — Creature — Elemental Warrior — 5/2 — rare
This creature has haste as long as a Warrior card is in your graveyard.
{R}: This creature gets +1/+0 until end of turn.

## Heaven Sent
{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Investigate.
III — This Saga deals 1 damage to each opponent. Then if an opponent has 0 or less life, draw seven cards. Otherwise, exile this Saga and you may cast it this turn.

## Iron Bully
{3} — Artifact Creature — Golem — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, put a +1/+1 counter on target creature.

## Elvish Dreadlord
{3}{B}{B} — Creature — Zombie Elf — 3/3 — rare
Deathtouch
When this creature dies, non-Elf creatures get -3/-3 until end of turn.
Encore {5}{B}{B} ({5}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Drudge Reavers
{3}{B} — Creature — Skeleton — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.)
{B}: Regenerate this creature.

## Yidaro, Wandering Monster
{5}{R}{R} — Legendary Creature — Dinosaur Turtle — 8/8 — rare
Trample, haste
Cycling {1}{R}
When you cycle this card, shuffle it into your library from your graveyard. If you've cycled a card named Yidaro, Wandering Monster four or more times this game, put it onto the battlefield from your graveyard instead. (Do this before you draw.)

## High Market
(no cost) — Land — rare
{T}: Add {C}.
{T}, Sacrifice a creature: You gain 1 life.

## Kami of the Painted Road
{4}{W} — Creature — Spirit — 3/3 — common
Whenever you cast a Spirit or Arcane spell, this creature gains protection from the color of your choice until end of turn.

## Painful Memories
{1}{B} — Sorcery — common
Look at target opponent's hand and choose a card from it. Put that card on top of that player's library.

## Devastating Onslaught
{X}{X}{R} — Sorcery — mythic
Create X tokens that are copies of target artifact or creature you control. Those tokens gain haste until end of turn. Sacrifice them at the beginning of the next end step.

## Soul Salvage
{2}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand.

## Machinate
{1}{U}{U} — Instant — common
Look at the top X cards of your library, where X is the number of artifacts you control. Put one of those cards into your hand and the rest on the bottom of your library in any order.

## Apothecary Stomper
{4}{G}{G} — Creature — Elephant — 4/4 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, choose one —
• Put two +1/+1 counters on target creature you control.
• You gain 4 life.

## Myr Incubator
{6} — Artifact — rare
{6}, {T}, Sacrifice this artifact: Search your library for any number of artifact cards, exile them, then create that many 1/1 colorless Myr artifact creature tokens. Then shuffle.

## Wicked Slumber
{3}{U} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Tap up to two target creatures. Put a stun counter on either of them. Then put a stun counter on either of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Insidious Fungus
{G} — Creature — Fungus — 1/2 — uncommon
{2}, Sacrifice this creature: Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Draw a card. Then you may put a land card from your hand onto the battlefield tapped.

## Crypsis
{1}{U} — Instant — common
Target creature you control gains protection from creatures your opponents control until end of turn. Untap it.

## Garrison Griffin
{2}{W} — Creature — Griffin — 2/2 — common
Flying
Whenever this creature attacks, target Knight you control gains flying until end of turn.

## Chef's Kiss
{1}{R}{R} — Instant — rare
Gain control of target spell that targets only a single permanent or player. Copy it, then reselect the targets at random for the spell and the copy. The new targets can't be you or a permanent you control.

## Sunshot Militia
{1}{R} — Creature — Human Soldier — 1/3 — common
Tap two untapped artifacts and/or creatures you control: This creature deals 1 damage to each opponent. Activate only as a sorcery.

## The Hunter Maze
(no cost) — Land — Sphere — common
This land enters tapped.
{T}: Add {G}.
{1}{G}, {T}, Sacrifice this land: Draw a card.

## April O'Neil, Human Element
{3}{U} — Legendary Creature — Human Detective — 2/5 — rare
Whenever a player casts an artifact, instant, or sorcery spell, you create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Blood-Sport Champion
{1}{B} — Creature — Klingon Warrior — 2/2 — rare
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Deathtouch
When this creature enters, if it was kicked, other creatures you control gain deathtouch until end of turn.

## Lens Flare
{4}{W} — Instant — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Lens Flare deals 5 damage to target attacking or blocking creature.

## Hornet Sting
{G} — Instant — common
Hornet Sting deals 1 damage to any target.

## White Widow, Free Agent
{3}{W} — Legendary Creature — Human Hero Villain — 2/3 — uncommon
When White Widow enters, choose one —
• Put a +1/+1 counter on each of up to two target creatures.
• Return target artifact or enchantment card from your graveyard to your hand.
