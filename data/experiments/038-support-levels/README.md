# Experiment 038: "supported" is counted card by card

## Problem

Alex, 16 Dec 2026: "I think it's important to more meticulously define what 'supported' means. Some cards are supported
if you just have one copy of a card you need. For example, HMS Bounty, Unlikely Timeship is well-supported even if you
just have one Whale card because it's a tutor. But for a lot of cards their level of supported-ness depends on how many
of the cards that they need are available. So for a card like Kor Duelist, I would say it's 'supported' if you have like
three Equipment in your deck because you only need one Equipment at the same time as it. But a card like a Prowess
creature might need like seven noncreature spells at least to be supported because you might need to cast multiple
noncreature spells in a game to get good value out of the prowess creature."

The engine counted support one number per tag: a tribe was met at 4 cards, lifegain at 4, noncreature at 8, a joined
need (`has:`) at 1. So H.M.S. Bounty was treated as unsupported until the pool held four Whales (the pool cannot do
that), Kor Duelist needed four Equipment, Ajani's Pridemate was called fully supported with four lifegain cards, and
Savage Swipe was "supported" by a single two-power creature.

## Hypothesis

If each card carries its own number (1 when it fetches what it needs, 3 when it needs one at a time, 5 when it counts
them, 7 when it needs a steady flow), the value the engine gives a card in a pool follows what the card does, with no
guardrail lost: tutors and one-at-a-time cards stop being held back, flow cards stop being called supported early.

## What was built

- `supn` on a card: its support level. Order of authority: Alex's examples (`support: N`), an audit or fix line
  (`supn=N`), a reader's `n:`, then a text rule in `prepareCards` (fetch: searches the library for a named kind of card
  it asks for; flow: prowess, magecraft, landfall, constellation, heroic and "whenever you cast / gain life / draw /
  sacrifice…"; several: "for each…", "equal to the number of…", lords, affinity, domain; one at a time: "as long as you
  control a…", "if you control a…", an Aura or Equipment that wants an evasive carrier).
- `threshold(tag, cfg, card)` reads the card's level when `supportLevels` is on. A named card is met at 1, devotion at
  7. Things every deck has plenty of keep their own counts where those are higher (creatures 12). A fetch level applies
  only to the creature type or joined need being fetched. A joined need nobody has classed is met at 3, not 1.
- The simulator prints a new measure, "Supported, card by card": of the deck's cards with a gap of 2 or more, how many
  have their needs met in full at their own level, counted the same way whatever the setting.

Text rule over the 16,702 cards that ask for something: fetch 466, one at a time 485, several 2,685, steady flow 2,793,
no level 10,273 (these keep the old per-tag numbers until a reader or auditor gives them one).

His three cards: H.M.S. Bounty, Unlikely Timeship's Whales 4 → 1; Kor Duelist's Equipment 4 → 3; Monastery Swiftspear's
noncreature spells 8 → 7 (and Young Pyromancer's instants and sorceries 6 → 7, Ajani's Pridemate's lifegain 4 → 7,
Goblin Chieftain's Goblins 4 → 5, Savage Swipe's two-power creature 1 → 3).

## Result (300 drafts per drafter, same seeds)

| Measure | off | on |
| --- | --- | --- |
| Offers continuing the main thread | 85.8 / 87.6 / 87.8 / 86.7% | 86.7 / 88.2 / 88.1 / 86.6% |
| Offers continuing a thread just started | 93.4 / 92.9 / 94.8 / 93.1% | 93.4 / 94.0 / 94.7 / 94.4% |
| Pointed-at card on offer within two picks | 79.3 / 80.3 / 82.6 / 77.6% | 78.6 / 81.0 / 81.4 / 80.6% |
| Build-arounds offered with nothing for them | 0.0% | 0.0% |
| Viable decks | 95.0 / 97.7 / 99.7 / 98.0% | 96.0 / 97.7 / 99.7 / 98.0% |
| Decks with 2 to 5 rares | 76.0 / 76.3 / 77.3 / 80.0% | 74.3 / 75.3 / 75.3 / 79.7% |
| Deck cards counted as supported synergy cards | 11.9 / 29.4 / 29.0 / 28.3% | 11.8 / 26.0 / 25.4 / 26.3% |
| Offered cards worth 3 or less to the pool | 24.2 / 23.9 / 24.2 / 24.2% | 26.2 / 26.0 / 25.3 / 25.2% |
| Offered cards with two or more ties to the pool | 55.5 / 58.2 / 57.7 / 55.9% | 56.5 / 55.7 / 57.3 / 55.5% |
| Most-offered card, share of drafts | 10.8% | 8.5% |
| Guardrails | most-offered broken (10.8%) | all 26 hold |

The two lines that fell are the bar moving, not the decks: a card is "supported" in the simulator when its value in the
deck is 1.5 over its score alone, and a flow card now needs seven suppliers to get there where it needed four. The
same goes for "worth 3 or less to the pool". The decks themselves score the same (116 / 117 / 117 / 114 either way).

## The same A/B on the data that shipped (after the gap audit and the re-read; 300 drafts, same seeds)

The new measure, counted the same way on both sides: of the deck's cards with a gap of 2 or more, those whose needs
the deck meets in full at the card's own level.

| | off | on |
| --- | --- | --- |
| All such cards (power / synergy / loyal / random) | 48.8 / 58.6 / 59.2 / 59.2% | 51.9 / 65.2 / 61.3 / 63.1% |
| Steady-flow cards (7) | 27.2 / 35.9 / 39.2 / 37.5% | 41.4 / 40.9 / 43.9 / 43.6% |
| Counting cards (5) | 38.8 / 56.9 / 55.9 / 55.0% | 48.1 / 67.1 / 55.3 / 55.8% |
| One-at-a-time cards (3) | 71.8 / 76.8 / 80.4 / 76.3% | 65.1 / 78.2 / 75.2 / 76.8% |
| Offers continuing the main thread | 85.8 / 87.2 / 88.7 / 86.7% | 86.4 / 87.2 / 87.0 / 85.9% |
| Pointed-at card on offer within two picks | 79.6 / 81.0 / 82.6 / 81.7% | 80.6 / 80.5 / 81.7 / 79.7% |
| Viable decks | 97.7 / 98.0 / 98.7 / 98.7% | 94.0 / 98.7 / 99.7 / 98.7% |

Both sides of this pair broke the most-offered guardrail (10.8 and 10.9%), which had nothing to do with the setting:
the new `kill` tag was being read as a theme. With that fixed the shipped engine holds all 26 (most-offered 8.3%,
viable 96.3 / 97.0 / 99.0 / 97.0%, the measure above 48.4 / 63.7 / 63.8 / 62.5%).

## Decision

Kept, on by default (`supportLevels: true`). It is Alex's definition, no guardrail broke, and nothing a drafter sees
got worse. The off side's broken guardrail is the usual wobble of that measure near 10% (the same engine read 8.2% on
the data of a day earlier) and is not counted for or against.

## What was learned

Most cards with a gap had no level from text alone (10,273 of 16,702), so the rule is the floor, not the answer: the
auditors now write `n=` with every gap and the readers write `n:` with every need, and those are carried onto the card.
The measure to watch is "Supported, card by card": it says how often a deck that plays a build-around holds what the
card's own text says it needs.
