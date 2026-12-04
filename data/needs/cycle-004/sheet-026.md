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

## Balefire Dragon
{5}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying
Whenever this creature deals combat damage to a player, it deals that much damage to each creature that player controls.

## Seller of Songbirds
{2}{W} — Creature — Human — 1/2 — common
When this creature enters, create a 1/1 white Bird creature token with flying.

## Gloomwidow's Feast
{3}{G} — Instant — common
Destroy target creature with flying. If that creature was blue or black, create a 1/2 green Spider creature token with reach. (It can block creatures with flying.)

## Curse of Shallow Graves
{2}{B} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever a player attacks enchanted player with one or more creatures, that attacking player may create a tapped 2/2 black Zombie creature token.

## Lightning Serpent
{X}{R} — Creature — Elemental Serpent — 2/1 — rare
Trample, haste
This creature enters with X +1/+0 counters on it.
At the beginning of the end step, sacrifice this creature.

## Balloon Peddler
{2}{U} — Creature — Human Spellshaper — 2/2 — common
{U}, {T}, Discard a card: Target creature gains flying until end of turn.

## Merchant's Dockhand
{1} — Artifact Creature — Construct — 1/2 — rare
{3}{U}, {T}, Tap X untapped artifacts you control: Look at the top X cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Skullsnap Nuisance
{U}{B} — Creature — Insect Skeleton — 1/4 — uncommon
Flying
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Ravenous Daggertooth
{2}{G} — Creature — Dinosaur — 3/2 — common
Enrage — Whenever this creature is dealt damage, you gain 2 life.

## Thrull Parasite
{B} — Creature — Thrull — 1/1 — uncommon
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
{T}, Pay 2 life: Remove a counter from target nonland permanent.

## Negate
{1}{U} — Instant — common
Counter target noncreature spell.

## Desert Twister
{4}{G}{G} — Sorcery — uncommon
Destroy target permanent.

## Proud Wildbonder
{2}{R/G}{R/G} — Creature — Human Warrior — 4/3 — uncommon
Trample
Creatures you control with trample have "You may have this creature assign its combat damage as though it weren't blocked."

## Carrion Rats
{B} — Creature — Rat — 2/1 — common
Whenever this creature attacks or blocks, any player may exile a card from their graveyard. If a player does, this creature assigns no combat damage this turn.

## Samut's Sprint
{R} — Instant — common
Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

## Wartime Protestors
{3}{R} — Creature — Human Rebel Ally — 4/4 — rare
Haste
Whenever another Ally you control enters, put a +1/+1 counter on that creature and it gains haste until end of turn.

## Korlash, Heir to Blackblade
{2}{B}{B} — Legendary Creature — Zombie Warrior — */* — rare
Korlash's power and toughness are each equal to the number of Swamps you control.
{1}{B}: Regenerate Korlash.
Grandeur — Discard another card named Korlash, Heir to Blackblade: Search your library for up to two Swamp cards, put them onto the battlefield tapped, then shuffle.

## Nicol Bolas, God-Pharaoh
{4}{U}{B}{R} — Legendary Planeswalker — Bolas — mythic
+2: Target opponent exiles cards from the top of their library until they exile a nonland card. Until end of turn, you may cast that card without paying its mana cost.
+1: Each opponent exiles two cards from their hand.
−4: Nicol Bolas deals 7 damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.
−12: Exile each nonland permanent your opponents control.

## Check for Traps
{1}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If an instant card or a card with flash is exiled this way, they lose 1 life. Otherwise, you lose 1 life.

## Helicarrier Strike
{W} — Instant — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Helicarrier Strike deals 2 damage to target attacking or blocking creature. If this spell was cast using teamwork, it deals 4 damage to that creature instead.

## Schema Thief
{3}{U} — Creature — Vedalken Rogue Artificer — 3/3 — rare
Flying
Whenever this creature deals combat damage to a player, create a token that's a copy of target artifact that player controls.

## Desperate Stand
{R}{W} — Sorcery — uncommon
Strive — This spell costs {R}{W} more to cast for each target beyond the first.
Any number of target creatures each get +2/+0 and gain first strike and vigilance until end of turn.

## Solidarity
{3}{W} — Instant — common
Creatures you control get +0/+5 until end of turn.

## Stoic Builder
{2}{G} — Creature — Human — 2/3 — common
When this creature enters, you may return target land card from your graveyard to your hand.

## Agent of the Fates
{1}{B}{B} — Creature — Human Assassin — 3/2 — rare
Deathtouch
Heroic — Whenever you cast a spell that targets this creature, each opponent sacrifices a creature of their choice.

## Case of the Ransacked Lab
{2}{U} — Enchantment — Case — rare
Instant and sorcery spells you cast cost {1} less to cast.
To solve — You've cast four or more instant and sorcery spells this turn. (If unsolved, solve at the beginning of your end step.)
Solved — Whenever you cast an instant or sorcery spell, draw a card.

## Zenos yae Galvus // Shinryu, Transcendent Rival
{3}{B}{B} — Legendary Creature — Human Noble Warrior // Legendary Creature — Dragon — 4/4 — rare
My First Friend — When Zenos yae Galvus enters, choose a creature an opponent controls. Until end of turn, creatures other than Zenos yae Galvus and the chosen creature get -2/-2.
When the chosen creature leaves the battlefield, transform Zenos yae Galvus. // Flying
As this creature transforms into Shinryu, choose an opponent.
Burning Chains — When the chosen player loses the game, you win the game.

## Hellion Eruption
{5}{R} — Sorcery — rare
Sacrifice all creatures you control, then create that many 4/4 red Hellion creature tokens.

## Citizen's Arrest
{1}{W}{W} — Enchantment — common
When this enchantment enters, exile target creature or planeswalker an opponent controls until this enchantment leaves the battlefield.

## Reality Twist
{U}{U}{U} — Enchantment — rare
Cumulative upkeep {1}{U}{U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
If tapped for mana, Plains produce {R}, Swamps produce {G}, Mountains produce {W}, and Forests produce {B} instead of any other type.

## Skarrgan Hellkite
{3}{R}{R} — Creature — Dragon — 4/4 — mythic
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Flying
{3}{R}: This creature deals 2 damage divided as you choose among one or two targets. Activate only if this creature has a +1/+1 counter on it.

## Beckoning Will-o'-Wisp
{2}{W} — Creature — Spirit — 1/3 — uncommon
Flying
Lure the Unwary — At the beginning of combat on your turn, choose an opponent.
Creatures attacking the last chosen player get +1/+0.

## Goatnap
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If that creature is a Goat, it also gets +3/+0 until end of turn.

## Saruli Gatekeepers
{3}{G} — Creature — Elf Warrior — 2/4 — common
When this creature enters, if you control two or more Gates, you gain 7 life.

## Daring Mechanic
{2}{W} — Creature — Human Artificer — 3/3 — common
{3}{W}: Put a +1/+1 counter on target Mount or Vehicle.

## Wolverine, Best There Is
{1}{R}{G} — Legendary Creature — Mutant Berserker Hero — 2/2 — mythic
Unrivaled Lethality — Double all damage Wolverine would deal.
At the beginning of each end step, if Wolverine dealt damage to another creature this turn, put a +1/+1 counter on him.
{1}{G}: Regenerate Wolverine. (The next time he would be destroyed this turn, instead tap him, remove him from combat, and heal all damage on him.)

## Rapacious Dragon
{4}{R} — Creature — Dragon — 3/3 — uncommon
Flying
When this creature enters, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Akki Underminer
{3}{R} — Creature — Goblin Rogue Shaman — 1/1 — uncommon
Whenever this creature deals combat damage to a player, that player sacrifices a permanent of their choice.

## Sanctum Spirit
{3}{W} — Creature — Spirit — 3/2 — common
Lifelink
Discard a historic card: This creature gains indestructible until end of turn. (Artifacts, legendaries, and Sagas are historic.)

## Finneas, Ace Archer
{G}{W} — Legendary Creature — Rabbit Archer — 2/2 — rare
Reach, vigilance
Whenever Finneas attacks, put a +1/+1 counter on each other creature you control that's a token or a Rabbit. Then if creatures you control have total power 10 or greater, draw a card.

## Triton Shorestalker
{U} — Creature — Merfolk Rogue — 1/1 — common
This creature can't be blocked.

## Metamorphic Blast
{U} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Until end of turn, target creature becomes a white Rabbit with base power and toughness 0/1.
+ {3} — Target player draws two cards.

## Burlfist Oak
{2}{G}{G} — Creature — Treefolk — 2/3 — uncommon
Whenever you draw a card, this creature gets +2/+2 until end of turn.

## Ojer Kaslem, Deepest Growth // Temple of Cultivation
{3}{G}{G} — Legendary Creature — God // Land — 6/5 — mythic
Trample
Whenever Ojer Kaslem deals combat damage to a player, reveal that many cards from the top of your library. You may put a creature card and/or a land card from among them onto the battlefield. Put the rest on the bottom in a random order.
When Ojer Kaslem dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Ojer Kaslem, Deepest Growth.)
{T}: Add {G}.
{2}{G}, {T}: Transform this land. Activate only if you control ten or more permanents and only as a sorcery.

## Overgrown Pest
{2}{G} — Creature — Pest — 2/2 — common
When this creature enters, look at the top five cards of your library. You may reveal a land or double-faced card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

## Earthen Ally
{G} — Creature — Human Soldier Ally — 0/2 — rare
This creature gets +1/+0 for each color among Allies you control.
{2}{W}{U}{B}{R}{G}: Earthbend 5. (Target land you control becomes a 0/0 creature with haste that's still a land. Put five +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Historian's Boon
{3}{W} — Enchantment — rare
Whenever this enchantment or another nontoken enchantment you control enters, create a 1/1 white Soldier creature token.
Whenever the final chapter ability of a Saga you control triggers, create a 4/4 white Angel creature token with flying and vigilance.

## Night of Souls' Betrayal
{2}{B}{B} — Legendary Enchantment — rare
All creatures get -1/-1.

## Aboshan, Cephalid Emperor
{4}{U}{U} — Legendary Creature — Octopus Noble — 3/3 — rare
Tap an untapped Octopus you control: Tap target permanent.
{U}{U}{U}: Tap all creatures without flying.

## Arcanist's Owl
{W/U}{W/U}{W/U}{W/U} — Artifact Creature — Bird — 3/3 — uncommon
Flying
When this creature enters, look at the top four cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Underworld Cerberus
{3}{B}{R} — Creature — Dog — 6/6 — mythic
This creature can't be blocked except by three or more creatures.
Cards in graveyards can't be the targets of spells or abilities.
When this creature dies, exile it and each player returns all creature cards from their graveyard to their hand.

## Mungha Wurm
{2}{G}{G} — Creature — Wurm — 6/5 — rare
You can't untap more than one land during your untap step.

## Kefka, Court Mage // Kefka, Ruler of Ruin
{2}{U}{B}{R} — Legendary Creature — Human Wizard // Legendary Creature — Avatar Wizard — 4/5 — mythic
Whenever Kefka enters or attacks, each player discards a card. Then you draw a card for each card type among cards discarded this way.
{8}: Each opponent sacrifices a permanent of their choice. Transform Kefka. Activate only as a sorcery. // Flying
Whenever an opponent loses life during your turn, you draw that many cards.

## He Who Hungers
{4}{B} — Legendary Creature — Spirit — 3/2 — rare
Flying
{1}, Sacrifice a Spirit: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.
Soulshift 4 (When this creature dies, you may return target Spirit card with mana value 4 or less from your graveyard to your hand.)

## Coffin Puppets
{3}{B}{B} — Creature — Zombie — 3/3 — rare
Sacrifice two lands: Return this card from your graveyard to the battlefield. Activate only during your upkeep and only if you control a Swamp.

## Armory Veteran
{1}{R} — Creature — Orc Warrior — 2/2 — common
As long as this creature is equipped, it has menace. (It can't be blocked except by two or more creatures.)

## Puppet Crafting
{1}{G} — Enchantment — Aura — rare
Enchant artifact or non-Aura enchantment
Enchanted permanent is a Construct creature with base power and toughness 5/5 in addition to its other types.
{4}{G}: Return this card from your graveyard to your hand.

## Parallel Lives
{3}{G} — Enchantment — rare
If an effect would create one or more tokens under your control, it creates twice that many of those tokens instead.

## Relic Golem
{3} — Artifact Creature — Golem — 6/6 — uncommon
This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
{2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

## Edifice of Authority
{3} — Artifact — uncommon
{1}, {T}: Target creature can't attack this turn. Put a brick counter on this artifact.
{1}, {T}: Until your next turn, target creature can't attack or block and its activated abilities can't be activated. Activate only if there are three or more brick counters on this artifact.

## Barrowin of Clan Undurr
{2}{W}{B} — Legendary Creature — Dwarf Cleric — 3/3 — uncommon
When Barrowin enters, venture into the dungeon. (Enter the first room or advance to the next room.)
Whenever Barrowin attacks, return up to one creature card with mana value 3 or less from your graveyard to the battlefield if you've completed a dungeon.

## Auriok Glaivemaster
{W} — Creature — Human Soldier — 1/1 — common
As long as this creature is equipped, it gets +1/+1 and has first strike.

## Long-Forgotten Gohei
{3} — Artifact — rare
Arcane spells you cast cost {1} less to cast.
Spirit creatures you control get +1/+1.

## Savage Offensive
{1}{R} — Sorcery — common
Kicker {G} (You may pay an additional {G} as you cast this spell.)
Creatures you control gain first strike until end of turn. If this spell was kicked, they get +1/+1 until end of turn.

## Voracious Typhon
{2}{G}{G} — Creature — Snake Beast — 4/4 — common
Escape—{5}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with three +1/+1 counters on it.

## Time Reversal
{3}{U}{U} — Sorcery — mythic
Each player shuffles their hand and graveyard into their library, then draws seven cards. Exile Time Reversal.

## Golgari Decoy
{3}{G} — Creature — Elf Rogue — 2/2 — uncommon
All creatures able to block this creature do so.
Scavenge {3}{G}{G} ({3}{G}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

## Jagged-Scar Archers
{1}{G}{G} — Creature — Elf Archer — */* — uncommon
Jagged-Scar Archers's power and toughness are each equal to the number of Elves you control.
{T}: This creature deals damage equal to its power to target creature with flying.

## Persecute
{2}{B}{B} — Sorcery — rare
Choose a color. Target player reveals their hand and discards all cards of that color.

## Tainted Aether
{2}{B}{B} — Enchantment — rare
Whenever a creature enters, its controller sacrifices a creature or land of their choice.

## Dathon, His Heart Open
{G}{U}{R} — Legendary Creature — Tamarian Officer — 3/3 — rare
Whenever you cast an enchantment spell, draw a card. If it's a Saga spell, Dathon deals 2 damage to each opponent.
{2}: Choose a counter on target enchantment you control. Put another counter of that kind on it. Activate only as a sorcery.

## Lithomancer's Focus
{W} — Instant — common
Target creature gets +2/+2 until end of turn. Prevent all damage that would be dealt to that creature this turn by colorless sources.

## Sudden Impact
{3}{R} — Instant — uncommon
Sudden Impact deals damage to target player equal to the number of cards in that player's hand.

## Shabraz, the Skyshark
{3}{W}{U} — Legendary Creature — Shark Bird — 3/3 — mythic
Partner with Brallin, Skyshark Rider
Flying
Whenever you draw a card, put a +1/+1 counter on Shabraz and you gain 1 life.
{W/U}: Target Human gains flying until end of turn.

## Cephalid Pathmage
{2}{U} — Creature — Octopus Wizard — 1/2 — common
This creature can't be blocked.
{T}, Sacrifice this creature: Target creature can't be blocked this turn.

## Jill, Shiva's Dominant // Shiva, Warden of Ice
{2}{U} — Legendary Creature — Human Noble Warrior // Legendary Enchantment Creature — Saga Elemental — 2/2 — rare
When Jill enters, return up to one other target nonland permanent to its owner's hand.
{3}{U}{U}, {T}: Exile Jill, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I, II — Mesmerize — Target creature can't be blocked this turn.
III — Cold Snap — Tap all lands your opponents control. Exile Shiva, then return it to the battlefield (front face up).

## Vermin Gorger
{1}{B} — Creature — Vampire — 2/2 — common
{T}, Sacrifice another creature: Each opponent loses 2 life and you gain 2 life.

## Stormbind
{1}{R}{G} — Enchantment — special
{2}, Discard a card at random: This enchantment deals 2 damage to any target.

## Franklin Richards, Ascendant
{5}{R} — Legendary Creature — Mutant Hero — 6/6 — rare
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, discover 6. (Exile cards from the top of your library until you exile a nonland card with mana value 6 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Divine Smite
{1}{W} — Instant — uncommon
Target creature or planeswalker an opponent controls phases out. If that permanent is black, exile it instead. (If it phases out, treat it and anything attached to it as though they don't exist until its controller's next turn.)

## Elder Pine of Jukai
{2}{G} — Creature — Spirit — 2/1 — common
Whenever you cast a Spirit or Arcane spell, reveal the top three cards of your library. Put all land cards revealed this way into your hand and the rest on the bottom of your library in any order.
Soulshift 2 (When this creature dies, you may return target Spirit card with mana value 2 or less from your graveyard to your hand.)

## Empty the Catacombs
{3}{B} — Sorcery — rare
Each player returns all creature cards from their graveyard to their hand.

## Tattermunge Maniac
{R/G} — Creature — Goblin Warrior — 2/1 — uncommon
This creature attacks each combat if able.

## Scalding Salamander
{2}{R} — Creature — Salamander — 2/1 — uncommon
Whenever this creature attacks, you may have it deal 1 damage to each creature without flying defending player controls.

## Keeper of the Beasts
{G}{G} — Creature — Human Wizard — 1/2 — uncommon
{G}, {T}: Choose target opponent who controls more creatures than you do as you activate this ability. Create a 2/2 green Beast creature token.

## Diviner of Victory // Unwind History
{U} // {1}{U} — Creature — Dwarf Wizard // Sorcery — 1/1 — rare
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Whenever you scry or surveil, this creature gets +1/+1 until end of turn. // Return target creature an opponent controls with mana value 3 or less to its owner's hand. Surveil 1.

## Deepchannel Mentor
{5}{U} — Creature — Merfolk Rogue — 2/2 — uncommon
Blue creatures you control can't be blocked.

## Edgar, Charmed Groom // Edgar Markov's Coffin
{2}{W}{B} — Legendary Creature — Vampire Noble // Legendary Artifact — 4/4 — rare
Other Vampires you control get +1/+1.
When Edgar dies, return it to the battlefield transformed under its owner's control. // At the beginning of your upkeep, create a 1/1 white and black Vampire creature token with lifelink and put a bloodline counter on Edgar Markov's Coffin. Then if there are three or more bloodline counters on it, remove those counters and transform it.

## Time Reaper
{3}{B}{B} — Creature — Alien Horror — 4/4 — rare
Flying, haste
Consume Anomaly — Whenever this creature deals combat damage to a player, put target face-up card they own in exile on the bottom of their library. If you do, you gain 3 life.

## Fungal Infection
{B} — Instant — common
Target creature gets -1/-1 until end of turn. Create a 1/1 green Saproling creature token.

## Persistent Constrictor
{4}{B} — Creature — Zombie Snake — 5/3 — rare
At the beginning of each opponent's upkeep, they lose 1 life and you put a -1/-1 counter on up to one target creature they control.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Nightmarish End
{2}{B} — Instant — uncommon
Target creature gets -X/-X until end of turn, where X is the number of cards in your hand.

## Retract
{U} — Instant — rare
Return all artifacts you control to their owner's hand.

## Resurrected Cultist
{2}{B} — Creature — Human Cleric — 4/1 — common
Delirium — {2}{B}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are four or more card types among cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

## Unravel
{1}{U}{U} — Instant — uncommon
Counter target spell. If the amount of mana spent to cast that spell was less than its mana value, you draw a card.

## Rally the Ancestors
{X}{W}{W} — Instant — rare
Return each creature card with mana value X or less from your graveyard to the battlefield. Exile those creatures at the beginning of your next upkeep. Exile Rally the Ancestors.

## Fated Retribution
{4}{W}{W}{W} — Instant — rare
Destroy all creatures and planeswalkers. If it's your turn, scry 2.

## Valakut Fireboar
{4}{R} — Creature — Elemental Boar — 1/7 — uncommon
Whenever this creature attacks, switch its power and toughness until end of turn.

## Stitcher's Apprentice
{1}{U} — Creature — Homunculus — 1/2 — common
{1}{U}, {T}: Create a 2/2 blue Homunculus creature token, then sacrifice a creature.

## Scion of Vitu-Ghazi
{3}{W}{W} — Creature — Elemental — 4/4 — rare
When this creature enters, if you cast it from your hand, create a 1/1 white Bird creature token with flying, then populate. (Create a token that's a copy of a creature token you control.)

## Devouring Sugarmaw // Have for Dinner
{2}{B}{B} // {1}{W} — Creature — Horror // Instant — Adventure — 6/6 — rare
Menace, trample
At the beginning of your upkeep, you may sacrifice an artifact, enchantment, or token. If you don't, tap this creature. // Create a 1/1 white Human creature token and a Food token. (Then exile this card. You may cast the creature later from exile.)

## Cliffrunner Behemoth
{3}{G} — Creature — Rhino Beast — 5/3 — rare
This creature has haste as long as you control a red permanent.
This creature has lifelink as long as you control a white permanent.

## Cursed Wombat
{B}{G} — Creature — Nightmare Wombat — 2/3 — uncommon
{2}{B}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Permanents you control have "Whenever one or more +1/+1 counters are put on this permanent, put an additional +1/+1 counter on it. This ability triggers only once each turn."

## Charix, the Raging Isle
{2}{U}{U} — Legendary Creature — Leviathan Crab — 0/17 — rare
Spells your opponents cast that target Charix cost {2} more to cast.
{3}: Charix gets +X/-X until end of turn, where X is the number of Islands you control.

## Living Terrain
{2}{G}{G} — Enchantment — Aura — uncommon
Enchant land
Enchanted land is a 5/6 green Treefolk creature that's still a land.

## Figure of Destiny
{R/W} — Creature — Kithkin — 1/1 — rare
{R/W}: This creature becomes a Kithkin Spirit with base power and toughness 2/2.
{R/W}{R/W}{R/W}: If this creature is a Spirit, it becomes a Kithkin Spirit Warrior with base power and toughness 4/4.
{R/W}{R/W}{R/W}{R/W}{R/W}{R/W}: If this creature is a Warrior, it becomes a Kithkin Spirit Warrior Avatar with base power and toughness 8/8, flying, and first strike.

## Ivory Charm
{W} — Instant — common
Choose one —
• All creatures get -2/-0 until end of turn.
• Tap target creature.
• Prevent the next 1 damage that would be dealt to any target this turn.

## Fog on the Barrow-Downs
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature is a Spirit and can't attack or block. (It loses all other creature types.)

## Warrior's Honor
{2}{W} — Instant — common
Creatures you control get +1/+1 until end of turn.

## Throne of the God-Pharaoh
{2} — Legendary Artifact — rare
At the beginning of your end step, each opponent loses life equal to the number of tapped creatures you control.

## Gruul Cluestone
{3} — Artifact — common
{T}: Add {R} or {G}.
{R}{G}, {T}, Sacrifice this artifact: Draw a card.

## Kin-Tree Warden
{G} — Creature — Human Warrior — 1/1 — common
{2}: Regenerate this creature.
Morph {G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Contraband Livestock
{1}{W} — Instant — uncommon
Exile target creature, then roll a d20.
1—9 | Its controller creates a 4/4 green Ox creature token.
10—19 | Its controller creates a 2/2 green Boar creature token.
20 | Its controller creates a 0/1 white Goat creature token.

## Workshop Elders
{6}{U} — Creature — Human Artificer — 4/4 — rare
Artifact creatures you control have flying.
At the beginning of combat on your turn, you may have target noncreature artifact you control become a 0/0 artifact creature. If you do, put four +1/+1 counters on it.

## Super Mutant Scavenger
{4}{G} — Creature — Mutant Warrior — 5/5 — uncommon
Trample
When this creature enters or dies, return up to one target Aura or Equipment card from your graveyard to your hand.

## Magus of the Scroll
{R} — Creature — Human Wizard — 1/1 — rare
{3}, {T}: Choose a card name, then reveal a card at random from your hand. If that card has the chosen name, this creature deals 2 damage to any target.

## Lunge
{2}{R} — Instant — common
Lunge deals 2 damage to target creature and 2 damage to target player or planeswalker.

## Tethermage's Advantage
{G} — Instant — common
Target creature gets +2/+2 and gains reach until end of turn. Untap it.

## Windcrag Siege
{1}{R}{W} — Enchantment — rare
As this enchantment enters, choose Mardu or Jeskai.
• Mardu — If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
• Jeskai — At the beginning of your upkeep, create a 1/1 red Goblin creature token. It gains lifelink and haste until end of turn.

## Tiamat
{2}{W}{U}{B}{R}{G} — Legendary Creature — Dragon God — 7/7 — mythic
Flying
When Tiamat enters, if you cast it, search your library for up to five Dragon cards not named Tiamat that each have different names, reveal them, put them into your hand, then shuffle.

## Savanti Romero, Time's Exile
{3}{B}{B} — Legendary Creature — Demon Wizard — 4/4 — rare
Trample
At the beginning of combat on your turn, put a +1/+1 counter on Savanti Romero. Then you draw X cards and lose X life, where X is the number of counters on Savanti Romero.

## Otawara, Soaring City
(no cost) — Legendary Land — rare
{T}: Add {U}.
Channel — {3}{U}, Discard this card: Return target artifact, creature, enchantment, or planeswalker to its owner's hand. This ability costs {1} less to activate for each legendary creature you control.

## Grisly Transformation
{2}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has intimidate. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Darkest Hour
{B} — Enchantment — rare
All creatures are black.

## Lobelia Sackville-Baggins
{2}{B} — Legendary Creature — Halfling Citizen — 2/3 — rare
Flash
Menace
When Lobelia enters, exile target creature card from an opponent's graveyard that was put there from the battlefield this turn, then create X Treasure tokens, where X is the exiled card's power.

## Timothar, Baron of Bats
{4}{B}{B} — Legendary Creature — Vampire Noble — 4/4 — mythic
Ward—Discard a card.
Whenever another nontoken Vampire you control dies, you may pay {1} and exile it. If you do, create a 1/1 black Bat creature token with flying. It gains "When this token deals combat damage to a player, sacrifice it and return the exiled card to the battlefield tapped."

## Coeurl
{1}{W} — Creature — Cat Beast — 2/2 — common
{1}{W}, {T}: Tap target nonenchantment creature.

## Assure // Assemble
{G/W}{G/W} // {4}{G}{W} — Instant // Instant — rare
Put a +1/+1 counter on target creature. That creature gains indestructible until end of turn. // Create three 2/2 green and white Elf Knight creature tokens with vigilance.

## Cleansing Ray
{1}{W} — Sorcery — common
Choose one —
• Destroy target Vampire.
• Destroy target enchantment.

## Pull from the Grave
{2}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand. You gain 2 life.

## Baird, Argivian Recruiter
{R}{W} — Legendary Creature — Human Soldier — 2/2 — uncommon
At the beginning of your end step, if you control a creature with power greater than its base power, create a 1/1 white Soldier creature token.

## Bioplasm
{3}{G}{G} — Creature — Ooze — 4/4 — rare
Whenever this creature attacks, exile the top card of your library. If it's a creature card, this creature gets +X/+Y until end of turn, where X is the exiled creature card's power and Y is its toughness.

## Graveshifter
{3}{B} — Creature — Shapeshifter — 2/2 — uncommon
Changeling (This card is every creature type.)
When this creature enters, you may return target creature card from your graveyard to your hand.

## Body Launderer
{2}{B}{B} — Creature — Ogre Rogue — 3/3 — mythic
Deathtouch
Whenever another nontoken creature you control dies, this creature connives.
When this creature dies, return another target non-Rogue creature card with equal or lesser power from your graveyard to the battlefield.

## Case of the Pilfered Proof
{1}{W} — Enchantment — Case — uncommon
Whenever a Detective you control enters or is turned face up, put a +1/+1 counter on it.
To solve — You control three or more Detectives. (If unsolved, solve at the beginning of your end step.)
Solved — If one or more tokens would be created under your control, those tokens plus a Clue token are created instead. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## The Emperor of Palamecia // The Lord Master of Hell
{U}{R} — Legendary Creature — Human Noble Wizard // Legendary Creature — Demon Noble Wizard — 2/2 — uncommon
{T}: Add {U} or {R}. Spend this mana only to cast a noncreature spell.
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, put a +1/+1 counter on The Emperor of Palamecia. Then if it has three or more +1/+1 counters on it, transform it. // Starfall — Whenever The Lord Master of Hell attacks, it deals X damage to each opponent, where X is the number of noncreature, nonland cards in your graveyard.

## Ulcerate
{B} — Instant — uncommon
Target creature gets -3/-3 until end of turn. You lose 3 life.

## Chocobo Knights
{3}{W} — Creature — Human Knight — 3/3 — rare
Whenever you attack, creatures you control with counters on them gain double strike until end of turn.

## Esper Sojourners
{W}{U}{B} — Artifact Creature — Vedalken Wizard — 2/3 — common
When you cycle this card and when this creature dies, you may tap or untap target permanent.
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

## Shessra, Death's Whisper
{2}{B}{G} — Legendary Creature — Human Elf Warlock — 1/3 — uncommon
Bewitching Whispers — When Shessra enters, target creature blocks this turn if able.
Whispers of the Grave — At the beginning of your end step, if a creature died this turn, you may pay 2 life. If you do, draw a card.

## Secrets of the Key
{U} — Instant — common
Investigate. If this spell was cast from a graveyard, investigate twice instead. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Flashback {3}{U}

## Thundering Djinn
{3}{U}{R} — Creature — Djinn — 3/4 — uncommon
Flying
Whenever this creature attacks, it deals damage to any target equal to the number of cards you've drawn this turn.

## Shu Farmer
{1}{W} — Creature — Human — 1/1 — common
{T}: You gain 1 life. Activate only during your turn, before attackers are declared.

## Coalhauler Swine
{4}{R}{R} — Creature — Boar Beast — 4/4 — common
Whenever this creature is dealt damage, it deals that much damage to each player.

## Carrion Locust
{2}{B} — Creature — Insect Horror — 2/1 — common
Flying
When this creature enters, exile target card from an opponent's graveyard. If it was a creature card, that player loses 1 life.

## First Day of Class
{1}{R} — Instant — common
Whenever a creature you control enters this turn, put a +1/+1 counter on it and it gains haste until end of turn.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Voldaren Ambusher
{2}{R} — Creature — Vampire Archer — 2/2 — uncommon
When this creature enters, if an opponent lost life this turn, it deals X damage to up to one target creature or planeswalker, where X is the number of Vampires you control.

## Yawgmoth Demon
{4}{B}{B} — Creature — Phyrexian Demon — 6/6 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
First strike (This creature deals combat damage before creatures without first strike.)
At the beginning of your upkeep, you may sacrifice an artifact. If you don't, tap this creature and it deals 2 damage to you.

## Uthden Troll
{2}{R} — Creature — Troll — 2/2 — special
{R}: Regenerate this creature.

## Memorial to War
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R}.
{4}{R}, {T}, Sacrifice this land: Destroy target land.

## Wild Guess
{R}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards.

## Urza's Rebuff
{1}{U}{U} — Instant — common
Choose one —
• Counter target spell.
• Tap up to two target creatures.

## Shadow Kin
{3}{U} — Creature — Shapeshifter — 2/2 — rare
Flash
At the beginning of your upkeep, each player mills three cards. You may exile a creature card from among the cards milled this way. If you do, this creature becomes a copy of that card, except it has this ability.

## Spoils of the Hunt
{2}{G} — Instant — common
Target creature you control gets +1/+0 until end of turn for each mana from a Treasure that was spent to cast this spell. Then that creature deals damage equal to its power to target creature an opponent controls.

## Deem Inferior
{3}{U} — Sorcery — common
This spell costs {1} less to cast for each card you've drawn this turn.
The owner of target nonland permanent puts it into their library second from the top or on the bottom.

## Boseiju Reaches Skyward // Branch of Boseiju
{3}{G} — Enchantment — Saga // Enchantment Creature — Plant — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — Search your library for up to two basic Forest cards, reveal them, put them into your hand, then shuffle.
II — Put up to one target land card from your graveyard on top of your library.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Reach
This creature gets +1/+1 for each land you control.

## Skullmane Baku
{3}{B}{B} — Creature — Spirit — 2/1 — common
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
{1}, {T}, Remove X ki counters from this creature: Target creature gets -X/-X until end of turn.

## Rain of Embers
{1}{R} — Sorcery — common
Rain of Embers deals 1 damage to each creature and each player.

## Command the Storm
{4}{R} — Instant — common
Command the Storm deals 5 damage to target creature.

## Ingenious Thief
{1}{U} — Creature — Human Rogue — 1/1 — common
Flying
When this creature enters, look at target player's hand.

## The Kingpin of Crime
{1}{W}{B} — Legendary Creature — Human Villain — 1/5 — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Whenever you attack, you may pay 2 life. If you do, until end of turn, creatures you control with toughness greater than their power assign combat damage equal to their toughness rather than their power.

## Thrumming Hivepool
{6} — Artifact — rare
Affinity for Slivers (This spell costs {1} less to cast for each Sliver you control.)
Slivers you control have double strike and haste.
At the beginning of your upkeep, create two 1/1 colorless Sliver creature tokens.

## Rend Flesh
{2}{B} — Instant — Arcane — common
Destroy target non-Spirit creature.

## Minsc, Beloved Ranger
{R}{G}{W} — Legendary Creature — Human Ranger — 3/3 — mythic
When Minsc enters, create Boo, a legendary 1/1 red Hamster creature token with trample and haste.
{X}: Until end of turn, target creature you control has base power and toughness X/X and becomes a Giant in addition to its other types. Activate only as a sorcery.

## Page, Loose Leaf
{2} — Legendary Artifact Creature — Construct — 0/2 — common
{T}: Add {C}.
Grandeur — Discard another card named Page, Loose Leaf: Reveal cards from the top of your library until you reveal an instant or sorcery card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Safehold Duo
{3}{G/W} — Creature — Elf Warrior Shaman — 2/4 — common
Whenever you cast a green spell, this creature gets +1/+1 until end of turn.
Whenever you cast a white spell, this creature gains vigilance until end of turn.

## Slingbow Trap
{3}{G} — Instant — Trap — uncommon
If a black creature with flying is attacking, you may pay {G} rather than pay this spell's mana cost.
Destroy target attacking creature with flying.

## Unlucky Drop
{3}{U} — Instant — common
Target artifact or creature's owner puts it on their choice of the top or bottom of their library.

## Archetype of Finality
{4}{B}{B} — Enchantment Creature — Gorgon — 2/3 — uncommon
Creatures you control have deathtouch.
Creatures your opponents control lose deathtouch and can't have or gain deathtouch.

## Kalemne, Disciple of Iroas
{2}{R}{W} — Legendary Creature — Giant Soldier — 3/3 — mythic
Double strike, vigilance
Whenever you cast a creature spell with mana value 5 or greater, you get an experience counter.
Kalemne gets +1/+1 for each experience counter you have.

## Zap
{2}{R} — Instant — common
Zap deals 1 damage to any target.
Draw a card.

## Kinjalli's Dawnrunner
{2}{W} — Creature — Human Scout — 1/1 — uncommon
Double strike
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Electrostatic Field
{1}{R} — Creature — Wall — 0/4 — uncommon
Defender
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Vampiric Dragon
{6}{B}{R} — Creature — Vampire Dragon — 5/5 — rare
Flying
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.
{1}{R}: This creature deals 1 damage to target creature.

## Iconic Shield
{W} — Artifact — Equipment — uncommon
Equipped creature gets +1/+2 and has "Whenever this creature attacks, another target attacking creature gains indestructible until end of turn." (Damage and effects that say "destroy" don't destroy it.)
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Radioactive Spider
{G} — Creature — Spider — 1/1 — rare
Reach, deathtouch
Fateful Bite — {2}, Sacrifice this creature: Search your library for a Spider Hero card, reveal it, put it into your hand, then shuffle. Activate only as a sorcery.

## Joraga Auxiliary
{1}{G}{W} — Creature — Elf Soldier Ally — 2/3 — uncommon
{4}{G}{W}: Support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Trapmaker's Snare
{1}{U} — Instant — uncommon
Search your library for a Trap card, reveal it, put it into your hand, then shuffle.

## Stoneforge Mystic
{1}{W} — Creature — Kor Artificer — 1/2 — rare
When this creature enters, you may search your library for an Equipment card, reveal it, put it into your hand, then shuffle.
{1}{W}, {T}: You may put an Equipment card from your hand onto the battlefield.

## Wildfire Awakener
{X}{1}{R}{W} — Creature — Human Wizard — 3/2 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, create X 1/1 red Elemental creature tokens with "Whenever this token becomes tapped, it deals 1 damage to target player."

## Curtain of Light
{1}{W} — Instant — common
Cast this spell only during combat after blockers are declared.
Target unblocked attacking creature becomes blocked. (This spell works on creatures that can't be blocked.)
Draw a card.

## Elvish Promenade
{3}{G} — Kindred Sorcery — Elf — uncommon
Create a 1/1 green Elf Warrior creature token for each Elf you control.

## Triton Waverider
{3}{U} — Creature — Merfolk Wizard — 3/3 — common
Constellation — Whenever an enchantment you control enters, this creature gains flying until end of turn.

## Staff of Eden, Vault's Key
{6} — Legendary Artifact — mythic
When Staff of Eden enters, put target legendary permanent card not named Staff of Eden, Vault's Key from a graveyard onto the battlefield under your control.
{T}: Draw a card for each permanent you control but don't own.

## Information Dealer
{1}{U} — Creature — Human Wizard — 1/1 — common
{T}: Look at the top X cards of your library, where X is the number of Wizards on the battlefield, then put them back in any order.

## Grotag Night-Runner
{2}{R} — Creature — Goblin Rogue — 2/3 — uncommon
Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn.

## The Surgical Bay
(no cost) — Land — Sphere — common
This land enters tapped.
{T}: Add {U}.
{1}{U}, {T}, Sacrifice this land: Draw a card.

## Energy Chamber
{2} — Artifact — uncommon
At the beginning of your upkeep, choose one —
• Put a +1/+1 counter on target artifact creature.
• Put a charge counter on target noncreature artifact.

## Ragefire Hellkite
{4}{R}{R} — Creature — Dragon — 5/3 — rare
Flying
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gains double strike until end of turn.

## Candlelit Cavalry
{4}{G} — Creature — Human Knight — 5/5 — common
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, this creature gains trample until end of turn.

## Hulk, Gamma Goliath
{3}{R}{G} — Legendary Creature — Gamma Berserker Hero — 6/5 — uncommon
Reach, trample
Power-up abilities of other creatures you control cost {3} less to activate.
Power-up — {6}{R}{G}: Put five +1/+1 counters on Hulk. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Ursine Fylgja
{4}{W} — Creature — Spirit Bear — 3/3 — uncommon
This creature enters with four healing counters on it.
Remove a healing counter from this creature: Prevent the next 1 damage that would be dealt to this creature this turn.
{2}{W}: Put a healing counter on this creature.

## Lens of Clarity
{1} — Artifact — common
You may look at the top card of your library and at face-down creatures you don't control any time.

## Taigam, Sidisi's Hand
{3}{U}{B} — Legendary Creature — Human Wizard — 3/4 — uncommon
Skip your draw step.
At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
{B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

## Sylvia Tilly, Joy of Discovery
{2}{G} — Legendary Creature — Human Scientist Artificer — 2/2 — uncommon
When Sylvia Tilly enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
At the beginning of combat on your turn, you may pay {1} and exile a card from your graveyard. When you do, put a +1/+1 counter on target creature.

## Commando Raid
{2}{R} — Instant — uncommon
Until end of turn, target creature you control gains "When this creature deals combat damage to a player, you may have it deal damage equal to its power to target creature that player controls."

## Nuclear Fallout
{X}{B}{B} — Sorcery — rare
Each creature gets twice -X/-X until end of turn. Each player gets X rad counters.

## Deadly Complication
{1}{B}{R} — Sorcery — uncommon
Choose one or both —
• Destroy target creature.
• Put a +1/+1 counter on target suspected creature you control. You may have it become no longer suspected.

## Meletis Astronomer
{1}{U} — Creature — Human Wizard — 1/3 — uncommon
Heroic — Whenever you cast a spell that targets this creature, look at the top three cards of your library. You may reveal an enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Warm Welcome
{2}{G} — Instant — common
Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. Create a 1/1 green and white Citizen creature token.

## Phosphorescent Feast
{2}{G}{G}{G} — Sorcery — uncommon
Chroma — Reveal any number of cards in your hand. You gain 2 life for each green mana symbol in those cards' mana costs.

## Slip Through Space
{U} — Sorcery — common
Devoid (This card has no color.)
Target creature can't be blocked this turn.
Draw a card.

## Skullcage
{4} — Artifact — uncommon
At the beginning of each opponent's upkeep, this artifact deals 2 damage to that player unless they have exactly three or exactly four cards in hand.

## Circle of Confinement
{1}{W} — Enchantment — uncommon
When this enchantment enters, exile target creature an opponent controls with mana value 3 or less until this enchantment leaves the battlefield.
Whenever an opponent casts a Vampire spell with the same name as a card exiled with this enchantment, you gain 2 life.

## Town Sentry
{2}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature blocks, it gets +0/+2 until end of turn.

## Dream Strix
{2}{U} — Creature — Bird Illusion — 3/2 — rare
Flying
When this creature becomes the target of a spell, sacrifice it.
When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Venomspout Brackus
{6}{G} — Creature — Beast — 5/5 — uncommon
{1}{G}, {T}: This creature deals 5 damage to target attacking or blocking creature with flying.
Morph {3}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Night Incarnate
{4}{B} — Creature — Elemental — 3/4 — rare
Deathtouch
When this creature leaves the battlefield, all creatures get -3/-3 until end of turn.
Evoke {3}{B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Thran Dynamo
{4} — Artifact — uncommon
{T}: Add {C}{C}{C}.

## Niv-Mizzet, Visionary
{4}{U}{R} — Legendary Creature — Dragon Wizard — 5/5 — mythic
Flying
You have no maximum hand size.
Whenever a source you control deals noncombat damage to an opponent, you draw that many cards.

## Gene Pollinator
{G} — Artifact Creature — Robot Insect — 1/2 — common
{T}, Tap an untapped permanent you control: Add one mana of any color.

## Dimir Cutpurse
{1}{U}{B} — Creature — Spirit — 2/2 — rare
Whenever this creature deals combat damage to a player, that player discards a card and you draw a card.

## Warbreak Trumpeter
{R} — Creature — Goblin — 1/1 — uncommon
Morph {X}{X}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, create X 1/1 red Goblin creature tokens.

## Skred
{R} — Instant — common
Skred deals damage to target creature equal to the number of snow permanents you control.

## Thrill of Possibility
{1}{R} — Instant — common
As an additional cost to cast this spell, discard a card.
Draw two cards.

## The Earth King
{3}{G} — Legendary Creature — Human Noble Ally — 2/2 — rare
When The Earth King enters, create a 4/4 green Bear creature token.
Whenever one or more creatures you control with power 4 or greater attack, search your library for up to that many basic land cards, put them onto the battlefield tapped, then shuffle.

## Tolarian Terror
{6}{U} — Creature — Serpent — 5/5 — common
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

## Bear's Companion
{2}{G}{U}{R} — Creature — Human Warrior — 2/2 — uncommon
When this creature enters, create a 4/4 green Bear creature token.

## Voyage Home
{5}{W}{U} — Sorcery — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
You draw three cards and gain 3 life.

## Dynamite Diver
{R} — Creature — Goblin Pilot — 1/1 — common
This creature saddles Mounts and crews Vehicles as though its power were 2 greater.
When this creature dies, it deals 1 damage to any target.

## Tundra Kavu
{2}{R} — Creature — Kavu — 2/2 — common
{T}: Target land becomes a Plains or an Island until end of turn.

## Hiveheart Shaman
{3}{G} — Creature — Human Shaman — 3/5 — rare
Whenever this creature attacks, you may search your library for a basic land card that doesn't share a land type with a land you control, put that card onto the battlefield, then shuffle.
{5}{G}: Create a 1/1 green Insect creature token. Put X +1/+1 counters on it, where X is the number of basic land types among lands you control. Activate only as a sorcery.

## Rubblebelt Recluse
{4}{R} — Creature — Ogre Berserker — 6/5 — common
This creature attacks each combat if able.

## Oathkeeper, Takeno's Daisho
{3} — Legendary Artifact — Equipment — rare
Equipped creature gets +3/+1.
Whenever equipped creature dies, return that card to the battlefield under your control if it's a Samurai card.
When Oathkeeper is put into a graveyard from the battlefield, exile equipped creature.
Equip {2}

## Rix Maadi Reveler
{1}{R} — Creature — Human Shaman — 2/2 — rare
Spectacle {2}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
When this creature enters, discard a card, then draw a card. If this creature's spectacle cost was paid, instead discard your hand, then draw three cards.

## Liliana's Scorn
{3}{B}{B} — Sorcery — rare
Destroy target creature. You may search your library and/or graveyard for a card named Liliana, Death Mage, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Runewing
{3}{U} — Creature — Bird — 2/2 — common
Flying
When this creature dies, draw a card.

## Gideon Blackblade
{1}{W}{W} — Legendary Planeswalker — Gideon — mythic
During your turn, Gideon Blackblade is a 4/4 Human Soldier creature with indestructible that's still a planeswalker.
Prevent all damage that would be dealt to Gideon Blackblade during your turn.
+1: Up to one other target creature you control gains your choice of vigilance, lifelink, or indestructible until end of turn.
−6: Exile target nonland permanent.

## Thorn of Amethyst
{2} — Artifact — rare
Noncreature spells cost {1} more to cast.

## Burn Trail
{3}{R} — Sorcery — common
Burn Trail deals 3 damage to any target.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Sol'kanar the Swamp King
{2}{U}{B}{R} — Legendary Creature — Demon — 5/5 — rare
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
Whenever a player casts a black spell, you gain 1 life.

## Nightshade Dryad
{1}{G} — Creature — Dryad — 1/2 — common
Deathtouch
{T}: Add {C}.
{T}: Add one mana of any color.

## Archery Training
{W} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, you may put an arrow counter on this Aura.
Enchanted creature has "{T}: This creature deals X damage to target attacking or blocking creature, where X is the number of arrow counters on Archery Training."

## Sibsig Icebreakers
{2}{B} — Creature — Zombie — 2/3 — common
When this creature enters, each player discards a card.

## Vision, Spectral Synthezoid
{6}{U}{U} — Legendary Artifact Creature — Robot Hero — 2/5 — rare
Flying
Once during each of your turns, you may cast a noncreature or Robot spell from your hand without paying its mana cost.

## Pillage
{1}{R}{R} — Sorcery — uncommon
Destroy target artifact or land. It can't be regenerated.

## Ancient Stone Idol
{10} — Artifact Creature — Golem — 12/12 — rare
Flash
This spell costs {1} less to cast for each attacking creature.
Trample
When this creature dies, create a 6/12 colorless Construct artifact creature token with trample.

## Vigean Graftmage
{2}{U} — Creature — Vedalken Wizard Mutant — 0/0 — common
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}{U}: Untap target creature with a +1/+1 counter on it.

## Trial of Knowledge
{3}{U} — Enchantment — uncommon
When this enchantment enters, draw three cards, then discard a card.
When a Cartouche you control enters, return this enchantment to its owner's hand.

## Analyze the Pollen
{G} — Sorcery — rare
As an additional cost to cast this spell, you may collect evidence 8. (Exile cards with total mana value 8 or greater from your graveyard.)
Search your library for a basic land card. If evidence was collected, instead search your library for a creature or land card. Reveal that card, put it into your hand, then shuffle.

## Avalanche Tusker
{2}{G}{U}{R} — Creature — Elephant Warrior — 6/4 — rare
Whenever this creature attacks, target creature defending player controls blocks it this combat if able.

## Godo's Irregulars
{R} — Creature — Human Warrior — 1/1 — uncommon
{R}: This creature deals 1 damage to target creature blocking it.

## Festival of Trokin
{W} — Sorcery — common
You gain 2 life for each creature you control.

## Bad Moon
{1}{B} — Enchantment — rare
Black creatures get +1/+1.

## Fervor
{2}{R} — Enchantment — rare
Creatures you control have haste. (They can attack and {T} as soon as they come under your control.)

## Law-Rune Enforcer
{W} — Creature — Human Soldier — 1/2 — common
{1}, {T}: Tap target creature with mana value 2 or greater.

## Frostcliff Siege
{1}{U}{R} — Enchantment — rare
As this enchantment enters, choose Jeskai or Temur.
• Jeskai — Whenever one or more creatures you control deal combat damage to a player, draw a card.
• Temur — Creatures you control get +1/+0 and have trample and haste.

## Meldweb Strider
{4}{U} — Artifact — Vehicle — 5/5 — common
Vigilance
This Vehicle enters with an oil counter on it.
Remove an oil counter from this Vehicle: It becomes an artifact creature until end of turn.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Lasting Tarfire
{1}{R} — Enchantment — uncommon
At the beginning of each end step, if you put a counter on a creature this turn, this enchantment deals 2 damage to each opponent.

## Yamabushi's Flame
{2}{R} — Instant — common
Yamabushi's Flame deals 3 damage to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Deflecting Palm
{R}{W} — Instant — rare
The next time a source of your choice would deal damage to you this turn, prevent that damage. If damage is prevented this way, Deflecting Palm deals that much damage to that source's controller.

## Tune Up
{3}{W} — Sorcery — uncommon
Return target artifact card from your graveyard to the battlefield. If it's a Vehicle, it becomes an artifact creature.

## Celestial Kirin
{2}{W}{W} — Legendary Creature — Kirin Spirit — 3/3 — rare
Flying
Whenever you cast a Spirit or Arcane spell, destroy all permanents with that spell's mana value.

## Crash the Ramparts
{2}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn.

## Magus of the Moat
{2}{W}{W} — Creature — Human Wizard — 0/3 — rare
Creatures without flying can't attack.

## Veteran's Voice
{R} — Enchantment — Aura — common
Enchant creature you control
Tap enchanted creature: Target creature other than the creature tapped this way gets +2/+1 until end of turn. Activate only if enchanted creature is untapped.

## Ulrich of the Krallenhorde // Ulrich, Uncontested Alpha
{3}{R}{G} — Legendary Creature — Human Werewolf // Legendary Creature — Werewolf — 4/4 — mythic
Whenever this creature enters or transforms into Ulrich of the Krallenhorde, target creature gets +4/+4 until end of turn.
At the beginning of each upkeep, if no spells were cast last turn, transform Ulrich of the Krallenhorde. // Whenever this creature transforms into Ulrich, Uncontested Alpha, you may have it fight target non-Werewolf creature you don't control.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform Ulrich.

## Lunar Force
{2}{U} — Enchantment — uncommon
When an opponent casts a spell, sacrifice this enchantment and counter that spell.

## Hidetsugu Consumes All // Vessel of the All-Consuming
{1}{B}{R} — Enchantment — Saga // Enchantment Creature — Ogre Shaman — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Destroy each nonland permanent with mana value 1 or less.
II — Exile all graveyards.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Trample
Whenever this creature deals damage, put a +1/+1 counter on it.
Whenever this creature deals damage to a player, if it has dealt 10 or more damage to that player this turn, they lose the game.

## Truth or Tale
{1}{U} — Instant — uncommon
Reveal the top five cards of your library and separate them into two piles. An opponent chooses one of those piles. Put a card from the chosen pile into your hand, then put all other cards revealed this way on the bottom of your library in any order.

## Portcullis
{4} — Artifact — rare
Whenever a creature enters, if there are two or more other creatures on the battlefield, exile that creature. Return that card to the battlefield under its owner's control when this artifact leaves the battlefield.

## Cinder Elemental
{3}{R} — Creature — Elemental — 2/2 — uncommon
{X}{R}, {T}, Sacrifice this creature: It deals X damage to any target.

## Tlincalli Hunter // Retrieve Prey
{5}{G}{G} // {1}{G} — Creature — Scorpion Scout // Sorcery — Adventure — 7/7 — rare
Trample
Once each turn, you may pay {0} rather than pay the mana cost for a creature spell you cast from exile. // Exile target creature card from your graveyard. Until the end of your next turn, you may cast that card. (Then exile this card. You may cast the creature later from exile.)

## Slimefoot's Survey
{4}{G} — Sorcery — uncommon
Domain — Search your library for up to two land cards that each have a basic land type, put them onto the battlefield tapped, then shuffle. Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to one of them on top of your library and the rest on the bottom of your library in a random order.

## Allied Assault
{2}{W} — Instant — uncommon
Up to two target creatures each get +X/+X until end of turn, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Olivia, Crimson Bride
{4}{B}{R} — Legendary Creature — Vampire Noble — 3/4 — mythic
Flying, haste
Whenever Olivia attacks, return target creature card from your graveyard to the battlefield tapped and attacking. It gains "When you don't control a legendary Vampire, exile this creature."

## March of Souls
{4}{W} — Sorcery — rare
Destroy all creatures. They can't be regenerated. For each creature destroyed this way, its controller creates a 1/1 white Spirit creature token with flying.

## Avatar Aang // Aang, Master of Elements
{R}{G}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Ally — 4/4 — mythic
Flying, firebending 2
Whenever you waterbend, earthbend, firebend, or airbend, draw a card. Then if you've done all four this turn, transform Avatar Aang. // Flying
Spells you cast cost {W}{U}{B}{R}{G} less to cast. (This can reduce generic costs.)
At the beginning of each upkeep, you may transform Aang, Master of Elements. If you do, you gain 4 life, draw four cards, put four +1/+1 counters on him, and he deals 4 damage to each opponent.

## Shimmer Myr
{3} — Artifact Creature — Myr — 2/2 — uncommon
Flash
You may cast artifact spells as though they had flash.

## Gift of Perfection
{4}{U} — Sorcery — rare
Each opponent reveals cards from the top of their library until they reveal a creature card. Assimilate one of the creature cards revealed this way. Then each opponent puts the other cards they revealed this way on the bottom of their library in a random order. (To assimilate a card, put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

## Barrow Witches
{4}{B} — Creature — Human Warlock — 3/4 — common
When this creature enters, return target Knight card from your graveyard to your hand.

## Copper Longlegs
{1}{G} — Creature — Phyrexian Spider — 1/3 — common
Reach
{1}{G}, Sacrifice this creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Cloud Key
{3} — Artifact — rare
As this artifact enters, choose artifact, creature, enchantment, instant, or sorcery.
Spells you cast of the chosen type cost {1} less to cast.

## Rabid Wolverines
{3}{G}{G} — Creature — Wolverine — 4/4 — common
Whenever this creature becomes blocked by a creature, this creature gets +1/+1 until end of turn.

## Isareth the Awakener
{1}{B}{B} — Legendary Creature — Human Wizard — 3/3 — rare
Deathtouch
Whenever Isareth attacks, you may pay {X}. When you do, return target creature card with mana value X from your graveyard to the battlefield with a corpse counter on it. If that creature would leave the battlefield, exile it instead of putting it anywhere else.

## U.S.S. Enterprise-A, Free Spirit
{3}{W}{W} — Legendary Artifact — Spacecraft — 5/5 — mythic
Ward {2}
When U.S.S. Enterprise-A enters, create three 1/1 red Officer creature tokens.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying, lifelink

## Aura of Silence
{1}{W}{W} — Enchantment — uncommon
Artifact and enchantment spells your opponents cast cost {2} more to cast.
Sacrifice this enchantment: Destroy target artifact or enchantment.

## Gideon's Lawkeeper
{W} — Creature — Human Soldier — 1/1 — common
{W}, {T}: Tap target creature.

## Covenant of Minds
{4}{U} — Sorcery — rare
Reveal the top three cards of your library. Target opponent may choose to put those cards into your hand. If they don't, put those cards into your graveyard and draw five cards.

## Intercessor's Arrest
{2}{W} — Enchantment — Aura — common
Enchant permanent
Enchanted permanent can't attack, block, or crew Vehicles. Its activated abilities can't be activated unless they're mana abilities.

## Ro Laren, Double Agent
{2}{R} — Legendary Creature — Bajoran Rogue Officer — 3/2 — rare
Seek out — Whenever you draw your second card each turn, Ro Laren deals 2 damage to each opponent.
{1}, {T}, Discard a card: Draw a card.

## Sporeback Wolf
{1}{G} — Creature — Wolf — 2/2 — common
During your turn, this creature gets +0/+2.

## Invoke Justice
{1}{W}{W}{W}{W} — Sorcery — rare
Return target permanent card from your graveyard to the battlefield, then distribute four +1/+1 counters among any number of creatures and/or Vehicles target player controls.

## Molten-Tail Masticore
{4} — Artifact Creature — Masticore — 4/4 — mythic
At the beginning of your upkeep, sacrifice this creature unless you discard a card.
{4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
{2}: Regenerate this creature.

## Extus, Oriq Overlord // Awaken the Blood Avatar
{1}{W}{B}{B} — Legendary Creature — Human Warlock // Sorcery — 2/4 — mythic
Double strike
Magecraft — Whenever you cast or copy an instant or sorcery spell, return target nonlegendary creature card from your graveyard to your hand. // As an additional cost to cast this spell, you may sacrifice any number of creatures. This spell costs {2} less to cast for each creature sacrificed this way.
Each opponent sacrifices a creature of their choice. Create a 3/6 black and red Avatar creature token with haste and "Whenever this token attacks, it deals 3 damage to each opponent."

## Necrodominance
{B}{B}{B} — Legendary Enchantment — mythic
Skip your draw step.
At the beginning of your end step, you may pay any amount of life. If you do, draw that many cards.
Your maximum hand size is five.
If a card or token would be put into your graveyard from anywhere, exile it instead.

## Pest Infestation
{X}{X}{G} — Sorcery — rare
Destroy up to X target artifacts and/or enchantments. Create twice X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life."

## Sunhome Enforcer
{2}{R}{W} — Creature — Giant Soldier — 2/4 — uncommon
Whenever this creature deals combat damage, you gain that much life.
{1}{R}: This creature gets +1/+0 until end of turn.

## Spectral Guardian
{2}{W}{W} — Creature — Spirit — 2/3 — rare
As long as this creature is untapped, noncreature artifacts have shroud. (They can't be the targets of spells or abilities.)

## Tread Upon
{1}{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn.

## Outbreak
{3}{B} — Sorcery — uncommon
You may discard a Swamp card rather than pay this spell's mana cost.
Choose a creature type. All creatures of that type get -1/-1 until end of turn.

## Ancient Hydra
{4}{R} — Creature — Hydra — 5/1 — uncommon
Fading 5 (This creature enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
{1}, Remove a fade counter from this creature: It deals 1 damage to any target.

## Psychotic Episode
{1}{B}{B} — Sorcery — common
Target player reveals their hand and the top card of their library. You choose a card revealed this way. That player puts the chosen card on the bottom of their library.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Blot Out the Sky
{X}{W}{B} — Sorcery — mythic
Create X tapped 2/1 white and black Inkling creature tokens with flying. If X is 6 or more, destroy all noncreature, nonland permanents.

## Demon of Dark Schemes
{3}{B}{B}{B} — Creature — Demon — 5/5 — mythic
Flying
When this creature enters, all other creatures get -2/-2 until end of turn.
Whenever another creature dies, you get {E} (an energy counter).
{2}{B}, Pay {E}{E}{E}{E}: Put target creature card from a graveyard onto the battlefield tapped under your control.

## Aviation Pioneer
{2}{U} — Creature — Human Artificer — 1/2 — common
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.

## Amalia Benavides Aguirre
{W}{B} — Legendary Creature — Vampire Scout — 2/2 — rare
Ward—Pay 3 life.
Whenever you gain life, Amalia Benavides Aguirre explores. Then destroy all other creatures if its power is exactly 20. (To have this creature explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Urza's Cave
(no cost) — Land — Urza's Cave — uncommon
{T}: Add {C}.
{3}, {T}, Sacrifice this land: Search your library for a land card, put it onto the battlefield tapped, then shuffle.

## Bartolomé del Presidio
{W}{B} — Legendary Creature — Vampire Knight — 2/1 — uncommon
Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

## Blinding Light
{2}{W} — Sorcery — uncommon
Tap all nonwhite creatures.
