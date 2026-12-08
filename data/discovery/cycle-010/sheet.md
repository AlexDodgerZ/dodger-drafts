# Tagging sheet: cycle-010

Read `docs/tagger-brief.md` first. Tag every card below. The cards' current tags are deliberately not shown.

## How Alex tags (his examples and reasoning)

== Elvish Mystic
is: ramp, tap-ability
needs: -
why: Anything readable from Scryfall data (green, creature, Elf) needs no tag. Doesn't need anything specific to be good. tap-ability might matter for cards that untap creatures.

== Unsummon
is: bounce, interaction
needs: -
why: Interaction is a broad parent category for anything that lets you interact with your opponent; removal, bounce, counterspell and so on are its subcategories. A creature that cares about committing crimes might care about interaction.

== Hardbristle Bandit
is: ramp, tap-ability, fixing, crime
needs: interaction
why: crime = a card that cares about committing crimes. Several crime cards in one deck make sense. Not required, but the engine should think "this person has a mana dork, their deck may want another mana dork"; same for landfall and so on. Matching isn't only is-to-needs: it can also be is-to-is or needs-to-needs.

== Grave Titan
is: wincon, tokens, attack-trigger, etb
needs: -
why: Being expensive, it does get better with ramp or ways to delay the game, but that shouldn't be a tag on every expensive card. Synergy evaluation should be able to use criteria other than tags, read from Scryfall characteristics (here: mana value).

== Graf Rats
is: transform
needs: ?
why: Open question: cards that need one specific other card, or other dynamic rules, should be able to say "this does not work unless you have that card or those characteristics". Trinket Mage can't just care about artifacts; it needs an artifact with mana value 1 or less. The engine should pull that from Scryfall data.

== Beetle, Legacy Criminal
is: graveyard-ability, counters, buff, evasion-granting
needs: discard, mill, saboteur
why: Beetle, Legacy Criminal has an ability you can use from the graveyard. It gives things counters, it generally can buff your creatures, and it grants evasion which a card like Scroll Thief benefits from. It works well with self-discard effects that let you filter it into the graveyard, it's nice when you mill it into the graveyard, and it can go well with the aforementioned Scroll Thief (the saboteur tag).

== Chromatic Lantern
is: ramp, fixing
needs: multicolor
why: Unsure if the payoff makes sense here. But basically the engine should be able to recognize that Chromatic Lantern's strength is that it completely fixes your colors and lets you do whatever you want with your mana, making it great for five color decks paying lots of greedy costs. Maybe the engine can be capable of drawing that conclusion for Chromatic Lantern without having heavy-multicolor as a tag per se, you tell me what makes the most sense there.

## Tags that already exist (use these names when the idea is the same)

**Is-tags and roles**
- `tokens`: Creates creature tokens. A card that only makes Treasure, Food, Clues and the like is `sacrifice` fodder, not a token maker (cycle 006).
- `counters`: Puts +1/+1 counters on creatures.
- `graveyard`: Fills your own graveyard (computed since cycle 006): mill, surveil, looting and other discard outlets, cycling, dredge. Not making the opponent discard, and not graveyard hate.
- `artifacts`: Makes artifact tokens (Treasure, Clue, Food, Map...). Artifact cards are computed; only tag non-artifact cards that make artifacts.
- `enchantments`: Makes enchantment tokens or returns enchantments. Enchantment cards are computed.
- `lifegain`: Gains life (including lifelink and Food).
- `spells`: Copies or casts extra instants/sorceries. Instant and sorcery cards are computed.
- `equipment`: Makes or fetches Equipment. Equipment cards are computed.
- `vehicles`: Makes or fetches Vehicles. Vehicle cards are computed.
- `snow`: Is a snow permanent or makes snow mana (snow type line is not computed yet).
- `discard`: Your own discard outlets (computed): rummaging, looting, discard costs. Cycling discards only itself and has its own tag (cycle 006).
- `poison`: Infect/toxic/poison-counter cards (computed from text). Need: corrupted and poison payoffs.
- `venture`: Venture into the dungeon / initiative (computed). Need: dungeon-completion payoffs.
- `morph`: Face-down cards: morph, megamorph, disguise, manifest, cloak (computed). Need: face-down/turned-face-up payoffs.
- `scry`: Scry sources (computed). Surveil is not scry (cycle 006): a card that says "whenever you surveil" asks for has:card+surveil.
- `kicker`: Kicker cards (computed). Need: kicked-spell payoffs.
- `explore`: Explore cards (computed). Need: explore payoffs.
- `adventure`: Adventure cards (computed). Need: adventure payoffs.
- `reanimation`: Effects that put creature cards from a graveyard onto the battlefield (computed). Need: self-entomb/discard-a-fatty payoffs that want reanimation.
- `minus-counters`: Cards that put -1/-1 counters (computed). Need: -1/-1 counter payoffs (not +1/+1 counters).
- `heroic`: Noncreature spells/Auras that target or enchant your own creature (computed). Need: heroic / 'becomes the target' payoffs.
- `energy`: Gives energy (computed). A card that only spends energy supplies none (cycle 007).
- `lessons`: Lesson cards (computed). Need: learn payoffs.
- `x-spells`: Spells with {X} in their cost (computed). Need: X-spell payoffs.
- `oil`: Oil-counter cards (computed). Need: oil payoffs.
- `connive`: Connive cards (computed). Need: connive payoffs.
- `planeswalkers`: Planeswalker cards (computed). Need: planeswalker payoffs.
- `second-spell`: Cheap instants/sorceries, MV 2 or less (computed). Need: second-spell-each-turn payoffs.
- `colorless-mana`: Sources of {C}: lands/rocks producing colorless, Eldrazi Spawn/Scion makers (computed). Need: cards with {C} in the cost.
- `high-toughness`: A real backside (computed since cycle 007): toughness above power and either 4 or more, or at least twice the power (1/4, 2/4, 0/3). Not a 1/2 or a 4/5.
- `fliers`: Creatures with flying (computed). Need: flier payoffs.
- `mill`: Cards that mill (computed). Need: payoffs for cards in graveyards from milling.
- `interaction`: Parent tag: anything that interacts with the opponent's cards (removal, burn, counterspell, sweeper, bounce, tapper, opp-discard). Computed from its children.
- `bounce`: Returns opposing permanents or spells to hand (computed).
- `tapper`: Taps a target permanent (computed).
- `opp-discard`: Makes an opponent discard (computed).
- `tap-ability`: Creature with an activated ability that costs {T} (computed). Cards that untap your creatures should need this tag.
- `attack-trigger`: Creature with a 'whenever this attacks' trigger (computed).
- `etb`: Permanent with an enters trigger (computed). Need: flicker, bounce-your-own and copy effects.
- `transform`: Transforming or melding card (computed).
- `crime`: Cares about committing crimes (computed from text; such cards also need interaction).
- `wincon`: Can win the game by itself if unanswered (curated).
- `steal`: Takes control of an opponent's permanent, for a turn or for good. A kind of interaction.
- `sac-outlet`: Sacrifices your own creature or permanent on demand (computed). An outlet for artifacts only does not count (cycle 006).
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
- `speed`: Has "Start your engines!" or a max speed ability. Speed cards want each other in a fast deck.
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
- `evasion-granting`: Gives another creature a way past blockers: flying, menace, can't be blocked and the like.
- `saboteur`: A creature with a "whenever this deals combat damage to a player" payoff (Scroll Thief).
- `buff`: Makes your creatures bigger, for a turn or for good: pump, +1/+1 counters on another creature, anthems.
- `death-trigger`: A creature that leaves value behind when it dies or leaves the battlefield. The best thing to sacrifice.
- `opp-exile`: Puts the opponent's cards into exile: exile removal, graveyard exile, ingest.
- `proliferate`: Proliferates: adds one more of each counter already there.
- `plot`: Has Plot or cares about plotted cards. Plot cards want each other.
- `food`: Creates Food tokens.
- `ring`: "The Ring tempts you" cards and Ring-bearer payoffs. They want each other.
- `cast-from-exile`: Lets you play cards from exile: impulse draw, foretell, plot.
- `auras`: Aura cards. (computed)
- `cycling`: Cards with cycling of any kind. (computed)
- `treasure`: Makes Treasure tokens. (computed)
- `defender`: Creatures with defender. (computed)
- `gold`: Multicolored nonland cards. (computed)
- `colorless`: A colorless nonland card: nothing colored in its cost, or devoid (computed).
- `untap`: Untaps your own creature or permanent on demand (computed; not a threaten effect).
- `flash`: Something to do on the opponent's turn: an instant, or a card with flash (computed).
- `activated-ability`: A creature with an ability you pay mana to use (computed; not a mana ability).
- `dice`: Rolls dice (computed).
- `counter-giver`: Puts +1/+1 counters on creatures other than itself (computed): on target or each creature, support, bolster, mentor, graft, modular, proliferate, moving counters.
- `time-counters`: Carries time counters (computed): suspend, vanishing, fading, impending, or text that puts time counters on itself.
- `removal`: Kills, exiles, bounces or neutralizes opposing permanents.
- `burn`: Deals direct damage.
- `card-advantage`: Draws, looks at or generates extra cards.
- `fixing`: Helps cast other colors (nonland: any-color mana, land search). Multicolor lands are computed.
- `ramp`: Adds mana or extra lands.
- `evasion`: Hard to block beyond keywords (can't be blocked, trample-matters). Flying, menace, shadow etc. are computed from keywords.
- `combat-trick`: Instant-speed pump or protection.
- `recursion`: Returns cards from the graveyard.
- `counterspell`: Counters spells.
- `sweeper`: Hits many creatures at once.
- `tutor`: Searches the library for a nonland card.

**Needs** (also: `tribe-<type>` or `tribe-<a>|<b>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`)
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says "instant or sorcery" asks for `spells` instead.

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction, steal → interaction

## Cards (60)

== Dragonfly Suit
{2}{W} — Artifact — Vehicle — 3/2 — common
Flying / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Ghostly Pilferer
{1}{U} — Creature — Spirit Rogue — 2/1 — rare
Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card. / Whenever an opponent casts a spell from anywhere other than their hand, draw a card. / Discard a card: This creature can't be blocked this turn.

== Ice Over
{1}{U} — Enchantment — Aura — common
Enchant artifact or creature / Enchanted permanent doesn't untap during its controller's untap step.

== Duty-Bound Dead
{B} — Creature — Skeleton — 0/2 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.) / {3}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

== Rootwise Survivor
{3}{G}{G} — Creature — Human Survivor — 3/4 — uncommon
Haste / Survival — At the beginning of your second main phase, if this creature is tapped, put three +1/+1 counters on up to one target land you control. That land becomes a 0/0 Elemental creature in addition to its other types. It gains haste until your next turn.

== Vizier of the True
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.) / Whenever you exert a creature, tap target creature an opponent controls.

== Boots of Speed
{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has haste. / Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

== Abundant Harvest
{G} — Sorcery — common
Choose land or nonland. Reveal cards from the top of your library until you reveal a card of the chosen kind. Put that card into your hand and the rest on the bottom of your library in a random order.

== Sphinx Ambassador
{5}{U}{U} — Creature — Sphinx — 5/5 — mythic
Flying / Whenever this creature deals combat damage to a player, search that player's library for a card, then that player chooses a card name. If you searched for a creature card that doesn't have that name, you may put it onto the battlefield under your control. Then that player shuffles.

== Aphotic Wisps
{B} — Instant — common
Target creature becomes black and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.) / Draw a card.

== Decimate
{2}{R}{G} — Sorcery — rare
Destroy target artifact, target creature, target enchantment, and target land. (You can't cast this spell unless you have legal choices for all its targets.)

== War Dance
{G} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment. / Sacrifice this enchantment: Target creature gets +X/+X until end of turn, where X is the number of verse counters on this enchantment.

== Brightglass Gearhulk
{G}{G}{W}{W} — Artifact Creature — Construct — 4/4 — mythic
First strike, trample / When this creature enters, you may search your library for up to two artifact, creature, and/or enchantment cards with mana value 1 or less, reveal them, put them into your hand, then shuffle.

== Archon of Absolution
{3}{W} — Creature — Archon — 3/2 — uncommon
Flying / Protection from white (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything white.) / Creatures can't attack you or planeswalkers you control unless their controller pays {1} for each of those creatures.

== Elephant-Mandrill
{2}{G} — Creature — Elephant Monkey — 3/2 — uncommon
Reach / When this creature enters, each player creates a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") / At the beginning of combat on your turn, this creature gets +1/+1 until end of turn for each artifact your opponents control.

== Volt Charge
{2}{R} — Instant — common
Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

== Fallen Askari
{1}{B} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.) / This creature can't block.

== Shoot the Sheriff
{1}{B} — Instant — uncommon
Destroy target non-outlaw creature. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws. Everyone else is fair game.)

== Sparkcaster
{2}{R}{G} — Creature — Kavu — 5/3 — uncommon
When this creature enters, return a red or green creature you control to its owner's hand. / When this creature enters, it deals 1 damage to target player or planeswalker.

== Darigaaz Reincarnated
{4}{B}{R}{G} — Legendary Creature — Dragon — 7/7 — mythic
Flying, trample, haste / If Darigaaz would die, instead exile it with three egg counters on it. / At the beginning of your upkeep, if this card is exiled with an egg counter on it, remove an egg counter from it. Then if this card has no egg counters on it, return it to the battlefield.

== Ghostblade Eidolon
{2}{W} — Enchantment Creature — Spirit — 1/1 — uncommon
Bestow {5}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Double strike (This creature deals both first-strike and regular combat damage.) / Enchanted creature gets +1/+1 and has double strike.

== Tribal Unity
{X}{2}{G} — Instant — uncommon
Creatures of the creature type of your choice get +X/+X until end of turn.

== Screamreach Brawler
{2}{R} — Creature — Orc Berserker — 2/3 — common
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Bark-Knuckle Boxer
{1}{G} — Creature — Raccoon Berserker — 3/2 — uncommon
Whenever you expend 4, this creature gains indestructible until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

== Battle Menu
{1}{W} — Instant — uncommon
Choose one — / • Attack — Create a 2/2 white Knight creature token. / • Ability — Target creature gets +0/+4 until end of turn. / • Magic — Destroy target creature with power 4 or greater. / • Item — You gain 4 life.

== Coldsteel Heart
{2} — Snow Artifact — uncommon
This artifact enters tapped. / As this artifact enters, choose a color. / {T}: Add one mana of the chosen color.

== Overwhelming Encounter
{3}{G}{G} — Sorcery — uncommon
Creatures you control gain vigilance and trample until end of turn. Roll a d20. / 1—9 | Creatures you control get +2/+2 until end of turn. / 10—19 | Put two +1/+1 counters on each creature you control. / 20 | Put four +1/+1 counters on each creature you control.

== Anointed Peacekeeper
{2}{W} — Creature — Human Cleric — 3/3 — rare
Vigilance / As this creature enters, look at an opponent's hand, then choose any card name. / Spells your opponents cast with the chosen name cost {2} more to cast. / Activated abilities of sources with the chosen name cost {2} more to activate unless they're mana abilities.

== Triumph of Cruelty
{2}{B} — Enchantment — uncommon
At the beginning of your upkeep, target opponent discards a card if you control the creature with the greatest power or tied for the greatest power.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Gavony Dawnguard
{1}{W}{W} — Creature — Human Soldier — 3/3 — uncommon
Ward {1} / If it's neither day nor night, it becomes day as this creature enters. / Whenever day becomes night or night becomes day, look at the top four cards of your library. You may reveal a creature card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in any order.

== Advancing the Spirit
{2}{G} — Enchantment — uncommon
When this enchantment enters, draw a card. / You may pay {0} rather than pay the power-up cost of the first power-up ability you activate during each of your turns.

== Tenth District Hero
{1}{W} — Creature — Human — 2/3 — rare
{1}{W}, Collect evidence 2: This creature becomes a Human Detective with base power and toughness 4/4 and gains vigilance. / {2}{W}, Collect evidence 4: If this creature is a Detective, it becomes a legendary creature named Mileva, the Stalwart, it has base power and toughness 5/5, and it gains "Other creatures you control have indestructible."

== Abandon Reason
{2}{R} — Instant — uncommon
Up to two target creatures each get +1/+0 and gain first strike until end of turn. (They deal combat damage before creatures without first strike.) / Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

== Knight of Infamy
{1}{B} — Creature — Human Knight — 2/1 — uncommon
Protection from white (This creature can't be blocked, targeted, dealt damage, or enchanted by anything white.) / Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

== Heliod's Punishment
{1}{W} — Enchantment — Aura — uncommon
Enchant creature / This Aura enters with four task counters on it. / Enchanted creature can't attack or block. It loses all abilities and has "{T}: Remove a task counter from Heliod's Punishment. Then if it has no task counters on it, destroy Heliod's Punishment."

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Daru Mender
{W} — Creature — Human Cleric — 1/1 — uncommon
Morph {W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, regenerate target creature.

== Khârn the Betrayer
{3}{R} — Legendary Creature — Astartes Berserker — 5/1 — rare
Berzerker — Khârn the Betrayer attacks or blocks each combat if able. / Sigil of Corruption — When you lose control of Khârn the Betrayer, draw two cards. / The Betrayer — If damage would be dealt to Khârn the Betrayer, prevent that damage and an opponent of your choice gains control of it.

== Herald of Eternal Dawn
{4}{W}{W}{W} — Creature — Angel — 6/6 — mythic
Flash (You may cast this spell any time you could cast an instant.) / Flying / You can't lose the game and your opponents can't win the game.

== Sagu Archer
{4}{G} — Creature — Snake Archer — 2/5 — common
Reach (This creature can block creatures with flying.) / Morph {4}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

== Skitterskin
{3}{B} — Creature — Eldrazi Drone — 4/3 — uncommon
Devoid (This card has no color.) / This creature can't block. / {1}{B}: Regenerate this creature. Activate only if you control another colorless creature.

== Emry, Lurker of the Loch
{2}{U} — Legendary Creature — Merfolk Wizard — 1/2 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.) / When Emry enters, mill four cards. / {T}: Choose target artifact card in your graveyard. You may cast that card this turn. (You still pay its costs. Timing rules still apply.)

== Alchemist's Gambit
{1}{R}{R} — Sorcery — rare
Cleave {4}{U}{U}{R} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.) / Take an extra turn after this one. During that turn, damage can't be prevented. [At the beginning of that turn's end step, you lose the game.] / Exile Alchemist's Gambit.

== Herald of Serra
{2}{W}{W} — Creature — Angel — 3/4 — rare
Flying, vigilance / Echo {2}{W}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Praetor's Grasp
{1}{B}{B} — Sorcery — rare
Search target opponent's library for a card and exile it face down. Then that player shuffles. You may play that card for as long as it remains exiled.

== Echoing Assault
{4}{R} — Enchantment — rare
Creature tokens you control have menace. / Whenever you attack a player, choose target nontoken creature that's attacking that player. Create a token that's a copy of that creature, except it's 1/1. The token enters tapped and attacking that player. Sacrifice it at the beginning of the next end step.

== Desolation Angel
{3}{B}{B} — Creature — Angel — 5/4 — rare
Kicker {W}{W} (You may pay an additional {W}{W} as you cast this spell.) / Flying / When this creature enters, destroy all lands you control. If it was kicked, destroy all lands instead.

== Fangkeeper's Familiar
{1}{B}{G}{U} — Creature — Snake — 3/3 — rare
Flash / When this creature enters, choose one — / • You gain 3 life and surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.) / • Destroy target enchantment. / • Counter target creature spell.

== Triskelion
{6} — Artifact Creature — Construct — 1/1 — rare
This creature enters with three +1/+1 counters on it. / Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

== Idol of the Deep King // Sovereign's Macuahuitl
{2}{R} — Artifact // Artifact — Equipment — common
Flash / When this artifact enters, it deals 2 damage to any target. / Craft with artifact {2}{R} ({2}{R}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control. / Equipped creature gets +2/+0. / Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

== Vision Skeins
{1}{U} — Instant — common
Each player draws two cards.

== Soltari Trooper
{1}{W} — Creature — Soltari Soldier — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.) / Whenever this creature attacks, it gets +1/+1 until end of turn.

== Organic Avulsion Unit
{2}{B} — Artifact Creature — Borg — 2/3 — uncommon
{2}: Artifact creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

== Academy Drake
{2}{U} — Creature — Drake — 2/2 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.) / Flying / If this creature was kicked, it enters with two +1/+1 counters on it.

== Daxos of Meletis
{1}{W}{U} — Legendary Creature — Human Soldier — 2/2 — rare
Daxos can't be blocked by creatures with power 3 or greater. / Whenever Daxos deals combat damage to a player, exile the top card of that player's library. You gain life equal to that card's mana value. Until end of turn, you may cast that card and you may spend mana as though it were mana of any color to cast that spell.

== Chasm Skulker
{2}{U} — Creature — Squid Horror — 1/1 — rare
Whenever you draw a card, put a +1/+1 counter on this creature. / When this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)

== Horned Helm
{2} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has trample. / {G}{G}: Attach this Equipment to target creature you control. / Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

== Gift of the Gargantuan
{2}{G} — Sorcery — common
Look at the top four cards of your library. You may reveal a creature card and/or a land card from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

== Ruthless Ripper
{B} — Creature — Human Assassin — 1/1 — common
Deathtouch / Morph—Reveal a black card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, target player loses 2 life.
