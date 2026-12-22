# Tag health

25505 nonland cards. Sources = cards that satisfy a need for the tag (as the engine counts them). Payoffs = cards that need it.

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
- `enters-ability` (871 cards): nothing needs it and the engine doesn't group or count it
- `ward` (183 cards): nothing needs it and the engine doesn't group or count it
- `protection` (112 cards): nothing needs it and the engine doesn't group or count it
- `wincon` (6 cards): nothing needs it and the engine doesn't group or count it

## Very broad is-tags (over a quarter of the pool; fine as support, weak as a theme)

- `noncreature`: 10334 cards (41% of the pool)
- `mana-sink`: 6893 cards (27% of the pool)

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
| `mill` | 2120 | 2035 | 500 | 21 / 189 / 210 / 31 / 159 |
| `discard` | 1842 | 1761 | 917 | 78 / 375 / 211 / 350 / 61 |
| `creatures` | 1532 | 1483 | 15171 | 3846 / 3443 / 3599 / 3502 / 3808 |
| `tokens` | 1416 | 1408 | 2845 | 892 / 552 / 641 / 614 / 775 |
| `sac-outlet` | 1351 | 1316 | 468 | 55 / 25 / 315 / 94 / 68 |
| `graveyard` | 1115 | 1108 | 1652 | 127 / 663 / 520 / 388 / 260 |
| `graveyard-ability` | 1104 | 955 | 781 | 130 / 160 / 261 / 186 / 153 |
| `fixing` | 851 | 587 | 1140 | 116 / 130 / 176 / 304 / 503 |
| `artifacts` | 785 | 782 | 3793 | 550 / 609 / 534 / 593 / 384 |
| `ramp` | 767 | 416 | 1916 | 180 / 318 / 251 / 486 / 883 |
| `big-creatures` | 671 | 664 | 3686 | 666 / 718 / 996 / 1122 / 1204 |
| `spells` | 606 | 601 | 6028 | 1146 / 1520 / 1468 / 1471 / 1167 |
| `saboteur` | 545 | 522 | 548 | 74 / 211 / 186 / 133 / 108 |
| `death-trigger` | 515 | 515 | 630 | 143 / 87 / 218 / 116 / 135 |
| `counters` | 491 | 487 | 2847 | 735 / 467 / 610 / 475 / 1142 |
| `etb` | 462 | 458 | 3338 | 856 / 788 / 806 / 609 / 830 |
| `death-payoff` | 456 | 454 | 229 | 43 / 12 / 157 / 41 / 45 |
| `sacrifice-fodder` | 425 | 422 | 2599 | 836 / 466 / 643 / 485 / 624 |
| `evasion-granting` | 377 | 367 | 563 | 141 / 195 / 80 / 138 / 33 |
| `attackers` | 355 | 285 | 5844 | 1675 / 1026 / 1352 / 1646 / 1401 |
| `noncreature` | 329 | 299 | 10334 | 2024 / 2288 / 2136 / 2159 / 1865 |
| `landfall` | 285 | 281 | 302 | 12 / 41 / 14 / 33 / 255 |
| `equipment` | 254 | 252 | 603 | 80 / 33 / 54 / 79 / 33 |
| `enchantments` | 248 | 246 | 2636 | 723 / 617 / 528 / 511 / 614 |
| `lifegain` | 238 | 237 | 1996 | 916 / 159 / 818 / 119 / 478 |
| `multicolor` | 226 | 206 | 4994 | 1857 / 1879 / 1867 / 1972 / 2122 |
| `tap-ability` | 216 | 200 | 1531 | 331 / 380 / 279 / 345 / 438 |
| `mana-sink` | 206 | 178 | 6893 | 1264 / 2059 / 1669 / 1588 / 1713 |
| `legendary` | 203 | 203 | 3896 | 1264 / 1193 / 1141 / 1207 / 1091 |
| `fliers` | 155 | 154 | 3054 | 1088 / 1196 / 761 / 523 / 199 |
| `proliferate` | 147 | 139 | 95 | 15 / 37 / 16 / 4 / 38 |
| `burn` | 146 | 146 | 2344 | 235 / 153 / 278 / 1774 / 312 |
| `extra-draw` | 141 | 140 | 3036 | 476 / 1433 / 662 / 532 / 528 |
| `auras` | 137 | 137 | 601 | 167 / 124 / 95 / 102 / 163 |
| `poison` | 136 | 136 | 118 | 21 / 11 / 39 / 4 / 40 |
| `second-spell` | 134 | 130 | 2422 | 479 / 547 / 512 / 580 / 493 |
| `card-draw` | 132 | 120 | 5159 | 839 / 2015 / 1176 / 1090 / 1151 |
| `vehicles` | 131 | 131 | 199 | 32 / 39 / 27 / 32 / 14 |
| `five-color` | 128 | 110 | 296 | 10 / 13 / 10 / 25 / 127 |
| `evasion` | 126 | 117 | 4879 | 1281 / 1538 / 1279 / 1049 / 858 |
| `artifact-tokens` | 124 | 124 | 981 | 200 / 209 / 211 / 298 / 202 |
| `food` | 105 | 105 | 139 | 35 / 9 / 36 / 3 / 76 |
| `drain` | 97 | 96 | 1328 | 123 / 108 / 523 / 780 / 68 |
| `top-manipulation` | 96 | 95 | 649 | 129 / 296 / 144 / 70 / 76 |
| `heroic` | 92 | 92 | 1098 | 273 / 153 / 147 / 216 / 410 |
| `lands-in-graveyard` | 89 | 84 | 83 | 7 / 7 / 14 / 38 / 39 |
| `reanimation` | 87 | 85 | 289 | 108 / 11 / 210 / 23 / 19 |
| `kill` | 85 | 80 | 3261 | 494 / 187 / 1099 / 1421 / 538 |
| `buff` | 79 | 77 | 2518 | 908 / 226 / 293 / 488 / 760 |
| `graveyard-types` | 78 | 78 | 672 | 128 / 124 / 136 / 140 / 126 |
| `energy` | 77 | 77 | 133 | 29 / 40 / 8 / 40 / 24 |
| `attacks-alone` | 76 | 76 | 67 | 38 / 8 / 14 / 10 / 12 |
| `hand-size` | 72 | 69 | 534 | 44 / 304 / 103 / 116 / 61 |
| `planeswalkers` | 72 | 72 | 251 | 68 / 77 / 66 / 72 / 65 |
| `colorless-mana` | 71 | 70 | 188 | 9 / 32 / 20 / 21 / 49 |
| `high-toughness` | 70 | 69 | 2676 | 787 / 923 / 544 / 466 / 617 |
| `tapper` | 69 | 60 | 518 | 189 / 299 / 15 / 31 / 21 |
| `treasure` | 58 | 53 | 305 | 24 / 39 / 77 / 167 / 47 |
| `ring` | 57 | 46 | 58 | 11 / 16 / 24 / 9 / 10 |
| `taps-own` | 54 | 47 | 574 | 162 / 112 / 76 / 79 / 107 |
| `opp-mill` | 52 | 51 | 226 | 3 / 161 / 79 / 5 / 6 |
| `morph` | 52 | 48 | 276 | 51 / 84 / 50 / 52 / 71 |
| `day-night` | 51 | 45 | 48 | 4 / 4 / 4 / 23 / 19 |
| `cast-from-exile` | 51 | 51 | 655 | 111 / 151 / 98 / 300 / 92 |
| `self-damage` | 51 | 18 | 347 | 16 / 24 / 25 / 217 / 121 |
| `opp-draw` | 50 | 29 | 214 | 41 / 106 / 62 / 35 / 23 |
| `attack-trigger` | 49 | 47 | 1114 | 336 / 204 / 255 / 381 / 254 |
| `lessons` | 48 | 47 | 76 | 12 / 18 / 11 / 16 / 17 |
| `recursion` | 48 | 46 | 1810 | 424 / 317 / 845 / 285 / 393 |
| `graveyard-exile` | 48 | 46 | 239 | 31 / 65 / 98 / 47 / 48 |
| `opp-discard` | 46 | 45 | 392 | 17 / 46 / 362 / 30 / 7 |
| `x-spells` | 44 | 44 | 454 | 68 / 120 / 82 / 130 / 133 |
| `counter-giver` | 43 | 43 | 1030 | 376 / 147 / 127 / 106 / 476 |
| `cycling` | 42 | 42 | 314 | 68 / 81 / 65 / 69 / 64 |
| `plot` | 32 | 26 | 41 | 5 / 14 / 7 / 10 / 11 |
| `flash` | 31 | 31 | 3544 | 823 / 1161 / 639 / 729 / 602 |
| `scry` | 31 | 30 | 382 | 100 / 172 / 42 / 54 / 42 |
| `activated-ability` | 29 | 29 | 3318 | 726 / 753 / 836 / 793 / 780 |
| `targets-opponent` | 29 | 28 | 6116 | 1150 / 1697 / 1728 / 1648 / 687 |
| `venture` | 29 | 29 | 37 | 14 / 9 / 9 / 2 / 6 |
| `gold` | 27 | 26 | 3985 | 1773 / 1793 / 1725 / 1762 / 1710 |
| `minus-counters` | 27 | 26 | 224 | 31 / 18 / 115 / 42 / 46 |
| `snow` | 24 | 24 | 72 | 10 / 24 / 10 / 10 / 21 |
| `defender` | 23 | 22 | 225 | 50 / 71 / 22 / 24 / 39 |
| `colorless` | 23 | 23 | 1886 | 5 / 43 / 42 / 33 / 29 |
| `opp-exile` | 22 | 19 | 550 | 254 / 73 / 204 / 44 / 59 |
| `pays-life` | 22 | 16 | 520 | 49 / 41 / 420 / 47 / 47 |
| `empty-hand` | 19 | 17 | 42 | 1 / 5 / 21 / 20 / 1 |
| `untap` | 19 | 18 | 135 | 39 / 59 / 2 / 18 / 33 |
| `adventure` | 17 | 17 | 133 | 26 / 32 / 22 / 24 / 31 |
| `land-creatures` | 16 | 15 | 79 | 11 / 12 / 8 / 13 / 57 |
| `charge-counters` | 16 | 16 | 103 | 9 / 17 / 3 / 16 / 5 |
| `clues` | 16 | 13 | 141 | 40 / 68 / 26 / 15 / 32 |
| `time-counters` | 14 | 9 | 124 | 31 / 39 / 15 / 26 / 20 |
| `kicker` | 14 | 14 | 230 | 32 / 47 / 46 / 46 / 59 |
| `dice` | 12 | 12 | 68 | 7 / 16 / 9 / 19 / 10 |
| `interaction` | 11 | 10 | 6170 | 1205 / 1484 / 1766 / 1854 / 711 |
| `removal` | 11 | 9 | 4420 | 945 / 526 / 1363 / 1583 / 641 |
| `valiant-abilities` | 11 | 10 | 2124 | 597 / 381 / 228 / 358 / 478 |
| `oil` | 11 | 10 | 47 | 3 / 13 / 4 / 17 / 10 |
| `lands` | 11 | 7 | 25505 | 5870 / 5731 / 5735 / 5661 / 5673 |
| `modal` | 10 | 10 | 419 | 105 / 92 / 111 / 123 / 93 |
| `transform` | 9 | 8 | 438 | 102 / 90 / 100 / 95 / 103 |
| `steal` | 8 | 7 | 247 | 8 / 119 / 33 / 116 / 8 |
| `mutate` | 8 | 5 | 38 | 9 / 13 / 12 / 8 / 13 |
| `speed` | 8 | 8 | 38 | 11 / 5 / 13 / 12 / 3 |
| `explore` | 7 | 7 | 52 | 8 / 13 / 10 / 2 / 22 |
| `bounce` | 6 | 6 | 339 | 18 / 323 / 21 / 11 / 11 |
| `coin-flip` | 6 | 5 | 30 | 0 / 10 / 4 / 22 / 0 |
| `blink` | 5 | 5 | 186 | 79 / 80 / 24 / 9 / 26 |
| `blood` | 5 | 3 | 36 | 3 / 1 / 18 / 17 / 2 |
| `connive` | 4 | 4 | 48 | 7 / 31 / 26 / 1 / 0 |
| `targeted-ability` | 4 | 4 | 6260 | 1541 / 1342 / 1372 / 1431 / 1119 |
| `haste` | 2 | 2 | 671 | 78 / 62 / 115 / 550 / 117 |
| `prepare` | 2 | 2 | 66 | 16 / 20 / 17 / 18 / 14 |
| `freeze` | 1 | 0 | 129 | 8 / 111 / 2 / 3 / 11 |
| `hexproof` | 1 | 1 | 111 | 23 / 46 / 13 / 8 / 53 |
| `learn` | 1 | 1 | 21 | 5 / 4 / 5 / 5 / 4 |
