# Triage: cycle-012

10 playtest drafts, 83 findings (51 complaints, 5.1 per draft), 0 site notes in 0 issue(s).

## From Alex (site flags): always act or answer

- none pulled (run tools/feedback.py)

## Card findings two or more critics agree on

- none

## Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)

- **Self-Assembler** (score, 1 critic(s))
  - C01 seed 882951 [high]: Scored 3/3 with needs tribe-assembly-worker, so the build-around has no gap. 'When this creature enters, you may search your library for an Assembly-Worker creature card ... put it into your hand': with Workers (Arcbound Prototype, another Self-Assembler) it is a 5-mana 4/4 that draws a creature, alone a plain 4/4. It also searches the library like Myr Kinsmith (role tutor) but has no tutor role. → `ps=5 roles+=tutor`
- **Arbaaz Mir** (score, 1 critic(s))
  - C01 seed 882951 [medium]: Scored 3/3 with needs artifacts, legendary: no gap. 'Whenever Arbaaz Mir or another nontoken historic permanent you control enters, ... 1 damage to each opponent and you gain 1 life' is a 2-mana 2/2 alone but a steady drain with a dozen artifacts and legends; my WR pool had both and the engine's build still benched it. → `ps=5`
- **Faldorn, Dread Wolf Herald** (score, 1 critic(s))
  - C01 seed 317604 [medium]: Scored 4->5, below Charging Strifeknight (5), a 3/3 haste looter. Faldorn is a 3/3 for 3 whose own '{1}, {T}, Discard a card: Exile the top card ... You may play it this turn' feeds its 'Whenever you cast a spell from exile ... create a 2/2 green Wolf': it needs nothing else to make Wolves each turn. → `pu=6 ps=6`
- **Hazoret's Monument** (score, 1 critic(s))
  - C01 seed 317604 [medium]: Scored 2->3 with has:creature+red. In a red creature deck it makes every red creature cost {1} less and loots on each creature spell ('Whenever you cast a creature spell, you may discard a card. If you do, draw a card'), which also turns on madness; the supported score should be well above a filler 3. → `ps=5`
- **Lightning Strike** (score, 1 critic(s))
  - C01 seed 317604 [high]: Lightning Strike is 6 while Searing Spear (seed 882951 pick 1) is 7 with identical text ('{1}{R} Instant: deals 3 damage to any target'), and Transporter Malfunction, the same 3 damage at sorcery speed, is 7. Identical cards should share a score and the sorcery should not outrank the instant. → `pu=7 ps=7 (and Transporter Malfunction pu=6 ps=6)`
- **Knuckles the Echidna** (tag, 1 critic(s))
  - C01 seed 882951 [medium]: Needs artifacts comes from 'if you control thirty or more artifacts, you win the game', which never happens in limited; the card already makes its own Treasure. The need pulls artifact support at a card that doesn't want it. → `needs-=artifacts`
- **Clock of Omens** (cull, 1 critic(s))
  - C01 seed 882951 [medium]: 'Tap two untapped artifacts you control: Untap target artifact' does nothing in a 40-card limited deck short of a combo; scored 1 alone, and 3 supported only means untapping a Signet. Nobody should be offered it. → `cull`
- **Hungry for More** (tag, 1 critic(s))
  - C01 seed 317604 [high]: Needs sacrifice (fodder), apparently from 'Sacrifice it at the beginning of the next end step' on its own Vampire token. The card asks for no fodder; the 3->4 gap rests on a need its text doesn't have. → `needs-=sacrifice`
- **Harried Dronesmith** (tag, 1 critic(s))
  - C01 seed 317604 [high]: Needs sacrifice (fodder), but it is the fodder: each turn it makes a Thopter that is sacrificed at end step anyway. What makes it better is a sac outlet to cash that Thopter in; the 5->6 gap should rest on that. → `needs-=sacrifice needs+=sac-outlet`
- **Powerstone Fracture** (score, 1 critic(s))
  - C02 seed 540973 [high]: 'As an additional cost ... sacrifice an artifact or creature. Destroy target creature or planeswalker' for {1}{B} is scored 4 flat although its gapNeeds is already sacrifice; the same-shaped Hellish Sideswipe is 4→6 and Mutual Destruction 3→5. In my 14-fodder BG pool it is a 2-mana unconditional kill. → `ps=6`
- **Phage the Untouchable** (tag, 1 critic(s))
  - C02 seed 540973 [high]: Annotated needs graveyard (gapNeeds graveyard), but nothing in the text uses a graveyard: 'When Phage enters, if you didn't cast it from your hand, you lose the game' actually punishes reanimating it. Its scores are 6/6 so the need only misdirects pairing. → `needs-=graveyard`
- **Chittering Skitterling** (tag, 1 critic(s))
  - C02 seed 540973 [medium]: Its only sacrifice text is 'Corrupted — Sacrifice an artifact or creature: Draw a card. Activate only if an opponent has three or more poison counters'. Without poison the ability is blank, yet its gap also rests on sacrifice, so it was offered as 50% supported to my BG pool with zero poison/toxic/infect cards. → `needs-=sacrifice`
- **Mari, the Killing Quill** (score, 1 critic(s))
  - C02 seed 540973 [medium]: Gap 4→5 is compressed: 'Assassins, Mercenaries, and Rogues you control have deathtouch and "Whenever this creature deals combat damage to a player ... draw a card and create two Treasure tokens"' turns every tribe member into a deathtouch card-and-ramp engine. My pool reached seven such creatures (Marsh Flitter's Goblin Rogue tokens, Warren Pilferers, Syndicate Heavy...). Tribal payoffs like this deserve the full gap (scoring guide §10). → `ps=7`
- **Hinterland Sanctifier** (tag, 1 critic(s))
  - C03 seed 739215 [high]: Text is "Whenever another creature you control enters, you gain 1 life" but it carries no lifegain is-tag (is: high-toughness only), so lifegain payoffs never see it as a source. → `is+=lifegain`
- **Sun Warriors** (tag, 1 critic(s))
  - C03 seed 739215 [medium]: Has role ramp, but Firebending mana "lasts until end of combat" and can only pay for combat-step activations; it never casts a creature or advances the curve. The same annotation habit gives ramp to Loyal Fire Sage, Zuko, Seeking Honor and Zhao, Ruthless Admiral. → `roles-=ramp`
- **Kirk, Commanding Officer** (tag, 1 critic(s))
  - C03 seed 739215 [medium]: Has role removal and is-tag interaction from "{2}, Sacrifice Kirk: Destroy target artifact or enchantment": a self-sacrificing answer to non-creature permanents is not removal for limited, and the removal seat or removalEarly could count it as the pool's removal. → `roles-=removal`
- **Rhys the Redeemed** (score, 1 critic(s))
  - C03 seed 739215 [medium]: Scored 4->5 with need tokens, but its second ability ("For each creature token you control, create a token that's a copy") doubles a token board every turn; in my Cathars' Crusade / Oketra's Monument pool it was a top-end engine. A 1-point gap compresses a real build-around (Alex: go-wide payoffs deserve a gap). → `pu=4 ps=7`
- **Hound of Griselbrand** (tag, 1 critic(s))
  - C03 seed 204467 [high]: Needs counters, but its Undying returns it only "if it had no +1/+1 counters on it": +1/+1 counters switch its main ability off. It was offered as supported by my counters pool, which is backwards. Witch-king, Sky Scourge (also Undying) carries the same wrong needs counters. → `needs-=counters`
- **Praetor's Counsel** (score, 1 critic(s))
  - C03 seed 204467 [low]: Scored 3->5 with needs graveyard, ramp, card-draw, mill, but it costs {5}{G}{G}{G}: in a 17-land limited deck it rarely resolves before turn 9, and when it does, the cards returned still need casting. Compare Regenesis (5 mana, two permanents, instant) at 4. → `pu=2 ps=3`
- **Turntimber Sower** (tag, 1 critic(s))
  - C04 seed 458130 [high]: 'Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant' makes a player look for self-mill or land discard; needs lists only death-trigger, tokens. → `needs+=mill`
- **Phyrexian Swarmlord** (score, 1 critic(s))
  - C04 seed 458130 [medium]: Scored 2 flat but tagged needs poison: alone it is a six-mana 4/4 infect, but with other infect/toxic cards 'create a 1/1 ... Insect with infect for each poison counter your opponents have' every upkeep makes it a finisher, a clear gap. It was also offered at pick 2 with no poison card in the bundle or pool. → `pu=2 ps=5`
- **Boom Scholar** (score, 1 critic(s))
  - C04 seed 963372 [medium]: Scored 5 flat but its text is a build-around: 'Exhaust abilities of other permanents you control cost {2} less'. Alone it is a three-mana 3/3 with a six-mana once-only ability; with exhaust cards (Rocketeer Boostbuggy, Stampeding Scurryfoot, Hazard of the Dunes) it is much better. The missing gap means the exhaust thread never earned a bundle. → `pu=4 ps=6`
- **Archaic's Agony** (score, 1 critic(s))
  - C04 seed 963372 [high]: 'deals X damage to target creature, where X is the number of colors of mana spent' means 2 damage for five mana in a normal two-color deck, yet it is scored 5 flat while tagged needs multicolor. It was offered at pick 10 to a two-color RG pool with no fixing. → `pu=2 ps=5`
- **Sky Cycle** (score, 1 critic(s))
  - C05 seed 671849 [medium]: "deals X damage ... where X is twice the number of Vehicles you control": alone it deals 2 (it counts itself), with two other Vehicles 6. That is a build-around, but it carries equal scores 6/6 with no need in the card data. → `pu=5 ps=7 needs+=vehicles`
- **Essence Channeler** (tag, 1 critic(s))
  - C05 seed 395026 [high]: Neither card has text that gains life. Essence Channeler: "Whenever you gain life, put a +1/+1 counter"; Hortimancer: the same. So is: lifegain is wrong for both (needs: lifegain is right). → `is-=lifegain`
- **Unflinching Hortimancer** (tag, 1 critic(s))
  - C05 seed 395026 [high]: Neither card has text that gains life. Essence Channeler: "Whenever you gain life, put a +1/+1 counter"; Hortimancer: the same. So is: lifegain is wrong for both (needs: lifegain is right). → `is-=lifegain`
- **General's Enforcer** (tag, 1 critic(s))
  - C05 seed 395026 [medium]: "Legendary Humans you control have indestructible" is met only by a creature that is both legendary and Human. The engine shows two separate needs, legendary and tribe-human, so any non-Human legend or plain Human counts as support. → `needs-=legendary needs-=tribe-human needs+=has:legendary+human`
- **Hidden Stockpile** (score, 1 critic(s))
  - C05 seed 395026 [medium]: In a sacrifice deck, Revolt makes a Servo almost every end step and "{1}, Sacrifice a creature: Scry 1" is a free outlet: a 2-mana engine that feeds itself. 3→4 rates it below what it does with support. Carnage Altar, a worse outlet, is 2→4. → `ps=6`

## Offer-logic findings (hypotheses for experiments)

- C01 seed 317604 pick 5: Black-red gold cards kept coming to an R/G pool with no black and no black fixing: Hungry for More ({B}{R}) at pick 5 and Dreadhorde Butcher ({B}{R}) at pick 6. Each was a dead card in its bundle.
- C01 seed 882951 pick 8: After the pool settled into R/W at pick 5, the only dual lands were W/U: Coastal Tower at pick 8 (the reveal marks it off-color=U) and Floodfarm Verge earlier. No R/W land was offered in seven picks, so the land seat gave a land the deck can't use.
- C02 seed 126688 pick 5: Artifact-thread bundles kept using mana rocks as filler: Fire Diamond and Rakdos Signet (pick 2), Izzet Keyrune and Throne of Eldraine (5), Sky Diamond (6), Orazca Relic (12). My pool's curve was 1-2: 8, 3: 3, 4: 1, 5+: 0 after pick 4, so it never needed ramp; the engine's own build benched Fire Diamond, Sky Diamond and Izzet Keyrune. A rock counts as 'artifacts' support but is the weakest thing an artifact deck can be fed. (cards: Fire Diamond, Rakdos Signet, Izzet Keyrune, Sky Diamond, Orazca Relic)
- C03 seed 739215 pick 5: Offered to a pure RW pool; it adds only {C}{C}, enters tapped, bounces a land and its surveil needs another Desert. It makes neither of my colors and casts nothing I held, so it was a dead land slot. (cards: Arid Archway)
- C03 seed 204467 pick 4: Pool after pick 3 was 9 R/G cards, yet the counters thread bundle came in UG with Experiment Kraj ({2}{G}{G}{U}{U}) as its payoff, and a second bundle was UR around Vexing Sphinx ({1}{U}{U}). Two of three bundles hung on double-blue cards I could not cast; the theme bundle should have used an RG counters payoff. (cards: Experiment Kraj, Vexing Sphinx)
- C03 seed 204467 pick 6: Took Iraxxa at pick 1 for Paradox ("Whenever you cast a spell from anywhere other than your hand"). Its needs are right (cast-from-exile, graveyard-ability), but scored a flat 6 it never earns a thread: picks 3, 4 and 6 had no castable flashback/plot/suspend/warp card in RG at all, while pick 7 then had one in every bundle. A small gap (6->7) would keep the Paradox enablers coming at a steadier rate. (cards: Iraxxa, Empress of Mars)
- C04 seed 458130 pick 3: No removal was offered at picks 3 or 5 for a BG pool with no real removal, because the removal seat is off once the pool holds any card with role removal, and Shambling Ghast (taken pick 2) carries it for its death trigger 'Target creature an opponent controls gets -1/-1 until end of turn'. Real removal arrived only at pick 6.
- C04 seed 458130 pick 9: At picks 9, 10 and 11 one bundle each went to a two-card side thread while the pool's main thread was sacrifice (about 20 of 27 cards): three more three-mana Bobblehead rocks (from two incidental Bobbleheads in a curve-2 deck) and then two toxic bundles (from Flensermite and Stinging Hivemaster). The engine's own synergy drafter took the Bobbleheads and the poison bundle, so the thread weighting overrates these.
- C04 seed 963372 pick 3: After taking Boom Scholar and Hazard of the Dunes at pick 2 (bundle theme has:card+exhaust), no exhaust card was offered at picks 3-8; the first came at pick 9 (Stampeding Scurryfoot) and real support at pick 10 (Rocketeer Boostbuggy). The just-started thread was dropped for six picks.
- C04 seed 963372 pick 2: After a mono-red first pick, pick 2 had no bundle in the pool's color: all three were labelled open, with one red card (Mysterious Stranger beside two black cards) and one RG gold card (Boom Scholar beside two green). The pick-2 'one bundle in your colors' rule did not show.
- C05 seed 395026 pick 6: Picks 4, 5 and 6 offered no removal I could cast in WB (only red: Blood Aspirant, Broadside Bombardiers). The pool's removal at that point was Betrayal of Flesh, a 6-mana spell from pick 1, which seems to have switched off the removal seat.

## Rule findings (a computed tag fired wrongly or failed to fire)

- C01 seed 317604 pick 3: Both get needs tap-ability from untap text, but they untap an attacking creature for combat: FOMO 'untap target creature. After this phase, there is an additional combat phase'; Ridgeline 'another target attacking creature gets +2/+0 ... Untap that creature'. Neither cares about tap abilities. (cards: Fear of Missing Out, Restless Ridgeline)
- C02 seed 540973 pick 3: None of these carries is:sac-outlet although each sacrifices your own creatures on demand: 'Sacrifice a Goblin: Target player loses 1 life', 'Sacrifice a Goblin: This creature has base power and toughness 3/3', '{3}{B}, Sacrifice a Goblin: Create two 1/1 ... Goblin Rogue tokens'. The outletCost regex only accepts creature|artifact|permanent|token after 'sacrifice a', so every creature-type outlet is missed; my death-trigger Goblins (Bile-Vial Boggart, Putrid Goblin) were never paired with them as outlets. (cards: Sling-Gang Lieutenant, Marsh Flitter, Weirding Shaman)
- C02 seed 540973 pick 3: Needs big-creatures (its whole gap) but 'Target creature's controller sacrifices it, then creates X 1/1 ... tokens, where X is that creature's power' is removal on an opponent's creature: a big target gives the opponent more tokens. The line-739 rule wants big-creatures for any 'that creature's power' plus 'sacrific', without checking whose sacrifice or who benefits. (cards: Mercy Killing)
- C03 seed 204467 pick 4: counter-giver is missing on cards that put +1/+1 counters on other creatures through "that creature" / "it" wording: Support Mission ("Put a +1/+1 counter on that creature"), Ordeal of Nylea ("put a +1/+1 counter on it", the enchanted creature), Tale of Katara and Toph (granted ability "put a +1/+1 counter on it") and Sphere Grid. All four show is: counters but no counter-giver, so counter-giver askers (Scurry Oak, Evolution Witness, both in my pool) don't see them as support. (cards: Support Mission)
- C03 seed 204467 pick 4: Needs big-creatures from the rule at engine.js prepareCards that fires on "equal to ... its power" plus any "sacrific" in the text; here "its power" is the card's own ("{R}, Sacrifice this creature: It deals damage equal to its power"), so other big creatures do nothing for it. Same misfire on Blazing Bomb (needs noncreature, big-creatures). (cards: Heartfire Immolator)
- C04 seed 458130 pick 2: Creatures whose only interaction is an incidental death or block trigger get role removal: Shambling Ghast (-1/-1 on death), Ashmouth Hound ('deals 1 damage to that creature' when blocking or blocked), Death's-Head Buzzard (all creatures -1/-1 on death, also tagged sweeper). These count toward p.removal and switch off the removal seat. (cards: Shambling Ghast, Ashmouth Hound, Death's-Head Buzzard)
- C04 seed 458130 pick 8: Needs line carries the outlaw tribe list twice in two orders ('tribe-mercenary|assassin|pirate|rogue|warlock, tribe-assassin|mercenary|pirate|rogue|warlock'), so the same need is counted twice. (cards: Rakish Crew)
- C05 seed 671849 pick 4: Grandeur reads "Discard another card named Page, Loose Leaf", a plain want for a second copy, but the self-named rule skips every Legendary card, so Page showed only needs: spells and came as a single copy at pick 4. Its 0/2 body with {T}: Add {C} does nothing more without that second copy. (cards: Page, Loose Leaf)
- C05 seed 671849 pick 7: Vehicles with Crew do nothing without creatures to crew them ("Crew 2"), but none of these show a creatures need. Captain America's Motorcycle does. My pool ended with 5 Vehicles and 6 Equipment against 15 creatures, and the offers never weighed that. (cards: Sky Cycle, Spire Mechcycle, Air Response Unit)
- C05 seed 395026 pick 4: Both cards only pay off lifegain ("Whenever you gain life, put a +1/+1 counter"), and neither gains life, yet both carry is: lifegain. At pick 4 they came together in one bundle, each counted as the other's support (50%), with no real lifegain source in the bundle or my pool. (cards: Essence Channeler, Unflinching Hortimancer)
- C05 seed 395026 pick 10: "Whenever another nontoken Elf is put into your graveyard ... create a 1/1 green Elf Warrior creature token" plainly wants Elves, and the card data has needs tribe-elf. But the reveal shows needs: - with scores 1→5 and "support if taken 100%", so a dead Elf card was offered as a supported 5 to a pool with one Elf. (cards: Prowess of the Fair)

## Vocabulary proposals

- C01 seed 317604 pick 7: Lluwen needs only graveyard-ability, but its text wants land cards in the graveyard ('Discard a land card: Create a 1/1 ... Worm token for each land card in your graveyard'). No tag says 'lands in graveyard'; Wreck and Rebuild, Temporal Conqueror and Druidic Ritual all return or count lands from the graveyard too. (cards: Lluwen, Imperfect Naturalist)
- C04 seed 458130 pick 4: Several cards care specifically about land cards in the graveyard (Turntimber Sower, Uurg, and in seed 963372 Mole Man, Moloid Master) and I wanted land-milling or land-returning cards (Mulch, Sudden Reclamation, Temporal Conqueror) rather than generic mill; no tag says 'lands in graveyard'. (cards: Turntimber Sower, Uurg, Spawn of Turg)

## Praise: 32 notes
