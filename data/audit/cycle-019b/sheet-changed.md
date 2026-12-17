# Pairing audit cycle-019b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-019b/A1.txt.

## What the tags mean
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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian, Zhur-Taa Ancient).
- `speed`: Other speed cards (and a deck that makes the opponent lose life every turn).
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters` is for cards that want creatures with counters on them.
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
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw a card'). Plain card-draw stays a generic want.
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
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs less", an alternative cost (computed).
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that does not tap by itself asks for `tapper`.
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:human`).
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `kill`: Removal that kills, for cards that pay off when a creature dies (morbid, "whenever a creature an opponent controls dies").
- `enters-ability`: A noncreature permanent with an enters ability (computed): Oblivion Ring, Mesmerizing Dose. No need asks for it by name; the word `etb` inside a joined need reads it too, so `has:permanent+etb` brings these and plain `etb` (flicker) stays creatures.
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice-fodder`: Fodder for a card that sacrifices your creatures. Joined to a type it is typed fodder: `has:goblin|goblin_token+sacrifice-fodder` (Goblin Turncoat).
- `repeatable-ability`: A permanent with an activated ability that costs mana, no tap, and can be used more than once a turn at instant speed (computed): the last clause of Alex's mana-sink rule, kept apart because firebending asks for exactly it. Asked for through `has:instant|flash|repeatable-ability`.
- `big-creatures`: Creatures with power 4 or more.
- `land-destruction`: Destroys, exiles or makes a player sacrifice lands (computed): Stone Rain, Pillage, Ghost Quarter, Invader Parasite. No need asks for it yet.
- `graveyard-exile`: Cards that exile from your own graveyard, for "whenever one or more cards leave your graveyard".
- `valiant-abilities`: Abilities that target your own creatures, for valiant and "becomes the target of a spell or ability you control".
- `targets-opponent`: Ways to commit a crime.
- `five-color`: A cost in all five colors, converge or sunburst: looking for mana of any color (Worldheart Phoenix).
- `protection`: Has protection from something (computed from the keyword).
- `blink`: Ways to flicker or bounce your own permanents, for a card that pays off when its own creature leaves without dying or comes back to hand (Three Tree Scribe, Justice). A card that wants enters abilities re-used asks for `etb`.
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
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
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The parent of `fliers` on the needs side (Alex, 15 Dec 2026). Asked for by Auras and Equipment that reward hitting the player.
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not counted). A want only: it pairs, and never carries a score gap unless it is the card's only need.
- `recursion`: Returns cards from your graveyard to your hand or to play (the role `recursion`), for "whenever one or more cards leave your graveyard" (Alex on Teval's Judgment, 17 Dec 2026).
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C015
**The Kami War // O-Kagachi Made Manifest** {1}{W}{U}{B}{R}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Exile target nonland permanent an opponent controls.
> II — Return up to one other target nonland permanent to its owner's hand. Then each opponent discards a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // O-Kagachi Made Manifest is all colors.
> Flying, trample
> Whenever this creature attacks, defending player chooses a nonland card in your graveyard. Return that card to your hand. This creature gets +X/+0 until end of turn, where X is the mana value of that card.

The engine says it looks for: `graveyard`, `five-color`, `mill`, `discard`, `fixing`

**P015a** — for `five-color` the engine would bring:
**Bender's Waterskin** {3} — Artifact
> Untap this artifact during each other player's untap step.
> {T}: Add one mana of any color.

**P015b** — for `five-color` the engine would bring:
**Open the Omenpaths** {2}{R} — Instant
> Choose one —
> • Add two mana of any one color and two mana of any other color. Spend this mana only to cast creature or enchantment spells.
> • Creatures you control get +1/+0 until end of turn.

**P015c** — for `graveyard` the engine would bring:
**Banishing Betrayal** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P015d** — for `graveyard` the engine would bring:
**Glimpse the Future** {2}{U} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P015e** — for `discard` the engine would bring:
**Spider-Gwen, Free Spirit** {2}{R} — Legendary Creature — Spider Human Hero 2/3
> Reach
> Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

**P015f** — for `discard` the engine would bring:
**Battlewing Mystic** {1}{U} — Creature — Bird Wizard 2/1
> Kicker {R} (You may pay an additional {R} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, discard your hand, then draw two cards.

---

### C082
**Shay Cormac** {W}{B} — Legendary Creature — Human Knight Rogue 1/1
> {1}: Permanents your opponents control lose hexproof, indestructible, protection, shroud, and ward until end of turn.
> Whenever a creature an opponent controls becomes the target of a spell or ability you control, put a bounty counter on that creature.
> Whenever a creature with a bounty counter on it dies, put two +1/+1 counters on Shay Cormac.

The engine says it looks for: `interaction`, `targets-opponent`

**P082a** — for `targets-opponent` the engine would bring:
**Invoke the Divine** {2}{W} — Instant
> Destroy target artifact or enchantment. You gain 4 life.

**P082b** — for `targets-opponent` the engine would bring:
**Nihil Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Exile target player's graveyard.
> When this artifact is put into a graveyard from the battlefield, you may pay {B}. If you do, draw a card.

**P082c** — for `interaction` the engine would bring:
**Joust Through** {W} — Instant
> Joust Through deals 3 damage to target attacking or blocking creature. You gain 1 life.

**P082d** — for `interaction` the engine would bring:
**Unburden** {1}{B}{B} — Sorcery
> Target player discards two cards.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C098
**Serpent of the Pass** {5}{U}{U} — Creature — Serpent 6/5
> If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
> This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `noncreature`, `lessons`, `mill`, `discard`

**P098a** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P098b** — for `lessons` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P098c** — for `noncreature` the engine would bring:
**Blast of Genius** {4}{U}{R} — Sorcery
> Choose any target. Draw three cards, then discard a card. Blast of Genius deals damage equal to the discarded card's mana value to that permanent or player.

**P098d** — for `noncreature` the engine would bring:
**Tam's Resistance** {1}{G/U} — Sorcery
> Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
> Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P098e** — for `graveyard` the engine would bring:
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P098f** — for `graveyard` the engine would bring:
**Wesley Crusher, Starfleet Cadet** {2}{U}{U} — Legendary Creature — Human Officer 2/2
> Flash
> When Wesley Crusher enters, choose two —
> • Counter target noncreature spell unless its controller pays {2}.
> • Return target creature with mana value 2 or less to its owner's hand.
> • Target creature can't be blocked this turn.
> • Target player draws two cards, then discards two cards.

---

### C104
**Nahiri's Sacrifice** {1}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
> Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

The engine says it looks for: `death-trigger`, `death-payoff`, `artifact-tokens`

**P104a** — for `artifact-tokens` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P104b** — for `artifact-tokens` the engine would bring:
**Pinnacle Emissary** {1}{U}{R} — Artifact Creature — Robot 3/3
> Whenever you cast an artifact spell, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."
> Warp {U/R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

**P104c** — for `death-payoff` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P104d** — for `death-payoff` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P104e** — for `death-trigger` the engine would bring:
**Pyre Spawn** {4}{R}{R} — Creature — Elemental 6/4
> When this creature dies, it deals 3 damage to any target.

**P104f** — for `death-trigger` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C114
**Turncoat Kunoichi** {2}{W} — Creature — Mutant Ninja Fox 3/2
> Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
> When this creature enters, choose target creature an opponent controls. Exile that creature until this creature leaves the battlefield. If this creature's sneak cost was paid, instead exile the chosen creature.

The engine says it looks for: `fliers`, `evasion-granting`

**P114a** — for `fliers` the engine would bring:
**Seraph of the Masses** {5}{W}{W} — Creature — Angel */*
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Flying
> Seraph of the Masses's power and toughness are each equal to the number of creatures you control.

**P114b** — for `fliers` the engine would bring:
**Celestial Gatekeeper** {3}{W}{W} — Creature — Bird Cleric 2/2
> Flying
> When this creature dies, exile it, then return up to two target Bird and/or Cleric permanent cards from your graveyard to the battlefield.

**P114c** — for `evasion-granting` the engine would bring:
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

**P114d** — for `evasion-granting` the engine would bring:
**Predators' Hour** {1}{B} — Sorcery
> Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, exile the top card of that player's library face down. You may look at and play that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell."

---

### C146
**Kozilek's Return** {2}{R} — Instant
> Devoid (This card has no color.)
> Kozilek's Return deals 2 damage to each creature.
> Whenever you cast an Eldrazi creature spell with mana value 7 or greater, you may exile this card from your graveyard. If you do, this card deals 5 damage to each creature.

The engine says it looks for: `has:eldrazi+mv>=7`, `discard`, `mill`

**P146a** — for `has:eldrazi+mv>=7` the engine would bring:
**Desolation Twin** {10} — Creature — Eldrazi 10/10
> When you cast this spell, create a 10/10 colorless Eldrazi creature token.

**P146b** — for `has:eldrazi+mv>=7` the engine would bring:
**Ruin Processor** {7} — Creature — Eldrazi Processor 7/8
> When you cast this spell, you may put a card an opponent owns from exile into that player's graveyard. If you do, you gain 5 life.

**P146c** — for `discard` the engine would bring:
**Tweeze** {2}{R} — Instant
> Tweeze deals 3 damage to any target. You may discard a card. If you do, draw a card.

**P146d** — for `discard` the engine would bring:
**Lightning Axe** {R} — Instant
> As an additional cost to cast this spell, discard a card or pay {5}.
> Lightning Axe deals 5 damage to target creature.

**P146e** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P146f** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C155
**Reclusive Taxidermist** {1}{G} — Creature — Human Druid 1/2
> This creature gets +3/+2 as long as there are four or more creature cards in your graveyard.
> {T}: Add one mana of any color.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P155a** — for `graveyard` the engine would bring:
**Llanowar Mentor** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

**P155b** — for `graveyard` the engine would bring:
**Rapid Rescue** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P155c** — for `sac-outlet` the engine would bring:
**Momentous Fall** {2}{G}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> You draw cards equal to the sacrificed creature's power, then you gain life equal to its toughness.

**P155d** — for `sac-outlet` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P155e** — for `mill` the engine would bring:
**Benefaction of Rhonas** {2}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card and/or an enchantment card from among them into your hand. Put the rest into your graveyard.

**P155f** — for `mill` the engine would bring:
**Terra, Magical Adept // Esper Terra** {1}{R}{G} — Legendary Creature — Human Wizard Warrior // Legendary Enchantment Creature — Saga Wizard 4/2
> When Terra enters, mill five cards. Put up to one enchantment card milled this way into your hand.
> Trance — {4}{R}{G}, {T}: Exile Terra, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I, II, III — Create a token that's a copy of target nonlegendary enchantment you control. It gains haste. If it's a Saga, put up to three lore counters on it. Sacrifice it at the beginning of your next end step.
> IV — Add {W}{W}, {U}{U}, {B}{B}, {R}{R}, and {G}{G}. Exile Esper Terra, then return it to the battlefield (front face up).
> Flying

---

### C158
**Surrakar Spellblade** {1}{U}{U} — Creature — Surrakar 2/1
> Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
> Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

The engine says it looks for: `spells`, `evasion-granting`, `proliferate`

**P158a** — for `proliferate` the engine would bring:
**Lulu, Stern Guardian** {2}{U} — Legendary Creature — Human Wizard 2/3
> Whenever an opponent attacks you, choose target creature attacking you. Put a stun counter on that creature.
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P158b** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P158c** — for `evasion-granting` the engine would bring:
**Chitinous Cloak** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {3}

**P158d** — for `evasion-granting` the engine would bring:
**Jhessian Balmgiver** {1}{W}{U} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {T}: Target creature can't be blocked this turn.

**P158e** — for `spells` the engine would bring:
**Creative Outburst** {3}{U}{U}{R}{R} — Instant
> Creative Outburst deals 5 damage to any target. Look at the top five cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.
> {U/R}{U/R}, Discard this card: Create a Treasure token.

**P158f** — for `spells` the engine would bring:
**Syncopate** {X}{U} — Instant
> Counter target spell unless its controller pays {X}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.
