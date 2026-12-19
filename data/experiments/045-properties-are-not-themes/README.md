# Experiment 045: a property every deck has is not a theme (gold, removal)

**Problem.** The most-offered card had crept to 9.8% of drafts in cycle 020's final run, against a limit of 10, and the first 300-draft run of this cycle's rules read 10.0% and broke the guardrail. The cards were Might of the Nephilim, Mage Tower Referee and Civic Saber, which ask for multicolored cards and fit almost any deck. Counted on twelve drafts, 16 of 144 offers held a bundle woven through "multicolored cards": two gold cards made every two-color deck count as a multicolored deck. Separately, critic C02 (cycle 021, seed 722400) saw `removal` become a thread: Eternal Thirst asks for removal, every removal spell in the pool then counted toward it, bundles labelled "removal" took the thread's place, and the deck's real theme got no card at picks 6, 10 and 12.

Both are the shape run 018 gave a rule of thumb for: a tag with more than 1,500 suppliers and fewer than 100 askers is a property of ordinary cards, not a theme (`gold`: 3,998 suppliers, 29 askers). `kill` and the keyword tags were handled this way in December.

**Hypothesis.** If `gold` is treated as broad (three gold cards do not make a theme, and it is not a link between two cards of a woven bundle) and `removal` starts no thread, the few cards that ask for multicolored cards stop coming to every deck, and nothing else moves.

**Measure.** The most-offered card (share of drafts, limit 10%) and the five named. Watched: everything else, since nothing else should move.

**Risk.** A deck that really is about multicolored cards (several payoffs) sees fewer of them. It still counts as a theme with two payoffs.

**Change.** Setting `broadExtra: [tags]`. A tag named there is treated like the built-in broad tags everywhere they are consulted (a theme needs two payoffs, not three suppliers; no woven link through it; it does not spread a card's weight) and starts no thread.

**Result.** 300 drafts a drafter, same seeds, this cycle's rules and data; power / synergy / loyal / random.

| Measure | Off | On (`["gold", "removal"]`) |
| --- | --- | --- |
| Most-offered card, share of drafts (under 10%) | 10.0% (Might of the Nephilim; then Golgari Guildmage, Mage Tower Referee, Civic Saber at 9%) | 9.1% (Minion Missile; then Bound by Moonsilver, Golgari Guildmage, Rakdos Guildmage at 8%) |
| Guardrails | 25 of 26 | all 26 |
| Offers continuing the main thread (80%+) | 84.2 / 86.4 / 86.3 / 86.1% | 86.4 / 85.9 / 87.0 / 86.6% |
| Viable decks | 93.0 / 96.3 / 100.0 / 96.3% | 94.3 / 97.3 / 100.0 / 98.7% |
| Offered cards tied to the deck two ways or more | 59.9 / 62.0 / 62.5 / 61.6% | 60.7 / 60.6 / 62.7 / 63.1% |
| Drafts ending with 2 to 5 rares | 69.3 / 75.0 / 82.3 / 82.0% | 73.7 / 77.0 / 85.0 / 83.0% |
| Deck cards with a gap whose needs the deck meets in full | 48.0 / 66.1 / 61.2 / 63.0% | 50.6 / 63.8 / 61.6 / 61.2% |

**Decision.** Kept. The three cards that ask for multicolored cards left the top five and the guardrail holds again; the other measures moved within what two runs of one engine differ by.

**What was learned.** This is the third time one narrow asker of a broad property has been the most-offered card (Purple Dragon Punks in cycle 015, `kill` in December, `gold` now). The cards now at the top are suppliers of a narrow tag that many cards ask for (sacrifice outlets): the mirror image, and the next place the same limit will be tested. The rule of thumb should be checked for every new tag when it is adopted, not after a guardrail breaks.

**To turn it off.** `broadExtra: []`.
