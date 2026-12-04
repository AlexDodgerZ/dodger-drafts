# Experiment 010: what a card points at comes sooner rather than later

**Principle (Alex, 4 Dec 2026).** "The players read the text and if they see a card that mentions Dragons they're going to want to
see at least one Dragon sooner rather than later. Even if [the card] is fine on its own, if there's a difference in unsupported and
supported score that usually means the player is gonna be looking for at least one thing that supports the card. The difference is
supposed to represent the degree of importance."

**Where things stood.** A card with a gap between its scores started a thread (a whole bundle on its theme) and never came alone.
A card that was fine alone but pointed at something got nothing, unless it named a creature type. After the needs reading pass
(`data/needs/read.txt`, 28,148 cards read) about half the pool carries at least one want, so this is most cards a player takes.

**Measure (new in the sim).** For every card just taken that points at something the pool has nothing else for: is a card that
supplies it on offer within the next two picks?

**Change.** Three settings.
- `wantNod`: for up to two such wants from the last two picks, an ordinary bundle of the next offer carries one card that supplies
  it, in place of a filler card, when one exists in that bundle's colors and they overlap the colors of the card that asked. Not a
  bundle about the theme: one card, a nod. A want is nodded at once.
- `strongNeeds`: a card a reader says is clearly worse without something is treated like a card with a gap: it is not offered alone.
- `specificFirst`: a card that asks for a creature type, a named card or an exact property counts as alone until that is met. A
  broad need being met no longer covers for it (critic C01: a Shrine payoff showed as 63% supported because the pool had spells,
  came with no Shrine, and no Shrine followed).

## Result (100 drafts per drafter, same seeds, `ab-100.txt`; an 80-draft scratch run agrees)

| Measure | Before | After |
| --- | --- | --- |
| What a card points at, on offer within two picks | 53-58% | 83-86% |
| Offers continuing the pool's main thread | 86-89% | 86-89% |
| New build-arounds offered with nothing for them | 0% | 0% |
| Viable decks (power / synergy / loyal / random) | 97 / 100 / 100 / 99% | 94 / 100 / 100 / 99% |
| Deck score | 118.8-122.4 | 119.1-122.2 |
| Most-offered card | 8.8% of drafts | 10.0% |

**Kept.** The cost to watch is variety: the same suppliers answer many wants, and the most-offered card touched the 10% limit in
both runs. A nod now leans away from cards that supply many things and from changelings; the cycle's final run says whether that
was enough.

**The size of the gap** already sets how much a theme matters: a thread's weight grows with it (experiment 007). A want with no gap
gets the nod and nothing more.
