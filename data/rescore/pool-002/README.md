# Pool audit 002 (cycle 017, 15 Dec 2026)

Alex asked for three things of the scores: more gaps between the two scores ("if a card has needs it should not have
the same two scores"), commons down where they deserve it, and uncommons, rares and mythics up ("the average
unsupported score should probably be like 3 or 4"). Every card in the pool was read again, blind, under a brief
rewritten for that (`docs/pool-audit-brief.md`).

## What is here

- `sheets/B001..B265`: every card (26,401), 100 to a sheet, like next to like. Answers in `a/`.
- `sheets2/C001..C134`: the 13,329 cards the first auditor scored differently from today, in a different order.
  Answers in `b/`.
- `sheets3/D001..D011`: 1,046 cards that ask for something, had two equal scores, and that the first auditor left so.
  A second auditor read them so that one opinion does not decide a card stays flat. Answers in `b/`.
- `key.json`, `key2.json`, `key3.json`: which card each line is, and the scores it had when the sheets were made.
- `confirmed.txt`: the cards left as they were, each with an auditor's reason. The audit page shows it.
- `auditor.md`, `needs.md`: what each auditor was given.

80 auditors on Opus, five sheets each, none seeing today's scores or each other's answers.

## How the votes were applied (`tools/pool_audit.py apply ... --tilt`)

Each score is the median of three votes: today's score and two auditors. Two tie-breaks lean the way Alex asked:

- An **uncommon, rare or mythic** goes up one step when one auditor says higher and the other does not say lower. It
  comes down only when both say two or more lower.
- **Commons** move on the median alone: down when both auditors say lower.
- The **gap** of a card that asks for something opens the same way: when one auditor gives a wider gap and the other
  does not give a narrower one. The supported score does not pass the highest supported vote, but an opened gap stays
  at least a point wide.
- Alex's own scores (37 cards on the sheets) are never changed.

Why the tie-breaks: read straight, the auditors put the pool about 0.3 lower at every rarity (uncommons 3.49 to 3.18,
rares 3.92 to 3.75 on the first read). On the cards Alex scored himself they were a fifth of a point above him on
commons and a tenth to a half below him on rares and mythics, so the lean is toward his own numbers.

## Result (nonland cards)

| | Alone before | after | Supported before | after | With a gap before | after |
| --- | --- | --- | --- | --- | --- | --- |
| Commons | 3.23 | 2.86 | 3.59 | 3.48 | 26% | 46% |
| Uncommons | 3.44 | 3.52 | 4.13 | 4.44 | 44% | 63% |
| Rares | 3.84 | 4.01 | 4.67 | 5.14 | 48% | 69% |
| Mythics | 5.13 | 5.38 | 5.94 | 6.52 | 46% | 75% |
| All | 3.63 | 3.61 | 4.27 | 4.51 | 40% | 61% |

- 11,036 cards changed: 2,866 commons down and 40 up; 2,423 uncommons, rares and mythics up and 102 down; 5,605 with
  only the gap changed.
- Cards that ask for something and have two equal scores: 6,068 before, 800 after. The rest are cards two auditors
  both read as no better with what they ask for.
- 400 gaps rest on a need the engine reads from the card's text (tapper, graveyard-ability, proliferate) that the
  needs list given to the auditors lacked; the need is written on the card so the build keeps the gap.

The average alone score did not rise: the commons' fall (0.37) outweighs the rise of the rest. The supported average
rose by a quarter point. The knob, if the pool should sit higher: let an uncommon, rare or mythic go up when either
auditor says so, whatever the other says (`up()` in `tools/pool_audit.py`).

Not done: a second read of the 6,463 uncommons, rares and mythics the first auditor agreed with. On the pilot
(`../pool-002-pilot/`) a second auditor put about one in eight of such cards higher, so it would lift those rarities
by about a tenth of a point.
