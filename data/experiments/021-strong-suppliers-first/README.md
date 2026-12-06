# Experiment 021: strong suppliers first

**Problem.** Pooling the seven pairing audits so far (3,575 judged pairs): five tags hold half of every "weak" or "wrong"
verdict (`mill`, `discard`, `graveyard`, `sacrifice`, `tokens`), and the reason is nearly always the same: the supplier does
the thing once and small. "Mill two, once." "One loot." "One 1/1 token." "Surveil 1 occasionally." The tag is right, the
support is thin.

**Change.** Each supplier of those tags (and of `counters`) is classed by its text: *light* when it does the thing once and
small, heavy when it repeats (a trigger that is not its own entering, an activated ability, flashback and the like) or does
a lot at once (mill four or more, two or more tokens, discard three). 38% to 49% of each tag's suppliers are light.
`lightSupply: 0.4`: a light supplier gets 0.4 of the weight wherever the offers bring support for a want (the theme seat,
the lean toward what the pool is short of). It still counts as support once it is in the pool. The audit tool draws its
pairs with the same weight, since it shows what the engine would bring.

**Measure.** Among offered cards that feed a need the pool is short of, the share that are light. Outside the simulator:
the held-out half of the pairing audit, before and after.

## Result (300 drafts per drafter; `off-300.txt`, `on-with-020-300.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Light suppliers among cards that feed a hungry need | 19.9 / 21.1 / 22.7 / 21.0% | 14.8 / 14.6 / 16.1 / 14.7% |
| Askers per giver, for needs the pool is short of | 0.57 / 0.48 / 0.47 / 0.50 | 0.60 / 0.51 / 0.51 / 0.51 |
| Viable decks | 89.7 / 96.3 / 99.3 / 96.3% | 90.3 / 98.0 / 99.7 / 98.7% |
| What a just-taken card points at, on offer within two picks | 83.0 / 82.5 / 84.2 / 82.2% | 81.1 / 82.3 / 84.6 / 83.9% |
| Supported synergy cards in decks (synergy / loyal) | 19.6 / 19.8% | 19.3 / 19.4% |

**Kept.** A quarter fewer light suppliers among the support brought. The cost is small and expected: with the light ones
brought less often there are slightly fewer givers per asker. New guardrail: under 19% light.

**Not enough yet.** Two critics drafted graveyard pools with this on and still called the fill thin: until pick 8 one pool
was offered a single loot, a surveil 2 and a mill 2. In two colors the heavy fillers that have not been seen yet are few.
The weight can go lower, and light suppliers could count for less when the engine decides a card is "supported"; both are on
the backlog.
