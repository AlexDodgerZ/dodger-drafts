# Tag health

25499 nonland cards. Sources = cards that satisfy a need for the tag (as the engine counts them). Payoffs = cards that need it.

## Needs with no source at all (the payoff can never be supported)

- `has:creature+duplicate`: needed by Mask of the Mimic; Echoing Return; Remembrance; Mirror Box (+2), no card in the pool satisfies it
- `has:instant|sorcery+duplicate`: needed by Frostpyre Arcanist; Pyromancer Ascension; Harness the Storm, no card in the pool satisfies it
- `has:permanent+duplicate`: needed by Chrome Replicator; Clarion Ultimatum, no card in the pool satisfies it
- `has:artifact+duplicate`: needed by Mishra, Artificer Prodigy, no card in the pool satisfies it
- `has:card+duplicate`: needed by Sphinx of the Chimes, no card in the pool satisfies it

## Needs with too few sources to draft around (under 15, or under 8 for a creature type)

- none

## Is-tags and roles the engine has no use for yet (find them a use, or drop them)

- `enters-ability` (1151 cards): nothing needs it and the engine doesn't group or count it
- `combat-trick` (1131 cards): nothing needs it and the engine doesn't group or count it
- `ward` (183 cards): nothing needs it and the engine doesn't group or count it
- `protection` (112 cards): nothing needs it and the engine doesn't group or count it
- `wincon` (6 cards): nothing needs it and the engine doesn't group or count it

## Very broad is-tags (over a quarter of the pool; fine as support, weak as a theme)

- `noncreature`: 10572 cards (41% of the pool)
- `mana-sink`: 6997 cards (27% of the pool)

## Very small is-tags (under 10 cards)

- none

## Possible duplicate tags

- none

## Annotator proposals not in the vocabulary (count, samples)

- `exile` × 4 (1 with a score gap waiting on it): Hero of Bretagard; Stonebinder's Familiar; The War Doctor; Warden of the Beyond
- `vanilla` × 2: Jasmine Boreal of the Seven; Ruxa, Patient Professor
- `mutate` × 2: Porcuparrot; Zagoth Mamba
- `swamps` × 2: Cabal Coffers; Nightmare Lash
- `level-up` × 2: Champion's Drake; Lord of Shatterskull Pass
- `flashback` × 2: Quiet Speculation; Phantom Carriage
- `cast-elsewhere` × 2 (1 with a score gap waiting on it): Poxwalkers; Memory Worm
- `land-type` × 2: Staff of Titania; Lay Down Arms
- `suspend` × 1: All of History, All at Once
- `own-exile` × 1: Cosmogoyf
- `land-sacrifice` × 1: Scouring Swarm
- `activated-abilities` × 1: Illusionist's Bracers
- `flyers` × 1: Favorable Winds
- `gift` × 1: Jolly Gerbils
- `anthem` × 1: Troubling Tribbles
- `cascade` × 1: The First Doctor
- `basic-lands` × 1: Tempest Djinn
- `base-2-2` × 1: Duskana, the Rage Mother
- `faerie` × 1: Spellstutter Sprite
- `ascend` × 1: Twilight Prophet
- `proliferate` × 1: Venser, Corpse Puppet
- `combat-keywords` × 1: Path of Mettle // Metzali, Tower of Triumph
- `defenders` × 1: Assault Formation
- `pay-life` × 1: Font of Agonies
- `madness` × 1: Anje Falkenrath
- `attack-triggers` × 1: Firebender Ascension
- `island-count` × 1: Vedalken Shackles
- `discover` × 1: Curator of Sun's Creation
- `lesson` × 1: Gran-Gran
- `tapper` × 1: Hylda of the Icy Crown
- `processor` × 1: Wasteland Strangler
- `haste` × 1: Pick Up the Pace
- `expensive-spells` × 1: Tanufel Rimespeaker
- `empty-hand` × 1: Lupine Prototype
- `backup` × 1: Mirror-Shield Hoplite
- `ingest` × 1 (1 with a score gap waiting on it): Murk Strider
- `power-up` × 1 (1 with a score gap waiting on it): Advancing the Spirit
- `toughness` × 1 (1 with a score gap waiting on it): Ancient Lumberknot
- `exhaust` × 1 (1 with a score gap waiting on it): Afterburner Expert
- `ring` × 1 (1 with a score gap waiting on it): Aragorn, Company Leader
- `reach` × 1 (1 with a score gap waiting on it): Tadeas, Juniper Ascendant
- `flicker` × 1 (1 with a score gap waiting on it): Imperial Cosmographer
- `saga` × 1 (1 with a score gap waiting on it): Tom Bombadil
- `menace` × 1 (1 with a score gap waiting on it): Sonorous Howlbonder
- `legendary` × 1: Karn's Temporal Sundering
- `devotion` × 1: Gray Merchant of Asphodel

## Tags in the vocabulary that no card carries or needs

- `duplicate`
- `devotion-any`

## All plain needs

| Need | Payoffs | With a gap | Sources | Sources by color (W / U / B / R / G) |
| --- | --- | --- | --- | --- |
| `mill` | 2124 | 2044 | 751 | 50 / 294 / 316 / 44 / 199 |
| `discard` | 1846 | 1769 | 930 | 79 / 376 / 220 / 350 / 67 |
| `sac-outlet` | 1557 | 1494 | 544 | 58 / 45 / 343 / 110 / 86 |
| `tokens` | 1553 | 1540 | 2845 | 892 / 552 / 641 / 614 / 775 |
| `creatures` | 1522 | 1475 | 15168 | 3844 / 3442 / 3598 / 3502 / 3808 |
| `big-creatures` | 1327 | 1220 | 3685 | 666 / 718 / 995 / 1122 / 1204 |
| `graveyard` | 1138 | 1130 | 2136 | 222 / 782 / 614 / 484 / 391 |
| `graveyard-ability` | 1072 | 935 | 790 | 133 / 161 / 264 / 187 / 155 |
| `fixing` | 897 | 639 | 1141 | 116 / 131 / 176 / 304 / 503 |
| `ramp` | 797 | 481 | 1917 | 181 / 318 / 251 / 486 / 883 |
| `artifacts` | 765 | 762 | 3839 | 567 / 614 / 551 / 596 / 394 |
| `saboteur` | 619 | 568 | 668 | 97 / 231 / 223 / 141 / 143 |
| `spells` | 605 | 600 | 6026 | 1145 / 1520 / 1468 / 1470 / 1167 |
| `attackers` | 569 | 470 | 5844 | 1675 / 1026 / 1352 / 1646 / 1401 |
| `sacrifice-fodder` | 543 | 534 | 2728 | 847 / 480 / 658 / 576 / 637 |
| `death-trigger` | 530 | 530 | 747 | 178 / 104 / 244 / 137 / 161 |
| `evasion-granting` | 490 | 458 | 652 | 152 / 202 / 84 / 164 / 92 |
| `etb` | 466 | 463 | 3352 | 864 / 788 / 807 / 614 / 833 |
| `death-payoff` | 457 | 454 | 229 | 43 / 12 / 157 / 41 / 45 |
| `counters` | 412 | 406 | 2846 | 734 / 467 / 610 / 475 / 1142 |
| `proliferate` | 347 | 307 | 94 | 15 / 36 / 15 / 4 / 38 |
| `noncreature` | 320 | 305 | 10572 | 2077 / 2350 / 2183 / 2206 / 1922 |
| `landfall` | 287 | 283 | 302 | 12 / 41 / 14 / 33 / 255 |
| `equipment` | 279 | 272 | 603 | 80 / 33 / 54 / 79 / 33 |
| `enchantments` | 250 | 249 | 2635 | 723 / 617 / 528 / 510 / 614 |
| `buff` | 248 | 208 | 2597 | 938 / 228 / 306 / 503 / 788 |
| `lifegain` | 240 | 238 | 1996 | 916 / 159 / 818 / 119 / 478 |
| `auras` | 226 | 186 | 682 | 190 / 139 / 113 / 117 / 183 |
| `tap-ability` | 222 | 205 | 1531 | 331 / 380 / 279 / 345 / 438 |
| `mana-sink` | 210 | 183 | 6997 | 1294 / 2082 / 1685 / 1606 / 1731 |
| `legendary` | 202 | 202 | 3896 | 1264 / 1193 / 1141 / 1207 / 1091 |
| `evasion` | 199 | 191 | 4877 | 1280 / 1537 / 1278 / 1049 / 858 |
| `multicolor` | 180 | 161 | 4994 | 1856 / 1879 / 1867 / 1972 / 2122 |
| `blink` | 180 | 136 | 233 | 99 / 86 / 36 / 15 / 36 |
| `cheat-into-play` | 171 | 133 | 109 | 13 / 23 / 11 / 35 / 55 |
| `burn` | 164 | 164 | 2343 | 235 / 153 / 278 / 1774 / 312 |
| `fliers` | 157 | 157 | 3052 | 1087 / 1195 / 760 / 523 / 199 |
| `kill` | 145 | 129 | 3013 | 426 / 179 / 1082 / 1342 / 423 |
| `vehicles` | 144 | 143 | 199 | 32 / 39 / 27 / 32 / 14 |
| `second-spell` | 142 | 137 | 2471 | 488 / 561 / 516 / 596 / 503 |
| `extra-draw` | 141 | 140 | 3422 | 566 / 1572 / 755 / 600 / 602 |
| `artifact-tokens` | 140 | 139 | 1030 | 217 / 214 / 228 / 302 / 212 |
| `poison` | 137 | 137 | 118 | 21 / 11 / 39 / 4 / 40 |
| `card-draw` | 133 | 122 | 5159 | 839 / 2015 / 1176 / 1090 / 1151 |
| `five-color` | 128 | 111 | 620 | 36 / 53 / 87 / 193 / 194 |
| `top-manipulation` | 125 | 114 | 714 | 138 / 313 / 158 / 76 / 99 |
| `reanimation` | 115 | 101 | 289 | 108 / 11 / 210 / 23 / 19 |
| `food` | 106 | 106 | 161 | 38 / 9 / 40 / 4 / 79 |
| `flash` | 100 | 81 | 3604 | 836 / 1177 / 648 / 741 / 613 |
| `drain` | 99 | 98 | 1354 | 134 / 110 / 539 / 784 / 68 |
| `heroic` | 93 | 93 | 1146 | 287 / 163 / 156 / 224 / 423 |
| `counter-giver` | 93 | 89 | 1076 | 387 / 147 / 137 / 115 / 496 |
| `lands-in-graveyard` | 90 | 85 | 100 | 9 / 10 / 18 / 46 / 45 |
| `taps-own` | 88 | 81 | 639 | 176 / 143 / 84 / 92 / 115 |
| `energy` | 80 | 80 | 133 | 29 / 40 / 8 / 40 / 24 |
| `graveyard-types` | 78 | 78 | 740 | 147 / 138 / 142 / 155 / 142 |
| `attacks-alone` | 76 | 76 | 67 | 38 / 8 / 14 / 10 / 12 |
| `hand-size` | 72 | 69 | 534 | 44 / 304 / 103 / 116 / 61 |
| `planeswalkers` | 72 | 72 | 251 | 68 / 77 / 66 / 72 / 65 |
| `colorless-mana` | 71 | 70 | 188 | 9 / 32 / 20 / 21 / 49 |
| `high-toughness` | 70 | 69 | 2674 | 785 / 922 / 544 / 466 / 617 |
| `tapper` | 69 | 59 | 519 | 190 / 299 / 15 / 32 / 21 |
| `treasure` | 60 | 55 | 305 | 24 / 39 / 77 / 167 / 47 |
| `day-night` | 57 | 50 | 48 | 4 / 4 / 4 / 23 / 19 |
| `ring` | 57 | 45 | 58 | 11 / 16 / 24 / 9 / 10 |
| `opp-mill` | 54 | 53 | 226 | 3 / 161 / 79 / 5 / 6 |
| `untap` | 54 | 40 | 135 | 39 / 59 / 2 / 18 / 33 |
| `opp-draw` | 53 | 32 | 226 | 44 / 108 / 65 / 36 / 26 |
| `morph` | 53 | 49 | 276 | 51 / 84 / 50 / 52 / 71 |
| `self-damage` | 53 | 23 | 374 | 16 / 28 / 25 / 227 / 141 |
| `minus-counters` | 49 | 48 | 224 | 31 / 18 / 115 / 42 / 46 |
| `recursion` | 49 | 47 | 1810 | 424 / 317 / 845 / 285 / 393 |
| `attack-trigger` | 49 | 47 | 1114 | 336 / 204 / 255 / 381 / 254 |
| `lessons` | 48 | 47 | 76 | 12 / 18 / 11 / 16 / 17 |
| `graveyard-exile` | 48 | 46 | 711 | 121 / 183 / 217 / 173 / 137 |
| `opp-discard` | 46 | 45 | 392 | 17 / 46 / 362 / 30 / 7 |
| `x-spells` | 44 | 44 | 454 | 68 / 120 / 82 / 130 / 133 |
| `cycling` | 42 | 42 | 314 | 68 / 81 / 65 / 69 / 64 |
| `cast-from-graveyard` | 39 | 39 | 382 | 70 / 99 / 89 / 116 / 74 |
| `big-tokens` | 39 | 37 | 376 | 89 / 65 / 46 / 110 / 155 |
| `mutate` | 35 | 35 | 38 | 9 / 13 / 12 / 8 / 13 |
| `plot` | 32 | 25 | 41 | 5 / 14 / 7 / 10 / 11 |
| `pays-life` | 31 | 21 | 520 | 49 / 41 / 420 / 47 / 47 |
| `scry` | 31 | 30 | 382 | 100 / 172 / 42 / 54 / 42 |
| `activated-ability` | 30 | 30 | 3363 | 743 / 761 / 843 / 799 / 788 |
| `venture` | 29 | 29 | 37 | 14 / 9 / 9 / 2 / 6 |
| `targets-opponent` | 28 | 26 | 6115 | 1150 / 1697 / 1728 / 1648 / 687 |
| `gold` | 27 | 27 | 3984 | 1772 / 1792 / 1725 / 1762 / 1710 |
| `cast-from-exile` | 25 | 25 | 844 | 147 / 200 / 153 / 357 / 128 |
| `snow` | 24 | 24 | 72 | 10 / 24 / 10 / 10 / 21 |
| `defender` | 23 | 22 | 225 | 50 / 71 / 22 / 24 / 39 |
| `colorless` | 23 | 23 | 2098 | 49 / 102 / 80 / 77 / 80 |
| `opp-exile` | 22 | 19 | 550 | 254 / 73 / 204 / 44 / 59 |
| `empty-hand` | 19 | 17 | 42 | 1 / 5 / 21 / 20 / 1 |
| `time-counters` | 18 | 14 | 124 | 31 / 39 / 15 / 26 / 20 |
| `adventure` | 18 | 18 | 133 | 26 / 32 / 22 / 24 / 31 |
| `charge-counters` | 17 | 17 | 156 | 21 / 26 / 10 / 22 / 13 |
| `land-creatures` | 16 | 15 | 79 | 11 / 12 / 8 / 13 / 57 |
| `clues` | 16 | 13 | 141 | 40 / 68 / 26 / 15 / 32 |
| `kicker` | 14 | 14 | 230 | 32 / 47 / 46 / 46 / 59 |
| `removal` | 13 | 11 | 4419 | 945 / 526 / 1363 / 1583 / 641 |
| `valiant-abilities` | 12 | 11 | 2124 | 597 / 381 / 228 / 358 / 478 |
| `dice` | 12 | 12 | 68 | 7 / 16 / 9 / 19 / 10 |
| `lands` | 11 | 7 | 25499 | 5867 / 5730 / 5734 / 5659 / 5673 |
| `interaction` | 10 | 9 | 6169 | 1205 / 1484 / 1766 / 1854 / 711 |
| `oil` | 10 | 9 | 47 | 3 / 13 / 4 / 17 / 10 |
| `modal` | 10 | 10 | 419 | 105 / 92 / 111 / 123 / 93 |
| `transform` | 9 | 8 | 438 | 102 / 90 / 100 / 95 / 103 |
| `steal` | 8 | 7 | 247 | 8 / 119 / 33 / 116 / 8 |
| `bounce` | 8 | 8 | 339 | 18 / 323 / 21 / 11 / 11 |
| `speed` | 8 | 8 | 38 | 11 / 5 / 13 / 12 / 3 |
| `creature-types` | 7 | 7 | 9886 | 2835 / 2388 / 2450 / 2439 / 2396 |
| `explore` | 7 | 7 | 47 | 8 / 11 / 9 / 2 / 20 |
| `coin-flip` | 6 | 5 | 30 | 0 / 10 / 4 / 22 / 0 |
| `blood` | 5 | 3 | 36 | 3 / 1 / 18 / 17 / 2 |
| `connive` | 4 | 4 | 48 | 7 / 31 / 26 / 1 / 0 |
| `targeted-ability` | 4 | 4 | 6260 | 1541 / 1342 / 1372 / 1431 / 1119 |
| `haste` | 2 | 2 | 773 | 85 / 71 / 153 / 596 / 133 |
| `prepare` | 2 | 2 | 66 | 16 / 20 / 17 / 18 / 14 |
| `freeze` | 1 | 0 | 129 | 8 / 111 / 2 / 3 / 11 |
| `hexproof` | 1 | 1 | 111 | 23 / 46 / 13 / 8 / 53 |
| `learn` | 1 | 1 | 21 | 5 / 4 / 5 / 5 / 4 |
