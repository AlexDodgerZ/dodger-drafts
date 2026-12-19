# Experiment 043: late in the draft, a theme needs a stake in the deck

**Problem.** Alex, 18 Dec 2026: "I feel like tribal themes are getting offered quite often, and it's quite common that I'll have one or two small tribal subthemes and then get offered a few more tribal packages of different kinds, when I don't have many creatures with that type later on in the draft"; "In general I would like to see, later on the in the draft, slightly fewer new themes being suggested and more of a focus on existing themes". All six playtest critics of cycle 020 reported the same: a Squirrel bundle on the last pick from Cache Grab's rider, a Cat rider, a behold-a-Dragon rider, Fungus, Bats, Mercenary, Rogue and Ally bundles for decks with none.

**Where they came from.** Counted on 40 drafts before anything was changed: 110 of 720 late bundles (15.3%) were tribal for a type the deck held fewer than three creatures of. 78 of the 110 were not tribal packages at all. They were *woven* bundles: a card of the deck's main thread, paired with a second card through the first card's own creature type (it is a Rogue, so a card that asks for Rogues comes along), and a third card of that type. The link was weighted double for being narrow, whether or not the deck had anything to do with Rogues. About 25 more were tribe threads kept alive by one card that named the type in a rider.

**Hypothesis.** If the second synergy of a woven bundle has to be one the deck already has a stake in, and from pick 7 a creature type without a stake is never the link and never keeps a thread slot, then late tribal bundles for types the deck does not have will mostly stop, and the slots go to the deck's own themes.

**Measure.** New in `engine/sim.mjs`, "Themes by stage": for picks 1-6 and 7-12, the share of bundles that are tribal (one card asks for a creature type and another has or asks for it), the share that are tribal for a type the deck has fewer than three creatures of ("thin"), the share that open a theme the deck has no card for, and offers holding each. Watched: the main thread kept, threads just started, viable decks, how offered cards tie to the pool, the most-offered card.

**Risk.** Fewer links to choose from means the same few cards behind a popular link come round more often; early tribal decks get fewer of their second type.

**Change.** Setting `weaveStake: { from }`.
- A deck has a *stake* in a tag when it is one of the deck's side threads, a card in the deck asks for it, the deck has a payoff for it or two cards that supply it; for a creature type, two creatures of it early and three from pick `from` + 1.
- In a woven bundle a link with a stake weighs 4; without one, a creature type weighs 0.2 early and nothing late, any other tag 0.6 early and 0.1 late.
- When no link is left, the bundle is the card of the thread (two for the first woven bundle) beside cards that are good for the deck for their own reasons (worth 4 or more alone, not a build-around the deck cannot feed). "Why these three?" says so.
- From pick `from` + 1 a creature-type thread keeps its slot only if a card in the deck asks for the type, the deck has three of it, or the thread was started by the last pick.
- A link that fewer than eight cards could fill counts for proportionally less (three without the setting). Added after the first run: with the unstaked links gone, Civic Saber came round through "multicolored cards" in 10.2% of drafts and broke the most-offered guardrail.

Shipped beside it, not behind the setting: a creature type named only in a rider ("if it's a Cat, it gains first strike"; "if you control a Squirrel, also create a Food") starts no thread and is no link (`riders` in `prepareCards`, 73 cards).

**Result.** 300 drafts a drafter, same seeds, the cycle's data before the score panels; four figures are power / synergy / loyal / random.

| Measure | Off | On (`from: 6`) |
| --- | --- | --- |
| Late bundles that are tribal | 22.0 / 23.8 / 22.1 / 22.1% | 9.4 / 13.4 / 12.7 / 12.3% |
| Late bundles tribal for a type the deck has fewer than three of | 15.9 / 14.8 / 14.2 / 13.6% | 2.3 / 2.7 / 3.2 / 2.4% |
| Late offers holding one | 40.2 / 37.3 / 37.3 / 36.2% | 6.8 / 7.8 / 9.5 / 6.9% |
| Early bundles tribal for a type the deck has fewer than three of | 14.8 / 14.1 / 15.3 / 15.8% | 12.4 / 13.0 / 11.9 / 12.1% |
| Late bundles opening a theme the deck has no card for | 1.2 / 1.0 / 1.0 / 1.5% | 1.6 / 1.4 / 1.4 / 1.0% |
| Offers continuing the main thread (80%+) | 84.1 / 87.3 / 87.2 / 86.6% | 85.3 / 88.0 / 87.8 / 87.3% |
| Offers continuing a thread just started (90%+) | 94.1 / 93.0 / 93.3 / 92.4% | 92.4 / 92.8 / 93.6 / 92.8% |
| Offered cards tied to the pool two ways or more | 58.2 / 60.8 / 59.9 / 60.8% | 58.2 / 62.1 / 60.8 / 62.2% |
| Weak cards among offered cards | 26.1 / 26.0 / 25.4 / 24.9% | 24.8 / 24.1 / 24.0 / 23.5% |
| Deck cards with a gap whose needs the deck meets in full | 44.1 / 62.4 / 62.4 / 60.9% | 48.3 / 63.0 / 61.7 / 61.8% |
| Viable decks | 94.0 / 96.0 / 99.3 / 97.3% | 94.0 / 97.3 / 100.0 / 96.0% |
| Most-offered card (under 10% of drafts) | 8.3% | 10.2% (Civic Saber), then 8.7% in the next run of the same engine with experiment 044 |
| Guardrails | all 26 | 25 of 26, then all 26 |

**Decision.** Kept at `from: 6`, with the eight-card rule for narrow links. The thing Alex described went from two late offers in five to one in thirteen, nothing else moved by more than noise, and offered cards are no less tied to the deck. On the final data (after the score panels and the eight-card rule) the same setting ran with all 26 guardrails and the most-offered card at 9.1%; with experiment 044 on top, see the cycle report.

**What was learned.** "New themes late" was already rare by the engine's own count (about 1% of late bundles): what he was seeing were not new themes by plan but a side effect of how a second synergy was chosen for a bundle about something else. Measure by stage and by code path before turning a weight. And the tribal packages he named were innocent: late packages were already limited to themes the deck is in.

**To turn it off.** `weaveStake: null`.
