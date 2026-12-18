# 042: the main deck steers the draft

**Asked for by Alex, 18 Dec 2026**: "The draft offerings change depending on what the drafter moves to their sideboard and what they keep in their mainboard, letting the drafter indicate what they're focusing on", then "build update #1 (picks being based on what's in the mainboard) into the live Github site and add instructions for how that works with the drafter". Not an experiment to keep or drop; this records what was built and what was measured.

**What it does.** The site already let a drafter click cards between main deck and sideboard during the draft; the engine read the whole pool. Now the site hands the engine the ids in the sideboard before each offer (`state.bench`), and `nextOffer` and `buildBundle` read the pool through `mainDeck(state)`: colors, threads and what they ask for, curve, removal and land counts, companions, copies of self-named cards, the worth of a bundle. Everything drafted still counts as seen, so a benched card is never offered again.

**Rules chosen** (Alex has not ruled on these; each is one line to change):
- A benched card counts for nothing, not for a little.
- A move shapes the next offer. The offer on the table is never dealt again, so benching is not a reroll.
- Any card in the sideboard counts as benched, however it got there: "Suggest a build" during a draft steers the same way as clicking.
- New picks land in the main deck unless the drafter says otherwise: under each card on offer a Main deck / Sideboard choice (Alex, 18 Dec 2026: "a button so I can scope which ones go to main and which ones go to sideboard when a pick is selected. That way I can send cards straight to sideboard without them being considered for the next offerings"; "the default \"take these 3\" should still send all to main"). A card sent straight to the sideboard never counts toward the next offer; the take button says how many are going there.

**The draft log** says what was benched as each offer was dealt, so a note can be replayed for the deck the player had: a pick ends `.b.<ids>`, and `~B.<ids>` before the `S` part is the same for the offer on the table. Old logs read as before. `tools/replay_note.mjs` and `tools/playtest.mjs log` read both.

**Checks.**
- With nothing benched, 192 offers over 16 drafts are the same card for card as the engine before the change.
- In a browser, the same seed twice, once moving four cards to the sideboard at pick 4: picks 1 to 4 are the same, the offer on the table does not change when cards move, pick 5 onward differs, and "Why these three?" opens with "4 of your cards were in the sideboard when this was dealt (...), so the offer was built for the other 8."
- Simulator, 120 drafts a drafter (a restart ended the 300-draft pair after forty minutes). `SIM_BENCH=1` makes every drafter move every card outside its pool's two main colors to the sideboard after each pick from the third on.

| Measure (power / synergy / loyal / random) | Nobody sideboards | Everyone benches off-color cards |
| --- | --- | --- |
| Cards in the sideboard at the end, per draft | 0 | 4.0 / 3.8 / 1.9 / 3.8 |
| From pick 4, nonland cards on offer castable in the pool's two main colors | 86.2 / 86.8 / 88.1 / 87.1% | 90.3 / 90.8 / 91.1 / 90.6% |
| Late cards offered in a third color | 5.3 / 4.9 / 3.0 / 4.5% | 0.4 / 0.3 / 0.3 / 0.3% |
| After a three-color card, offers with a card of its third color | 93.0 / 93.3 / 93.2 / 93.8% | 30.0 / 23.0 / 17.1 / 17.9% |
| Suggested decks of three colors | 10.8 / 6.7 / 0.0 / 6.7% | 0 |
| Viable decks | 93.3 / 99.2 / 97.5 / 97.5% | 95.8 / 97.5 / 100 / 99.2% |
| Deck cards with a gap whose needs the deck meets in full | 45.4 / 61.6 / 61.3 / 57.5% | 52.3 / 60.3 / 63.1 / 61.7% |
| Offers continuing the main thread | 86.2 / 84.8 / 85.8 / 85.8% | 82.7 / 85.3 / 87.9 / 84.3% |
| Drafts that failed | 0 | 0 |
| Guardrails | all 26 | 23; see below |

**Reading it.** Offers were already nine-tenths in the pool's two colors by pick 4, so benching off-color cards moves that by four points; what it switches off is the third color (late third-color cards 5% to under 1%, and the three-color seat of experiment 041 stops when the three-color card itself is benched). No draft failed and decks are as viable.

Three guardrails read as broken for the benching drafters, and two of them measure the very thing the drafter asked to stop: "a third color the pool holds three cards of is on offer" (those three cards are in the sideboard) and "offers continue the thread just started" (89.4 to 93.3%; the thread's card was benched the moment it was taken, being off-color). Both are counted against the whole pool; they should be counted against the main deck before they are used to judge a sideboarding drafter. The third, the most-offered card, read 10.8% (Golgari Guildmage) against a 10% limit at 120 drafts, where one draft is 0.8%; hybrid cards fit more pools once the pools are narrower. Worth a look at 300.

**Not measured.** Benching by theme (giving up on a build-around), which is the use Alex described. The simulated drafters have no notion of giving up on a card; the browser check above is the only evidence it works, and it works by construction: a benched card's needs start no thread.
