# Tag health

25500 nonland cards. Sources = cards that satisfy a need for the tag (as the engine counts them). Payoffs = cards that need it.

## Needs with no source at all (the payoff can never be supported)

- `has:creature+duplicate`: needed by Mask of the Mimic; Echoing Return; Remembrance; Mirror Box (+2), no card in the pool satisfies it
- `has:instant|sorcery+duplicate`: needed by Frostpyre Arcanist; Pyromancer Ascension; Harness the Storm, no card in the pool satisfies it
- `has:permanent+duplicate`: needed by Chrome Replicator; Clarion Ultimatum, no card in the pool satisfies it
- `has:artifact+duplicate`: needed by Mishra, Artificer Prodigy, no card in the pool satisfies it
- `has:card+duplicate`: needed by Sphinx of the Chimes, no card in the pool satisfies it

## Needs with too few sources to draft around (under 15, or under 8 for a creature type)

- none

## Is-tags and roles the engine has no use for yet (find them a use, or drop them)

- `combat-trick` (1131 cards): nothing needs it and the engine doesn't group or count it
- `enters-ability` (1094 cards): nothing needs it and the engine doesn't group or count it
- `ward` (183 cards): nothing needs it and the engine doesn't group or count it
- `protection` (112 cards): nothing needs it and the engine doesn't group or count it
- `wincon` (6 cards): nothing needs it and the engine doesn't group or count it

## Very broad is-tags (over a quarter of the pool; fine as support, weak as a theme)

- `noncreature`: 10530 cards (41% of the pool)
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
- `devotion-any` × 1 (1 with a score gap waiting on it): Nykthos, Shrine to Nyx
- `ring` × 1 (1 with a score gap waiting on it): Aragorn, Company Leader
- `reach` × 1 (1 with a score gap waiting on it): Tadeas, Juniper Ascendant
- `flicker` × 1 (1 with a score gap waiting on it): Imperial Cosmographer
- `saga` × 1 (1 with a score gap waiting on it): Tom Bombadil
- `menace` × 1 (1 with a score gap waiting on it): Sonorous Howlbonder
- `legendary` × 1: Karn's Temporal Sundering
- `devotion` × 1: Gray Merchant of Asphodel

## Tags in the vocabulary that no card carries or needs

- `duplicate`

## All plain needs

| Need | Payoffs | With a gap | Sources | Sources by color (W / U / B / R / G) |
| --- | --- | --- | --- | --- |
| `mill` | 2121 | 2036 | 513 | 21 / 189 / 217 / 32 / 166 |
| `discard` | 1839 | 1758 | 928 | 78 / 375 / 219 / 350 / 67 |
| `creatures` | 1528 | 1479 | 15168 | 3844 / 3442 / 3598 / 3502 / 3808 |
| `tokens` | 1500 | 1488 | 2845 | 892 / 552 / 641 / 614 / 775 |
| `sac-outlet` | 1440 | 1375 | 543 | 58 / 45 / 343 / 110 / 85 |
| `graveyard` | 1115 | 1108 | 2136 | 222 / 782 / 614 / 484 / 391 |
| `graveyard-ability` | 1104 | 956 | 790 | 133 / 161 / 264 / 187 / 155 |
| `fixing` | 851 | 589 | 1140 | 116 / 130 / 176 / 304 / 503 |
| `ramp` | 803 | 439 | 1916 | 180 / 318 / 251 / 486 / 883 |
| `artifacts` | 772 | 769 | 3839 | 567 / 614 / 551 / 596 / 394 |
| `big-creatures` | 767 | 713 | 3685 | 666 / 718 / 995 / 1122 / 1204 |
| `spells` | 606 | 601 | 6027 | 1146 / 1520 / 1468 / 1470 / 1167 |
| `saboteur` | 545 | 522 | 668 | 97 / 231 / 223 / 141 / 143 |
| `death-trigger` | 532 | 532 | 723 | 164 / 91 / 243 / 137 / 161 |
| `evasion-granting` | 487 | 454 | 568 | 142 / 196 / 82 / 140 / 33 |
| `attackers` | 486 | 390 | 5844 | 1675 / 1026 / 1352 / 1646 / 1401 |
| `sacrifice-fodder` | 482 | 470 | 2612 | 838 / 467 / 644 / 491 / 627 |
| `etb` | 464 | 461 | 3338 | 856 / 788 / 806 / 609 / 830 |
| `death-payoff` | 456 | 454 | 229 | 43 / 12 / 157 / 41 / 45 |
| `counters` | 408 | 402 | 2846 | 734 / 467 / 610 / 475 / 1142 |
| `noncreature` | 320 | 305 | 10530 | 2065 / 2341 / 2174 / 2199 / 1911 |
| `landfall` | 286 | 282 | 302 | 12 / 41 / 14 / 33 / 255 |
| `proliferate` | 282 | 241 | 94 | 15 / 36 / 15 / 4 / 38 |
| `equipment` | 258 | 256 | 603 | 80 / 33 / 54 / 79 / 33 |
| `enchantments` | 248 | 246 | 2635 | 723 / 617 / 528 / 510 / 614 |
| `lifegain` | 239 | 237 | 1996 | 916 / 159 / 818 / 119 / 478 |
| `multicolor` | 226 | 206 | 4993 | 1856 / 1878 / 1867 / 1972 / 2122 |
| `tap-ability` | 219 | 203 | 1531 | 331 / 380 / 279 / 345 / 438 |
| `mana-sink` | 205 | 177 | 6997 | 1294 / 2082 / 1685 / 1606 / 1731 |
| `legendary` | 203 | 203 | 3896 | 1264 / 1193 / 1141 / 1207 / 1091 |
| `evasion` | 200 | 191 | 4877 | 1280 / 1537 / 1278 / 1049 / 858 |
| `buff` | 195 | 155 | 2540 | 919 / 226 / 295 / 494 / 764 |
| `cheat-into-play` | 169 | 85 | 112 | 13 / 23 / 11 / 35 / 58 |
| `blink` | 160 | 102 | 233 | 99 / 86 / 36 / 15 / 36 |
| `fliers` | 155 | 154 | 3052 | 1087 / 1195 / 760 / 523 / 199 |
| `burn` | 148 | 148 | 2344 | 235 / 153 / 278 / 1774 / 312 |
| `auras` | 142 | 142 | 682 | 190 / 139 / 113 / 117 / 183 |
| `extra-draw` | 141 | 140 | 3422 | 566 / 1572 / 755 / 600 / 602 |
| `poison` | 137 | 137 | 118 | 21 / 11 / 39 / 4 / 40 |
| `vehicles` | 135 | 135 | 199 | 32 / 39 / 27 / 32 / 14 |
| `second-spell` | 134 | 130 | 2421 | 479 / 547 / 512 / 579 / 493 |
| `card-draw` | 132 | 120 | 5159 | 839 / 2015 / 1176 / 1090 / 1151 |
| `five-color` | 128 | 110 | 599 | 34 / 51 / 87 / 191 / 174 |
| `top-manipulation` | 125 | 110 | 714 | 138 / 313 / 158 / 76 / 99 |
| `artifact-tokens` | 125 | 125 | 1030 | 217 / 214 / 228 / 302 / 212 |
| `reanimation` | 108 | 95 | 289 | 108 / 11 / 210 / 23 / 19 |
| `food` | 105 | 105 | 139 | 35 / 9 / 36 / 3 / 76 |
| `kill` | 101 | 95 | 3261 | 494 / 187 / 1099 / 1421 / 538 |
| `flash` | 98 | 73 | 3600 | 836 / 1175 / 647 / 740 / 613 |
| `drain` | 98 | 97 | 1354 | 134 / 110 / 539 / 784 / 68 |
| `heroic` | 93 | 93 | 1141 | 286 / 162 / 156 / 223 / 421 |
| `lands-in-graveyard` | 89 | 84 | 100 | 9 / 10 / 18 / 46 / 45 |
| `taps-own` | 81 | 71 | 630 | 169 / 143 / 84 / 88 / 115 |
| `graveyard-types` | 78 | 78 | 706 | 138 / 133 / 138 / 145 / 135 |
| `energy` | 78 | 78 | 133 | 29 / 40 / 8 / 40 / 24 |
| `attacks-alone` | 76 | 76 | 67 | 38 / 8 / 14 / 10 / 12 |
| `hand-size` | 72 | 69 | 534 | 44 / 304 / 103 / 116 / 61 |
| `planeswalkers` | 72 | 72 | 251 | 68 / 77 / 66 / 72 / 65 |
| `colorless-mana` | 71 | 70 | 188 | 9 / 32 / 20 / 21 / 49 |
| `high-toughness` | 70 | 69 | 2674 | 785 / 922 / 544 / 466 / 617 |
| `tapper` | 69 | 60 | 519 | 190 / 299 / 15 / 32 / 21 |
| `cast-from-graveyard` | 69 | 69 | 382 | 70 / 99 / 89 / 116 / 74 |
| `counter-giver` | 65 | 62 | 1051 | 380 / 146 / 133 / 107 / 489 |
| `treasure` | 58 | 53 | 305 | 24 / 39 / 77 / 167 / 47 |
| `ring` | 57 | 46 | 58 | 11 / 16 / 24 / 9 / 10 |
| `day-night` | 55 | 49 | 48 | 4 / 4 / 4 / 23 / 19 |
| `cast-from-exile` | 55 | 55 | 844 | 147 / 200 / 153 / 357 / 128 |
| `untap` | 54 | 36 | 135 | 39 / 59 / 2 / 18 / 33 |
| `opp-draw` | 53 | 32 | 226 | 44 / 108 / 65 / 36 / 26 |
| `opp-mill` | 52 | 51 | 226 | 3 / 161 / 79 / 5 / 6 |
| `morph` | 52 | 48 | 276 | 51 / 84 / 50 / 52 / 71 |
| `self-damage` | 51 | 18 | 374 | 16 / 28 / 25 / 227 / 141 |
| `recursion` | 49 | 47 | 1810 | 424 / 317 / 845 / 285 / 393 |
| `attack-trigger` | 49 | 47 | 1114 | 336 / 204 / 255 / 381 / 254 |
| `lessons` | 48 | 47 | 76 | 12 / 18 / 11 / 16 / 17 |
| `graveyard-exile` | 48 | 46 | 711 | 121 / 183 / 217 / 173 / 137 |
| `minus-counters` | 47 | 45 | 224 | 31 / 18 / 115 / 42 / 46 |
| `opp-discard` | 46 | 45 | 392 | 17 / 46 / 362 / 30 / 7 |
| `x-spells` | 44 | 44 | 454 | 68 / 120 / 82 / 130 / 133 |
| `cycling` | 42 | 42 | 314 | 68 / 81 / 65 / 69 / 64 |
| `big-tokens` | 40 | 38 | 376 | 89 / 65 / 46 / 110 / 155 |
| `mutate` | 35 | 21 | 38 | 9 / 13 / 12 / 8 / 13 |
| `plot` | 32 | 26 | 41 | 5 / 14 / 7 / 10 / 11 |
| `scry` | 31 | 30 | 382 | 100 / 172 / 42 / 54 / 42 |
| `activated-ability` | 30 | 30 | 3336 | 733 / 758 / 838 / 794 / 783 |
| `pays-life` | 30 | 18 | 520 | 49 / 41 / 420 / 47 / 47 |
| `venture` | 29 | 29 | 37 | 14 / 9 / 9 / 2 / 6 |
| `targets-opponent` | 28 | 27 | 6116 | 1150 / 1697 / 1728 / 1648 / 687 |
| `gold` | 27 | 27 | 3984 | 1772 / 1792 / 1725 / 1762 / 1710 |
| `snow` | 24 | 24 | 72 | 10 / 24 / 10 / 10 / 21 |
| `opp-exile` | 23 | 20 | 550 | 254 / 73 / 204 / 44 / 59 |
| `defender` | 23 | 22 | 225 | 50 / 71 / 22 / 24 / 39 |
| `colorless` | 23 | 23 | 2079 | 46 / 98 / 78 / 73 / 74 |
| `empty-hand` | 19 | 17 | 42 | 1 / 5 / 21 / 20 / 1 |
| `adventure` | 17 | 17 | 133 | 26 / 32 / 22 / 24 / 31 |
| `land-creatures` | 16 | 15 | 79 | 11 / 12 / 8 / 13 / 57 |
| `charge-counters` | 16 | 16 | 156 | 21 / 26 / 10 / 22 / 13 |
| `clues` | 16 | 13 | 141 | 40 / 68 / 26 / 15 / 32 |
| `time-counters` | 14 | 10 | 124 | 31 / 39 / 15 / 26 / 20 |
| `kicker` | 14 | 14 | 230 | 32 / 47 / 46 / 46 / 59 |
| `removal` | 12 | 10 | 4420 | 945 / 526 / 1363 / 1583 / 641 |
| `valiant-abilities` | 12 | 11 | 2124 | 597 / 381 / 228 / 358 / 478 |
| `dice` | 12 | 12 | 68 | 7 / 16 / 9 / 19 / 10 |
| `interaction` | 11 | 10 | 6170 | 1205 / 1484 / 1766 / 1854 / 711 |
| `lands` | 11 | 7 | 25500 | 5868 / 5730 / 5734 / 5659 / 5673 |
| `oil` | 10 | 9 | 47 | 3 / 13 / 4 / 17 / 10 |
| `modal` | 10 | 10 | 419 | 105 / 92 / 111 / 123 / 93 |
| `transform` | 9 | 8 | 438 | 102 / 90 / 100 / 95 / 103 |
| `steal` | 8 | 7 | 247 | 8 / 119 / 33 / 116 / 8 |
| `speed` | 8 | 8 | 38 | 11 / 5 / 13 / 12 / 3 |
| `bounce` | 7 | 7 | 339 | 18 / 323 / 21 / 11 / 11 |
| `explore` | 7 | 7 | 47 | 8 / 11 / 9 / 2 / 20 |
| `coin-flip` | 6 | 5 | 30 | 0 / 10 / 4 / 22 / 0 |
| `blood` | 5 | 3 | 36 | 3 / 1 / 18 / 17 / 2 |
| `connive` | 4 | 4 | 48 | 7 / 31 / 26 / 1 / 0 |
| `targeted-ability` | 4 | 4 | 6260 | 1541 / 1342 / 1372 / 1431 / 1119 |
| `haste` | 2 | 2 | 706 | 79 / 62 / 123 / 574 / 125 |
| `prepare` | 2 | 2 | 66 | 16 / 20 / 17 / 18 / 14 |
| `freeze` | 1 | 0 | 129 | 8 / 111 / 2 / 3 / 11 |
| `hexproof` | 1 | 1 | 111 | 23 / 46 / 13 / 8 / 53 |
| `learn` | 1 | 1 | 21 | 5 / 4 / 5 / 5 / 4 |
