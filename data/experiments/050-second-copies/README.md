# Experiment 050: cards that want two of the same card get a second copy

**Problem.** Alex, 19 Dec 2026, on Harness the Storm, Mindcrank, Krark-Clan Ironworks and Food Chain: "Keep all of those cards, although they are niche. Harness the Storm and other cards that work around multiples (Like Pyromancer Ascension) should be supportable. The engine, when offering these/drafting these, should recognize that the deck might need multiple copies of certain cards and factor that into offers. Frostpyre Arcanist is another example here".

The pool is one copy of each card, so nothing could ever support these. They were scored as if they would never work, or scored for a deck that cannot exist.

**Hypothesis.** If the need is written down (`has:instant|sorcery+duplicate` and the like), a second copy of a card the deck already plays counts as its supplier, and offers can hold such a copy, then these cards have a gap that a draft can close.

**Change.** Setting `sameName: { rate }`; is-tag `duplicate` (computed: a second copy).
- 13 cards ask: Pyromancer Ascension, Harness the Storm, Frostpyre Arcanist, Bloodbond March, Remembrance, Mask of the Mimic, Echoing Return, March of Burgeoning Life, Mirror Box, Mishra, Artificer Prodigy, Sphinx of the Chimes, Chrome Replicator, Clarion Ultimatum. Two copies in the deck is full support (one for Frostpyre Arcanist, which searches).
- A bundle built around an asker with no support carries a second copy of a main-deck card of the right kind, or of a card beside it.
- With an asker in the main deck and no copy on offer, with chance `rate` (0.5) the least valuable card that holds no seat, in a bundle that is not a theme's own or woven, becomes a second copy of a main-deck card of the right kind.
- A copy has the id `<id>_2`; the site, saved drafts, notes and the playtest tools all resolve it. "Why this?" names the card that wants it.

**Measure.** The 300-draft run cannot see this: the 13 askers are 0.2 of every 1,000 cards offered. So: put each asker into a deck after pick 4 of 12 drafts and count the next four offers.

**Result.**

| Measure | Off | On (`{ rate: 0.5 }`) |
| --- | --- | --- |
| Offers holding a second copy, asker in the deck | 0 of 624 | 102 of 624 (16%) |
| Decks offered at least one in four offers | 0 of 156 | 85 of 156 (54%) |
| Offers holding a second copy, no asker in the deck (300-draft run) | 0 | 0 |
| Guardrails, 300 drafts | all 26 | all 26 |

By asker, of 48 offers each: 3 (Echoing Return) to 12 (Clarion Ultimatum).

**Decision.** Kept. How often is a matter of feel, so it is a question for Alex in the cycle report.

**What the critics found.** Four of six never met an asker, which is the right rate for 13 cards. Mindcrank, Krark-Clan Ironworks and Food Chain do not want copies; they are kept as he asked and are not part of this.

**What was learned.** A copy is offered only of a card already in the main deck, so the deck chooses what it doubles. Pyromancer Ascension would rather have two of a cheap spell than of the deck's best one; the draw is by the card's score alone, which is the next thing to improve.

**To turn it off.** `sameName: null` (the askers keep their need and read as unsupported).
