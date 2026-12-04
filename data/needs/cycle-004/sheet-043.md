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

## The Mary Janes
{3}{R} — Legendary Creature — Human Bard Performer — 3/3 — uncommon
This spell costs {1} less to cast for each creature that attacked this turn.
Menace (This creature can't be blocked except by two or more creatures.)

## Dalkovan Encampment
(no cost) — Land — rare
This land enters tapped unless you control a Swamp or a Mountain.
{T}: Add {W}.
{2}{W}, {T}: Whenever you attack this turn, create two 1/1 red Warrior creature tokens that are tapped and attacking. Sacrifice them at the beginning of the next end step.

## Leyline Tyrant
{2}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
You don't lose unspent red mana as steps and phases end.
When this creature dies, you may pay any amount of {R}. When you do, it deals that much damage to any target.

## Desecrated Tomb
{3} — Artifact — rare
Whenever one or more creature cards leave your graveyard, create a 1/1 black Bat creature token with flying.

## Bloodfire Enforcers
{3}{R} — Creature — Human Monk — 5/2 — uncommon
This creature has first strike and trample as long as an instant card and a sorcery card are in your graveyard.

## Nautiloid Ship
{4} — Artifact — Vehicle — 5/5 — mythic
Flying
When this Vehicle enters, exile target player's graveyard.
Whenever this Vehicle deals combat damage to a player, you may put a creature card exiled with this Vehicle onto the battlefield under your control.
Crew 3

## Blink Dog
{2}{W} — Creature — Dog — 1/1 — uncommon
Double strike
Teleport — {3}{W}: This creature phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)

## Wei Ambush Force
{1}{B} — Creature — Human Soldier — 1/1 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Kangee, Aerie Keeper
{2}{W}{U} — Legendary Creature — Bird Wizard — 2/2 — rare
Kicker {X}{2} (You may pay an additional {X}{2} as you cast this spell.)
Flying
When Kangee enters, if it was kicked, put X feather counters on it.
Other Bird creatures get +1/+1 for each feather counter on Kangee.

## Spectral Shepherd
{2}{W} — Creature — Spirit — 2/2 — uncommon
Flying
{1}{U}: Return target Spirit you control to its owner's hand.

## Westgate Regent
{3}{B}{B} — Creature — Vampire — 4/4 — rare
Flying
Ward—Discard a card. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card.)
Whenever this creature deals combat damage to a player, put that many +1/+1 counters on it.

## Storm-Kiln Artist
{3}{R} — Creature — Dwarf Shaman — 2/2 — uncommon
This creature gets +1/+0 for each artifact you control.
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Sungold Barrage
{2}{W} — Instant — common
Destroy target creature with toughness 4 or greater.

## Serrated Biskelion
{3} — Artifact Creature — Construct — 2/2 — uncommon
{T}: Put a -1/-1 counter on this creature and a -1/-1 counter on target creature.

## Scouting Hawk
{2}{W} — Creature — Bird — 1/1 — common
Flying
Keen Sight — When this creature enters, if an opponent controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.

## Into the Void
{3}{U} — Sorcery — uncommon
Return up to two target creatures to their owners' hands.

## The Filigree Sylex
{2} — Legendary Artifact — rare
{T}: Put an oil counter on The Filigree Sylex.
{T}, Sacrifice The Filigree Sylex: Destroy each nonland permanent with mana value equal to the number of oil counters on The Filigree Sylex.
{T}, Remove ten oil counters from among permanents you control and sacrifice The Filigree Sylex: It deals 10 damage to any target.

## Herald of Leshrac
{6}{B} — Creature — Avatar — 2/4 — rare
Flying
Cumulative upkeep—Gain control of a land you don't control. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
This creature gets +1/+1 for each land you control but don't own.
When this creature leaves the battlefield, each player gains control of each land they own that you control.

## The Ninth Doctor
{1}{U}{R} — Legendary Creature — Time Lord Doctor — 2/4 — rare
Haste
Into the TARDIS — Whenever The Ninth Doctor becomes untapped during your untap step, you get an additional upkeep step after this step.

## Belltower Sphinx
{4}{U} — Creature — Sphinx — 2/5 — uncommon
Flying
Whenever a source deals damage to this creature, that source's controller mills that many cards.

## Lord of the Nazgûl
{3}{U}{B} — Legendary Creature — Wraith Noble — 4/3 — rare
Flying
Wraiths you control have protection from Ring-bearers.
Whenever you cast an instant or sorcery spell, create a 3/3 black Wraith creature token with menace. Then if you control nine or more Wraiths, Wraiths you control have base power and toughness 9/9 until end of turn.

## Rootwire Amalgam
{5} — Artifact Creature — Golem — 5/5 — mythic
Prototype {1}{G} — 2/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
{3}{G}{G}, Sacrifice this creature: Create an X/X colorless Golem artifact creature token, where X is three times this creature's power. It gains haste until end of turn. Activate only as a sorcery.

## Mulldrifter
{4}{U} — Creature — Elemental — 2/2 — uncommon
Flying
When this creature enters, draw two cards.
Evoke {2}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Order of Sacred Dusk
{6}{W}{B} — Creature — Vampire Knight — 5/5 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying, lifelink, haste
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Other Vampires you control have exalted.

## Scarwood Hag
{1}{G} — Creature — Hag — 1/1 — uncommon
{G}{G}{G}{G}, {T}: Target creature gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)
{T}: Target creature loses forestwalk until end of turn.

## Dwarven Castle Guard
{1}{W} — Creature — Dwarf Soldier — 2/1 — common
When this creature dies, create a 1/1 colorless Hero creature token.

## Gnottvold Slumbermound
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R}.
{3}{R}{G}{G}, {T}, Sacrifice this land: Destroy target land. Create a 4/4 green Troll Warrior creature token with trample.

## Tarrian's Soulcleaver
{1} — Legendary Artifact — Equipment — rare
Equipped creature has vigilance.
Whenever another artifact or creature is put into a graveyard from the battlefield, put a +1/+1 counter on equipped creature.
Equip {2}

## Repel the Darkness
{2}{W} — Instant — common
Tap up to two target creatures.
Draw a card.

## Garruk, Unleashed
{2}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Up to one target creature gets +3/+3 and gains trample until end of turn.
−2: Create a 3/3 green Beast creature token. Then if an opponent controls more creatures than you, put a loyalty counter on Garruk.
−7: You get an emblem with "At the beginning of your end step, you may search your library for a creature card, put it onto the battlefield, then shuffle."

## Commune with Spirits
{G} — Sorcery — common
Look at the top four cards of your library. You may reveal an enchantment or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Grasping Giant
{5}{W} — Creature — Giant — 5/7 — rare
Vigilance
Whenever this creature becomes blocked by a creature, exile that creature until this creature leaves the battlefield.

## Sword of Vengeance
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+0 and has first strike, vigilance, trample, and haste.
Equip {3}

## The Sackville-Bagginses
{1}{B} — Legendary Creature — Halfling Citizen — 2/2 — rare
When The Sackville-Bagginses enter, you may sacrifice another creature or artifact. If you do, draw a card and create a Treasure token.
Whenever you sacrifice a token, target opponent loses 1 life.

## Knight of Autumn
{1}{G}{W} — Creature — Dryad Knight — 2/1 — rare
When this creature enters, choose one —
• Put two +1/+1 counters on this creature.
• Destroy target artifact or enchantment.
• You gain 4 life.

## Lathiel, the Bounteous Dawn
{2}{G}{W} — Legendary Creature — Unicorn — 2/2 — rare
Lifelink
At the beginning of each end step, if you gained life this turn, distribute up to that many +1/+1 counters among any number of other target creatures.

## Crushing Canopy
{2}{G} — Instant — common
Choose one —
• Destroy target creature with flying.
• Destroy target enchantment.

## Fire Lord Ozai
{3}{B} — Legendary Creature — Human Noble — 4/4 — mythic
Whenever Fire Lord Ozai attacks, you may sacrifice another creature. If you do, add an amount of {R} equal to the sacrificed creature's power. Until end of combat, you don't lose this mana as steps end.
{6}: Exile the top card of each opponent's library. Until end of turn, you may play one of those cards without paying its mana cost.

## Il Mheg Pixie
{1}{U} — Creature — Faerie — 2/1 — uncommon
Flying
Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Skirsdag Cultist
{2}{R}{R} — Creature — Human Shaman — 2/2 — uncommon
{R}, {T}, Sacrifice a creature: This creature deals 2 damage to any target.

## Ornitharch
{3}{W}{W} — Creature — Archon — 3/3 — uncommon
Flying
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, create two 1/1 white Bird creature tokens with flying.

## Alphinaud Leveilleur
{3}{U} — Legendary Creature — Elf Wizard — 2/4 — rare
Partner with Alisaie Leveilleur (When this creature enters, target player may put Alisaie Leveilleur into their hand from their library, then shuffle.)
Vigilance
Eukrasia — Whenever you cast your second spell each turn, draw a card.

## Hydroform
{G}{U} — Instant — common
Target land becomes a 3/3 Elemental creature with flying until end of turn. It's still a land.

## Filigree Familiar
{3} — Artifact Creature — Fox — 2/2 — common
When this creature enters, you gain 2 life.
When this creature dies, draw a card.

## Bitter Work
{1}{R}{G} — Enchantment — uncommon
Whenever you attack a player with one or more creatures with power 4 or greater, draw a card.
Exhaust — {4}: Earthbend 4. Activate only during your turn. (Target land you control becomes a 0/0 creature with haste that's still a land. Put four +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

## Abandon the Post
{1}{R} — Sorcery — common
Up to two target creatures can't block this turn.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Lattice Library
{X}{G}{G} — Enchantment — rare
This enchantment enters with X study counters on it.
When this enchantment enters and whenever you cast your first spell with {X} in its mana cost each turn, create a 0/0 green and blue Fractal creature token. Put a number of +1/+1 counters on it equal to the number of study counters on this enchantment.

## Meishin, the Mind Cage
{4}{U}{U}{U} — Legendary Enchantment — rare
All creatures get -X/-0, where X is the number of cards in your hand.

## Relic Amulet
{2} — Artifact — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, put a charge counter on this artifact.
{2}, {T}, Remove all charge counters from this artifact: It deals that much damage to target creature.

## The Earth Crystal
{2}{G}{G} — Legendary Artifact — rare
Green spells you cast cost {1} less to cast.
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.
{4}{G}{G}, {T}: Distribute two +1/+1 counters among one or two target creatures you control.

## Fires of Victory
{1}{R} — Instant — uncommon
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
If this spell was kicked, draw a card. Fires of Victory deals damage to target creature or planeswalker equal to the number of cards in your hand.

## Incite War
{2}{R} — Instant — common
Choose one —
• Creatures target player controls attack this turn if able.
• Creatures you control gain first strike until end of turn.
Entwine {2} (Choose both if you pay the entwine cost.)

## Sacred Guide
{W} — Creature — Human Cleric — 1/1 — rare
{1}{W}, Sacrifice this creature: Reveal cards from the top of your library until you reveal a white card. Put that card into your hand and exile all other cards revealed this way.

## Veteran Guardmouse
{3}{R/W} — Creature — Mouse Soldier — 3/4 — common
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, it gets +1/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Iron Lad, Young Avenger
{2}{U/R} — Legendary Artifact Creature — Human Hero — 2/2 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Noncreature spells you cast cost {1} less to cast.

## Desperate Research
{1}{B} — Sorcery — rare
Choose a card name other than a basic land card name. Reveal the top seven cards of your library and put all of them with that name into your hand. Exile the rest.

## Evolution Sage
{2}{G} — Creature — Elf Druid — 3/2 — uncommon
Landfall — Whenever a land you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Verdant Mastery
{5}{G} — Sorcery — rare
You may pay {3}{G} rather than pay this spell's mana cost.
Search your library for up to four basic land cards and reveal them. Put one of them onto the battlefield tapped under an opponent's control if the {3}{G} cost was paid. Put two of them onto the battlefield tapped under your control and the rest into your hand. Then shuffle.

## Rakdos the Defiler
{2}{B}{B}{R}{R} — Legendary Creature — Demon — 7/6 — rare
Flying, trample
Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

## Seraph Sanctuary
(no cost) — Land — common
When this land enters, you gain 1 life.
Whenever an Angel you control enters, you gain 1 life.
{T}: Add {C}.

## Blessed Orator
{3}{W} — Creature — Human Cleric — 1/4 — uncommon
Other creatures you control get +0/+1.

## Tawnos, Solemn Survivor
{1}{U} — Legendary Creature — Human Artificer — 1/3 — mythic
{2}, {T}: Create a token that's a copy of up to one target artifact token you control. Mill two cards.
{1}{W}{U}{B}, {T}, Sacrifice two artifact tokens, Exile an artifact or creature card from your graveyard: Create a token that's a copy of the exiled card, except it's an artifact in addition to its other types. Activate only as a sorcery.

## Thundering Raiju
{2}{R}{R} — Creature — Spirit — 3/3 — rare
Haste
Whenever this creature attacks, put a +1/+1 counter on target creature you control. Then this creature deals X damage to each opponent, where X is the number of modified creatures you control other than this creature. (Equipment, Auras you control, and counters are modifications.)

## Illusionary Armor
{4}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +4/+4.
When enchanted creature becomes the target of a spell or ability, sacrifice this Aura.

## Spirit of the Night
{6}{B}{B}{B} — Legendary Creature — Demon Spirit — 6/5 — rare
Flying, trample, haste, protection from black
Spirit of the Night has first strike as long as it's attacking.

## Viashino Weaponsmith
{3}{R} — Creature — Lizard — 2/2 — common
Whenever this creature becomes blocked by a creature, this creature gets +2/+2 until end of turn.

## Security Bypass
{1}{U} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is attacking alone, it can't be blocked.
Enchanted creature has "Whenever this creature deals combat damage to a player, it connives." (Its controller draws a card, then discards a card. If they discarded a nonland card, they put a +1/+1 counter on this creature.)

## Tam, the Possibility
{1}{G}{U} — Legendary Creature — Gorgon Wizard — 2/4 — rare
Planeswalker spells you cast cost {1} less to cast.
{W}{U}{B}{R}{G}, {T}: Proliferate X times, where X is the number of planeswalker types among planeswalkers you control. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Will Riker, First in the Field
{3}{R} — Legendary Creature — Human Officer — 4/3 — rare
At the beginning of combat on your turn, reveal cards from the top of your library until you reveal two land cards. Put those land cards onto the battlefield and the rest on the bottom of your library in a random order. Sacrifice those lands at the beginning of your next end step.

## Afflict
{2}{B} — Instant — common
Target creature gets -1/-1 until end of turn.
Draw a card.

## Professor Onyx
{4}{B}{B} — Legendary Planeswalker — Liliana — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 2 life and you gain 2 life.
+1: You lose 1 life. Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
−3: Each opponent sacrifices a creature with the greatest power among creatures that player controls.
−8: Each opponent may discard a card. If they don't, they lose 3 life. Repeat this process six more times.

## Nightscape Apprentice
{B} — Creature — Zombie Wizard — 1/1 — common
{U}, {T}: Put target creature you control on top of its owner's library.
{R}, {T}: Target creature gains first strike until end of turn.

## Gift of the Woods
{G} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature blocks or becomes blocked, it gets +0/+3 until end of turn and you gain 1 life.

## Nadir Kraken
{1}{U}{U} — Creature — Kraken — 2/3 — rare
Whenever you draw a card, you may pay {1}. If you do, put a +1/+1 counter on this creature and create a 1/1 blue Tentacle creature token.

## Leaping Ambush
{G} — Instant — common
Target creature gets +1/+3 and gains reach until end of turn. Untap it.

## Kodama of the Center Tree
{4}{G} — Legendary Creature — Spirit — */* — rare
Kodama of the Center Tree's power and toughness are each equal to the number of Spirits you control.
Kodama of the Center Tree has soulshift X, where X is the number of Spirits you control. (When this creature dies, you may return target Spirit card with mana value X or less from your graveyard to your hand.)

## Kaervek's Spite
{B}{B}{B} — Instant — rare
As an additional cost to cast this spell, sacrifice all permanents you control and discard your hand.
Target player loses 5 life.

## Screeching Bat // Stalking Vampire
{2}{B} — Creature — Bat // Creature — Vampire — 2/2 — uncommon
Flying
At the beginning of your upkeep, you may pay {2}{B}{B}. If you do, transform this creature. // At the beginning of your upkeep, you may pay {2}{B}{B}. If you do, transform this creature.

## Afterlife from the Loam
{5}{B}{B}{B} — Sorcery — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
For each player, choose up to one target creature card in that player's graveyard. Put those cards onto the battlefield under your control. They're Zombies in addition to their other types.

## David and Carol Marcus, Creators
{2}{G} — Legendary Creature — Human Scientist — 1/3 — uncommon
When David and Carol Marcus enter, create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Scorching Shot
{R}{R} — Sorcery — uncommon
Scorching Shot deals 5 damage to target creature.

## Sylvan Library
{1}{G} — Enchantment — mythic
At the beginning of your draw step, you may draw two additional cards. If you do, choose two cards in your hand drawn this turn. For each of those cards, pay 4 life or put the card on top of your library.

## Kaervek's Hex
{3}{B} — Sorcery — uncommon
Kaervek's Hex deals 1 damage to each nonblack creature and an additional 1 damage to each green creature.

## Blightsoil Druid
{1}{B} — Creature — Elf Druid — 1/2 — common
{T}, Pay 1 life: Add {G}.

## Homura, Human Ascendant // Homura's Essence
{4}{R}{R} — Legendary Creature — Human Monk // Legendary Enchantment — 4/4 — rare
Homura can't block.
When Homura dies, return it to the battlefield flipped. // Creatures you control get +2/+2 and have flying and "{R}: This creature gets +1/+0 until end of turn."

## Rayami, First of the Fallen
{1}{B}{G}{U} — Legendary Creature — Vampire — 5/4 — mythic
If a nontoken creature would die, exile that card with a blood counter on it instead.
As long as an exiled creature card with a blood counter on it has flying, Rayami has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

## Break Out
{R}{G} — Sorcery — uncommon
Look at the top six cards of your library. You may reveal a creature card from among them. If that card has mana value 2 or less, you may put it onto the battlefield and it gains haste until end of turn. If you didn't put the revealed card onto the battlefield this way, put it into your hand. Put the rest on the bottom of your library in a random order.

## Kate Stewart
{1}{U}{R}{W} — Legendary Creature — Human Scientist — 3/3 — rare
Whenever you put one or more time counters on a permanent you control, create a 1/1 white Soldier creature token.
Whenever Kate Stewart attacks, you may pay {8}. If you do, attacking creatures get +X/+X until end of turn, where X is the number of time counters among permanents you control.

## Evangelize
{4}{W} — Sorcery — rare
Buyback {2}{W}{W} (You may pay an additional {2}{W}{W} as you cast this spell. If you do, put this card into your hand as it resolves.)
Gain control of target creature of an opponent's choice they control.

## Icefeather Aven
{G}{U} — Creature — Bird Shaman — 2/2 — uncommon
Flying
Morph {1}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may return another target creature to its owner's hand.

## Orzhov Cluestone
{3} — Artifact — common
{T}: Add {W} or {B}.
{W}{B}, {T}, Sacrifice this artifact: Draw a card.

## Cybernetica Datasmith
{1}{U}{B} — Artifact Creature — Human Artificer — 0/1 — rare
Protection from Robots
Field Reprogramming — {U}, {T}: Target player draws a card. Another target player creates a 4/4 colorless Robot artifact creature token with "This token can't block."

## Mirrodin Besieged
{2}{U} — Enchantment — rare
As this enchantment enters, choose Mirran or Phyrexian.
• Mirran — Whenever you cast an artifact spell, create a 1/1 colorless Myr artifact creature token.
• Phyrexian — At the beginning of your end step, draw a card, then discard a card. Then if there are fifteen or more artifact cards in your graveyard, target opponent loses the game.

## Goblin Warchief
{1}{R}{R} — Creature — Goblin Warrior — 2/2 — uncommon
Goblin spells you cast cost {1} less to cast.
Goblins you control have haste.

## Vengeful Dead
{3}{B} — Creature — Zombie — 3/2 — common
Whenever this creature or another Zombie dies, each opponent loses 1 life.

## Graveyard Trespasser // Graveyard Glutton
{2}{B} — Creature — Human Werewolf // Creature — Werewolf — 3/3 — rare
Ward—Discard a card.
Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card was exiled this way, each opponent loses 1 life and you gain 1 life.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward—Discard a card.
Whenever this creature enters or attacks, exile up to two target cards from graveyards. For each creature card exiled this way, each opponent loses 1 life and you gain 1 life.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Protective Response
{2}{W} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target attacking or blocking creature.

## Time of Heroes
{1}{W} — Enchantment — uncommon
Each creature you control with a level counter on it gets +2/+2.

## Archetype of Courage
{1}{W}{W} — Enchantment Creature — Human Soldier — 2/2 — uncommon
Creatures you control have first strike.
Creatures your opponents control lose first strike and can't have or gain first strike.

## Lake-town Lookout
{W} — Creature — Human Scout — 1/1 — common
When this creature dies, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Nylea, God of the Hunt
{3}{G} — Legendary Enchantment Creature — God — 6/6 — mythic
Indestructible
As long as your devotion to green is less than five, Nylea isn't a creature. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)
Other creatures you control have trample.
{3}{G}: Target creature gets +2/+2 until end of turn.

## Skyship Stalker
{2}{R}{R} — Creature — Cat Dragon — 3/3 — rare
Flying
{R}: This creature gets +1/+0 until end of turn.
{R}: This creature gains first strike until end of turn.
{R}: This creature gains haste until end of turn.

## Scorch Spitter
{R} — Creature — Elemental Lizard — 1/1 — common
Whenever this creature attacks, it deals 1 damage to the player or planeswalker it's attacking.

## Nicol Bolas, Planeswalker
{4}{U}{B}{B}{R} — Legendary Planeswalker — Bolas — mythic
+3: Destroy target noncreature permanent.
−2: Gain control of target creature.
−9: Nicol Bolas deals 7 damage to target player or planeswalker. That player or that planeswalker's controller discards seven cards, then sacrifices seven permanents of their choice.

## Rootwater Mystic
{U} — Creature — Merfolk Wizard — 1/1 — common
{1}{U}: Look at the top card of target player's library.

## Pure Energy
{1}{W} — Sorcery — common
Distribute two +1/+1 counters among one or two target creatures.
Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Lodestone Needle // Guidestone Compass
{1}{U} — Artifact // Artifact — uncommon
Flash
When this artifact enters, tap up to one target artifact or creature and put two stun counters on it.
Craft with artifact {2}{U} ({2}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {1}, {T}: Target creature you control explores. Activate only as a sorcery. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)

## Pyre of Heroes
{2} — Artifact — rare
{2}, {T}, Sacrifice a creature: Search your library for a creature card that shares a creature type with the sacrificed creature and has mana value equal to 1 plus that creature's mana value. Put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Fear of Surveillance
{1}{W} — Enchantment Creature — Nightmare — 2/2 — common
Vigilance
Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Demonic Embrace
{1}{B}{B} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +3/+1, has flying, and is a Demon in addition to its other types.
You may cast this card from your graveyard by paying 3 life and discarding a card in addition to paying its other costs.

## Shrieking Specter
{5}{B} — Creature — Specter — 2/2 — uncommon
Flying
Whenever this creature attacks, defending player discards a card.

## Mindswipe
{X}{U}{R} — Instant — rare
Counter target spell unless its controller pays {X}. Mindswipe deals X damage to that spell's controller.

## Lurking Deadeye
{3}{B} — Creature — Human Assassin — 4/2 — common
Flash
When this creature enters, destroy target creature that was dealt damage this turn.

## Malicious Intent
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: Target creature can't block this turn."

## Omen of the Dead
{B} — Enchantment — common
Flash
When this enchantment enters, return target creature card from your graveyard to your hand.
{2}{B}, Sacrifice this enchantment: Scry 2.

## Gimli's Reckless Might
{3}{R} — Enchantment — rare
Creatures you control have haste.
Formidable — Whenever you attack, if creatures you control have total power 8 or greater, target attacking creature you control fights up to one target creature you don't control.

## Hedron Scrabbler
{2} — Artifact Creature — Construct — 1/1 — common
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Feral Ridgewolf
{2}{R} — Creature — Wolf — 1/2 — common
Trample
{1}{R}: This creature gets +2/+0 until end of turn.

## Defiler of Instinct
{2}{R}{R} — Creature — Phyrexian Kavu — 4/4 — rare
First strike
As an additional cost to cast red permanent spells, you may pay 2 life. Those spells cost {R} less to cast if you paid life this way. This effect reduces only the amount of red mana you pay.
Whenever you cast a red permanent spell, this creature deals 1 damage to any target.

## Daring Fiendbonder
{3}{B} — Creature — Human Warlock — 5/1 — rare
Haste
This creature attacks each combat if able.
{1}{B}, Exile this card from your graveyard: Put an indestructible counter on target creature. Activate only as a sorcery.

## Irascible Wolverine
{2}{R} — Creature — Wolverine — 3/2 — common
When this creature enters, exile the top card of your library. Until end of turn, you may play that card.
Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Root Spider
{3}{G} — Creature — Spider — 2/2 — uncommon
Whenever this creature blocks, it gets +1/+0 and gains first strike until end of turn.

## Blue Dragon
{5}{U}{U} — Creature — Dragon — 5/5 — uncommon
Flying
Lightning Breath — When this creature enters, until your next turn, target creature an opponent controls gets -3/-0, up to one other target creature gets -2/-0, and up to one other target creature gets -1/-0.

## Blighted Blackthorn
{4}{B} — Creature — Treefolk Warlock — 3/7 — common
Whenever this creature enters or attacks, you may blight 2. If you do, you draw a card and lose 1 life. (To blight 2, put two -1/-1 counters on a creature you control.)

## Eldrazi Linebreaker
{1}{C}{R} — Creature — Eldrazi — 3/3 — rare
Devoid (This card has no color.)
Trample
At the beginning of combat on your turn, target creature you control gains haste and gets +X/+0 until end of turn, where X is the number of Eldrazi you control.

## Wayspeaker Bodyguard
{3}{W} — Creature — Orc Monk — 3/4 — uncommon
When this creature enters, return target nonland permanent card with mana value 2 or less from your graveyard to your hand.
Flurry — Whenever you cast your second spell each turn, tap target creature an opponent controls.

## Electroduplicate
{2}{R} — Sorcery — rare
Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Golden Ratio
{1}{G}{U} — Sorcery — uncommon
Draw a card for each different power among creatures you control.

## Bushi Tenderfoot // Kenzo the Hardhearted
{W} — Creature — Human Soldier // Legendary Creature — Human Samurai — 1/1 — uncommon
When a creature dealt damage by this creature this turn dies, flip this creature. // Double strike; bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)

## Saprazzan Raider
{2}{U} — Creature — Merfolk — 1/2 — common
When this creature becomes blocked, return it to its owner's hand.

## Chronatog Totem
{3} — Artifact — uncommon
{T}: Add {U}.
{1}{U}: This artifact becomes a 1/2 blue Atog artifact creature until end of turn.
{0}: This creature gets +3/+3 until end of turn. You skip your next turn. Activate only once each turn and only if this permanent is a creature.

## Crenellated Wall
{4} — Artifact Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
{T}: Target creature gets +0/+4 until end of turn.

## Agent 13, Sharon Carter
{2}{W} — Legendary Creature — Human Spy Hero — 3/2 — uncommon
Whenever a creature you control attacks alone, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Geralf's Masterpiece
{3}{U}{U} — Creature — Zombie Horror — 7/7 — mythic
Flying
This creature gets -1/-1 for each card in your hand.
{3}{U}, Discard three cards: Return this card from your graveyard to the battlefield tapped.

## Head Games
{3}{B}{B} — Sorcery — rare
Target opponent puts the cards from their hand on top of their library. Search that player's library for that many cards. The player puts those cards into their hand, then shuffles.

## Aether Inspector
{3}{W} — Creature — Dwarf Artificer — 2/3 — common
Vigilance
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

## Victory's Herald
{3}{W}{W}{W} — Creature — Angel — 4/4 — rare
Flying
Whenever this creature attacks, attacking creatures gain flying and lifelink until end of turn.

## You're Not Alone
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If you control three or more creatures, it gets +4/+4 until end of turn instead.

## Grind // Dust
{1}{B} // {3}{W} — Sorcery // Sorcery — rare
Put a -1/-1 counter on each of up to two target creatures. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Exile any number of target creatures that have -1/-1 counters on them.

## Arcane Encyclopedia
{3} — Artifact — Book — uncommon
{3}, {T}: Draw a card.

## Dahar Master
{3}{R} — Creature — Klingon Warrior — 4/3 — common
When this creature enters, you may sacrifice another nonland permanent. When you do, this creature deals 2 damage to any target.

## Demonic Appetite
{B} — Enchantment — Aura — common
Enchant creature you control
Enchanted creature gets +3/+3.
At the beginning of your upkeep, sacrifice a creature.

## Goblin Sledder
{R} — Creature — Goblin — 1/1 — common
Sacrifice a Goblin: Target creature gets +1/+1 until end of turn.

## Journey to Oblivion
{4}{W} — Enchantment — uncommon
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Crop Sigil
{G} — Enchantment — uncommon
At the beginning of your upkeep, you may mill a card.
Delirium — {2}{G}, Sacrifice this enchantment: Return up to one target creature card and up to one target land card from your graveyard to your hand. Activate only if there are four or more card types among cards in your graveyard.

## Fool's Demise
{4}{U} — Enchantment — Aura — uncommon
Enchant creature
When enchanted creature dies, return that card to the battlefield under your control.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Sword of Feast and Famine
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from black and from green.
Whenever equipped creature deals combat damage to a player, that player discards a card and you untap all lands you control.
Equip {2}

## Summon: Knights of Round
{6}{W}{W} — Enchantment Creature — Saga Knight — 3/3 — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after V.)
I, II, III, IV — Create three 2/2 white Knight creature tokens.
V — Ultimate End — Other creatures you control get +2/+2 until end of turn. Put an indestructible counter on each of them.
Indestructible

## Braids, Conjurer Adept
{2}{U}{U} — Legendary Creature — Human Wizard — 2/2 — rare
At the beginning of each player's upkeep, that player may put an artifact, creature, or land card from their hand onto the battlefield.

## Adrix and Nev, Twincasters
{2}{G}{U} — Legendary Creature — Merfolk Wizard — 2/2 — mythic
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
If one or more tokens would be created under your control, twice that many of those tokens are created instead.

## Engine Rat
{B} — Creature — Zombie Rat — 1/1 — common
Deathtouch
{5}{B}: Each opponent loses 2 life.

## Steel Hellkite
{6} — Artifact Creature — Dragon — 5/5 — rare
Flying
{2}: This creature gets +1/+0 until end of turn.
{X}: Destroy each nonland permanent with mana value X whose controller was dealt combat damage by this creature this turn. Activate only once each turn.

## Jhoira, Weatherlight Captain
{2}{U}{R} — Legendary Creature — Human Artificer — 3/3 — rare
Whenever you cast a historic spell, draw a card. (Artifacts, legendaries, and Sagas are historic.)

## Ivora, Insatiable Heir
{1}{R} — Legendary Creature — Vampire Warrior — 1/1 — uncommon
Trample
When Ivora enters and whenever it deals combat damage to a player, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you discard a card, put a +1/+1 counter on Ivora.

## Elder Owyn Lyons
{2}{W}{U} — Legendary Creature — Human Knight — 3/3 — uncommon
Artifacts you control have ward {1}. (Whenever an artifact you control becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
When Elder Owyn Lyons enters or dies, return target artifact card from your graveyard to your hand.

## Visage of Dread // Dread Osseosaur
{1}{B} — Artifact // Creature — Dinosaur Skeleton Horror — uncommon
When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

## Pheres-Band Thunderhoof
{4}{G} — Creature — Centaur Warrior — 3/4 — common
Heroic — Whenever you cast a spell that targets this creature, put two +1/+1 counters on this creature.

## Desiccated Naga
{2}{B} — Creature — Zombie Snake — 3/2 — uncommon
{3}{B}: Target opponent loses 2 life and you gain 2 life. Activate only if you control a Liliana planeswalker.

## Pledge of Loyalty
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has protection from each color among permanents you control. This effect doesn't remove this Aura.

## Hulking Metamorph
{9} — Artifact Creature — Shapeshifter — 7/7 — uncommon
Prototype {2}{U}{U} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
You may have this creature enter as a copy of an artifact or creature you control, except it's an artifact creature in addition to its other types, and its power and toughness are equal to this creature's power and toughness.

## Ghirapur Aether Grid
{2}{R} — Enchantment — uncommon
Tap two untapped artifacts you control: This enchantment deals 1 damage to any target.

## Goblin Grenade
{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a Goblin.
Goblin Grenade deals 5 damage to any target.

## Fire Ants
{2}{R} — Creature — Insect — 2/1 — uncommon
{T}: This creature deals 1 damage to each other creature without flying.

## Alive // Well
{3}{G} // {W} — Sorcery // Sorcery — uncommon
Create a 3/3 green Centaur creature token.
Fuse (You may cast one or both halves of this card from your hand.) // You gain 2 life for each creature you control.
Fuse (You may cast one or both halves of this card from your hand.)

## Sun-Crowned Hunters
{4}{R}{R} — Creature — Dinosaur — 5/4 — common
Enrage — Whenever this creature is dealt damage, it deals 3 damage to target opponent or planeswalker.

## Murmurs from Beyond
{2}{U} — Instant — Arcane — common
Reveal the top three cards of your library. An opponent chooses one of them. Put that card into your graveyard and the rest into your hand.

## Rowan, Scion of War
{1}{B}{R} — Legendary Creature — Human Wizard — 4/2 — mythic
Menace
{T}: Spells you cast this turn that are black and/or red cost {X} less to cast, where X is the amount of life you lost this turn. Activate only as a sorcery.

## Gary Clone
{1}{W} — Creature — Human Citizen — 1/3 — uncommon
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
Whenever this creature attacks, each creature you control named Gary Clone gets +1/+0 until end of turn.

## Demonic Taskmaster
{2}{B} — Creature — Demon — 4/3 — uncommon
Flying
At the beginning of your upkeep, sacrifice a creature other than this creature.

## Uldaros Theorix
{3}{U}{B}{B} — Legendary Creature — Elder Sphinx — 5/5 — mythic
Flying
When Uldaros Theorix enters, if you cast him, exile up to one target nonland card of each card type from your graveyard. Copy those cards. You may cast any number of spells with total mana value 6 or less from among the copies without paying their mana costs. (Permanent spells cast this way become tokens.)

## Temple Elder
{2}{W} — Creature — Human Cleric — 1/2 — uncommon
{T}: You gain 1 life. Activate only during your turn, before attackers are declared.

## Spiteful Shadows
{1}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature is dealt damage, it deals that much damage to its controller.

## Rathi Intimidator
{1}{B}{B} — Creature — Phyrexian Horror Mercenary — 2/1 — common
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{2}, {T}: Search your library for a Mercenary permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

## Propaganda
{2}{U} — Enchantment — uncommon
Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

## Floodwaters
{4}{U}{U} — Sorcery — common
Return up to two target creatures to their owners' hands.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Blight Titan
{4}{B}{B} — Creature — Phyrexian Giant — 6/6 — rare
Deathtouch
Whenever this creature enters or attacks, mill two cards, then incubate X, where X is the number of creature cards in your graveyard. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Deluge of Doom
{2}{B} — Sorcery — rare
All creatures get -X/-X until end of turn, where X is the number of card types among cards in your graveyard.

## Basilica Stalker
{5}{B} — Creature — Vampire Detective — 3/4 — common
Flying
Whenever this creature deals combat damage to a player, you gain 1 life and surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Disguise {4}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Face of Divinity
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2.
As long as another Aura is attached to enchanted creature, it has first strike and lifelink.

## Pyrotechnics
{4}{R} — Sorcery — uncommon
Pyrotechnics deals 4 damage divided as you choose among any number of targets.

## Wasteland Strangler
{2}{B} — Creature — Eldrazi Processor — 3/2 — rare
Devoid (This card has no color.)
When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, target creature gets -3/-3 until end of turn.

## Twinflame
{1}{R} — Sorcery — rare
Strive — This spell costs {2}{R} more to cast for each target beyond the first.
Choose any number of target creatures you control. For each of them, create a token that's a copy of that creature, except it has haste. Exile those tokens at the beginning of the next end step.

## Blind-Spot Giant
{2}{R} — Creature — Giant Warrior — 4/3 — common
This creature can't attack or block unless you control another Giant.

## Traxos, Scourge of Kroog
{4} — Legendary Artifact Creature — Dragon Construct — 7/7 — rare
Trample
Traxos enters tapped and doesn't untap during your untap step.
Whenever you cast a historic spell, untap Traxos. (Artifacts, legendaries, and Sagas are historic.)

## Phantom Centaur
{2}{G}{G} — Creature — Centaur Spirit — 2/0 — uncommon
Protection from black
This creature enters with three +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## Predators' Hour
{1}{B} — Sorcery — rare
Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, exile the top card of that player's library face down. You may look at and play that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell."

## Vendetta
{B} — Instant — common
Destroy target nonblack creature. It can't be regenerated. You lose life equal to that creature's toughness.

## Wren's Run Hydra
{X}{G} — Creature — Hydra — 0/0 — uncommon
Reach
This creature enters with X +1/+1 counters on it.
Reinforce X—{X}{G}{G} ({X}{G}{G}, Discard this card: Put X +1/+1 counters on target creature.)

## Harbor Bandit
{2}{B} — Creature — Human Rogue — 2/2 — uncommon
This creature gets +1/+1 as long as you control an Island.
{1}{U}: This creature can't be blocked this turn.

## Chart a Course
{1}{U} — Sorcery — uncommon
Draw two cards. Then discard a card unless you attacked this turn.

## Infantry Veteran
{W} — Creature — Human Soldier — 1/1 — common
{T}: Target attacking creature gets +1/+1 until end of turn.

## Sister Hospitaller
{4}{W}{B} — Creature — Human Cleric — 3/2 — rare
Medicus Ministorum — When this creature enters, return target creature card from your graveyard to the battlefield. You gain life equal to its mana value.

## Civic Gardener
{1}{G} — Creature — Human Citizen — 2/2 — common
Whenever this creature attacks, untap target creature or land.

## Stolen Strategy
{4}{R} — Enchantment — rare
At the beginning of your upkeep, exile the top card of each opponent's library. Until end of turn, you may cast spells from among those exiled cards, and you may spend mana as though it were mana of any color to cast those spells.

## Timberland Guide
{1}{G} — Creature — Human Scout — 1/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Cephalid Snitch
{1}{U} — Creature — Octopus Wizard — 1/1 — common
Sacrifice this creature: Target creature loses protection from black until end of turn.

## Fork in the Road
{1}{G} — Sorcery — common
Search your library for up to two basic land cards and reveal them. Put one into your hand and the other into your graveyard. Then shuffle.

## Spartan Veteran
{R} — Creature — Human Soldier — 1/1 — common
During your turn, this creature has first strike. (It deals combat damage before creatures without first strike.)
{2}: This creature gets +1/+0 until end of turn.

## Koma's Faithful
{2}{B} — Creature — Elf Cleric — 3/1 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

## Rage Extractor
{4}{R/P} — Artifact — uncommon
({R/P} can be paid with either {R} or 2 life.)
Whenever you cast a spell with {H} in its mana cost, this artifact deals damage equal to that spell's mana value to any target.

## Practical Research
{3}{U}{R} — Instant — uncommon
Draw four cards. Then discard two cards unless you discard an instant or sorcery card.

## Crush of Wurms
{6}{G}{G}{G} — Sorcery — rare
Create three 6/6 green Wurm creature tokens.
Flashback {9}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Wydwen, the Biting Gale
{2}{U}{B} — Legendary Creature — Faerie Wizard — 3/3 — rare
Flash
Flying
{U}{B}, Pay 1 life: Return Wydwen to its owner's hand.

## Indominus Rex, Alpha
{1}{U/B}{U/B}{G}{G} — Legendary Creature — Dinosaur Mutant — 6/6 — rare
As Indominus Rex enters, discard any number of creature cards. It enters with a flying counter on it if a card discarded this way has flying. The same is true for first strike, double strike, deathtouch, hexproof, haste, indestructible, lifelink, menace, reach, trample, and vigilance.
When Indominus Rex enters, draw a card for each counter on it.

## Karmic Guide
{3}{W}{W} — Creature — Angel Spirit — 2/2 — rare
Flying, protection from black
Echo {3}{W}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, return target creature card from your graveyard to the battlefield.

## Skycrash
{1}{R} — Instant — uncommon
Destroy target artifact.
Cycling {R} ({R}, Discard this card: Draw a card.)

## Lullmage's Familiar
{1}{G}{U} — Creature — Beast — 2/4 — uncommon
{T}: Add {G} or {U}.
Whenever you cast a kicked spell, you gain 2 life.

## Odric's Outrider
{3}{W} — Creature — Human Knight — 2/4 — uncommon
Whenever this creature or another creature you control dies, put a +1/+1 counter on target creature you control.

## Flamekin Brawler
{R} — Creature — Elemental Warrior — 0/2 — common
{R}: This creature gets +1/+0 until end of turn.

## Ground Rift
{R} — Sorcery — common
Target creature without flying can't block this turn.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Candles' Glow
{1}{W} — Instant — Arcane — uncommon
Prevent the next 3 damage that would be dealt to any target this turn. You gain life equal to the damage prevented this way.
Splice onto Arcane {1}{W} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Crossroads Candleguide
{4} — Artifact Creature — Scarecrow — 3/4 — common
When this creature enters, exile up to one target card from a graveyard.
{2}: Add one mana of any color.

## Struggle for Skemfar
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. Then that creature fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)
Foretell {G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Chittering Skitterling
{2}{B} — Creature — Phyrexian Rat — 1/4 — uncommon
Corrupted — Sacrifice an artifact or creature: Draw a card. Activate only if an opponent has three or more poison counters and only once each turn.

## Bomb Squad
{3}{R} — Creature — Dwarf — 1/1 — rare
{T}: Put a fuse counter on target creature.
At the beginning of your upkeep, put a fuse counter on each creature with a fuse counter on it.
Whenever a creature has four or more fuse counters on it, remove all fuse counters from it and destroy it. That creature deals 4 damage to its controller.

## Illusionist's Gambit
{2}{U}{U} — Instant — rare
Cast this spell only during the declare blockers step on an opponent's turn.
Remove all attacking creatures from combat and untap them. After this phase, there is an additional combat phase. Each of those creatures attacks that combat if able. They can't attack you or planeswalkers you control that combat.

## Lawbringer
{2}{W} — Creature — Kor Rebel — 2/2 — common
{T}, Sacrifice this creature: Exile target red creature.

## Incandescent Aria
{R}{G}{W} — Sorcery — rare
Incandescent Aria deals 3 damage to each nontoken creature.

## Master's Guidance
{2}{G} — Enchantment — rare
Whenever you attack with two or more legendary creatures, put a +1/+1 counter on each of up to two target attacking creatures.
At the beginning of your end step, if you control a creature with power 4 or greater, draw a card.

## Galvanic Alchemist
{2}{U} — Creature — Human Wizard — 1/4 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, each of those creatures has "{2}{U}: Untap this creature."

## Kyren Archive
{3} — Artifact — Book — rare
At the beginning of your upkeep, you may exile the top card of your library face down.
{5}, Discard your hand, Sacrifice this artifact: Put all cards exiled with this artifact into their owner's hand.

## Aerie Mystics
{4}{W} — Creature — Bird Wizard — 3/3 — uncommon
Flying
{1}{G}{U}: Creatures you control gain shroud until end of turn. (They can't be the targets of spells or abilities.)

## Defenestrate
{2}{B} — Instant — common
Destroy target creature without flying.

## Samurai's Katana
{2}{R} — Artifact — Equipment — uncommon
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +2/+2, has trample and haste, and is a Samurai in addition to its other types.
Murasame — Equip {5}

## Sultai Charm
{B}{G}{U} — Instant — uncommon
Choose one —
• Destroy target monocolored creature.
• Destroy target artifact or enchantment.
• Draw two cards, then discard a card.

## Skeletal Kathari
{4}{B} — Creature — Bird Skeleton — 3/2 — common
Flying
{B}, Sacrifice a creature: Regenerate this creature.

## Harmonic Convergence
{2}{G} — Instant — uncommon
Put all enchantments on top of their owners' libraries.

## HYDRA Infiltration
{3}{B} — Enchantment — common
When this enchantment enters, target opponent discards two cards.
Whenever a creature you control attacks alone, target opponent loses 1 life and you gain 1 life.

## Elves of Deep Shadow
{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {B}. This creature deals 1 damage to you.

## Wren's Run Vanquisher
{1}{G} — Creature — Elf Warrior — 3/3 — uncommon
As an additional cost to cast this spell, reveal an Elf card from your hand or pay {3}.
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)

## Roil Spout
{1}{W}{U} — Sorcery — uncommon
Put target creature on top of its owner's library.
Awaken 4—{4}{W}{U} (If you cast this spell for {4}{W}{U}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Pridemalkin
{2}{G} — Creature — Cat — 2/1 — common
When this creature enters, put a +1/+1 counter on target creature you control.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Cryptid Inspector
{2}{G} — Creature — Elf Warrior — 2/3 — common
Vigilance
Whenever a face-down permanent you control enters and whenever this creature or another permanent you control is turned face up, put a +1/+1 counter on this creature.

## Electrickery
{R} — Instant — common
Electrickery deals 1 damage to target creature you don't control.
Overload {1}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Frontier Siege
{3}{G} — Enchantment — rare
As this enchantment enters, choose Khans or Dragons.
• Khans — At the beginning of each of your main phases, add {G}{G}.
• Dragons — Whenever a creature you control with flying enters, you may have it fight target creature you don't control.

## Hammerfist Giant
{4}{R}{R} — Creature — Giant Warrior — 5/4 — rare
{T}: This creature deals 4 damage to each creature without flying and each player.

## Pippin, Guard of the Citadel
{W}{U} — Legendary Creature — Halfling Soldier — 2/2 — rare
Vigilance, ward {1}
{T}: Another target creature you control gains protection from the card type of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that type.)

## Secure the Wastes
{X}{W} — Instant — rare
Create X 1/1 white Warrior creature tokens.

## Blast Zone
(no cost) — Land — rare
This land enters with a charge counter on it.
{T}: Add {C}.
{X}{X}, {T}: Put X charge counters on this land.
{3}, {T}, Sacrifice this land: Destroy each nonland permanent with mana value equal to the number of charge counters on this land.

## Arcbound Reclaimer
{4} — Artifact Creature — Golem — 0/0 — rare
Remove a +1/+1 counter from this creature: Put target artifact card from your graveyard on top of your library.
Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Tangle Wire
{3} — Artifact — rare
Fading 4 (This artifact enters with four fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
At the beginning of each player's upkeep, that player taps an untapped artifact, creature, or land they control for each fade counter on this artifact.

## Bebop, Warthog Warrior
{4}{B} — Legendary Creature — Boar Mutant Warrior — 5/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
Rhinos you control have menace.
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Hofri Ghostforge
{3}{R}{W} — Legendary Creature — Dwarf Cleric — 4/5 — mythic
Spirits you control get +1/+1 and have trample and haste.
Whenever another nontoken creature you control dies, exile it. If you do, create a token that's a copy of that creature, except it's a Spirit in addition to its other types and it has "When this token leaves the battlefield, return the exiled card to its owner's graveyard."

## Jwari Disruption // Jwari Ruins
{1}{U} — Instant // Land — uncommon
Counter target spell unless its controller pays {1}. // This land enters tapped.
{T}: Add {U}.

## Mogg Alarm
{1}{R}{R} — Sorcery — uncommon
You may sacrifice two Mountains rather than pay this spell's mana cost.
Create two 1/1 red Goblin creature tokens.

## Pulse of Murasa
{2}{G} — Instant — uncommon
Return target creature or land card from a graveyard to its owner's hand. You gain 6 life.

## Phantom Tiger
{2}{G} — Creature — Cat Spirit — 1/0 — common
This creature enters with two +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## D'Avenant Trapper
{2}{W} — Creature — Human Archer — 3/2 — common
Whenever you cast a historic spell, tap target creature an opponent controls. (Artifacts, legendaries, and Sagas are historic.)

## Saruman the White
{4}{U} — Legendary Creature — Avatar Wizard — 4/4 — uncommon
Ward {2}
Whenever you cast your second spell each turn, amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Dizzy Spell
{U} — Instant — common
Target creature gets -3/-0 until end of turn.
Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Junk Jet
{1}{R} — Artifact — Equipment — rare
When this Equipment enters, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
{3}, Sacrifice another artifact: Double equipped creature's power until end of turn.
Equip {1}

## Scaled Hulk
{5}{G} — Creature — Spirit — 4/4 — common
Whenever you cast a Spirit or Arcane spell, this creature gets +2/+2 until end of turn.

## Gloom Stalker
{2}{W} — Creature — Dwarf Ranger — 2/3 — common
As long as you've completed a dungeon, this creature has double strike.

## Kyoshi Village
(no cost) — Land — common
This land enters tapped.
{T}: Add {G} or {W}.
{4}, {T}, Sacrifice this land: Draw a card.

## Dr. Eggman
{2}{U}{B}{R} — Legendary Creature — Human Scientist — 3/6 — mythic
Flying
At the beginning of your end step, draw a card. Then each opponent faces a villainous choice — That player discards a card, or you may put a Construct, Robot, or Vehicle card from your hand onto the battlefield.

## White Mage's Staff
{1}{W} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+1, has "Whenever this creature attacks, you gain 1 life," and is a Cleric in addition to its other types.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Flourishing Defenses
{4}{G} — Enchantment — uncommon
Whenever a -1/-1 counter is put on a creature, you may create a 1/1 green Elf Warrior creature token.

## Flaying Tendrils
{1}{B}{B} — Sorcery — uncommon
Devoid (This card has no color.)
All creatures get -2/-2 until end of turn. If a creature would die this turn, exile it instead.

## Traumatic Visions
{3}{U}{U} — Instant — common
Counter target spell.
Basic landcycling {1}{U} ({1}{U}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Living Lies of Loki
{1}{U} — Creature — Illusion Villain — 1/3 — uncommon
This creature gets +1/+0 for each other Illusion you control.
When this creature dies, draw a card.

## Larceny
{3}{B}{B} — Enchantment — rare
Whenever a creature you control deals combat damage to a player, that player discards a card.

## Cool but Rude
{1}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever you attack, you may discard a card. If you do, draw a card.
{1}{R}: Level 2
Whenever you discard a card, this Class deals 2 damage to each opponent.
{1}{R}: Level 3
When this Class becomes level 3, search your library for a card, put it into your hand, shuffle, then discard a card at random.

## Hangar Scrounger
{2}{R} — Creature — Dwarf Pilot — 2/1 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

## Furyblade Vampire
{1}{R} — Creature — Vampire Berserker — 1/2 — uncommon
Trample
At the beginning of combat on your turn, you may discard a card. If you do, this creature gets +3/+0 until end of turn.

## Tethered Skirge
{2}{B} — Creature — Phyrexian Imp — 2/2 — uncommon
Flying
Whenever this creature becomes the target of a spell or ability, you lose 1 life.

## Dusyut Earthcarver
{5}{G} — Creature — Elephant Druid — 4/4 — common
Reach
When this creature enters, it endures 3. (Put three +1/+1 counters on it or create a 3/3 white Spirit creature token.)

## Cone of Flame
{3}{R}{R} — Sorcery — uncommon
Cone of Flame deals 1 damage to any target, 2 damage to another target, and 3 damage to a third target.

## Netherborn Phalanx
{5}{B} — Creature — Horror — 2/4 — uncommon
When this creature enters, each opponent loses 1 life for each creature they control.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Tiger-Seal
{U} — Creature — Cat Seal — 3/3 — rare
Vigilance
At the beginning of your upkeep, tap this creature.
Whenever you draw your second card each turn, untap this creature.

## Cave Tiger
{2}{G} — Creature — Cat — 2/2 — common
Whenever this creature becomes blocked by a creature, this creature gets +1/+1 until end of turn.

## Visions of Beyond
{U} — Instant — rare
Draw a card. If a graveyard has twenty or more cards in it, draw three cards instead.

## Animal Boneyard
{2}{W} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}, Sacrifice a creature: You gain life equal to the sacrificed creature's toughness."

## Gearshift Ace
{1}{W} — Creature — Dwarf Pilot — 2/1 — uncommon
First strike
Whenever this creature crews a Vehicle, that Vehicle gains first strike until end of turn.

## Thunderbreak Regent
{2}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Whenever a Dragon you control becomes the target of a spell or ability an opponent controls, this creature deals 3 damage to that player.

## Obsidian Obelisk
{2} — Artifact — rare
This artifact enters tapped.
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast a multicolored spell.

## Sheltered Valley
(no cost) — Land — rare
If this land would enter, instead sacrifice each other permanent named Sheltered Valley you control, then put this land onto the battlefield.
At the beginning of your upkeep, if you control three or fewer lands, you gain 1 life.
{T}: Add {C}.

## Tellah, Great Sage
{3}{U}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Whenever you cast a noncreature spell, create a 1/1 colorless Hero creature token. If four or more mana was spent to cast that spell, draw two cards. If eight or more mana was spent to cast that spell, sacrifice Tellah and it deals that much damage to each opponent.

## Angelic Overseer
{3}{W}{W} — Creature — Angel — 5/3 — mythic
Flying
As long as you control a Human, this creature has hexproof and indestructible.

## Emergent Woodwurm
{6}{G} — Creature — Wurm — 4/4 — rare
Backup 3 (When this creature enters, put three +1/+1 counters on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, look at the top X cards of your library, where X is its power. You may put a permanent card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Flip the Switch
{2}{U} — Instant — common
Counter target spell unless its controller pays {4}. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Firewild Borderpost
{1}{R}{G} — Artifact — common
You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
This artifact enters tapped.
{T}: Add {R} or {G}.

## Rift Bolt
{2}{R} — Sorcery — common
Rift Bolt deals 3 damage to any target.
Suspend 1—{R} (Rather than cast this card from your hand, you may pay {R} and exile it with a time counter on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Curse of the Cabal
{9}{B} — Sorcery — rare
Target player sacrifices half the permanents they control of their choice, rounded down.
Suspend 2—{2}{B}{B} (Rather than cast this card from your hand, you may pay {2}{B}{B} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
At the beginning of each player's upkeep, if this card is suspended, that player may sacrifice a permanent of their choice. If the player does, put two time counters on this card.

## Tajuru Stalwart
{2}{G} — Creature — Elf Scout Ally — 0/1 — common
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

## Eshki, Temur's Roar
{G}{U}{R} — Legendary Creature — Human Warrior — 2/2 — mythic
Whenever you cast a creature spell, put a +1/+1 counter on Eshki. If that spell's power is 4 or greater, draw a card. If that spell's power is 6 or greater, Eshki deals damage equal to Eshki's power to each opponent.

## Tangletrap
{1}{G} — Instant — common
Choose one —
• Tangletrap deals 5 damage to target creature with flying.
• Destroy target artifact.

## Vengeful Pharaoh
{2}{B}{B}{B} — Creature — Zombie — 5/4 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever combat damage is dealt to you or a planeswalker you control, if this card is in your graveyard, destroy target attacking creature, then put this card on top of your library.

## Clarion Cathars
{3}{W} — Creature — Human Knight — 3/3 — common
When this creature enters, create a 1/1 white Human creature token.

## Quantum Entanglement
{1}{W} — Enchantment — rare
Flash
When this enchantment enters and at the beginning of your end step, you may pay {1}{W}. When you do, exile target creature you control, then return that card to the battlefield under its owner's control.

## Hivespine Wolverine
{3}{G}{G} — Creature — Elemental Wolverine — 5/4 — uncommon
When this creature enters, choose one —
• Put a +1/+1 counter on target creature you control.
• This creature fights target creature token.
• Destroy target artifact or enchantment.

## Bloodmad Vampire
{2}{R} — Creature — Vampire Berserker — 4/1 — common
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Dreg Recycler
{1}{B} — Creature — Phyrexian Beast — 2/2 — common
{T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

## Awakening Zone
{2}{G} — Enchantment — rare
At the beginning of your upkeep, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Scavenger Drake
{3}{B} — Creature — Drake — 1/1 — uncommon
Flying
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Landscape Painter // Vibrant Idea
{1}{U} // {4}{U} — Creature — Merfolk Wizard // Sorcery — 2/1 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw two cards.

## Bounty of Might
{4}{G}{G} — Instant — rare
Target creature gets +3/+3 until end of turn.
Target creature gets +3/+3 until end of turn.
Target creature gets +3/+3 until end of turn.

## Stillmoon Cavalier
{1}{W/B}{W/B} — Creature — Zombie Knight — 2/1 — rare
Protection from white and from black
{W/B}: This creature gains flying until end of turn.
{W/B}: This creature gains first strike until end of turn.
{W/B}{W/B}: This creature gets +1/+0 until end of turn.

## Llanowar Envoy
{2}{G} — Creature — Elf Scout — 3/2 — common
{1}{G}: Add one mana of any color.

## Eye Spy
{U} — Sorcery — uncommon
Look at the top card of target player's library. You may put that card into their graveyard.

## Slumbering Cerberus
{1}{R} — Creature — Dog — 4/2 — uncommon
This creature doesn't untap during your untap step.
Morbid — At the beginning of each end step, if a creature died this turn, untap this creature.
