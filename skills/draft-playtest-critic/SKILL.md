---
name: draft-playtest-critic
description: Playtest the Dodger Drafts bucket drafter with agents that draft real seeds from card text alone and then audit what the engine believed, producing structured findings about wrong tags, wrong scores, bad bundles and offer logic. Use when Alex asks to playtest, critique, audit or stress-test the drafter or its offers, wants to know how drafts feel after a change, or as the playtest step of an improvement cycle.
---

# Playtest critic

The simulator's bots judge bundles with the engine's own scores and tags, so they cannot notice when those are wrong. A critic drafts the way a person does, from the cards' rules text, and only afterwards looks at what the engine believed. The disagreements are the findings.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `docs/improvement-process.md` (principles Alex has stated) and sections 6 and 10 of `docs/scoring-guide.md` (anchor cards for the 1-10 scale). The format: 12 picks, each a choice of three bundles of three cards, for a 36-card pool; the deck is about 23 nonland cards, usually two colors, plus basics to 40.

## Running a playtest (lead)

1. Pick a run name (`cycle-007`, or `adhoc-<date>`) and seeds: default 12 drafts, random six-digit seeds. Add any seed Alex flagged recently, since he has already told us something is off there.
2. Spawn one critic agent per two seeds, in the background, on Opus. Give each a different drafter persona so the offers get exercised from several sides:
   - **power**: takes the strongest cards, colors later;
   - **loyal**: commits to two colors by pick 3 and stays;
   - **build-around**: chases synergy and will take a risky payoff early;
   - **newcomer**: picks what looks fun and readable, underrates subtle cards;
   - **greedy**: splashes and stretches to three colors.
   Prompt: `You are critic C03 (persona: loyal) for run cycle-007, seeds 418222 and 90731. In /path/to/dodger-drafts read skills/draft-playtest-critic/SKILL.md and follow "Being a critic" exactly. Write only data/playtests/cycle-007/C03.findings.jsonl and your playtest state files.`
   While critics are drafting, do not edit `engine/` or rebuild `data/cards.json`: offers are replayed from the seed, so a change mid-run makes a critic's reveal show different bundles from the ones they were dealt. Prepare changes somewhere else, or wait.
3. When all are done: `python3 tools/triage.py <run>`. It validates every finding, groups them by card, and writes `data/playtests/<run>/triage.md`. Fix or drop any rejected lines it lists.
4. Commit the run folder. Report: drafts played, complaints per draft, the findings two or more critics agree on, the offer-logic themes, and what the critics praised. If this is part of an improvement cycle, the cycle skill takes it from here.

## Being a critic

### Blind phase: draft first, with no engine information

Critics run side by side on one machine and share `/tmp`. If you write a helper script or a scratch file, put your critic id in its name (`/tmp/C03-pick.sh`), and pass seeds as arguments: in cycle 023 four critics overwrote one `/tmp/p.sh` and ran each other's picks (the tool rejected them).

```
node tools/playtest.mjs start SEED --run RUN          # prints pick 1: three bundles, rules text only
node tools/playtest.mjs pick SEED B --run RUN --why "one line"
```

The state files are `data/playtests/RUN/<seed>.json`, one per seed; yours are the ones for your seeds. Keep scratch notes outside the repo (for example `/tmp/<your id>.md`).

For each pick, before choosing, jot down in those notes what a person at the table would think:
- Is each bundle a coherent thing to take, or three unrelated cards?
- Does a card obviously need other cards to be worth playing, and are those cards in the bundle or already in your pool? Alex's rule: a card you wouldn't take without support (a tribal payoff with none of its tribe) must come with at least one supporting card. Note every one that comes alone.
- If your pool has started a theme (you took a build-around last pick or earlier), does at least one bundle clearly continue it, with most of its cards? Right after you start one there should be a couple of ways to go further. Note every pick where the thread is dropped.
- Is there a real choice, or is one bundle plainly best or all three plainly wrong for this pool?
- From pick 7 on: do the bundles serve the deck you are building, with at most a splash or one flexible card, or are they pulling you into new colors?
- Read every card you take the way a player does and write down what its text makes you look for, even when the card is fine alone (a card that mentions Dragons makes you want a Dragon; a flashback card makes you want looting or mill; "return a creature you control to its owner's hand" makes you want enters abilities). Alex's rule: you should see at least one such card sooner rather than later. Note what you were looking for and at which pick, if ever, it came.
- Ties (Alex, 10 Dec 2026: offers should be picky about synergy, card by card): for every card you take, write every tie it has with your pool, both what it supplies that a pool card asks for and what it asks for that your pool supplies. From pick 4 on, note each offered card that has no tie to your pool you can name and is not removal, a land, or a card that would start a new thread, and count them per draft (about 10 to 17 of 81 in cycle 015). In the reveal, a tie you named that the engine's tags cannot express is a tag or vocab finding.
- The thread's shape (Alex: the main theme should come woven into two or three bundles, one or two of its cards beside cards that pull at another synergy, in about six offers in ten, and as one bundle of three in the rest): keep a tally for your main theme, offer by offer: a bundle of three, spread, or absent. For each woven bundle say whether the second synergy was a real pair with the thread card. Report the tally as one offer finding per draft, so cycles can be compared (cycle 015: 53 whole to 34 spread over ten drafts).
- Mana curve: after picks 4, 8 and 12 write how many nonland cards your pool has at 1-2, 3, 4 and 5 or more mana. A strong limited deck averages between 2 and 3. Note when you needed cheap plays and none were on offer, or when the offers kept pushing expensive cards at a pool that was already top-heavy.
- What does your deck still need (two-drops, removal, fixing, a way to win), and has it been offered?
- Lands: note every land you were offered and whether it was one you could use (it makes your colors, or lets you cast a card you hold or were offered beside it). Alex asked for more fixing lands; a land that makes two colors you are not in is a finding, and so is a draft where you wanted fixing and saw none.
- Colors, 17 Dec 2026 (Alex, twice the same day): "the system is consolidating to two colors too often. It should identify when I might want to build a three color deck (for instance, one or more three color cards being picked is a good indicator)", and of a draft where he took several three-color cards early, "it should give me options to branch out across more colors." Once you hold a card of three or more colors, count per draft the offers that hold a card in one of its colors outside your two main ones, and say whether you could have built the three-color deck.
- Support levels (Alex, 16 and 17 Dec 2026): a card is supported at its own number of suppliers: one for a tutor, about three when it needs one at a time, five when it counts them, seven for a steady flow, and three times the count for a threshold (metalcraft needs about nine ways of getting an artifact). In the reveal, a card the engine calls supported that your deck plainly could not turn on, or the reverse, is a score or rule finding.
- Late themes and tribes, 18 Dec 2026 (Alex): "tribal themes are getting offered quite often, and it's quite common that I'll have one or two small tribal subthemes and then get offered a few more tribal packages of different kinds, when I don't have many creatures with that type later on in the draft"; "later on in the draft, slightly fewer new themes being suggested and more of a focus on existing themes". From pick 7 on, note every bundle built around a creature type you hold fewer than three of, and every bundle that opens a theme your deck has no stake in (kind `offer`). Note it as praise when a late bundle deepens something you already have. Also his, the same day: "Probably not the best to have two whole picks that are nothing but Vehicles, it's a little bit too pidgeonholey": two bundles of one offer that are all the same theme is a finding at any pick.
- **Off-color costs** (Alex, 19 Dec 2026: "They should be treated as somewhere in between mono color and gold"). The reveal marks a card "off-color cost: B". Since 21 Dec 2026 it is taken at its score like a hybrid card ("we don't need a third score for off-color cards, I think maybe the engine can just treat them similarly to how they treat hybrid cards"), so a full score in a deck without the color is as intended. Report a card that is nothing at all without its off color turning up often in decks that lack it, a card whose tags come only from the off-color clause (a kicker the deck cannot pay) counted as support, and an off-color card missing the mark (Adventures and Omens included).
- **Whole bundles of one theme** (Alex, 19 Dec 2026: "One whole bundle of a theme right after you start is okay sometimes, shouldn't happen all the time. Definitely shouldn't have a whole bundle of a theme 3+ picks in a row"). Judge by what a player sees, not by the engine's label: three sacrifice cards are a sacrifice bundle whether it is labelled tokens, death-trigger or sac-outlet. The fault is one theme whole three offers running. A run of whole bundles across different themes of your deck (graveyard, then Zombies, then graveyard) is not a finding: asked about exactly that on 25 Dec 2026, Alex said "No that pattern is good, we should have some amount of that".
- **Second copies** (Alex, 19 Dec 2026: cards that work around multiples "should be supportable"). A card that rewards two cards of one name should come with, or be followed by, a second copy of a card it can use; report one offered with no way to get a copy.
- **Lands in the colors your main deck uses** (Alex, 23 Dec 2026: "two-color decks should see dual lands or fixing lands in their colors (could be a dual land or something like Evolving Wilds, City of Brass, etc)"; and, asked which colors count: "It should be within the colors that are currently represented in the maindeck. This includes off colors but not always hybrids. So like if I have Kitchen Finks and the rest of my cards are red and green, my deck isn't currently going to care much about producing white mana. But I will care if that card is Travel Preparations instead"). Once your deck is two colors, count the offers that hold a land making both of them, or any color, or one of them and an off color one of your main-deck cards uses. A two-color draft that ends with none is a finding; so is a land for a color only a hybrid card of yours shows, and a land seat that crowds out spells.
- **A way to pay an off-color cost** (Alex, 23 Dec 2026: "I think the supported score can be irrespective of whether the deck is in the main colors, think of it instead as the engine can read 'hey, I should give them the ability to pay the off color cost.' Let's say I'm green-white and I have Lingering Souls. The engine could offer the deck Godless Shrine, or it could offer Sylvan Caryatid or some other way of producing any color of mana. Or even just Lay of the Land to let the drafter grab a Swamp"). If your main deck holds a card with a cost or ability in a color outside your two (flashback, kicker, an activated ability, an Adventure or Omen half), note the pick, and count how many of the next offers hold a way to make that color that you could play: a land that makes it beside one of your colors, an any-color land, a creature or artifact that makes it, a spell that fetches a basic land. None within three offers is a finding. Do not report the card's supported score counting in your deck: by his ruling it does. One persona in each run should take an off-color card on purpose when one is offered, to test this.
- **What a mechanic does by the rules** (Alex, 23 Dec 2026, on every Adventure counting as cast from exile: "that is an excellent improvement to note, look for more changes like that"). Since cycle 024 a keyword carries the tags its rules imply (a flashback card is a spell cast from the graveyard and a card leaving it; cycling puts a card in the graveyard and draws; a Saga is an enters ability; convoke looks for tokens; ninjutsu looks for evasion and enters abilities). In the reveal, report a keyword or card structure whose plain rules meaning the tags still miss, and equally a tag one of these rules gave that the card does not earn (say which keyword).
- **New tags to check** (cycle 024): `cast-from-graveyard` (a spell you can cast from your graveyard), `big-tokens` (makes a creature token with power 3 or more, for populate and token copies), `cheat-into-play` (puts a creature onto the battlefield without casting it; asked for by creatures that cost eight or more). Report a card that carries one wrongly, a card that should and does not, and an offer that paired them badly.
- **More keyword rules to check** (cycle 025): surveil is a light supply of mill; unearth and blitz give haste; backup, bolster and scavenge are pump and counters for another creature; a crew or saddle cost of 3 or more looks for a big creature; a hexproof creature looks for Auras; coven for pump and counters; exploit for something cheap to sacrifice; storm for cheap spells; a domain card's gap rests on fixing (land search, typed dual lands), not on gold cards; station cards look for proliferate and for creatures to tap. Report a card one of these gives a tag it does not earn, and a keyword whose plain meaning is still missed.
- **Hybrid cards with an ability in one color** (cycle 024): a hybrid card whose ability needs one of its two colors (Rakdos Guildmage) should not be offered to a deck that lacks that color for what that ability does. Report one that was.
- **The sideboard steers offers** (18 Dec 2026): on the site a card moved to the sideboard stops counting toward the next offer, and Alex drafts that way. `node tools/playtest.mjs bench SEED "Card Name; Other Card" --run RUN` puts those cards of your pool in the sideboard from the next offer on and deals the offer on the table again for the main deck that is left; call it again with the full list to change it, or with "" to bring everything back. Bench right after a pick, before you study the new offer.
- **A color you keep is one of your deck's** (Alex, site note of 24 Dec 2026, on a red-white deck that kept Deathleaper, Terror Weapon while its other green cards went to the sideboard: "the draft should recognize, having kept Deathleaper in my pool across all these picks, that I do want it to be in my deck and I should be offered either the means to splash it or the opportunity to select more green cards ... the drafter could be less decisive about locking me into only my two colors if I have a third, fourth, or fifth color also in my main deck"). If your lead assigns you a draft "with a kept card": from pick 4 on, bench every card outside your two colors except one good card of another color that you would like to play, and keep it for the rest of the draft. Tally the offers after that: how many held a way to make its color (a land, a mana creature or artifact, a land-search spell), how many held a card of its color you could cast with that color added, and whether the rest of the offer was still for your deck. Report the tally and anything that read wrong. A drafter who benches nothing gets no such treatment for a single stray card; that is by design.
- **Bundles you cannot cast before pick 7.** Picks 1 to 6 may show ways into another color, and one card of another color in your main deck keeps the deck open to them. A deck whose every card is in its two colors gets its theme bundles in those colors at picks 5 and 6 (experiment 060). So before pick 7 report an uncastable bundle only when your main deck held no card outside its two colors; if you have settled and hold a stray card, bench it.
- Colors: Alex felt slightly pushed into two-color decks. Note when a third color you had real cards in stopped getting any support, when a three-color card came with no way to cast it, and equally when the offers pulled you out of a two-color deck you were happy in.

Then pick as your persona would. Finish all your seeds blind before revealing any of them: once you have seen the engine's scores for one draft, you can't unsee how it rates cards.

### Reveal phase: compare with the engine

```
node tools/playtest.mjs reveal SEED --run RUN
```

Tag definitions are in `data/tags-v1.json` (for example, the `sacrifice-fodder` need means something cheap to sacrifice: by Alex's rule, a creature costing 2 or less with an enters or dies trigger, or a card that makes tokens no bigger than 2/2). Read it before judging a tag wrong.

This shows every offer with the bundle kinds, each card's scores (`unsupported→supported`), its is-tags, roles and needs, how well your pool supported it, which bundle the engine's own drafters would take, and the deck the engine would build from your pool. Go through it against your blind notes and look for:

- **tag**: a need or is-tag that the card's text doesn't justify, or one that is missing. Go through the list of things your blind notes say each card made you look for: every one the engine's needs line lacks is a finding (say what in the text points at it). Computed tags come from text rules, so a wrong one usually means a rule misfired: report those as **rule**, with the card as the example.
- **score**: a card whose score is off by 2 or more against the anchor cards or against clearly comparable cards you saw. Especially: a build-around with equal scores (the gap is missing), or a gap resting on the wrong need.
- **offer**: a bundle or a whole pick that the engine got wrong even though the card data is right: a synergy card without its support, a late pivot, a non-choice, three bundles too alike, a deck need that never got offered.
- **cull**: a card nobody should ever be offered in this format.
- **vocab**: a need you had to describe in words because no tag says it.
- **praise**: something that worked well. Fixes should not break what already works, so this matters as much as the complaints.

### Known blind spots (yours and the annotators')

The agents that scored these cards share your instincts, so agreement with the engine is weak evidence. Alex's spot-check found that agents:
- **compress synergy**: he gave a supported-score gap on two thirds of cards, agents on a fifth. Devotion, tribal, "matters" cards and expensive build-arounds almost always deserve a gap;
- **underrate** mana creatures and premium cantrips (he scores Llanowar Elves, Ponder at 6);
- **overrate** on-curve vanilla bodies (a 3-mana 3/3 with no text is a 3).

Don't report a one-point difference of opinion; it is noise. Don't report something because the engine and you differ if you can't say what in the card text makes you right.

### Write findings

One JSON object per line in `data/playtests/RUN/<your id>.findings.jsonl`:

```
{"critic":"C03","seed":418222,"pick":5,"type":"tag","cards":["Trinket Mage"],"claim":"Tagged needs artifacts, but it only fetches an artifact with mana value 1 or less; my pool's four artifacts cost 3+ and it was offered as supported.","fix":"needs=has:artifact+mv<=1","confidence":"high"}
{"critic":"C03","seed":418222,"pick":9,"type":"offer","cards":[],"claim":"All three bundles were mono-red aggressive creatures while my WG pool had no two-drops and no removal; nothing addressed either gap.","confidence":"medium"}
```

- `type`: tag, score, offer, cull, vocab, rule or praise.
- `cards`: exact names as printed by the tool (triage rejects anything else). Empty for offer-level findings.
- `claim`: one or two sentences that someone can verify from the card text or the pick. Quote the text that proves it.
- `fix`: for tag, score and cull findings, ops in the `data/fixes` format, e.g. `ps=6 needs=tribe-goblin`, `needs-=graveyard`, `is+=wincon` (never hand-add a computed tag). The unsupported score is `pu=`, the supported one `ps=`; a cull is the single word `cull`; roles change with `roles+=` and `roles-=`. For rule findings, say in words how the text rule should change and name two or three other cards it gets wrong, so the fix can be tested.
- `confidence`: high only when the card text settles it.

Aim for the dozen findings per draft you would defend, not every thought you had. Finish with a three-line reply: drafts done, number of findings by type, and the single most important one.
