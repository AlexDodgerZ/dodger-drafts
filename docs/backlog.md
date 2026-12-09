# Backlog

Work the improvement cycle draws from. Add items at the bottom; delete them when done (the cycle report records what was done).

## Done in cycle 011
Cull batch 008 applied (1,615 cut, 1,249 spared); site pictures from each card's original printing; an early land makes the pool's color (experiment 024); a theme's bundle comes in the pool's colors (experiment 025); `opp-mill`; artifact-sacrifice cards want Treasure, Food and Clue makers; big-mana cards want a mana sink; symmetric edicts are not removal; a panel of 104 (44 moved, half of the sampled cards Alex spared at 2 or less went up); the audit read from changed pairs only.

## Next
- **Alex's spares say scores are low** (cycle 011): of 60 cards he spared in batch 008 though scored 2 or less, the panel moved 31, nearly all up. 192 more like them have not been paneled (spared, scored 2 or less, model said a strong cut), and about 590 old-border cards he kept are scored 1 or 2. Panel them in lots of about 100 a cycle, strongest evidence first.
- **A third color starved** (critic C05, cycle 011: three red cards and two fixers at pick 6, then one red card in 54; the same in cycles 009 and 010). Three cycles running: next cycle's own experiment.
- **Too few lands in some drafts** (critics C02 and C05, cycle 011: two land offers in twelve picks, none at picks 2 and 3). The average is a third of offers; look at the spread, and at the land seat's rate when the pool is splashing.
- **A theme bundle for a theme the pool is not in** (critic C03, cycle 011: a devotion-to-white bundle for a blue-black pool at pick 6; critic C04: a Human bundle built around a green card with one Human line). And a changeling of another color in a tribe bundle (Mirror Entity for green Elves).
- **The suggested build benches creatures and ends at ten** (critic C05, cycle 011, seed 863666), and splashes a card whose later levels need the splash color twice.
- **Score findings for the next panel** (critics, cycle 011): Goblin Artillery, Arbaaz Mir, Bearded Axe, Unshakable Tail, Pollywog Symbiote, Patchwork Banner, Crown of Skemfar, Ambush Commander, Powerstone Fracture, Deadly Alliance, Captain Benjamin Sisko. Tribal payoffs look compressed as a class (critic C03).
- **Rules left from critics, cycle 011**: evasion-granting fires on a self-copy clause (Hulkling); bounce fires on "that crewed it" (Getaway Car); "if you control a red or white permanent" read as devotion (Jeskai Runemark, Wandering Champion were fixed by card); the early-land rule goes by the engine's main color, which a gold card can tip (critic C04, seed 481820).
- **Audit leftovers, cycle 011**: oil cards that put oil only on themselves supply `oil` to others; `proliferate` is supplied by "another counter of each kind" cards that do not trigger "whenever you proliferate"; untap-symbol cards ask for tap abilities (Gilder Bairn); `heroic` askers that need instants and sorceries are brought Auras.
- **Paper cards the pool never had** (found 8 Dec 2026): Scryfall's one-per-card file shows an online-only printing for about 1,050 old cards, and the pool builder dropped them. The ones on Alex's old-border list are in. Alex marked 16 of them on 9 Dec 2026 and they are in (Sylvan Tutor, Memnite, twelve Scars-block cards, Saw in Half, Pyrogoyf; scored in `annotations/b455.txt`, read in `data/needs/outside-pool-add/`); the other 137 he left out. The list (counted 9 Dec 2026; sheet https://claude.ai/artifact/FGAtyBFCT2VYx23C1c9KnB): Portal Three Kingdoms 47, Portal 38, Portal Second Age 24, and 44 from Starter 1999, Mirrodin-era and later sets (Homelands is settled: he kept four cards). `tools/build_full_pool.py` is fixed for the next build. Settled for now.
- **486 cards annotators marked unplayable (`x`) were dropped without his review** (hosers, ante, Conspiracy, wishes, land destruction). 15 were on his list and are back. Of the 471 still out, 225 were first printed in the old-border sets and Homelands, where his lists decide (not listed, so out); 246 are undecided and are on the second tab of the same sheet for him to bring back any he wants. On 9 Dec he marked none on that tab, looked at the 54 with no reason noted (third tab) and brought back ten: Heartbeat of Spring, Boom // Bust, Font of Mythos, Quest for the Nihil Stone, Niko Defies Destiny, Harness Infinity, The Sibsig Ceremony, Spider-Verse, Raphael's Technique, Precise Redaction (`annotations/b456.txt`). The other 236 stay out. Settled.
- **Removal that is removal only on paper** (critics C01 and C04, cycle 010): symmetric edicts (Rankle's Prank), a removal ability behind a condition the pool does not meet (Gallows at Willow Hill with no Humans), expensive activations (Rakdos Guildmage). Each counts as the pool's removal and ends the removal seat. Count only removal the pool can use now.
- **A pool with one removal spell gets no seat** (experiment 023): runs of four offers without castable removal are unchanged at about 5% of drafts. How much removal should a draft deck end with?
- **A theme continued only off-color, or dropped** (critic C03, cycle 010: venture, five cards in the pool, a white bundle for a blue-green pool at pick 5 and nothing after; the same in cycle 009 with cycling).
- **A third color starved after pick 8** (critics C01 and C05, cycle 010: Vivien on the Hunt and two green cards, then no green spell; cycle 009 had the same).
- **Pick 2 with no open bundle** (critic C05, cycle 010: plan, thread, thread), against "picks 2 and 3 are one bundle in the pool's colors and two open ones".
- **Vocabulary**: card types in the graveyard for delirium (critic C05 and three auditors on Thraben Foulbloods); differently named or nonbasic lands (critic C01: Seven of Nine); coven, creatures with different powers (critic C03); "cards left in the sideboard" for the Wishes (panel); ways to damage your own creatures (panel: Requiem Monolith); a planeswalker token is not a creature token (critic C04: Countersculpt); exert, expend and survival as like-with-like (taggers; only the payoffs were wired this cycle).
- **Tags taggers gave that no card asks for**: `tax` (three taggers), `land-destruction` (three), `self-bounce` (three defined it; `etb` askers are already brought bounce and flicker). Deck-level, like `stall` and `protection`.
- **Graveyard fill is still thin with strong suppliers first** (critics C03 and C05, cycle 009: four graveyard payoffs by pick 4, and until pick 8 the fill offered was one loot, a surveil 2 and a mill 2). Try `lightSupply` at 0.25, and count a light supplier as half when deciding whether a card is "supported" (today any supplier counts in full, so one Equipment "supports" an affinity-for-Equipment card: critic C05).
- **The same package twice in one offer** (critic C01: two Elf mana bundles side by side; critic C05: two sacrifice-thread bundles and no open one at pick 3, which breaks "picks 2 and 3 are one bundle in the pool's colors and two open ones").
- **The main tribe dropped for three picks with fifteen of it in the pool** (critic C03, seed 954568: Spirits, picks 9 to 11; the seat went to smaller themes). The weighted draw again; experiment 017 showed forcing it costs decks, so look at the weights when one thread is far ahead.
- **A theme continued only off-color** (critic C02: cycling payoffs in green-white, cycling bundles in blue and red until pick 11), and a late bundle with two cards the pool cannot cast (critic C01, pick 6).
- **A creature type "sooner rather than later" when other threads share the seat** (replay of critic C01's cycle-008 pool, sixty continuations: Hollowhenge Overlord and one Wolf beside tokens and Goblins; a Wolf within three picks 32 of 60, none in ten offers 11 of 60, after the cycle-009 fix).
- **Tags the panel and critics asked for**: other Shrines (the Hondens are scored for them now; Shrine counts as a type), modal spells, party, power-up, investigate (Erdwal Illuminator, Daring Sleuth want Clue makers), bounce or blink for "leaves the battlefield without dying".
- **The same effect again and again in one theme** (critic C01: "sacrifice a creature: draw two" came seven times in ten picks). The theme seat draws by weight from all suppliers; it does not know it showed this kind last pick.
- **Lands clump** (critic C05: none in picks 1 to 8, then three in a row), and a one-color land of a color the pool is not in took a bundle's land slot (critic C02: Hidden Cataract).
- **A third color arrives as whole one-color bundles before any land for it** (critic C03, seed 855737), and a late offer was nine black cards for a black-green pool (critic C02).
- **The card's own condition, what is left**: Thranduil (Elves with activated abilities), Raid Bombardment (tokens that can attack), Spock (noncreature cards), Delivery Moogle (artifacts of mana value 2 or less), Birthing Pod (creatures at each mana value), Louisoix's Sacrifice ("sacrifice a legendary creature or pay"), cards that "empower" a planeswalker token (its text is read as theirs), Bilbo (a replacement is still read as making Treasure).
- **Vocabulary from discovery, cycle 008**: `stall` (two taggers: cheap ways to hold off attackers) and `protection` (three taggers: gives your own creature hexproof, shroud, protection or indestructible). No card's text asks for either; both are deck-level, the way ramp for expensive cards is (Alex on Grave Titan: "ways to delay the game ... shouldn't be a tag on every expensive card"). Candidates for a computed pairing: stall for a pool heavy in expensive cards, protection for a pool stacking Auras or Equipment.
- **Vocabulary from critics and the panel, cycle 008**: modal spells for "whenever you face a dilemma" (8 cards) and Elim Garak; teamwork; land cards in the graveyard (Uurg, Molderhulk); card types in the graveyard for delirium; spells of two given colors (the Mimic cycle); Mounts to saddle, party, power-up.
- **Two threads for one tribe**: a card that wants Goblin cards (`has:goblin`) and one that wants Goblins (`tribe-goblin`) are two themes with two strengths. Each counts the pool's Goblins; neither counts the other asker.
- **Suppliers that undo the thing**: `graveyard` and `discard` are supplied by cards that exile what they discard or eat the graveyard (Bag of Holding, Izoni's collect evidence, Rex); `poison` by Melira; `mill` wanted for the opponent's library is supplied by self-mill (Screaming Swarm, Vulturous Zombie: needs an opp-mill tag or a direction check).
- **Named sea-creature types and other multi-type wants with equal scores** (critic C02: Summon: Leviathan) now wait for a second card before they get a theme bundle (experiment 016); the nod missed for two picks. Check the nod's reach for combined tribe wants.
- **Domain** is now `has:land+plains|island|swamp|mountain|forest`; basic-land fetchers are not counted as support yet (critic C05).
- **Sanctuary-style conditions** ("if you control a red or green permanent") get a need for one of the two colors and no gap (critic C02: Ceta Sanctuary). Genju Auras get discard and mill though only the enchanted land dying returns them; Smoke Shroud returns only for a Ninja. Historic and storied cards do not ask for Sagas.
- **Vocabulary ideas from critics, cycle 007**: ways to tap your own creatures outside combat (crew, convoke) for "becomes tapped" cards; enchantments that leave (for Knight of Doves); anthems for token engines; symmetric sweepers in a go-wide deck (a card that hurts its own deck's plan).
- **The card's own condition** (pairing audit, cycle 006, all three rounds): the tag is right and the restriction is lost. Rime Tender untaps only snow permanents; Infested Thrinax wants nontoken creatures; Thoughtweft Trio's champion needs a Kithkin; Sanwell casts only artifact creatures; Bello wants artifacts and enchantments of mana value 4 or more. Where a `has:` condition can say it (`has:creature+snow`, `has:artifact+mv>=4`), write the rule that reads it from the text.
- **A theme runs out of cards** (critic C03, cycle 006: 15 venture cards exist in UB, and bundles a player passes on are never shown again). The seat now falls to the next theme. Open: let cards from passed-on theme bundles return after three picks.
- **Lands as theme cards**: snow lands for snow payoffs, Deserts, differently named lands. Lands are not in the theme index, so a card that wants a kind of land is never offered one (auditors, three cards).
- **13 or 14 picks**, if Alex finds lands cost him playables (cycle 006 report; 15 was tested and not recommended).
- **`prepareCards` takes half a minute** on the full pool (a thousand regular expressions a card, some compiled per card). The playtest tool now caches its result; the simulator and the other tools still pay it each run.
- **Most-offered card is creeping up** (6.7% → 7.5-8.2% in cycle 005; limit 10%): cheap cards that supply many wants (Impulsive Pilferer, Minion Missile, Bone Shards, Macabre Waltz, Rakdos Guildmage). The nod and thread weights should lean harder away from cards already seen often.
- **Splash cost to the power drafter**: at `splashKeep` 0.5 it lost about five points of viable decks; shipped at 0.25. If Alex wants more splashes, first make the splash bundle carry two on-color playables.
- **Splash bundles come late and are often not usable** (critics C02, C03, C05: pick 12, or two in a row, or no card worth it). The off-color card must now score 6 or more. Still open: none before pick 7, and a "spike" bundle can carry an off-color card without fixing.
- **Supported synergy cards in decks** now has a guardrail (17%). The curve costs the synergy drafter about two points of it (experiment 011); softening the curve for build-arounds did not bring it back.
- **Rules still open from critics**: reanimation spells want big creatures; Gift tokens for the opponent count as yours; `colorless-mana` on cards that only sacrifice Scions (Deathless Behemoth); Compulsive Research tagged `opp-discard`.
- **Unread cards**: cards added to the pool after cycle 004 have no reading. `node tools/needs_pass.mjs count` shows how many; the needs-reader skill covers them.
- **Reader ideas without a tag** (`data/needs/ideas.json`): emptying your hand (25), differently named lands (18), Clue makers (11), deathtouch creatures (9), modal spells (9), high mana value cards (9).
- **Deck builder**: splashes at most two cards and without checking fixing; `splashColor` counts a hybrid pip as its first color.
- **Main-thread slot costs to watch** (experiment 007): the power drafter's viable decks, about 3 points; decks with 2-5 rares moved around between runs (75-91%), so measure at 150 drafts before reading anything into it.
- **A permanent of another color** as a need (Dark Temper, critic C02 cycle 003): no tag.
- `tools/discover.mjs compare` splits `card:` names that contain commas and shows the tail as a tag (`_the_thrice-called`). Panelists also drop commas from `card:` names; say how to write them in `docs/panel-brief.md`.
- A drawback death trigger still counts as `death-trigger` for sacrifice pairing (Hypnox: sacrificing it refunds the opponent).
- **Held-out examples** (Abiding Grace, Luxknight Breacher): the pipeline has all 3 is-tags and neither card's full set of needs (it lacked "a one-mana creature" for Abiding Grace and `tokens` for Luxknight Breacher). They go on the next discovery sheet unmarked.
- **Thread slot costs to watch** (experiment 004): lopsided offers 0.7% -> 1.6%; pivot, flex and splash bundles are the ones that give way while a thread is live. If critics miss splash bundles, move `splash` later in the give-up order.
- Offer findings from cycle-002 critics: picks 4-6 with one bundle in the pool's colors (C02 seed 225007); no fixing offered after a splash was taken (C05 seed 768020, picks 9-12); graveyard packages with almost nothing that fills the graveyard (C06 seed 930605, C03 seed 966521); `lifegain` support ignores the amount a card needs (Angelic Accord, C01 seed 620106); a pick of three weak artifact bundles (C04 seed 167714, pick 8).
- Tag candidates after cycle 002: `exert` (three taggers; tiny), `modified`, `fog`, `tap-outlet` (two taggers each), a need for cheap evasive attackers (ninjutsu; C02), `gold` (multicolored-spell payoffs such as General Ferrous Rokiric; C05), `day-night`, `evoke`, `cost-reducer` (one each). Panel wants with no tag: defender, menace, Gates, modal spells, discover, exhaust, power-up, colorless spells, casting from outside the hand.
- Panel brief questions still open: sideboard text (Wormhole Warp). (Settled by Alex: basic-land counts are devotion, {C} is a need, copies of a self-named card exist.)
- Rule leftovers: Auras that grant {C} to the opponent's permanent still get `colorless-mana` (Imprisoned in the Moon); Persistent Marshstalker counts as supported by a graveyard alone though most of its gap is Rats (averaging needs hides the important one).

## From Alex's first examples (3 Dec 2026)
- `wincon` is curated and only Grave Titan has it. Targeted pass: cards with raw score 7+ that can win alone (large evasive or resilient threats, planeswalkers that take over, alternate win conditions). Then use it: a pool with no wincon by pick 7 should see them more.
- `interaction` as a need: crime cards get it by rule. Check other cards that reward targeting or answering the opponent.
- Like-with-like tags (`likeWithLike` in the engine config): review which other tags belong (landfall payoffs, lifegain, tokens?).
- `has:` needs so far come from restricted tutors only. Look for other cards with a precise requirement (e.g. "creature with power 4 or greater", "legendary creature").
- `card:` needs come from "Melds with / Partner with / named". A card with a `card:` need and equal scores probably deserves a gap; review the 150 or so of them.

## Open tag proposals from the full-pool pass
speed, exile, crime (done by rule), flicker (alias of etb), food, steal, saga, auras, land-type counts, colored-spells-cast, outlaw alias, monarch, modal, cast-from-exile, defender, vanilla, blood, time-counters, ring, dice.
`multicolor` means three or more colors and fits badly on mono-color cards that only need a second color.

## Scores
- Sonnet-annotated cards (annotation files `ba*.txt` listed in `data/pool-full/agent_map_sonnet.json`) gave a supported-score gap less often than Opus. Re-check for missing gaps.
- 71 groups of near-identical cards with different scores: `data/pool-full/report.md`.
- 19 cards whose gap waits on an unpromoted tag (`psProposed` in data/cards.json).

## Rules the annotators could not settle
Hoser vs narrow-but-playable, station and saddle, votes and goad in one-on-one, meld back faces.

## Engine
- Color balance: synergy decks lean white, red, black (Alex's dial).
- Culling: `cullAtOrBelow` exists and is off; culls are suggested in batches Alex reviews.

## From the first playtest trial (trial-001)
- **Support counted too generously:** lifegain payoffs showed as 75% supported with one weak source; "leaves the graveyard" payoffs are satisfied by self-mill (vocabulary gap). (Threaten effects now need `sac-outlet`.)
- **Needs too broad (use `has:`):** Angelic Aberration (creatures with power or toughness 1 or less), United Battlefront and Kami of Industry (mana value 3 or less).
- **Vocabulary:** count of a basic land type (Corrupt is tagged devotion-B).

## Tag candidates still open (after cycle 001)
Adopted in cycle 001: steal, sac-outlet, graveyard-cast (renamed graveyard-ability, Alex's word), mana-sink, speed. From Alex's Beetle example: evasion-granting, saboteur, buff (nothing wants `buff` yet). untappers now need tap-ability; opp-discard became a need.
- **A color want**: Belligerent Hatchling and Dream Thief want spells of a color; Ivy Seer wants green cards in hand. (The 282 cards that carried `multicolor` only for their own colors were settled by Alex's ruling on 3 Dec 2026.)
- `death-trigger`, `cost-reduction` (three taggers in trial-001; not seen in cycle-001). `death-trigger` would separate good sacrifice fodder from any token.
- `domain` (two taggers; critics' "count of a basic land type"), `drain` (two taggers), `cheat-into-play` / `free-entry` (three taggers under two names; Satoru-style "wasn't cast" payoffs), `flicker` as a source tag (critic C04: Preston, the Vanisher has nothing to ask for; today `flicker` is an alias of the `etb` need).
- One tagger each: `anthem`, `alpha-strike`, `opp-draw`, `hand-size`, `library-empty`, `free-cast`, `basic-type-matters`, `alt-win`, `gift`, `flash-enabler`. `ring`, `empower`: like with like, small.
- Needs the panel described in words: defender and menace creatures (`has:` cannot express keywords), cards that exile the opponent's cards (processors), food makers, Gates, modal spells, party types, swamp count, mutate, discover, power-up, exhaust, instant-speed spells (Faerie Tauntings, critic C04).
- `has:` cannot express colors or keywords yet. There is no way to write an anti-synergy (Katabatic Winds in a deck of fliers).

## Offer experiments to try next (one per cycle)
- **Fixers are worth more the more colors the pool plays** (Alex, Chromatic Lantern): computed like ramp and top end, with no tag. Today the engine only pairs them; their value does not rise.
- **Mana sinks as top end**: `mana-sink` (664 cards) is computed but offers don't use it yet. Hypothesis: counting a sink like a six-drop in the ramp pairing gives ramp decks something to spend mana on.
- **Follow-up for an early tribal or mechanic package**: critic C06 took Faeries at pick 1 (seed 990644) and saw one more Faerie in eleven picks; Slivers at pick 1 (seed 197994) and none until pick 9; poison at pick 2 and support only at picks 11-12.
- **Suggested deck splashes without fixing**: seed 990644 (Alela, with Golden Egg benched), and two seeds in trial-001.
- **Late off-color cards** (experiment 002, not kept): one in ten can't be splashed. See its README for the next idea.
- Removal drought in the deck's colors through the middle picks (C02 seed 425360, picks 5-8); late bundles of three unrelated colors (C04 seed 669868, picks 7 and 11); a "spells package" padded with an unrelated card (C04 seed 189748, pick 2).

## Rules and cards left from cycle 001
- `card:` needs fire on riders nobody assembles (Sift Through Sands). Tribal sacrifice outlets ("Sacrifice an Elemental:") and outlets worded as effects are not `sac-outlet`. Steal abilities granted in quotes (Chamber of Manipulation) are missed.
- Discard outlets tagged as needing discard: ten left after the panel (Kris Mage, Glint-Horn Buccaneer, Chase Stein and others confirmed as they are); H.M.S. Bounty wants a Whale (starved tribe); Scaldkin.
- After Alex's own-colors ruling, 75 cards lost `multicolor` but keep another need and a gap; their unsupported score may still be marked down for color. Queue them for the panel (three-color cards with needs such as spells, graveyard, ramp).
- Chromatic Lantern and the eleven other whole-base fixers (Prismatic Omen, Chromatic Orrery, Joiner Adept, Dryad of the Ilysian Grove) now want `multicolor` but are scored flat (Lantern 3/3): queue them for the panel so the gap Alex described exists.
- Watch: the synergy drafter's viable decks went from 98.7% to about 94% in cycle 001 (guardrail is 85%). Three ablations at 150 drafts (without the outlet need, without the new like-with-like tags, without the threaten and second-spell need changes) all stayed at 93-95%, so no single change explains it.
- Three of six playtest critics were stopped by Opus safeguards (false positives) in cycle 001; one of four in trial-001. Six drafts were played instead of twelve.

## From the first re-score panel (rescore trial-001, 3 Dec 2026; 60 cards, 25 changed, 27 confirmed, 7 contested)
- **Contested (good candidates for an example from Alex):** Chromanticore, Cruel Ultimatum, Warden of the First Tree (how to score cards that need three or more colors, or off-color mana), Blight Pile, Vent Sentinel (defender payoffs), Cauldron Familiar (Food), Memory Worm.
- **Gaps waiting on missing tags** (panelists wanted a gap and had no tag): speed, food, modal spells, opponent's cards in exile, defender, sagas, exhaust, power-up, menace, reach. `has:` cannot express keywords or colors.
- Pattern: plain bodies came down (Savannah Lions 4 to 3, Mesa Unicorn 5 to 3) and build-arounds gained gaps (Lattice Library 3 to 3/6, Sedge Sliver 3 to 3/5), matching Alex's spot-check. 1,131 more Sonnet-annotated cards have build-around wording with equal scores.

## Culls
- Batch 001 (multiplayer) applied 2026-12-03: 476 culled, 37 spared (all 37 were opponent-scaling cards from multiplayer products that play fine one-on-one). Pool 30,699. Guardrails hold.
- Score-based batches not yet made (suggest only, he reviews): color-hoser 17, low-confidence-weak 114, vanilla-below-rate 154, score-1-no-upside 2,066. Hold the large one until scores are refined further.

## From the tag health report (data/tag-health.md)
- Is-tags with no use yet: recursion, tap-ability (until untappers need it), combat-trick, attack-trigger, transform, tutor, wincon.
- `sacrifice` and `tokens` are 88% the same cards: sacrifice fodder is computed from tokens; `death-trigger` would separate good fodder from any token.
- Starved creature-type needs: saproling, rigger, rune, spawn, dalek, bobblehead.

