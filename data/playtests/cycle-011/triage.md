# Triage: cycle-011

10 playtest drafts, 73 findings (48 complaints, 4.8 per draft), 0 site notes in 0 issue(s).

## From Alex (site flags): always act or answer

- none pulled (run tools/feedback.py)

## Card findings two or more critics agree on

- none

## Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)

- **Ertha Jo, Frontier Mentor** (score, 1 critic(s))
  - C01 seed 328170 [high]: Flat 4 although the text is a build-around: 'Whenever you activate an ability that targets a creature or player, copy that ability.' In my pool it doubled Goblin Artillery, Sparksmith, Tar Pitcher and Goblin Fireslinger; alone it is a 4-mana 2/4 plus a 1/1. It already carries needs activated-ability, tap-ability, so only the gap is missing. → `pu=4 ps=7`
- **Goblin Artillery** (score, 1 critic(s))
  - C01 seed 328170 [medium]: Scored 5 flat, same as Torch Slinger, but '{T}: This creature deals 2 damage to any target' is a repeatable removal engine on a 1/3 that kills an x/2 every turn; comparable repeatable removal in these offers (Murderous Redcap, Spitebellows) sits at 7. → `pu=7 ps=7`
- **Shuttle Ace** (tag, 1 critic(s))
  - C01 seed 328170 [medium]: Needs tap-ability, but the card has no {T} ability and doesn't untap anything; its text 'Whenever this creature becomes tapped, you gain 2 life' wants ways to tap it (crew, convoke, saddle), which the vehicles need already covers. → `needs-=tap-ability`
- **Captain Benjamin Sisko** (score, 1 critic(s))
  - C01 seed 307195 [medium]: Scored 4 flat as if its text works, but tokens come only 'for each dilemma you've faced' (modal spells) and the other ability costs {2}{W}{U}{B}{R}{G}, which no limited deck pays. Alone it is a 2-mana 2/2 (filler, 2-3); its tags activated-ability, mana-sink, cast-from-exile come from that five-color ability alone. → `pu=2 ps=4`
- **Arbaaz Mir** (score, 1 critic(s))
  - C02 seed 461109 [medium]: Scored 3 flat, yet 'Whenever Arbaaz Mir or another nontoken historic permanent you control enters, Arbaaz Mir deals 1 damage to each opponent and you gain 1 life' is a historic payoff; my pool held about 20 artifacts and legendaries and the engine still benched it. A payoff that a deck can be built for needs a gap. → `ps=5 needs=artifacts,legendary`
- **Bearded Axe** (score, 1 critic(s))
  - C02 seed 461109 [medium]: 3→4 is compressed: 'Equipped creature gets +1/+1 for each Dwarf, Equipment, and/or Vehicle you control' counts itself, so it is +1/+1 alone and +5/+5 or more in an equipment/vehicle pile; my pool had 10 Equipment and Vehicles and the engine benched it. → `ps=6 needs+=vehicles`
- **Hoarding Ogre** (tag, 1 critic(s))
  - C02 seed 461109 [high]: Wants artifacts, but nothing in the text asks for them: it only makes Treasure when it attacks ('Create a Treasure token'). It is an artifact supplier, not an asker. → `rwants-=artifacts`
- **Fungal Reaches** (score, 1 critic(s))
  - C02 seed 902576 [high]: Scored 4 like a dual land, but it never taps for colored mana: '{T}: Add {C}' and '{1}, Remove X storage counters: Add X mana in any combination of {R} and/or {G}' is a slow storage land, barely playable in limited. It was the 'land in my main color' at pick 2, which held the new rule only on paper. → `pu=2 ps=2`
- **Wandering Champion** (tag, 1 critic(s))
  - C02 seed 902576 [medium]: Wants devotion-R, but the text asks only 'if you control a blue or red permanent': one permanent of either color, not heavy red; any R/W deck meets it with no help. → `rwants-=devotion-R`
- **Zamriel, Seraph of Steel** (score, 1 critic(s))
  - C03 seed 773451 [high]: Scored 8 flat, level with Smaug and Debris Beetle, but without Equipment it is a 4-mana 3/4 flier with no other text; its only ability ('equipped creatures you control have indestructible') does nothing without Equipment, so it is a build-around with the gap missing. → `pu=5 ps=7 needs+=equipment`
- **Unable to Scream** (tag, 1 critic(s))
  - C03 seed 773451 [high]: Tagged needs morph, but 'As long as enchanted creature is face down, it can't be turned face up' is a rider against the opponent's face-down creature; the card is plain 1-mana removal and asks nothing of your deck. → `needs-=morph`
- **Vantress Gargoyle** (tag, 1 critic(s))
  - C03 seed 773451 [high]: Its restriction reads 'can't attack unless defending player has seven or more cards in their graveyard', i.e. it counts the opponent's graveyard, yet its needs are graveyard and mill (self). The tag the vocabulary defines for this is opp-mill. → `needs+=opp-mill needs-=graveyard`
- **Unshakable Tail** (score, 1 critic(s))
  - C03 seed 773451 [medium]: Equal 5/5 although its text is a self-mill payoff: 'Whenever one or more creature cards are put into your graveyard from your library, investigate', plus Clue-fuelled recursion. Alone it is a 3-mana 3/2 that surveils; in my mill pool it is a card-advantage engine, so the gap is missing. → `pu=4 ps=6`
- **Pollywog Symbiote** (score, 1 critic(s))
  - C03 seed 773451 [medium]: Its whole text is about mutate ('Each creature spell you cast costs {1} less ... if it has mutate', loot when you cast one), and its need has:creature+mutate is right, but it is scored 2 flat, so the engine does not treat it as a build-around and offered it at pick 10 with no mutate card in the bundle or pool. → `pu=2 ps=4`
- **Jeskai Runemark** (tag, 1 critic(s))
  - C03 seed 773451 [medium]: Tagged needs devotion-W, but the text asks for one permanent: 'has flying as long as you control a red or white permanent'. That is not devotion (which counts mana symbols) and a red permanent satisfies it too. → `needs-=devotion-W needs+=has:permanent+red|white`
- **Isolated Watchtower** (cull, 1 critic(s))
  - C03 seed 248791 [medium]: First printed in Commander 2018; it taps only for {C} and its ability works 'only if an opponent controls at least two more lands than you', a multiplayer catch-up clause that almost never applies one-on-one. It filled the land seat at pick 4 for a mono-green pool. → `cull`
- **Patchwork Banner** (score, 1 critic(s))
  - C03 seed 248791 [medium]: Scored 4 flat although it needs tribe-any: 'Creatures you control of the chosen type get +1/+1' on top of a mana rock is an anthem in a tribal deck. With 16 Elves the engine's own build benched it, so the missing gap shows in the deck. → `pu=4 ps=6`
- **Crown of Skemfar** (score, 1 critic(s))
  - C03 seed 248791 [medium]: 2→4 undersells a tribal payoff: 'Enchanted creature gets +1/+1 for each Elf you control' and it returns from the graveyard for {2}{G}. With four Elves out it is +4/+4 and reach; the engine benched it from a 16-Elf deck. Tribal 'matters' cards deserve the full range (scoring guide section 10). → `ps=6`
- **Ambush Commander** (score, 1 critic(s))
  - C03 seed 248791 [medium]: 4→5 is compressed: 'Forests you control are 1/1 green Elf creatures' means each Forest also gets every Elf lord's bonus (Imperious Perfect, two Elvish Clancallers in my pool), turning eight Forests into an army, plus a sac-an-Elf pump outlet. A tribal build-around of this size should have a bigger gap. → `pu=4 ps=7`
- **Powerstone Fracture** (score, 1 critic(s))
  - C04 seed 568915 [medium]: Scored 4 with no gap, though it is a 2-mana 'Destroy target creature or planeswalker' that costs a sacrifice. Comparable cards in the same offers have gaps: Worthy Cost 4→6 and Stir Up Trouble 6→7. With fodder from tokens or death triggers it is premium removal. → `ps=6`
- **Sifter of Skulls** (tag, 1 critic(s))
  - C05 seed 187649 [high]: Stored need is sacrifice (shown as 'needs: tokens, sac-outlet'), but the text only triggers on 'another nontoken creature you control dies'; token fodder never makes a Scion, so the gap rests on supply that cannot trigger it. → `needs-=sacrifice`
- **Yggdrasil, Rebirth Engine** (tag, 1 critic(s))
  - C05 seed 187649 [high]: Tagged needs graveyard, but it fills nothing from the graveyard: on entering it 'exile[s] all creature cards from your graveyard' and then reanimates only cards 'exiled with Yggdrasil' from the library; self-mill is irrelevant or harmful. It wants a creature-dense deck only. → `needs-=graveyard`
- **Anvil of Bogardan** (cull, 1 critic(s))
  - C05 seed 187649 [medium]: 'At the beginning of each player's draw step, that player draws an additional card, then discards a card' is fully symmetric; in a 1v1 40-card limited game it gives no advantage for 2 mana and a card. It sat in a bundle with Universal Solvent as filler. → `cull`
- **Deadly Alliance** (score, 1 critic(s))
  - C05 seed 863666 [medium]: 'Costs {1} less ... for each creature in your party': a 5-mana instant kill alone, a 1-2 mana one with a party. It has the computed party need but equal scores (5→5); a cost reducer on removal deserves a gap. → `pu=4 ps=6`
- **Ridged Kusite** (cull, 1 critic(s))
  - C05 seed 863666 [medium]: '{1}{B}, {T}, Discard a card: Target creature gets +1/+0 and gains first strike' on a 1-mana 1/1: costs a card per use for a tiny trick; scored 2 and not worth a deck slot in this format. → `cull`

## Offer-logic findings (hypotheses for experiments)

- C01 seed 307195 pick 9: A minor graveyard thread (Shower of Coals threshold, Mind Drill Assailant, Dewdrop Cure) got a thread bundle at picks 2-11, mostly piles of rummagers: pick 9 B was Famished Foragers, Bitter Reunion, Highway Robbery, three discard outlets with no payoff in the bundle, in a pool that had become RW removal. The slot pulled toward filler instead of the deck.
- C01 seed 307195 pick 5: Pick 5 for a white-led pool (7 W cards) offered one white card (Regal Bunnicorn); the rest was a blue surveil pile, Fascination/Cryptic Serpent and a red bundle. Pick 9 was another non-choice: all three bundles were filler (values 21/21/19), so the power drafter took a partner pair half of which was off-color.
- C02 seed 461109 pick 0: Only two lands in twelve offers (Drossforge Bridge at pick 5, Valgavoth's Lair at pick 10), none at picks 2-3, against the 'about a third of offers' target; Drossforge Bridge makes B/R for a R/W pool, so only one of its colors helped.
- C02 seed 902576 pick 5: After pick 4 my R/W pool held 3 creatures in 12 cards; pick 5 offered 3 creatures in 9 cards (one off-color Windrider Wizard) while two bundles led with removal (Command the Storm, Improvised Club) for a pool that already had three removal spells. Bodies were the need and were thin.
- C02 seed 902576 pick 10: Mirrorpool was the land in an otherwise R/W spells bundle; it taps only for {C} and both abilities cost {C}, so it neither fixes nor fits a two-color R/W deck. (cards: Mirrorpool)
- C03 seed 773451 pick 6: Bundle C was a 'plan/package theme=devotion-W' (Gwyllion Hedge-Mage, Jeskai Runemark, Lurrus of the Dream-Den) for a pool of 15 UB cards and no white card; the theme is not in my pool and Runemark wants a red or white permanent I never had. A theme bundle that is not the pool's theme, built round a color the pool lacks.
- C03 seed 248791 pick 4: The tribe-elf thread bundle at pick 4 carried Mirror Entity, a white card, into a pool of nine green cards and no white; it is a changeling so it counts as an Elf, but this cycle's rule is that a theme's bundles come in the pool's colors, and a mono-white 3-drop cannot be cast here. (cards: Mirror Entity)
- C04 seed 481820 pick 2: The new land rule failed here. The pick-2 land was Blossoming Sands ({G} or {W}), but my pool's main color was red (Jaya's Greeting, Zell Dincht, plus Sacred Peaks for R/W). The land can't make red, and its bundle (Get Lost, Eastfarthing Farmer) had no red card either. Red was only touched by the R/W land, so the main-color test may be counting the white from Sacred Peaks. (cards: Blossoming Sands)
- C04 seed 481820 pick 4: Bundle A was offered as theme=tribe-human to a R/W Humans pool, but it was built around Kogla ({3}{G}{G}{G}), whose only Human text is '{1}{G}: Return target Human you control', plus a green Saga. Only Keldon Warcaller was a castable Human. The real Human bundle (C) was right beside it, so this slot was wasted. (cards: Kogla, the Titan Ape)
- C05 seed 187649 pick 3: No land in any bundle at picks 2 and 3 (and none until pick 4's Drowner MDFC), so the new rule that a land at picks 2-3 makes the pool's main color could not be observed. Lands overall were 3 of 12 offers (Drowned Jungle P4, Dimir Guildgate P8, Gaseous Anomaly P9), close to the one-third target.
- C05 seed 187649 pick 12: Old-card cull check: 17 of 108 offered cards were first printed 1993-2014 (16%, below the pool's ~33%), but weak ones still showed up (Voltaic Key 1→3, Vastwood Animist 1→3, Amoeboid Changeling 1→2, Anvil of Bogardan 3, Nantuko Husk 2→4). Rarer, not gone.
- C05 seed 863666 pick 7: I started red at pick 6 with three real red cards and had Treasure Dredger and Hot Dog Cart for fixing; in the six offers after (picks 7-12, 54 cards) there was no red card except the hybrid Fearsome Goblin Pair, and the only land for it was Thriving Moor at pick 10. The third-color-keeps-support rule did not hold. (cards: Devil's Play, Sorcerer Class, Óin the Brave)
- C05 seed 863666 pick 3: Again no land at picks 2 and 3, so the land-at-2-3 rule went untested in both my drafts. Only two land offers in twelve picks (Arguel's Blood Fast MDFC P7, Thriving Moor P10), below the one-third target, in a pool that was splashing.
- C05 seed 863666 pick 12: The engine's suggested build is 'UB splash R — NOT viable, 10 creatures' while benching playable creatures (Gravelgill Axeshark, Piper Wright, Fugitive Droid, Tah-Crop Skirmisher, Óin) in favour of spells, and its splash includes Sorcerer Class, whose cast and every level cost {U}{R}: not a splash card. (cards: Sorcerer Class, Gravelgill Axeshark, Piper Wright, Publick Reporter, Fugitive Droid)
- C05 seed 863666 pick 12: Old-card cull check: 28 of 108 offered cards were first printed 1993-2014 (26%), with weak ones still frequent (Soldevi Adnate 2, Ridged Kusite 2, Aerial Formation 2, Shadow Alley Denizen 2→3, Uktabi Drake 3, Slith Firewalker 3). Weak old cards are not yet clearly rarer in this seed.

## Rule findings (a computed tag fired wrongly or failed to fire)

- C01 seed 328170 pick 5: Not tagged heroic although its first mode is 'Untap target creature. It gets +1/+0 and gains indestructible' - a spell aimed at your own creature. As a result Anax and Cymede (needs heroic) showed 'supported 0%' in the engine's build with Moment of Valor in the deck. (cards: Moment of Valor)
- C02 seed 461109 pick 1: Computed is-tag evasion-granting (hence a saboteur need) fires on the self-copy clause 'becomes a copy of up to one other target creature ... except ... he's 4/4, and he has flying'; Hulkling gives no other creature evasion. (cards: Hulkling, Young Avenger)
- C02 seed 902576 pick 2: The auto-land scorer ('auto: multicolor land') gives Time Spiral storage lands 4 because they list two colors, while hand-scored storage lands sit at 1-2 (Saprazzan Cove 2, Fountain of Cho 2) and even auto-land Saltcrusted Steppe is 2. (cards: Fungal Reaches)
- C04 seed 568915 pick 9: Text that says 'sacrifice an artifact or creature' is read as an artifact-only cost, so it never gets sac-outlet. Powerstone Fracture ('As an additional cost to cast this spell, sacrifice an artifact or creature'), Phantom Train ('Sacrifice another artifact or creature:') and Stir Up Trouble have no sac-outlet, while Worthy Cost and Death Bomb have it. All 45 cards in cards.json with this wording lack sac-outlet. (cards: Powerstone Fracture, Phantom Train, Stir Up Trouble)
- C04 seed 481820 pick 2: Getaway Car is tagged bounce and interaction, but it only returns 'up to one target creature that crewed it this turn', which is my own creature (that's why its etb need is right). The bounce rule leaves out 'you control' but not 'that crewed it'. (cards: Getaway Car)
- C05 seed 187649 pick 3: Cards whose trigger says 'nontoken creature ... dies' carry the sacrifice need, and sacrifice counts token makers as support, so they are bundled with tokens that do nothing for them. (cards: Sifter of Skulls)

## Vocabulary proposals

- C01 seed 307195 pick 2: No tag for modal spells. The dilemma cards ('You face a dilemma as you choose one or more modes for a spell or ability') - Captain Benjamin Sisko, Seven of Nine, Melkotian Adjudicator, Elim Garak, Simple Tailor, Obsidian Order Operative, Jett Reno, The Caretaker - all have empty needs, though modal spells (Battle Menu, Moment of Valor, Thorin's Last Stand were in my offers) are what they want. (cards: Captain Benjamin Sisko)
- C05 seed 187649 pick 10: Several cards in this draft want nontoken creatures to die or be exploited ('another nontoken creature you control dies', 'leaves the battlefield', 'exploits a nontoken creature'); I had to describe this as 'real creatures as fodder, recursive bodies like Gollum/Bloodghast', which no tag says. (cards: Sifter of Skulls, Rat King, Pale Piper, Skull Skaab)

## Praise: 25 notes
