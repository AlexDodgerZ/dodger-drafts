# Triage: cycle-010

10 playtest drafts, 79 findings (52 complaints, 5.2 per draft), 0 site notes in 0 issue(s).

## From Alex (site flags): always act or answer

- none pulled (run tools/feedback.py)

## Card findings two or more critics agree on

- none

## Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)

- **Rejoin the Fight** (cull, 1 critic(s))
  - C01 seed 803600 [high]: Printed in a Commander product (set fic) and built for several opponents: 'starting with the next opponent in turn order, each opponent chooses a creature card in your graveyard'. One-on-one, 6 mana returns the one creature the opponent picks, i.e. your worst. Scored 3→6, and supported 6 is far too high. → `pu=2 ps=2`
- **Stormchaser's Talent** (score, 1 critic(s))
  - C01 seed 803600 [medium]: Scored 5→7 and made the engine's top card in my UB build. It is a 1-mana 1/1 prowess Otter, then 4 mana to regrow one instant or sorcery, then a 6-mana level for more 1/1s. That is a 4-5 even with spells, below anchor 7s such as Stormplain Detainment. → `pu=4 ps=5`
- **Emberwilde Augur** (tag, 1 critic(s))
  - C01 seed 733319 [high]: Its only effect is 'deals 3 damage to target player or planeswalker', so it can never remove a creature, yet it carries roles burn, removal. → `roles-=removal`
- **Hush** (tag, 1 critic(s))
  - C01 seed 733319 [high]: 'Destroy all enchantments' hits no creatures, but Hush is tagged sweeper (defined as 'hits many creatures at once') and removal. It then counts as the pool's removal and can turn off the removal seat. → `roles-=sweeper`
- **Liliana of the Veil** (tag, 1 critic(s))
  - C01 seed 733319 [medium]: Tagged sweeper, but only the −6 ultimate touches many permanents, and it needs four turns of +1 from 3 loyalty. The −2 edict makes it removal, not a sweeper. → `roles-=sweeper`
- **Lotus Field** (score, 1 critic(s))
  - C02 seed 998161 [medium]: Scored 3, the same as a tapped dual, but "When this land enters, sacrifice two lands" costs a whole land card and enters tapped, to make one color only ("three mana of any one color"). In a 40-card two-color deck it is worse than any tapped dual and fixes nothing a basic doesn't. → `pu=1 ps=1`
- **Damping Sphere** (cull, 1 critic(s))
  - C02 seed 998161 [high]: A constructed hoser: "If a land is tapped for two or more mana, it produces {C}" and a symmetric tax on the second spell each turn. It does nothing in a bucket-draft deck (already scored 1), yet it filled a slot in a bundle beside Gearseeker Serpent and Twinshot Sniper. → `cull`
- **Kenku Artificer** (tag, 1 critic(s))
  - C02 seed 998161 [medium]: Tagged needs artifacts (2→5), but its text only animates "target noncreature artifact"; artifact creatures, which most artifacts pools are full of, do nothing for it. My pool had 17 artifacts but the need should count only noncreature ones (Clues, equipment, rocks). → `needs-=artifacts needs+=has:artifact+noncreature`
- **Munitions Enthusiast** (tag, 1 critic(s))
  - C02 seed 998161 [medium]: Has role removal, but it is a 3/2 trample whose only interaction is "When this creature dies, it deals 1 damage to any target". One damage on death is not removal; the role makes the engine think a pool holding it already has removal. → `roles-=removal`
- **The Prima Vista** (tag, 1 critic(s))
  - C02 seed 998161 [medium]: Needs only noncreature, but the text asks for big ones: "if at least four mana was spent to cast it". Like Ultros, Obnoxious Octopus (same wording, tagged x-spells), it should want X spells and expensive noncreature spells; my X burn (Fanning the Flames, Fear, Fire, Foes!) were exactly what it looked for. → `needs+=x-spells`
- **Thud** (score, 1 critic(s))
  - C02 seed 962648 [medium]: Thud (1997) is 2→5, but Kazuul's Fury // Kazuul's Cliffs, with the same front ("sacrifice a creature... damage equal to the sacrificed creature's power to any target") at {2}{R} instead of {R}, is 4→5. The land back face is worth at most 1, so Thud's unsupported score is about 2 too low. With about 15 creatures, flinging a 3- or 4-power creature as removal or reach is a normal play. → `pu=4 ps=5`
- **Crime Novelist** (tag, 1 critic(s))
  - C02 seed 962648 [medium]: Needs sacrifice (2→5), but it only triggers "Whenever you sacrifice an artifact". The generic sacrifice need counts creature fodder: my pool (Brindle Shoat, Furnace Gremlin, no artifact outlet) showed 75% support where it had none. It wants artifact tokens (Treasure, Food, Clues) and something that sacrifices them. → `needs-=sacrifice needs+=treasure`
- **Tempest Djinn** (score, 1 critic(s))
  - C03 seed 358978 [high]: Scored 5→5 although its text is 'gets +1/+0 for each basic Island you control' on a UUU 0/4 flier: a devotion-style card that is a 3-mana 4/4+ flier in heavy blue. The card's own note says 'needs many Islands; ps 7 in heavy blue' but ps is 5, so the gap is missing. → `ps=7 needs=devotion-U`
- **Soldevi Machinist** (tag, 1 critic(s))
  - C03 seed 358978 [medium]: Its mana is 'Spend this mana only to activate abilities of artifacts', so only artifacts with activated abilities support it; the engine counted my pool (an artifact land and Interstellar Effigy, neither with a mana-costed ability) as 50% support and offered it with no such artifact in the bundle. → `needs-=artifacts needs+=has:artifact+activated-ability`
- **Earthcraft** (tag, 1 critic(s))
  - C03 seed 358978 [medium]: Shown as needing tap-ability, but Earthcraft taps your creatures to untap a basic land; creatures with their own tap abilities compete with it rather than feed it. What it wants is many creatures/tokens, which it already has. → `needs-=tap-ability`
- **Welcome the Dead** (score, 1 critic(s))
  - C03 seed 660278 [medium]: Scored 4→4 but it makes 'X tapped 2/2 Zombies, where X is the number of cards put into your graveyard from your hand or library this turn': with a same-turn mill (Skull Prophet, Doombot Harbinger) it makes 3-5 bodies plus flashback, alone about one. It is a self-mill payoff with no gap. → `ps=6 needs=mill`
- **Daring Sleuth // Bearer of Overwhelming Truths** (tag, 1 critic(s))
  - C04 seed 187216 [high]: Tagged needs artifacts, but it transforms only "When you sacrifice a Clue"; it was offered beside Oreplate Pangolin and Ecologist's Terrarium as 100% supported though neither makes a Clue, so it is a 2/1 for 2 that never flips. → `needs-=artifacts`
- **Two-Headed Sliver** (score, 1 critic(s))
  - C04 seed 530664 [medium]: Two-Headed Sliver ({1}{R} 1/1, "All Sliver creatures have menace") is 1->2 while Belligerent Sliver ({2}{R} 2/2, "Sliver creatures you control have menace") is 3->5; same ability one mana cheaper should be close in supported score. → `ps=4`
- **Ghostflame Sliver** (tag, 1 critic(s))
  - C04 seed 530664 [high]: Gap 2->3 rests on tribe-sliver, but its only text is "All Slivers are colorless", which gives other Slivers nothing in this format; it is a vanilla 2/2 for two gold mana with or without Slivers. → `ps=2 needs-=tribe-sliver`
- **Bonesplitter Sliver** (score, 1 critic(s))
  - C04 seed 530664 [low]: Identical cards (both {3}{R} 2/2, Slivers get +2/+0) carry different supported scores: Bonesplitter Sliver 3->5, Cleaving Sliver 3->6. One of them should move; Battle Sliver (5 mana 3/3, same text) is 4->5. → `ps=6`
- **Cleaving Sliver** (score, 1 critic(s))
  - C04 seed 530664 [low]: Identical cards (both {3}{R} 2/2, Slivers get +2/+0) carry different supported scores: Bonesplitter Sliver 3->5, Cleaving Sliver 3->6. One of them should move; Battle Sliver (5 mana 3/3, same text) is 4->5. → `ps=6`
- **Polygraph Orb** (tag, 1 critic(s))
  - C04 seed 530664 [high]: Has the removal role, but its ability is "Each opponent loses 3 life unless they discard a card or sacrifice a creature": the opponent chooses, so it never removes a creature they care about. → `roles-=removal`
- **Hotheaded Giant** (tag, 1 critic(s))
  - C04 seed 530664 [medium]: Needs devotion-R, but its text asks whether "you've cast another red spell this turn", i.e. a cheap red spell cast before it, not red permanents on the battlefield. → `needs-=devotion-R needs+=second-spell`
- **Statute of Denial** (score, 1 critic(s))
  - C05 seed 555342 [medium]: Scored 2 flat, though it is a 4-mana hard counter ("Counter target spell") that also loots "if you control a blue creature"; a plain Cancel is a 3 in this format and its own needs line already lists has:creature+blue without a gap. → `pu=3 ps=4`
- **Saltcrusted Steppe** (score, 1 critic(s))
  - C05 seed 555342 [medium]: Scored 4, above the real dual lands I saw (Risa, Tanglepool Bridge, Conservatory, all 3): it taps only for {C}, and colored mana costs {1} per storage counter plus {1} to release, so it is slower and worse fixing than a tapped dual. → `pu=2 ps=2`
- **Irrigation Ditch** (score, 1 critic(s))
  - C05 seed 532203 [high]: Scored 4, above every tapped dual seen (Mutant Town, Risa 3): it "enters tapped", taps for {W}, and makes {G}{U} only once by sacrificing itself, so it is worse fixing than a dual and only for a W deck splashing G or U. → `pu=2 ps=2`
- **Ashiok, Dream Render** (score, 1 critic(s))
  - C05 seed 532203 [medium]: Scored 3 flat; in a self-mill deck its -1 ("Target player mills four cards") mills you four a turn for five turns, a strong enabler for the graveyard payoffs it was bundled near, and it exiles the opponent's graveyard for processors like Cryptic Cruiser. It deserves a gap. → `ps=5 needs+=graveyard-ability`

## Offer-logic findings (hypotheses for experiments)

- C01 seed 803600 pick 5: I took Rankle's Prank (P2, symmetric 'each player sacrifices') and Rakdos Guildmage (P4, a 4-mana activation). Both carry the removal role, so by pick 4 the pool counted three removal and the pick-5+ removal lean stopped. Picks 5, 6, 8, 9 and 10 offered no removal my UB pool could cast, and the engine's deck ended with Silence the Echo as its only clean kill spell. (cards: Rankle's Prank, Rakdos Guildmage)
- C01 seed 733319 pick 5: I took Vivien on the Hunt (8, mythic, {4}{G}{G}) at P4 with two other green cards. From P5 to P12 not one green spell was offered, only two B/G lands (Blooming Marsh, Haunted Mire), so the engine benched it. A third color holding the pool's best card should see at least one more playable of that color. (cards: Vivien on the Hunt)
- C01 seed 733319 pick 2: Three-color Crackling Doom {R}{W}{B} came with Akoum Refuge, which adds only {B} or {R}, not the white this BR-leaning pool lacked. The land meant to cast a three-color card should make its missing color. (cards: Crackling Doom, Akoum Refuge)
- C02 seed 998161 pick 3: My pool was mono-blue with no removal after pick 1 (Chilling Trap and Cogwork Wrestler are -X/-0 tricks), yet picks 2 and 3 showed no removal I could cast; the only removal-role card was red (Munitions Enthusiast, see tag finding). Castable removal first appeared at pick 4 (Spin into Myth, Ravaging Blaze). Blue removal existed in this run (Spin into Myth, Sleep Paralysis, Silent Departure).
- C02 seed 962648 pick 9: Savage Order (1→3, needs has:dinosaur: "Search your library for a Dinosaur creature card") was offered with Ryusei and Furnace Gremlin and no Dinosaur, and my pool had none. That breaks 'a build-around never comes alone'. The engine counted 63% support, apparently from tokens/death-trigger cards (Brindle Shoat, Furnace Gremlin) that can't pay its power-4 cost. (cards: Savage Order)
- C03 seed 358978 pick 6: After pick 5 my pool held five venture cards (Shortcut Seeker, Displacer Beast, Bar the Gate, You Find a Cursed Idol, Eccentric Apprentice, the last a dungeon-completion payoff), yet picks 6-12 offered no venture card at all; the thread slot went to devotion-U every pick. Venture is a like-with-like theme built over two picks and it was dropped completely.
- C03 seed 358978 pick 5: The venture thread bundle at pick 5 was two white cards (Planar Ally {3}{W}{W}, Midnight Pathlighter {2}{W}{U}) plus Fly, for a UG(R) pool with zero white cards: the thread was continued only by pulling into a fourth color, so it was not a usable continuation. (cards: Midnight Pathlighter, Planar Ally, Fly)
- C03 seed 660278 pick 4: At pick 4 the pool already had four reanimation askers (Dawn of the Dead, Grim Reaper, Scrounge, Black Sun's Twilight) to two feeders, and the thread bundle was three more reanimation cards; the self-mill/discard enabler (Careful Consideration) was in an unrelated bundle. Fed-before-asked kicked in only at pick 5. (cards: Gurgling Anointer, Call of the Death-Dweller, Lively Dirge)
- C04 seed 187216 pick 12: The engine's build plays Renowned Weaponsmith (needs card:Vial_of_Dragonfire, card:Heart-Piercer_Bow) at 'supported 17%' while benching both of the exact cards it fetches, which the pool holds; it should play the pair or bench the Weaponsmith. (cards: Renowned Weaponsmith, Vial of Dragonfire, Heart-Piercer Bow)
- C04 seed 530664 pick 3: Pool had no removal from pick 2; the only 'removal' offered at picks 2-3 was Gallows at Willow Hill ("Tap three untapped Humans" with zero Humans in pool) and Acidic Sliver. The first removal spell I could cast in B/R (Deadly Visit, Lethal Scheme) appeared at pick 6, so removalEarly was met only on paper. (cards: Gallows at Willow Hill)
- C04 seed 530664 pick 3: Creosote Heath ({T}: Add {G} or {W}) was offered to a pool of six red/black cards with nothing green or white; a land for two colors I am not in. (cards: Creosote Heath)
- C04 seed 530664 pick 9: A Sliver bundle came at 11 of 12 picks (two at pick 4). By pick 7 the pool had 17 creatures and 1 removal spell, yet Sliver bundles stayed all-creature and picks 7 and 9 offered no removal I would play beside them; the main thread crowded out the deck's real need.
- C05 seed 555342 pick 5: Patchwork Beastie (2->6, "can't attack or block unless there are four or more card types among cards in your graveyard") was offered to a GW pool with no self-mill, its only support a UU counterspell whose loot works only with a blue creature; the gap-4 card effectively came alone. (cards: Patchwork Beastie, Statute of Denial)
- C05 seed 555342 pick 11: The off-color (flex) bundle's splash card was Delightful Discovery, scored 3: a splash should be a card worth stretching the mana for (removal or a bomb), not 5-mana card draw that a weak filler card can't justify. (cards: Delightful Discovery)
- C05 seed 532203 pick 2: At pick 2 my pool was three black cards, and the fixing land offered was Irrigation Ditch, which makes {W} or {G}{U} and never {B}: a land for colors I was not in. (cards: Irrigation Ditch)
- C05 seed 532203 pick 9: My third color was green (Convert to Slime, a 7->8 rare, plus Grand Coliseum and Mutant Town on offer at pick 8), but after pick 8 no green card or G land came; the off-color slots went to red (pick 9 Captain's Tutelage, a 3) and white (pick 11 Ixalan's Binding) instead.
- C05 seed 532203 pick 2: At pick 2 all three bundles were black (kinds plan, thread, thread) and none open, though picks 2 and 3 are meant to be one bundle in the pool's colors and two open ones.

## Rule findings (a computed tag fired wrongly or failed to fire)

- C01 seed 733319 pick 1: Cards whose only damage hits a player keep the removal role. Emberwilde Augur: 'deals 3 damage to target player or planeswalker'; Zoyowa and Sticktwister deal damage 'to each opponent'. prepareCards' faceOnly check strips only the interaction parent, but pool.removal counts roles.includes('removal'). So taking Augur at P1 turned off the removal seat and the removal-early lean for a pool with no real removal. (cards: Emberwilde Augur, Zoyowa Lava-Tongue, Osseous Sticktwister)
- C02 seed 962648 pick 9: The "sacrifice a creature" rule gives these cards needs of tokens and death-trigger, but Savage Order requires "a creature with power 4 or greater" and Thud and Kazuul's Fury deal "damage equal to the sacrificed creature's power". A 1/1 token or Brindle Shoat is useless or near-useless fodder for them; what they want is big-creatures. (cards: Savage Order, Thud, Kazuul's Fury // Kazuul's Cliffs)
- C04 seed 187216 pick 6: Countersculpt is tagged is: tokens and sacrifice because it creates a Jace planeswalker token ("Empower Jace 1"), but the tokens is-tag means creature tokens and a planeswalker is no sacrifice fodder. (cards: Countersculpt)
- C04 seed 530664 pick 4: Bladeback Sliver's text only damages "target player or planeswalker", yet it carries the burn role and the interaction is-tag; the same rule gives the removal role to player-only pingers, which then count toward the pool's removal. (cards: Bladeback Sliver)
- C05 seed 555342 pick 7: Tagged needs has:land+snow, but the text is "Snow lands your opponents control enter tapped": it punishes the opponent's snow lands and asks nothing of yours. (cards: Reidane, God of the Worthy // Valkmira, Protector's Shield)

## Vocabulary proposals

- C01 seed 803600 pick 1: Both halves ask for 'five or more' / 'seven or more differently named lands', which needs nonbasic lands. In a 40-card deck of basics the discard always happens and the 7/9 never does. No tag says 'nonbasic or differently named lands', so the card shows needs: - . (cards: Seven of Nine, Unassimilated)
- C03 seed 358978 pick 1: Coven ('three or more creatures with different powers') makes a player look for a spread of creature sizes; no tag says it, so Duel shows needs '-'. (cards: Duel for Dominance)
- C04 seed 187216 pick 7: I had to describe the need as 'Clue makers (investigate)'. No tag says it: the artifacts need is satisfied by any artifact, which is not what "sacrifice a Clue" asks for. (cards: Daring Sleuth // Bearer of Overwhelming Truths)
- C05 seed 555342 pick 5: These ask for variety in the graveyard (four card types for delirium, five mana values) rather than a full graveyard; that is fed by milling many cards and by noncreature permanents hitting the yard, not by a single discard, but all are tagged with the generic graveyard need. (cards: Patchwork Beastie, Convert to Slime, Tainted Indulgence, Aven Heartstabber, Syndicate Infiltrator)

## Praise: 27 notes
