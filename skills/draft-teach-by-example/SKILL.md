---
name: draft-teach-by-example
description: Turn Alex's example cards for the Dodger Drafts bucket drafter into rules that apply across the whole 31k-card pool. Use whenever Alex names a Magic card and says what tags it is or needs, what it should score, or why the engine treated it wrongly ("Elvish Mystic — is: ramp; needs: none"), states a tagging principle, or asks to teach or correct the tagger, even if he doesn't say "example".
---

# Teach by example

Alex won't grade cards in bulk. What he gives instead is a handful of cards with the tags he would put on them and his reasoning. One example is worth hundreds of cards if it is generalized well, so the job here is not "fix that card" (that part is automatic) but "find the rule behind it and apply the rule everywhere it holds".

## Setup

The work lives in the GitHub repo `AlexDodgerZ/dodger-drafts` (add and clone it if this session doesn't have it). Read `docs/improvement-process.md` first: it lists the layers of card data, who may change what, and the principles Alex has already stated. `data/tags-v1.json` is the tag vocabulary. Rules that read Scryfall text live in `prepareCards` in `engine/engine.js`.

## 1. File the example exactly as given

Append a block to `data/examples/alex.txt` (the header of that file documents the format). Keep his reasoning in `why:` in his own words: the reasoning is what gets generalized, and a paraphrase loses it.

- Leave out anything Scryfall states outright (color, type, creature type, mana value, keywords). He has said those must be read, never tagged.
- If he uses a new word for an existing tag, add it to `aliases` in `data/tags-v1.json` rather than creating a second tag.
- If he is unsure or asks a question, write `needs: ?` and answer the question in your report with a concrete proposal.
- **Hold some out.** When he gives three or more examples at once, mark every third one `split: test` before you look closely at it. Test examples are still applied to their own card, but you may not write rules or agent instructions from them. They exist to measure whether the pipeline agrees with him on cards it was never taught, which is the only honest measure this process has. Tell him which ones you held out.

Then rebuild and read the check:

```
sh tools/assemble_full.sh        # rebuilds data/cards.json, ends with the example check
node tools/check_examples.mjs    # the check alone
```

For every tag in every example the check says `pipeline` (rules and agents already produce it), `from example` (only his example put it there) or `MISSING` (he listed a computed tag and no rule fires). `from example` and `MISSING` on teach examples are your worklist.

## 2. Decide what kind of thing each tag or remark is

| What he gave | What it becomes | Where |
| --- | --- | --- |
| A property you could read off the card (taps for an ability, bounces, has an enters trigger) | A computed rule | `prepareCards`, plus `computedIs` in the tag file |
| A judgment no text pattern captures (wins the game alone) | A curated tag, filled by a targeted agent pass | `data/fixes/teach-<date>-<tag>.txt` |
| A relationship between tags (X is a kind of Y; these cards want each other) | Engine configuration | `PARENTS`, `likeWithLike`, thresholds in `engine/engine.js` |
| A need that is exact (one named card, an artifact costing 1 or less) | A structured need | `card:Name_With_Underscores`, `has:type+mv<=N` |
| A need that follows from a number on the card (expensive wants ramp) | Computed in the engine, not a tag | `effValue` / `needWeight` |
| A principle | A line in "Principles Alex has stated" in `docs/improvement-process.md`, and a check wherever one is possible | |

Prefer the top of that table. A rule covers every card ever printed and every card yet to be printed; a curated tag has to be maintained.

**Every need must have a source.** Before adding a need, make sure cards exist that satisfy it and that the engine can find them (a computed is-tag, a curated is-tag, a type, a subtype). Count them per color. A need with a dozen sources in the whole pool is too narrow to draft around; fold it into a broader tag or use a `has:` filter.

## 3. Writing a computed rule

Text rules fail in predictable ways, so measure before trusting one:

1. Write the pattern. Strip reminder text `(...)` and abilities granted to other things `"..."` when the tag is about what the card itself does.
2. Count the matches. A number far from what you expected means the pattern is wrong.
3. Read 30 random matches and 30 near-misses (cards containing the key words that did not match): `node tools/rule_sample.mjs <tag> "<key words as a regex>" 30` prints both. Fix what you find. Aim for nine in ten correct on both sides and write down the known misses in a comment.
4. Check that the example card gets the tag from the rule (`pipeline` in the check).

The engine file is also shipped to browsers, so avoid regex features older Safari lacks (lookbehind).

## 4. Running a targeted agent pass (curated tags)

1. Define the candidates with a filter (for a win-condition tag: raw score 7+, or planeswalkers, or "you win the game"). Candidates should be a few hundred cards, not the pool.
2. Give each annotator agent (Opus) at most 150 cards, Alex's example and reasoning verbatim, and three or four cards you are sure are *not* the tag. Ask for the card name and yes/no with one clause of reasoning.
3. Give a 40-card overlap to two annotators. If they agree on fewer than 85% the definition is too vague: tighten it and rerun before applying anything.
4. Write the result as fix lines (`data/fixes/README.md` has the format). Fix files never override a card Alex scored or tagged himself.

## 5. Check, ship, report

```
sh tools/assemble_full.sh                    # examples must all hold
node engine/sim.mjs data/cards.json 60       # prints the guardrails; none may break
node engine/bench.mjs                        # offers should stay well under 100 ms
node tools/build_site.mjs                    # then load site/ in a browser and take a draft
```

Commit, push to `main` (the site deploys from it) and confirm the Pages workflow succeeded.

Report to Alex briefly, per example:
- what it turned into (rule, curated pass, engine setting, principle) and how many cards it now covers;
- up to ten borderline cards he may want to veto, with the reason each is borderline;
- anything he listed that conflicts with an earlier example or principle. His word wins on that card either way, but name the conflict so he can settle it;
- agreement on the held-out examples, before and after.

Do not ask him to review lists. If something needs his decision, ask one yes/no question.
