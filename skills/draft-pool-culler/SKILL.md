---
name: draft-pool-culler
description: Propose and apply removals from the Dodger Drafts card pool by category, with Alex approving each category - cards that do nothing in a solo one-on-one draft, hosers, leftovers from multiplayer formats and the like. Use when Alex wants to cull, trim or clean up the card pool, says a card or a kind of card should not be offered, asks how many useless cards are in the pool, or as the cull step of an improvement cycle.
---

# Pool culler

The pool is every playable paper card, about 31,000 of them, and some should never be offered: cards that do nothing in a one-on-one draft, answers to things the format doesn't contain, leftovers from multiplayer products. Alex wants these gone, and he has also said that weak cards should still show up and make decks. So culling is about cards that are *non-functional or not fun*, never about cards that are merely weak. That line is his to draw, which is why he approves categories and this skill never removes anything on its own judgment.

## Setup

Repo: `AlexDodgerZ/dodger-drafts` (add and clone it if needed). Read `data/culls/README.md`. Categories are small functions in `tools/cull_rules.py`; approvals live in `data/culls/approved.txt`; `tools/apply_rules.py` removes approved cards on every rebuild. Cards Alex scored or tagged himself, and names in `data/culls/keep.txt`, are never removed.

## 1. See what each category would remove

```
python3 tools/cull_report.py /tmp/cull.md
```

For every category not yet approved it gives the count, the five highest-scored cards it would remove and five at random. The highest-scored ones are there on purpose: they are where a category is most likely to be catching something it shouldn't.

## 2. Make each category clean before showing it

Read the samples. If a category catches cards that clearly work fine (a pump spell with a color rider counted as a hoser, a strong card with one multiplayer line), narrow its function in `tools/cull_rules.py` and rerun until the samples are what the title says. A category Alex can approve at a glance is worth more than a broad one he has to audit. Cards that are fine but keep getting caught can go in `data/culls/keep.txt`.

Add a category when evidence points at a kind of card no category covers: Alex flags several cards of one kind as "Shouldn't be in the card pool", critics report cull findings that share a reason, or the tag health report shows payoffs whose need can never be met. Write it as a function with a one-line title, like the existing ones. Keep categories narrow and about *why the card doesn't belong*, not about its score alone.

Do not propose a category that would thin out ordinary filler. Check before proposing: the share of cards scored 2-3 in the pool should barely move, since those are the weak cards Alex wants to keep seeing.

## 3. Ask Alex, by category

Show him, for each proposed category: its title, the count, five sample cards with their text, and the two or three highest-scored cards it would remove. Ask yes or no per category (if a question tool is available use it; in an unattended run put them under "Decisions for Alex" in the cycle report and stop there). Don't ask him to review card lists.

Single cards need no category: when Alex flags a card "Shouldn't be in the card pool" or names one in conversation, add it to `data/culls/cards.txt` with his reason. That is approval for that card only. If three or more such cards share a reason, propose the category.

## 4. Apply what he approved

Add one line per approved category to `data/culls/approved.txt`:

```
color-hoser | 2026-12-05 | "yes, cut the hosers"
```

Then rebuild and check:

```
sh tools/assemble_full.sh                 # prints how many cards the approved culls removed; examples must hold
node engine/sim.mjs data/cards.json 60    # guardrails must hold; "cards ever offered" should not drop sharply
node tools/tag_health.mjs                 # a cull can starve a need of its sources: check the starved list
```

`data/culls/last-culled.json` lists every removed card with the category that removed it. Commit, push, confirm the deploy.

## 5. Report

Cards removed per category, the pool size before and after, anything the checks showed, and how to undo it: deleting a line from `approved.txt` or `cards.txt` brings those cards back on the next rebuild. Nothing is deleted from the annotation data.
