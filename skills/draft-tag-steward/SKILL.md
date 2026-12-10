---
name: draft-tag-steward
description: Curate the tag vocabulary of the Dodger Drafts bucket drafter - decide which proposed tags to adopt, merge, alias or reject, write and measure the text rule that finds each tag's cards, backfill, and repair tags that are unused, starved of sources or duplicated. Use when Alex asks about the tag list, wants a tag added, renamed, merged or dropped, asks what new tags were proposed, or as the vocabulary step of an improvement cycle.
---

# Tag steward

The tag list is the language the offer engine thinks in. It grows from Alex's examples, from discovery (agents tagging cards from scratch), from playtest critics and from annotators. Left alone it fills with near-duplicates, tags nothing uses, and needs that no card can satisfy. The steward's job is to keep it a language the engine can act on: every tag has a use, and every need has sources.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `docs/improvement-process.md` (principles, where tags come from, budget) and skim `data/tags-v1.json`: `is`, `roles`, `needs`, `parents`, `aliases`, `computedIs`, `origins`. Text rules live in `prepareCards` in `engine/engine.js`.

## 1. See where the vocabulary stands

```
node tools/tag_health.mjs          # writes data/tag-health.md
```

It lists needs with no source, needs with too few sources to draft around, is-tags the engine has no use for, very broad and very small tags, possible duplicates, and annotators' open proposals with the number of cards whose score gap is waiting on each.

Then gather the candidates: `docs/backlog.md` (tag candidates and open proposals), the latest `data/discovery/*/compare.md`, vocabulary findings in the latest `data/playtests/*/triage.md`, and anything Alex said.

## 2. Decide each candidate

A tag earns its place when the engine can use it and its cards can be found.

- **Use** means at least one of: some cards need it; like wants like (it belongs in `likeWithLike`); decks want a certain number of them (a deck-building job, such as removal or a way to win); it is a parent that groups existing tags. A descriptive tag with no payoff card yet is fine when one of the other uses holds.
- **Found** means a text rule where possible, otherwise a curated pass with a definition two annotators apply the same way.
- **Evidence** means Alex asked for it, or two independent agents arrived at the idea (taggers, critics, annotators), or the health report shows cards with a score gap waiting on it.

Outcomes:
- **Adopt**: go to step 3.
- **Alias**: the idea already has a name. Add the new word to `aliases`.
- **Merge**: two candidates are one idea under different names (`steal` and `theft`). Pick the plainer name, alias the other.
- **Narrow to an exact need**: only a few cards could ever carry it. Use `card:Name` or a `has:` filter on the cards that need it instead of a tag.
- **Reject**: restates a Scryfall fact, or no use can be named. Say why in the report so it isn't proposed again next cycle.
- **Defer**: plausible but short of evidence. Leave it in the backlog with what would settle it.

Alex's own tags are adopted without this test. At most five new tags per cycle; if more qualify, take the ones with the most cards waiting and defer the rest.

## 3. Adopt a tag

1. **Define it** in one sentence a new annotator could apply, in `data/tags-v1.json` (`is` and, if cards will need it, `needs`). Record where it came from under `origins`. If it is a kind of an existing idea, add it to `parents` (and to `PARENTS` in the engine).
2. **Find its sources.** Write the text rule in `prepareCards` and add the tag to `computedIs`. Then read the rule's results before trusting it:
   ```
   node tools/rule_sample.mjs death-trigger "dies|put into a graveyard from the battlefield" 30
   ```
   This prints 30 random cards that got the tag and 30 near-misses that contain the words but didn't. Fix what you see, and repeat until about nine in ten on each side are right. Note the known misses in a comment above the rule. Strip reminder text and quoted abilities when the tag is about what the card itself does. The engine file ships to browsers: no regex lookbehind.
   If no rule can find it, run a curated pass as `skills/draft-teach-by-example/SKILL.md` section 4 describes.
3. **Give it its use.** If cards need it: find the payoffs (a rule for needs that can be read from text, as crime cards get `interaction`; otherwise a targeted pass over likely candidates) and write them to `data/fixes/`. If like wants like: add it to `likeWithLike` with a sensible cap. If it is a deck-building job: say so in the backlog as an engine change for an offer experiment, since that changes offer logic.
4. **Release what was waiting.** Cards with `psProposed` and annotator proposals for this tag pick up their supported score on the next rebuild once the tag is in `needs`; add old proposal names to `aliases` if they differ.
5. **Check the counts** with `node tools/tag_health.mjs`: sources in every color where payoffs exist, and the tag no longer listed as unused.

## 4. Repair what the health report shows

- **Need with no source**: the payoff can never be supported. Fix the source side if cards exist that should count (a missed rule, lands that weren't indexed); otherwise remove the need from those cards and close their gap through `data/fixes/`.
- **Starved need**: fewer sources than a deck could assemble. Merge it into a broader need, or accept that its payoffs score as unsupported and say so.
- **Unused is-tag**: find it a use from the list in step 2 or stop computing it. A tag nobody reads is noise for the next agent who has to learn the list.
- **Possible duplicates**: read both definitions. Merge when they mean the same; make one the parent when one contains the other; leave them when the overlap is a coincidence of the current pool.

**Family and words.** Tags that are faces of one thread (sacrifice outlets, fodder and death payoffs; mill, a full graveyard and graveyard abilities) are grouped in `FAMILIES` in `engine/engine.js`, so that a bundle woven from two of them is not counted as two synergies and a "fresh" thread is fresh. Put each adopted tag in its family if it has one, and give it a plain-words label in `tagWords`, which the site's "Why this?" panel reads. A tag that more than a few hundred cards supply is a faint link by itself (`specOf`): say in the report how many cards supply it.

## 5. Check and report

```
sh tools/assemble_full.sh                 # examples must hold
node engine/sim.mjs data/cards.json 60    # guardrails must hold
node tools/tag_health.mjs
```

Commit and push (the site deploys from `main`). Report, briefly:
- each tag adopted: definition, where the idea came from, how many cards carry it and how many need it, three sample cards;
- aliases and merges made;
- candidates rejected or deferred, one line of reason each;
- repairs from the health report;
- anything that needs Alex: at most three yes/no questions.

Alex can veto any adopted tag; removing it means deleting its rule, its `tags-v1.json` entries and its fix lines, then rebuilding.
