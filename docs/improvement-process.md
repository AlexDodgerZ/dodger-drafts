# Improvement process

How the card data and the offer engine get better without Alex grading cards.

## The loop (one cycle)

1. **Collect.** Pull Alex's site flags and his card notes from the audit page (`tools/feedback.py`), read new examples in `data/examples/`, read `docs/backlog.md`.
2. **Teach and discover.** Turn each new example into rules or targeted passes (skill: draft-teach-by-example). Then three agents tag a sample of cards from scratch the way Alex does, free to invent tags (`tools/discover.mjs`, `docs/tagger-brief.md`); ideas two of them reach independently become candidate tags.
3. **Playtest.** Agents draft real seeds from card text alone, then compare with what the engine believed (skill: draft-playtest-critic).
4. **Triage.** `tools/triage.py RUN` merges critic findings and Alex's flags into one worklist.
5. **Fix.** Card-level fixes go to `data/fixes/cycle-NNN.txt`; rule fixes go to `engine/engine.js` `prepareCards`; offer-logic ideas become experiments.
6. **Check.** `sh tools/assemble_full.sh` (rebuild + example check), `node engine/sim.mjs data/cards.json 60` (guardrails), browser smoke test.
7. **Ship and report.** Commit, push, verify the deploy, write `docs/cycles/NNN.md` with the numbers and the decisions Alex needs to make.

## The audit page

`site/audit.html` (live at `/audit.html`; Alex, 11 Dec 2026: "auditability into the card scores in an easy to browse way") shows, for any
card, its two scores, who last set them and why, every tag and where it came from, what the engine took off or swapped, and how the
engine treats the card. It lists every card at a score and every card that provides or asks for a tag. It runs the site's own
`engine.js` on the site's own `cards.json`; `tools/build_audit.mjs` (called by `tools/build_site.mjs`) adds `site/audit.json`, the
paper trail read from the annotation files, `data/overrides/`, `data/fixes/`, `data/examples/`, `data/needs/read.txt` and
`data/culls/keep.txt`. Nothing in it is written at build time: a card with no recorded reason shows as having none.

So the page stays useful, keep writing reasons where it reads them: a fix line's third field, an annotation's `#` comment, the
comment lines at the top of an overrides file. Fix lines up to cycle 015 clip a panel's "queued because" at 90 characters; the
page fills in the critic's whole finding from `data/playtests/RUN/*.findings.jsonl` when the run still has it, and from cycle 016
the reason is kept to 400 characters (`tools/rescore_queue.py`, `tools/rescore_apply.py`). A panel records its three votes and no
reasoning: about nine scores in ten are still the first annotator's, half of them with no note.

Notes Alex leaves on a card there arrive like flags: one GitHub issue titled `[flag] ...`, each note headed `### Card · Name`
with **Now**, **Should be** (when he gave numbers) and **Reasons**. `tools/feedback.py` reads them as notes of scope `card`.
Numbers he gives are his scores and go in `data/overrides/`; a note without numbers ("Score too low") queues the card for a panel;
what he writes about tags or needs is an example in the making (skill: draft-teach-by-example).

## The whole-pool audit

`tools/pool_audit.py` (Alex, 11 Dec 2026) has every card's two scores read again, blind, by auditors who load the
`mtg-design-principles` skill (`docs/pool-audit-brief.md`): `sheets RUN` writes sheets of 100 cards, like next to like, with no
scores; one agent takes several sheets and writes `ID | pu ps | needs | why` for each card; `second RUN A_DIR` makes sheets of the
cards the first auditor scored differently for a second auditor; `apply RUN A_DIR B_DIR --out data/fixes/cycle-NNNb-pool-audit.txt`
makes each score the middle of three votes (old score, two auditors) and writes the reason for every card it left alone to
`data/rescore/RUN/confirmed.txt`. Alex's own scores go through unmarked as the measure and never change. `compare` reports every
set of answers against today's scores, against his, and against each other. Run it on Opus: in the pilot Fable was no closer to
him, ran high and took 2.7 times as long. Tell each agent to read with the Read tool and to stop if it cannot read the scoring
guide (two did not, and scored without it). First run: `docs/cycles/pool-audit-001.md`.

The run's scale is the auditors', which came out a quarter point under the old one. The simulator's counts against a fixed score
(decks with 18 cards at 4.5 or better) and the engine's fixed points (`qualityWeight`, `splashMinPu`, `outlierPu`) do not move
with it: Alex decides whether they should.

## Skills

| Skill | What it does | Alex's part |
| --- | --- | --- |
| `draft-improvement-cycle` | Runs one whole cycle and writes the report. Calls the others. | Reads the report, answers up to five yes/no questions. |
| `draft-teach-by-example` | Turns his example cards into rules across the pool. | Gives examples with reasoning. |
| `draft-playtest-critic` | Agents draft blind, then audit what the engine believed. | None. |
| `draft-tag-steward` | Adopts, merges, aliases or rejects tags; writes and measures their rules; repairs the vocabulary. | Can veto any tag. |
| `draft-score-reconciler` | Re-scores suspect cards by a three-agent comparison panel. | None; contested cards are good material for an example. |
| `draft-needs-reader` | Agents read every card's text and write down what it makes a player look for; the answers become wants the offers follow. | None; his examples are the model in the brief. |
| `draft-pool-culler` | Suggests culls in batches and applies the ones not spared. | Marks cards to spare in each batch's spreadsheet. |
| `draft-offer-experiment` | Tests one offer-logic change as an A/B experiment. | Says how offers feel; can switch any change off. |

Copies of all of them are in `skills/`. Agents working inside a cycle read those copies.

## Who can change what

| Layer | File | Who writes it | Wins over |
| --- | --- | --- | --- |
| Agent annotations | `data/pool-full/annotations/` | annotation passes | - |
| Score overrides | `data/overrides/*.txt` | Alex | annotations |
| Data rules | `tools/apply_rules.py` | from Alex's stated principles | annotations |
| Needs reading pass | `data/needs/read.txt` (applied by `tools/needs_apply.py`) | reader agents, one per card, from the text alone | adds wants (`rneeds`, `rwants`); never changes scores or the needs a gap rests on; never Alex's cards |
| Cycle fixes | `data/fixes/cycle-NNN.txt` | the improvement cycle | annotations, never Alex's cards |
| Culls | `data/culls/` | the culler suggests batches; Alex spares cards; the rest are applied | removes cards from the pool; never Alex's cards |
| Experiments | `data/experiments/NNN-name/` | the offer-experiment skill | a setting in `DEFAULT_CONFIG`, off until it earns its default |
| Examples | `data/examples/*.txt` | Alex (the skill files them) | everything |
| Computed tags | `engine/engine.js` `prepareCards` | rules read from Scryfall text | never hand-tagged |

## Principles Alex has stated

- Anything Scryfall states outright (color, type, creature type, mana value, keywords) is read, never tagged.
- Tags have parents: `interaction` covers removal, burn, counterspell, sweeper, bounce, tapper, opp-discard, steal.
- A card is scored in a deck of its own colors: three-color cards, gold cards and off-color activations get one flat score, and colors are never a need. `multicolor` is kept for text that asks for many colors and for cards that fix a whole mana base (Chromatic Lantern, but not a single any-color mana source such as Hardbristle Bandit).
- A card that works from the graveyard (`graveyard-ability`) likes looting and self-mill; evasion-granters and saboteurs want each other (Beetle, Legacy Criminal; Scroll Thief).
- **Keep the thread going.** When the pool has a theme (a build-around was taken), at least one bundle in each offer should clearly be mostly about that theme, and right after the pick that started it there should be a couple of ways to go further. Take Multiclass Baldric and the next offer should ask "want to keep pulling at the party thread?"; take Bellowing Tanglewurm and green creatures should keep coming.
- **The thread is woven in, not always one bundle of three** (Alex, 10 Dec 2026: "basically every set of offerings I get from then on is: one pack that has three infect/poison cards, and two others that focus on different things. What I want is sometimes maybe we have 2-3 packs that have 1 or 2 infect cards and then have cards that pull at a different synergy thread... Stinging Hivemaster + a couple sacrifice cards, or Plague Myr + Myr Battlesphere, or Skithiryx, the Blight Dragon + Caustic Exhale. You can still sometimes have three cards all from a single synergy but just mix it up more. The end state decks we target for might want like 2-4 different synergy threads"). About half the time the pool's thread comes spread over two or three bundles: each holds one or two of its cards, and one of those is paired with a card it has a second synergy with, read from the two cards' own tags (experiment 028, `threadWeave`). A woven bundle that takes an ordinary slot still carries that slot's land, removal or third-color card. Guardrail: spread in 22%+ of the main thread's offers, a bundle of three in under 62%. "Keep the thread going" still holds: the thread is on offer either way.
- **Picky about why a card is there, and every tie is tracked** (Alex, 10 Dec 2026: "can we have the decisionmaking be a little bit more picky about what offers to make? ... 'Noncreature spell for X'. Well there are a lot of noncreature spells, so potentially we could up the percentage of cards that ought to be multi-threaded. It's totally okay to offer cards that can potentially expand into new threads too"; "many different potential threads are being tracked simultaneously and the engine notes as many potential points of synergy with what's already in the pool as possible. Doesn't always need to be multi-threaded for cards to be offered, but it should at least be tracked when I click 'why this'"; and as the standing goal: "making sure the engine is good at taking any card and checking what synergies it needs, but also taking relationships between cards and evaluating them as a player might"). Three things follow. A tie counts for as much as it is specific: `linkScore` in the engine weighs what a card supplies by how few cards supply it, and a card tied to the pool in several real ways is preferred (experiment 029, `pickyLinks`; guardrail: 45%+ of cards offered from the fourth offer on have two real ties, under 19% only a faint one). "Why this?" lists every tie a card has with the pool, real ones first and broad ones marked as broad, plus the threads it could start; "Why these three?" lists everything the pool is asking for (`poolLinks`, `poolThreads`). And a want the tags hide is a tagging job: when a card's text asks for something only a generic tag carries (card draw, big creatures), look for the specific tag underneath (`extra-draw` for "your second card each turn").
- **A companion's rule can be followed** (Alex, 11 Dec 2026: "The companions should be included. The engine does need to be aware that companions have very strict deckbuilding requirements, so if a drafter gets a companion, the engine needs to make sure it is possible for the drafter to follow the companion's requirement if they want to"). The eleven companions stay in the pool. A companion is offered only while a deck that follows its rule can still be drafted; its own bundle, and from then on two bundles of every offer, are made wholly of cards that follow the rule, and the third goes where the pool points (experiment 033, `companions`; `followsCompanion`, `companionOpen` in the engine; `node tools/companion_check.mjs` measures it: 99% of drafts that take one at pick 1 and 93% at pick 4 end with 23 spells that follow it, from about half).
- **Removal is scored by its cost** (Alex, 11 Dec 2026: "in the 7s we have cards like Feed the Serpent, Extended Absence. This is too high- a 7 for 'efficient removal' is cards like Doom Blade, Heartless Act, etc. Doom Blade and Feed the Serpent should not be judged the same just because they both can destroy creatures, the relative cost matters a lot"). Doom Blade and Heartless Act are fixed at 7 (`data/overrides/alex-removal-2026-12-11.txt`); the ladder by cost is in `docs/scoring-guide.md` and `docs/panel-brief.md`. Applied by an aimed panel to the 472 removal cards that stood at 7 or more at three mana and up, or at 6 at four mana and up (`data/rescore/removal-001/`): 152 changed, 125 of them down.
- **A weak card needs a reason** (Alex, 11 Dec 2026: "Weak cards can get offered, but ONLY when the synergy within a bucket or with the existing deck is high. So for instance, you can offer Grizzly Bears, but there should be a reason to offer it instead of a 2 drop with abilities. Don't offer a card like Grizzly Bears unless there's something that specifically works with it like Savage Swipe."). A card worth 3 or less to the pool (its unsupported score plus as much of its gap as the pool supports) is offered only when a bundle-mate or a pool card specifically works with it: one asks for what the other is, through a named type, card or exact condition, or a tag few enough cards supply (specificity 0.25 or more; "any noncreature spell" is not a reason). A weak card that itself asks for something by name (a gap need, a named card, a type) needs that very thing, from a real source: another card liking its type does not mend it. A weak card with no reason gives its place to a card of the same kind, about the same cost and no higher rarity (experiment 032, `weakNeedsReason`; `weakReason` and `bareWeak` in the engine; lands and the land, removal and third-color seats are left alone, and a nod stays). "Why this?" says what the reason is. Guardrail: under 1% of offered cards are weak with nothing that specifically works with them. Alex on how strict the reason is (11 Dec 2026, asked whether a weak artifact for a pool that asks for artifacts is enough): "No, it's fine to have a weak artifact if a strong supported card asks for artifacts. Weak cards don't need to ask for things themselves." So a broad tie counts.
- **Pickier about each card** (Alex, 10 Dec 2026, answering "pickier still?": "Yeah can stand to be a little pickier about synergy with individual card choices"). The stronger setting ships (experiment 030): a real tie past the first counts for more, a broad tie for less, and a card with no real tie to the pool and nothing of its own to start counts for less from the fourth pick on. Lands and removal are deck shape and are left alone; a card that looks for something may still come to open a thread, as he said.
- **A seat that fired is kept** (cycle 015, experiment 031): the land, removal and third-color seats put one card into an ordinary bundle, and the swap fails for some of the slot's candidates. The offer is chosen among the candidates that hold the seat's card, and the slot builds until it has a full set of them. With that the paces set to make up for lost seats went back down, and the weave rate went up toward his 60-40.
- **Tags of one family are one thread** (critics, cycle 014, on Alex's weave): sacrifice, sacrifice outlets, death triggers and death payoffs are one theme to a player, as are graveyard, mill and discard, or artifacts, Treasure and Equipment (`FAMILIES` in the engine). A new tag of a family the pool already follows does not count as a thread that has just started, and a woven bundle's second thread comes from outside the family of its first. A new tag goes into its family when it is adopted.
- **The main thread gets the slot.** "Continuing a theme" means the theme most of the pool is in, not any one-card theme: a pool with eleven Allies is shown Allies. The thread slot is drawn by weight (`threadStrength`), and a just-started thread still gets a second slot (experiment 007).
- **A card that names a creature type starts a thread**, even when it is strong on its own: take a Dragon synergy card (Atarka, World Render; Boneyard Scourge) and Dragons, or now and then a changeling, should follow (experiment 005).
- **Don't push me off my colors early.** After the first bundle, every offer has something in the colors the pool leans to ("having zero blue cards after just picking three is not ideal"): picks 2 and 3 are one bundle in the pool's colors and two open ones (experiment 006).
- **Make the judgment calls; report them.** Alex, 4 Dec 2026, on being asked whether Treasure makers count as fixing: "these are the kinds of questions I want to see you asking. In an ideal world… I'd like you to be able to make these judgment calls for any given card without consulting me on questions like this since that's not feasible at scale." So a question of that kind (does this kind of card count as that; which tag; which of two readings) is decided in the cycle, by reasoning from the card text and the principles here, and listed in the report under "Calls I made" with one line of reasoning each, where he can overturn any with a word. "Decisions for Alex" is kept for what only he can settle: taste and feel (how cheap, how often), spending (large agent runs), and removing cards from the pool.
- **What a token does, its maker does**: Treasure, Gold and Lander makers are fixing; Clue makers and investigate are card advantage; Blood makers loot; Mutagen, Map and Incubator makers make counters; Food makers gain life; Powerstone makers ramp (Alex named the first four, 4 Dec 2026; the rest follow the same reasoning).
- **Splashes are offered occasionally**, not often (Alex, 4 Dec 2026).
- **Lands are part of the draft, fixing lands above all** (Alex, 4 Dec 2026: "I basically never get offered lands. Can we up the offering rate for lands, particularly fixing lands? That's important too."). About a third of offers carry one (experiment 013). He is open to 15 picks instead of 12 if lands make a good deck too hard to build; the test in cycle 006 says they do not.
- **Two colors are the usual deck, not the only one** (Alex, 4 Dec 2026: "Might be pigeonholing into 2-color strategies very slightly? Experiment with relaxing those restrictions a little bit."). A third color the pool holds real cards in keeps getting support, three-color cards are offered with a land for them, and the suggested deck plays a real third color when the fixing is there (experiment 014). "Don't push me off my colors early" still holds.
- **A theme bundle is earned** (cycle 007, from critics three cycles running, in service of Alex's "the main thread gets the slot"). A thread gets a bundle of its own at strength 2.5: a build-around with a gap of two or more at once, a one-point gap or a bare tribe mention when a second card joins it. Below that it gets one card in an ordinary bundle (experiment 016). The simulator's thread measures use the same test (`seatThreads`).
- **Fed before asked again** (cycle 008, three critics: "the graveyard theme is built from payoffs, not enablers"). A need the pool holds more askers for than givers is hungry: cards that feed it get more weight, and a card that only asks for it again gets nothing for sharing the need (experiment 019; guardrail under 0.7 askers per giver). It ships with experiment 018, **a theme bundle brings a body when the pool is short of creatures** (fewer than 1.1 a pick; guardrail under 5% of such bundles without one): alone, 019 left the power drafter creature-short.
- **Strong suppliers first** (cycle 009, from pooling seven pairing audits: five tags held half of every "weak" verdict, and the reason was the supplier doing the thing once and small). Each supplier of `mill`, `discard`, `graveyard`, `tokens`, `sacrifice` and `counters` is classed light or heavy from its text (`light` on the card); a light one gets 0.4 of the weight where support is brought (experiment 021, `lightSupply`; guardrail under 19% light among cards feeding a hungry need). The pairing audit draws its pairs with the same weight.
- **Removal in the pool's colors early** (cycle 009, critics in cycles 006, 008 and 009). A pool with no removal leans toward a removal spell it can cast from the second pick (experiment 020, `removalEarly`): dry offers at picks 3 to 6 fell from about 40% to about 22%. Colors with little removal still go dry; a seat for removal is the next step.
- **A seat for removal** (cycle 010, experiment 023, `removalSeat`): while the pool has no removal, from the third offer to the ninth one ordinary bundle carries a removal spell the pool's colors can cast in place of its weakest filler, as the land seat does for lands. Dry offers at picks 3 to 6 fell to about a third (guardrail: under 25%).
- **An early land makes the pool's color** (cycle 011, experiment 024, `landEarlyOwn`): until the pool has two colors the land seat's land has to make the color the pool has most of, and the seat goes to the in-color bundle first. Early lands that did not make it fell from 32-47% to 11-24%.
- **A theme's bundle comes in the pool's colors** (cycle 011, experiment 025, `threadOwnColors`): before pick 7 a theme bundle's color pair is weighted 0.3, 3 or 12 by how many of the pool's two main colors it holds.
- **A seat for the third color** (cycle 012, experiment 026, `thirdSeat`, `thirdStick`; critics in cycles 009 to 011). Three nonland cards of a color outside the pool's two keep it the pool's third color whatever its share, and from pick 7 on one ordinary bundle in every second offer carries one card of it in place of its weakest filler card. Late offers to such a pool that held no card of the color fell from 65-85% to 40-48% (guardrail: under 55%).
- **Lands at an even pace** (cycle 012, experiment 027, `landPace`; critics in cycles 009 and 011: "two land offers in twelve picks"). The land seat's chance goes by how long ago a fixing land was last on offer (0.15, 0.35, 0.6, 0.9 for none, one, two, three or more offers since). The average stays at about 36% of offers; drafts that saw a fixing land in two or fewer offers fell from 13-19% to about 2% (guardrail: under 6%).
- **Removal on paper does not count as the pool's removal** (cycle 012; critics in cycles 010 and 012). A card with the removal role that answers no creature (artifact, enchantment or land removal, damage to players only), or a creature that only does 1 when it dies or blocks, keeps the role, but the pool's count of removal, the early lean toward removal and the removal seat pass it by (`paperRem`, 377 cards).
- **The picture of a card** (Alex, 8 Dec 2026): the basic printing in the set the card first came out in; for an old-border card its reprint in a modern-border set when it has one (black-bordered before white-bordered, then the earliest). `tools/original_images.py` writes `data/images.json`, which the site build reads; run it when cards join the pool.
- **A creature type and one creature of it earn the theme seat** (cycle 009, critic C01 in cycle 008: Hollowhenge Overlord and a Wolf, then no Wolf in ten offers for a quarter of drafts). The first card of the type in the pool counts 1.5 toward the thread's strength.
- **Experiments are decided at 300 drafts** (cycle 008). At 150 the power drafter's viable decks ranged from 84% to 93% across runs of one engine, and a change to the card data reshuffles every draft, so "same seeds" is not a matched pair. Experiment 017 (the main theme is never skipped twice) was settled this way: not kept.
- **Rules written from cards you have read do not show on cards you have not** (held-out audit, cycle 008: read half 61% to 75% yes; held-out half 74% and 72%). A text rule reaches under 1% of cards. The audit's number moves only when a tag's supply or a whole class of want changes; card-pattern rules are worth writing for the cards they fix, and are not evidence that the synergy logic as a whole improved.
- **The synergy logic is the thing to keep building** (Alex, 4 Dec 2026: "I really want you to dig in on iteratively building out robust tags and logic for identifying synergies between cards by reading the card text, I think that's going super well."). Every cycle audits what the engine pairs with what (the pairing audit) and fixes the tag or rule behind each kind of mistake, not the single pair.
- **Scores and tags are the standing focus** (Alex, 10 Dec 2026: "The scores for the power nine cards you listed are way too low. In general the system needs to be a little better at ratings, can future improvement cycles really focus on expanding more tags/synergy tracking and having more accurate scores?"). Until he says otherwise every cycle runs two score panels of about 120 cards (one from the evidence queue and about 50 of his spared cards, one aimed at a class the scores are suspected of getting wrong), carries about 16 of his own scored cards unmarked through the panels and reports how far the panels land from him, and may adopt up to 8 tags instead of 5. The Power Nine are fixed points at 8 to 10 (`data/overrides/alex-power-nine-2026-12-10.txt`).
- **His answers on 10 Dec 2026**: about 50 of his spared low-scored cards go to the panel each cycle; the third-color rate is fine for now; the removal seat stopping at one removal spell is fine. Later the same day: the Power Nine numbers "make sense"; "maybe a little more weaving? Like 60-40" (`threadWeave.rate` 0.5 to 0.75, with the land pace and third-color seat raised to hold their rates); and no hard cap on how much of an offer one thread may take ("You don't always need to have a thread that's completely about something else").
- **Why was this offered** (Alex, 10 Dec 2026): the site explains any bundle or pick on a button, in plain words, from what the engine recorded while building it (`explainOffer` in `engine/engine.js`). A new seat or bundle shape gets its sentence there in the cycle that adds it.
- **A curve of about 3.0 is right for now** (Alex, 4 Dec 2026, on experiment 009).
- **Read the card the way a player does** (Alex, 4 Dec 2026): "the players read the text and if they see a card that mentions Dragons they're going to want to see at least one Dragon sooner rather than later." When tagging needs, read the text and reason out what would make the card better, "a little man inside the machine". A card can be fine on its own and still point at something; any gap between the two scores means the player is looking for support, and the size of the gap is how much it matters. So: every card whose text points at support carries that as a need or a want, and offers follow it.
- **Every effect from the graveyard likes looting and mill**, one-shot or not: flashback, disturb, harmonize, beam me up, escape, unearth, and cards that bring themselves back (Alex, 4 Dec 2026; this settles the critics' objection from cycles 002 and 003).
- **A good curve should be easy to end up with.** A strong limited deck averages between 2 and 3 mana; the draft should lean that way without going overboard (Alex, 4 Dec 2026).
- **Themes matter**: "Themes are important for most drafters having fun" (Alex, on the main-thread slot; kept).
- The site suggests a deck only when asked ("Suggest a build"); it never rearranges the pool by itself.
- **Self-named cards are fun and stay in** (Accumulated Knowledge, Say Its Name, Relentless Rats). The engine reads how many copies make the card work, offers it as a set of copies (with the card it names, when it names one: Altanak with Say Its Name), and keeps offering one more until the pool has them all. Never cull a card for referring to itself.
- **"Partner with X" cards are always offered together with X.** Every other Partner, Friends forever, Background or Doctor's companion card, and generally anything with "commander" in its reminder text, is suggested for culling.
- Cards that count one basic land type want a deck heavy in that color (Howl of the Night Pack: heavy green; Seismic Strike: substantially red). A {C} in a cost is a real need (`colorless-mana`).
- **A build-around never comes alone.** A card you would not want without support (Perimeter Enforcer without another Detective) is only offered in a bundle that holds at least one card supporting it, unless the pool already has that support. This holds for any gap, not only large ones.
- Wants are not gaps: a pairing the engine reads from the text (the two lines above, outlets and fodder, untappers and tap abilities) decides what a card is offered with, but a supported score rests only on the needs it was scored for (`gapNeeds` in the engine).
- Matching is not only is-to-needs. Like wants like (a second mana creature, another crime card), and cards that share a need belong together.
- A need is not a tag when it can be computed: expensive cards are not tagged "needs ramp"; the engine reads mana value.
- A card that needs one specific card or property says exactly that: `card:Midnight_Scavengers`, `has:artifact+mv<=1`.
- Gaps between the two scores are common (devotion, tribal, build-arounds). Agents compress them; watch for it.
- Mana creatures and premium cantrips are good (6). On-curve vanilla bodies are filler (3).
- Cards built around several opponents, voting, goad or monarch are culled even when strong. "Scales with the number of opponents" wording counts only on cards first printed in a Commander or other multiplayer product; tentpole-set cards with it play fine one-on-one. Nothing is culled automatically: every cull, score-based ones included, is a suggestion Alex reviews in a batch.
- A list Alex hands over is his decision card by card and is applied without a review batch (8 Dec 2026: the cards first printed in 29 sets from Alpha to Scourge that stay; every other card first printed there was cut). Lists are kept in `data/culls/lists/`; the cards on a keep list go into `keep.txt`. A card he cuts by name goes even if he scored or spared it before.
- Synergy cards must come with support. Late picks flex or splash, they don't pivot. 2-5 rares per deck. Weak cards still make decks.

## Measures (tracked in every cycle report)

**Alex's offer principles** are guardrails since cycle 002 (experiments 003 and 004; two more since cycle 003, experiments 006 and 007), printed by `engine/sim.mjs`. Since cycle 003 a thread also starts from any card that names a creature type, so the first two rows count more threads than they did:

| Measure | Before (3 Dec 2026) | After cycle 002 | Guardrail |
| --- | --- | --- | --- |
| Offers where some bundle continues a thread the pool has (two of its three cards feed it or ask for it) | 71-82% | 99% | 95% or more |
| Offers right after a thread was started that continue that thread | 42% | 99% | 90% or more |
| Build-arounds the pool has nothing for, offered in a bundle with nothing for them either | 33-39% | 0% | under 5% |
| Offers where some bundle continues the pool's main thread (the strongest, once worth three cards); added in cycle 003 | 62-66% | 86-89% after cycle 003 | 80% or more |
| Offers with no card in the pool's main color; added in cycle 003 | 3.8-5.6% | 0.1-0.4% after cycle 003 | under 3% |
| What a just-taken card points at (a need or want the pool has nothing else for), on offer within two picks; added in cycle 004 | 53-58% | 84% after cycle 004 | 75% or more |
| Suggested deck's average mana value; added in cycle 004 | 3.45-3.51 | 3.00-3.04 after cycle 004 | 3.2 or less |
| Share of the synergy and loyal drafters' deck cards that are supported synergy cards (worth 1.5 more in the deck than alone); guardrail since cycle 005 | 23% in cycle 002 | 19-21% at the start of cycle 005 | 17% or more |
| Offers with a fixing land; added in cycle 006 | 3% | 32-35% after cycle 006 | 20% or more |
| Late offers to a pool with three cards of a third color that hold no card of it; added in cycle 012 | 65-85% | 40-48% after cycle 012 | under 55% |
| Drafts that see a fixing land in two or fewer offers; added in cycle 012 | 13-19% | about 2% after cycle 012 | under 6% |
| Offers to a pool with a thread that spread it over two or three bundles with no bundle of three / that hold a bundle of three; added in cycle 013 | 15% / 68-70% | 28-33% / 52-56% after cycle 013; 37-41% / 43-51% after cycle 014; 52-56% / 24-26% after cycle 015 (five critics, counting by eye before the last change of cycle 015, saw 39% / 61%) | 40% or more / under 40% (was 22% / 62% until cycle 015) |
| Offered cards (fourth offer on) tied into the pool two ways or more by real links / only by a faint link (one a third of the pool could make); added in cycle 014 | 40-44% / about 20% | 51-55% / about 16% after cycle 014; 53-55% / about 14% after cycle 015 (with the asking side weighed by how specific the tag is, the stricter count the engine uses since cycle 015: 38-41% to 43-45% with two real ties, 30-32% to 27% faint) | 45% or more / under 19% |

- **Agreement with Alex**: `node tools/check_examples.mjs` (share of his is-tags and needs the pipeline produces by itself; held-out `split: test` examples are the honest number).
- **Pairing audit** (since cycle 006): `tools/pair_audit.mjs`. Three agents, each alone, read 170 cards and judge whether the cards the engine would bring for each want are what a player would mean (yes / weak / no). Per pair, five audits so far: 65.5%, 68.9%, 70.6% (cycle 006), 72.8%, 70.6% (cycle 007) yes; 16.3%, 12.9%, 9.9%, 7.9%, 11.4% no. Two samples differ by about four points from the draw alone, so since cycle 007 half of each audit's cards are held out (numbers only) and re-audited after the fixes: that paired line is the measure of change. The by-tag table of the other half says where the logic is loose.
- **Keyword census**: `node tools/kw_census.mjs > data/needs/kw-census.md`. For every keyword and ability word, what its cards look for. A keyword whose cards mostly share a want with a minority lacking it is a rule waiting to be written.
- **Taggers' agreement with Alex**: from `tools/discover.mjs compare` (how many of his held-out tags each discovery tagger produced unprompted).
- **Critic complaints per draft**: from `triage.json`. Should fall over cycles.
- **Alex's flags per draft**: from site feedback. The number that matters most.
- **Guardrails**: printed by `engine/sim.mjs`; a cycle that breaks one does not ship.

## Where new tags come from

1. Alex's examples (always adopted).
2. Discovery: agents doing Alex's exercise on sample cards each cycle. A tag is adopted when two taggers reach the idea independently, the engine can use it (a need, like-with-like, a deck-building job, or a parent tag) and its cards can be found (text rule preferred). Adopted tags go live and are listed in the cycle report for Alex to veto. `origins` in `data/tags-v1.json` records where each came from.
3. Critics' vocabulary findings and annotators' `?:` proposals, held to the same bar.

## Change budget

One cycle may change at most 300 cards through `data/fixes/`, add at most 8 tags (5 until cycle 013; raised when Alex asked for more tags and synergy tracking), and ship at most 1 offer-logic change. Bigger moves go to Alex as a decision in the cycle report.

## Scores without Alex grading

Scores are refined by evidence, not by re-grading:
- **Disagreement**: a card critics keep taking over higher-scored cards (or passing despite a high score) is queued for re-scoring.
- **Comparison, not absolute grading**: a queued card is placed among 6-8 trusted reference cards of the same type and mana value (Alex's examples and overrides first) by three independent agents; the median is applied only if it differs from the current score.
- **Alex's drafts**: every draft log he sends shows which bundle he took and which cards he benched; repeated benching of a high-scored card, or picking against the engine's favorite, is a re-score signal.
- **Consistency**: `data/pool-full/report.md` lists near-identical cards with different scores.
