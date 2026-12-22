# Pairing audit cycle-023b

1 auditors. Per pair (a pair several auditors judged counts once):

- all cards: **37.5% yes, 62.5% weak, 0.0% no (8 pairs on 170 cards; 0 cards with a want called wrong)**
- the half read in detail below: 50.0% yes, 50.0% weak, 0.0% no (6 pairs on 85 cards; 0 cards with a want called wrong)
- the held-out half (numbers only; the measure of change): 0.0% yes, 100.0% weak, 0.0% no (2 pairs on 85 cards; 0 cards with a want called wrong)

## Held-out cards, before and after

The same cards in cycle-023 and cycle-023b, with what the engine brought for them each time. 357 of 359 held-out pairs are the same in both and keep their earlier verdict.

- before (cycle-023): 71.3% yes, 22.8% weak, 5.8% no (359 pairs on 85 cards; 4 cards with a want called wrong)
- after (cycle-023b): 70.8% yes, 23.4% weak, 5.8% no (359 pairs on 85 cards; 0 cards with a want called wrong)

Pairs two or more auditors judged: 78, same verdict on 65 (83%).

## By tag, read half (worst first)

tag | pairs | yes | weak | no
--- | --- | --- | --- | ---
reanimation | 2 | 0% | 50% | 50%
lifegain | 2 | 0% | 100% | 0%
cast-from-exile | 2 | 0% | 0% | 100%
plot | 2 | 0% | 50% | 50%
mana-sink | 6 | 33% | 17% | 50%
sacrifice-fodder | 6 | 33% | 50% | 17%
tokens | 14 | 43% | 50% | 7%
attackers | 6 | 50% | 50% | 0%
fliers | 6 | 50% | 33% | 17%
noncreature | 4 | 50% | 25% | 25%
etb | 6 | 50% | 50% | 0%
food | 4 | 50% | 50% | 0%
graveyard-types | 2 | 50% | 50% | 0%
taps-own | 2 | 50% | 50% | 0%
drain | 2 | 50% | 50% | 0%
targets-opponent | 2 | 50% | 50% | 0%
buff | 2 | 50% | 50% | 0%
five-color | 4 | 50% | 50% | 0%
proliferate | 2 | 50% | 50% | 0%
graveyard | 14 | 57% | 43% | 0%
discard | 12 | 58% | 25% | 17%
fixing | 10 | 60% | 40% | 0%
sac-outlet | 8 | 63% | 13% | 25%
counters | 6 | 67% | 33% | 0%
tribe-* | 14 | 71% | 29% | 0%
has:* | 46 | 72% | 15% | 13%
colorless-mana | 4 | 75% | 25% | 0%
treasure | 4 | 75% | 25% | 0%
recursion | 4 | 75% | 25% | 0%
mill | 16 | 81% | 19% | 0%
graveyard-ability | 12 | 83% | 0% | 17%
evasion-granting | 6 | 83% | 0% | 17%
tap-ability | 8 | 88% | 0% | 13%
artifacts | 16 | 88% | 13% | 0%
graveyard-exile | 8 | 100% | 0% | 0%
adventure | 4 | 100% | 0% | 0%
spells | 2 | 100% | 0% | 0%
death-trigger | 14 | 100% | 0% | 0%
evasion | 4 | 100% | 0% | 0%
artifact-tokens | 2 | 100% | 0% | 0%
vehicles | 6 | 100% | 0% | 0%
death-payoff | 8 | 100% | 0% | 0%
auras | 2 | 100% | 0% | 0%
enchantments | 4 | 100% | 0% | 0%
equipment | 4 | 100% | 0% | 0%
modal | 2 | 100% | 0% | 0%
energy | 2 | 100% | 0% | 0%
poison | 6 | 100% | 0% | 0%
opp-discard | 2 | 100% | 0% | 0%
morph | 2 | 100% | 0% | 0%
saboteur | 2 | 100% | 0% | 0%
day-night | 2 | 100% | 0% | 0%
cycling | 2 | 100% | 0% | 0%

## Pairs an auditor said no to (read half)

- `reanimation`: **Living History** with **Alesha, Who Smiles at Death** — A1 N: her return resolves after the attack check, so no card had left yet / A2 W: Her return happens on the attack, too late for this enchantment's check that turn / A3 N: return happens after attacking, too late for the attack trigger's graveyard check
- `mana-sink`: **White Lotus Tile** with **Boros Keyrune** — A1 N: another mana source, not somewhere to spend a lot
- `mana-sink`: **Roughshod Duo** with **First Day of Class** — A1 N: cheap one-shot spell, no place to spend four mana
- `noncreature`: **Raiding Schemes** with **Cultist's Staff** — A1 N: colorless, so no creature shares a color to conspire
- `graveyard-ability`: **Autumnal Gloom // Ancient of the Equinox** with **Genju of the Cedars** — A1 N: returns only if it was already on a Forest; milled, it does nothing
- `fliers`: **Moonblade Shinobi** with **Gilded Drake** — A1 N: goes to the opponent or is sacrificed, so it cannot attack
- `evasion-granting`: **Moonblade Shinobi** with **Venser, Corpse Puppet** — A1 N: only artifact creatures, and only when you proliferate
- `has:creature+evasion+mv<=2`: **Moonblade Shinobi** with **Fog Bank** — A1 N: has defender and cannot attack
- `has:mount`: **Interface Ace** with **Impostor of the Sixth Pride** — A1 N: a Mount by type only; it has no saddle to tap for
- `sacrifice-fodder`: **Barrage of Expendables** with **Shrapnel Slinger** — A1 N: sacrifices creatures itself instead of supplying them
- `cast-from-exile`: **Evelyn, the Covetous** with **Kellan Joins Up** — A1 N: plots its own card; no reward for casting from exile
- `cast-from-exile`: **Evelyn, the Covetous** with **Flame On!** — A1 N: rebounds itself; no reward for casting from exile
- `plot`: **Visage Bandit** with **Lock and Load** — A2 N: Shares the keyword, but nothing here rewards other plot cards
- `graveyard-ability`: **Thrór's Map** with **Critical Hit** — A2 N: Returns only on a natural 20, which nothing here rolls
- `has:artifact+activated-ability`: **Crackdown Construct** with **Gravestone Strider** — A2 N: Mana ability is excluded; the other works from the graveyard, not the battlefield
- `tap-ability`: **Crackdown Construct** with **Millikin** — A2 N: Its only ability is a mana ability, which is excluded
- `discard`: **Back on Track** with **Bloodvial Purveyor** — A2 N: The opponent gets the Blood tokens, not me
- `mana-sink`: **Hydraulic Helper** with **Ingenious Mastery** — A2 N: A nonartifact spell, which this mana cannot cast
- `has:creature+fliers`: **Raphael's Technique** with **Kargan Dragonlord** — A2 N: Flies only after four levels, which returning it loses
- `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`: **Voidwing Hybrid** with **Boggart Mischief** — A3 N: the counter is a drawback on your own creature
- `has:creature+etb`: **Lagrella, the Magpie** with **Scythe Tiger** — A3 N: shroud stops the targeting, and entering is a drawback
- `discard`: **Soulflayer** with **"Zekes, Acid Rock Fan"** — A3 N: needs sea monsters cast with emerge to discard anything
- `tokens`: **Luminous Broodmoth** with **Repel Intruders** — A3 N: dead tokens cannot return to the battlefield
- `sac-outlet`: **Spine of Ish Sah** with **Edgar, Ancient Bloodlord** — A3 N: sacrifices creatures or planeswalkers, not a noncreature artifact
- `sac-outlet`: **Spine of Ish Sah** with **Rescue from the Underworld** — A3 N: sacrifices only a creature, never this artifact

## Wants an auditor called wrong (read half)


## What auditors say is missing (read half)

- **Darkblade Agent** (has has:card+surveil): A1: ways to make it unblockable or give it evasion
- **Water Whip** (has tokens, artifacts): A1: cheap creatures to tap for the waterbend cost
