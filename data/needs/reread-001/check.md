# Supplier test: reread-001

3170 cards with a need or want; 3091 put to the test (12364 cards named, 89 not in the pool).
**2858 of 3091 pass** (92%): the engine brings every card the reader said passes and none of the near-misses.

On the cards as the engine ends up with them (every need the card carries, after the text rules): **2654 of 3091** (86%) bring every card that passes and no near-miss.

A **leak** is a near-miss the engine would bring: the need is too broad for this card, or the tag's rule is too loose. A **miss** is a card that passes the reader's test and the engine would not bring: the need is too narrow or wrong, or the tag's rule lacks a case. Fix the need on the card when one card is off; fix the rule when a tag leaks or misses for many.

## By need, most failures first

### `removal` (52 cards tested; 80 leaks, 0 misses)
- leak: Pacifism (for Legolas, Counter of Kills: a card that kills an opponent's creature)
- leak: Journey to Nowhere (for Legolas, Counter of Kills: a card that kills an opponent's creature)
- leak: Pacifism (for Lurking Skirge: a card that kills an opponent's creature)
- leak: Journey to Nowhere (for Lurking Skirge: a card that kills an opponent's creature)
- leak: Pacifism (for Vren, the Relentless: a spell that kills an opponent's creature)
- leak: Journey to Nowhere (for Vren, the Relentless: a spell that kills an opponent's creature)
- leak: Pacifism (for Kraven the Hunter: kills an opponent's creature (their biggest))
- leak: Journey to Nowhere (for Kraven the Hunter: kills an opponent's creature (their biggest))
- leak: Pacifism (for Blacksnag Buzzard: kills a creature before I cast this)
- leak: Journey to Nowhere (for Blacksnag Buzzard: kills a creature before I cast this)
- leak: Pacifism (for Toshiro Umezawa: kills an opponent's creature)
- leak: Journey to Nowhere (for Toshiro Umezawa: kills an opponent's creature)

### `interaction` (17 cards tested; 20 leaks, 0 misses)
- leak: Wrath of God (for Duelist of the Mind: a spell or ability targeting the opponent or their permanent)
- leak: Wrath of God (for Intimidation Campaign: a spell or ability of mine that targets an opponent or their stuff)
- leak: Wrath of God (for Bandit's Haul: a spell or ability of mine that targets an opponent or their stuff)
- leak: Wrath of God (for Blood Hustler: a spell or ability of mine that targets an opponent or their stuff)
- leak: Wrath of God (for Marauding Sphinx: a card that targets an opponent or their things)
- leak: Pyroclasm (for Lazav, Familiar Stranger: a spell or ability that targets an opponent or their things)
- leak: Wrath of God (for Omenport Vigilante: a spell or ability that targets an opponent or their things)
- leak: Wrath of God (for Hardbristle Bandit: a spell or ability that targets an opponent or their things)
- leak: Pyroclasm (for Marchesa, Dealer of Death: a spell or ability of mine that targets an opponent or their things)
- leak: Pyroclasm (for Gisa, the Hellraiser: a spell or ability of mine that targets an opponent or their things)
- leak: Pyroclasm (for Deepmuck Desperado: a card of mine that targets an opponent or something they control)
- leak: Pyroclasm (for Slickshot Vault-Buster: a card of mine that targets an opponent or something they control)

### `sacrifice` (155 cards tested; 10 leaks, 9 misses)
- leak: Raise the Alarm (for The Balrog, Durin's Bane: a permanent of mine that sacrifices itself or is sacrificed this turn)
- leak: Dragon Fodder (for Skittering Precursor: a nontoken permanent of mine that gets sacrificed)
- leak: Raise the Alarm (for Bloodbriar: a permanent of mine that gets sacrificed: Treasure, Food or a self-sacrificing card)
- leak: Raise the Alarm (for Sorcerer's Broom: a permanent of mine that gets sacrificed: Treasure, Food or a self-sacrificing card)
- leak: Raise the Alarm (for Carmen, Cruel Skymarcher: a permanent of mine that gets sacrificed: Treasure, Food or a self-sacrificing card)
- leak: Raise the Alarm (for Zhao, Ruthless Admiral: a permanent of mine that gets sacrificed: Treasure, Food or a self-sacrificing card)
- leak: Raise the Alarm (for Evendo Brushrazer: a nontoken permanent of yours that sacrifices itself or can be sacrificed)
- leak: Raise the Alarm (for Renegade Rallier: a way for a permanent of mine to leave the battlefield on my turn)
- leak: Raise the Alarm (for Pyre-Sledge Arsonist: a permanent of mine I sacrifice this turn (Treasure, Clue, Food, sacrifice cost))
- leak: Raise the Alarm (for Genku, Future Shaper: a nontoken permanent of mine that leaves the battlefield (sacrifices itself, blinks, bounces))
- miss: Murder (for Ichor Shade: an artifact or creature that goes to a graveyard from the battlefield on my turn)
- miss: Evolving Wilds (for Skittering Precursor: a nontoken permanent of mine that gets sacrificed)
- miss: Mogg Fanatic (for Skittering Precursor: a nontoken permanent of mine that gets sacrificed)
- miss: Evolving Wilds (for Long Feng, Grand Secretariat: a creature or land of mine that goes to the graveyard cheaply)
- miss: Evolving Wilds (for Evendo Brushrazer: a nontoken permanent of yours that sacrifices itself or can be sacrificed)
- miss: Mind Stone (for Evendo Brushrazer: a nontoken permanent of yours that sacrifices itself or can be sacrificed)
- miss: Evolving Wilds (for Renegade Rallier: a way for a permanent of mine to leave the battlefield on my turn)
- miss: Chromatic Star (for Genku, Future Shaper: a nontoken permanent of mine that leaves the battlefield (sacrifices itself, blinks, bounces))
- miss: Cloudshift (for Genku, Future Shaper: a nontoken permanent of mine that leaves the battlefield (sacrifices itself, blinks, bounces))

### `counter-giver` (50 cards tested; 1 leaks, 13 misses)
- leak: Grim Affliction (for Fetid Gargantua: a card that puts +1/+1 counters on a target creature of mine)
- miss: Ainok Bond-Kin (for Moss-Pit Skeleton: a card that puts +1/+1 counters on any creature I control)
- miss: Ainok Bond-Kin (for Benthic Biomancer: a card that puts +1/+1 counters on another creature of mine repeatedly)
- miss: Ainok Bond-Kin (for Ant-Man, Colony Commander: a card that puts a +1/+1 counter on a creature of mine)
- miss: Ainok Bond-Kin (for Casey Jones, Back Alley Brute: a card that puts a +1/+1 counter on a creature of mine)
- miss: Ainok Bond-Kin (for Stalwart Successor: a card that puts a counter on a creature of mine)
- miss: Experiment One (for Fairgrounds Trumpeter: a card that puts a +1/+1 counter on a permanent of mine)
- miss: Experiment One (for Pir, Imaginative Rascal: a card that puts counters on my permanents)
- miss: Experiment One (for Lord Jyscal Guado: a card that puts a counter on a creature of mine)
- miss: Ainok Bond-Kin (for Mikey & Leo, Chaos & Order: a card that puts any counter on a creature I control, itself included)
- miss: Ainok Bond-Kin (for Enduring Scalelord: a +1/+1 counter landing on another creature of mine, self-growers included)
- miss: Unburied Earthcarver (for Danny Pink: anything that puts a counter of any kind on a creature of mine, its own included)
- miss: Unburied Earthcarver (for Earth Kingdom General: a card of mine that puts +1/+1 counters on a creature)

### `etb` (205 cards tested; 0 leaks, 14 misses)
- miss: Ichor Wellspring (for Don & Leo, Problem Solvers: an artifact or creature of mine with an enters ability)
- miss: Ichor Wellspring (for Nahiri's Resolve: a nontoken creature or artifact of mine with an enters ability)
- miss: Oblivion Ring (for Silver Surfer, Cosmic Voyager: a permanent of mine with an enters ability)
- miss: Oblivion Ring (for Alchemist's Retrieval: a permanent of mine with an enters ability)
- miss: Oblivion Ring (for Cloudstone Curio: a permanent of mine with an enters ability)
- miss: Ichor Wellspring (for Teferi's Time Twist: a permanent of mine with an enters trigger)
- miss: Ichor Wellspring (for Venser, the Sojourner: a permanent of mine with an enters trigger)
- miss: Ichor Wellspring (for Aviary Mechanic: a permanent of mine with an enters trigger)
- miss: Ichor Wellspring (for Ambrosia Whiteheart: a permanent of mine with an enters trigger)
- miss: Oblivion Ring (for Shepherd of the Flock // Usher to Safety: a permanent of mine with an enters ability)
- miss: Oblivion Ring (for Aether Tradewinds: a permanent of mine with an enters ability)
- miss: Oblivion Ring (for Forum Familiar: a permanent of mine with an enters ability)

### `spells` (480 cards tested; 13 leaks, 0 misses)
- leak: Bonecrusher Giant // Stomp (for Ardent Dustspeaker: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Flood of Recollection: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Festival of Embers: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Leyline Dowser: an instant or sorcery card in your library to mill and take)
- leak: Bonecrusher Giant // Stomp (for Gather the Pack: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Wisdom of Ages: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Mysterious Stranger: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Fiery Impulse: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Infinite Diversity: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Maestros Ascendancy: an instant or sorcery card in your graveyard)
- leak: Bonecrusher Giant // Stomp (for Pieces of the Puzzle: an instant or sorcery card in your library)
- leak: Bonecrusher Giant // Stomp (for Snapcaster Mage: an instant or sorcery card in your graveyard)

### `death-trigger` (40 cards tested; 0 leaks, 13 misses)
- miss: Sakura-Tribe Elder (for Adipose Offspring: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Vivisection: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Mockery of Nature: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Abundant Maw: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Drownyard Behemoth: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Lashweed Lurker: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Elder Deep-Fiend: a creature of mine that leaves value behind when it dies)
- miss: Sakura-Tribe Elder (for Eldritch Evolution: a creature of mine that leaves value when it dies)
- miss: Sakura-Tribe Elder (for Disciple of Freyalise // Garden of Freyalise: a creature of mine that leaves value when it dies)
- miss: Sakura-Tribe Elder (for Kazuul's Fury // Kazuul's Cliffs: a creature of mine that leaves value when it dies)
- miss: Sakura-Tribe Elder (for Nahiri's Sacrifice: a creature or artifact of yours with mana value above 0 that leaves value when it dies)
- miss: Sakura-Tribe Elder (for Burnt Offering: a creature of yours with mana value above 0 that leaves value when it dies)

### `has:card+sac-outlet|artifact-tokens|sacrifice` (6 cards tested; 2 leaks, 6 misses)
- leak: Raise the Alarm (for Fatal Push: a permanent of yours you can make leave the battlefield on your turn)
- leak: Raise the Alarm (for Foot Mystic: a permanent of yours you can make leave the battlefield on your turn)
- miss: Murder (for Elegy Acolyte: a card that makes a nonland permanent leave the battlefield on my turn)
- miss: Murder (for Super Shredder: a card that makes any permanent leave the battlefield)
- miss: Doom Blade (for Alpharael, Stonechosen: a card that removes, bounces or sacrifices a nonland permanent)
- miss: Unsummon (for Alpharael, Stonechosen: a card that removes, bounces or sacrifices a nonland permanent)
- miss: Evolving Wilds (for Fatal Push: a permanent of yours you can make leave the battlefield on your turn)
- miss: Evolving Wilds (for Foot Mystic: a permanent of yours you can make leave the battlefield on your turn)

### `card-draw` (5 cards tested; 8 leaks, 0 misses)
- leak: Impulse (for Iron Man, Armored Avenger: makes me draw an extra card)
- leak: Anticipate (for Iron Man, Armored Avenger: makes me draw an extra card)
- leak: Impulse (for Immortus, Master of Eternity: a card that draws me cards on my turn)
- leak: Ponder (for Immortus, Master of Eternity: a card that draws me cards on my turn)
- leak: Satyr Wayfinder (for June, Bounty Hunter: a card that draws me an extra card on my turn)
- leak: Impulse (for Tamiyo, Inquisitive Student // Tamiyo, Seasoned Scholar: a card that draws me a card)
- leak: Impulse (for Reg Barclay, Fidgety Fantasist: a card that draws me a card each turn)
- leak: Crimson Operative (for Reg Barclay, Fidgety Fantasist: a card that draws me a card each turn)

### `noncreature` (252 cards tested; 7 leaks, 0 misses)
- leak: Counterspell (for Mister Fantastic: a noncreature spell I cast on my turn before combat)
- leak: Bonesplitter (for Namor the Sub-Mariner: a noncreature spell of mine with a blue mana symbol)
- leak: Lightning Bolt (for Namor the Sub-Mariner: a noncreature spell of mine with a blue mana symbol)
- leak: Lightning Bolt (for Namor the Sub-Mariner: a noncreature spell of mine with blue mana symbols in its cost)
- leak: Bonesplitter (for Namor the Sub-Mariner: a noncreature spell of mine with blue mana symbols in its cost)
- leak: Shock (for Namor the Sub-Mariner: a noncreature spell with {U} in its mana cost)
- leak: Bonesplitter (for Namor the Sub-Mariner: a noncreature spell with {U} in its mana cost)

### `creatures` (14 cards tested; 0 leaks, 6 misses)
- miss: Raise the Alarm (for Disruptor of Currents: a creature of mine to tap for convoke)
- miss: Raise the Alarm (for Jugan Defends the Temple // Remnant of the Rising Star: a creature of mine entering the battlefield)
- miss: Raise the Alarm (for Warrior's Resolve: a creature I can attack with beside a bigger one)
- miss: Raise the Alarm (for Abzan Ascendancy: many creatures of mine on the battlefield)
- miss: Raise the Alarm (for Omni-Changeling: a creature I control to tap for convoke)
- miss: Raise the Alarm (for Gandalf, White Rider: many creatures of mine on the battlefield)

### `sac-outlet` (240 cards tested; 0 leaks, 6 misses)
- miss: Thraben Inspector (for Vito, Fanatic of Aclazotz: a card of mine that sacrifices a permanent of mine (Treasure, Food, Clue, sac cost))
- miss: Thraben Inspector (for Mayhem Devil: a card of mine that sacrifices a permanent (Treasure, Food, Clue, sac cost))
- miss: Thraben Inspector (for Mazirek, Kraul Death Priest: a card of mine that sacrifices a permanent (Treasure, Food, Clue, sac cost))
- miss: Strike It Rich (for Giant Fly: a card of mine that sacrifices a permanent: an outlet, Treasure, Food or Clue)
- miss: Cloudshift (for Flaming Fist Officer: an effect that makes another creature of yours leave the battlefield, repeatably)
- miss: Mind Stone (for Ashnod the Uncaring: an artifact or creature of mine with a non-mana ability that sacrifices a permanent)

### `tribe-any` (4 cards tested; 5 leaks, 1 misses)
- leak: Grizzly Bears (for Species Specialist: a creature of the named type that dies)
- leak: Llanowar Elves (for Species Specialist: a creature of the named type that dies)
- leak: Grizzly Bears (for Pyre of Heroes: a creature card sharing a creature type with another of mine, one mana value higher)
- leak: Llanowar Elves (for Roaming Throne: a creature of mine sharing the chosen type with a triggered ability)
- leak: Grizzly Bears (for Roaming Throne: a creature of mine sharing the chosen type with a triggered ability)
- miss: Raise the Alarm (for Species Specialist: a creature of the named type that dies)

### `mill` (104 cards tested; 0 leaks, 4 misses)
- miss: Faithless Looting (for Child of the Volcano: a card that puts a permanent card into my graveyard from anywhere)
- miss: Merfolk Looter (for Season of Loss: a card that puts my own creature cards into my graveyard)
- miss: Merfolk Looter (for Terror Tide: a card that puts my own permanent cards into my graveyard)
- miss: Merfolk Looter (for Rakshasa's Disdain: a card that puts my own cards from library or hand into my graveyard)

### `treasure` (7 cards tested; 0 leaks, 4 misses)
- miss: Thraben Inspector (for Juri, Master of the Revue: a permanent of mine that sacrifices itself or gets sacrificed by its own ability)
- miss: Thraben Inspector (for Michelangelo, Game Master: a permanent of mine that leaves the battlefield on my turn)
- miss: Thraben Inspector (for Rat King, Verminister: a permanent of mine that leaves the battlefield on my turn)
- miss: Thraben Inspector (for Magik, Illyana Rasputin // Darkchild, Demon Uncaged: a permanent of mine that sacrifices itself or gets sacrificed by its own ability)

### `has:card+counter-giver|equipment|auras` (22 cards tested; 0 leaks, 4 misses)
- miss: Ainok Bond-Kin (for Biorganic Carapace: a creature of mine with a counter, Aura or Equipment on it)
- miss: Ainok Bond-Kin (for Envoy of the Ancestors: a creature of mine with a counter, Aura or Equipment on it)
- miss: Ainok Bond-Kin (for One with the Kami: an Equipment, an Aura I put on my creature, or a counter on my creature)
- miss: Ainok Bond-Kin (for Akki Ember-Keeper: an Equipment, an Aura I put on my creature, or a counter on my creature)

### `cast-from-exile` (3 cards tested; 0 leaks, 4 misses)
- miss: Banishing Light (for Ranar the Ever-Watchful: a card of mine that exiles itself from my hand or exiles a permanent from the battlefield)
- miss: Bonecrusher Giant // Stomp (for The Thirteenth Doctor: a card I can cast from somewhere other than my hand)
- miss: Misthollow Griffin (for Food Chain: a creature of mine that can be cast again after being exiled)
- miss: Eternal Scourge (for Food Chain: a creature of mine that can be cast again after being exiled)

### `steal` (1 cards tested; 2 leaks, 2 misses)
- leak: Threaten (for Agent of Treachery: a card that permanently gains control of an opponent's permanent)
- leak: Act of Treason (for Agent of Treachery: a card that permanently gains control of an opponent's permanent)
- miss: Control Magic (for Agent of Treachery: a card that permanently gains control of an opponent's permanent)
- miss: Mind Control (for Agent of Treachery: a card that permanently gains control of an opponent's permanent)

### `tokens` (398 cards tested; 3 leaks, 0 misses)
- leak: Thopter Foundry (for Ugin's Construct: a cheap colored permanent of mine I am happy to lose)
- leak: Raise the Alarm (for Light 'Em Up: a creature token of mine with power 2 or more)
- leak: Dragon Fodder (for Light 'Em Up: a creature token of mine with power 2 or more)

### `graveyard` (36 cards tested; 0 leaks, 3 misses)
- miss: Evolving Wilds (for Wickerfolk Thresher: a card that puts cards of several types into my graveyard)
- miss: Evolving Wilds (for Reaper of Flight Moonsilver: cards of four or more types reaching your graveyard)
- miss: Evolving Wilds (for Geist of the Lonely Vigil: cards of four or more types reaching your graveyard)

### `artifacts` (8 cards tested; 0 leaks, 3 misses)
- miss: Strike It Rich (for Tempestra, Dame of Games: an artifact I'm glad to sacrifice)
- miss: Thraben Inspector (for Atog: an artifact of yours cheap to lose)
- miss: Thraben Inspector (for Synth Infiltrator: an artifact of mine on the battlefield)

### `reanimation` (2 cards tested; 0 leaks, 3 misses)
- miss: Ephemerate (for Satoru, the Infiltrator: a card of mine that puts a nontoken creature onto the battlefield without casting it)
- miss: Cloudshift (for Preston, the Vanisher: a card that puts a nontoken creature of mine onto the battlefield without casting it)
- miss: Ninja of the Deep Hours (for Preston, the Vanisher: a card that puts a nontoken creature of mine onto the battlefield without casting it)

### `has:creature+attack-trigger|tap-ability` (1 cards tested; 1 leaks, 2 misses)
- leak: Llanowar Elves (for Lwaxana Troi, Charming Guest: a creature of mine with a triggered ability that fires again while it stays in play)
- miss: Kessig Flamebreather (for Lwaxana Troi, Charming Guest: a creature of mine with a triggered ability that fires again while it stays in play)
- miss: Soul Warden (for Lwaxana Troi, Charming Guest: a creature of mine with a triggered ability that fires again while it stays in play)

### `counters` (336 cards tested; 0 leaks, 2 misses)
- miss: Thallid (for Bribe Taker: a permanent of mine that carries counters)
- miss: Proud Pack-Rhino (for Exotic Pets: a card of mine that puts counters of any kind on my creatures)

### `burn` (2 cards tested; 2 leaks, 0 misses)
- leak: Pyroclasm (for Grim Repriser: a card that deals noncombat damage to an opponent)
- leak: Flametongue Kavu (for Grim Repriser: a card that deals noncombat damage to an opponent)

### `has:instant|sorcery+mv<=3` (8 cards tested; 2 leaks, 0 misses)
- leak: Mind Rot (for Storm of Memories: an instant or sorcery card with mana value 3 or less in my graveyard)
- leak: Mind Rot (for Forger's Foundry: an instant or sorcery with mana value 3 or less)

### `has:creature+death-trigger` (3 cards tested; 0 leaks, 2 misses)
- miss: Rotlung Reanimator (for Knight of the Last Breath: a nontoken creature of mine that pays out when it dies)
- miss: Rotlung Reanimator (for Herigast, Erupting Nullkite: a creature of mine that leaves value when it dies)

### `lifegain` (3 cards tested; 0 leaks, 2 misses)
- miss: Ajani's Pridemate (for Exemplar of Light: a card that gains me life, ideally repeatedly)
- miss: Ajani's Pridemate (for Dina, Soul Steeper: a card that gains me life repeatedly)

### `has:land+etb` (1 cards tested; 0 leaks, 2 misses)
- miss: Khalni Garden (for Living Tsunami: a land of mine whose enters ability pays again when replayed)
- miss: Sejiri Refuge (for Living Tsunami: a land of mine whose enters ability pays again when replayed)

### `has:card+tokens|artifact-tokens` (4 cards tested; 2 leaks, 0 misses)
- leak: Doomed Traveler (for Arcade Cabinet: a card that makes a token of any kind (creature, Treasure, Food, Clue))
- leak: Doomed Traveler (for Rat King, Pale Piper: a token of mine of any kind)

### `heroic` (4 cards tested; 1 leaks, 1 misses)
- leak: Rancor (for Orvar, the All-Form: an instant or sorcery that targets a permanent I control)
- miss: Unsummon (for Orvar, the All-Form: an instant or sorcery that targets a permanent I control)

### `has:creature+etb` (150 cards tested; 1 leaks, 0 misses)
- leak: Elvish Visionary (for Silver Drake: a white or blue creature of mine with an enters ability)

### `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper` (19 cards tested; 0 leaks, 1 misses)
- miss: Pacifism (for Tiller of Flesh: a spell I cast that targets a permanent)

### `ring` (4 cards tested; 0 leaks, 1 misses)
- miss: Bill the Pony (for Gollum, Patient Plotter: a card that has the Ring tempt me or rewards the Ring-bearer)

### `has:card+mv>=4` (1 cards tested; 1 leaks, 0 misses)
- leak: Gravedigger (for The Emperor of Palamecia // The Lord Master of Hell: a noncreature spell of mine that costs four or more mana)

### `buff` (6 cards tested; 1 leaks, 0 misses)
- leak: Glorious Anthem (for Bloodshot Trainee: a card that raises this creature's power by 2 or more)

### `artifact-tokens` (6 cards tested; 0 leaks, 1 misses)
- miss: Ornithopter (for Filigree Vector: an artifact of mine, card or token, cheap to lose)

### `has:enchantment+etb` (3 cards tested; 0 leaks, 1 misses)
- miss: Pacifism (for Shimmerwing Chimera: an enchantment of mine that does something when cast again)

### `graveyard-ability` (22 cards tested; 0 leaks, 1 misses)
- miss: Gurmag Angler (for Fuming Effigy: a card of mine that moves cards out of my graveyard)

### `auras` (2 cards tested; 0 leaks, 1 misses)
- miss: Pacifism (for Pearl-Ear, Imperial Advisor: an Aura I control)

### `has:permanent+counters|charge-counters|oil|time-counters|minus-counters` (2 cards tested; 0 leaks, 1 misses)
- miss: Gadwick's First Duel (for O'aka, Traveling Merchant: a nonland permanent of mine with a counter I can spare)

### `high-toughness` (3 cards tested; 0 leaks, 1 misses)
- miss: Grizzly Bears (for Catapult Fodder // Catapult Captain: a creature of mine with toughness greater than power)

### `has:artifact|legendary|saga+etb` (1 cards tested; 0 leaks, 1 misses)
- miss: Those Old Scientists (for Sentinel of the Pearl Trident: an artifact, legendary or Saga of mine with an enters or chapter ability)

### `has:instant|sorcery|artifact|enchantment+mv>=3` (1 cards tested; 0 leaks, 1 misses)
- miss: Pacifism (for Jin-Gitaxias // The Great Synthesis: a noncreature spell I cast with mana value 3 or more)

### `legendary` (2 cards tested; 0 leaks, 1 misses)
- miss: Thraben Inspector (for Gandalf the White: a legendary or artifact permanent of mine whose entering or leaving triggers something)

### `has:creature+pow<=1` (1 cards tested; 0 leaks, 1 misses)
- miss: Raise the Alarm (for Arnyn, Deathbloom Botanist: a creature of mine with power or toughness 1 or less)

### `pays-life` (1 cards tested; 0 leaks, 1 misses)
- miss: Dark Confidant (for Intermediate Chirography: a card that makes me lose or pay life)

### `has:creature+boast` (1 cards tested; 0 leaks, 1 misses)
- miss: Arrogant Poet (for Birgi, God of Storytelling // Harnfel, Horn of Bounty: a creature of mine with a boast ability)

### `has:instant|sorcery+kill+burn` (1 cards tested; 0 leaks, 1 misses)
- miss: Electrickery (for Pestilent Spirit: an instant or sorcery of mine that deals damage to a creature)

### `has:card+counter-giver|charge-counters|oil|proliferate` (1 cards tested; 0 leaks, 1 misses)
- miss: Ainok Bond-Kin (for La Forge, Thoughtful as Ever: a card that puts any counter on a permanent I control this turn)

### `has:creature+activated-ability` (1 cards tested; 0 leaks, 1 misses)
- miss: Llanowar Elves (for Experiment Kraj: a creature with an activated ability)

### `has:instant|sorcery+burn` (8 cards tested; 1 leaks, 0 misses)
- leak: Flame Slash (for Satyr Firedancer: an instant or sorcery of yours that can damage an opponent)

### `has:creature+white` (1 cards tested; 0 leaks, 1 misses)
- miss: Raise the Alarm (for Teysa, Orzhov Scion: a white creature of mine cheap to lose)

### `minus-counters` (1 cards tested; 0 leaks, 1 misses)
- miss: Puncture Blast (for Grim Affliction: a card that puts -1/-1 counters on creatures)

### `has:permanent+charge-counters|oil|time-counters` (1 cards tested; 0 leaks, 1 misses)
- miss: Thallid (for Chisei, Heart of Oceans: a permanent of mine that keeps getting counters each turn so I can remove one every upkeep)

### `devotion-U` (1 cards tested; 0 leaks, 1 misses)
- miss: Watery Grave (for Eluge, the Shoreless Sea: an Island I control)

### `opp-exile` (1 cards tested; 0 leaks, 1 misses)
- miss: Journey to Nowhere (for Ulamog's Reclaimer: a card that exiles an opponent's card)

### `has:creature+red|black+sacrifice` (1 cards tested; 0 leaks, 1 misses)
- miss: Mogg Fanatic (for Lyzolda, the Blood Witch: a red or black creature of mine cheap to sacrifice)

### `activated-ability` (1 cards tested; 0 leaks, 1 misses)
- miss: Llanowar Elves (for Elrond, Moon-Reader: a creature of mine with an activated ability)

### `has:removal|burn|counterspell|bounce|tapper|opp-discard|steal+not:sweeper` (1 cards tested; 1 leaks, 0 misses)
- leak: Prodigal Sorcerer (for Danitha, Spear of Agony: a spell of mine that targets an opponent or their creature)

### `has:creature+etb|death-trigger+pow<=2` (1 cards tested; 1 leaks, 0 misses)
- leak: Gray Merchant of Asphodel (for Meek Attack: a creature card in my hand with power plus toughness 5 or less whose enters or dies ability pays off in one turn)

## On the cards as they end up: the commonest failures

- 38: leak Divination through spells
- 23: leak Raise the Alarm through tokens
- 19: leak Raise the Alarm through sacrifice
- 15: miss Raise the Alarm (reader's tag sacrifice)
- 14: leak Llanowar Elves through creatures
- 13: miss Raise the Alarm (reader's tag tokens)
- 13: leak Bonecrusher Giant // Stomp through spells
- 12: miss Doomed Traveler (reader's tag death-trigger)
- 12: miss Sakura-Tribe Elder (reader's tag death-trigger)
- 11: leak Bonesplitter through artifacts
- 11: miss Dragon Fodder (reader's tag tokens)
- 11: leak Strike It Rich through fixing
- 9: leak Pacifism through removal
- 9: leak Evolving Wilds through lands-in-graveyard
- 9: miss Strike It Rich (reader's tag sacrifice)
- 8: leak Mind Rot through spells
- 7: leak Elvish Visionary through etb
- 6: leak Grizzly Bears through creatures
- 6: leak Dragon Fodder through tokens
- 6: leak Faithless Looting through graveyard
- 5: leak Prosperous Pirates through fixing
- 5: leak Evolving Wilds through fixing
- 5: leak Pacifism through interaction
- 5: leak Journey to Nowhere through removal
- 5: miss Dragon Fodder (reader's tag sacrifice)
- 5: miss Raise the Alarm (reader's tag creatures)
- 5: leak Grim Affliction through has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker
- 4: leak Ornithopter through artifacts
- 4: leak Journey to Nowhere through interaction
- 4: leak Glorious Anthem through enchantments
- 4: miss Bake into a Pie (reader's tag sacrifice)
- 4: leak Doomed Traveler through creatures
- 4: leak Prodigal Pyromancer through creatures
- 4: leak Llanowar Elves through has:creature+green|white
- 4: miss Travel Preparations (reader's tag counter-giver)
- 4: leak Contagion Clasp through has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker
- 3: leak Pacifism through enchantments
- 3: miss Evolving Wilds (reader's tag graveyard)
- 3: leak Lightning Bolt through noncreature
- 3: leak Llanowar Elves through has:creature+red|green

## Ideas to resolve (a reader wrote an idea, with its test)

Each needs a line in `data/needs/idea-map.txt`: an expression that passes the test below, a property tag when several wait on the same thing, or `-` with the reason.

- **Harness the Storm**: `?two copies of the same instant or sorcery` (marked not sayable yet). Test: a second copy of an instant or sorcery already in my deck. Passes: Lightning Bolt (second copy); Shock (second copy). Fails: Opt beside Lightning Bolt; Pacifism (second copy).
- **Azorius Aethermage**: `?ways to return my own permanents to my hand` (marked not sayable yet). Test: a card that returns a permanent of mine to my hand. Passes: Invasive Species; Shimmerwing Chimera. Fails: Turn to Mist; Man-o'-War on an opposing creature.
- **Pyromancer Ascension**: `?two copies of the same instant or sorcery` (marked not sayable yet). Test: a second copy of an instant or sorcery already in my deck. Passes: Lightning Bolt (second copy); Shock (second copy). Fails: Opt beside Lightning Bolt; Pacifism (second copy).
- **Frostpyre Arcanist**: `?two copies of the same instant or sorcery` (marked not sayable yet). Test: a second copy of an instant or sorcery already in my deck. Passes: Lightning Bolt (second copy); Shock (second copy). Fails: Opt beside Lightning Bolt; Pacifism (second copy).
- **Three Tree Scribe**: `?ways to blink or bounce my own creatures` (marked not sayable yet). Test: removes my creature from the battlefield without it dying. Passes: Cloudshift; Shrieking Drake. Fails: Murder; Ravenous Chupacabra.
- **Prime Speaker Vannifar**: `?creatures at every mana value` (marked not sayable yet). Test: creature cards in my deck at consecutive mana values. Passes: Llanowar Elves; Grizzly Bears. Fails: Pacifism; Divination.
- **Extraordinary Journey**: `?effects that exile my creature and return it or cast it from exile` (marked not sayable yet). Test: a card that exiles my nontoken creature and returns it, or casts a creature from exile. Passes: Momentary Blink; Rictus Robber. Fails: Elvish Visionary; Unsummon.
- **Imperial Cosmographer**: `?effects that bounce or blink my own creatures` (marked not sayable yet). Test: a card that returns my own creature to hand or exiles and returns it. Passes: Momentary Blink; Jeskai Barricade. Fails: Elvish Visionary; Fleshbag Marauder.
- **Mask of the Mimic**: `?creature cards I have two copies of` (marked not sayable yet). Test: a creature card of mine with a second copy left in my library. Passes: Grizzly Bears (second copy); Mulldrifter (second copy). Fails: Grizzly Bears (only copy); Raise the Alarm.
- **Fin Fang Foom**: `?instants and sorceries that target an artifact or land` (marked not sayable yet). Test: an instant or sorcery of yours that targets an artifact or land. Passes: Shatter; Stone Rain. Fails: Lightning Bolt; Divination.
- **Excalbian Gamemaster**: `?lands with different names` (marked not sayable yet). Test: a land named differently from your other lands. Passes: Evolving Wilds; Boros Guildgate. Fails: Plains; Llanowar Elves.
- **Aang, Airbending Master**: `?ways to flicker or bounce your own creatures` (marked not sayable yet). Test: an effect that makes your creature leave the battlefield without dying. Passes: Cloudshift; Dream Stalker. Fails: Viscera Seer; Elvish Visionary.
- **Servo Schematic**: `?ways to sacrifice artifacts` (marked not sayable yet). Test: a card of mine that sacrifices an artifact. Passes: Atog; Krark-Clan Shaman. Fails: Viscera Seer; Village Rites.
- **Twinning Staff**: `?spells that copy spells` (marked not sayable yet). Test: a card of mine that copies a spell. Passes: Kitsa, Otterball Elite; Dual Casting. Fails: Opt; Necroduality.
- **Twinning Staff**: `?cards that copy spells` (marked not sayable yet). Test: a card of mine that copies a spell. Passes: Dual Casting; Reverberate. Fails: Lightning Bolt; Clone.
- **Aid from the Cowl**: `?ways to make a permanent of mine leave the battlefield on my turn`. Test: a permanent of mine I can make leave the battlefield on demand each turn. Passes: Goblin Bombardment; Strike It Rich. Fails: Raise the Alarm; Doomed Traveler.

## Narrow needs with no test written (7)

- Ayara, First of Locthwain: `has:creature+black`
- The Caves of Androzani: `has:doctor`
- Daru Stinger: `has:soldier`
- Ilharg, the Raze-Boar: `big-creatures`
- Cateran Overlord: `has:mercenary`
- Katilda and Lier: `has:human`
- Necroduality: `has:zombie`
