# Annotation consistency report

2964 annotated cards.


## Calibration: agreement with reference scores

| Annotator | Cards | Mean abs. error (pu) | Bias (pu) | Within 1 (pu) | Mean abs. error (ps) | Bias (ps) |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | 23 | 0.52 | +0.35 | 87% | 0.35 | +0.00 |
| A2 | 23 | 0.52 | +0.35 | 96% | 0.17 | +0.00 |
| A3 | 23 | 0.57 | +0.30 | 96% | 0.22 | -0.13 |
| A4 | 23 | 0.65 | +0.30 | 91% | 0.26 | +0.00 |
| A5 | 23 | 0.65 | +0.39 | 87% | 0.39 | +0.04 |
| A6 | 23 | 0.78 | +0.35 | 87% | 0.70 | -0.09 |
| A7 | 23 | 0.65 | +0.39 | 87% | 0.35 | +0.09 |
| A8 | 23 | 0.61 | +0.35 | 91% | 0.30 | -0.04 |

Calibration cards where annotators disagreed most with the reference (mean difference):

- U.S.S. Enterprise-D, Galaxy-Class: reference 4, annotators [6, 6, 6, 6, 6, 6, 6, 6]
- Behold the Sinister Six!: reference 4, annotators [5, 5, 5, 6, 6, 6, 6, 6]
- Great Hall of the Biblioplex: reference 2, annotators [3, 3, 3, 3, 3, 4, 4, 4]
- Trade the Helm: reference 4, annotators [5, 5, 5, 5, 5, 5, 6, 6]
- Beetle-Headed Merchants: reference 5, annotators [4, 4, 4, 4, 4, 4, 4, 4]
- Elven Raft-Steerer: reference 3, annotators [4, 4, 4, 4, 4, 4, 4, 4]

## Average unsupported score by era and rarity

| Era | Common | Uncommon | Rare | Mythic |
| --- | --- | --- | --- | --- |
| 1993-2002 | 2.39 (n=214) | 2.57 (n=135) | 2.96 (n=104) | — |
| 2003-2008 | 2.66 (n=217) | 3.01 (n=154) | 3.29 (n=79) | 5.67 (n=15) |
| 2009-2014 | 2.71 (n=224) | 3.18 (n=146) | 3.98 (n=81) | 5.41 (n=22) |
| 2015-2020 | 3.17 (n=230) | 3.68 (n=157) | 3.89 (n=91) | 5.88 (n=24) |
| 2021-2024 | 3.71 (n=240) | 3.70 (n=150) | 4.51 (n=80) | 6.00 (n=23) |
| 2025+ | 3.83 (n=307) | 4.25 (n=154) | 4.45 (n=91) | 5.19 (n=26) |

## Average unsupported score by annotator

| Annotator | Cards | Mean pu | Mean pu (commons) | Share with ps > pu | !low | Proposed tags |
| --- | --- | --- | --- | --- | --- | --- |
| ? | 698 | 3.99 | 3.78 | 24% | 0 | 0 |
| A1 | 297 | 3.41 | 3.03 | 17% | 4 | 5 |
| A2 | 297 | 3.46 | 3.07 | 18% | 0 | 7 |
| A3 | 295 | 3.14 | 2.87 | 21% | 6 | 6 |
| A4 | 296 | 3.06 | 2.76 | 22% | 4 | 5 |
| A5 | 294 | 3.23 | 3.08 | 16% | 3 | 7 |
| A6 | 297 | 3.25 | 2.92 | 19% | 1 | 1 |
| A7 | 298 | 3.17 | 2.86 | 14% | 3 | 4 |
| A8 | 192 | 3.46 | 2.96 | 16% | 4 | 0 |

## Similar cards with different scores

8 groups of near-identical simple cards (same mana value, type, P/T, keywords, little text) differ by more than 1.

- MV 4.0 Instant  : Gravkill (2025+) 6; Chill to the Bone (2003-2008) 6; Feed the Serpent (2021-2024) 6; Into the Core (2009-2014) 2
- MV 2.0 Sorcery  : Romantic Rendezvous (2025+) 3; Sinkhole (1993-2002) 1
- MV 5.0 Sorcery  : Ribbons of the Reikai (2003-2008) 1; Three Tragedies (2003-2008) 3
- MV 1.0 creature 1/1 : Soulmender (2009-2014) 1; Mist-Cloaked Herald (2015-2020) 2; Fyndhorn Elves (1993-2002) 4; Plated Sliver (2003-2008) 1; Blood Pet (1993-2002) 1; Elvish Mystic (2009-2014) 3; Avacyn's Pilgrim (2009-2014) 3; Dwarven Trader (1993-2002) 1
- MV 4.0 Enchantment  : Greed (1993-2002) 4; Crucible of Fire (2003-2008) 1
- MV 2.0 Instant  : Urgent Exorcism (2009-2014) 2; Heroes' Reunion (1993-2002) 1; Downpour (2009-2014) 2; Nullify (2009-2014) 2; Swift Response (2015-2020) 5
- MV 3.0 Sorcery  : Asphyxiate (2009-2014) 6; Fade into Antiquity (2009-2014) 2; Mass Appeal (2009-2014) 1; Cleanfall (2003-2008) 1
- MV 2.0 creature 1/2 : Blinding Mage (2009-2014) 5; Orochi Sustainer (2003-2008) 3

## Proposed tags

- `tribe-any` × 5: Secluded Courtyard, Distant Melody, Tribal Forcemage, Cover of Darkness, Shared Triumph
- `snow` × 4: Rimewind Cryomancer, Heidar, Rimewind Master, Rimebound Dead, Berg Strider
- `party` × 3: Malakir Blood-Priest, Strength of Solidarity, Spoils of Adventure
- `venture` × 2: Dungeon Crawler, Hama Pashar, Ruin Seeker
- `heroic` × 2: Setessan Oathsworn, Ashiok's Adept
- `discard` × 2: Senseless Rage, Dark Withering
- `legendary` × 2: Karn's Temporal Sundering, Time of Need
- `poison` × 1: Incisor Glider
- `second-spell` × 1: Razzle-Dazzler
- `scry` × 1: Flamespeaker Adept
- `infect` × 1: Mycosynth Fiend
- `cycling` × 1: Escape Protocol
- `tribal` × 1: Adaptive Automaton
- `level` × 1: Champion's Drake
- `opp-exile` × 1: Processor Assault
- `fliers` × 1: Celestial Enforcer
- `colorless-mana` × 1: Breaker of Creation
- `minus-counters` × 1: Flourishing Defenses
- `planeswalkers` × 1: Deploy the Gatewatch
- `devoid` × 1: Corrupted Crossroads
- `devotion` × 1: Gray Merchant of Asphodel
- `morph` × 1: Aphetto Runecaster

## Low-confidence cards

- Bolas's Citadel (2015-2020, rare) 5/5 — card advantage paid with life; heavy BBB
- Decimator of the Provinces (2015-2020, mythic) 5/5 — emerge off a 3-drop: 6-mana 7/7 haste trample + team pump
- Blasphemous Edict (2021-2024, rare) 5/5 — 5-mana symmetric wrath
- Doom Foretold (2015-2020, rare) 3/3 — symmetric upkeep sacrifice
- Kayla's Reconstruction (2021-2024, rare) 4/4 — WWW; ~6 mana for two or three cheap permanents
- Dermotaxi (2021-2024, rare) 3/3 — copies a graveyard creature; tapping two creatures is costly
- Fertile Imagination (2003-2008, uncommon) 3/3 — tokens per card type in opponent's hand
- Skyreaping (2009-2014, uncommon) 2/2 — anti-flier sweep sized by green devotion
- Processor Assault (2015-2020, uncommon) 3/3 — 2-mana 5 damage; needs an opponent-owned card in exile
- Breaker of Creation (2021-2024, uncommon) 3/3 — 8/4 annihilator but needs CC colorless mana
- Wave of Terror (1993-2002, rare) 2/2 — slow symmetric sweeper w/ cumulative upkeep
- Koskun Falls (1993-2002, rare) 2/2 — attack tax; costs a tap each upkeep
- Karn's Temporal Sundering (2015-2020, rare) 1/1 — legendary sorcery: uncastable without a legendary; ~4 with ?:legendary support
- Undead Alchemist (2009-2014, rare) 3/3 — 4/2 for 4; converts Zombie damage to mill, tokens from milled creatures
- Wild Pair (2003-2008, rare) 4/4 — 6-mana do-nothing that cheats creatures every cast
- Emrakul, the World Anew (2021-2024, mythic) 2/2 — 12 mana or madness for six colorless; rarely castable
- Extinction (1993-2002, rare) 4/4 — one-type sweeper; may hit own creatures
- Nadaar, Selfless Paladin (2021-2024, rare) 5/5 — 3/3 vigilance for 3 with venture value each attack; dungeon depends on engine support
- Mirrormade (2015-2020, rare) 2/2 — depends on what is on the board
- Arena of the Ancients (1993-2002, rare) 2/2 — symmetric legend lock; value depends on legend density
- Dubious Challenge (2015-2020, rare) 2/2 — opponent picks the better of two creatures
- Sundering Titan (2003-2008, rare) 3/3 — 8-mana 7/10; land destruction hits both sides in two-color decks
- Armed and Armored (2021-2024, uncommon) 1/3 — needs Vehicles/Equipment and a Dwarf
- Pact of the Titan (2003-2008, rare) 3/3 — 4/4 at instant speed, 5 mana due next turn
- Tempest Djinn (2015-2020, rare) 5/5 — UUU flier, power = basic Islands (3-4 in two colors)
