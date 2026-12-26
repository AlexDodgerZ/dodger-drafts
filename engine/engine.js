// Bucket Draft offer engine v1 (card schema v1: judgment tags in data, computed tags derived here).
// Pure ES module: runs unchanged in the browser and in Node simulations.

export const DEFAULT_CONFIG = {
  picks: 12,
  options: 3,
  perBundle: 3,
  rarityWeight: { common: 1, uncommon: 0.75, rare: 0.3, mythic: 0.13 },
  landWeight: 0.3,          // lands sample rarely unless the pool needs fixing
  // Colorless cards fit every color pair and gold cards fit only one, so even out exposure.
  colorBreadthWeight: { 0: 0.3, 1: 1, 2: 1.6, 3: 1.6 },
  outlierPu: 9,             // cards at or above this raw power are "outliers"
  outlierWeight: 0.15,
  recentWeight: 0.35,       // cards this player saw in recent drafts
  // How often a card is sampled by its quality (raw score, or supported score when the pool supports it).
  // Weak cards still appear, but junk rarely does.
  qualityWeight: { 1: 0.12, 2: 0.45, 3: 0.8, 4: 1 },
  valueExp: 1.5,            // power is non-linear: one 9 > two 5s
  candidatesPerSlot: 10,
  shortlistSize: 450,
  cullAtOrBelow: 0,         // never offer cards whose supported score is at or below this (0 = off)       // cards drawn per color pair per offer (keeps offers fast on a 30k-card pool)
  maxAttemptsPerSlot: 40,
  balanceTolerance: 0.09,   // 0.12 until cycle 024: with the mechanic sweep's tags the synergy drafter's lopsided offers rose from 2.4-2.6% to 3.1-3.3% (limit 3%); experiment 056
  // An off-plan card's worth to the player: players stay flexible early and commit later.
  offColorByPick: [{ until: 6, v: 0.7 }, { until: 9, v: 0.5 }, { until: 12, v: 0.4 }],
  splashValue: 0.75,        // a splashable off-color card when fixing for it exists
  pivotUntil: 6,            // picks 1-6 may offer full pivots; later only flex/splash
  flexOffSplashable: false, // experiment 002: from pivotUntil on, a flex bundle's off-color card must have a single off-color pip
  phases: [
    { until: 1, templates: [["open", "open", "open"]] },
    // From the second pick on, one bundle leans on the color the pool has started (Alex, flag issue #3; experiment 006).
    { until: 3, templates: [["plan", "open", "open"]] },
    { until: 6, templates: [["plan", "spike", "pivot"], ["plan", "toolkit", "pivot"], ["toolkit", "spike", "pivot"]] },
    { until: 9, templates: [["plan", "spike", "flex"], ["plan", "toolkit", "flex"], ["plan", "spike", "splash"]] },
    { until: 12, templates: [["toolkit", "plan", "splash"], ["toolkit", "plan", "flex"], ["toolkit", "plan", "spike"]] },
  ],
  needBoost: { fixing: 3, enabler: 2, payoff: 1, cheap: 1.5, removal: 1.5, bridge: 0.6, bridge2: 0.5, like: 0.6, rampForTop: 1, topForRamp: 0.5 },
  // Like wants like: a second crime card, another infect creature, a second mana dork (tag: copies after which it stops).
  likeWithLike: { ramp: 4, crime: 5, poison: 8, energy: 6, venture: 5, oil: 5, morph: 6, lessons: 4, "graveyard-ability": 4, speed: 6, plot: 4, proliferate: 3, ring: 4, "day-night": 5, "attacks-alone": 4, "charge-counters": 4, "empty-hand": 4, mutate: 4, "land-creatures": 3 },
  // Experiments: offer-logic changes live behind a setting until an A/B run (tools/ab.mjs) earns them a default.
  latePackageLive: true,    // after the pivot window, build package bundles only around themes the pool already has (experiment 001, kept)
  maxNeedBoost: 6,          // cap on stacked need boosts for one card
  topEndMv: 6,              // "expensive" is read from mana value, never tagged
  rampTopEnd: 1,            // what ramp in the pool adds to an expensive card's value (at 3+ ramp cards)
  curveTarget: [0, 2.5, 7.5, 6, 4, 2, 1],    // per mana value (6 = 6+), for a 23-spell deck
  creatureTarget: 15,
  creatureSlope: 0.08,      // how hard a pool behind on creatures leans toward them (experiment 022 tried 0.14: not kept)
  rareTarget: [2, 5],
  rareBrake: { at: 3, mult: 0.6, hard: 0.2 },   // experiment 036 (kept): a rare's weight is multiplied by `mult` once the plan holds `at` rares and by `hard` at one under the top of rareTarget (null: 0.4 at one under the top). The audit of cycle 017 raised rares and mythics, and decks drifted past five of them
  needyGap: 2,              // ps - pu at which a card must come with support
  supportLevels: true,      // experiment 038: true = how many suppliers make a card "supported" is read card by card (`supn`: 1 when the card fetches what it needs, 3 when it needs one at a time, 5 when it counts them, 7 when it needs a steady flow), not one number per tag
  lightGap: { pu: 4 },      // experiment 035 (kept): a card whose gap is under needyGap and whose unsupported score is `pu` or more is good enough alone: it may be offered without the thing its gap rests on, joins threads and starts none (since the audit of cycle 017 most cards that ask for something have a gap of 1)
  needyAlways: true,        // any build-around the pool has nothing for comes with a card that supports it (Alex's principle; experiment 003, kept)
  threadByWeight: true,     // experiment 007: the thread slot goes to the thread most of the pool is in, not to a random one
  threadPow: 5,             // experiment 037 (kept; was 3): how sharply the thread seat favors the pool's strongest thread (weight = strength to this power). With gaps on most cards a pool holds more threads of like strength, and at 3 the main one was continued in under 80% of offers
  tribalThreads: true,      // experiment 005: a card that names a creature type starts a thread even when its two scores are equal
  planKeepsColor: true,     // experiment 006, second part: the "plan" bundle always holds a card of the pool's main color
  deckCreatureFloor: 11,    // deck builder: swap in creatures until the deck has this many, when good ones are on the bench (0 = off)
  // Mana curve (Alex, 4 Dec 2026: a strong limited deck averages between 2 and 3 mana; experiment 009).
  mvWeight: [1, 1.2, 1.3, 1.1, 0.92, 0.75, 0.6, 0.5], // multiplier on how often a nonland card is drawn, by mana value (index 0-7, 7 = 7 or more); null = off
  mvGapSoften: false,       // cards with a gap of two or more feel the curve weights half as much (experiment 011)
  splashMinPu: 6,           // the off-color card in a splash bundle has to be worth splashing (critics, cycle 005)
  splashKeep: 0.25,         // how often a splash bundle keeps its seat when the pool has a thread (experiment 012; 0.5 cost the power drafter viable decks)
  hybridOwn: true,          // cycle 025 (Alex, 23 Dec 2026): a hybrid card the deck casts with its own colors does not make its other color one of the deck's; false = both colors count as before
  hybridWeight: 0.6,        // an all-hybrid card fits seven color pairs where a one-color card fits four, so it is drawn less often per pair
  deckLean: 0.15,           // deck builder: value added per mana a card costs under 3, taken off per mana over (0 = off)
  deckTopCap: 4,            // deck builder: cards at 5 mana or more beyond this many count for less (0 = off)
  // Needs read from the text (cycle 004). A card a reader says needs something does not come alone (like a card with a gap),
  // and a card that points at something is followed by at least one such card within two picks (experiment 010).
  strongNeeds: true,
  specificFirst: true,      // a card that names a type or a card is alone until that is met; a broad need being met does not count (critic C01)
  wantNod: true,            // the nod: one card for what a just-taken card points at, in an ordinary bundle
  // Lands (Alex, 4 Dec 2026: "I basically never get offered lands... particularly fixing lands"; experiment 013).
  landSeat: 0.4,            // from the second pick on, how often an offer has a bundle that carries a fixing land in place of a filler card
  // Colors (Alex, 4 Dec 2026: "might be pigeonholing into 2-color strategies very slightly"; experiment 014).
  flexKeep: 0.4,            // how often a flex bundle (two cards in your colors, one from outside) keeps its seat when the pool has a thread
  thirdColor: 0.5,          // when the pool has a real third color, how often the late toolkit bundle is in a main color plus that one
  threadFamilies: true,     // cycle 014: tags of one family (sacrifice, graveyard, artifacts...) are one thread for "just started" and for a woven bundle's second thread
  pickyLinks: { floor: 0.2, multi: 0.6, loose: 0.7, askSpec: true }, // experiment 029 (Alex, 10 Dec 2026): { floor, multi }: a link counts for as much as it is specific, and a card with several real links to the pool is preferred Experiment 030 (his "a little pickier about synergy with individual card choices"): floor 0.3 to 0.2 and multi 0.35 to 0.6; loose: the weight of a card with no real tie and nothing of its own to start, from the fourth pick on; askSpec: asking for something broad is as faint a tie as supplying it.
  threadWeave: { rate: 0.9, three: 0.25, both: 0.5, withFresh: 0.8 }, // experiment 028 (Alex, 10 Dec 2026): { rate, three, both }: how often the main thread comes woven into two or three bundles instead of one bundle of three withFresh (cycle 015): how often the main thread comes woven when a newly started thread has the second slot.
  // Experiment 032 (Alex, 11 Dec 2026: "Weak cards can get offered, but ONLY when the synergy within a bucket or with the
  // existing deck is high ... Don't offer a card like Grizzly Bears unless there's something that specifically works with
  // it like Savage Swipe"). { at, spec }: a card worth `at` or less to this pool is offered only beside a bundle-mate or a
  // pool card it is specifically tied to; a tie through a plain tag counts when its specificity is `spec` or more. null = off.
  weakNeedsReason: { at: 3, spec: 0.25 },
  fixingPull: { mult: 1.6 },   // experiment 034 (kept): while the pool holds a card that asks for fixing (a gold card with three or more colored mana symbols), the land seat's chance is multiplied by `mult` (capped at 0.95)
  companions: { need: 24, bundles: 2 }, // experiment 033 (kept; Alex, 11 Dec 2026): { need, bundles }: a companion is offered only while a deck that follows its rule can still be drafted (cards of the pool that follow it, plus three a pick to come, reach `need`), and once one is in the pool `bundles` bundles of each offer are made wholly of cards that follow it
  seatKept: true,           // experiment 031 (kept): among a slot's candidates, those that hold the slot's seat card are the ones offered, and the slot builds until it has a full set of them
  ownLands: { first: 5, second: 9 }, // experiment 054 (cycle 024): by the sixth offer one land for both of a two-color deck's colors, by the tenth a second; null = off
  landPace: [0.12, 0.28, 0.5, 0.8], // the land seat's chance by offers since a fixing land was last on offer: none, one, two, three or more (experiment 027, kept; null goes back to a flat landSeat)
  // Experiment 039 (Alex, 17 Dec 2026, seed 52669: "Cloud coming with a fixing land is good, but it should also come with
  // an Equipment since it calls that out in its text"): the third card of a three-color bundle supplies what the
  // three-color card asks for, when it asks for something specific.
  triSupport: true,
  // Experiment 041 (Alex, 17 Dec 2026: "It should identify when I might want to build a three color deck (for instance, one
  // or more three color cards being picked is a good indicator)"; "it should give me options to branch out across more
  // colors especially if I've picked strong cards of multiple colors"): { from, rate }. While the pool holds a card of
  // three or more colors, its colors outside the pool's two main ones count as colors the pool is in: from pick `from` one
  // bundle of an offer carries a card of one of them at `rate`, and the third-color bundle and its land come for them too.
  wideColors: { from: 2, rate: 1 },
  otherSupport: true,       // experiment 061 (kept): a card's support counts the deck's other cards only (a lord is not its own tribe, one Squadron Hawk is not its own second copy); false counts the card itself, as before cycle 026
  settledEarly: { share: 1, from: 4 },   // experiment 060 (kept): at picks 5 and 6 a deck with every card in its two colors gets its theme bundles in those colors, as from pick 7 (null: any pair the theme allows)
  heldColors: { from: 3, seat: 0.7 },   // experiment 059 (kept; Alex, 24 Dec 2026): a color kept in a main deck the drafter has tidied is one of the deck's (see profile); null turns it off
  // Experiment 040 (Alex, 17 Dec 2026, seed 364048: "there's a pattern of continuously offering me packs that have all three
  // cards related to a continuing theme... We should get more packs that are like 1 dungeon card, and two other cards that
  // might be following different synergy threads or are just generically good. That's fine to happen every so often if
  // needed, but we shouldn't consistently be seeing picks with three dungeon cards in every offering"): { same, both }.
  // A thread that has just started gets one bundle of its own and one woven bundle, not two whole ones; no whole thread
  // bundle two offers running; the extra woven bundles hold one card of the thread, not two (`both`); and an ordinary
  // package bundle looks outside the main thread's family for its theme (`same` is the weight of a theme inside it).
  // `lead`: beside a new thread's own bundle the main thread's bundle is woven too (kept in this form: offers with a
  // bundle of three cards of the main thread's family 37-38% to 26-31%, bundles of three 16% to 10-12%).
  themeRoom: { same: 0.15, both: 0.15, lead: true },
  // Experiment 043 (Alex, 18 Dec 2026: "I'll have one or two small tribal subthemes and then get offered a few more tribal
  // packages of different kinds, when I don't have many creatures with that type later on in the draft... later on in the
  // draft, slightly fewer new themes being suggested and more of a focus on existing themes"). Five in seven of the late
  // bundles built around a creature type the deck had fewer than three of were woven thread bundles: the card of the thread
  // was paired with a stranger through its own creature type, and a third card of that type came along. With this setting
  // the second synergy of a woven bundle has to be one the deck already has a stake in (a card that asks for it, a payoff,
  // two cards that supply it; for a creature type, two creatures of it). From pick `from` a creature type without a stake
  // is never the link, and other links without one are rare; when no link with a stake exists the bundle is the card of
  // the thread (two for the first woven bundle) beside cards that are simply good for the deck.
  weaveStake: { from: 6 },   // experiment 043 (kept, cycle 020); null = off
  // Experiment 044 (Alex, 18 Dec 2026, seed 295969: "Probably not the best to have two whole picks that are nothing but
  // Vehicles, it's a little bit too pidgeonholey"): among the candidate offers, one where two bundles are each three cards
  // of the main thread's family, whatever theme they were built for, is taken only when nothing else is close.
  // Experiment 045 (cycle 021). `gold` has 3,998 suppliers and 29 askers, the shape run 018 called a property and not a
  // theme: with it treated as a theme, two gold cards made every two-color deck a "multicolored" deck, and the few
  // colorless cards that ask for gold (Mage Tower Referee, Civic Saber) were on offer in a tenth of all drafts.
  broadExtra: ["gold", "removal"],   // experiment 045 (kept, cycle 021); [] = off
  // Experiment 046 (cycle 021): from pick `from` + 1, with chance `rate`, the strongest thread of another family than the
  // main one (worth `min` or more) gets a bundle of its own beside the main thread's. null = off.
  // Experiment 047 (cycle 022; Alex, 19 Dec 2026): off-color costs sit between mono and gold. A card with a color only an
  // ability, flashback, kicker or other face asks for is cast for its cost and fits any deck of that color; in a deck
  // without the off color it is drawn at `weight` of its usual rate and valued at `value` of its worth, and once drafted it
  // counts `pull` of a card of the off color toward the deck's colors. null = off (such cards are gold, or mono by cost).
  offColor: { weight: 0.5, value: 1, pull: 0.5, gap: false, tags: true, fix: { rate: 0.7, tries: 3, sources: 2 } },   // experiment 047 (cycle 022), 051 (cycle 023: like a hybrid card, no discount); null = off
  // Experiment 048 (Alex, 19 Dec 2026): "If you need to have a tiebreaker for one theme being the 'main', maybe look for
  // the card with the highest supported score in the main deck cards, or the card with the highest delta between
  // unsupported and supported." Among threads within `within` of the strongest, the one the deck's key card rests its gap
  // on is the main thread, and it is drawn `boost` times as often for the thread slot. null = off.
  mainTie: { within: 0.35, boost: 2 },   // experiment 048 (cycle 022); null = off
  // Experiment 049 (Alex, 19 Dec 2026): "One whole bundle of a theme right after you start is okay sometimes, shouldn't
  // happen all the time. Definitely shouldn't have a whole bundle of a theme 3+ picks in a row." `startRate`: how often a
  // thread that has just started gets a bundle that is all its own (otherwise two of its cards beside another synergy);
  // `run`: the spread added to an offer holding a bundle that is all one theme when the last two offers held one too.
  wholeRun: { startRate: 0.5, run: 1, any: false },   // `any` (experiment 058, cycle 025): after two offers running with a bundle wholly of one of the deck's themes, whichever theme, the next has none   // experiment 049 (cycle 022); null = off
  // Experiment 050 (Alex, 19 Dec 2026): cards that work around multiples (Harness the Storm, Pyromancer Ascension,
  // Frostpyre Arcanist) "should be supportable. The engine ... should recognize that the deck might need multiple copies of
  // certain cards and factor that into offers." Such a card comes with a second copy of a card it can use, and once it is in
  // the deck an offer holds a second copy of one of the deck's cards with chance `rate`. null = off.
  sameName: { rate: 0.5, any: true },   // experiment 050 (cycle 022), 052 (cycle 023: any bundle can carry the copy); null = off
  secondThread: { from: 5, rate: 0.6, min: 5 },   // experiment 046 (kept, cycle 021); null = off
  oneWhole: 0.6,            // experiment 044 (kept, cycle 020); 0 = off
  thirdSeat: 0.7,           // from pivotUntil on, how often one ordinary bundle carries a card of the pool's third color (experiment 026, kept)
  thirdStick: true,         // three nonland cards of a third color keep it the pool's third color whatever its share (experiment 026, kept)
  thirdShare: 0.4,          // a third color is real at this share of the second color's weight, with at least two cards
  triOpen: 0.1,             // how often an early open or pivot bundle is a three-color card with a land for it
  deckThird: true,          // deck builder: the third color may hold three or four cards when the pool has the fixing for them
  // A theme seat is earned (experiment 016): a want the pool barely holds (one card with a one-point gap, or a card that
  // names a tribe with equal scores) is answered by a single card in an ordinary bundle (the nod), and gets a theme bundle of
  // its own only once its strength in the pool reaches this: a gap of two or more, or a second card that asks for or feeds it.
  threadMin: 2.5,
  // The pool's strongest thread gets the first theme seat by weight, so now and then it is passed over; passed over once, it
  // gets the seat for certain next time (experiment 017; critic C02, cycle 007: nine Equipment cards and no Equipment bundle
  // for five picks, on a one-in-a-thousand run of draws).
  lightSupply: 0.4,         // experiment 021 (kept): weight of a light supplier (one small mill, one loot, one token) against a heavy one (0 = off)
  threadOwnColors: [0.3, 3, 12], // experiment 025 (kept): [none, one, both]: how much a thread bundle's color pair weighs by how many of the pool's two main colors it holds (default 1, 3, 5)
  landEarlyOwn: true,       // experiment 024 (kept): at picks 2 and 3 the seat's land makes the pool's main color, and the seat prefers the in-color bundle
  removalSeat: { from: 2, until: 8, rate: 1 }, // experiment 023 (kept): { from, until, rate }: while the pool has no removal, one bundle of the offer carries a removal spell the pool can cast in place of its weakest filler
  removalEarly: { from: 2, boost: 2 }, // experiment 020 (kept): { from, boost }: a pool with no removal leans toward removal it can cast from this pick
  hungryFirst: 1,           // experiment 019 (kept): extra weight for a card that feeds a need the pool asks for more than it feeds (0 = off)
  threadBodies: { rate: 1.1, boost: 3 }, // experiment 018 (kept): a theme bundle brings a creature when the pool has fewer than rate x pick (null = off)
  mainNoSkip: false,
  threadSlot: true,         // while the pool has a thread, one bundle continues it, two right after it starts (Alex's principle; experiment 004, kept)
  supportThreshold: { default: 4, "creature-types": 5, spells: 6, noncreature: 8, creatures: 12, multicolor: 3, "card-draw": 4, "big-creatures": 4, burn: 3, "sac-outlet": 2, "opp-discard": 3 },
};

const COLORS = ["W", "U", "B", "R", "G"];
// Is-tags that describe common card properties: they support needs, but holding a few of them is not a theme.
// Experiment 045: `broadExtra` names more tags to treat as broad (off by default: an empty list changes nothing).
// A need that asks only for a color ("if you control a blue or red permanent") is met by the deck's own colors and says
// nothing about what to offer: it counts for support and starts no thread (critic C01, cycle 023: Wandering Champion's
// line led five bundles of a red-white deck).
const COLOR_ONLY = /^has:(permanent|creature|card|spell)\+(white|blue|black|red|green)(\|(white|blue|black|red|green))*$/;
const COLOR_ONLY_MEMO = new Map();
const colorOnly = (t) => { if (t.charCodeAt(0) !== 104 || t.charCodeAt(3) !== 58) return false; let v = COLOR_ONLY_MEMO.get(t); if (v === undefined) { v = COLOR_ONLY.test(t); COLOR_ONLY_MEMO.set(t, v); } return v; };
const isBroad = (t, cfg) => BROAD_SOURCES.has(t) || colorOnly(t) || !!(cfg && cfg.broadExtra && cfg.broadExtra.includes(t));
const BROAD_SOURCES = new Set(["creature-types", "attackers", "noncreature", "sacrifice-fodder", "landfall", "interaction", "etb", "fliers", "high-toughness", "second-spell", "scry", "top-manipulation", "drain", "extra-draw",
  "kicker", "tap-ability", "attack-trigger", "transform", "x-spells", "mill", "colorless-mana", "heroic", "discard", "bounce", "tapper", "opp-discard",
  "vigilance", "double-strike", "first-strike", "deathtouch", "haste", "hexproof", "indestructible", "lifelink", "menace", "reach", "trample", "ward", "discounted-highcost", "freeze",
  // Properties thousands of cards have and a few dozen ask for: three kill spells in a pool are not a "kill" theme (17 Dec
  // 2026: with `kill` as a theme its 84 askers came to every removal-heavy pool, and one of them was offered in 11% of drafts).
  "kill", "targeted-ability", "activated-ability", "enters-ability",
  // Cycle 019: the same shape (the rule of thumb from run 018: over 1,500 suppliers and under 100 askers is a property).
  "mana-sink", "repeatable-ability", "big-creatures", "targets-opponent", "valiant-abilities", "protection", "land-destruction"]);
// A tag for each evergreen keyword a creature has itself (Alex, note on Kor Duelist, 15 Dec 2026: "Can we add a double
// strike tag? And just have a tag for each evergreen keyword"). Flying is `fliers`, defender and flash have their own.
const KEYWORD_TAGS = { Vigilance: "vigilance", "Double strike": "double-strike", "First strike": "first-strike", Deathtouch: "deathtouch", Haste: "haste", Hexproof: "hexproof",
  Indestructible: "indestructible", Lifelink: "lifelink", Menace: "menace", Reach: "reach", Trample: "trample", Ward: "ward" };
// Parent tags: a card with the child tag also has the parent (see data/tags-v1.json "parents").
export const PARENTS = { removal: "interaction", burn: "interaction", counterspell: "interaction", sweeper: "interaction", bounce: "interaction", tapper: "interaction", "opp-discard": "interaction", steal: "interaction" };
const TUTOR_BROAD = { artifact: "artifacts", enchantment: "enchantments", equipment: "equipment", creature: "creatures" };
export const nameKey = (c) => c.name.split(" // ")[0].replace(/ /g, "_");
const isStructured = (t) => t.startsWith("card:") || t.startsWith("has:");
// A creature type wanted as cards or spells ("search for a Goblin card", "whenever you cast a Spirit spell"): has:goblin.
// A token of the type does not meet it; it still starts a thread the way a tribe does (cycle 008).
const isTypeWant = (t) => t.startsWith("has:") && CREATURE_TYPES.has(t.slice(4));
// Structured needs. "card:Midnight_Scavengers" is one named card; "has:artifact+mv<=1" is any card matching every condition
// (type-line words, mv / pow / tou comparisons).
const HAS = new Map();
// One spelling per need (Alex, 17 Dec 2026, on Kwende, Pride of Femeref showing has:creature+first-strike beside
// has:creature+first_strike: "investigating why that happened, and fixing the underlying cause"). A joined need could be
// written two ways for the same thing (the keyword with an underscore, or the keyword's tag with a hyphen), and a fix
// file and a reader had each used one. Every need is put into one form as it enters: tag names for keywords that have
// tags, renamed tags by their new name, "mv>=1+mv<=1" as "mv=1", no term twice.
const KW_TAG = { "first strike": "first-strike", "double strike": "double-strike", flying: "fliers" };
const OLD_TAG = { sacrifice: "sacrifice-fodder" };
const CANON = new Map();
export function canonTag(t) {
  if (OLD_TAG[t]) return OLD_TAG[t];
  if (!t.startsWith("has:")) return t;
  let v = CANON.get(t);
  if (v) return v;
  const out = [];
  for (let x of t.slice(4).split("+")) {
    const not = x.startsWith("not:"); if (not) x = x.slice(4);
    if (!/^(mv|pow|tou)(<=|>=|=)\d+$/.test(x)) x = [...new Set(x.split("|").map((a) => { a = a.toLowerCase(); return OLD_TAG[a] || KW_TAG[a.replace(/_/g, " ")] || a; }))].join("|");
    const k = (not ? "not:" : "") + x; if (!out.includes(k)) out.push(k);
  }
  for (const k of ["mv", "pow", "tou"]) { const ge = out.find((x) => x.startsWith(k + ">=")), le = out.find((x) => x.startsWith(k + "<=")); if (ge && le && ge.slice(k.length + 2) === le.slice(k.length + 2)) { out[out.indexOf(ge)] = k + "=" + ge.slice(k.length + 2); out.splice(out.indexOf(le), 1); } }
  CANON.set(t, (v = "has:" + out.join("+")));
  return v;
}
function parseHas(t) {
  let f = HAS.get(t);
  if (!f) {
    f = t.slice(4).split("+").map((x) => {
      const m = x.match(/^(mv|pow|tou)(<=|>=|=)(\d+)$/);
      if (m) return { k: m[1], op: m[2], n: +m[3] };
      const not = x.startsWith("not:"); if (not) x = x.slice(4);
      // has:land+plains|island: any of them. Each alternative is a type-line word, a keyword, "x token" (a card that
      // makes that token), an is-tag or a role, so one need can join them (cycle 017: has:goblin|goblin_token+sacrifice).
      return { k: "type", not, w: x.toLowerCase().replace(/_/g, " "), re: new RegExp("\\b(?:" + x.replace(/_/g, " ") + ")\\b", "i"),
        alts: x.split("|").map((a) => ({ w: a.toLowerCase().replace(/_/g, " "), simple: /^[a-z]+$/i.test(a), re: new RegExp("\\b(?:" + a.replace(/_/g, " ") + ")\\b", "i") })) };
    });
    f.fast = [...f].sort((x, y) => (x.k === "type") - (y.k === "type"));   // for matching: number comparisons first, the cheapest way to say no
    HAS.set(t, f);
  }
  return f;
}
const HAS_COLOR = { white: "W", blue: "U", black: "B", red: "R", green: "G" };
// `one`: the term has no alternatives. A keyword counts only then (Scryfall lists "Treasure" as a keyword on a card that
// gifts one to the opponent), and a changeling is every creature type but not a Food or a Treasure.
const THING_WORD = /^(treasure|food|clues?|blood|gold|powerstone|map|junk)$/;
// "Destroy target artifact", "destroy all enchantments": removal that never makes a creature die, so it is not `kill`
// (critic C02, cycle 025: Disenchant, Naturalize and about 190 more carried it). "Artifact or creature", "artifact creature",
// "nonland permanent" and "permanent" still count.
const NOT_A_CREATURE = /\bdestroys? (target|up to \w+ target|each|all|another target|that) ((?:non\w+ )?(?:artifacts?|enchantments?|lands?|Auras?|Equipment|planeswalkers?|battles?|Vehicles?|Walls?)(?:(?:,| or| and\/or| and|, or|, and) (?:target )?(?:artifacts?|enchantments?|lands?|Auras?|Equipment|planeswalkers?|battles?|Vehicles?))*)\b(?! creature)(?!,? (or|and|and\/or) (target )?(creature|nonland permanent|permanent))/gi;
// A one-word term is looked up in the type line's words, kept on the card (17 Dec 2026: after the re-read a quarter of
// offer time went on running a regular expression per card per joined need); anything else is still matched as written.
const NO_KW = [];
const hasWord = (c, a, one) => {
  const col = HAS_COLOR[a.w];
  if (col) return c.colors.includes(col);
  if (a.w === "permanent") return c.pm ?? (c.pm = !/Instant|Sorcery/.test(c.type.split(" // ")[0]));
  if (a.w === "card") return !c.land;
  if (a.simple ? (c.tw || (c.tw = c.type.toLowerCase().split(/[^a-z]+/))).includes(a.w) : a.re.test(c.type)) return true;
  if (c.changeling && CREATURE_TYPES.has(a.w) && (one || !THING_WORD.test(a.w))) return true;
  if (one && (c.kwl || (c.kwl = c.keywords && c.keywords.length ? c.keywords.map((k) => k.toLowerCase()) : NO_KW)).includes(a.w)) return true;
  if (a.w.endsWith(" token") && (c.makes || NO_KW).includes(a.w.slice(0, -6))) return true;
  return (c.enables || NO_KW).includes(a.w) || (a.w === "etb" && (c.enables || NO_KW).includes("enters-ability")) || (c.roles || NO_KW).includes(a.w);
};
function matchHas(c, t) {
  return parseHas(t).fast.every((f) => {
    // A type word or a keyword (has:creature+deathtouch; two-word keywords use an underscore: has:creature+first_strike).
    // "card" is any nonland card (has:card+mv>=5). A color word is the card's color (has:creature+blue; cycle 007).
    // An is-tag or a role is a term too (has:creature+ramp: a mana creature; has:creature+gold).
    if (f.k === "type") return f.alts.some((a) => hasWord(c, a, f.alts.length === 1)) !== !!f.not;
    const v = f.k === "mv" ? c.cmc : c.pt ? +c.pt[f.k === "pow" ? 0 : 1] : NaN;
    return f.op === "<=" ? v <= f.n : f.op === ">=" ? v >= f.n : v === f.n;
  });
}
// Other cards this card's text names ("Melds with X", "Partner with X", "a creature named X").
function namedCards(text, self, names) {
  const out = new Set();
  const re = /(?:named|Melds with|Partner with) /g;
  let m;
  while ((m = re.exec(text))) {
    // "a token named X" (also "token with flying named X") names a token, not a card.
    if (/\btokens?\b[^.\n]*$/.test(text.slice(Math.max(0, m.index - 80), m.index))) continue;
    // A list of names is read to its end: "named Sword of Kaldra, Shield of Kaldra, and Helm of Kaldra" (critic C06, cycle 004).
    for (let at = m.index + m[0].length, more = true; more; ) {
      more = false;
      const rest = text.slice(at, at + 60);
      for (let i = rest.length; i > 2; i--) {
        if (i < rest.length && /[A-Za-z0-9]/.test(rest[i])) continue;
        const cand = rest.slice(0, i);
        if (/^ [A-Z]/.test(rest.slice(i, i + 2))) continue; // the name goes on ("Humble Merchant" is not the card "Humble")
        if (names.has(cand)) {
          if (cand !== self) out.add(cand);
          const next = rest.slice(i).match(/^(, and |, or |, | and | or )/);
          if (next) { at += i + next[0].length; more = true; }
          break;
        }
      }
    }
  }
  return [...out];
}
const COMPUTED_TYPE_TAGS = new Set(["spells", "artifacts", "enchantments", "equipment", "vehicles"]);
const EVASION_KEYWORDS = new Set(["Flying", "Menace", "Shadow", "Fear", "Intimidate", "Horsemanship", "Skulk"]);

// Turn schema-v1 card data into engine cards: add the tags that are computed from Scryfall facts
// (see data/tags-v1.json "computed"). Call once after loading cards.json.
// Subtypes that are not creature types: a changeling is not a Desert, and a Soldier-token maker is not a Shrine.
const NOT_TRIBES = new Set(["equipment", "aura", "vehicle", "saga", "food", "treasure", "clue", "role", "shrine", "background", "class", "case", "room", "fortification",
  "attraction", "spacecraft", "planet", "desert", "cave", "gate", "town", "locus", "lair", "sphere", "mine", "tower", "power-plant", "urza's", "plains", "island", "swamp", "mountain", "forest"]);
// Creature types a card can care about: any subtype at least eight creatures in the pool have.
function tribeWords(raw) {
  const n = {};
  for (const c of raw) if (c.creature) for (const t of c.subtypes || []) n[t] = (n[t] || 0) + 1;
  return new Set(Object.keys(n).filter((t) => n[t] >= 8 && !NOT_TRIBES.has(t.toLowerCase())));
}
const singular = (w, T) => [w, w.replace(/ves$/, "f"), w.replace(/ies$/, "y"), w.replace(/s$/, ""), w.replace(/es$/, "")].find((x) => T.has(x));
// Subtypes that creatures have. A changeling is every one of these and nothing else: not Arcane, not a Sarkhan (critic C01).
const CREATURE_TYPES = new Set();
// A raw card without the part that asks for its off colors: the other half or face, an ability or keyword whose cost
// holds the color, and the sentences that depend on it ("if {B} was spent", "if it was kicked", "as long as you control a Forest").
function stripOff(c, off, mono) {
  const two = !mono && (c.cost || "").includes(" // ");
  let text = c.text || "";
  if (two && text.includes(" // ")) text = text.split(" // ")[0];
  const sym = mono ? new RegExp("\\{[" + off.join("") + "]\\}") : new RegExp("\\{[^}]*[" + off.join("") + "][^}]*\\}"), LT = { W: "Plains", U: "Island", B: "Swamp", R: "Mountain", G: "Forest" };
  const land = new RegExp("\\b(as long as|if) you control an? (" + off.map((x) => LT[x]).join("|") + ")\\b", "i");
  const plain = (x) => x.replace(/\([^)]*\)/g, "").replace(/\badds?\b[^.\n]*/gi, "");
  const gone = []; let kicked = false;
  const lines = text.split("\n").filter((ln) => {
    const b = plain(ln);
    if (!sym.test(b)) return true;
    if (/^(Multikicker|Kicker)\b/.test(ln)) kicked = true;
    if (/^[^.]*:/.test(b) || /^[A-Z][A-Za-z'-]*( [a-z]+){0,2}(—| )\{/.test(b)) { gone.push(ln); return false; }   // an ability with a cost, or a keyword with one
    return true;
  }).map((ln) => (ln.match(/[^.]+(\.|$)\s*/g) || [ln]).filter((x) => !(sym.test(plain(x)) || land.test(x) || (kicked && /\bkicked\b/i.test(x)))).join("").trim()).filter(Boolean);
  const kw = (c.keywords || []).filter((k) => !gone.some((ln) => ln.toLowerCase().startsWith(k.toLowerCase())));
  return { ...c, text: lines.join("\n"), cost: mono ? c.cost : (c.cost || "").split(" // ")[0], type: two ? (c.type || "").split(" // ")[0] : c.type, keywords: kw };
}
// Experiment 053: the ids of off-color cards whose off color the deck being dealt to does not have. For these `contributes`
// answers from the tags the card has without that part. Set when an offer is dealt or explained.
let MUTED = null;
const baseOf = (c) => (c._base ||= { ...c, enables: c.baseEn || c.enables, roles: c.baseRoles || c.roles, makes: c.baseMakes || c.makes });
const hasBase = (c) => !!(c.baseEn || c.baseRoles || c.baseMakes);
// A hybrid card with an ability in one of its two colors (Rakdos Guildmage: {B/R}{B/R}, "{3}{R}: create a Goblin") is cast
// by a deck with either color, and the ability of the color the deck lacks is not there for it (critics C02 and C04,
// cycle 023). `hyBase[X]` holds the card's tags without its {X} abilities; `hyLack` names the color a deck lacks, if any.
const hyBaseOf = (c, x) => ((c._hy ||= {})[x] ||= { ...c, enables: c.hyBase[x].en, roles: c.hyBase[x].roles, makes: c.hyBase[x].makes || c.makes });
const hyLack = (c, top, wide) => { if (!c.hyBase || top.length !== 2) return null; const miss = Object.keys(c.hyBase).filter((x) => !top.includes(x) && !(wide && wide[x])); return miss.length === 1 ? miss[0] : null; };
const lacksOff = (c, top, wide) => top.length === 2 && !c.offc.every((x) => top.includes(x) || (wide && wide[x]));
const unmuted = (f) => { const m = MUTED; MUTED = null; try { return f(); } finally { MUTED = m; } };
let MUTED_LISTS = new Map(); // the filtered lists of one deal, so each is filtered once (offer speed)
export function setMuted(cards, p, cfg) {
  MUTED = null; MUTED_LISTS = new Map();
  if (!(cfg.offColor && cfg.offColor.tags && p.top.length === 2)) return null;
  const m = new Map();
  for (const c of cards) { if (c.offc && hasBase(c)) { if (lacksOff(c, p.top, p.wide)) m.set(c.id, baseOf(c)); } else if (c.hyBase) { const x = hyLack(c, p.top, p.wide); if (x) m.set(c.id, hyBaseOf(c, x)); } }
  if (m.size) MUTED = m;
  return MUTED;
}
// True when a card's only tie to a tag comes from the part that asks for its off color (the simulator's measure for 053).
export function offOnlyTie(c, t) { return hasBase(c) && !c.requires.includes(t) && unmuted(() => contributes(c, t)) && !unmuted(() => contributes(baseOf(c), t)); }
export function mutedTags(c) { return hasBase(c) ? { is: c.enables.filter((t) => !(c.baseEn || c.enables).includes(t)), roles: c.roles.filter((t) => !(c.baseRoles || c.roles).includes(t)) } : null; }
export function prepareCards(raw, cfg = DEFAULT_CONFIG) {
  for (const c of raw) if (c.creature) for (const t of c.subtypes || []) CREATURE_TYPES.add(t.toLowerCase());
  // A type that exists only on tokens is a creature type too (Eldrazi Spawn: after Elder Spawn left the pool no creature
  // card was a Spawn, and Broodwarden's want for Spawn turned into a type no card could meet).
  for (const c of raw) for (const m of (c.text || "").matchAll(/[Cc]reates? [^.\n(]*?((?:[A-Z][a-z']+ )+)(?:artifact |enchantment )*creature tokens?/g)) for (const t of m[1].trim().toLowerCase().split(" ")) CREATURE_TYPES.add(t);
  const TRIBES = raw.length && !raw[0].enables ? tribeWords(raw) : new Set();
  const PW = new Set(raw.filter((c) => /Planeswalker/.test(c.type || "")).flatMap((c) => c.subtypes || []));
  let names = null;
  const prepOne = (c) => {
    if (c.enables) return c.payoffs ? c : { ...c, payoffs: c.requires }; // already prepared (site build)
    const ty = c.type || "";
    const text = c.text || "";
    const is = new Set((c.is || []).filter((t) => t !== "sacrifice" && t !== "sacrifice-fodder"));   // fodder is computed (see sacrifice-fodder below)
    if (/Instant|Sorcery/.test(ty)) is.add("spells");
    if (!c.creature && !c.land) is.add("noncreature");
    if (/Artifact/.test(ty)) is.add("artifacts");
    if (/Enchantment/.test(ty) || /\bcreates? [^.\n]*\bRole tokens?\b/i.test(c.text || "")) is.add("enchantments");
    if (/Equipment/.test(ty)) is.add("equipment");
    if (/Vehicle/.test(ty)) is.add("vehicles");
    const front = c.name.split(" // ")[0];
    // Role tokens are Auras on a creature, not something to sacrifice (cycle 002).
    const onlyRoles = /\bRole tokens?\b/.test(text) && !/creature tokens?|\b(Treasure|Food|Clue|Blood|Map|Powerstone) tokens?\b/i.test(text);
    if (onlyRoles) is.delete("tokens");
    // Pairing audit, cycle 006: a card that asks for tokens nearly always means creature tokens ("a Food is not a creature
    // token"). A card that only makes Treasure, Food, Clues and the like is fodder for a sacrifice, not a token maker.
    // Gift tokens go to the opponent (their reminder text is the only place the token is named).
    const plain = text.replace(/\([^)]*\)/g, "");
    const thingTok = plain.split(/[.\n]/).some((x) => ((/\b(Treasure|Food|Clue|Blood|Map|Powerstone|Gold|Junk|Lander|Shard|Mutagen) tokens?\b/.test(x) && /\bcreate[sd]?\b/i.test(x)) || /\binvestigates?\b/i.test(x)) && !/\b(its controller|opponents?|that player|each other player) (creates?|investigates?)\b/i.test(x));
    const bodyTok = /creature tokens?|cop(y|ies)|\b(amass|populate|fabricate|afterlife|squad|myriad|encore|embalm|eternalize|mobilize|offspring|incubate|living weapon|for mirrodin)/i.test((c.keywords || []).includes("Gift") ? plain : text); // a gift's token is named only in its reminder text, and goes to the opponent (auditor A3, cycle 023: Into the Flood Maw)
    if (!is.has("tokens") && !onlyRoles && plain.split(/[.\n]/).some((x) => /\b[Cc]reates?\b[^.\n]*\bcreature tokens?\b/.test(x) && !/\b(owners?|controllers?|opponents?|players?|they) (each )?creates?\b/i.test(x))) is.add("tokens");
    if (is.has("tokens") && !bodyTok && (thingTok || (c.keywords || []).includes("Gift"))) is.delete("tokens");
    // Makes artifact tokens (Alex, flag #10, cycle 016: "Sandsteppe War Riders cares about artifact TOKENS, not artifacts
    // generically"): Treasure, Food, Clues and the like, or any token that is an artifact. Not one handed to the opponent.
    if (thingTok || plain.split(/[.\n]/).some((x) => /\b[Cc]reates?\b[^.\n]*\bartifact (creature )?tokens?\b/.test(x) && !/\b(its controller|opponents?|that player|each other player) creates?\b/i.test(x))) is.add("artifact-tokens"); else is.delete("artifact-tokens");
    const roles = new Set(c.roles || []);
    if (c.creature && c.cmc <= 2 && !/\{X\}/.test((c.cost || "").split(" // ")[0])) roles.add("cheap-creature");
    if ((c.keywords || []).some((k) => EVASION_KEYWORDS.has(k))) roles.add("evasion");
    // Evasion is the parent of every way past blockers (Alex, note on Curiosity, 15 Dec 2026: "an evasion parent tag that
    // includes fliers but also menace, trample, and so on"): trample and a creature's own "can't be blocked" count too.
    if (c.creature && ((c.keywords || []).includes("Trample") || new RegExp("(this creature|" + front.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ") can't be blocked", "i").test(plain.replace(/"[^"]*"/g, "")))) roles.add("evasion");
    if (c.creature || /Vehicle/.test(c.type)) {
      const mine = plain.replace(/"[^"]*"/g, "");
      for (const [k, t] of Object.entries(KEYWORD_TAGS)) {
        // Its own keyword, or one it gives itself under a condition (Kor Duelist: "As long as this creature is equipped, it has double strike").
        if ((c.keywords || []).includes(k) || mine.split(/[.\n]/).some((x) => new RegExp("\\b(this creature|it|" + front.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ") (has|gains|gets [^,]*and (has|gains)) [^.]*\\b" + k + "\\b", "i").test(x) && /this creature|\bit\b/i.test(x) && !/\b(target|another|other|enchanted|equipped|each|creatures you control) [^.]*\b(has|have|gains?)\b/i.test(x))) is.add(t);
      }
    }
    // A big spell with a way to cost less (Alex, note on Morbid Curiosity, 15 Dec 2026: "cards that cost 4 or more but have
    // a discount. For example, cards with delve, or affinity"): its mana value stays high while its price does not.
    if (c.cmc >= 4 && !c.land && ((c.keywords || []).some((k) => /^(Delve|Affinity|Convoke|Improvise|Emerge|Evoke|Dash|Blitz|Spectacle|Surge|Prowl|Miracle|Suspend|Madness|Undaunted|Offering|Freerunning|Harmonize)$/.test(k))
      || /\bthis spell costs [^.\n]*\bless to cast\b|rather than pay this spell's mana cost|\baffinity for\b/i.test(plain))) is.add("discounted-highcost");
    // Mana you may spend only on some things does not fix a splash (critic C05: Shang-Chi, Troyan, Eclipsed Realms).
    if (/spend this mana only/i.test(text)) roles.delete("fixing");
    else if ((c.produced || []).filter((m) => "WUBRG".includes(m)).length >= 2) roles.add("fixing");
    // Landfall sources put extra lands onto the battlefield; a mana creature does not.
    // (Landcycling and tutors that put the land into your hand don't count.)
    if (/search your library for [^.]*land[^.]*onto the battlefield|put [^.]*land cards? [^.]*onto the battlefield|additional land|\bcreates? [^.\n]{0,60}\bland tokens?\b/i.test(text.replace(/\([^)]*\)/g, "").replace(/\bnonland\b/gi, "")) || /\bcreates? [^.\n(]{0,40}\bLander tokens?\b/.test(text)) is.add("landfall"); // "nonland permanent card" is no land, and a Lander token fetches one (critic C05, cycle 023) // a land token is a land entering (critic C01, cycle 016)
    // Discard outlets (for madness and similar): your own discards and cycling, not making an opponent discard.
    // Pairing audit, cycle 006: a discard outlet puts a card of your choice into your graveyard. Cycling discards only
    // itself (it has its own tag), and "ward — discard a card" is paid by the opponent.
    const dtext = text.replace(/ward\s*[\u2014-]\s*discard a card/gi, "").replace(/[^.\n]*:[^.\n]*\.\s*Only (any opponent|your opponents|an opponent) may activate this ability/gi, "").replace(/\b(each|an|any|target|that) opponent may discard\b[^.\n]*/gi, "");
    // Sentence by sentence (second audit): not a sentence that has a player or opponent discard, not a payoff ("whenever you
    // discard a card"), and not a cost that only takes a land ("discard a Forest card").
    if (dtext.split(/[.\n]/).some((x) => (/\bdiscard (a|one|two|three|x|that|your hand|any number)/i.test(x)
      && !/(target|each|that|chosen|defending) (player|opponent)s? (each )?discards?|opponents? (each )?discards?|opponents? who (didn't|did not) discard|unless (they|that player) [^.]*discards?|its controller [^.]*discards?|players? each discard|whenever you (cycle or )?discard|whenever (one or more|a|an) (players?|opponents?) discards?|(each|an|target|that) opponent (may )?[^.]*\bor discards? a card|discard another card named|discard an? (Plains|Island|Swamp|Mountain|Forest|land|creature|historic|legendary|artifact|enchantment|instant|sorcery|noncreature|nonland) card/i.test(x))
      || /(each player|target player) draws [^.]*then discards|each player discards/i.test(x)
      || /\bdiscard a creature card\s*:/i.test(x))) is.add("discard"); // a creature card as a cost still fills the graveyard for reanimation (critic C04: Lotleth Troll)
    // A card that exiles what you discard fills no graveyard and takes the card from anything that wanted it there (three
    // auditors, cycle 012: Toluz brought for Woe Strider's escape; Bag of Holding, Necropotence).
    if (/whenever you discard (a card|one or more cards), exile (that card|them|it) from your graveyard/i.test(text)) is.delete("discard");
    // Mechanic enablers read from Scryfall text/keywords (never hand-tagged).
    const kw = new Set(c.keywords || []);
    const has = (...k) => k.some((x) => kw.has(x));
    // A planeswalker whose only poison is behind its last loyalty ability is no poison card (critic C05, cycle 023: Ajani, Sleeper Agent).
    const poisonText = /Planeswalker/.test(ty) ? text.split("\n").filter((ln) => !/^[\u2212-]([5-9]|\d\d):/.test(ln)).join("\n") : text;
    const givesPoison = has("Infect", "Toxic", "Poisonous") || /\bhas infect\b/i.test(text) || /(gets?|give|put|have|gain)s? [^.\n]{0,40}poison counters?|poison counters? on/i.test(poisonText.replace(/\([^)]*\)/g, ""));
    const checksPoison = /(has|have|with) (three|\w+) or more poison counters|for each poison counter|is poisoned/i.test(text);
    if (givesPoison || (/poison counter/i.test(poisonText) && !checksPoison)) is.add("poison");
    if (/can't get poison counters|lose infect/i.test(text)) is.delete("poison"); // Melira undoes it (auditors, cycles 008 and 012)
    if (/venture into the dungeon|take the initiative/i.test(text)) is.add("venture");
    // Face-down creatures on the battlefield (not foretell or hideaway, which only exile cards face down).
    // A card that puts something face down is one; a card that only rewards or punishes face-down creatures is not (critic C02: 42 cards).
    const faceDown = has("Morph", "Megamorph", "Disguise") || (has("Manifest", "Cloak", "Manifest dread") && !/(its controller|that player|target opponent|each opponent|an opponent) (manifests?|cloaks?)/i.test(text)) || /\b(manifests?|cloaks?)\b|(put|turn|cast)[^.\n]{0,60}face down|battlefield face down/i.test(text.replace(/\([^)]*\)/g, "").replace(/(its controller|that player|target opponent|each opponent|an opponent) (manifests?|cloaks?)[^.\n]*/gi, "")); // the opponent's face-down card is not yours (critic C01: Unwanted Remake)
    if (faceDown) is.add("morph"); else is.delete("morph");
    if (has("Scry") || /\bscry (\d|X)/i.test(text)) is.add("scry"); // surveil is not scry ("whenever you scry" does not see it; pairing audit)
    if (has("Kicker", "Multikicker")) is.add("kicker");
    // Not a card that only rewards exploring (critic C03: Wildgrowth Walker), and not Maps handed to the opponent (Get Lost).
    if (/\bexplores?\b/i.test(text.replace(/\([^)]*\)/g, "").replace(/whenever (a|one or more) creatures? you control explores?/gi, "")) || text.replace(/\([^)]*\)/g, "").split(/[.\n]/).some((x) => /\bcreates? [^.]*\bMap tokens?/i.test(x) && !/\b(opponents?|that player|its controller|their controller) creates?\b/i.test(x))) is.add("explore");
    if (/Adventure/.test(ty)) is.add("adventure");
    if (/return [^.]*creature (or \w+ |and\/or \w+ )?cards? [^.]*from (a|your|any|target player's) graveyards? to the battlefield|put [^.]*creature (or \w+ )?card [^.]*from (a|your) graveyard onto the battlefield|enchant creature card in a graveyard/i.test(text)) is.add("reanimation"); // Animate Dead
    if (/\b(put|with|distribute) [^.]*-1\/-1 counters?/i.test(text.replace(/If one or more -1\/-1 counters would be put on[^.]*\./gi, "")) || /\bblights? (\d+|X)\b/i.test(text) || (c.creature && has("Infect", "Wither"))) is.add("minus-counters"); // infect and wither deal damage to creatures as -1/-1 counters (critic C03, cycle 016) // blight N puts -1/-1 counters (critic C06)
    // Spells and Auras that target your own creature (reminder text and Equipment don't count).
    // An Aura meant for the opponent's creature (shrinks it, locks it down, takes it) is not one.
    const noRem = text.replace(/\([^)]*\)/g, "");
    const debuffAura = /Aura/.test(ty) && /enchanted (creature|permanent) (gets -(\d+|X)\/|is a colorless |loses all abilities|can't (attack|block)|doesn't untap|loses (all|flying)|is an? (\d+\/\d+|[A-Z][a-z]+ (creature )?with base)|becomes a )|you control enchanted (creature|permanent)|enchant (creature|permanent) (an opponent controls|you don't control)|damage that would be dealt by enchanted creature|enchanted (creature|permanent)'s controller|(destroy|exile|tap) enchanted (creature|permanent)|if enchanted creature has (flying|menace)/i.test(noRem) && !/enchanted creature gets \+|target creature you control/i.test(noRem);
    if (/Instant|Sorcery|Aura/.test(ty) && !c.creature && !debuffAura && /target creature you control|enchant creature( you control)?\b|target creature gets \+|untap target creature|target creature gains? (indestructible|hexproof|protection)/i.test(noRem.replace(/"[^"]*"/g, ""))) is.add("heroic"); // a spell or Aura, not a land's or artifact's ability (critic C01)
    if (text.split(/[.\n]/).some((x) => /gets? [^.\n]*\{E\}/i.test(x) && !/whenever you get/i.test(x))) is.add("energy"); else is.delete("energy"); // gives energy; a card that only spends it supplies none (audit, cycle 007)
    if (/Lesson/.test(ty)) is.add("lessons");
    // Puts your own lands into your graveyard: sacrifices or discards a land, or is a land that cycles or sacrifices itself.
    if (/(^|\n|[,\u2014:] ?)[Ss]acrifice (a|an|another|two|X|this) (untapped |tapped |nonbasic |basic )?lands?\b|\b(you may|then|and) sacrifice (a|an|another|two) (untapped |tapped |nonbasic |basic )?lands?\b|[Dd]iscard (a|one or more|X|two) land cards?|[Ss]acrifice this land\b/.test(noRem) || (c.land && (c.keywords || []).some((k) => /cycling/i.test(k)))) is.add("lands-in-graveyard"); else is.delete("lands-in-graveyard");
    if (/\{X\}/.test(c.cost || "")) is.add("x-spells");
    if (/oil counter/i.test(text)) is.add("oil");
    // Time counters (cycle 008, tag discovery: three taggers): suspend, vanishing, fading, impending and anything else that carries them.
    if (has("Suspend", "Vanishing", "Fading", "Impending") || /time counters?/i.test(text.replace(/\([^)]*\)/g, ""))) is.add("time-counters");
    if (/start your engines|max speed/i.test(text)) is.add("speed"); // cycle 001: speed cards want each other and a fast deck
    if (has("Connive") || /\bconnives?\b/i.test(text)) is.add("connive");
    if (/Planeswalker/.test(ty)) is.add("planeswalkers");
    if (!c.creature && !c.land && c.cmc <= 2 && /Instant|Sorcery/.test(ty)) is.add("second-spell");
    // Making Eldrazi Spawn or Scions makes {C}; a card that only sacrifices them does not (Deathless Behemoth; critic, cycle 005).
    // Powerstone mana, and mana that says "spend this mana only to cast artifact spells", cannot pay a {C} in a creature's or
    // a spell's cost (audit, cycle 010: Emrakul was brought two Powerstone makers).
    const cOwn = /\{C\}/.test(noRem.replace(/\{C\}[^.\n]*\.\s*Spend this mana only to (cast|activate)[^.\n]*artifact[^.\n]*/gi, ""));
    if (((c.produced || []).includes("C") && (cOwn || !/Powerstone|Spend this mana only to (cast|activate)[^.\n]*artifact/.test(text))) || /creates? [^.\n]*Eldrazi (Spawn|Scion)/.test(text)) is.add("colorless-mana");
    if (c.creature && c.pt && +c.pt[1] > +c.pt[0] && (+c.pt[1] >= 4 || (+c.pt[1] >= 3 && +c.pt[1] >= 2 * +c.pt[0]))) is.add("high-toughness"); else is.delete("high-toughness"); // a real wall or backside: 1/4, 2/4, 0/3; not a 1/2 (audit, cycle 007)
    if (c.creature && kw.has("Flying")) is.add("fliers");
    // What a token does, its maker does (Alex): a card that makes flying creature tokens is a flier for "creatures you
    // control with flying" (critic C04, cycle 015: Custodi Soulbinders' Spirits for Frontier Siege).
    if (/\bcreates? [^.\n]{0,90}creature tokens? with flying\b/i.test(c.text || "") && !/\b(opponent|that player|its controller) creates? [^.\n]{0,90}creature tokens? with flying/i.test(c.text || "")) is.add("fliers");
    // Mill, sentence by sentence: yours unless the sentence has the opponent doing it ("target opponent loses 2 life, then mills six").
    if (noRem.split(/[.\n]/).some((x) => /\bmills?\b/i.test(x) && !/(opponents?|that player|the player|defending player|controller|each other player)\b[^.]*\bmills?\b|\bif (they|the player|that player) mills?\b|whenever (a|any|one or more) players? mills?|whenever you mill|cards? (is|are|was|were) milled/i.test(x))) is.add("mill"); else if (!/(put|and) (the rest|them|those cards) into your graveyard/i.test(noRem)) is.delete("mill"); // a payoff for milling mills nothing (audit, cycle 009: Glowing One)
    // Graveyard as a source: fills your own graveyard (mill, surveil, looting, cycling, dredge). The curated tag also sat on
    // cards that make the opponent discard and on graveyard hate (half of the audit's "graveyard" pairs were wrong).
    if (/\bsearch your library for [^.\n]*cards?[^.\n]*\bput (it|them|that card|those cards|one of them|the rest) into your graveyard\b/i.test(noRem)) is.add("mill");
    if (/(put|and) (the rest|them|those cards) into your graveyard/i.test(noRem) && /top \w+ cards? of your library/i.test(noRem)) is.add("mill"); // the rest of a look goes to the graveyard (Satyr Wayfinder)
    // Milling the opponent (cycle 011): its own tag, asked for by cards that count an opponent's graveyard.
    if (/(target (player|opponent)|each (player|opponent)|that player|defending player|its controller)[^.\n]{0,40}\bmills?\b|puts? the top [^.\n]* of (their|his or her|target player's|that player's|each opponent's) library into/i.test(noRem)) is.add("opp-mill");
    if (is.has("mill") || is.has("discard") || has("Surveil", "Dredge") || /\bsurveil (\d|X)/i.test(noRem)) is.add("graveyard");
    else if (is.has("graveyard") && !/into your graveyard|from your library into/i.test(noRem)) is.delete("graveyard");
    // Interaction and its kinds (roles removal / burn / counterspell / sweeper come from the data).
    const own = text.replace(/"[^"]*"/g, ""); // without abilities this card grants to other things
    if (text.split(/[.\n]/).some((s) => /\breturn\b[^.]*\bto (its|their) owners?'s? hands?/i.test(s) && /\b(target|each|all)\b/i.test(s) && !/you control|you own|exiled|graveyard/i.test(s))) is.add("bounce");
    if (/(?:^|[\s(])tap (?:or untap )?(?:up to \w+ |\w+ (?:other )?)?target (?!creature you control|permanent you control|land you control|artifact you control)/im.test(text) || /\bdetains? (up to \w+ )?target/i.test(text) || /\bdamage to target creature\. Tap that creature\b/i.test(text) || /\btap all (nonwhite |nonblue |nonblack |nonred |nongreen |untapped )?creatures (target (player|opponent)|your opponents|an opponent|that player|each opponent) controls?\b/i.test(text)) is.add("tapper");
    // Makes the opponent discard. Not the payoffs for it ("whenever an opponent discards") and not wheels that refill the hand.
    if (text.replace(/\([^)]*\)/g, "").split(/[.\n]/).some((x) => /(target|each) (player|opponent)s? discards|opponent discards|that player discards (that|those|it\b|a card|two cards|\w+ cards? at random)|(target|each) (player|opponent)[^.]*reveals? (their|his or her) hand/i.test(x)
      && !/whenever (an opponent|a player|one or more|each opponent|target opponent) discards|then draws?|draws? (that many|seven|cards equal)|if (an|that|target) opponent discards/i.test(x))
      && !/target player draws/i.test(text)) is.add("opp-discard"); // "target player draws three, then discards two" is card draw for you (Compulsive Research)
    // Bounce is its own kind of interaction, not removal.
    if (is.has("bounce") && !/destroy|exile|damage|gets? [-+]\d+\/-\d|fights?|sacrifices?|on (the )?(top|bottom) of/i.test(noRem)) roles.delete("removal"); // reminder text left out: flashback's "then exile it" kept Silent Departure a removal spell (critic C02, cycle 016)
    // --- Tags adopted in cycle 001 (from discovery taggers and playtest critics) ---
    const bare = own.replace(/\([^)]*\)/g, ""); // no reminder text, no abilities granted to other things
    // Steal: takes control of something an opponent has. (Not "its owner gains control" or taking back what you own.)
    const stealS = bare.split(/[.\n]/).filter((s) => /\b(gain control of|exchange control of)\b/i.test(s) && !/\b(opponent|player|controller|owner)s? gains? control|you own\b|gain control of this\b|\b(player|opponent)[^.]{0,40}\bmay gain control/i.test(s));
    if (stealS.length || /\byou control enchanted (creature|permanent|artifact|land)\b/i.test(bare)) is.add("steal");
    const threaten = stealS.some((s) => /until end of turn/i.test(s));
    // Sacrifice outlet: sacrificing your own creature or permanent is a cost you can pay on demand (an ability cost or an additional cost).
    // Known misses: outlets worded as an effect ("you may sacrifice a creature. If you do, ...").
    const outletCost = bare.match(/(?:^|\n|[,\u2014] ?)sacrifice (?:a|an|another|two|three|x|any number of) ([^:.\n]*?)(creature|artifact|permanent|token)s?[^:.\n]*:/i)
      || (/Equipment|Aura/.test(ty) && noRem.match(/(?:equipped|enchanted) creature [^"\n]{0,40}"[^"]*?sacrifice (?:a|an|another) ([^:."]*?)(creature|permanent)[^:."]*:/i))
      || bare.match(/as an additional cost to cast this spell, sacrifice (?:a|an|another|two|x) ([^.\n]*?)(creature|artifact|permanent)/i);
    // "Sacrifice an artifact or creature" takes creatures too (critic C04, cycle 011: 45 cards were read as artifact-only).
    if (outletCost && !/creature|permanent/i.test(outletCost[2]) && /\bsacrifice (a|an|another|two|x) (other )?(artifact or creature|creature or artifact)/i.test(bare)) outletCost[2] = "creature";
    // An outlet worded as a trigger you may use every turn (critic C02, cycle 015: Vampire Gourmand, Namazu Trader).
    if (!outletCost && /whenever (this creature|[^.\n]{0,30}) attacks, you may sacrifice (a|an|another) (other )?(creature|permanent)\b/i.test(bare)) is.add("sac-outlet");
    if (!outletCost && /\byou may sacrifice (a|an|another) (other )?(nontoken )?(creature|permanent)\b[^.\n]*\.\s*If you do\b/i.test(bare)) is.add("sac-outlet");
    if (outletCost && /creature|permanent/i.test(outletCost[2])) is.add("sac-outlet"); // an outlet for artifacts only does not kill your creature (pairing audit)
    // "Sacrifice a Goblin:" is an outlet too when the card is a Goblin or makes them: it can always pay with itself or its
    // own tokens (critic C02, cycle 012: Sling-Gang Lieutenant, Marsh Flitter, Weirding Shaman; open since cycle 001).
    if (!outletCost) for (const m of bare.matchAll(/(?:^|\n|[,\u2014] ?)[Ss]acrifice (?:a|an|another|two) ([A-Z][a-z]+)[^:.\n]*:/g)) {
      const t = singular(m[1], TRIBES);
      // Not when it asks for two or for another one and makes none itself: it cannot pay alone (three auditors, cycle 013: Eldrazi Ravager).
      const selfPays = !/[Ss]acrifice (another|two)\b/.test(m[0]);
      if (t && (((c.subtypes || []).some((x) => x.toLowerCase() === t.toLowerCase()) && selfPays) || new RegExp("\\b" + t + "\\b[^.\\n]{0,40}creature tokens?", "i").test(bare))) typedOutlets.add(c), is.add("sac-outlet");
    }
    // Graveyard-ability (Alex, Beetle example): the card does something from your own graveyard, whether it is cast from there
    // (flashback, escape, disturb), comes back by itself (unearth, embalm), or has an ability that works there.
    // Alex, 4 Dec 2026: every card with an effect from the graveyard counts, one-shot or not (flashback, disturb, harmonize,
    // beam me up), and so does a card that brings itself back when something happens (Bloodghast, Spit Flame).
    const selfName = (c.name.split(" // ")[0].split(",")[0]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (has("Flashback", "Escape", "Unearth", "Disturb", "Embalm", "Eternalize", "Jump-start", "Retrace", "Aftermath", "Encore", "Harmonize", "Scavenge", "Recover", "Dredge", "Beam me up", "Mayhem")
      || /\b(cast|play) this (card|spell) from your graveyard\b|exile this card from your graveyard|(^|\n)[^\n:]*:[^\n]*this card from your graveyard|this card is in your graveyard/i.test(bare)
      || new RegExp(`(return|put) (this card|${selfName})(, [^.]*,)? from your graveyard`, "i").test(bare.replace(/when a spell or ability an opponent controls causes you to discard this card[^.\n]*/gi, ""))) is.add("graveyard-ability");
    // Evasion-granting (Alex): gives another creature a way past blockers. Saboteur: a creature that pays off for hitting the player.
    const EV = "(flying|menace|shadow|fear|intimidate|horsemanship|skulk|protection from creatures)";
    if (new RegExp("(target|enchanted|equipped)[^.\\n]{0,60}creature[^.\\n]{0,140}(gains?|has|have|and) " + EV + "|(target|enchanted|equipped) creature[^.\\n]{0,60}can't be blocked|target [^.\\n]{0,40}creature[^\\n]{0,90}\\b(it|that creature) (gains? " + EV + "|can't be blocked)|creatures you control (gain|have) " + EV + "|creatures you control can't be blocked", "i").test(bare) && !debuffAura) is.add("evasion-granting");
    // Trample given to another creature, and flying given to a kind of creature ("each attacking Human gains flying"), are
    // evasion handed out too (critics C01 and C04, cycle 026; Alex, 15 Dec 2026: an evasion parent "that includes fliers but also menace, trample, and so on").
    if (!debuffAura && /(target|enchanted|equipped) creature[^.\n]{0,80}(gains?|has|and) trample\b|\b(other|each attacking|each other|attacking) [^.\n]{0,30}(creatures?|[A-Z][a-z]+s?)( you control)? (gains?|have|has) (flying|trample|menace)\b|\bcreatures you control (gain|have) trample\b/.test(bare)) is.add("evasion-granting");
    // Stopping the blockers lets attackers through as well as evasion does (discovery, cycle 008: Glarewielder).
    if (/(target|up to \w+ target) creatures? can't block this turn|creatures (your opponents control |target (player|opponent) controls )?can't block this turn/i.test(bare)) is.add("evasion-granting");
    const sabo = c.creature && /whenever (this creature|[^.\n]{0,40}) deals (combat )?damage to (a player|an opponent)/i.test(bare) && !/whenever (a|another|one or more|an?other) [^.\n]{0,40}(creatures?|you control)[^.\n]{0,30} deals? combat damage/i.test(bare);
    if (sabo) is.add("saboteur");
    // --- Tags adopted in cycle 002 (discovery taggers, both runs) ---
    // Opp-exile: puts the opponent's cards into exile (exile removal, graveyard exile, ingest). Processors need it.
    if (has("Ingest") || (/\bexile (up to \w+ )?(another )?target (creature|permanent|nonland permanent|artifact|enchantment|planeswalker|spell|attacking|tapped|nonland|noncreature|card from a graveyard)|exile [^.\n]{0,60}(an opponent controls|you don't control|opponent's graveyard|from (a|target player's|each opponent's|all) graveyards?)|opponent exiles/i.test(bare)
      && !/exile (another )?target (creature|permanent|artifact)[^.\n]{0,25} you control|exile target [^.\n]{0,30}from your graveyard|then return (it|that card|them|those cards) to the battlefield|return (it|that card|the exiled cards?) to the battlefield under (its|their) owner/i.test(bare))) is.add("opp-exile");
    // A card that only rewards proliferating does not proliferate (auditor, cycle 012: Scheming Aspirant brought for Tablet of Compleation).
    if (/\bproliferates?\b/i.test(bare.replace(/when(ever)? you proliferate/gi, "")) || /for each kind of counter on target [^.\n]*another counter of that kind/i.test(bare)) is.add("proliferate");
    // Cycle 003 (discovery, three taggers each): the Ring, and playing cards from exile.
    if (/the Ring tempts you|Ring-bearer/i.test(bare)) is.add("ring");
    if (/exile the top [^.\n]*cards? of your library[^\n]{0,160}(you may|may) (play|cast)|exile [^.\n]*\. (until|you may)[^.\n]{0,80}(play|cast) (it|that card|them|those cards|cards exiled)/i.test(bare) || has("Foretell", "Plot", "Warp", "Suspend", "Rebound") || /\b(has|have|gains?) (foretell|suspend|rebound)\b/i.test(bare)) is.add("cast-from-exile"); // warp, suspend and rebound cast from exile too (discovery, cycle 008)
    if (/creates? [^.\n]*\bFood tokens?/i.test(bare)) is.add("food");
    if (has("Plot") || /\bplot(ted)?\b/i.test(bare)) is.add("plot");
    if (/\bAura\b/.test(ty) && !debuffAura) is.add("auras"); // a removal Aura goes on the opponent's creature (second audit)
    if (has("Cycling", "Landcycling", "Basic landcycling", "Typecycling") || /\b[a-z]*cycling \{/i.test(noRem)) is.add("cycling");
    // Not Treasure the opponent is handed (critic C04, cycle 014: Wanted Scoundrels).
    if (bare.split(/[.\n]/).some((x) => /\bcreates? [^.]*\bTreasure tokens?/i.test(x) && !/\b(opponents?|each other player|that player) creates?\b/i.test(x))) is.add("treasure");
    // What a token does, its maker does (Alex, 4 Dec 2026: "Every Treasure maker should count as fixing. Same thing for Clues
    // and card draw, Blood and rummaging, Mutagen tokens and counters"). The rest of the list is the same reasoning applied
    // to the other tokens that do something: Gold and Landers fix, Food gains life, Maps and Incubators make counters,
    // Powerstones ramp, Shards draw, Junk plays cards from exile. A token handed to the opponent does not count.
    const makesTok = (name) => bare.split(/[.\n]/).some((x) => new RegExp(`\\bcreates? [^.]*\\b${name} tokens?`, "i").test(x) && !/\b(opponents?|each other player|that player|its controller|their controller) creates?\b|if (you|a player|an effect) would create/i.test(x)); // a token handed to the opponent is not yours (critic C04, cycle 023: An Offer You Can't Refuse)
    let tokenFix = false;
    // (Not a land: a land's fixing is the mana it taps for. Critic C04, cycle 009: Volatile Fault, a colorless land that makes one
    // Treasure when sacrificed, took the fixing-land seat.)
    if (!c.land && (makesTok("Treasure") || makesTok("Gold") || makesTok("Lander"))) { roles.add("fixing"); tokenFix = true; }
    if (makesTok("Lander") || makesTok("Powerstone")) roles.add("ramp");
    if (makesTok("Clue") || makesTok("Shard") || /\binvestigates?\b/i.test(bare)) roles.add("card-advantage");
    if (/\bChoose (one|two|three|one or more|one or both|up to (one|two|three)|any number) (\u2014|—|-)|\bEscalate\b|\bSpree\b|\bEntwine\b|\bTiered\b/.test(noRem) && /Instant|Sorcery/.test(ty)) is.add("modal"); // cycle 011
    const makesClue = makesTok("Clue") || bare.split(/[.\n]/).some((x) => /\binvestigates?\b/i.test(x) && !/whenever you investigate/i.test(x));
    if (makesClue) is.add("clues"); // cycle 010: asked for by the few cards that want Clues or investigating without making them
    if (makesTok("Blood")) is.add("discard");
    // ---- cycle 012, from discovery ----
    // Blood (two taggers; the same shape as `clues`): asked for by the few cards that spend Blood tokens and make none.
    if (makesTok("Blood")) is.add("blood");
    // Coin flips (two taggers, cycle 023, on Breeches): like with like. The few cards that reward a flip won or lost, or
    // change how flips come out (Krark's Thumb, Okaun, Tavern Scoundrel), ask for cards that flip.
    if (/\bflips? (a|two|three|four|five|X) coins?\b/i.test(noRem)) is.add("coin-flip");
    // Prepare (two taggers): a creature with a prepare spell, which it may cast a copy of while it is prepared. Asked for by
    // the cards that prepare other creatures (Skycoach Waypoint, Codie). One that enters prepared is prepared again each time
    // it enters, so it counts as a creature with an enters ability.
    if (c.creature && c.name.includes(" // ") && /\b(enters|becomes) prepared\b/i.test(text)) { is.add("prepare"); if (/\benters prepared\b/i.test(text)) is.add("etb"); }
    if (makesTok("Mutagen") || makesTok("Map") || makesTok("Incubator")) is.add("counters");
    if (makesTok("Food")) is.add("lifegain");
    if (makesTok("Junk")) is.add("cast-from-exile");
    // An Adventure's creature is cast from exile (critic C06, cycle 023: 135 of 139 Adventures lacked the tag, so "cast a
    // spell from anywhere other than your hand" never saw them).
    if (/\u2014 Adventure\b/.test(ty)) is.add("cast-from-exile");
    // "Kicker—Sacrifice a creature" is a way to sacrifice one (critic C06, cycle 023: Stomped by the Foot).
    if (/\bKicker\s*[\u2014-]\s*Sacrifice (a|an|another) (artifact or )?creature\b/i.test(text)) is.add("sac-outlet");
    if (c.creature && has("Defender")) is.add("defender");
    // Counter-giver (cycle 007): puts +1/+1 counters on creatures other than itself. `counters` has two meanings on the asking
    // side: creatures that have counters (proliferate, "each creature with a +1/+1 counter"), which a creature that only
    // grows itself supplies, and counters put on the asking card ("whenever one or more +1/+1 counters are put on this
    // creature"), which only a giver supplies (pairing audit, cycle 006: 46-50% of the second kind's pairs were wrong).
    if (/puts? (a|an|one|two|three|four|five|x|that many|\w+) \+1\/\+1 counters? on (each of )?(up to \w+ )?(another |other )?(target|each|any number of)[^.\n]{0,40}creatures?|\+1\/\+1 counters? on each (other )?creature you control|distribute \w+ \+1\/\+1 counters|\b(support|bolster) \d|move (a|any number of|one or more|x) \+1\/\+1 counters?|(target|enchanted|equipped|another) [^.\n]{0,60}creature[^.\n]{0,80}[.,] (then )?put (a|an|one|two|three|x) \+1\/\+1 counters? on (it|that creature)\b|enchanted creature (attacks|deals)[^.\n]{0,60}put (a|an|one|two) \+1\/\+1 counters? on it/i.test(bare) || /\bproliferates?\b/i.test(bare.replace(/when(ever)? you proliferate/gi, "")) || has("Mentor", "Graft", "Modular") || makesTok("Mutagen") || /target creature you control explores/i.test(bare)) is.add("counter-giver");
    // --- Tags adopted in cycle 006 (readers' ideas with no tag; the keyword census) ---
    const costCols = new Set((c.cost || "").match(/[WUBRG]/g) || []);
    // Colorless: a nonland card with no colored mana in its cost, or Devoid ("colorless spells you cast", "another colorless creature").
    if (!c.land && (has("Devoid") || (!costCols.size && !(c.colors || []).length))) is.add("colorless");
    // Untap: untaps your own creature or permanent on demand (for inspired, and for anything with a tap ability). Not a
    // threaten effect, which untaps what it steals.
    if (!stealS.length && /\buntap (another |up to \w+ )?(other )?target (creature|permanent)\b(?! an opponent)|\buntap (all|each) (other )?(creatures|permanents) you control|: untap (enchanted|equipped) creature|untap (enchanted|equipped) creature\b/i.test(bare)) is.add("untap");
    // Flash: something to do on the opponent's turn (an instant, or a card with flash).
    if (!c.land && (/Instant/.test(ty.split(" // ")[0]) || has("Flash"))) is.add("flash");
    // Activated-ability: a creature with an ability you pay mana to use (not a mana ability).
    if (c.creature && own.replace(/\([^)]*\)/g, "").split("\n").some((l) => /^[^:"]*\{[^:"]*:/.test(l) && !/: add \{|: add (one|two|three|x) mana/i.test(l))) is.add("activated-ability");
    // ---- Properties (16 Dec 2026): what a card's abilities do, so a narrow need can name it ----
    // Alex on Loki, God of Mischief ("Whenever a player or permanent becomes the target of an ability you control, draw a
    // card"): it was given `etb`, "but it's not quite right because Loki needs *any* ability, not necessarily an ETB, that
    // targets. For instance, Elvish Visionary does not synergize with Loki. Flametongue Kavu does. Blinding Mage does.
    // Llanowar Elves does not." Targeted-ability: a permanent with an activated or triggered ability that targets. Spells
    // are not abilities (an Aura targets as a spell; the instant half of an Adventure is a spell), so only permanent faces
    // are read. Equip, reconfigure, fortify, mentor, backup, modular, provoke, soulshift, haunt and support target too.
    { const faces = noRem.split(" // "), ftypes = ty.split(" // ");
      const tgt = (l) => /\btargets?\b/i.test(l.replace(/becomes? the target|can't be the target|be the target of|target of (a|an) (spell|ability)|(spell|ability) that targets|changes? the targets?|new targets?|same target|that target\b|those targets|its targets?|their targets?|targets? only/gi, ""));
      if (faces.some((f, i) => !/Instant|Sorcery/.test(ftypes[i] || ftypes[0]) && f.split("\n").some((l) => !/^Enchant\b/.test(l) && tgt(l))) || (!/Instant|Sorcery/.test(ftypes[0]) && has("Equip", "Reconfigure", "Fortify", "Mentor", "Backup", "Modular", "Provoke", "Soulshift", "Haunt", "Support"))) is.add("targeted-ability"); }
    // Valiant-abilities (Alex, 17 Dec 2026, on Whiskerquill Scribe): "Can we add a tag for abilities that target your own
    // creatures? Maybe just call it valiant-abilities or something... It doesn't explicitly have to say 'target creature you
    // control', something like Devotee of Strength would work for this." A permanent with an activated or triggered ability
    // that can target a creature of yours and does it no harm; Equipment and the keywords that target your own. Spells that
    // do it are `heroic`.
    let vaOnce = false;
    { const perm = !/Instant|Sorcery/.test(ty.split(" // ")[0]);
      const friendly = (l) => /(:|\bwhen(ever)?\b|\bat the beginning\b|^\s*\u2022)[^\n]*\btarget ((?!creature\b|permanent\b)[A-Za-z'-]+ ){0,3}(creature|permanent)s?\b(?! cards?\b)(?! (an opponent|you don't|that player|defending player) controls?)/i.test(l)
        && !/\bdestroy|\bexile (up to \w+ )?(another )?target|damage to (up to \w+ )?(another )?target|gets? [-\u2212](\d+|X)|\btap (up to \w+ )?(another )?target|\bfights?\b|can't (block|attack)|gain control|to (its|their) owner's hand|doesn't untap|loses? all|sacrifices?\b|target creature (an opponent|you don't) control|-1\/-1 counter|stun counter|goad|from (your|a) graveyard/i.test(l);
      const lines = bare.split("\n").filter((l) => !/^Enchant\b/.test(l));
      const va = perm && (lines.some(friendly) || has("Equip", "Reconfigure", "Mentor", "Backup", "Modular", "Support", "Outlast") && has("Equip", "Reconfigure", "Mentor", "Backup", "Modular", "Support"));
      if (va) is.add("valiant-abilities"); else is.delete("valiant-abilities");
      vaOnce = va && !has("Equip", "Reconfigure", "Mentor") && !lines.some((l) => friendly(l) && /^[^:\n]*:|\bwhenever\b|\bat the beginning\b/i.test(l)); }
    // Taps-own: taps your own creatures as a cost or an effect (convoke, crew, saddle, station, "tap an untapped creature you
    // control"). What "whenever this creature becomes tapped" and {Q} costs look for (critic C02, cycle 017; readers, 9 cards).
    if (has("Convoke", "Crew", "Saddle", "Station", "Conspire", "Enlist") || /\btap (\w+|any number of|one or more) (other )?untapped (?!artifacts?\b|lands?\b|permanents?\b)[^.:,\n]{0,30}you control\b|\btap (another |up to \w+ )?target (untapped )?creature you control\b|\btap all (other )?creatures you control\b|\btap (\w+) untapped (artifacts and\/or creatures|creatures and\/or artifacts|artifacts, creatures, and\/or lands) you control\b/i.test(noRem)) is.add("taps-own");
    // Pays-life: costs you life by its own text (a payment or a drawback), which "whenever you lose life" and low-life cards
    // look for (readers, 12 cards: Death's Shadow, Font of Agonies).
    if (!c.land && (/\bpay (\d+|X|half your) life\b|\byou (?:[a-z ,]{0,40} and )?lose (\d+|X|half your|that much) life\b|\btarget player draws [^.]*\band loses \d+ life\b|\bloses? life equal to[^.]*\byou\b|\b(it|this creature|this permanent|this enchantment|this artifact) deals (\d+|X) damage to you\b/i.test(bare.replace(/\bWard\s*[—-]\s*Pay (\d+|X) life/gi, "")) || /\/P\}/.test(c.cost || ""))) is.add("pays-life");
    // Self-damage: deals damage to your own creatures, by a sweep that hits both sides or a ping you can point anywhere and
    // use again. What enrage and "whenever this creature is dealt damage" look for (readers, 14 cards).
    if (/\btarget creature you control fights\b|\bfights? (up to one |another )?target creature\b/i.test(bare)) is.add("self-damage");
    if (/\bdeals? (\d+|X|that much) damage to each (other )?creature\b(?! (an opponent|your opponents|target opponent|that player|defending player|target player) controls?| blocking| your opponents| you don't control)|\bdamage to each creature you control\b/i.test(bare) || bare.split("\n").some((l) => /^[^.\n"]{0,60}: [^.\n]*\bdeals 1 damage to (any target|target creature\b(?! an opponent))/i.test(l))) is.add("self-damage");
    // Dice: rolls dice.
    // A card that only rewards rolling ("whenever you roll one or more dice") rolls none (audit, cycle 008).
    if (bare.split(/[.\n]/).some((x) => /\brolls? (a|an|two|three|four|x|one or more) (d\d+|dice|die|six-sided|additional)/i.test(x) && !/whenever (you|a player|an opponent) rolls?/i.test(x))) is.add("dice"); else is.delete("dice");
    // Afterlife leaves a Spirit behind when the creature dies (the reminder text says so; the keyword alone did not count).
    if (c.creature && has("Afterlife")) is.add("death-trigger");
    // Multicolored by its mana cost. The colors field holds color identity, which made 670 one-color cards with an off-color
    // ability "gold" (critics C01 and C05, cycle 005). Devoid cards are colorless.
    if (!c.land && !has("Devoid") && new Set((c.cost || "").split(" // ")[0].match(/[WUBRG]/g) || []).size >= 2) is.add("gold");
    if (has("Extort")) is.add("lifegain");
    // Buff (Alex): makes your creatures bigger, for a turn or for good.
    if (/target [^.\n]{0,30}creature[^.\n]{0,40}gets \+\d|put (a|an|two|three|four|five|x|that many) \+1\/\+1 counters? on (each of )?(up to \w+ )?(another )?(other )?(target|each)[^.\n]{0,30}creature|creatures you control get \+\d|(enchanted|equipped) creature gets \+\d|creature you control attacks[^.\n]{0,40}\bit gets \+(\d|X)|each of those creatures gets \+\d/i.test(bare.replace(/\b([A-Z][a-z]+)s? (?:creatures )?you control get \+\d/g, (m0, w) => (singular(w, TRIBES) ? "" : m0)))) is.add("buff");
    // Mana sink (Alex, 17 Dec 2026, on Zhur-Taa Ancient): "It should go on cards that either cost 7+, or give card advantage,
    // have X in the mana cost, or have an activated ability that can be activated multiple times in a turn (doesn't say
    // 'activate only once each turn' and doesn't cost a tap)." The last clause is a property of its own, because cards
    // whose mana lasts only through combat (firebending) want exactly it.
    const abil = bare.split("\n").map((l) => ({ l, m: l.match(/^([^:"]*\{[^:"]*):/) })).filter((x) => x.m && /\{(\d+|X|[WUBRGC](\/[WUBRGCP2])?)\}/.test(x.m[1]) && !/\{[TQ]\}/.test(x.m[1])
      && !/: add \{|: add (one|two|three|X|an amount) |activate only once|sacrifice this|exile this|return this/i.test(x.l) && !x.l.toLowerCase().includes("sacrifice " + front.toLowerCase()));
    const repeatable = !/Instant|Sorcery|Planeswalker/.test(ty.split(" // ")[0]) && abil.length > 0;
    if (repeatable && abil.some((x) => !/activate only as a sorcery/i.test(x.l))) is.add("repeatable-ability"); else is.delete("repeatable-ability");
    const sinkByCards = !repeatable && !(c.cmc >= 7) && !/\{X\}/.test(c.cost || "") && !c.land && roles.has("card-advantage");
    if (repeatable || (!c.land && (c.cmc >= 7 || roles.has("card-advantage") || /\{X\}/.test(c.cost || "")))) is.add("mana-sink"); else is.delete("mana-sink");
    // A big creature, shown as a tag so the audit page says what the engine already counts (Alex on Zhur-Taa Ancient:
    // "Should this thing have some kind of big creature tag?").
    if (c.creature && +((c.pt || [])[0]) >= 4) is.add("big-creatures"); else is.delete("big-creatures");
    // Land destruction (Alex, 17 Dec 2026: "Invader Parasite... Stone Rain, Pillage, Ghost Quarter").
    if (/\b(destroy|exile)s? (up to (one|two|three) )?(another )?(target|all|each|two target|three target|X target) (nonbasic |basic |non-\w+ |tapped |untapped )*lands?\b(?! you control)|\b(destroy|exile)s? (up to (one|two) )?target [^.\n]{0,48}\bor land\b|\b(player|opponent) sacrifices (a|two|X|that many) lands?\b/i.test(bare)) is.add("land-destruction"); else is.delete("land-destruction");
    // Exiles cards from your own graveyard (Alex on Teval's Judgment: "it also works with GY exile (make that a tag if it isn't)").
    if (has("Delve", "Escape", "Collect evidence") || /\bexiles? (a|an|another|two|three|four|five|six|seven|X|any number of|up to \w+|all|target) [^.\n]{0,40}\bcards? (from|in) your graveyard\b|\bcollect evidence\b/i.test(bare)) is.add("graveyard-exile"); else is.delete("graveyard-exile");
    if (has("Protection")) is.add("protection");
    if (has("Jump-start")) is.add("discard");
    // ---- Cycle 020: lines of synergy found by reading rares as build-arounds and by grouping payoffs by the clause they share
    // (Alex, 18 Dec 2026: "building out more lines of synergy... selecting a random rare or mythic rare card, thinking about
    // what kinds of support it needs, and then building out potential new tags from there").
    // learn (Alex, 18 Dec 2026, on Retriever Phoenix: "This card also wants to go with other Learn effects").
    if (has("Learn")) is.add("learn"); else is.delete("learn");
    // attackers: a creature that is attacking by turn three, or a card that puts two or more bodies on the table. What raid,
    // battalion and "whenever you attack" pay off for (about 230 cards shared those clauses and no need; the score panel of
    // cycle 019 asked for "a low-curve aggressive deck" three times).
    {
      const m = bare.match(/creates? (a|an|one|two|three|four|five|six|X|\d+) [^.\n]{0,60}creature tokens?/i), many = m && !/^(a|an|one)$/i.test(m[1]);
      const p0 = c.pt ? parseFloat(c.pt[0]) : NaN;
      if ((c.creature && !has("Defender") && ((c.cmc <= 3 && p0 >= 2) || has("Haste"))) || many) is.add("attackers"); else is.delete("attackers");
    }
    // hand-size: keeps a hand full. What "equal to the number of cards in your hand" and "no maximum hand size" build toward
    // (two taggers, cycle 020; 44 cards shared the clause with no need).
    // graveyard-types (three taggers, cycle 021, as "delirium"): a noncreature permanent that puts itself into your graveyard,
    // so the graveyard holds an artifact, an enchantment or a land beside the creatures and spells every deck bins.
    if (!c.creature && /Artifact|Enchantment|Land|Planeswalker|Battle/.test(c.type || "") && (/\bSaga\b/.test(c.type || "") || (c.keywords || []).some((k) => /cycling$/i.test(k))
      || /\bsacrifice (this (artifact|enchantment|land|saga|aura|permanent|equipment)|it)\b(?! unless)/i.test(bare) || new RegExp("\\bsacrifice " + (c.name || "").split(" // ")[0].split(",")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b(?! unless)", "i").test(bare))) is.add("graveyard-types"); else is.delete("graveyard-types");
    if (/\bno maximum hand size\b/i.test(bare) || /\bdraws? (three|four|five|six|seven|X) cards\b|\bdraw cards equal to\b|\bdraws? that many cards\b/i.test(bare)) is.add("hand-size"); else is.delete("hand-size");
    // opp-draw: makes an opponent draw. What Underworld Dreams and "whenever an opponent draws a card" ask for (three taggers).
    if (/\beach (player|opponent) draws\b|\btarget (player|opponent) draws\b|\b(each|target) opponent[^.\n]{0,40}draws? (a|\w+) cards?\b|\bits controller draws\b|\bthat player draws\b/i.test(bare)) is.add("opp-draw"); else is.delete("opp-draw");
    // Blink: flickers or bounces your own permanent (two critics and two auditors, cycle 019; 14 readers' ideas before
    // that). What a card that pays off on its own creature leaving and returning asks for.
    if (/\breturn (a|an|another|target|two|one or more|up to \w+) [^.\n]{0,30}(creature|permanent)s? you control to (its|their) owner'?s? hands?/i.test(bare)
      || /\bexile (another |up to \w+ )?(other )?target [^.\n]{0,30}(creature|permanent|artifact)s?[^.\n]{0,25} you control\b[^\n]{0,120}\breturn (it|that card|them|those cards|the exiled cards?) to the battlefield/i.test(bare)
      || /\bexile [^.\n]{0,40}(creature|permanent)s? you control, then return\b/i.test(bare) || has("Ninjutsu", "Champion")) is.add("blink"); else is.delete("blink");
    // Makes mana of any color, or all five at once: what a card with a five-color cost is looking for (Alex on Worldheart
    // Phoenix beside Iridescent Tiger: the Phoenix "wants you to have access to all five colors of mana and Iridescent Tiger provides it").
    // An any-color ability handed to your own lands or permanents in quotes counts too (critic C02, cycle 025: Greenhouse and 66 more).
    if (/"[^"]*\badd one mana of any color\b[^"]*"/i.test(noRem) && /(lands?|creatures?|permanents?|artifacts?) you control (have|has|gain)|enchanted (land|creature|permanent) (has|gains)|\b(it|they) (has|have|gains?)\b|tokens? with "/i.test(noRem)) is.add("five-color");
    else if (/\bmana of any (one )?color\b|\bmana of any type\b(?! that)|\bmana in any combination of colors\b|\badd \{W\}\{U\}\{B\}\{R\}\{G\}/i.test(bare.replace(/\b(spend )?mana as though it were mana of any (color|type)[^.\n]*/gi, "").replace(/\bmana of any type can be spent[^.\n]*/gi, ""))) is.add("five-color"); else is.delete("five-color");
    // Mana that may only be spent on one kind of spell is not what a five-color or {C} cost is looking for (pairing audit,
    // cycle 020: Hydro-Channeler, Vibranium Mining Mech, Titans' Nest).
    if (/\bspend this mana only (to cast|on)\b|\bthis mana can't be spent to cast\b/i.test(bare) && !/\bspend this mana only to cast (creature|permanent) spells\b/i.test(bare)) { is.delete("five-color"); if (!/\{C\}/.test(c.cost || "")) is.delete("colorless-mana"); }
    // Lands fetched or returned straight onto the battlefield are ramp (Alex on Oblivion Sower: "This is also ramp, I guess").
    if (/\bput (any number of|a|an|up to \w+|all|those|two|X) [^.\n]{0,50}\bland cards?[^.\n]{0,80}\bonto the battlefield\b/i.test(bare)) roles.add("ramp");
    // A permanent that makes a class of your spells cheaper is ramp for them (three taggers, cycle 019: Cloud Key).
    if (!/Instant|Sorcery/.test(ty.split(" // ")[0]) && /\b(spells|abilities) you cast[^.\n]{0,50}\bcost \{\d\} less\b|\bspells you cast of the chosen type cost \{\d\} less/i.test(bare)) roles.add("ramp");
    const faceOnly = roles.has("burn") && /damage to (target|each|that) (player|opponent)|damage to the player or planeswalker/i.test(bare) && !/any target|any other target|target (creature(?! you control)|attacking|blocking|tapped|permanent|planeswalker|battle)|each (other )?creature|destroy|exile target|fights?\b|-\d+\/-\d+/i.test(bare);
    // Damage that can only hit a player removes nothing: it is burn, not removal (critics C01, C02 and C04, cycle 010: three
    // such cards made a pool count as holding removal, and the offers stopped bringing any).
    if (faceOnly) roles.delete("removal");
    // An edict every player pays is not removal a creature deck can count on (critic C01, cycle 010: Rankle's Prank).
    if (roles.has("removal") && /\beach player sacrifices\b/i.test(bare) && !/\b(destroy|exile) target|damage to (any target|target creature)|target (creature|permanent) gets -|each opponent sacrifices|target (player|opponent) sacrifices/i.test(bare)) roles.delete("removal");
    // Removal on paper (critics, cycles 010 and 012: Shambling Ghast's -1/-1 when it dies counted as the pool's removal and
    // the removal seat stopped). A card that answers no creature (artifact, enchantment or land removal, damage to players
    // only), or a creature that only pings for 1 when it dies or blocks, keeps the role; the pool's count of removal, the
    // early lean toward removal and the removal seat pass it by. Known misses: modal cards with one creature mode count in full.
    // Cycle 013 (critic C02: Lys Alana Bowmaster): a card that only answers creatures with flying is removal on paper too.
    const answerText = bare.replace(/(target|each|all) (attacking |blocking )*creatures? with flying|this creature|(a|an|another|each|other|target|all|one or more|two|three) (other |untapped |nontoken |attacking )*creatures? you control|creatures? you control|creature (card|spell|token)s?|\w+ creature tokens?|sacrifice (a|an|another) creature\b|equipped creature|permanents? you control|permanent (card|spell)s?/gi, "X");
    const paperRem = roles.has("removal") && (!/creature|permanent|sacrifices|\bfights?\b|\bany (other |number of )?targets?\b|(two|three),? or (three|four) targets|divided/i.test(answerText)
      || (c.creature && /when (this creature|[^.,\n]{0,30}) dies\b|blocks or becomes blocked by a creature/i.test(bare) && /gets? -1\/-1|deals 1 damage/i.test(bare) && !/destroy|exile target|\bfights?\b|deals? ([2-9X]|\d\d) damage|gets? -[2-9X]\/-[2-9X]|\{T\}[^:\n]*:[^\n]*damage|:[^\n]*deals 1 damage/i.test(bare)));
    for (const t of [...roles, ...is]) if (PARENTS[t] && !(faceOnly && (t === "burn" || t === "removal"))) is.add(PARENTS[t]);
    const subj = [...new Set(["this creature", "this permanent", "this artifact", "this enchantment", "this vehicle", "this land", front, front.split(",")[0]])]
      .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    // Death-trigger: a creature that leaves value behind when it dies. The best thing to sacrifice.
    // Not: a clause that only undoes what the card did (Fiend Hunter returns the exiled card; Sengir Autocrat exiles its Serfs).
    const dt = bare.match(new RegExp(`when(?:ever)? (?:${subj}) (?:enters or )?(dies|leaves the battlefield|is put into a graveyard from the battlefield)([^.\\n]*)`, "i"));
    if (c.creature && ((dt && !/(into|on the bottom of|on top of) (its|their) owner's library|each other player|each opponent (creates|draws|gains)|target opponent (creates|draws|gains)/i.test(dt[2]) && !(/leaves/i.test(dt[1]) && /return (the|that|each|all) exiled|exiled cards?|exile all|sacrifice|remove all|destroy/i.test(dt[2]))) || has("Persist", "Undying"))) is.add("death-trigger");
    if (c.creature && /\{T\}[^:\n]*:/.test(own)) is.add("tap-ability");
    if (c.creature && new RegExp(`whenever (${subj})( enters( the battlefield)?( or|,))? attacks`, "i").test(own)) is.add("attack-trigger");
    if (c.creature && new RegExp(`when(ever)? (${subj}) enters`, "i").test(own)
      && !new RegExp(`when(ever)? (${subj}) enters[^.\\n]*, if you cast (it|this)`, "i").test(own.replace(new RegExp(`when(ever)? (${subj}) enters(?![^.\\n]*, if you cast)`, "ig"), ""))) is.add("etb"); // "if you cast it" does nothing when blinked (critic C01)
    // Kill: removal that makes the creature die (destroy, damage, -X/-X, an edict, a fight). Pacifism, Journey to Nowhere and
    // Swords to Plowshares answer a creature and feed no "whenever a creature dies" (re-read reread-001: readers named
    // Pacifism and Journey to Nowhere as near-misses for twelve such cards and the engine brought both).
    if ((roles.has("removal") || roles.has("burn") || roles.has("sweeper")) && /\bdestroys? (target|up to|each|all|another|that|it\b|two|three|X)|\bdamage [^.\n]{0,30}\bto (any target|any other target|(each|target|up to (one|two|three|X)|another|that|two|one or two|any number of)\b[^.\n]{0,25}\bcreatures?\b)|\bdamage divided as you choose\b|\bgets? [-\u2212](\d+|X)\/[-\u2212](\d+|X)|\bsacrifices? (a|an|two) (attacking |nontoken |blocking )?(creature|permanent)|\bfights?\b|\b(deathtouch|trample)\b[^.\n]{0,30}until end of turn[^.\n]*\bblock/i.test(own.replace(NOT_A_CREATURE, (m, a, b, c, d, e, off, str) => (/\bcreatures?\b|\bpermanents?\b/i.test(String(str).slice(off + m.length).split(/[.\n]/)[0]) ? m : "removes " + b)))) is.add("kill"); else is.delete("kill");
    // Targets-opponent: a card that targets an opponent or something of theirs, which is what committing a crime is. Alex,
    // 17 Dec 2026: "All crime buildarounds care about interaction that targets, which usually isn't sweepers. Maybe sweepers
    // can theoretically commit crimes sometimes (Such as Avengers Disassembled)". So the test is the word "target", not the
    // kind of card: a sweeper that targets counts, one that does not (Wrath of God, Pyroclasm) does not.
    { const answers = is.has("interaction") || roles.has("removal") || roles.has("burn") || roles.has("counterspell") || roles.has("sweeper") || is.has("opp-discard") || is.has("opp-mill") || is.has("steal") || is.has("tapper") || is.has("bounce");
      const ph = [...bare.matchAll(/\b(?:any (?:other )?target|target ([^.,;:\n]{0,48}))/gi)];
      const opp = ph.some((m) => !m[1] ? true : /^(opponent|player)\b|\b(an opponent|you don't) (controls?|owns?)\b|opponent's|^(noncreature |creature |instant or sorcery |instant |sorcery |activated or triggered |activated |triggered )*(spell|ability)\b|\b(in|from) (a|any|an opponent's|target player's|that player's) graveyard\b/i.test(m[1])
        || (answers && !/\byou (control|own)\b|\byour (graveyard|library|hand)\b|^(creature |artifact |instant |sorcery |land |permanent |enchantment |noncreature )*cards?\b/i.test(m[1])));
      // An Aura targets what it enchants as it is cast (taggers, cycle 019: seven removal Auras all three gave the tag).
      const auraOpp = /Aura/.test(ty) && answers && /^Enchant (creature|permanent|artifact|land|nonland permanent|creature or [a-z]+|[a-z]+ or creature)\b(?! you control)/im.test(bare);
      if (opp || auraOpp) is.add("targets-opponent"); else is.delete("targets-opponent"); }
    // A noncreature permanent with an enters ability (Oblivion Ring, Mesmerizing Dose, Prophetic Prism). `etb` stays the
    // creature tag that flicker asks for; inside a joined need the word reads both, so `has:permanent+etb` (bounce your
    // own permanent) brings these and `has:creature+etb` does not (reader pilot reread-001: five misses of 150 cards).
    if (!c.creature && !c.land && !/Instant|Sorcery/.test(c.type.split(" // ")[0]) && new RegExp(`when(ever)? (${subj}|this aura|this equipment|this saga|this case|this class) enters`, "i").test(own)
      && !new RegExp(`when(ever)? [^.\\n]{0,40} enters[^.\\n]*, if you cast (it|this)`, "i").test(own)) is.add("enters-ability"); else is.delete("enters-ability");
    if (has("Transform", "Daybound", "Disturb", "Craft") || /\b(transforms?|meld(s|ed)?)\b/i.test(text.replace(/can't [^.\n]*transform/gi, ""))) is.add("transform");
    // ---- Cycle 017, discovery (three taggers each) ----
    // Freeze: keeps something of the opponent's tapped past this turn. One that does not tap by itself wants a tapper.
    { const fz = /\bstun counters? on (up to \w+ )?(other )?(target|each|that) (creature|permanent|artifact)|(doesn't|don't) untap during (its|their) controller's (next )?untap step/i.test(bare) && !/\bstun counters? on (target )?(creature|permanent) you control|(this creature|this artifact|this permanent|it) doesn't untap during your untap step/i.test(bare)
        && !(/\bequipped creature\b[^.\n]{0,60}(doesn't|don't) untap/i.test(bare) && !/\bstun counter|target [^.\n]{0,40}(doesn't|don't) untap/i.test(bare)); // an Equipment's drawback is not a freeze (Heavy Arbalest)
      if (fz) is.add("freeze"); }
    // Land creatures: turns your lands into creatures (earthbend, awaken, a land that becomes a creature) or rewards them.
    if (/\bearthbend\b|\bawaken \d|\bland creatures? you control\b|target land you control becomes an? [^.\n]{0,60}creature|lands? you control (becomes?|are|is) [^.\n]{0,50}creatures?\b/i.test(plain) || (c.land && /(this land|it) becomes an? [^.\n]{0,80}creature/i.test(plain))) is.add("land-creatures");
    // Mutate: the cards want each other, and each wants a non-Human creature to mutate onto.
    if ((c.keywords || []).includes("Mutate") || /\bmutates?\b/i.test(bare)) is.add("mutate");
    // A cheap creature that already did its work when it entered is fodder too (Alex, 15 Dec 2026: sacrifice fodder "can be
    // tokens or a cheap creature with an ETB or a death trigger").
    // Alex, 17 Dec 2026: "My rule for sacrifice-fodder is creatures that cost 2 or less with an ETB or death trigger, and
    // cards that make tokens that are 2/2 or smaller", "so something like Baloth Cage Trap wouldn't count for that."
    const tokSizes = [...plain.matchAll(/\bcreates?\b[^.\n]*?\b(\d+)\/(\d+)\b[^.\n]*?\bcreature tokens?\b/gi)].map((m) => Math.max(+m[1], +m[2]));
    const smallTok = is.has("tokens") && ((tokSizes.length && Math.min(...tokSizes) <= 2) || has("Afterlife", "Fabricate", "Living weapon", "For Mirrodin!", "Mobilize") || /\bamass\b/i.test(bare));
    if (smallTok || (c.creature && c.cmc <= 2 && (is.has("etb") || is.has("death-trigger")))) is.add("sacrifice-fodder"); else is.delete("sacrifice-fodder");
    let needs = [...new Set((c.needs || []).map(canonTag))];
    // Needs that can be read from the card's own text.
    const need = (t) => { t = canonTag(t); if (!needs.includes(t)) needs.push(t); };
    // A "want" pairs the card with what it likes without making its supported score depend on it: scores that have a gap were
    // set for the needs the card already had, and averaging a new want into them would dilute that support.
    const wants = new Set();
    const want = (t) => { t = canonTag(t); if (!needs.includes(t)) { needs.push(t); wants.add(t); } };
    // A temporary steal keeps the creature only if you can sacrifice it; an outlet wants fodder.
    if (threaten) { need("sac-outlet"); if (!/sacrific/i.test(bare)) needs = needs.filter((t) => t !== "sacrifice-fodder"); } // fodder doesn't help; an outlet does
    if (/whenever you sacrifice (a|an|another|one or more) (other )?(nontoken )?(creatures?|permanents?|artifacts? or creatures?|creatures? or artifacts?)/i.test(bare) && !outletCost) need("sac-outlet");
    // Outlets and death-triggers want each other; proliferate wants counters to add to; returning your own permanents
    // to hand wants enters abilities to reuse (cycle 002).
    if (outletCost && /creature|permanent/i.test(outletCost[2])) want("death-trigger");
    if (is.has("death-trigger")) want("sac-outlet");
    if (is.has("proliferate")) want("counters");
    if (!faceDown && /face-down (creature|permanent|spell)s?|turned face up/i.test(bare)) want("morph");
    if (/return (a|an|another|target|two|one or more) [^.\n]{0,30}(creature|permanent)s? you control to (its|their) owner'?s? hands?/i.test(bare)) want(/return (a|an|another|target|two|one or more) [^.\n]{0,30}permanents? you control to/i.test(bare) && !/return (a|an|another|target|two|one or more) [^.\n]{0,30}creatures? you control to/i.test(bare) ? "has:permanent+etb" : "etb");
    // Food: makers and the cards that eat it (cycle 002; these were tagged as needing artifacts).
    if (/sacrifice (a|an|two|three|x) Foods?\b|Foods? you control|whenever you sacrifice a Food|for each Food/i.test(bare) && !is.has("food")) { need("food"); if (!/artifact/i.test(bare)) needs = needs.filter((t) => t !== "artifacts"); }
    // A {C} in the card's cost or in an ability's cost is a real need (Alex, 3 Dec 2026).
    if (/\{C\}/.test((c.cost || "").split(" // ")[0]) || bare.split("\n").some((l) => /^[^:"]*\{C\}[^:"]*:/.test(l))) need("colorless-mana");
    // Counting one basic land type means "be heavy in that color": the nearest thing the engine can count is devotion.
    const basicCount = bare.match(/(?:for each|number of) (Plains|Islands?|Swamps?|Mountains?|Forests?) you control/i) || bare.match(/(?:^|\n)Enchant (Plains|Island|Swamp|Mountain|Forest)\b/) || bare.match(/(?:if|as long as) you control an? (Plains|Island|Swamp|Mountain|Forest)\b/);
    // Not on a land: "Activate only if you control a Forest or a Plains" is a dual land's check (critics C01 and C02, cycle 007: all the Verges and Tainted lands).
    if (basicCount && !c.land) { need("devotion-" + { p: "W", i: "U", s: "B", m: "R", f: "G" }[basicCount[1][0].toLowerCase()]); needs = needs.filter((t) => !/^tribe-(plains|island|swamp|mountain|forest)$/.test(t)); }
    // Corrupted and similar: the card checks for poison it does not give.
    if (checksPoison && !givesPoison) need("poison");
    // Payoffs for casting from exile need the cards that let you; hand-size payoffs need card draw (cycle 003).
    if (/cast (a spell|one or more spells|your (first|second) spell)[^.\n]{0,30}from (exile|anywhere other than your hand)|spells? you cast from (exile|anywhere other than your hand)|play a (card|land) from exile/i.test(bare) && !is.has("cast-from-exile")) need("cast-from-exile");
    if (/no maximum hand size|(number of|for each) cards? in your hand|(seven|five|six|eight|\d+) or more cards in (your )?hand/i.test(bare)) want("card-draw");
    // Processors need the opponent's cards in exile.
    if (/(an opponent owns|your opponents own|owned by an opponent)[^.\n]{0,25}(from|in) exile/i.test(bare)) need("opp-exile");
    // A card that works from the graveyard likes being put there: looting and self-mill (Alex, Beetle example).
    // Mayhem only works on a card discarded this turn, so milling it does nothing (critic C03).
    if (is.has("graveyard-ability")) { want("discard"); if (!has("Mayhem")) want("mill"); }
    if (has("Beam me up")) want("etb"); // its cost returns a creature you control to hand (critic C05)
    // Evasion-granters and saboteurs want each other, unless the saboteur already gets through by itself.
    // "Sliver creatures you control have flying" helps Slivers only: the tribe want covers it (second audit).
    const tribeGrant = [...bare.matchAll(/\b([A-Z][a-z]+)s? (?:creatures )?you control (?:have|gain) /g)].some((m) => singular(m[1], TRIBES));
    // A grant that reaches only one kind of creature (artifact creatures, enchantment creatures) is covered by that kind's own want.
    const typedGrant = /\b(artifact|enchantment|legendary|multicolored|colorless|snow|token|nontoken|modified|white|blue|black|red|green) creatures? you control (have|gain|has|gains) /i.test(bare);
    if (is.has("evasion-granting") && !sabo && !tribeGrant && !typedGrant) want("saboteur");
    if (sabo && !has("Flying", "Menace", "Shadow", "Fear", "Intimidate", "Horsemanship", "Skulk") && !/can't be blocked/i.test(bare)) want("evasion-granting");
    // A card that fixes your whole mana base is at its best in a deck of three or more colors (Alex, Chromatic Lantern example).
    // One any-color mana source does not count: his Hardbristle Bandit example has no such need.
    if (/lands you control have "[^"]*any color|(^|\n)(you|players) may spend mana as though it were mana of any (color|type)\.|lands you control are every basic land type/i.test(noRem)) want("multicolor");
    // Payoffs for the opponent discarding want the cards that make them discard.
    if (/whenever (an opponent|a player|one or more opponents|each opponent) discards|opponent has (no|one or fewer|two or fewer) cards in hand/i.test(bare) && !is.has("opp-discard")) need("opp-discard");
    // "Your second spell each turn" wants cheap spells of any kind, not instants and sorceries as such.
    if (/second spell each turn/i.test(bare)) { need("second-spell"); if (!/instant|sorcery|noncreature/i.test(bare)) needs = needs.filter((t) => t !== "spells"); }
    if (outletCost && /creature|permanent/i.test(outletCost[2]) && !/artifact|token|treasure|food|clue/i.test(outletCost[1])) { want(/creature/i.test(outletCost[2]) ? "tokens" : "sacrifice-fodder"); if (!/creature/i.test(outletCost[2])) want("artifact-tokens"); }
    // Repeatable untappers want creatures with tap abilities (one-shot tricks and threaten effects don't count).
    if (!/Instant|Sorcery|Planeswalker/.test(ty.split(" // ")[0]) && !stealS.length && bare.split("\n").some((l) => /(:|whenever|at the beginning)[^\n]*\buntap (another |up to \w+ )?(other )?target (creature|permanent)\b(?! an opponent)|(:|whenever|at the beginning)[^\n]*\buntap (all|each) (other )?(creatures|permanents) you control|: untap enchanted creature/i.test(l))) want("tap-ability");
    if (/commit(s|ted)? a crime/i.test(text)) { is.add("crime"); if (!needs.includes("interaction") && !needs.includes("targets-opponent")) needs.push("targets-opponent"); }
    if (/\b(named|Melds with|Partner with) /.test(text)) {
      names ||= new Set(raw.map((x) => x.name.split(" // ")[0]));
      for (const n of namedCards(text.replace(/[^.\n]*\b(conjures?|seeks?)\b[^.\n]*/gi, ""), front, names)) { const t = "card:" + n.replace(/ /g, "_"); if (!needs.includes(t)) needs.push(t); }
    }
    const tm = text.match(/search your library for (?:a|an|up to (?:one|two|three)) ([a-z]+ )?(artifact|creature|enchantment|instant|sorcery|land|equipment|aura|planeswalker|permanent) cards? with (mana value|converted mana cost|power|toughness) (\d+) or (less|greater)/i);
    if (tm) {
      const kind = tm[2].toLowerCase(), adj = (tm[1] || "").trim().toLowerCase();
      const sub = adj && !/^(white|blue|black|red|green|colorless|multicolored|nonland|basic)$/.test(adj) ? adj + "+" : "";
      const t = `has:${sub}${kind}+${/mana/i.test(tm[3]) ? "mv" : tm[3].toLowerCase() === "power" ? "pow" : "tou"}${tm[5] === "less" ? "<=" : ">="}${tm[4]}`;
      needs = needs.filter((x) => x !== TUTOR_BROAD[kind] && x !== "tribe-" + adj && !x.startsWith("has:"));
      needs.push(t);
    }
    // "Basic land" counts when the card fetches one, not when it only names them (cycle 025: Canopy Vista, "unless you control
    // two or more basic lands", read as a land for any color, and so did "destroy target nonbasic land").
    const fixAny = tokenFix || /any color|any one color|mana of the chosen color|mana of that color/i.test(text) || /\bbasic land cards?\b/i.test(text.replace(/\([^)]*\)/g, "")) || /\bbasic landcycling\b|every basic land type|chooses? a basic land type|\[basic land\] card/i.test(text);
    // A card that names a creature type the tribal way ("Dragons you control", "another Zombie", "Elf spells") wants that
    // tribe, whatever its scores say (Alex, flag issue #3: Atarka, World Render had no Dragon need at all).
    for (const m of bare.matchAll(/([A-Z][a-z]+) (?:you control|creatures? you control|spells?(?! or ability)|cards?\b|creature (?:cards?|spells?))|(?:[Oo]ther|[Aa]nother|each other) ([A-Z][a-z]+)\b/g)) {
      if (bare.slice(Math.max(0, m.index - 4), m.index).toLowerCase() === "non-") continue; // "non-Angel creatures" does not want Angels (critic C07)
      const t = singular(m[1] || m[2], TRIBES);
      if (t && !needs.some((x) => x.startsWith("tribe-") && x.slice(6).split("|").includes(t.toLowerCase()))) want("tribe-" + t.toLowerCase());
    }
    // "Whenever you attack with one or more Insects", "one or more Birds you control" (critic C04, cycle 004).
    for (const m of bare.matchAll(/one or more (?:other )?([A-Z][a-z]+)\b/g)) {
      const t = singular(m[1], TRIBES);
      if (t && !needs.some((x) => x.startsWith("tribe-") && x.slice(6).split("|").includes(t.toLowerCase()))) want("tribe-" + t.toLowerCase());
    }
    // "Creatures you control with deathtouch" wants creatures with that keyword (critic C04, cycle 005).
    for (const m of bare.matchAll(/creatures? you control with (deathtouch|trample|menace|lifelink|vigilance|haste|reach)\b/gi)) want("has:creature+" + m[1].toLowerCase());
    // More keyword payoffs (cycle 006): first strike, double strike, flash, hexproof, indestructible; flying and defender have
    // tags of their own. "Creatures you control with flying", "another creature with flying you control".
    for (const m of bare.matchAll(/creatures? you control with (first strike|double strike|flash|hexproof|indestructible)\b|creatures? with (first strike|double strike|flash|hexproof|indestructible) you control/gi)) want("has:creature+" + (m[1] || m[2]).toLowerCase().replace(" ", "_"));
    if (/creatures? you control with flying|creatures? with flying you control|(another|other) creatures? (you control )?with flying/i.test(bare)) want("fliers");
    if (/creatures? you control with defender|creatures? with defender you control/i.test(bare)) want("defender");
    // Power and mana value the way a card asks for them: "another creature you control with power 2 or less enters",
    // "whenever you cast a spell with mana value 5 or greater" (readers' idea "high mana value cards"). Not removal
    // ("destroy target creature with power 4 or greater") and not a restriction on what the card may fetch or copy.
    for (const m of bare.matchAll(/creatures? you control with power (\d) or less|creatures? with power (\d) or less you control/gi)) want("has:creature+pow<=" + (m[1] || m[2]));
    // A spell that is better on a creature of one exact power (Alex, 11 Dec 2026: Savage Swipe is the reason to offer Grizzly Bears).
    { const m = bare.match(/target creature you control[^.\n]{0,80}\bif its power is (\d)\b( or greater| or less)?/i); if (m) want("has:creature+pow" + (!m[2] ? "=" : /greater/.test(m[2]) ? ">=" : "<=") + m[1]); } // Ent's Fury says "4 or greater" (critic C01, cycle 016)
    for (const m of bare.matchAll(/whenever you cast (?:a|an|your first) (creature |artifact |noncreature |instant or sorcery )?spell with mana value (\d) or (?:greater|more)|(?:spells|creature spells) you cast with mana value (\d) or (?:greater|more)|if you control a (?:permanent|creature) with mana value (\d) or (?:greater|more)/gi)) {
      const kind = (m[1] || "").trim();
      want("has:" + (kind === "creature" ? "creature" : kind === "artifact" ? "artifact" : "card") + "+mv>=" + (m[2] || m[3] || m[4]));
    }
    // Rooms, Sagas, battles and named planeswalkers are type words too (panel, cycle 005: Ghostly Keybearer, Liliana's Scrounger).
    if (!/Room/.test(ty) && /\bRooms?\b|unlocks? (a|one or more|that) (door|Room)|whenever you (fully )?unlock/.test(bare)) want("has:room");
    if (!/Saga/.test(ty) && /\bSagas? you control|Saga (spell|card)s?\b|whenever you cast a Saga|lore counters? on (target|each|a) Saga|historic/i.test(bare) && /\bSagas?\b/.test(bare)) want("has:saga");
    if (!/Battle/.test(ty) && /\bbattles? you (control|cast|protect)|whenever you cast a battle|attacked a battle|defeated?\b/i.test(bare) && /\bbattles?\b(?! cry)/i.test(bare)) want("has:battle"); // not "creature or battle card" (critic C05)
    for (const m of bare.matchAll(/\b([A-Z][a-z]+) planeswalker/g)) if (PW.has(m[1]) && bare.slice(Math.max(0, m.index - 4), m.index).toLowerCase() !== "non-") want("has:planeswalker+" + m[1].toLowerCase());
    // "Whenever a creature an opponent controls dies" wants removal that kills (not bounce or a tapper).
    if (/whenever (a|another|one or more) creatures? an opponent controls dies?\b/i.test(bare)) want("removal");
    // The new tags' payoffs (cycle 006).
    if (/colorless spells? you cast|cast (a|an|your first|another) colorless spell|(other|another|each other) colorless (creature|permanent)|colorless (creature|permanent)s? you control|colorless creature (card|spell)s?\b/i.test(bare)) want("colorless");
    if (has("Inspired") || new RegExp(`whenever (${subj}|enchanted creature|equipped creature) becomes untapped`, "i").test(bare)) want("untap");
    if (/whenever you cast (a|your first|your second) spell during (an|each) opponent's turn|if (you|you've) cast (a|this) spell during an opponent's turn|as long as it's not your turn|during each opponent's turn/i.test(bare) && !/any player may|your opponents can't/i.test(bare)) want("flash");
    if (/activated abilities of creatures you control|abilities (of creatures )?you activate[^.\n]*cost|whenever you activate an? (creature's )?ability(?! of an? ([A-Z]\w+ )?planeswalker)|activated abilities you activate|activate an ability of a creature/i.test(bare) && !/opponents? control/i.test(bare)) want("activated-ability");
    if (/exhaust abilit(y|ies)/i.test(bare)) want("has:card+exhaust");
    // A payoff for your creatures dying wants a way to make them die, and bodies to spend.
    if (/whenever (another |a |one or more )(other )?(nontoken )?creatures? you control dies?\b/i.test(bare)) { want("sac-outlet"); if (!/nontoken/i.test(bare)) want("tokens"); }
    // "Creatures with flash", "spells with flash" ask for the keyword, not for any instant (third audit).
    // Instants carry the flash tag (they are played at instant speed) but do not have flash: a card that counts things
    // "with flash" wants permanents with it (critic C05, cycle 017: Mutual Destruction's rider drew a bundle of three instants).
    if (/(spells?|creatures?|permanents?|cards?) (you (cast|control) )?with flash\b/i.test(bare)) want(/creatures? (you (cast|control) )?with flash\b/i.test(bare) && !/(spells?|permanents?|cards?) (you (cast|control) )?with flash\b/i.test(bare) ? "has:creature+flash" : "has:permanent+flash");
    if (/whenever you roll (one or more dice|a die|a \d+ or higher|dice)|if you would roll (one or more dice|a die)|whenever you roll\b/i.test(bare)) want("dice");
    // Keywords whose cards mostly share a want, read off the keyword census: toxic and poisonous cards want more poison,
    // hellbent wants ways to empty the hand.
    if (has("Toxic", "Poisonous")) want("poison");
    // Bargain sacrifices "an artifact, enchantment, or token" (critic C03: the three were tagged unevenly). Battle cry wants
    // other attackers. A card with {X} in its cost wants mana.
    if (has("Bargain")) { want("tokens"); want("artifacts"); want("enchantments"); }
    if (has("Battle cry")) want("creatures");
    if (/\{X\}/.test((c.cost || "").split(" // ")[0])) want("ramp");
    // Domain counts basic land types among your lands: a land with a basic land type is the support, an any-color land is not (critic C05).
    if (has("Domain") || /basic land types? among lands you control/i.test(bare)) want("has:land+plains|island|swamp|mountain|forest");
    if (has("Hellbent") || /if you have no cards in hand|as long as you have no cards in hand/i.test(bare)) want("discard");
    // A spell that puts a creature from a graveyard onto the battlefield wants something big to bring back, and a way to get it there.
    if (!c.creature && is.has("reanimation") && /Instant|Sorcery|Aura/.test(ty)) { if (!/mana value \d or less|power \d or less/i.test(bare)) want("big-creatures"); want("mill"); want("discard"); }
    // Colors asked of creatures: "white creatures you control", "other black creatures" (readers wrote these as devotion,
    // which counts any permanent; critic C02, cycle 006: Grand Architect).
    for (const m of bare.matchAll(/\b(white|blue|black|red|green)(?: (?:and\/or|or|and) (?:white|blue|black|red|green))? creatures? you control|\bother (white|blue|black|red|green) creatures\b|\b(white|blue|black|red|green) creature spells? you cast|\b(?:white|blue|black|red|green) (?:and\/or|or|and) (white|blue|black|red|green) creatures? you control/gi)) { const both = m[0].match(/\b(white|blue|black|red|green) (?:and\/or|or) (white|blue|black|red|green)\b/i); want("has:creature+" + (both ? both[1] + "|" + both[2] : m[1] || m[2] || m[3] || m[4]).toLowerCase()); } // either color counts (critic C02, cycle 008: Marsh Crocodile)
    // Snow: a snow land for snow mana and "snow lands you control"; snow permanents or creatures where the text says so.
    if (/\{S\}/.test(text) || /\{S\}/.test(c.cost || "") || /snow lands?/i.test(bare)) want("has:land+snow");
    for (const m of bare.matchAll(/(?<![a-z])snow (permanent|creature)s?/gi)) want("has:" + m[1].toLowerCase() + "+snow"); // not "nonsnow creature"
    // Counters put on this card: it wants something that gives them.
    if (new RegExp(`counters? (is|are) (put|placed) on (${subj})|whenever you put (one or more|a) \\+1\\/\\+1 counters? on (${subj})`, "i").test(bare)) want("counter-giver");
    // Counters in the text the way a player reads them: "each creature you control with a counter on it" (critic C03).
    if (/creatures? you control with (a|an|one or more) (\+1\/\+1 )?counters? on (it|them)/i.test(bare)) want("counters");
    // Self-named cards (Alex, 3 Dec 2026): a card whose text counts or fetches other copies of itself wants several copies in
    // the pool, so the draft carries that many copies of it. How many: three when it says "two other cards named", six when a
    // deck may have any number, otherwise four.
    let copies = 0;
    // Not a wish for more copies: digital-only wording that makes the card itself, and Conspiracy's "exiled with cards named X",
    // which is how a draft-matters card refers to itself (Caller of the Untamed; panel, cycle 003).
    const noConjure = noRem.replace(/[^.\n]*\b(conjures?|seeks?|exiled with cards named|noted for cards named)\b[^.\n]*/gi, "");
    if (!c.land && (!/Legendary/.test(ty.split(" // ")[0]) || has("Grandeur")) && new RegExp(`(?:cards?|creatures?|permanents?|spells?)(?: you (?:control|own))? named ${front.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "i").test(noConjure)) {
      copies = has("Grandeur") ? 2 : /two other (cards|creatures) named/i.test(noRem) ? 3 : /a deck can have (any number of|up to \w+) cards named/i.test(noRem) ? 6 : 4;
      want("card:" + front.replace(/ /g, "_"));
    }
    // Ripple casts more copies of itself off the top of the library: a set of copies, like a self-named card (panel, cycle
    // 012: Surging Might, which Alex spared in batch 008).
    if (!copies && !c.land && has("Ripple") && /same name as this spell/i.test(text)) { copies = 4; want("card:" + front.replace(/ /g, "_")); }
    // "Partner with X": the two are only worth having together, so they are only offered together.
    const pw = /Partner with ([^\n(]+)/.exec(text);
    // What a reader, going by the text alone, says the card looks for (data/needs/read.txt). These pair the card with
    // what it likes; they never join the needs its supported score rests on.
    const strong = [];
    for (const t of (c.rneeds || []).map(canonTag)) { if (!needs.includes(t)) want(t); strong.push(t); }
    for (const t of c.rwants || []) want(t);
    // What the pairing audit found (cycle 006): the right idea under the wrong tag. Each swap reads the card's own text.
    // Alex's examples are never touched.
    const swap = (from, to) => {
      const i = needs.indexOf(from);
      if (to) to = canonTag(to);
      if (c.example || i < 0) return;
      const wasWant = wants.has(from); wants.delete(from);
      if (to && !needs.includes(to)) { needs[i] = to; if (wasWant) wants.add(to); } else needs.splice(i, 1);
      const j = strong.indexOf(from);
      if (j >= 0) { if (to && !strong.includes(to)) strong[j] = to; else strong.splice(j, 1); }
    };
    // "Sacrifice a creature" wants creatures to sacrifice, not Treasure or Food.
    if (/\bsacrifice (a|an|another|two|three|x|any number of|one or more) (other |nontoken |untapped |attacking )*creatures?\b/i.test(bare) && !/\bsacrifice (a|an|another|two|three|x|any number of|one or more) (other |nontoken )*(artifact|permanent|token|Food|Treasure|Clue|land|enchantment)/i.test(bare)) swap("sacrifice-fodder", "tokens");
    // A creature that leaves something behind when it dies wants a way to be sacrificed, not more fodder (Tuktuk the Explorer).
    if (is.has("death-trigger") && !/sacrific/i.test(bare)) swap("sacrifice-fodder", "sac-outlet");
    // A card that cares about crimes wants ways to commit them, not other cards that care (Alex's Hardbristle Bandit example: needs interaction).
    if (needs.includes("crime")) swap("crime", "interaction");
    // "Multicolored creatures" are creatures.
    if (/multicolored creatures?/i.test(bare) && !/multicolored (spell|permanent|card)s?/i.test(bare)) swap("gold", "has:creature+gold");
    // A card that speaks only of Auras wants Auras, not any enchantment.
    if (/\bAuras?\b/.test(bare) && !/enchantments?\b/i.test(bare.replace(/enchant(ed)? (creature|permanent|land|player)s?/gi, ""))) swap("enchantments", "auras");
    // A named planeswalker type, where the text names one, replaces planeswalkers in general.
    if (needs.some((t) => t.startsWith("has:planeswalker+")) && !/\bplaneswalkers? (you control|spells?)|(a|another|each|target) planeswalker\b/i.test(bare.replace(/[A-Z][a-z]+ planeswalker/g, ""))) swap("planeswalkers", null);
    // "Whenever you surveil" does not see scry, and "whenever you cycle" does not see other discards.
    // The same for "as long as you've surveilled this turn" (three auditors' sheets, cycle 023: Darkblade Agent was brought scry cards).
    if (/\bsurveil/i.test(bare) && !/\bscry\b/i.test(bare)) swap("scry", "has:card+surveil");
    if (/whenever you cycle\b/i.test(bare) && !/\bdiscard/i.test(bare)) swap("discard", "cycling");
    // Second audit: the card's own condition.
    // "Counters" on a card whose text never says counter means "make this bigger": a buff does that; a creature that only grows itself does not.
    if (!/counter|proliferate/i.test(text)) swap("counters", "buff");
    // Inspired wants to be untapped; it has no tap ability to reuse.
    if (has("Inspired") && !is.has("tap-ability")) swap("tap-ability", null);
    // "Artifact creatures" only, or Treasure only.
    if (/artifact creatures?/i.test(bare) && !/artifacts?(?! creature)\b/i.test(bare.replace(/artifact creatures?/gi, ""))) swap("artifacts", "has:artifact+creature");
    if (/\bTreasures?\b/.test(bare) && !/artifact/i.test(bare) && needs.includes("treasure")) swap("artifacts", null);
    if (/exhaust abilit(y|ies)/i.test(bare) && !/activated abilit/i.test(bare)) swap("activated-ability", null);
    // A payoff for creatures dying wants an outlet and bodies, not fodder of any kind.
    if (/whenever (another |a |one or more )(other )?(nontoken )?creatures? you control dies?\b/i.test(bare) && !/\bsacrifice (a|an|another) (artifact|permanent|token)/i.test(bare)) swap("sacrifice-fodder", "tokens");
    // A planeswalker's name is not a creature type ("an ability of a Sarkhan planeswalker").
    for (const t of needs.filter((x) => /^tribe-[a-z]+$/.test(x))) { const k = t.slice(6); if (!TRIBES.has(k[0].toUpperCase() + k.slice(1)) && [...PW].some((x) => x.toLowerCase() === k)) swap(t, "has:planeswalker+" + k); }
    // Audit, cycle 007. A payoff for any creature of yours dying (Zulaport Cutthroat: "this creature or another creature you
    // control dies"; "a creature you control with a +1/+1 counter on it dies"), and a sacrifice every player makes each turn.
    if (/creatures? you control[^.\n]{0,40} dies?\b|(that|each) player sacrifices a creature/i.test(bare) && !/\bsacrifice (a|an|another) (artifact|permanent|token)/i.test(bare)) swap("sacrifice-fodder", "tokens");
    // "Sacrifice a Merfolk": only that type is fodder, and the tribe want already says so.
    // What it asks for is fodder that is also of that type (Alex, note on Goblin Turncoat, 15 Dec 2026: "Asks for a
    // sacrifice fodder or tokens (that happen to be Goblins) ... a need that's both A and B").
    for (const m of bare.matchAll(/\b[Ss]acrifice (?:a|an|another|two) ([A-Z][a-z]+)\b/g)) {
      const k = singular(m[1], TRIBES);
      if (!k) continue;
      swap("sacrifice-fodder", null); swap("tokens", null);
      if (!c.example) need("has:" + k.toLowerCase() + "|" + k.toLowerCase() + "_token+sacrifice-fodder");
    }
    // "Enchantment creatures" only.
    if (/enchantment creatures?/i.test(bare) && !/enchantments?(?! creature)\b/i.test(bare.replace(/enchantment creatures?/gi, "").replace(/this enchantment/gi, ""))) swap("enchantments", "has:enchantment+creature");
    // A card that rewards having an Aura on it wants Auras, not any spell that targets it.
    if (/\bAuras?\b|\benchanted\b/i.test(bare) && !/\btargets?\b/i.test(bare)) swap("heroic", needs.includes("auras") ? null : "auras");
    // Second audit, cycle 007: a card tagged as wanting the very thing it is. A discard outlet does not want more outlets
    // (Ghostly Pilferer, Avatar of Discord: it wants cards that like being discarded); a mana sink does not want another
    // (Linessa); the same for sacrifice outlets, untappers, pumps and steal effects. Kept where the text rewards the act itself.
    if (is.has("discard") && !/whenever you (cycle or )?discard|discarded (a card )?this turn|madness|hellbent|no cards in hand/i.test(text) && !is.has("graveyard-ability")) swap("discard", "graveyard-ability");
    if (is.has("repeatable-ability") || /\{X\}/.test(c.cost || "")) swap("mana-sink", null);   // it is its own sink
    if (is.has("sac-outlet") && !/whenever you sacrifice/i.test(bare)) swap("sac-outlet", null);
    for (const t of ["untap", "buff", "steal", "counter-giver", "evasion-granting"]) if (is.has(t)) swap(t, null);
    // "Sacrifice an artifact": artifacts are the fodder, not creature tokens (Bullseye, Kuldotha Forgemaster).
    if (/\bsacrifice (a|an|another|two|three|x) (other )?(nontoken )?artifacts?\b(?! or |, | and )/i.test(bare) && !/\bsacrifice (a|an|another|two|three|x) (other )?(nontoken )?(creature|permanent)s?\b/i.test(bare)) { swap("sacrifice-fodder", needs.includes("artifacts") ? null : "artifacts"); swap("tokens", null); if (!/artifact creature/i.test(bare)) swap("death-trigger", null); }
    // A payoff for nontoken creatures dying does not want token makers (Gate to the Afterlife).
    // (Critic C05, cycle 011: Sifter of Skulls makes a token itself, so the old test let token makers through; 38 cards.)
    if (/nontoken creatures? you control dies?/i.test(bare) && !/\bsacrifice (a|an|another|two) (other )?(creature|token|permanent)/i.test(bare)) { swap("tokens", null); swap("sacrifice-fodder", "sac-outlet"); }
    // "Colorless creatures" are creatures.
    if (/colorless creatures?/i.test(bare) && !/colorless (spell|permanent|card|nonland)s?/i.test(bare)) swap("colorless", "has:creature+colorless");
    // Cycle 007. Prowess and "noncreature spell" count Auras, Equipment and artifacts too, not only instants and sorceries
    // (critic C02, cycle 006: 268 of 351 such cards asked for `spells`).
    if ((has("Prowess") || /whenever you cast (a|an|your first|your second|your third|your fourth) noncreature spell|noncreature spells? you cast|\bcast (a|an|another|your first|your second|two or more) noncreature spells?\b|\bnoncreature(, nonland)? (spell|card)s?\b/i.test(bare.replace(/[^.\n]*\b(reveals? (their|his or her|its) hand|from it|an opponent's hand|target opponent's hand|target player's hand)\b[^.\n]*\.?[^.\n]*/gi, ""))) && !/instant (or|and) sorcery|instant, sorcery|instants? (or|and) sorcer/i.test(bare)) { if (needs.includes("spells")) swap("spells", "noncreature"); else if (!c.example && !needs.includes("noncreature")) { needs.push("noncreature"); wants.add("noncreature"); } }
    // Counters put on this card, and nothing else about counters: only a giver helps.
    if (needs.includes("counter-giver") && !/proliferate|each creature (you control )?with (a|one or more) (\+1\/\+1 )?counter|creatures? you control with (a |one or more )?(\+1\/\+1 )?counters?/i.test(text)) swap("counters", null);
    // A color asked of creatures is not devotion to it, unless the text also counts permanents or mana symbols.
    for (const [w, k] of Object.entries(HAS_COLOR)) if (needs.includes("has:creature+" + w) && !/devotion|mana symbols?|permanents?/i.test(bare)) swap("devotion-" + k, null);
    // Snow lands only: the snow tag (nonland snow cards) does not help.
    if (needs.includes("has:land+snow") && !/snow (permanent|creature|spell|card)s?/i.test(bare)) swap("snow", null);
    // A reader's combined tribe want ("wolf|werewolf") makes the per-type wants redundant.
    for (const t of needs.filter((x) => x.startsWith("tribe-") && x.includes("|"))) for (const k of t.slice(6).split("|")) swap("tribe-" + k, null);
    // Any other subtype that no creature has (Cartouche, Gate, Arcane, Curse): a type word, not a tribe. Changelings are not these.
    for (const t of needs.filter((x) => /^tribe-[a-z]+$/.test(x) && x !== "tribe-any")) { const k = t.slice(6); if (CREATURE_TYPES.size && !CREATURE_TYPES.has(k) && !["saga", "room", "battle", "equipment", "aura", "vehicle"].includes(k)) swap(t, "has:" + k); }
    // ---- cycle 008: the read half of the pairing audit. Each rule reads the card's own text. ----
    // "Whenever a creature an opponent controls dies" is fed by removal, not by theft or discard (Assault Intercessor).
    if (/creatures? an opponent controls dies/i.test(bare)) swap("interaction", needs.includes("removal") ? null : "removal");
    // What a "dies" payoff asks of removal is a kill: an exile or an Aura that pacifies does not make anything die.
    if (/creatures? (an opponent controls |you don't control )?(dies|died)\b|\bmorbid\b|whenever (a|another|one or more) (other )?(nontoken )?creatures? dies?\b|creatures? (that )?died (this|under)|creature (card )?is put into an opponent's graveyard|graveyards? (that was|that were) put there from the battlefield|creature an opponent controls would die/i.test(bare)) swap("removal", "kill");
    // Committing a crime is targeting the opponent or their things: a sweeper targets nothing (re-read reread-001: Wrath of
    // God and Pyroclasm named as near-misses for nine crime cards). Alex's own example card keeps the tag he gave it.
    if (is.has("crime")) { swap("interaction", "targets-opponent"); swap("has:removal|burn|counterspell|bounce|tapper|opp-discard|steal+not:sweeper", "targets-opponent"); }
    // A joined need that names which instants and sorceries (those that target a creature) replaces the plain tag.
    if (needs.some((t) => /^has:instant\|sorcery\+/.test(t))) swap("spells", null);
    // "Sacrifice another nontoken creature" has no use for tokens (Knight of the Last Breath).
    if (/\bsacrifice (a|an|another|two) (other )?nontoken creatures?\b/i.test(bare) && !/\bsacrifice (a|an|another|two) (other )?(creature|token|permanent)\b/i.test(bare)) swap("tokens", null);
    // "Whenever a creature or artifact you control dies / is put into a graveyard": a Treasure or a Clue counts (Al Bhed Salvagers).
    if (/\b(another |a |an )?(creature or artifact|artifact or creature)( you control)? (dies|is put into (a|your) graveyard)|\bartifact or creature was put into a graveyard\b/i.test(bare)) want("artifact-tokens");
    // A creature that wants to connect is looking for something that makes it evasive, not for creatures that fly themselves
    // (auditor A3, cycle 019: Surrakar Spellblade was brought Sabotage Strategist and Oaken Siren). Auras and Equipment
    // that pay off on a hit are the ones that look for an evasive creature.
    if (c.creature && needs.includes("evasion")) swap("evasion", needs.includes("evasion-granting") ? null : "evasion-granting");
    // "Whenever this creature becomes tapped" is fed by things that tap it, not by other creatures' tap abilities (auditor A3: Stonybrook Schoolmaster).
    if ((/\bwhenever this (creature|permanent) becomes tapped\b/i.test(bare) || bare.includes(`Whenever ${front} becomes tapped`)) && !/\{T\}[^:\n]*:/.test(bare)) swap("tap-ability", needs.includes("taps-own") ? null : "taps-own");
    // "Choose a creature type" rewards the deck's biggest tribe, whichever it is (all three taggers, cycle 019: Three Tree City).
    if (/\bchoose a creature type\b/i.test(bare) && /\bof the chosen type\b/i.test(bare) && !needs.some((t) => t.startsWith("tribe-"))) want("tribe-any");
    // An Aura or Equipment that grants evasion itself asks for no evasive carrier (critic C01, cycle 019: Zephyr Boots).
    if (is.has("evasion-granting")) swap("evasion", null);
    // ---- Cycle 020 askers.
    if (/\bwhenever you learn\b/i.test(bare)) need("learn");
    if (has("Raid", "Battalion", "Battle cry", "Melee", "Dethrone") || /\bwhenever you attack\b(?! with (a|an|this|~|exactly one|one or more (?!(other |nontoken )?creatures)))|\bif you attacked( with a creature)? this turn\b|\bfor each (other )?attacking creature\b|\battacks? with (two|three|four) or more creatures\b|\bcreatures you control attacked this turn\b/i.test(bare)) want("attackers");
    if (/\b(equal to|for each|plus) (the number of )?cards? in your hand\b|\bnumber of cards in your hand\b|\bas long as you have (five|six|seven) or more cards in (your )?hand\b/i.test(bare) && !/\bcards? in your hand\b[^.\n]{0,30}\b(less|fewer)\b/i.test(bare)) want("hand-size");
    if (/\bwhenever an opponent draws\b|\bwhenever a player draws\b|\bfor each card (in|drawn by) (that|target|each|an) (opponent|player)|\bnumber of cards in (that player's|their|target (opponent|player)'s|defending player's) hand\b|\bopponent (has|with) (five|six|seven) or more cards in hand\b/i.test(bare)) want("opp-draw");
    // Void (three taggers): "a nonland permanent left the battlefield this turn" is your own sacrifice outlet, flicker,
    // Treasure or kill spell; the card is the weak version without one of them each turn.
    if (/\bVoid\b/.test(text)) want("has:card+sac-outlet|blink|kill|artifact-tokens");
    // Expend counts mana spent in a turn: it wants somewhere to put mana and Treasures to burst with.
    if (/\bexpend\b/i.test(bare)) { want("mana-sink"); want("treasure"); }
    // "For each legendary creature you control" (the channel lands and their kin) asks for exactly that.
    if (/\bfor each legendary creature you control\b/i.test(bare)) want("has:legendary+creature");
    // A team of saboteurs: "whenever a creature you control deals combat damage to a player" wants bodies that get through.
    if (/\bwhenever (a|one or more) creatures? you control deals? combat damage to (a|one or more) (player|opponent)/i.test(bare) && !needs.some((t) => /evasion|fliers|saboteur/.test(t))) want("evasion");
    // "Whenever a nontoken creature enters" is fed by creature cards, not by token makers (20 cards carried `tokens`).
    if (/\bwhenever (a|another) nontoken creature (you control )?enters\b/i.test(bare) && !/\bcreature tokens? (you control )?(enters?|dies)\b|\btokens you control\b/i.test(bare)) swap("tokens", null);
    // A card that scales with the lands you control wants more of them than a land a turn brings.
    if (/\b(equal to|for each|plus) (the number of )?lands? you control\b|\bnumber of lands you control\b/i.test(bare) && !roles.has("ramp") && !c.land) want("ramp");
    // Cycle 021, from the shared lines of text and the pairing audit.
    // Ferocious, formidable and the like: 73 of 86 cards that ask "if you control a creature with power 4 or greater" had
    // nothing to ask for, most of them with a gap.
    if (!needs.some((t) => /pow>=/.test(t)) && !needs.includes("big-creatures")) {
      const fm = bare.match(/\b(?:if|as long as|while) you control (?:a|another) creature with power (\d+) or greater\b|\bwhenever (?:a|another) creature (?:you control )?with power (\d+) or greater (?:enters|attacks)\b|\bfor each creature you control with power (\d+) or greater\b/i);
      const n = fm ? +(fm[1] || fm[2] || fm[3]) : 0;
      if (n >= 4 || has("Formidable") || /\bcreatures you control have total power \d+ or greater\b/i.test(bare)) want("big-creatures");
      else if (n >= 2) want("has:creature+pow>=" + n);
    }
    // "Whenever a creature you control attacks", "attacking creatures you control get": the deck that attacks every turn
    // (three taggers of cycle 021 named it go-wide, wide-attack and group-attack; it is `attackers`).
    if (/\bwhenever (two|three) or more creatures you control attack\b|\bwhenever (a|another|one or more) (nontoken )?creatures? you control attacks?\b(?! alone)|\battacking creatures you control (get|have|gain)\b|\bwhenever (one or more )?creatures you control deal combat damage\b/i.test(bare)) want("attackers");
    // A need for noncreature spells read off text about the opponent's spells (critic C05: Pollywog Prodigy, 31 cards).
    if (needs.includes("noncreature") && !has("Prowess") && bare.split(/[.\n]/).filter((x) => /noncreature/i.test(x)).every((x) => /\b(an |each |target )?opponents? casts?\b|\bspells? (an opponent|your opponents) (casts?|controls?)\b|\bopponents? can't\b|\bplayer casts\b|\beach player\b|\bcan't cast noncreature\b|\bcounter (up to one )?target noncreature\b/i.test(x)) && /noncreature/i.test(bare)) swap("noncreature", null);
    // Vivid and its kin count the colors among your permanents: multicolored permanents, not mana of every color.
    if (/\bcolors? among (the )?(permanents|creatures|monocolored permanents) you control\b/i.test(bare)) { swap("five-color", null); want("has:permanent+gold"); }
    if (/\bcreature cards? (leave|leaves) your graveyard\b/i.test(bare)) want("mill");
    if (has("Delirium") || /\bcard types among cards in your graveyard\b/i.test(bare)) want("graveyard-types");
    // Extort is paid each time you cast a spell: cheap spells (three auditors: Syndicate Heavy).
    if (has("Extort")) want("has:card+mv<=2");
    // Mana that only pays for abilities asks for abilities to spend it on (three auditors: Heartwood Crafter).
    if (/\bspend this mana only to activate abilities\b|\bthis mana can't be spent to cast\b/i.test(bare)) want("mana-sink");
    // "You may cast a spell from your hand without paying its mana cost": the expensive ones are what it is for.
    { const fc = bare.match(/\byou may cast (?:a|an|target) (instant or sorcery|instant|sorcery|creature|noncreature|nonland|permanent)? ?(?:spell|card) from your hand without paying its mana cost\b/i);
      if (fc && !needs.some((t) => /mv>=/.test(t))) want("has:" + ({ "instant or sorcery": "instant|sorcery", instant: "instant", sorcery: "sorcery", creature: "creature", permanent: "permanent" }[(fc[1] || "").toLowerCase()] || "card") + "+mv>=5"); }
    // "Another multicolored permanent" is a permanent, not a gold instant (pairing audit, cycle 020: Bant Sureblade).
    if (/\b(another )?multicolored permanents?\b/i.test(bare)) swap("gold", "has:permanent+gold");
    // Burn that can only go to the face is for the deck that is attacking (score panel, cycle 019: Lava Spike, Flame Rift).
    if (/\bdeals? \d+ damage to (target player|target opponent|each player|each opponent)\b/i.test(bare) && !/\bany target\b|\btarget creature\b|\beach creature\b/i.test(bare) && /Instant|Sorcery/.test(c.type) && !/\bdraw\b/i.test(bare)) want("attackers");
    // Jump-start discards a card as part of its cost, so it supplies discard (critic C01: Direct Current beside madness and mayhem cards).
    // "Whenever you cycle or discard" is fed by cycling cards too (critic C02: Archfiend of Ifnir beside Fetid Pools).
    if (/\bcycle or discard\b/i.test(bare)) want("cycling");
    // "Whenever you cast an artifact spell" is fed by artifact cards, not by Treasure makers (critic C07: Poetic Ingenuity).
    if (/\bcast (an|another|your first|your second) artifact spell\b|\bartifact spells? you cast\b/i.test(bare)) swap("artifacts", "has:artifact");
    // Storied (critic C01): three or more artifacts, legendaries and/or Sagas, one need and a threshold of three.
    if (/\bStoried\b/.test(text)) { swap("artifacts", null); swap("legendary", null); need("has:artifact|legendary|saga"); }
    // A count of creature cards in your graveyard is fed by your creatures dying, so by sacrifice outlets as well as mill
    // (critics C06 and C08: Reclusive Taxidermist rated 40% supported in a deck with eight outlets).
    if (/\b(two|three|four|five|six|seven) or more creature cards in your graveyard\b|\b(number of|for each) creature cards? in your graveyard\b/i.test(bare)) want("sac-outlet");
    // A card that pays off when your own permanent leaves without dying, or comes back to your hand, asks for ways to
    // flicker or bounce it, not for enters abilities (critics C03 and C04: Three Tree Scribe, Justice).
    if (/\bleaves the battlefield without dying\b|\byou control (is|are) returned to (its|their) owner'?s? hands?\b|\bpermanent you control is returned to\b/i.test(bare)) { swap("etb", null); need("blink"); }
    // One burst of mana is not a ritual to cast X spells with (Alex on Iridescent Tiger: "it doesn't ramp you like a ritual").
    if (needs.includes("x-spells") && !roles.has("ramp") && !/\bX\b/.test(bare) && !/\{X\}/.test(c.cost || "")) swap("x-spells", null);
    // A cost in all five colors (or converge, sunburst) is looking for mana of any color.
    { const sym = ((c.cost || "") + " " + bare.replace(/\badd [^.\n]*/gi, "")).match(/\{[^}]*\}/g) || [];
      if (!is.has("five-color") && (new Set(sym.join("").match(/[WUBRG]/g) || []).size === 5 || has("Converge", "Sunburst") || /\bcolors? of mana spent\b/i.test(bare))) want("five-color"); }
    // "Whenever one or more cards leave your graveyard" (Alex on Teval's Judgment: "should also need recursion, which is
    // returning things from GY to hand... it also works with GY exile").
    if (/\bcards? (leave|leaves|left) your graveyard\b/i.test(bare)) { want("recursion"); want("graveyard-exile"); want("graveyard-ability"); want("reanimation"); }
    // An instant that untaps a creature wants one with a tap ability as much as a permanent that does (Alex on Cerulean Wisps).
    if (/Instant|Sorcery/.test(ty.split(" // ")[0]) && !stealS.length && /\buntap (another |up to \w+ )?(other )?(that|target) (creature|permanent)\b(?! an opponent)/i.test(bare) && /\btarget (creature|permanent)\b(?! an opponent)/i.test(bare)) want("tap-ability");
    // A card that sacrifices your creatures as a cost asks for fodder by Alex's rule too (on June, Bounty Hunter: "This card
    // also asks for sacrifice-fodder").
    if (is.has("sac-outlet") && !/\bsacrifice (a|an|another|two) (other )?nontoken\b/i.test(bare) && /\bsacrifice (a|an|another|two|three|x|any number of|one or more) (other |untapped |attacking )*((artifact|enchantment|land)( or |, (or )?))*(creatures?|permanents?)\b/i.test(bare)) want("sacrifice-fodder");
    // "Whenever you draw your second card" is fed by cards that draw, not by selection (Impulse) or by any card advantage.
    if (needs.includes("extra-draw")) swap("card-draw", null);
    // Flicker or bounce that takes any permanent (or an artifact) re-uses enters abilities on noncreature permanents too.
    if (needs.includes("etb") && /\b(exile|return|blink)s? [^.\n]{0,40}\b(nonland |other |another |target )*(permanent|artifact|enchantment)s?\b[^.\n]{0,40}\byou (control|own)\b/i.test(bare))
      swap("etb", /\b(exile|return)s? [^.\n]{0,40}\bpermanents?\b/i.test(bare) ? "has:permanent+etb" : /\benchantments?\b/i.test(bare) ? "has:enchantment|creature+etb" : "has:artifact|creature+etb");
    // A death payoff that counts one creature type is fed by that type, not by any fodder (Kalastria Highborn, Rotlung Reanimator).
    if ([...bare.matchAll(/\b(?:another|an?|other) ([A-Z][a-z]+)s? (?:you control )?dies\b/g)].some((m) => singular(m[1], TRIBES)) && !/\b(another|a|one or more) (other )?(nontoken )?creatures? (you control )?dies?\b/i.test(bare)) { swap("sacrifice-fodder", null); swap("tokens", null); }
    // A tribe handed "Sacrifice this permanent" does not ask for death triggers of any kind (Basal Sliver).
    if (/\b[A-Z][a-z]+s? (creatures )?(you control )?have "[^"]*\bsacrifice this/i.test(text)) swap("death-trigger", null);
    // "Sacrifice a Food" takes Foods, not creatures (Ragost).
    if (/\bsacrifice (a|an|another|two|three|x) (Food|Treasure|Clue|Blood|Map|Junk|Gold|Powerstone)s?\b/.test(bare) && !/\bsacrifice (a|an|another|two|three|x|any number of) (other )?(nontoken )?(creature|permanent)s?\b/i.test(bare)) { swap("sacrifice-fodder", null); swap("tokens", null); }
    // "Whenever another creature dies" (anyone's) is fed by creatures dying, so by bodies (Grand Nagus Zek).
    if (/whenever another creature dies/i.test(bare) && !/\bsacrifice (a|an|another) (artifact|permanent|token)/i.test(bare)) swap("sacrifice-fodder", "tokens");
    // A creature type wanted only as spells or cards ("whenever you cast a Spirit spell") is not met by a token of that type.
    for (const t of needs.filter((x) => /^tribe-[a-z]+$/.test(x) && x !== "tribe-any")) {
      const k = t.slice(6), K = k[0].toUpperCase() + k.slice(1);
      // Every form of the name counts as a mention (Elf, Elves): a card that also counts "Elves you control" wants the tribe (critic C02: Lys Alana Scarblade).
      const forms = [K, K + "s", K + "es", K.replace(/f$/, "ves"), K.replace(/fe$/, "ves"), K.replace(/y$/, "ies"), K.replace(/man$/, "men")];
      const all = [...bare.matchAll(new RegExp("\\b(?:" + [...new Set(forms)].sort((a, b) => b.length - a.length).join("|") + ")\\b(.{0,40})", "g"))];
      if (CREATURE_TYPES.has(k) && all.length && all.every((m) => /^( or [A-Z][a-z]+)?( creature)? (spells?|cards?)\b/.test(m[1]))) swap(t, "has:" + k);
    }
    // "Untap target artifact" does nothing for creatures with tap abilities (Filigree Sages).
    if (/\buntap (another |up to \w+ )?target artifact\b(?! or|,)/i.test(bare) && !/\buntap (another |up to \w+ )?target (creature|permanent)/i.test(bare)) swap("tap-ability", null);
    // Evasion or a reward that reaches only small creatures wants small saboteurs (Subira).
    // An Equipment or Aura whose reward is for hitting the player wants a creature that gets through to carry it (auditors
    // A1 and A3, cycle 015: Rogue Class, Orcrist, Sword of Hearth and Home), not another creature with a trigger of its own.
    // It also makes its creature a saboteur, and what it asks for is evasion of any kind, not only fliers (Alex, notes on
    // Curiosity and Commanding Presence, 15 Dec 2026: "cards that give saboteur effects should have the saboteur tag").
    if (!c.creature && (/whenever (equipped|enchanted) creature deals (combat )?damage to (a player|an opponent)/i.test(bare)
      || /(equipped|enchanted) creature (gets [^."]*and )?(has|gains) [^.]*"Whenever this creature deals (combat )?damage to (a player|an opponent)/i.test(text))) {
      is.add("saboteur"); swap("saboteur", null);
      // An Aura or Equipment that gives the evasion itself asks for no evasive carrier (critic C01, cycle 019: Zephyr Boots).
      if (is.has("evasion-granting")) { swap("fliers", null); swap("evasion", null); }
      else if (needs.includes("fliers")) swap("fliers", needs.includes("evasion") ? null : "evasion"); else want("evasion");
    }
    // Ninjutsu wants any attacker that gets through, not only a flier (critic C03, cycle 020: Ninja of the Deep Hours beside
    // Invisible Stalker and Storm Fleet Sprinter).
    if ((c.keywords || []).includes("Ninjutsu") && needs.includes("fliers")) swap("fliers", needs.includes("evasion") ? null : "evasion");
    // A card that triggers when another creature enters or leaves wants creatures coming and going, not creatures with
    // enters abilities of their own (critic C04, cycle 015: Lita, Flaming Fist Officer, Three Tree Scribe).
    if (/whenever (another|a|one or more) (other )?(nontoken )?creatures? (you control )?(enters|leaves the battlefield)/i.test(bare) && !/exile [^.\n]{0,60}(, then|\. )\s*return|return [^.\n]{0,50}(creature|permanent)s? you control to (its|their) owner'?s? hands?|as a copy of/i.test(bare)) swap("etb", /leaves the battlefield/i.test(bare) ? "sac-outlet" : "tokens");
    // Infect turns power into poison, so an infect creature wants pump (critic C01, cycle 015: Titanic Growth is +4 poison).
    if (c.creature && has("Infect")) want("buff");
    { const m = bare.match(/creatures? (?:you control )?with power (\d) or less (?:can't be blocked|deals combat damage)/i); if (m) swap("saboteur", "has:creature+saboteur+pow<=" + m[1]); }
    // Equip abilities and lands' abilities are not creatures' activated abilities (Fighter Class, Manascape Refractor).
    if (/\bequip abilit|activated abilities of (all )?lands/i.test(bare) && !/activated abilit|activate an ability/i.test(bare.replace(/equip abilit(y|ies)|activated abilities of (all )?lands/gi, ""))) swap("activated-ability", null);
    // A copy that enters already attacking never triggers "whenever this attacks" (Flamerush Rider).
    if (/token that's a copy of [^.\n]*tapped and attacking/i.test(bare) && !/whenever (a|another|one or more) (other )?creatures? you control attacks?/i.test(bare)) swap("attack-trigger", null);
    // Counters put on this card: only +1/+1 counters are what a counter-giver gives (charge counters are not), and a pump is not a counter.
    if (needs.includes("counter-giver") && !/\+1\/\+1/.test(text)) swap("counter-giver", null);
    if (needs.includes("counter-giver") && !/gets? [+-](\d|X)|\bpower\b/i.test(bare)) swap("buff", null);
    // "Whenever you cast a spell during an opponent's turn" wants flash, which it already asks for, not spells of any kind (Dream Spoilers).
    if (/cast (a|your first|your second) spell during (an|each) opponent's turn/i.test(bare) && needs.includes("flash")) swap("spells", null);
    // A card that names only sorceries (or only instants) wants those (Recoup); one that names a mana value wants that too (Sword of Once and Future).
    { const st = bare.replace(/as a sorcery|as though (it|they) had flash|could cast an instant/gi, "");
      const m = st.match(/instant or sorcery (?:spell|card)s? with mana value (\d) or less/i);
      if (m) swap("spells", "has:instant|sorcery+mv<=" + m[1]);
      else if (/\bsorcer(y|ies)\b/i.test(st) && !/\binstants?\b/i.test(st)) swap("spells", "has:sorcery");
      else if (/\binstants?\b/i.test(st) && !/\bsorcer(y|ies)\b/i.test(st)) swap("spells", "has:instant"); }
    // A morph that speaks only of itself being turned face up does not ask for other face-down cards (Flavor Disaster).
    if (is.has("morph") && !/face-down (creature|permanent|spell|card)s?|(a|another|each|one or more) (other )?(creatures?|permanents?) (you control )?(is|are) turned face up|turn (target|another|a) [^.\n]{0,30}face (up|down)|(if|while) (it's|it is|that creature is) face down/i.test(bare)) swap("morph", null);
    // Speed belongs to the player: a card that starts its own engines gets nothing from a second one (backlog, audit 007b).
    if (/start your engines/i.test(text)) swap("speed", null);
    // The card's own number (backlog, audits 007): "creature with toughness 4 or greater", "creature with power 2 or less enters".
    { const m = bare.match(/creatures? (?:you control )?with toughness (\d) or greater/i); if (m) swap("high-toughness", "has:creature+tou>=" + m[1]); }
    { const m = bare.match(/creatures? (?:you control )?with power (\d) or less (?:enters|you control)/i); if (m) swap("creatures", "has:creature+pow<=" + m[1]); }
    // ---- cycle 008, from the critics ----
    // "Ninjutsu abilities you activate" is not about creatures' activated abilities (C04: Silver-Fur Master); a ninjutsu card
    // wants an attacker that gets through.
    if (/\b(ninjutsu|boast|crew|cycling|outlast|level up|exhaust|loyalty) abilit/i.test(bare) && !/activated abilit|activate an ability/i.test(bare.replace(/(ninjutsu|boast|crew|cycling|outlast|level up|exhaust|loyalty) abilit(y|ies)/gi, ""))) swap("activated-ability", null);
    if (!c.example && has("Ninjutsu", "Commander ninjutsu") && !needs.includes("fliers")) { needs.push("fliers"); wants.add("fliers"); }
    // "Whenever a creature with toughness 4 or greater dies": a 1/1 token does nothing for it (C03: Ulvenwald Observer).
    if (/creatures? (you control )?with toughness \d or greater dies/i.test(bare)) { swap("tokens", null); swap("sacrifice-fodder", null); }
    // "Whenever you cast a spell with mana value 5 or greater" is fed by those spells; ramp only helps (C04: Galvanic Giant).
    { const m = bare.match(/cast (?:a|an|your first|another) (?:\w+ )?spell with mana value (\d) or greater/i); if (m && !c.example && !needs.includes("has:card+mv>=" + m[1])) { const i = needs.indexOf("ramp"); if (i >= 0 && !wants.has("ramp")) { needs[i] = "has:card+mv>=" + m[1]; const j = strong.indexOf("ramp"); if (j >= 0) strong[j] = needs[i]; needs.push("ramp"); wants.add("ramp"); } else { needs.push("has:card+mv>=" + m[1]); wants.add("has:card+mv>=" + m[1]); } } }
    // An instant or sorcery of one exact mana value (C01: Micromancer).
    { const m = bare.match(/instant or sorcery (?:spell|card)s? with mana value (\d)(?! or)\b/i); if (m) swap("spells", "has:instant|sorcery+mv=" + m[1]); }
    // ---- cycle 009, from the critics ----
    // Revolt asks for a permanent of yours to leave: an outlet does that, fodder alone does not (C01: Lifecraft Cavalry).
    if (has("Revolt")) swap("sacrifice-fodder", "sac-outlet");
    // Exploit and casualty sacrifice creatures: a Treasure is no use to them (C05: Skull Skaab).
    if (has("Exploit", "Casualty")) swap("sacrifice-fodder", "tokens");
    // Modal spells (critics in cycles 008 and 011, the panel in 011): "you face a dilemma as you choose modes" cards want them.
    if (/\bface (a|the) dilemma|dilemmas? you've faced|whenever you cast a modal spell/i.test(bare) && !is.has("modal")) want("modal");
    // ---- cycle 011, from the audit (read half) ----
    // A card that counts an opponent's graveyard and never its owner's wants the opponent milled, not its own library
    // (three auditors: Expedition Lookout, Nihilith were brought self-mill).
    if (/opponent'?s?'? graveyards?|target player's graveyard|(defending player|an opponent|that player|each opponent) has [^.\n]{0,30}cards? in (their|his or her) graveyard/i.test(bare) && !/\byour graveyard\b/i.test(bare)) { swap("mill", "opp-mill"); swap("graveyard", "opp-mill"); swap("discard", null); }
    // Descend counts permanent cards reaching the graveyard: tokens never do (Child of the Volcano, Brought Back).
    if (/\bdescend(ed)?\b|permanent cards? (is|was|were|are) put into your graveyard|permanent cards? [^.\n]*put into your graveyard from the battlefield this turn/i.test(bare)) { swap("tokens", null); swap("sacrifice-fodder", "mill"); }
    // A card fed by artifacts going to the graveyard is fed best by the artifact tokens made to be spent (two auditors each
    // on Molder Beast, Fangren Marauder, Marionette Master: "Treasure, Food or Clue makers").
    if (/\bsacrifice (a|an|another|two) (other )?artifacts?\b|whenever an artifact (you control )?is put into (a|your) graveyard|whenever you sacrifice an artifact/i.test(bare)) want("has:card+treasure|food|clues");
    // A card that makes mana by the handful wants somewhere to spend it (three auditors: Axebane Guardian).
    if (!c.land && /\badd (X mana|an amount of|that much)|\badd \{[WUBRGC]\} for each|\badd [^.\n]{0,30}mana[^.\n]{0,24} for each|\badds? (one|an|two) additional\b|\badds? an additional\b|\btwice that much mana\b|\badds? that much additional\b|\btaps? (a|an) [^.,\n]{0,24} for mana, (that player|you) adds?\b/i.test(bare) && !is.has("repeatable-ability")) want("mana-sink");
    // ---- cycle 010, from the critics ----
    // A card that wants Clues or investigating and makes none itself wants Clue makers, not any artifact (C04: Daring Sleuth;
    // C03, cycle 009: Erdwal Illuminator).
    if (!is.has("clues") && /\bsacrifice (a|an|another|two) Clues?\b|\bwhenever you (investigate|sacrifice a Clue)|\bClues? you control\b|\bfor each Clue\b|\binvestigate for the first time\b/i.test(text.replace(/\([^)]*\)/g, ""))) { swap("artifacts", null); want("clues"); }
    // ---- cycle 012, from the critics ----
    // "You gain 1 life" gains life, whether or not the first pass said so (critic C03: Hinterland Sanctifier; 173 cards).
    if (/\byou gain (\d+|X|that much|life equal)/i.test(bare)) is.add("lifegain");
    // +1/+1 counters on "that creature" or "it", for any creature of yours (critic C03: Support Mission, Sphere Grid, Tale of Katara and Toph).
    if (/whenever (a|another|one or more) (nontoken |other )?creatures? you control (enters?|attacks?|deals? combat damage|becomes? tapped)[^\n]{0,160}put (a|an|one|two|three) \+1\/\+1 counters? on (that creature|it|each of them|them)\b|creatures you control have "[^"]*put (a|an|one|two) \+1\/\+1 counters? on (it|this creature)/i.test(text.replace(/\([^)]*\)/g, ""))) is.add("counter-giver");
    // A card that only rewards gaining life gains none (critic C05: Essence Channeler and Unflinching Hortimancer came as each other's support).
    if (is.has("lifegain") && !has("Lifelink", "Extort") && !makesTok("Food") && !noRem.split(/[.\n]/).some((x) => /\bgains? [^.\n]{0,24}life\b|\blifelink\b/i.test(x) && !/whenever you gain life|can't gain life|if you('ve)? gained|life you('ve)? gained|opponent gains|that player gains|controller gains/i.test(x))) is.delete("lifegain");
    // Untapping an attacker for another combat is not a wish for tap abilities (critic C01: Fear of Missing Out, Restless Ridgeline).
    if (/additional combat phase|untap (all creatures that attacked|each creature that attacked|target attacking creature)|\battacks?\b[^\n]{0,120}\buntap that creature/i.test(bare) && !/\{T\}[^:\n]*:/.test(bare)) swap("tap-ability", null);
    // A token the card makes and sacrifices itself at end of turn asks for no fodder (critic C01: Hungry for More, Harried Dronesmith).
    if (needs.includes("sacrifice-fodder") && !/sacrific/i.test(bare.replace(/sacrifice (it|them|that token|those tokens|the token)[^.\n]{0,12} at (the beginning of )?(the |your )?(next )?(end step|end of combat|end of turn)[^.\n]*/gi, ""))) swap("sacrifice-fodder", /creates? [^.\n]*creature token/i.test(bare) ? "sac-outlet" : null);
    // Undying and persist come back only without their counter: more counters switch them off (critic C03: Hound of Griselbrand).
    if (has("Undying", "Persist") && !/counter/i.test(bare)) swap("counters", null);
    // Firebending mana lasts only through combat: it casts nothing (critic C03: Sun Warriors).
    // Alex, 17 Dec 2026, on Jeong Jeong, the Deserter: "Firebending cards work well with instants and non-sorcery-speed
    // activated abilities (that cost mana)": the mana is gone when combat ends.
    if (has("Firebending") || /\bfirebending \d/i.test(bare)) want("has:instant|flash|repeatable-ability");
    if (has("Firebending") && !/\{T\}: Add|add (one|two|\{)/i.test(bare.replace(/firebending \w+/gi, ""))) roles.delete("ramp");
    // Land cards in the graveyard (critics C01 and C04; critics in cycle 008): self-mill and discard put them there.
    if (/land cards? (in|from) your graveyard|land cards? (is|are) put into your graveyard|lands? cards? [^.\n]{0,20}put into your graveyard from anywhere/i.test(bare)) { want("mill"); want("discard"); }
    // ---- cycle 012, from the audit and discovery ----
    // Devour sacrifices creatures, and says so only in its reminder text: creature tokens, not Treasure (auditor: Hellkite Hatchling).
    if (has("Devour")) swap("sacrifice-fodder", "tokens");
    // "Colorless spells you cast with mana value 7 or greater" is one want with both conditions (three auditors: It That
    // Heralds the End was brought green and red seven-drops and a colorless six-drop).
    { const m = bare.match(/colorless (?:creature )?spells? (?:you cast )?with mana value (\d) or greater/i); if (m) { swap("has:card+mv>=" + m[1], null); swap("colorless", /colorless creatures? you control/i.test(bare) ? "has:creature+colorless" : null); want("has:card+colorless+mv>=" + m[1]); } }
    // An ability of an artifact (Kurkesh): artifacts with activated abilities, not creatures with them.
    if (/activate an ability of an artifact/i.test(bare) && needs.includes("activated-ability")) swap("activated-ability", "has:artifact+activated-ability");
    // "If a creature card left your graveyard this turn", "whenever one or more cards leave your graveyard": cards that leave
    // by themselves (escape, unearth, flashback), which is what `graveyard-ability` holds (three auditors: Syrix).
    if (/\bcreature cards? (left|leaves?) your graveyard/i.test(bare)) want("has:creature+graveyard-ability");
    else if (/\bcards? (left|leaves?) your graveyard/i.test(bare)) want("graveyard-ability");
    // Shadow lords want creatures with shadow (two taggers: Stronghold Overseer).
    if (/creatures (you control )?with shadow (get|have|gain)/i.test(bare)) want("has:creature+shadow");
    // A clone wants something worth copying twice: creatures with enters abilities (taggers: Dack's Duplicate).
    if (/\benters? as a copy of (any|a|another|target) creature|token that's a copy of (target|another|a) creature you control/i.test(bare)) want("etb");
    // Transfigure fetches a creature of exactly this card's mana value (three taggers: Fleshwrither).
    if (has("Transfigure")) want("has:creature+mv=" + c.cmc);
    // Cards that spend Blood tokens or prepare other creatures and supply none themselves.
    if (/\bwhenever (you|a player) (wins?|loses?) a coin flip\b|\bif you would flip a coin\b|\bwhenever (you|a player) flips? (a|one or more) coins?\b/i.test(noRem)) want("coin-flip");
    // A card that pays energy and gets none asks for it (critic C06, cycle 023: Smelted Chargebug).
    if (/\bpays? [^.\n]{0,20}\{E\}/i.test(noRem) && !text.split(/[.\n]/).some((x) => /gets? [^.\n]*\{E\}/i.test(x) && !/whenever you get/i.test(x))) want("energy");
    // "Dash costs you pay cost {2} less" asks for creatures with dash (taggers T1 and T3, cycle 023: Warbringer had no need).
    if (/\bdash costs?\b/i.test(noRem)) want("has:creature+dash");
    if (!is.has("blood") && /\bsacrifice (a|an|another|two|X) Blood tokens?\b|\bwhenever you sacrifice a Blood|\bBlood tokens? you control\b/i.test(noRem)) want("blood");
    if (!is.has("prepare") && /\b(target creature|each creature you control) becomes prepared\b|\bcast a prepared spell\b/i.test(bare)) want("prepare");
    // ---- New tags, cycle 013 (Alex, 10 Dec 2026: more tags and synergy tracking). Each is read from the card's own words. ----
    // day-night (three taggers): daybound and nightbound cards and the cards that turn day to night. Several in one deck
    // flip together; a card that only asks whether it is day or night wants them.
    if (has("Daybound", "Nightbound") || /\bit becomes (day|night)\b/i.test(bare)) { is.add("day-night"); want("day-night"); }
    else if (/\b(if|as long as|while) it's (day|night)\b|\bday becomes night\b|\bnight becomes day\b/i.test(bare)) want("day-night");
    // attacks-alone (three taggers): exalted and "attacks alone" rewards all land on one attacker, so a deck wants several.
    if (has("Exalted") || /\battacks alone\b/i.test(bare)) { is.add("attacks-alone"); want("attacks-alone"); }
    // drain (two taggers; auditor A2 on Tsagan): makes an opponent lose life without an attack getting through. Asked for
    // by cards that check whether an opponent lost life this turn (spectacle, bloodthirst, speed).
    if (/\b(each|target|an|that) (opponent|player) loses? (\d+|X|that much|one|two|three|four|five) life|\bdeals? (\d+|X|that much) damage to (each opponent|target opponent|target player|any target|each player)/i.test(bare)) is.add("drain");
    if (has("Spectacle", "Bloodthirst") || is.has("speed") || /\bwhenever an opponent loses life|\bopponent (has )?lost life this turn|\bif an opponent (lost life|was dealt damage) this turn|\blife (your opponents have|an opponent has) lost this turn/i.test(bare)) want("drain");
    // top-manipulation (three taggers, under three names): sets up the top of your library without drawing it (scry,
    // surveil, "in any order", a card put back from hand). Asked for by cards that play or reveal the top card, and by miracles.
    if (is.has("scry") || has("Surveil") || /\bsurveils? (\d|X)|top (\w+ )?cards? of your library[^.\n]*\bin any order|put (a|one|two|X|\w+) cards? from your hand on top of your library/i.test(bare)) is.add("top-manipulation");
    if (has("Miracle") || /\b(play|cast) (lands?|[\w ,]*spells?|cards?)[^.\n]{0,40}from the top of your library|you may (play|cast) the top card of your library|play with the top card of your library revealed|look at the top card of your library any time|at the beginning of your upkeep, reveal the top card of your library/i.test(bare)) want("top-manipulation");
    // Three ideas the taggers named that a rule says without a tag. Exert payoffs want creatures with exert (three taggers:
    // Vizier of the True). An extra combat fires attack triggers twice (two taggers: Hexplate Wallbreaker). Making your
    // creature a must-block wants deathtouch on it (two taggers, as lure and forced-block).
    if (/\bwhenever you exert a creature\b/i.test(bare)) want("has:creature+exert");
    if (/\badditional combat phase\b/i.test(bare)) want("attack-trigger");
    if (!c.creature && /(enchanted|equipped|target) creature[^.\n]{0,80}(must be blocked|all creatures able to block (it|enchanted creature|equipped creature|target creature) do so)/i.test(bare)) want("has:creature+deathtouch");
    // ---- Cycle 014 (Alex's flag, 10 Dec 2026: Thopter Mechanic "cares about drawing extra cards", and Lace with Moonglove
    // "draws extra cards", but neither was said). card-draw as a need is generic: every deck draws a card a turn. A card
    // that counts the cards drawn in one turn asks for draws beyond that one, which is a thing a deck is built around.
    if (/\bdraws? (a|an additional|two|three|four|X|that many|\d+) cards?\b|\bdraw cards equal\b/i.test(bare) && !/^(?:[^.\n]*\b((target|each) opponent|each other player) draws?[^.\n]*\.?\s*)+$/i.test(bare)) is.add("extra-draw");
    if (/(?<!opponent draws their |player draws their )\bsecond card each turn\b|\bdrawn (two or more|a second|your second) cards? this turn\b|\bcards? you've drawn this turn\b|\bwhenever you draw (a card|one or more cards|your)\b|\bif you've drawn (two|three) or more cards this turn\b/i.test(bare)) { swap("card-draw", null); want("extra-draw"); }
    // charge-counters (three taggers, cycle 014; the panel on Surge Node in cycle 013): artifacts that run on charge
    // counters. The few cards that put charge counters on other things ask for them; all of them like proliferate.
    if (/\bcharge counters?\b/i.test(bare)) { is.add("charge-counters"); want("proliferate"); }
    if (/charge counters? on (target|another|each|an) (artifact|permanent|noncreature)|remove (a|X|\w+) charge counters? from (an|target|another) (artifact|permanent)|\bfor each charge counter on (artifacts|permanents) you control\b/i.test(bare)) want("charge-counters");
    // death-payoff (three taggers, cycle 014): rewards creatures dying, whoever they are. A sacrifice outlet asks for one,
    // as it already asks for things worth sacrificing.
    if (/whenever (this creature or )?(another |a |one or more )(other )?(nontoken )?creatures? (you control )?(dies|die)\b|whenever a player sacrifices|whenever you sacrifice (a|an|another|one or more) (other )?(creature|permanent)|whenever (a|another|one or more) [^.\n]{0,40}creatures? you control (is|are) put into a graveyard from the battlefield/i.test(bare)) is.add("death-payoff");
    else if (is.has("sac-outlet")) want("death-payoff");
    // Freeze effects tap (two taggers under two names, cycle 014: Dragon Turtle, Singing Bell Strike).
    if (/\btap (it and |this creature and )?(up to (one|two|three) )?(other )?target (creature|permanent|artifact)s?( an opponent controls)?[^.\n]*\.\s*(It|They|That creature|Those creatures) (doesn't|don't) untap|\bstun counters? on (up to (one|two) )?(other )?(target|each) (creature|permanent|artifact)|\b[Ee]nchanted (creature|permanent) doesn't untap during its controller's untap step/i.test(bare) && !/\bstun counters? on (target )?(creature|permanent) you control/i.test(bare)) { is.add("tapper"); is.add("interaction"); }
    // An empty hand (three taggers and the panel, cycle 014: Cursed Scroll, Ensnaring Bridge) is reached with ways to discard.
    // Empty hand (all three taggers, cycles 014 and 015): these cards want the hand gone and so want each other, in the
    // cheap deck that dumps its hand.
    // An opponent's empty hand is not yours (auditor A2, cycle 023: Nezumi Shortfang was brought cards that make you discard).
    { const mine = bare.split(/[.\n]/).filter((x) => !(/\b(that player|opponents?|target player|defending player) (has|have) (no|one or fewer) cards in (their )?hand\b/i.test(x) && !/\beach player\b/i.test(x))).join(".");
      if (/\bhellbent\b|\bno cards in (your )?hand\b|\bone or fewer cards in (your )?hand\b/i.test(mine)) { want("discard"); is.add("empty-hand"); } }
    // Critics, cycle 014. "{T}: Target creature can't attack or block this turn" shuts a creature off every turn (C02:
    // Thundersong Trumpeter). A creature that triggers when it becomes tapped wants ways to tap it: crew, mostly (C05).
    if (/:\s*Target creature can't (attack or block|block) this turn/i.test(bare)) { is.add("tapper"); is.add("interaction"); }
    if (c.creature && /\bwhenever (this creature|it) becomes tapped\b/i.test(bare)) { want("vehicles"); want("taps-own"); }
    // The plural, and other creatures of yours (critic C03, cycle 025: Deeproot Pilgrimage, "whenever one or more nontoken Merfolk you control become tapped").
    if (/\bwhenever (one or more|a|another) [^.\n]{0,40}you control becomes? tapped\b/i.test(bare)) { want("vehicles"); want("taps-own"); }
    // An untap-symbol cost ({Q}) can only be paid by a creature that is already tapped (Patrol Signaler; critic C02, cycle 017).
    if (c.creature && /\{Q\}/.test(text)) want("taps-own");
    // "Becomes the target of an ability you control" / "whenever you activate an ability that targets" (Alex on Loki, God of
    // Mischief, 16 Dec 2026): any permanent with an activated or triggered ability that targets, not only enters abilities.
    // "Whenever a creature an opponent controls becomes the target of a spell or ability you control" (auditor A2, cycle 019:
    // Shay Cormac) is fed by anything of yours that targets their creatures, spells included.
    if (/creatures? (an opponent|your opponents|you don't) controls? becomes the target of a spell or ability you control/i.test(bare)) need("targets-opponent");
    else if (/\bbecomes? the target of an ability you control\b|\bwhenever you activate an ability that targets\b|\bbecomes? the target of a spell or ability you control\b(?![^.\n]*\bfor the first time each turn)/i.test(bare) && !/\b(this creature|it|enchanted creature|equipped creature) becomes? the target of a spell or ability you control/i.test(bare)) need("targeted-ability");
    // Enrage, and creatures that pay off for being dealt damage, look for ways to damage your own creatures.
    if (c.creature && (/\bEnrage\b/.test(text) || /\bwhenever (this creature|it) is dealt (noncombat )?damage\b/i.test(bare))) want("self-damage");
    // Paying or losing life is a resource for cards that count it.
    if (/\bwhenever you lose life\b(?! during)|\bif you('ve| have) lost life this turn\b|\blife you('ve| have) lost this turn\b/i.test(bare) && !is.has("pays-life")) want("pays-life");
    // ---- Pairing audit, cycle 014 ----
    // A steal that lasts does not need a sacrifice outlet; only a borrowed creature does (three auditors: Treachery).
    if (is.has("steal") && !/until end of turn|until your next turn|for as long as/i.test(bare)) swap("sac-outlet", null);
    else if (/\byou control enchanted (creature|permanent)\b/i.test(bare)) swap("sac-outlet", null);
    // A card that casts or returns other cards from the graveyard wants the graveyard filled, not cards that leave it on
    // their own (auditors A1 and A3: Banon, Vanille, Kardur's Vicious Return).
    if (needs.includes("graveyard-ability") && !/\b(leaves?|left) your graveyard\b/i.test(bare) && /\b(cast|play) [^.\n]{0,50}from (among cards in )?your graveyard|\breturn [^.\n]{0,60}cards? from your graveyard to (your hand|the battlefield)/i.test(bare.replace(new RegExp("return (this card|" + c.name.split(",")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")[^.\\n]*from your graveyard", "ig"), ""))) swap("graveyard-ability", needs.includes("graveyard") || needs.includes("mill") ? null : "mill");
    // Reanimation with no limit on what comes back wants something big to bring back (auditors in cycles 013 and 014:
    // Vigor Mortis, Writ of Return, Wake to Slaughter, Apprentice Necromancer).
    if (/\breturn (target|up to one target|a|an) [^.\n]{0,40}\bcreature\b[^.\n]{0,30}cards? [^.\n]{0,20}from (your|a) graveyard to the battlefield\b/i.test(bare) && !/mana value \d|power \d+ or less/i.test(bare) && !/\breturn (target|up to one target|a|an) [A-Z][a-z]+ creature card/.test(bare)) want("has:creature+mv>=5"); // widened in cycle 025 (three auditors: Kheru Lich Lord "a creature card at random", Rescue Skiff "creature or enchantment card")
    // ---- Pairing audit, cycle 013 ----
    // Bringing back a creature of mana value N or less wants creatures that small (three auditors: Emptiness, which the
    // older rule missed; the plain condition is the one Alex's Abiding Grace example gives).
    { const m = bare.match(/return (?:up to one |up to two )?target creature cards? with mana value (\d+) or less from your graveyard to the battlefield/i); if (m && !needs.some((t) => t.startsWith("has:creature+mv<="))) want("has:creature+mv<=" + m[1]); }
    // "Colorless spells you cast cost less" asks for colorless cards; a colored artifact is not one (three auditors: Herald of Kozilek).
    if (/\bcolorless spells you cast\b|\bcast (a|an|your first|another) colorless spell\b/i.test(bare) && !/\bartifact/i.test(bare)) swap("artifacts", null); // a Treasure token is never cast (three auditors, cycle 025: Kozilek's Sentinel)
    // A counter-condition on the card itself wants counters put on it, not creatures that grow themselves (auditors A1 and A3: Demon Wall, Slumbering Dragon).
    if (/\b(as long as|unless|if) (this creature|it) has (a|one or more|\w+ or more) (\+1\/\+1 )?counters? on it\b/i.test(bare) && !is.has("counter-giver")) swap("counters", "counter-giver");
    // A cost that sacrifices one creature type is paid with that type, not with any token or Treasure (auditor A3: Arms Dealer).
    { const m = bare.match(/[Ss]acrifice (?:a|an|another|two) ([A-Z][a-z]+)[^:.\n]*:/), t = m && singular(m[1], TRIBES);
      if (t && needs.includes("tribe-" + t.toLowerCase()) && !/\bsacrifice (a|an|another|two|x|any number of) (other |nontoken )*(creature|permanent|artifact|token)/i.test(bare)) { swap("sacrifice-fodder", null); swap("tokens", null); } }
    // "Whenever you sacrifice an artifact" is fed by artifacts that sacrifice themselves, not by creature fodder (auditor A3: Biotech Specialist).
    if (/\bsacrifice (an|one or more|another) artifacts?\b(?! or (a )?creature)/i.test(bare) && !/\bsacrifice (a|an|another|one or more) (other |nontoken )*(creature|permanent)/i.test(bare) && needs.some((t) => t.startsWith("has:card+treasure") || t === "artifacts")) swap("sacrifice-fodder", null);
    // A token copy that enters tapped and attacking was never declared as an attacker (auditor A3: Echoing Assault; cycle 012: Mirror Mockery).
    if (/token that's a copy of[^\n]*\benters? tapped and attacking\b/i.test(bare)) swap("attack-trigger", null);
    // A structured artifact want says which artifacts; the plain one beside it brings the ones that do not fit (auditor A2: Tribute Mage).
    if (needs.some((t) => /^has:artifact\+mv/.test(t))) swap("artifacts", null);
    // "A noncreature spell that targets" is the heroic want already (three auditors: Feather, Radiant Arbiter).
    if (/\bnoncreature spell that targets\b/i.test(bare) && needs.includes("heroic")) swap("noncreature", null);
    // Sacrificing a creature for its power (Thud, Fling) or one of a given size (Savage Order) wants big creatures, not tokens
    // or creatures that die well (C02).
    // A creature of yours, not this one and not the opponent's (critics C02 and C03, cycle 012: Heartfire Immolator, Mercy Killing).
    if (/\bsacrifice (a|an|another) (nontoken )?creature with power \d+ or greater|(equal to|where X is) (the sacrificed creature's|that creature's|its) power/i.test(bare) && /\bsacrifice (a|an|another) (nontoken )?creature\b/i.test(bare)) { swap("tokens", null); swap("death-trigger", null); swap("sacrifice-fodder", null); want("big-creatures"); }
    // ---- cycle 010, from the audit and tag discovery ----
    // "If a creature died this turn" (morbid), "if a permanent left the battlefield this turn" (void, disappear, revolt's kin):
    // the card wants something of yours to go on demand. An outlet does that; fodder alone does not (three auditors on
    // Alpharael, Stonechosen; Abyssal Harvester, Istvan). 150-odd cards asked for fodder.
    if (/\b(if|whenever|as long as) (a|another|one or more|two or more|three or more) (nontoken |non-\w+ )?(creatures?|permanents?|nonland permanents?) (you controlled? )?(died|left the battlefield)( under your control)? this turn|\bcreatures? that died (under your control )?this turn|\b(Morbid|Void|Disappear) —/i.test(bare)
      && !/\bsacrifice (a|an|another|two|three|x|any number of) /i.test(bare)) swap("sacrifice-fodder", "sac-outlet");
    // A card that rewards a keyword mechanic it does not itself have wants cards with it (three taggers each: exert, power-up,
    // day and night). Keywords are read from Scryfall, so these are has: conditions, not tags.
    if (!has("Exert") && /\bexert(s|ed)?\b/i.test(bare)) want("has:creature+exert");
    if (!has("Power-up") && /\bpower-up\b/i.test(bare)) want("has:creature+power-up");
    if (!has("Daybound", "Nightbound") && /\b(day becomes night|night becomes day|becomes (day|night)\b|it's (day|night)\b)/i.test(bare)) want("has:creature+daybound");
    // A card that makes the creature type it counts supplies itself (C02: Cloudgoat Ranger makes its three Kithkin), unless
    // it also rewards the rest of the tribe.
    // Time counters (cycle 008): a card that moves time counters on other things wants things that carry them.
    if (!c.example && /(remove|put)s? [^.\n]{0,30}time counters? (from|on) (each |another |target |up to \w+ target |any number of )?(other )?(permanent|suspended card|card|spell|creature)s?|suspended cards? you own|cards? (you own )?with suspend/i.test(bare) && !needs.includes("time-counters")) { needs.push("time-counters"); wants.add("time-counters"); }
    // ---- cycle 016, from critics and the audit ----
    // Land cards in your graveyard, or lands going there, want lands put there on purpose, not any mill (critics C03 and
    // C05; auditor A2 on Titania, Protector of Argoth, whose "landfall" was this).
    if (/land cards? (in|from) your graveyard|lands? (cards? )?(is|are) put into your graveyard|land you control is put into a graveyard/i.test(bare.replace(/\bnonland\b/gi, "")) && !is.has("lands-in-graveyard")) { want("lands-in-graveyard"); if (/land you control is put into a graveyard/i.test(bare) && !/\blandfall\b|land (you control )?enters/i.test(bare)) swap("landfall", null); }
    // The Mimics grow on "a spell that's both blue and red": gold of those two colors, not any gold card (critic C05).
    { const m = bare.match(/spell that's both (white|blue|black|red|green) and (white|blue|black|red|green)/i); if (m) { const t = "has:card+" + m[1].toLowerCase() + "+" + m[2].toLowerCase(); if (needs.includes("gold")) swap("gold", t); else want(t); } }
    // ---- cycle 016, from Alex's flags ----
    // A card that counts or rewards artifact tokens wants cards that make them, not artifacts in general (flag #10).
    if (bare.split(/[.\n]/).some((x) => /\bartifact tokens?\b/i.test(x) && !/\b[Cc]reates?\b[^.\n]*\bartifact (creature )?tokens?\b/.test(x)) && !is.has("artifact-tokens")) { swap("artifacts", "artifact-tokens"); want("artifact-tokens"); }
    // "Wizard tokens you control" asks for cards that make Wizard tokens; a Wizard card is not one (flag #7: Command the
    // Stage was brought Alania, an Otter Wizard).
    for (const m of bare.matchAll(/\b([A-Z][a-z]+) tokens? you control\b/g)) { const t = singular(m[1], TRIBES); if (t) { const k = t.toLowerCase(); if (needs.includes("tribe-" + k)) swap("tribe-" + k, "has:" + k + "_token"); else if (!needs.includes("has:" + k + "_token")) want("has:" + k + "_token"); } }
    for (const t of (c.noneed || []).map(canonTag)) swap(t, null); // taken off this card by hand (data/fixes), so no rule puts it back
    for (const k of ["saga", "room", "battle", "equipment", "aura", "vehicle"]) if (needs.includes("tribe-" + k)) swap("tribe-" + k, k === "equipment" ? "equipment" : k === "aura" ? "auras" : k === "vehicle" ? "vehicles" : "has:" + k); // not creature types
    // A type joined to a number, on the card's own side (Alex, note on Rite of the Moth, 15 Dec 2026: "I like the look of
    // this has:creature+mv>=5 tag. A lot of cards have needs that might be a specific combination of tags. I would like
    // the database to have more of this type"). "Return target creature card with mana value 2 or less from your
    // graveyard", "creatures you control with power 2 or less", "cast a spell with mana value 3 or less from your hand".
    // Not what it does to the opponent's things, and not X (the engine reads the cost for that).
    if (!c.example) for (const sent of bare.split(/[.\n]/)) {
      const m = sent.match(/\b((?:non\w+ )?(?:artifact |enchantment |legendary |multicolored |colorless )?(?:creature|artifact|enchantment|permanent|instant or sorcery|instant|sorcery|planeswalker|Aura|Equipment|Vehicle|card|spell))s?(?: cards?| spells?)?(?: you control| from your graveyard| in your graveyard)? with (mana value|power|toughness) (\d+) or (less|greater)/i);
      if (!m) continue;
      const lo = sent.toLowerCase();
      if (!/your graveyard|you control|your library|from your hand|you may cast|you cast|onto the battlefield|you own/.test(lo)) continue;
      if (/starting deck|can't block/.test(lo)) continue;
      if (/opponent|each player|target player|destroy|\bexile (all|each|target)|deals? \w+ damage to|can't be blocked by|gain control|\bfights?\b|\bcounter target/.test(lo) && !/your graveyard|search your library/.test(lo)) continue;
      const k = { "mana value": "mv", power: "pow", toughness: "tou" }[m[2].toLowerCase()], cmp = k + (m[4] === "less" ? "<=" : ">=") + m[3];
      if (needs.some((t) => t.startsWith("has:") && t.includes(cmp)) || (k === "pow" && m[4] === "greater" && needs.includes("big-creatures") && +m[3] >= 4)) continue;
      const w = m[1].toLowerCase().replace(/^non\w+ /, "");
      const ty = w === "instant or sorcery" ? "instant|sorcery" : w === "spell" || w === "card" ? "card" : w.replace(/^multicolored /, "gold+").replace(/^(artifact|enchantment|legendary|colorless) /, "$1+");
      if (k !== "mv" && !/creature|vehicle/.test(ty)) continue;
      want("has:" + ty + "+" + cmp);
    }
    // A card paid for by what a sacrificed permanent cost wants big things that came down cheap (Alex, note on Morbid
    // Curiosity, 15 Dec 2026: "This card needs cards that are both discounted-highcost and creatures").
    if (!c.example && /sacrifice/i.test(bare) && /equal to (the sacrificed (creature|permanent|artifact)'s|its|that (creature|permanent|card)'s) mana value|mana value of the sacrificed/i.test(bare)) want("has:creature+discounted-highcost");
    // ---- Cycle 017, pairing audit (read half) ----
    if (!c.example) {
      // Proliferate adds to counters of every kind, so it also looks for the kinds that are not +1/+1 (three auditors: Lulu,
      // Stern Guardian was brought only +1/+1 counter cards). One joined need: a card of any of these kinds.
      // Cycle 024 (critics C02 and C03): with `counters` as a need of its own beside it, a proliferate card read 0 to 20%
      // supported in a deck of a dozen poison cards. Any kind of counter is enough, so it is one need.
      if (is.has("proliferate")) { if (needs.includes("counters") && !/\+1\/\+1 counters? on|for each \+1\/\+1|with a \+1\/\+1 counter/i.test(bare.replace(/proliferate[^.\n]*/gi, ""))) { swap("counters", null); want("has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga"); } else want("has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker|saga"); }
      // "Whenever you tap a creature an opponent controls" wants tappers and nothing else (auditor A2: Hylda of the Icy Crown).
      if (/whenever you tap (an untapped |one or more (untapped )?)?(creature|permanent)s? (an opponent|your opponents) controls?/i.test(bare)) { swap("tap-ability", null); swap("interaction", null); need("tapper"); }
      // Valiant triggers the first time each turn the creature is targeted: cheap Equipment retargets every turn (auditors A2, A3: Flowerfoot Swordmaster).
      if (/\bValiant\b/.test(text) || /becomes the target of a spell or ability you control/i.test(bare.replace(/creatures? (an opponent|your opponents|you don't) controls? becomes the target[^.\n]*/gi, ""))) {
        want("valiant-abilities");
        // Valiant counts a spell or an ability: a gap read as resting on targeting spells alone rests on either (critic C03,
        // cycle 020: Heartfire Hero read 14% supported beside twelve Equipment).
        if (needs.includes("heroic")) swap("heroic", "has:card+heroic|valiant-abilities");
      }
      // An outlet that takes an artifact or a creature is fed most cheaply by artifact tokens (auditors A2, A3: Stormclaw Rager).
      if (/\bsacrifice (an|another|a) (artifact or creature|creature or artifact)\b/i.test(bare)) want("artifact-tokens");
    }
    if (!c.example) {
      if (is.has("freeze") && !is.has("tapper") && !/\btap\b/i.test(bare)) want("tapper");
      // Removal that only reaches a tapped creature waits for the opponent to attack unless you can tap or hold their
      // creature down yourself (Swift Response, Seal Away). A card that taps by itself needs no help (Hylda's Crown).
      if (!is.has("tapper") && !is.has("freeze") && /\b(destroy|exile|damage to|fights?) (up to one |another )?target tapped (nonblack |non-\w+ )?(creature|permanent)\b|target tapped creature an opponent controls/i.test(bare)) want("has:card+tapper|freeze");
      // Mutate goes on a non-Human creature, which nearly every creature is: no want (critic C02, cycle 017: it started a
      // thread that any creature continued). Mutate cards still come together through like-with-like.
      if (/\bland creatures? you control\b/i.test(bare)) want("land-creatures");
    }
    // A gold card with three or more colored mana symbols is hard to cast on a two-color mana base without help (Alex, notes
    // on Conclave Cavalier, Rite of the Moth and Liesa, 15 Dec 2026: "add a fixing need (since it has at least three
    // colored pips)"). Hybrid symbols do not count: either color pays for them.
    { const pp = ((c.cost || "").split(" // ")[0].match(/\{[^}]+\}/g) || []).filter((x) => /^\{[WUBRG]\}$/.test(x));
      if (!c.land && !c.example && new Set(pp).size >= 2 && pp.length >= 3) want("fixing"); }
    // A creature card leaving or entering from the graveyard is not any graveyard ability: a flashback sorcery does
    // nothing for Insidious Roots or Celes (three auditors, cycle 021).
    if (needs.includes("graveyard-ability")) {
      if (needs.includes("has:creature+graveyard-ability")) swap("graveyard-ability", null);
      else if (/\bcreature cards? (leave|leaves) your graveyard\b|\bcreatures? (you control )?enters? (the battlefield )?from (a|your) graveyard\b|\bcast (a|one or more) creature spells? from your graveyard\b|\bcreatures?\b[^.\n]*\b(entered|was cast|were cast) from (a|your) graveyard\b/i.test(bare)) swap("graveyard-ability", "has:creature+graveyard-ability");
    }
    const hard = needs.filter((t) => !wants.has(t));
    // Tribes are not only printed subtypes: a changeling is every type, and a card that makes Merfolk tokens brings Merfolk (cycle 002).
    const changeling = has("Changeling") || /is every creature type/i.test(noRem);
    // A token handed to the opponent (Bovine Intervention: "Its controller creates a 2/2 white Ox") brings no Ox (critic C01, cycle 015).
    const makes = [...new Set([...noRem.replace(/[^.\n]*\b(its controller|that player|target opponent|each opponent|that (creature|permanent|artifact)'s controller|its owner|their controllers?) creates?[^.\n]*/gi, "").matchAll(/[Cc]reates? [^.\n]*?((?:[A-Z][a-z']+ )+)(?:artifact |enchantment )*creature tokens?/g)].flatMap((m) => m[1].trim().toLowerCase().split(" ")))].filter((k) => !/^(create|x|then|a|an|two|three)$/.test(k)); // "Create" opens the sentence on instants and sorceries (cycle 016: Command the Stage made no Wizards)
    // A card whose only mention of a creature type is the token it makes does not ask for that type (critic C02, cycle 009:
    // Gift of Compleation "wanted" Phyrexians because it incubates one).
    for (const k of makes) if (needs.includes("tribe-" + k) && !new RegExp("\\b" + k, "i").test(bare.split(/(?<=[.\n])/).map((x) => x.replace(/\b(you may )?(creates?|incubates?|amass)\b.*$/i, "")).join(" "))) swap("tribe-" + k, null); // the part of a sentence before "create" still counts (critic C05, cycle 012: Prowess of the Fair, "whenever another nontoken Elf ... create")
    // A land that only fetches named basic land types belongs to those colors (Panoramas, the Capenna fetch lands).
    let colors = c.colors || [];
    if (c.land && !colors.length && /search your library for/i.test(noRem)) {
      const LT = { Plains: "W", Island: "U", Swamp: "B", Mountain: "R", Forest: "G" };
      const found = [...new Set([...noRem.matchAll(/\b(Plains|Island|Swamp|Mountain|Forest)\b/g)].map((m) => LT[m[1]]))];
      if (found.length && found.length < 5) colors = COLORS.filter((x) => found.includes(x));
    }
    // Color identity is not what a card costs. A card with three or more colors of identity and fewer in its cost fit no
    // two-color deck and was never offered (Nick Fury costs {W}; Sunscape Apprentice has two off-color abilities): it now
    // fits by its cost. A colorless one fits a deck with two of its colors (Obelisk of Bant), or any deck if it has four or five.
    // A two-faced card with one cost is cast for its front: the back face's color is not a color it needs (critic C03, cycle
    // 008: Polukranos Reborn {G}{G}{G} was "splash white"; 79 cards).
    if (!c.land && c.name.includes(" // ") && c.cost && !c.cost.includes(" // ")) { const fc = COLORS.filter((x) => c.cost.includes(x)); if (fc.length && fc.length < colors.length) colors = fc; }
    let two = false;
    if (!c.land && colors.length >= 3 && COLORS.filter((x) => (c.cost || "").includes(x)).length < colors.length) {
      const front = COLORS.filter((x) => (c.cost || "").split(" // ")[0].includes(x));
      if (front.length) colors = front; else if (colors.length >= 4) colors = []; else two = true;
    }
    // Off-color costs (Alex, 19 Dec 2026): "Norman Osborn is currently counted as a mono blue card. But in order to take
    // full advantage of the card you need to be Grixis. Another example is Lingering Souls. These are less restrictive than
    // a gold card because even if you don't find black mana you can still use Lingering Souls to some extent ... They should
    // be treated as somewhere in between mono color and gold." A card is cast for the colors in its cost; a color that only
    // an ability, a flashback or kicker cost, or the other face asks for is an off color (`offc`). Mana a card makes is not
    // a cost, reminder text is not the card's, and a hybrid or Phyrexian symbol can be paid another way.
    let offc;
    if (cfg.offColor && !c.land) {
      // The front face (or first half) is what the card is cast for; the other half's cost is an off color the same way
      // (critic C04, cycle 022: Claim // Fame and Threadbind Clique were still read as gold).
      const halves = (c.cost || "").split(" // "), cost = COLORS.filter((x) => halves[0].includes(x));
      const HYB = /\{[WUBRG2]\/[WUBRGP]\}/;
      // Two-part cards whose other part is not a plain off color (Alex, 21 Dec 2026, on off-color Adventures and Omens:
      // "Those should be in there too"; the plain ones already were). A hybrid other half that the front's color can pay
      // asks for nothing more (Void Extrapolator {1}{B} // {U/B} is a black card); a hybrid front is cast for either of
      // its colors and the other half adds an off color only if neither can pay it (Fuss // Bother); a colorless front
      // with a colored Adventure is cast by any deck and the Adventure's color is its off color (My Precious).
      if (halves.length > 1 && cost.length < 3) {
        const front = cost, need = new Set();
        for (const h of halves.slice(1)) { const hc = COLORS.filter((x) => h.includes(x)); if (HYB.test(h) ? !hc.some((x) => front.includes(x)) && front.length : true) for (const x of hc) if (!front.includes(x)) need.add(x); }
        const frontHybrid = HYB.test(halves[0]);
        if (frontHybrid || halves.slice(1).some((h) => HYB.test(h)) || !front.length) {
          const off = COLORS.filter((x) => need.has(x));
          if (front.length || off.length) { colors = front; two = false; if (off.length) offc = off; }
        }
      }
      // A two-faced card you may cast as either face, with one cost on file (Shaile // Embrose, {1}{W} with a black back): the
      // other face's color is an off color (critic C05, cycle 025). Not a card that transforms: its back is never cast.
      if (!offc && halves.length === 1 && (c.name || "").includes(" // ") && cost.length && cost.length < 3 && !/transform|convert|daybound|nightbound/i.test(text) && !has("Transform", "Disturb", "Craft", "Convert", "Daybound", "Nightbound")) {
        const off = (c.colors || []).filter((x) => !cost.includes(x));
        if (off.length && off.length <= 2) { offc = off; colors = cost; two = false; }
      }
      if (!offc && cost.length && cost.length < 3 && !HYB.test(halves[0]) && !halves.slice(1).some((h) => HYB.test(h))) {
        const found = new Set();
        for (const h of halves.slice(1)) for (const x of COLORS) if (h.includes(x) && !/\{[WUBRG2]\/[WUBRGP]\}/.test(h)) found.add(x);
        for (const sy of noRem.replace(/\badds?\b[^.\n]*/gi, "").match(/\{[^}]+\}/g) || []) { const k = COLORS.filter((x) => sy.includes(x)); if (k.length === 1 && !sy.includes("P") && !sy.includes("/")) found.add(k[0]); }
        // "As long as you control a Forest" on a red card (Kird Ape, Wild Nacatl) asks for that color's lands the same way.
        const LT2 = { Plains: "W", Island: "U", Swamp: "B", Mountain: "R", Forest: "G" };
        for (const m of noRem.matchAll(/\b(?:as long as|if) you control an? (Plains|Island|Swamp|Mountain|Forest)\b/g)) found.add(LT2[m[1]]);
        const off = COLORS.filter((x) => found.has(x) && !cost.includes(x));
        if (off.length) { offc = off; colors = cost; two = false; }
      }
    }
      // ---- Mechanic sweep (cycle 024). Alex, 23 Dec 2026, on every Adventure counting as cast from exile: "that is an
      // excellent improvement to note, look for more changes like that." Six readers went through all 311 keywords and
      // card types in the pool, two to each, and said what a mechanic does by the rules that the tags did not show.
      // What is here is what both readers of a mechanic said, or one said and the rules settle, kept to what is true of
      // every card with the mechanic. `sweepLight` marks a supply that happens once, so it weighs less.
      const sweepLight = [];
      // ---- Pairing audit, cycle 024 (the half read in detail).
      // Hand attack that exiles the card is no discard for "whenever an opponent discards" (A3: Tergrid with Check for
      // Traps), though it still empties a hand: a light supply.
      if (is.has("opp-discard") && !/\bdiscards?\b/i.test(bare)) sweepLight.push("opp-discard");
      // (A1 and A2 also called the landfall need wrong on cards that only put lands onto the battlefield: Murasa Rootgrazer,
      // Cycle of Renewal. Taking it away left 23 cards with a gap and no need, which reads as always supported, so it stays
      // until a need can say "cards that ask for landfall". Backlog.)
      // A crime the opponent commits is not one this deck can supply (A1: Patrolling Peacemaker).
      if (/opponent commits a crime/i.test(bare) && !/\byou('ve| have)? commit/i.test(bare)) swap("targets-opponent", null);
      // New tag `cheat-into-play` (score panel, cycle 024: all three panelists said Blightsteel Colossus looks for "ways to put
      // a creature onto the battlefield without casting it", and no tag said it). Supply: puts a creature or permanent card
      // onto the battlefield from hand, from the top of the library or by a search, with no small cap on its mana value and
      // not only a named creature type (Elvish Piper, Sneak Attack, Natural Order, Polymorph). Asked for by creatures that
      // cost eight or more and have no cheaper way to be cast.
      { const CHEAT = /\bput (a|an|one|up to (one|two)|any number of)\b[^.\n]{0,50}\b(creature|permanent) cards?\b[^.\n]{0,60}\bfrom (your hand|among them)[^.\n]{0,40}onto the battlefield|\b(creature|permanent) cards? from your hand onto the battlefield|may put (a|an) [^.\n]{0,60}creature[^.\n]{0,40} card[^.\n]{0,60}onto the battlefield|search your library for (a|an|up to \w+) [^.\n]{0,24}(creature|permanent) cards?[^.\n]{0,50}put (it|them|that card|those cards) onto the battlefield|reveals? cards from the top of (your|their) library until (you|they) reveal (a|an) (creature|nonland permanent|permanent) card[^\n]{0,80}onto the battlefield/i;
        const m = bare.match(CHEAT);
        if (m && !/mana value [0-5X] or less|mana value (one|two|three|four|five) or less|power [0-3] or less|\bcard named\b|\blesser (mana value|power)\b|shares a creature type|total mana value/i.test(bare) && !/\b(a|an|one|two) [A-Z][a-z]+ (creature|permanent) card/.test(m[0]) && !/from (a|your|their|target player's) graveyard/i.test(m[0]) && !/\b(each other player|each opponent|target opponent) may put\b/i.test(bare)) is.add("cheat-into-play");
        if (c.creature && c.cmc >= 8 && !is.has("discounted-highcost") && !has("Evoke", "Morph", "Megamorph", "Disguise", "Suspend", "Emerge", "Prototype", "Convoke", "Delve", "Affinity", "Improvise", "Cycling", "Mutate", "Dash", "Blitz", "Madness", "Ninjutsu", "Bestow")) want("cheat-into-play"); }
      // ---- Playtest critics, cycle 024.
      // "You may cast this card from your graveyard" in the card's own text or reminder is a spell cast from the graveyard,
      // whatever the keyword is called (C01, C02, C04, C06: Scourge of Nel Toth, Gravecrawler, the Beam me up cards).
      if (/\bmay cast (this card|this creature|this spell|it) from your graveyard\b|this card is in your graveyard, it has flashback/i.test(text) || new RegExp("may cast " + selfName + " from your graveyard", "i").test(text)) {
        is.add("cast-from-graveyard"); is.add("graveyard-ability"); if (!is.has("graveyard-exile")) { is.add("graveyard-exile"); sweepLight.push("graveyard-exile"); }
        if (/return a creature you control to its owner's hand/i.test(text)) is.add("blink"); }
      // Modular moves its counters onto an artifact creature only (C01: Arcbound Lancer read supported off Food and Clues).
      if (has("Modular") && needs.includes("artifacts")) swap("artifacts", "has:artifact+creature");
      // "If a permanent you controlled left the battlefield this turn" without the keyword (C06: Vrock had a gap and no need).
      if (/\ba (nonland |nontoken )?permanent you controlled left the battlefield this turn\b/i.test(bare) && !needs.some((t) => /sac-outlet/.test(t))) want("has:card+sac-outlet|blink|artifact-tokens");
      // Scavenge puts the counters on another creature (C02: Drudge Beetle).
      if (has("Scavenge")) is.add("counter-giver");
      // Discarding as a cost is free with a madness card in hand (three auditors: Bitter Triumph).
      if (!has("Madness") && /as an additional cost to cast this spell, discard (a|one|two|X) cards?|(^|\n|, )discard (a|two|X) cards?:|\bor discard a card\b/i.test(bare)) want("has:card+madness");
      {
        const CYC = ["Cycling", "Typecycling", "Landcycling", "Basic landcycling", "Plainscycling", "Islandcycling", "Swampcycling", "Mountaincycling", "Forestcycling", "Wizardcycling", "Slivercycling"];
        const FROM_GY = ["Flashback", "Escape", "Disturb", "Jump-start", "Retrace", "Aftermath", "Harmonize", "Mayhem"];
        const give = (t, lightly) => { if (!is.has(t)) { is.add(t); if (lightly) sweepLight.push(t); } };
        // A creature taken for a turn is something to sacrifice (pairing audit, cycle 026: two auditors each on Junkyard
        // Genius and Blasting Station, "temporary steal effects so you can sacrifice their creature"). The 102 such cards
        // already ask for the outlet; now the outlet's ask finds them.
        if (/\bgain control of [^.\n]*\bcreature[^.\n]* until end of turn\b/i.test(bare)) give("sacrifice-fodder", true);
        // Supply: what the mechanic does.
        if (has("Cascade", "Discover", "Madness", "Airbend", "Cipher", "Hideaway") || /Battle \u2014 Siege/.test(ty)) give("cast-from-exile"); // the card is exiled and cast from there
        if (has(...FROM_GY)) give("cast-from-graveyard");
        if (has(...FROM_GY, "Unearth", "Embalm", "Eternalize", "Scavenge", "Renew", "Craft", "Encore")) give("graveyard-exile", true); // the card itself leaves your graveyard
        if (has(...CYC, "Channel", "Evoke", "Manifest dread", "Transmute", "Reinforce", "Bloodrush") || is.has("explore")) give("graveyard", true); // it puts itself, or a card it looks at, into your graveyard
        // A card drawn when you choose. Typecycling searches and draws nothing (critic C01), and Scryfall lists Cycling on those cards too.
        if (has("Investigate", "Connive", "Blitz") || (has("Cycling") && (!has("Typecycling") || /(^|\n|, )cycling[ \u2014{]/i.test(bare)))) give("extra-draw", true);
        if (has("Bestow", "Role token")) give("auras"); // not every Enchant card: a removal Aura goes on the opponent's creature and stays out
        if (has("Bestow")) give("heroic");
        if (has("Morph", "Megamorph", "Disguise")) give("colorless"); // cast face down it is a colorless spell and creature
        if (has("Incubate", "Fabricate")) { give("artifact-tokens"); give("artifacts"); }
        if (has("Treasure") && is.has("treasure")) give("five-color", true); // a Treasure is one mana of any color
        if (has("Station")) give("charge-counters");
        if (has("Exploit", "Devour", "Casualty", "Emerge")) give("sac-outlet");
        if (has("Dash", "Riot")) give("haste");
        if (has("Modular", "Soulshift", "Haunt", "Blitz")) give("death-trigger");
        if (has("Renown", "Ingest", "Cipher", "Infect", "Toxic")) give("saboteur"); // it pays off for combat damage to a player
        if (has("Level Up")) { give("mana-sink"); give("activated-ability"); }
        if (has("Multikicker", "Buyback", "Replicate", "Squad", "Strive")) give("mana-sink");
        if (has("Retrace")) give("lands-in-graveyard");
        if (has("Suspect")) give(/suspects? (up to one )?(other |another )?target creature|suspect it\b/i.test(noRem) && !/suspect (it|this creature)\b/i.test(noRem) ? "evasion-granting" : "menace");
        if (has("Waterbend", "Teamwork", "Harmonize")) give("taps-own");
        if (has("Clash") || is.has("explore")) give("top-manipulation", true);
        if (has("Gift") && /Gift a card/.test(text)) give("opp-draw");
        if (has("Extort", "Afflict")) give("drain");
        if (has("Battle Cry", "Reinforce")) give("buff");
        if (has("Reinforce")) give("counter-giver");
        if (has("Web-slinging", "Sneak")) give("blink"); // the cost returns your own creature to hand
        if (has("Echo") && /when (this creature|it) enters/i.test(noRem)) give("sacrifice-fodder"); // its work is done on entering, and it leaves next upkeep unless paid for
        if (/\bSaga\b/.test(ty)) { give("enters-ability"); if (!c.creature) give("graveyard-types"); } // chapter I happens as it enters; it is sacrificed after the last
        if (has("Vanishing", "Cumulative upkeep", "Fading") && !c.creature) give("graveyard-types");
        if (has("Channel") && /Artifact|Enchantment|Land/.test(ty)) give("graveyard-types");
        if (/\u2014 (Adventure|Omen)/.test(ty) || has("Prepared")) give("noncreature"); // the other half is cast as an instant or sorcery
        if (/Instant \u2014 Adventure/.test(ty)) give("flash");
        if (has("Dredge")) give("mill");
        if (has("Fight") && /\bfights?\b/i.test(noRem)) give("self-damage", true); // a fight deals damage to your own creature, which is what enrage waits for
        // Needs: what the mechanic makes a card look for.
        if (has("Convoke")) want("tokens");
        if (has("Fight") && /\bfights?\b/i.test(noRem) && !c.creature) { want("big-creatures"); want("has:creature+deathtouch"); }
        if (c.creature && has("Double strike")) want("buff"); // each point of added power is dealt twice
        if (has("Infect", "Toxic")) { want("proliferate"); if (c.creature && !has("Flying", "Menace", "Shadow", "Skulk", "Fear", "Intimidate")) want("evasion-granting"); }
        if (has("Corrupted", "Level Up", "Fading")) want("proliferate");
        // Station (Alex, 23 Dec 2026: "Yes, Station does look for Proliferate. Sorry I missed that tag when tagging the card myself").
        // A want, not what the gap rests on: his H.M.S. Bounty is "well-supported even if you just have one Whale card".
        if (has("Station")) { want("proliferate"); wants.add("proliferate"); const i = hard.indexOf("proliferate"); if (i >= 0 && hard.length > 1) hard.splice(i, 1); }
        // ---- Second reading (cycle 025). The 148 claims of the sweep that only one reader made went to two more readers
        // (data/discovery/cycle-025/); these are the ones both called true that are facts about the mechanic, not guesses
        // about play. Supplies that happen once are light.
        if (has("Surveil")) give("mill", true);
        if (has("Unearth", "Blitz")) give("haste");
        if (has("Bestow")) give("noncreature", true);
        if (/Battle — Siege/.test(ty) && /When (this Siege|[^.\n]{0,40}) enters/i.test(text)) give("enters-ability");
        if (/Saga/.test(ty) && c.creature) give("graveyard-types", true);
        if (has("Evoke")) give("sacrifice-fodder", true);
        if (has("Backup")) { give("counter-giver"); give("buff"); }
        if (has("Bolster", "Scavenge")) give("buff");
        if (has("Disturb")) { give("death-trigger", true); want("sac-outlet"); }
        if (has("Prototype")) give("colorless", true);
        if (has("Support") && /Instant|Sorcery/.test(ty)) give("heroic");
        if (has("Reconfigure", "Outlast")) give("activated-ability");
        if (has("Rally")) { give("etb"); want("blink"); }
        if (/Instant — Omen/.test(ty)) give("flash");
        if (has("Discover")) give("second-spell", true);
        if (has("Rebound")) give("second-spell", true);
        if (has("Buyback") && /Buyback—Discard/i.test(text)) give("discard");
        if (has("Buyback") && /Buyback—Sacrifice (a|two) lands?/i.test(text)) give("lands-in-graveyard");
        { const cr = /\b(?:Crew|Saddle) (\d+)/.exec(text); if (cr && +cr[1] >= 3) want("big-creatures"); }
        if (has("Hexproof") && c.creature && !/\bhexproof from\b/i.test(bare)) want("auras");
        if (has("Unearth", "Earthbend")) want("sac-outlet");
        if (has("Station")) want("big-creatures"); // it is charged by the tapped creature's power (three auditors, cycle 025: Rescue Skiff). Alex, 25 Dec 2026, on his own example: "Yes, HMS Bounty can also look for big creatures to station".
        if (has("Shadow") && c.creature) want("buff");
        if (has("Exploit")) want("sacrifice-fodder");
        if (has("Coven")) { want("buff"); want("counter-giver"); }
        if (has("Vanishing") && c.creature) want("proliferate"); // not an Aura that is meant to run out (auditor A3: Reality Acid)
        if (has("Emerge")) want("has:creature+etb");
        if (has("Void")) want("has:card+warp");
        if (has("Escape")) want("graveyard");
        if (has("Bloodthirst")) want("burn");
        if (has("Opus")) want("has:instant|sorcery+mv>=5");
        if (has("Storm")) want("second-spell");
        // ---- Pairing audit, cycle 025 (the half read in detail; each from two or three auditors).
        // Throwing a creature deals its power (Surtland Flinger): it looks for a big body.
        if (/damage equal to (the sacrificed creature's|that creature's|its) power/i.test(bare) && /\bsacrifice (a|an|another) [^.\n]{0,20}creature\b/i.test(bare)) want("big-creatures");
        // "Whenever one or more tokens you control enter" counts Treasure, Clues and Food too (Marneus Calgar).
        if (/whenever (one or more|a|another) (nontoken )?tokens? (you control )?enters?\b/i.test(bare)) want("artifact-tokens");
        // A reward for every creature that enters looks for token makers (Verdant Sun's Avatar had none).
        if (/whenever (this creature or another|another|one or more other|one or more) creatures? (you control )?enters?\b/i.test(bare) && !needs.includes("tokens")) want("tokens");
        // "Cards leave your graveyard" is met by cards that leave it, not by one that works from it and stays (Attuned Hunter with Brawn).
        if (/cards? (leave|left) your graveyard/i.test(bare) && needs.includes("graveyard-ability") && needs.includes("graveyard-exile")) swap("graveyard-ability", null);
        // ---- Playtest critics, cycle 025.
        // "When this creature enters from a graveyard" pays for reanimation, and a flicker (from exile) does nothing for it
        // (C01 and C02: Triarch Praetorian).
        if (/enters (the battlefield )?from (a|your) graveyard/i.test(bare)) { want("reanimation"); swap("blink", null); }
        // Persist or undying handed to your creatures brings them back, so their enters abilities happen again (C01 and C04: Cauldron Haze).
        if (/(gains?|have|has) (persist|undying)\b/i.test(bare) && !c.creature) want("has:creature+etb");
        // "When this Spacecraft enters", and any other permanent type named that way (C03: 18 cards).
        if (!is.has("enters-ability") && !c.creature && /\bWhen this (Spacecraft|Planet|Room|Case|Class|Saga|Shrine|Aura|Equipment|Vehicle|artifact|enchantment) enters\b/.test(bare)) is.add("enters-ability");
        // A permanent that is a Food supplies food, not only a card that makes a Food token (C01: Ice Cream Kitty).
        if (/\bFood\b/.test(ty.split("—")[1] || "")) is.add("food");
        // A reward for any creature dying, the opponent's too, looks for removal (C04: Blood Artist, Syr Konrad, Ogre Slumlord).
        if (/whenever (a|another) creature dies\b/i.test(bare) && c.creature !== undefined) want("kill");
        // "When this land enters, sacrifice it": a land in the graveyard every time (C05: the New Capenna fetch lands).
        if (c.land && /When this land enters, sacrifice it\./i.test(bare)) is.add("lands-in-graveyard");
        // Jump-start written out (C06: Alien Symbiosis).
        if (/cast this card from your graveyard by discarding a card/i.test(text)) is.add("discard");
        // Domain counts basic land types, which land search and typed dual lands add, and gold cards do not (critic C05,
        // cycle 024: Shadow Prophecy read 100% supported off multicolored cards with no basic land type).
        if (has("Domain") && needs.includes("multicolor")) swap("multicolor", "fixing");
        if (has("Evoke", "Warp", "Unearth", "Prototype") || (has("Vanishing") && c.creature)) want("blink"); // flickered, it comes back to stay, at full size, or with its counters again
        if (has("Prototype")) want("reanimation");
        if (has("Revolt", "Disappear")) want("has:card+sac-outlet|blink|artifact-tokens"); // a permanent of yours left the battlefield this turn
        if (has("Clash", "Kinship")) want("top-manipulation");
        if (has("Ninjutsu", "Sneak")) { want("evasion"); want("has:creature+etb"); } // it needs an unblocked attacker, and that attacker comes back to hand
        if (has("Echo") && /when (this creature|it) (enters|dies)/i.test(noRem)) want("sac-outlet");
        if (has("Persist")) want("counter-giver"); // a +1/+1 counter cancels the -1/-1 counter
        if (has("Undying")) want("minus-counters");
        if (has("Modular", "Soulshift", "Haunt")) want("sac-outlet");
        if (has("Mutate")) want("has:creature+not:human");
        if (has("Exert")) want("untap");
        if (has("Inspired", "Survival")) want("taps-own");
        if (has("Exalted", "Cipher")) want("evasion");
        if (has("Prowl", "Renown", "Ingest")) want("evasion-granting");
        if (has("Mentor", "Bloodthirst", "Spectacle", "Battle Cry", "Start your engines!", "Max speed") || /Battle \u2014 Siege/.test(ty)) want("attackers");
        if (has("Devour") && /Devour \d|Devour X/i.test(text)) { want("sacrifice-fodder"); want("death-trigger"); }
        if (has("Casualty", "Blight")) want("sacrifice-fodder");
        if (has("Morbid")) want("kill");
        if (has("Fateful hour")) want("pays-life");
        if (has("Multikicker", "Replicate", "Squad")) want("ramp");
        if (has("Evolve", "Training", "Harmonize")) want("big-creatures");
        if (has("Daybound", "Nightbound") || /\bno spells were cast last turn\b/i.test(noRem)) want("flash"); // it turns on a turn you cast nothing, so the mana wants somewhere to go
        // Payoff wordings that had no need (payoff mining, cycle 024).
        if (/\bwhenever (this creature|it) mutates\b/i.test(noRem)) want("mutate");
        if (/\battacks and isn't blocked\b/i.test(noRem) && c.creature) want("evasion-granting");
        if (/\b(you have|your life total is) (\d\d) or more life\b|\bif you have more life than\b/i.test(noRem)) want("lifegain");
        if (/\benchantment creatures? (you control|card|spell)|\banother enchantment creature\b/i.test(noRem)) want("has:enchantment+creature");
        // New tag `cast-from-graveyard`: spells cast from your graveyard, for "whenever you cast a spell from your graveyard"
        // and "from anywhere other than your hand" (three readers). `cast-from-exile` named only half of the second.
        if (/\b(whenever|if) you cast (a|an|one or more|your first|another) [^.\n]{0,30}spells? from (your|a) graveyard\b|\bspells? you cast from your graveyard\b|\bcast (a|one or more) spells? from anywhere other than your hand\b|\bfrom anywhere other than your hand\b/i.test(noRem)) { want("cast-from-graveyard"); if (/anywhere other than your hand/i.test(noRem)) want("cast-from-exile"); }
        if (/\b(whenever|if) one or more cards leave your graveyard\b|\bif a card left your graveyard this turn\b/i.test(noRem)) want("cast-from-graveyard");
        // "From anywhere other than your hand" is met by a spell cast from exile or from the graveyard alike, so it is one
        // need the gap rests on (C06: Iraxxa read 14% supported beside four cards cast from the graveyard). "If this spell
        // was cast from anywhere other than your hand" is about the card itself and asks for nothing (Otterball Antics).
        if (/cast (this spell|it) from anywhere other than your hand|this spell was cast from anywhere other than your hand/i.test(bare) && !/whenever you cast a spell from anywhere other than your hand/i.test(bare)) { swap("cast-from-graveyard", null); swap("cast-from-exile", null); }
        else if (/from anywhere other than your hand/i.test(bare) && needs.includes("cast-from-exile")) { swap("cast-from-graveyard", null); swap("cast-from-exile", "has:card+cast-from-exile|cast-from-graveyard"); const k = "has:card+cast-from-exile|cast-from-graveyard"; wants.delete(k); if (!hard.includes(k)) hard.push(k); }
        // New tag `big-tokens`: a creature token worth copying, for populate and "a copy of target token you control" (two readers).
        // Not a token handed to the opponent (critics C01, C03, C05: Rapid Hybridization, Beast Within, Resculpt).
        if (has("Eternalize") || bare.split(/[.\n]/).some((x) => !/\b(owners?|controllers?|opponents?|players?|they) (each )?creates?\b/i.test(x) && (x.match(/\bcreates? [^.\n]{0,40}?\b(\d+)\/(\d+) [^.\n]{0,60}creature tokens?/gi) || []).some((y) => +(y.match(/(\d+)\/\d+/) || [0, 0])[1] >= 3))) give("big-tokens");
        if (has("Populate") || /\btoken that's a copy of (target|a|another|one of|each) [^.\n]{0,20}tokens? you control\b|\bcopy of target token you control\b/i.test(noRem)) want("big-tokens");
      }
    // The colors this card makes mana of, for cards that fix.
    const fix = !roles.has("fixing") ? undefined : (fixAny ? "WUBRG" : c.land ? colors.join("") : (c.produced || []).filter((m) => "WUBRG".includes(m)).join(""));
    const pipsAll = ((c.cost || "").split(" // ")[0].match(/\{[^}]+\}/g) || []).filter((x) => /[WUBRG]/.test(x));
    const hy = pipsAll.length && pipsAll.every((x) => /^\{[WUBRG]\/[WUBRG]\}$/.test(x) && x === pipsAll[0]) && colors.length === 2 ? [pipsAll[0][1], pipsAll[0][3]] : null;
    // The same list of creature types in another order is the same need (critic C04, cycle 012: Rakish Crew asked for outlaws twice).
    { const seenT = new Set(); for (const t of needs.filter((x) => x.startsWith("tribe-") && x.includes("|"))) { const k = t.slice(6).split("|").sort().join("|"); if (seenT.has(k)) swap(t, null); else seenT.add(k); } }
    // Alex, 17 Dec 2026, on metalcraft: support is "ways of getting artifacts in your deck (whether those are actual
    // artifacts, things that make artifact tokens, or cards that can become artifacts like Inkmoth Nexus)".
    if (!is.has("artifacts") && (is.has("artifact-tokens") || /\bbecomes? an? [^.\n]{0,60}\bartifact\b/i.test(bare))) is.add("artifacts");
    const out = { ...c, colors, ...(offc ? { offc } : {}), enables: [...is].sort(), roles: [...roles].sort(), requires: needs, gapNeeds: hard.length ? hard : needs.some((t) => t !== "fixing") ? needs.filter((t) => t !== "fixing") : needs, payoffs: needs, fixAny };
    if (paperRem) out.paperRem = true;
    if (hy && hy.every((x) => colors.includes(x))) out.hybrid = hy;
    if (two) out.two = true;
    { const hv = (c.cost || "").split(" // "); if (!c.land && hv.length === 2 && /^(Instant|Sorcery)[^/]*\/\/ ?(Instant|Sorcery)/.test(ty) && !/\bAftermath\b/.test(text) && !/\{[WUBRG2]\/[WUBRGP]\}/.test(hv[1])) { const alt = COLORS.filter((x) => hv[1].includes(x)); if (alt.length && alt.length < 3 && alt.some((x) => !colors.includes(x))) out.alt = alt; } }
    if (fix !== undefined) out.fix = fix;
    if (strong.length) out.strong = strong;
    if (copies) out.copies = copies;
    // A companion's deckbuilding rule (Alex, 11 Dec 2026: "The engine does need to be aware that companions have very strict
    // deckbuilding requirements"). The rule is kept as its own words; followsCompanion reads it.
    { const cm = text.match(/Companion — ([^(\n]*)/); if (cm) out.companion = cm[1].trim(); }
    // An activated ability of the card's own (Zirda's rule): a cost and a colon outside reminder text and quotes, a
    // loyalty ability, or a keyword that is one (equip, crew, cycling). Mana abilities count. Known misses: abilities
    // a card only grants to itself in quotes.
    if (/^[^:"\n]*(\{[^}]+\}|\b(Sacrifice|Discard|Pay|Exile|Remove|Tap|Return|Reveal)\b)[^:"\n]*:/m.test(text.replace(/\([^)]*\)/g, "")) || /Planeswalker/.test(ty)
      || (c.keywords || []).some((k) => /^(Equip|Crew|Cycling|\w+cycling|Level Up|Outlast|Fortify|Reconfigure|Unearth|Ninjutsu|Scavenge|Embalm|Eternalize|Encore|Channel|Boast|Bloodrush|Transmute|Forecast|Reinforce|Transfigure|Craft|Station|Saddle|Adapt|Monstrosity|Exhaust)$/i.test(k))) out.act = true;
    if (pw) out.pairWith = "card:" + pw[1].trim().replace(/ /g, "_");
    if (changeling) out.changeling = true;
    if (makes.length) out.makes = makes;
    // How much a card supplies (cycle 009, from the pooled pairing audits: half of all "weak" verdicts were one tag's lightest
    // suppliers, "mill two, once", "one loot", "one 1/1 token"). A supplier is light when it does the thing once and small:
    // it still counts as support, and the offers bring the heavier ones first (supplyWeight).
    // A card that only rewards +1/+1 counters puts none: it asks for them and supplies none (audits, cycles 008 and 009:
    // Sigardian Paladin, Battlefront Krushok). And one that only grows itself is a light supplier for a card that wants counters.
    if (is.has("counters") && !is.has("counter-giver") && !is.has("proliferate") && !/(?<!you've |you |you have )\bputs? (a|an|one|two|three|four|five|six|x|that many|its|\d+|a number of) [^.\n]{0,24}counters?\b|\b(enters?|escapes?) with\b|battlefield[^.\n]*with [^.\n]*\+1\/\+1 counter|\b(adapt|evolve|bolster|support|mentor|outlast|monstrosity|renown|training|riot|bloodthirst|graft|modular|fabricate|amass|explore|unleash|undying|reinforce|scavenge|level up|increment|backup|mutagen|incubate|map token|double|distribute|move)\b/i.test(text)) { is.delete("counters"); out.enables = out.enables.filter((t) => t !== "counters"); }
    { const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, x: 4, that: 3 };
      const perm = !/Instant|Sorcery/.test(ty.split(" // ")[0]);
      const sents = noRem.split("\n").filter(Boolean); // one ability to a line
      // Does it again: a trigger that is not the card's own entering or dying, or an activated ability.
      const recurs = (x) => perm && ((/^\s*(?:[A-Z][A-Za-z' ]+ \u2014 )?(whenever|at the beginning|at end of|at the end of)/i.test(x) && !/^\s*whenever (this|it)\b[^,]*\b(enters|dies)|^\s*whenever you cast this/i.test(x)) || (/^[^.\n"]{0,90}: /.test(x) && !/^\s*(when|if|as)\b/i.test(x)));
      const again = has("Flashback", "Buyback", "Retrace", "Jump-start", "Rebound", "Encore", "Escape", "Unearth", "Persist", "Undying"); // it happens a second time
      const amt = (x, re) => { const m = x.match(re); if (!m) return 0; const w = m[1].toLowerCase(); return NUM[w] ?? (+w || 2); };
      const power = (test, count) => { let best = 0; for (const x of sents) if (test(x)) { const n = count(x) || 1; best = Math.max(best, recurs(x) ? n * 3 : /enters or dies|enters or attacks|enters and whenever/i.test(x) || again ? n * 2 : n); } return best; };
      const light = [];
      // Pairing audit, cycle 026 (patterns on the half read in detail).
      // A card that is a mana sink only because it draws cards is a faint one: what a mana doubler looks for is an {X}, a
      // repeatable ability or a seven-drop (six pairs, none called right: Zhur-Taa Ancient beside Ghirapur Orrery).
      if (is.has("mana-sink") && !is.has("repeatable-ability") && !(c.cmc >= 7) && !/\{X\}/.test(c.cost || "") && !has("Level Up", "Multikicker", "Buyback", "Replicate", "Squad", "Strive")) sweepLight.push("mana-sink");
      // Casualty 3 and up sacrifices a creature with power 3 or more, not a token or a creature that wants to die (Cut of the Profits).
      if (/\bcasualty [3-9]\b/i.test(text) && !c.example) { swap("sacrifice-fodder", null); swap("death-trigger", null); }
      // A blocker taken out of the way is for a deck that attacks (two auditors each on Blood Hypnotist and Nightbird's Clutches).
      if (/\btarget creatures? can't block\b|\bcreatures (your opponents control |target player controls |that player controls )?can't block\b/i.test(bare)) want("attackers");
      // What gives a creature flying or makes it unblockable looks for a big body to carry it as well as for a saboteur
      // (two auditors on Thunderhawk Gunship: "big ground creatures that would love flying").
      if (is.has("evasion-granting") && needs.includes("saboteur") && !/can't block/i.test(bare) && !c.example) want("big-creatures"); // not on Alex's own Beetle, Legacy Criminal, which he tagged without it
      // Tried and taken back in cycle 026: a soft want for a madness card on every card that draws and then discards (347
      // cards; two auditors on Dihada's Ploy). The madness card already asks for the discard, so the tie is seen from its
      // side; on the looter's side it was one more thing a just-taken card "points at" that about sixty cards in the pool
      // can answer, and the measure for that fell under its limit (77.5% to 75.0%).
      // New need, cycle 026: `creature-types`. Seven cards count the creature types among their controller's creatures (the
      // Federation cards, Valiant Changeling); they were read as wanting creatures of any kind, or a single tribe.
      if (/creature types? among (non-\w+ )?creatures you (already )?control/i.test(bare) && !c.example) { if (needs.includes("creatures")) swap("creatures", "creature-types"); else if (needs.includes("tribe-any")) swap("tribe-any", "creature-types"); else want("creature-types"); }
      // "Sacrifice an artifact or Goblin": either one meets it, so the two needs become one joined need (critic C02, cycle 026:
      // Goblin Barrage read 0% supported beside seven Goblins).
      { const m = bare.match(/\ban artifact or (?:an? )?([A-Z][a-z]+)\b/); const k = m && "tribe-" + m[1].toLowerCase();
        if (k && needs.includes("artifacts") && needs.includes(k) && !c.example) { swap(k, null); swap("artifacts", "has:artifact|" + m[1].toLowerCase()); } }
      // "Whenever you cast a Dragon creature spell from your graveyard" rewards Dragons, which the card already asks for, not
      // every spell cast from a graveyard (Rivaz of the Claw).
      if (/\byou cast an? [A-Z][a-z]+ (creature )?spells? from your graveyard\b/.test(noRem) && !/\byou cast (a|an|one or more) (creature |noncreature |permanent |instant or sorcery |instant |sorcery )?spells? from your graveyard\b/i.test(noRem) && !c.example) swap("cast-from-graveyard", null);
      // A creature that only ever puts counters on itself and is paid by its own power looks for cards that put counters on
      // it, not for other creatures that grow themselves (Krenko, Tin Street Kingpin beside Electrostatic Infantry).
      if (c.creature && needs.includes("counters") && !c.example && new RegExp("equal to (its|this creature's|" + selfName + "'s) power", "i").test(bare)
        && !/counter/i.test(bare.replace(new RegExp("counters? on (it|this creature|" + selfName + ")\\b", "gi"), ""))) swap("counters", "counter-giver");
      for (const t of sweepLight) if (is.has(t) && !light.includes(t)) light.push(t);
      const millP = is.has("mill") ? power((x) => /\bmills?\b|(put|and) (the rest|them|those cards) into your graveyard/i.test(x) && !/(opponents?|that player|defending player|each other player)\b[^.]*\bmills?\b/i.test(x), (x) => (/mills? (x|that many|cards equal|half)/i.test(x) ? 4 : /(put|and) (the rest|them|those cards) into your graveyard/i.test(x) ? 4 : amt(x, /mills? (\w+) cards?/i))) : 0;
      if (is.has("mill") && millP < 4 && !has("Dredge")) light.push("mill");
      // An outlet is heavy when you choose the card and can do it again; a single loot, a connive or a random discard is light.
      const discP = is.has("discard") ? power((x) => /\bdiscard\b|\bconnives?\b|\bBlood tokens?\b/i.test(x) && !/at random|(opponents?|that player|target player|each player) discards?/i.test(x), (x) => (/discards? your hand/i.test(x) ? 3 : amt(x, /discards? (\w+) cards?/i))) : 0;
      if (is.has("discard") && discP < 3) light.push("discard");
      const surP = power((x) => /\bsurveils? (\d|x)/i.test(x), (x) => amt(x, /surveils? (\w+)/i));
      if (is.has("graveyard") && millP < 4 && discP < 3 && surP < 3 && !has("Dredge")) light.push("graveyard");
      const tokP = is.has("tokens") ? Math.max(power((x) => /\bcreates?\b[^.]*\b(creature tokens?|cop(y|ies))|\b(amass|populate|incubate|mobilize|fabricate)\b/i.test(x), (x) => (/creates? (x|that many|a number of)/i.test(x) ? 4 : amt(x, /creates? (\w+) /i))), has("Afterlife", "Squad", "Myriad", "Mobilize", "Offspring") && /afterlife [2-9]|squad|myriad|mobilize [2-9]/i.test(text) ? 2 : 0) : 0;
      // A token that is exiled or sacrificed at the end of the turn is not a board (Rakdos Guildmage's hasty Goblin).
      const fleeting = /\bcreates?\b[^.]*\btokens?\b[^.]*\.\s*(Exile|Sacrifice) (it|them|that token|those tokens|the token|the tokens) at (the beginning of )?(the|your) (next )?end (step|of turn)/i.test(bare) && !/\bcreates?\b[^.]*\btokens?\b(?![^.]*\.\s*(Exile|Sacrifice) (it|them|that token|those tokens|the token|the tokens) at)[^.]*\./i.test(bare.replace(/\bcreates?\b[^.]*\btokens?\b[^.]*\.\s*(Exile|Sacrifice) (it|them|that token|those tokens|the token|the tokens) at[^.]*\./gi, ""));
      if (is.has("tokens") && (tokP < 2 || fleeting)) light.push("tokens");
      const thingP = power((x) => /\bcreates?\b[^.]*\b(Treasure|Food|Clue|Blood|Map|Powerstone|Gold|Junk|Lander|Shard) tokens?|\binvestigates?\b/.test(x), (x) => (/creates? (x|that many)/i.test(x) ? 4 : amt(x, /creates? (\w+) /i)));
      if (is.has("sacrifice-fodder") && tokP < 2 && !(c.creature && c.cmc <= 2)) light.push("sacrifice-fodder");
      if (is.has("counters") && !is.has("counter-giver") && !is.has("proliferate")) light.push("counters");
      // Alex's mana sinks include any card that gives card advantage or costs seven; the pairing audit (cycle 020) called half
      // of those pairs weak beside an ability to pour mana into. They stay sinks and are weighed as light ones.
      if (is.has("mana-sink") && !is.has("repeatable-ability") && !/\{X\}/.test(c.cost || "") && !/\{X\}[^:\n]*:/.test(text)) light.push("mana-sink");
      if (is.has("opp-draw") && !/\beach (player|opponent) draws\b|\bat the beginning of each player's draw step\b/i.test(bare)) light.push("opp-draw");
      if (is.has("hand-size") && !/\bno maximum hand size\b/i.test(bare)) light.push("hand-size");
      // Cycle 013 (auditor on the pairs the new tags brought: "one-shot drain raises speed once only", "scry 1 rarely sets up
      // a miracle"): a drain or a look at the top that happens once is light; one that keeps happening is not.
      if (is.has("drain") && !sents.some((x) => /loses? (\d+|X|that much|one|two|three|four|five) life|damage to (each opponent|target opponent|target player|any target|each player)/i.test(x) && recurs(x))) light.push("drain");
      if (is.has("top-manipulation")) { const topP = power((x) => /\bscry\b|\bsurveils?\b|in any order|on top of your library/i.test(x), (x) => amt(x, /(?:scry|surveils?) (\w+)/i) || 2); if (topP < 3) light.push("top-manipulation"); }
      if (typedOutlets.has(c)) light.push("sac-outlet");
      if (is.has("sac-outlet") && /Instant|Sorcery/.test(c.type.split(" // ")[0])) light.push("sac-outlet"); // one sacrifice, once (Village Rites)
      // One poison counter, once, does not make a poison deck (critics C01 and C05, cycle 016: Infectious Bite counted as the
      // support for Shriek Raptor and Blight Mamba). Infect, toxic and anything that keeps giving counters are real sources.
      if (is.has("poison") && !has("Infect", "Toxic", "Poisonous") && !sents.some((x) => /poison counter/i.test(x) && recurs(x)) && !/\b(two|three|four|five|X|\d+) poison counters\b/i.test(noRem)) light.push("poison");
      // Cycle 014: a draw that happens once is a light source of extra draws; one that keeps happening is not.
      if (is.has("extra-draw") && !sents.some((x) => /\bdraws? (a|an additional|two|three|four|X|that many|\d+) cards?\b|\bdraw cards equal\b/i.test(x) && recurs(x))) light.push("extra-draw");
      // An enters or dies ability that targets does it once; an activated ability, Equipment or a repeating trigger keeps doing it.
      if (is.has("targeted-ability") && !has("Equip", "Reconfigure", "Fortify", "Mentor") && !sents.some((x) => /\btarget\b/i.test(x) && recurs(x))) light.push("targeted-ability");
      if (vaOnce) light.push("valiant-abilities");
      // "Gives card advantage" (Alex's mana-sink rule) is read as more than replacing itself once: a cantrip is nowhere to put spare mana.
      if (sinkByCards && /\bdraw a card\b/i.test(bare) && !/\bdraws? (two|three|four|five|six|seven|X|that many|cards)\b/i.test(bare) && !/\b(whenever|at the beginning)\b[^.\n]*\bdraw a card\b/i.test(bare)) out.enables = out.enables.filter((t) => t !== "mana-sink");
      if (light.length) out.light = light; }
    // Support level: how many suppliers the deck needs before this card is supported. A number written on the card wins
    // (Alex's examples, an auditor's reading, a fix); otherwise it is read from how the text uses what it asks for.
    if (out.requires.length) {
      let lv = c.supn || 0;
      if (!lv) {
        const fetch = /\bsearch your library (and\/or graveyard )?for (a|an|up to \w+|any number of|one or more|two|three) (?!basic\b|land\b|cards?\b|Plains|Island|Swamp|Mountain|Forest)[^.\n]*\bcards?\b/i.test(bare) && out.requires.some((t) => isStructured(t) || t.startsWith("tribe-"));
        const flow = has("Prowess") || /\b(Magecraft|Landfall|Constellation|Heroic|Alliance|Valiant|Enrage)\b/.test(text)
          || /\bwhenever you (cast|gain life|draw|discard|sacrifice|cycle|scry|surveil|roll|commit a crime|play a land|activate|tap|put (a|one or more) [^.,\n]{0,30}counters?)\b/i.test(bare)
          || /\bwhenever (a|an|another|one or more) (?![^.,\n]{0,60}\b(an opponent|your opponents?|opponents) controls?)[^.,\n]{0,60}\b(enters|dies|attacks?|is put into (a|your) graveyard|leaves? the battlefield|becomes? tapped|deals? (combat )?damage)\b/i.test(bare);
        const count = /\bfor each\b[^.\n]{0,60}\b(you control|in your graveyard|you own|among)\b|\bequal to the number of\b|\bis the number of\b|\bfor each (other )?(artifact|enchantment|creature|land|[A-Z][a-z]+) you control\b/i.test(bare)
          || /\bother [^.,\n]{0,40} you control (get|have|gain)\b|\b[A-Z][a-z]+s you control (get|have|gain)\b|\baffinity for\b|\b(three|four|five|six|seven|eight|ten) or more\b/i.test(bare) || has("Affinity", "Domain", "Converge");
        const one = /\bas long as (you control|this creature is|it's|it is|[A-Z][A-Za-z' ,-]+ is) (a|an|another|equipped|enchanted)\b|\bif you control (a|an|another)\b|\bunless you control (a|an|another)\b/i.test(bare) || (/Aura|Equipment/.test(ty) && out.requires.includes("evasion"));
        lv = fetch ? 1 : flow ? 7 : count ? 5 : one ? 3 : 0;
      }
      // Threshold (Alex, 17 Dec 2026): "Galvanic Blast is always unsupported unless you happen to have three artifacts when
      // you play it. So for example Galvanic Blast should be counted as supported when you have like 9 ways of getting
      // artifacts in your deck... But that calculation is based on the metalcraft threshold being three." A card that needs
      // K of something at once is supported at three times K (a 40-card deck shows about a third of itself by the middle
      // of a game). His own number on a card wins; a reader's or an auditor's 1, 3, 5 or 7 does not, since none of them
      // had this level to choose.
      const NUM = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, ten: 10 };
      const tm = bare.match(/\b(?:you control|attacks? with|attacked with) (two|three|four|five|six|seven|eight|ten) or more\b(?! (basic |snow |nonbasic |other )?lands?\b)/i); // a count of lands is reached by playing the game, not by drafting (panel, cycle 019)
      const kk = /\bMetalcraft\b|\bCoven\b|\bStoried\b/.test(text) ? 3 : tm ? NUM[tm[1].toLowerCase()] : 0;
      if (kk && !c.supa) { lv = Math.min(15, 3 * kk); out.supk = kk; }
      else if (!c.supa && lv < 7 && (/\bThreshold\b|\bDelirium\b/.test(text) || /\b(four|five|six|seven|eight|ten) or more [^.\n]{0,24}cards? in your graveyard\b/i.test(bare))) lv = 7;
      // A creature type that appears only in a rider ("if it's a Cat, it gains first strike"; "if you control a Squirrel,
      // also create a Food") is a small extra, not a reason to draft the type: it never starts a thread (critics C04, C05
      // and C06, cycle 020; three such needs were taken off by hand in cycle 019).
      {
        for (const t of out.requires) {
          if (!t.startsWith("tribe-") || t.includes("|") || t === "tribe-any") continue;
          const x = t.slice(6).replace(/-/g, "[ -]");
          const all = (bare.match(new RegExp("\\b" + x + "s?\\b", "gi")) || []).length;
          const rid = (bare.match(new RegExp("\\bif (it's|it is|it was|that creature is|that card is|that spell is|you control|you controlled|you reveal|you revealed|you behold|it shares) (a|an|another) " + x + "\\b|\\b(if|as long as) (it's|it is) (a|an) " + x + "\\b|\\bbehold (a|an) " + x + "\\b|\\bif the sacrificed (creature|permanent) (was|is) (a|an) " + x + "\\b", "gi")) || []).length;
          if (all > 0 && rid >= all && !(c.ps - c.pu >= 2)) (out.riders ||= []).push(t);
        }
      }
      // A graveyard that has to reach a size (threshold, delirium, "seven or more cards in your graveyard") fills over a
      // game, so it is a steady flow of ways to fill it, not a handful (critic C04, cycle 019: Putrid Imp and Tidecaller
      // Mentor called fully supported by two fillers).
      if (lv) out.supn = lv;
    }
    return out;
  };
  const prepared = raw.map(prepOne);
  // Experiment 053 (all six critics, cycle 023; three of them in cycle 022): a tag that comes only from the part of a card
  // that asks for its off color is not there for a deck without that color (Tempest Hart's draw-and-discard Adventure in
  // black-green, Kheru Dreadmaw's {1}{G} sacrifice in black-red, Tracker's Instincts' blue flashback in green-white). The
  // card is read a second time with that part taken out; what it then no longer supplies is kept as its tags "without the
  // off color" (`baseEn`, `baseRoles`, `baseMakes`), which `contributes` and `profile` use for such a deck.
  if (raw.length && !raw[0].enables) for (let i = 0; i < prepared.length; i++) { const out = prepared[i]; if (!out.offc) continue;
    const b = prepOne(stripOff(raw[i], out.offc)), same = (x, y) => x.length === y.length && x.every((t) => y.includes(t));
    const en = out.enables.filter((t) => b.enables.includes(t)), ro = out.roles.filter((t) => b.roles.includes(t)), mk = (out.makes || []).filter((t) => (b.makes || []).includes(t));
    if (!same(en, out.enables)) out.baseEn = en; if (!same(ro, out.roles)) out.baseRoles = ro; if (out.makes && !same(mk, out.makes)) out.baseMakes = mk; }
  if (raw.length && !raw[0].enables && cfg.offColor && cfg.offColor.tags) for (let i = 0; i < prepared.length; i++) { const out = prepared[i]; if (!out.hybrid || out.offc || out.hybrid.length !== 2) continue;
    const plain = ((raw[i].text || "").replace(/\([^)]*\)/g, "").replace(/\badds?\b[^.\n]*/gi, ""));
    for (const x of out.hybrid) { if (!new RegExp("\\{" + x + "\\}").test(plain)) continue;
      const st = stripOff(raw[i], [x], true), b = prepOne(st), mk = (out.makes || []).filter((t) => (b.makes || []).includes(t));
      // With nothing left but keywords the card is a plain body in that deck: what the annotators recorded for the ability
      // (a removal role, the needs its gap rests on) goes with it (critic C06: Mistmeadow Witch, whose one ability costs both colors).
      const plainBody = !(st.text || "").replace(/\([^)]*\)/g, "").split("\n").some((l) => l.trim() && !/^[A-Z][a-z]+( [a-z]+)?(, [a-z]+( [a-z]+)?)*$/.test(l.trim()));
      const en = out.enables.filter((t) => b.enables.includes(t) && !(plainBody && (t === "interaction" || PARENTS[t]))), ro = out.roles.filter((t) => b.roles.includes(t) && !(plainBody && ["removal", "burn", "counterspell", "sweeper", "card-advantage", "ramp", "fixing", "wincon"].includes(t)));
      const rq = plainBody ? [] : out.requires.filter((t) => b.requires.includes(t));
      if (en.length !== out.enables.length || ro.length !== out.roles.length || rq.length !== out.requires.length) (out.hyBase ||= {})[x] = { en, roles: ro, ...(out.makes && mk.length !== out.makes.length ? { makes: mk } : {}), ...(rq.length !== out.requires.length ? { req: rq } : {}) }; } }
  // The extra copies of self-named cards are cards of their own (ids end _2, _3, ...), so the pool, the sideboard and the
  // draft log treat each copy separately. They are offered only next to another copy, never drawn on their own (buildIndex).
  if (raw.length && !raw[0].enables) for (const c of prepared.slice()) for (let n = 2; n <= (c.copies || 0); n++) prepared.push({ ...c, id: c.id + "_" + n, copyOf: c.id });
  return prepared;
}
export const GENERIC = new Set(["tribe-any", "creature-types", "creatures", "lands", "big-creatures", "card-draw", "burn", "multicolor", "ramp", "legendary", "fixing"]);
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weightedPick(r, items, weightFn) {
  let total = 0;
  const w = items.map((x) => { const v = Math.max(0, weightFn(x)); total += v; return v; });
  if (total <= 0) return null;
  let t = r() * total;
  for (let i = 0; i < items.length; i++) { t -= w[i]; if (t <= 0) return items[i]; }
  return items[items.length - 1];
}

function shuffle(r, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const pairs = [];
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([COLORS[i], COLORS[j]]);

// A hybrid card ({W/B}{W/B}{W/B}) fits a deck that has either of its colors.
// A colorless three-color mana rock (Obelisk of Bant) fits a deck that has two of its colors.
// A light supplier (one small mill, one loot, one token) is brought less often than one that keeps doing it (cycle 009).
// Tags a player would call one theme (critics, cycle 014: "almost every bundle was a sacrifice bundle (engine themes
// death-trigger, sacrifice, death-payoff, sac-outlet)"; a woven bundle whose second thread was the first one under
// another name). A new tag of a family the pool is already in is not a new thread, and a woven bundle's second thread
// comes from outside the family of its first.
const FAMILIES = [["sacrifice-fodder", "sac-outlet", "death-trigger", "death-payoff"], ["graveyard", "mill", "discard", "graveyard-ability", "reanimation", "lands-in-graveyard", "graveyard-types"],
  ["counters", "counter-giver", "proliferate"], ["spells", "noncreature", "second-spell", "flash", "modal", "x-spells"],
  ["artifacts", "artifact-tokens", "treasure", "food", "clues", "equipment", "vehicles", "charge-counters", "colorless"], ["enchantments", "auras"],
  ["extra-draw", "card-draw"], ["scry", "top-manipulation"], ["tapper", "tap-ability", "untap", "freeze"], ["drain", "burn", "speed"], ["etb", "bounce", "blink"]];
const FAMILY = Object.fromEntries(FAMILIES.flatMap((f) => f.map((t) => [t, f[0]])));
export const familyOf = (t) => FAMILY[t] || (/^has:(artifact|equipment|vehicle)\b/.test(t) ? "artifacts" : t);
// Outlets that take one creature type only (Kykar: "Sacrifice a Spirit"). They are outlets for a deck of that type and
// light ones for everything else (three auditors, cycle 014).
const typedOutlets = new WeakSet();
// How specific a link through tag t is (Alex, 10 Dec 2026: "there are a lot of noncreature spells"). A tag a few hundred
// cards supply is a real reason to put two cards together; one that a third of the pool supplies is a faint one.
export function specOf(ix, t) {
  if (GENERIC.has(t)) return 0.15;
  const sp = (ix.spec ||= {});
  if (sp[t] === undefined) { const n = unmuted(() => themeCardsAll(ix, t).reduce((k, c) => k + (!c.copyOf && contributes(c, t) ? 1 : 0), 0)); sp[t] = clamp(800 / Math.max(1, n), 0.15, 1); }
  return sp[t];
}
// Every way a card and a pool touch, as one number: what the card supplies that pool cards ask for (as much as the
// link is specific and the supply is strong) plus what it asks for that the pool supplies. Two or more is a card
// tied into the pool more than one way.
export function linkScore(c, p, cfg, ix, strict = !!(cfg.pickyLinks && cfg.pickyLinks.askSpec)) {
  const cache = strict ? (p.linkCacheS ||= new Map()) : (p.linkCache ||= new Map());
  let s = cache.get(c.id);
  if (s !== undefined) return s;
  s = 0;
  const asked = (p.asked ||= Object.keys(p.payoffs).filter((t) => !GENERIC.has(t) && !t.startsWith("devotion-")));
  // A plain tag is supplied by the cards that carry it; only the others (has:, tribe-, card:, computed ones) need the full check.
  const plain = (p.askedPlain ||= asked.map((t) => PLAIN_TAG(t)));
  for (let i = 0; i < asked.length; i++) { const t = asked[i]; if (plain[i] ? c.enables.includes(t) : contributes(c, t)) s += specOf(ix, t) * supplyWeight(c, t, cfg); }
  for (const t of c.requires) if (!GENERIC.has(t) && !t.startsWith("devotion-")) {
    const sup = supportFor(t, p);
    // Asking for something nearly every pool has (artifacts, activated abilities) is as faint a tie as supplying it
    // (experiment 030: Purple Dragon Punks, which asks for both, was on offer in one draft in ten).
    if (sup >= 1) s += (sup >= threshold(t) * 0.5 ? 1 : 0.5) * (strict ? Math.max(0.3, specOf(ix, t)) : 1);
  }
  cache.set(c.id, s);
  return s;
}
export function supplyWeight(c, t, cfg = DEFAULT_CONFIG) { return cfg.lightSupply && c.light && c.light.includes(t) ? cfg.lightSupply : 1; }
// ---- Weak cards need a reason (experiment 032) ----
// Weak: worth `at` or less to this pool (the unsupported score, plus as much of the gap as the pool supports). Lands are not judged.
export const WEAK = { at: 3, spec: 0.25 };
export function isWeak(c, p, cfg = DEFAULT_CONFIG, wk = cfg.weakNeedsReason || WEAK) { return !c.land && effValue(c, p, cfg) < wk.at + 0.5; }
// A tag that makes a tie a reason: a named type, card or exact condition, or a tag few enough cards supply. "Any
// noncreature spell" and "any creature" are not reasons (Alex, 10 Dec 2026: "there are a lot of noncreature spells").
const tieTag = (t, ix, wk) => !GENERIC.has(t) && !t.startsWith("devotion-") && (t.startsWith("tribe-") || t.startsWith("card:") || t.startsWith("has:") || specOf(ix, t) >= wk.spec);
// The card's specific tie with the pool, if it has one: it is what a pool card asks for, or the pool has what it asks for.
function poolReason(c, p, cfg, ix, wk) {
  const cache = (p["rc" + wk.spec] ||= new Map());
  let v = cache.get(c.id);
  if (v !== undefined) return v;
  const asked = (p["at" + wk.spec] ||= Object.keys(p.payoffs).filter((t) => tieTag(t, ix, wk)));
  v = null;
  for (const t of asked) if (PLAIN_TAG(t) ? c.enables.includes(t) : contributes(c, t)) { v = { t, dir: "feeds", where: "pool" }; break; }
  if (!v) for (const t of c.requires) if (tieTag(t, ix, wk) && supportFor(t, p) >= 1) { v = { t, dir: "asks", where: "pool" }; break; }
  cache.set(c.id, v);
  return v;
}
// What the card itself asks for by name: the needs its gap rests on, and any named card, type or exact condition.
const ownAsks = (c) => [...new Set([...(c.ps > c.pu ? c.gapNeeds || c.requires : []), ...c.requires.filter((t) => t.startsWith("card:") || t.startsWith("tribe-") || t.startsWith("has:"))])].filter((t) => !GENERIC.has(t));
// Does the pool hold a real source of t (not one that does it once and small)?
const heavyIn = (t, p) => ((p.heavy ||= {})[t] ??= (p.cards || []).some((x) => contributes(x, t) && !(x.light && x.light.includes(t))));
// What specifically works with this card: a bundle-mate first (the reason a player sees at once), then the pool.
export function weakReason(c, mates, p, cfg, ix, wk = cfg.weakNeedsReason || WEAK) {
  // A weak card that asks for something by name is weak because of it: its reason has to be that thing, in the bundle or
  // the pool. Another card liking its type does not mend it (critics C01, C02 and C05, cycle 016: Bride's Gown with no
  // Groom's Finery, PuPu UFO with no Town, Riverfall Mimic with no blue-red spell, each passed on an incidental tie).
  const own = ownAsks(c);
  if (own.length) {
    for (const t of own) { const m = mates.find((x) => x !== c && x.id !== c.id && contributes(x, t) && !(x.light && x.light.includes(t))); if (m) return { t, dir: "asks", where: "bundle", id: m.id, name: m.name }; }
    for (const t of own) if (t.startsWith("devotion-") ? supportFor(t, p) >= 1 : heavyIn(t, p)) return { t, dir: "asks", where: "pool" };
    return null;
  }
  for (const m of mates) {
    if (m === c || m.id === c.id) continue;
    for (const t of m.requires) if (tieTag(t, ix, wk) && contributes(c, t)) return { t, dir: "feeds", where: "bundle", id: m.id, name: m.name };
    for (const t of c.requires) if (tieTag(t, ix, wk) && contributes(m, t)) return { t, dir: "asks", where: "bundle", id: m.id, name: m.name };
  }
  return p.cards && p.cards.length ? poolReason(c, p, cfg, ix, wk) : null;
}
// A weak card with nothing that specifically works with it. Cards a seat brought (a land, the pool's first removal
// spell, the third color) are there for that seat.
export function bareWeak(c, bundle, p, cfg, ix, wk = cfg.weakNeedsReason || WEAK) {
  const sx = bundle.seats || {};
  if (c.land || (sx.land && sx.land.id === c.id) || (sx.removal && sx.removal.id === c.id) || (sx.third && sx.third.id === c.id)) return false;
  return isWeak(c, p, cfg, wk) && !weakReason(c, bundle.cards, p, cfg, ix, wk);
}
// ---- Companions (experiment 033) ----
// Does a card follow a companion's deckbuilding rule? `rule` is the companion's own sentence; `pool` matters only for the
// rules that depend on the rest of the deck (one shared card type, different names).
const COMPANION_TYPES = ["cat", "elemental", "nightmare", "dinosaur", "beast"];
const frontType = (c) => (c.type || "").split(" // ")[0];
const isPerm = (c) => !/Instant|Sorcery/.test(frontType(c));
export function sharedType(pool) {
  const n = {};
  for (const c of pool) if (!c.land && !c.companion) for (const t of ["Creature", "Artifact", "Enchantment", "Instant", "Sorcery", "Planeswalker"]) if (frontType(c).includes(t)) n[t] = (n[t] || 0) + 1;
  return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || "Creature";
}
export function followsCompanion(rule, c, pool = []) {
  if (c.companion === rule) return true;
  if (/Cat, Elemental, Nightmare, Dinosaur, or Beast/.test(rule)) return !c.creature || !!c.changeling || (c.subtypes || []).some((t) => COMPANION_TYPES.includes(t.toLowerCase()));
  if (/more than one of the same mana symbol/.test(rule)) { const sy = (c.cost || "").split(" // ")[0].match(/\{[^}]+\}/g) || []; return new Set(sy).size === sy.length; }
  if (/mana value 3 or greater/.test(rule)) return !!c.land || c.cmc >= 3;
  if (/odd mana values/.test(rule)) return !!c.land || c.cmc % 2 === 1;
  if (/even mana values/.test(rule)) return c.cmc % 2 === 0;
  if (/shares a card type/.test(rule)) return !!c.land || frontType(c).includes(sharedType(pool));
  if (/expansion symbol/.test(rule)) return c.rarity === "common";
  if (/permanent card[^.]*mana value 2 or less/.test(rule)) return !isPerm(c) || c.cmc <= 2;
  if (/permanent card[^.]*activated ability/.test(rule)) return !isPerm(c) || !!c.act || !!c.land;
  if (/different name/.test(rule)) return !c.copyOf && !pool.some((x) => x !== c && x.id !== c.id && x.name === c.name);
  return true; // twenty cards over the minimum: any card follows it
}
export const companionWords = (rule) => rule.replace(/^(Each|No|Your) /, (m) => m.toLowerCase()).replace(/ in your starting deck/, "").replace(/your starting deck contains /, "the deck holds ").replace(/\.$/, "");
// How many nonland cards of the pool follow the rule, and whether a deck that follows it can still be drafted: those
// cards plus three for every pick to come (one bundle a pick) have to reach cfg.companions.need.
export function companionFit(rule, pool) { return pool.filter((c) => !c.land && c.companion !== rule && followsCompanion(rule, c, pool)).length; }
export function companionOpen(rule, pool, picksLeft, cfg = DEFAULT_CONFIG) { return companionFit(rule, pool) + 3 * picksLeft >= ((cfg.companions && cfg.companions.need) || 24); }
// A split card whose halves are cast separately fits a deck that can cast either half (critic C03, cycle 023: Assault //
// Battery was a red card to a green deck), the way a hybrid card fits a deck with either of its colors.
// A land for a two-color deck's own colors: one that makes both of them, or any color (a dual land, Evolving Wilds, City of Brass).
export function ownLandFor(c, top, extra) { return !!(c.land && c.roles.includes("fixing") && top.length === 2 && (c.fix === "WUBRG" || top.every((x) => (c.fix || "").includes(x)) || (extra && extra.length && top.some((x) => (c.fix || "").includes(x)) && extra.some((x) => (c.fix || "").includes(x))))); }
// The colors a two-color deck's cards stand for beyond its two: the third color of a three-color card and an off color.
export const reachColors = (p) => [...new Set([...Object.keys(p.wide || {}), ...Object.keys(p.offWant || {})])];
export function fits(card, colors) { if (card.alt && card.alt.every((c) => colors.includes(c))) return true; return card.hybrid ? card.hybrid.some((c) => colors.includes(c)) : card.two ? card.colors.filter((c) => colors.includes(c)).length >= 2 : card.colors.every((c) => colors.includes(c)); }
function isRare(c) { return c.rarity === "rare" || c.rarity === "mythic"; }
function pipsOf(c, color) { return ((c.cost || "").split(" // ")[0].match(new RegExp(`\\{[^}]*${color}[^}]*\\}`, "g")) || []).length; }
// An off-plan card a two-color deck could splash: exactly one extra color, one pip of it.
export function splashColor(c, plan) {
  if (!plan || c.land || c.two || fits(c, plan)) return null; // a hybrid card the deck can cast is not a splash (it was added to the deck twice: critic C05)
  const extra = c.colors.filter((x) => !plan.includes(x));
  return extra.length === 1 && pipsOf(c, extra[0]) <= 1 ? extra[0] : null;
}
// Does this card help produce mana of `color`?
function fixesFor(c, color) {
  if (!c.roles.includes("fixing")) return false;
  // `fix` lists the colors a card makes mana of: a Signet fixes for its two colors, Evolving Wilds for all five (cycle 006;
  // before, a nonland card fixed only if it made any color, and a colorless land fixed for nothing).
  if (c.fix !== undefined) return c.fix.includes(color);
  if (c.land) return c.colors.includes(color);
  return c.fixAny ?? /any color|any one color|basic land/i.test(c.text || "");
}
// The pool's third color, when it is more than a stray card.
export function realThird(p, cfg = DEFAULT_CONFIG) {
  if (p.top.length < 2) return null;
  if (cfg.wideColors && p.wide && Object.keys(p.wide).length) return Object.keys(p.wide).sort((a, b) => p.wide[b] + p.color[b] - p.wide[a] - p.color[a])[0];
  const t = COLORS.filter((x) => !p.top.includes(x)).sort((a, b) => p.color[b] - p.color[a])[0];
  return t && p.colorN[t] >= 2 && (p.color[t] >= cfg.thirdShare * p.color[p.top[1]] || (cfg.thirdStick && p.colorN[t] >= 3)) ? t : null;
}

// ---------- pool profile ----------

export function profile(cards, cfg = DEFAULT_CONFIG, opts = {}) {
  const p = { cfg, n: cards.length, color: { W: 0, U: 0, B: 0, R: 0, G: 0 }, enablers: {}, payoffs: {}, tribe: {}, changeling: 0, demand: {}, hungry: {},
    creatures: 0, big: 0, cheap: 0, removal: 0, fixing: 0, draw: 0, burn: 0, ramp: 0, legendary: 0, topEnd: 0, sx: {}, permColor: { W: 0, U: 0, B: 0, R: 0, G: 0 }, top: [], active: [],
    curve: [0, 0, 0, 0, 0, 0, 0], planCreatures: 0, planRares: 0, themes: new Set(), cards, colorN: { W: 0, U: 0, B: 0, R: 0, G: 0 } };
  // Experiment 053: a deck card whose off color the deck lacks supplies only what it has without that part. The deck's
  // two colors are worked out first, the same way as below.
  let lacking = null;
  if (cfg.offColor && cfg.offColor.tags && cards.some((c) => (c.offc && hasBase(c)) || c.hyBase)) {
    const col = { W: 0, U: 0, B: 0, R: 0, G: 0 };
    for (const c of cards) { if (!c.two) for (const x of c.colors) col[x] += c.land ? 0.5 : c.pu; if (c.offc) for (const x of c.offc) col[x] += c.pu * cfg.offColor.pull; }
    const top = COLORS.slice().sort((a, b) => col[b] - col[a]).filter((x) => col[x] > 0).slice(0, 2);
    const wide = {}; for (const c of cards) if (!c.land && c.colors.length >= 3 && top.length === 2) for (const x of c.colors) if (!top.includes(x)) wide[x] = 1;
    lacking = (c) => (c.offc && hasBase(c) ? (lacksOff(c, top, wide) ? baseOf(c) : null) : c.hyBase ? (hyLack(c, top, wide) ? hyBaseOf(c, hyLack(c, top, wide)) : null) : null);
  }
  // Alex, 23 Dec 2026: the colors that count are those "currently represented in the maindeck. This includes off colors but
  // not always hybrids. So like if I have Kitchen Finks and the rest of my cards are red and green, my deck isn't currently
  // going to care much about producing white mana." The deck's two colors are found first without its hybrid cards; a
  // hybrid card that one of those two casts then counts for the colors it shares with them and no other.
  let hyOwn = null;
  if (cfg.hybridOwn && cards.some((c) => c.hybrid && !c.land)) {
    const col0 = { W: 0, U: 0, B: 0, R: 0, G: 0 };
    for (const c of cards) if (!c.hybrid && !c.two) for (const x of c.colors) col0[x] += c.land ? 0.5 : c.pu;
    const top0 = COLORS.slice().sort((a, b) => col0[b] - col0[a]).filter((x) => col0[x] > 0).slice(0, 2);
    hyOwn = (c) => { if (!c.hybrid || c.land || !c.hybrid.some((x) => top0.includes(x))) return null; const own = c.colors.filter((x) => top0.includes(x)); return own.length < c.colors.length ? own : null; };
  }
  for (const c0 of cards) {
    const c = (lacking && lacking(c0)) || c0;
    if (!c.two) for (const col of (hyOwn && hyOwn(c)) || c.colors) { p.color[col] += c.land ? 0.5 : c.pu; if (!c.land) p.colorN[col]++; }
    if (c.offc && cfg.offColor) for (const col of c.offc) p.color[col] += c.pu * cfg.offColor.pull;
    for (const t of c.enables) p.enablers[t] = (p.enablers[t] || 0) + 1;
    for (const t of new Set([...c.payoffs, ...c.requires])) p.payoffs[t] = (p.payoffs[t] || 0) + 1;
    for (const k of new Set([...c.subtypes.map((s) => s.toLowerCase()), ...(c.makes || [])])) p.tribe[k] = (p.tribe[k] || 0) + 1;
    if (c.changeling && c.creature) p.changeling++; // a changeling instant is no Sliver "you control" (critic C03, cycle 015)
    if (c.creature) { p.creatures++; if (+c.pt[0] >= 4) p.big++; if (c.cmc <= 2) p.cheap++; }
    if (c.roles.includes("removal") && !c.paperRem) p.removal++;
    if (c.roles.includes("fixing")) p.fixing++;
    if (c.roles.includes("card-advantage")) p.draw++;
    if (c.roles.includes("burn")) p.burn++;
    if (c.roles.includes("ramp")) p.ramp++;
    if (!c.land && c.cmc >= DEFAULT_CONFIG.topEndMv) p.topEnd++;
    if (/Legendary/.test(c.type)) p.legendary++;
    if (isPermanent(c)) for (const col of c.colors) p.permColor[col]++;
  }
  const ranked = COLORS.slice().sort((a, b) => p.color[b] - p.color[a]);
  p.top = ranked.filter((c) => p.color[c] > 0).slice(0, 2);
  const best = p.color[ranked[0]] || 1;
  p.active = ranked.filter((c) => p.color[c] >= best * 0.3 && p.color[c] > 0);
  p.wide = {}; p.wideBy = {};
  // Experiment 057 (Alex, 23 Dec 2026, on Lingering Souls in a green-white deck: "the engine can read 'hey, I should give them
  // the ability to pay the off color cost'"): the off colors of the deck's cards that are not one of its two.
  p.offWant = {}; p.offBy = {};
  if (cfg.offColor && cfg.offColor.fix && p.top.length === 2) for (const c of cards) if (!c.land && c.offc) for (const x of c.offc) if (!p.top.includes(x)) { p.offWant[x] = (p.offWant[x] || 0) + c.pu; (p.offBy[x] ||= []).push(c.name); }
  for (const c of cards) if (!c.land && c.colors.length >= 3 && p.top.length === 2) for (const x of c.colors) if (!p.top.includes(x)) { p.wide[x] = (p.wide[x] || 0) + c.pu; (p.wideBy[x] ||= []).push(c.name); }
  // Experiment 059 (Alex, site note of 24 Dec 2026, a red-white deck that kept Deathleaper, Terror Weapon while its other green
  // cards went to the sideboard: "the draft should recognize, having kept Deathleaper in my pool across all these picks, that I
  // do want it to be in my deck and I should be offered either the means to splash it or the opportunity to select more green
  // cards ... the drafter could be less decisive about locking me into only my two colors if I have a third, fourth, or fifth
  // color also in my main deck"). A card outside the two colors that stays in the main deck of a drafter who has benched other
  // cards is kept on purpose: its color counts as one the deck holds (the third-color seat, and a way to make that mana).
  // With nothing benched a single stray card still says nothing, and the older rule (two cards and enough weight) decides.
  p.held = {}; p.heldBy = {};
  if (cfg.heldColors && opts.curated && p.top.length === 2) for (const c of cards) if (!c.land && c.colors.length < 3 && !fits(c, p.top)) {
    const out = c.colors.filter((x) => !p.top.includes(x)), w = c.pu / (c.alt ? out.length : 1);   // a hybrid card outside both colors needs only one of its two
    for (const x of out) { p.held[x] = (p.held[x] || 0) + w; (p.heldBy[x] ||= []).push(c.name); p.wide[x] = (p.wide[x] || 0) + w;
      if (cfg.offColor && cfg.offColor.fix) { p.offWant[x] = (p.offWant[x] || 0) + w; (p.offBy[x] ||= []).push(c.name); } }
  }
  for (const c of cards) {
    if (c.land || p.top.length < 2 || !fits(c, p.top)) continue;
    p.curve[clamp(Math.round(c.cmc), 1, 6)]++;
    if (c.creature) p.planCreatures++;
    if (isRare(c)) p.planRares++;
  }
  for (const t of new Set([...Object.keys(p.enablers), ...Object.keys(p.payoffs)])) {
    if (GENERIC.has(t)) continue;
    if ((p.payoffs[t] || 0) >= 1 && (p.enablers[t] || 0) >= 1) p.themes.add(t);
    else if ((p.payoffs[t] || 0) >= 2 || ((p.enablers[t] || 0) >= 3 && !isBroad(t, cfg))) p.themes.add(t);
  }
  for (const c of cards) {
    if (c.ps <= c.pu) continue;
    for (const t of c.gapNeeds || c.requires) if (supportFor(t, p) < threshold(t, DEFAULT_CONFIG, c)) p.demand[t] = (p.demand[t] || 0) + (c.ps - c.pu);
  }
  return p;
}

function isPermanent(c) { return !c.land && !/Instant|Sorcery/.test(c.type.split(" // ")[0]); }

// How many suppliers in the pool make a need fully met. Alex, 16 Dec 2026: "it's important to more meticulously define
// what 'supported' means. Some cards are supported if you just have one copy of a card you need. For example, HMS Bounty,
// Unlikely Timeship is well-supported even if you just have one Whale card because it's a tutor... for a card like Kor
// Duelist, I would say it's 'supported' if you have like three Equipment in your deck because you only need one Equipment
// at the same time as it. But a card like a Prowess creature might need like seven noncreature spells at least."
// With `supportLevels` on, the number is the card's own (`supn`, from prepareCards or written on the card by Alex, an
// auditor or a fix): 1 fetch, 3 one at a time, 5 several, 7 a steady flow.
let SUPPORT_LEVELS = null;
export function threshold(t, cfg = DEFAULT_CONFIG, card = null, force = false) {
  if (force || (SUPPORT_LEVELS ?? cfg.supportLevels)) {
    if (t.startsWith("card:")) return 1;
    if (t.startsWith("devotion-")) return 7;
    const n = card && card.supn, table = cfg.supportThreshold[t];
    if (n) {
      // A card that fetches what it needs is met by one copy of that thing; anything else it asks for keeps its count.
      if (n === 1) return isStructured(t) || t.startsWith("tribe-") ? 1 : table ?? cfg.supportThreshold.default;
      // Things every deck has some of keep their own counts (creatures 12, instants and sorceries 6): a card that wants a
      // flow of them wants at least seven, one that only needs one of them at a time is met at its own number.
      if (table) return n >= 7 ? Math.max(n, t === "noncreature" ? 7 : table) : n >= 5 ? Math.max(table, t === "noncreature" ? 7 : table) : Math.min(table, n);
      return n;
    }
    if (isStructured(t)) return 3;   // a joined need nobody has classed: one at a time, not "one in the pool is enough"
  }
  if (isStructured(t)) return 1;
  if (t.startsWith("tribe-")) return 4;
  if (t.startsWith("devotion-")) return 7;
  return cfg.supportThreshold[t] ?? cfg.supportThreshold.default;
}

function supportFor(t, p) {
  if (isStructured(t)) return (p.sx[t] ??= p.cards.filter((c) => contributes(c, t)).length);
  if (t === "devotion-any") return Math.max(0, ...Object.values(p.permColor));   // cycle 026: devotion to whichever color the deck is heaviest in (Nykthos, Shrine to Nyx)
  if (t.startsWith("devotion-")) return p.permColor[t.slice(9)] || 0;
  if (t.startsWith("tribe-")) {
    // "Creatures of one type": the most creatures (and makers of creature tokens) the pool has of any single creature type.
    if (t === "tribe-cleric|rogue|warrior|wizard") {
      const ks = ["cleric", "rogue", "warrior", "wizard"], filled = ks.filter((k) => p.tribe[k] > 0).length, have = Math.min(4, filled + (p.changeling || 0));
      return have >= 4 ? 4 + ks.reduce((n, k) => n + (p.tribe[k] || 0), 0) : Math.min(have, 3);
    }
    if (t === "tribe-any") return Math.max(0, ...Object.entries(p.tribe).filter(([k]) => !CREATURE_TYPES.size || CREATURE_TYPES.has(k)).map(([, v]) => v)) + (p.changeling || 0);
    return Math.max(0, ...t.slice(6).split("|").map((k) => p.tribe[k] || 0)) + (t.slice(6).split("|").some((k) => !NOT_TRIBES.has(k)) ? p.changeling || 0 : 0);
  }
  switch (t) {
    // Cycle 026: the number of different creature types among the deck's creatures (the Federation cards; Sarek draws "a card
    // for every five creature types among non-Borg creatures you control").
    case "creature-types": return Object.entries(p.tribe).filter(([k, v]) => v > 0 && k !== "borg" && (!CREATURE_TYPES.size || CREATURE_TYPES.has(k))).length;
    case "multicolor": return p.active.length;
    case "creatures": return p.creatures;
    case "big-creatures": return p.big;
    case "card-draw": return p.draw;
    case "burn": return p.burn;
    case "lands": return 99;
    case "landfall": return 2 + (p.enablers.landfall || 0); // every deck makes land drops
    case "ramp": return p.ramp;
    case "legendary": return p.legendary;
    // Needs that `contributes` answers from a card's roles were counted from its tag list here, where no card has them, so a
    // card whose gap rests on evasion read "supported 0%" beside four fliers (critic C02, cycle 020: Mask of Memory).
    case "evasion": case "removal": case "counterspell": case "sweeper": case "combat-trick": case "recursion": case "tutor": case "fixing":
      return p.enablers[t] || (p.cards ? (p.sx[t] ??= p.cards.filter((c) => contributes(c, t)).length) : 0);
    default: return p.enablers[t] || 0;
  }
}

const NOT_PLAIN = new Set(["multicolor", "creatures", "big-creatures", "card-draw", "burn", "lands", "ramp", "legendary", "removal", "counterspell", "sweeper", "combat-trick", "recursion", "tutor", "fixing"]);
// True for a tag that `contributes` answers from the card's own tag list and nothing else.
const PLAIN_TAG = (t) => !NOT_PLAIN.has(t) && !/^(card:|has:|devotion-|tribe-)/.test(t);
// Does card c help satisfy requirement t?
export function contributes(c, t) {
  if (MUTED) { const b = MUTED.get(c.id); if (b) c = b; }
  if (t.startsWith("card:")) return nameKey(c) === t.slice(5);
  if (t.startsWith("has:")) return matchHas(c, t);
  if (t === "devotion-any") return isPermanent(c) && c.colors.length > 0;
  if (t.startsWith("devotion-")) return isPermanent(c) && c.colors.includes(t.slice(9));
  if (t.startsWith("tribe-")) {
    if (t === "tribe-any") return c.creature;
    const want = t.slice(6).split("|");
    // A Kindred instant is not a Kithkin for "other Kithkin creatures" (pairing audit, cycle 006). Arcane and the like are spell types and stay.
    if (!c.creature && /Kindred|Tribal/.test(c.type) && !(c.makes || []).some((k) => want.includes(k))) return false;
    return (c.changeling && want.some((k) => !NOT_TRIBES.has(k) && (!CREATURE_TYPES.size || CREATURE_TYPES.has(k)))) || c.subtypes.some((s) => want.includes(s.toLowerCase())) || (c.makes || []).some((k) => want.includes(k));
  }
  switch (t) {
    case "creature-types": return !!c.creature && (c.subtypes || []).filter((x) => x !== "Borg").length >= 2;   // a creature of two or more types brings the count up fastest
    case "multicolor": return c.roles.includes("fixing") || c.colors.length >= 2;
    case "creatures": return c.creature;
    case "big-creatures": return c.creature && +c.pt[0] >= 4;
    case "card-draw": return c.roles.includes("card-advantage");
    case "burn": return c.roles.includes("burn");
    case "lands": return true;
    case "ramp": return c.roles.includes("ramp");
    case "legendary": return /Legendary/.test(c.type);
    case "evasion": return !!c.creature && c.roles.includes("evasion");
    case "removal": case "counterspell": case "sweeper": case "combat-trick": case "recursion": case "tutor": case "fixing": return c.roles.includes(t);
    default: return c.enables.includes(t);
  }
}

// Is this theme already part of the pool: a payoff or demand for it, or at least half the support it needs?
export function liveTheme(t, p) {
  return p.themes.has(t) || (p.demand[t] || 0) > 0 || (p.payoffs[t] || 0) >= 1 || supportFor(t, p) >= threshold(t) * 0.5;
}

export function supportFraction(card, p) {
  if (card.ps <= card.pu || card.requires.length === 0) return 1;
  let needs = card.gapNeeds || card.requires; // the needs its supported score rests on (wants are left out)
  // A hybrid card in a deck that lacks the color of one of its abilities: what that ability asks for cannot be met there
  // (critics C02 and C06, cycle 024: Golgari Guildmage read "supported 100%" in red-green for a sacrifice that costs black).
  if (card.hyBase && p.top && p.top.length === 2) { const x = hyLack(card, p.top, p.wide); if (x && card.hyBase[x].req) { needs = needs.filter((t) => card.hyBase[x].req.includes(t)); if (!needs.length) return 0; } }
  let s = 0;
  // Experiment 061 (critic C02, cycle 025: "Other Wolves and Werewolves you control get +1/+1" read 20% supported with no
  // other one in the pool; Valentina Allegra de Fontaine counted herself as a Villain): what a card looks for is other cards.
  const own = selfSupply(card, p);
  // A gap that rests on mill, on a card that also asks for discard, is met by either: both fill the graveyard (critic C01,
  // cycle 022: Timeline Culler read 0% beside nine discard outlets; 118 cards).
  const others = (t) => { const tot = supportFor(t, p); return own === NONE ? tot : tot - Math.min(own(t), tot); };
  for (const t of needs) s += Math.min(1, Math.max(others(t) / threshold(t, DEFAULT_CONFIG, card), t === "mill" && card.requires.includes("discard") ? others("discard") / threshold("discard", DEFAULT_CONFIG, card) : 0));
  return s / needs.length;
}
// What the card itself adds to the count of a tag in a deck that holds it (experiment 061). Devotion counts the card's own
// mana symbols by the rules, and "multicolor" counts the deck's colors, so those two are left whole.
const SELF_P = new WeakMap(), NONE = () => 0;
function selfSupply(card, p) {
  const cfg = p.cfg || DEFAULT_CONFIG;
  if (!cfg.otherSupport || !p.cards) return NONE;
  if (!(p.idSet ||= new Set(p.cards.map((c) => c.id))).has(card.id)) return NONE;
  const muted = MUTED && MUTED.has(card.id);
  let sp = muted ? null : SELF_P.get(card);
  if (!sp) { sp = profile([card], cfg); if (!muted) SELF_P.set(card, sp); }
  return (t) => (t.startsWith("devotion-") || t === "multicolor" ? 0 : supportFor(t, sp));
}

// How far a pool meets what a card's gap rests on, counted at the card's own support level whatever the setting says
// (the simulator's measure of Alex's definition of "supported", the same bar for both sides of an A/B).
export function supportAtOwnLevel(card, p) {
  const needs = card.gapNeeds || card.requires;
  if (card.ps <= card.pu || !needs.length) return null;
  let s = 0;
  const own = selfSupply(card, p);
  for (const t of needs) { const tot = supportFor(t, p); s += Math.min(1, (tot - Math.min(own(t), tot)) / threshold(t, DEFAULT_CONFIG, card, true)); }
  return s / needs.length;
}

// Value of a card in a pool: raw score, plus its synergy gap as far as the pool supports it,
// plus what ramp adds to an expensive card (read from mana value, not from a tag).
// The share of a card's off colors the deck has (1 when the card has none, or before the deck has settled on two colors).
export function offHave(card, p) {
  if (!card.offc || !p.top || p.top.length < 2) return 1;
  return card.offc.filter((x) => p.top.includes(x) || (p.wide && p.wide[x])).length / card.offc.length;
}
export function effValue(card, p, cfg = DEFAULT_CONFIG) {
  // An off-color card's supported score rests on the off color too: without it the gap does not count (critic C05, cycle
  // 022: Desperate Ravings read "supported 100%" in a deck that could not pay its blue flashback).
  // Alex, 21 Dec 2026: "we don't need a third score for off-color cards, I think maybe the engine can just treat them
  // similarly to how they treat hybrid cards". A hybrid card is taken at its score and weighed for how many decks it fits,
  // so with `gap: false` and `value: 1` (experiment 051) an off-color card is too: what is left is where it fits and how
  // often it is drawn.
  const have = card.offc && cfg.offColor && cfg.offColor.gap !== false ? offHave(card, p) : 1;
  let v = card.pu + (card.ps - card.pu) * supportFraction(card, p) * have;
  if (have < 1) v *= cfg.offColor.value + (1 - cfg.offColor.value) * have;
  if (!card.land && card.cmc >= cfg.topEndMv && !card.requires.includes("ramp")) v += cfg.rampTopEnd * Math.min(1, p.ramp / 3);
  return v;
}

// Synergy rule: a card that needs support must find it in the pool or in its own bundle.
// --- Alex's two offer principles (3 Dec 2026), as things that can be counted ---
// Threads: the specific things the pool's build-arounds ask for. An offer should let you keep pulling a thread you started
// (Multiclass Baldric: more of the party; Bellowing Tanglewurm: green creatures).
let LIGHT_GAP = null;
let NO_THREAD = null; // experiment 045: tags named in `broadExtra` start no thread
const isLight = (c) => !!LIGHT_GAP && c.ps > c.pu && c.ps - c.pu < LIGHT_GAP.gap && c.pu >= LIGHT_GAP.pu;
export function threads(pool, withCopies = false, tribal = true) {
  const s = new Set();
  // A light gap on a card that is good enough alone is a preference, not a build-around: it joins a thread another card
  // started and starts none itself (experiment 035).
  for (const c of pool) if (c.ps > c.pu && !isLight(c)) for (const t of c.gapNeeds || c.requires) if (!GENERIC.has(t) && !(NO_THREAD && NO_THREAD.has(t))) s.add(t);
  // A card that asks for a tribe starts a thread even when its scores are equal: "I just took a Dragon synergy card".
  if (tribal) for (const c of pool) for (const t of c.requires) if (((t.startsWith("tribe-") && t !== "tribe-any") || isTypeWant(t)) && !(c.riders && c.riders.includes(t))) s.add(t);
  // A self-named card is a thread until the pool holds all the copies it wants (the engine follows these; the guardrail
  // measure leaves them out, because a copy the player passed on cannot be offered again).
  if (withCopies) for (const c of pool) if (c.copies && pool.filter((x) => x.name === c.name).length < c.copies) s.add("card:" + nameKey(c));
  return s;
}
// How much of the pool is in a thread: the cards that ask for it (more for a real gap) and the cards that feed it.
export function threadStrength(pool, t) {
  let s = 0, member = false;
  // A creature type: the first card of the type the pool holds is the "second card that joins" (critic C01, cycle 008:
  // Hollowhenge Overlord and a Wolf by pick 2, then no Wolf in ten offers for a quarter of drafts). It counts 1.5, so a card
  // that names a type and one creature of the type together earn the theme seat.
  const typed = (t.startsWith("tribe-") && t !== "tribe-any") || isTypeWant(t);
  for (const c of pool) {
    if (c.requires.includes(t)) s += c.ps > c.pu && !isLight(c) && (c.gapNeeds || c.requires).includes(t) ? 1 + (c.ps - c.pu) : 1;
    else if (contributes(c, t)) { s += typed && !member ? 1.5 : 0.5; member = true; }
  }
  return s;
}
// The threads that have earned a theme seat (all of them when threadMin is 0). A set of copies always has.
export function seatThreads(pool, cfg = DEFAULT_CONFIG, withCopies = false) {
  const th = [...threads(pool, withCopies, cfg.tribalThreads)];
  return new Set(cfg.threadMin ? th.filter((t) => t.startsWith("card:") || threadStrength(pool, t) >= cfg.threadMin) : th);
}
// Experiment 050: a second copy of a card, for the cards that reward two of one name. It carries the is-tag `duplicate`,
// which only such copies have, so a need like has:instant|sorcery+duplicate counts the copies in a deck.
export function duplicateOf(card, n = 2) {
  const base = card.copyOf && card.dup ? card.dup : card;
  return { ...base, id: base.id + "_" + n, copyOf: base.id, dup: base, enables: [...new Set([...base.enables, "duplicate"])].sort() };
}
// A card from its id in a draft log: a "_2" at the end of an unknown id is a second copy of the card before it.
export function cardFromId(byId, id) {
  if (byId.has(id)) return byId.get(id);
  const m = /^(.*)_(\d+)$/.exec(id || ""), base = m && byId.get(m[1]);
  return base ? duplicateOf(base, +m[2]) : undefined;
}
const dupNeed = (c) => mustHave(c).find((t) => t.includes("+duplicate")) || c.requires.find((t) => t.includes("+duplicate"));
const dupBase = (need) => need.replace("+duplicate", "");
// The deck's themes a bundle is all of, as a player sees it: all three cards ask for, or supply, something in one family
// of the deck's threads (critics C01, C02, C04 and C06, cycle 022: by one exact tag the check missed bundles that were
// all sacrifice under four names, and all graveyard under three). Token makers count with the sacrifice family here, as
// its fodder. Broad tags are left out: three cards that all happen to attack well are not a bundle about one theme.
const wholeFam = (t) => (t === "tokens" ? "sacrifice-fodder" : familyOf(t));
export function wholeFamilies(cards, deck, cfg = DEFAULT_CONFIG) {
  const fams = [...new Set([...seatThreads(deck, cfg, true)].filter((t) => !t.startsWith("card:") && !isBroad(t, cfg)).map(wholeFam))];
  return fams.filter((f) => cards.every((c) => c.requires.some((t) => wholeFam(t) === f) || c.enables.some((t) => !isBroad(t, cfg) && wholeFam(t) === f) || (f.startsWith("tribe-") && contributes(c, f))));
}
let MAIN_TIE = null; // experiment 048, set from the config when an offer is dealt
// The deck's key card: the widest gap between alone and supported, then the highest supported score. Its gap's needs.
export function keyThreads(pool) {
  let key = null;
  // The highest supported score among the build-arounds, then the widest gap (critic C02, cycle 022: by the widest gap
  // alone a common that goes 2 to 5 outranked the deck's real payoffs and flipped a sixteen-card theme).
  for (const c of pool) if (!c.land && c.ps - c.pu >= 2 && (!key || c.ps > key.ps || (c.ps === key.ps && c.ps - c.pu > key.ps - key.pu))) key = c;
  return key ? new Set((key.gapNeeds || key.requires).filter((t) => !GENERIC.has(t))) : new Set();
}
export function mainThread(pool) {
  let best = null, bs = 0;
  const all = [...threads(pool)].map((t) => [t, threadStrength(pool, t)]);
  for (const [t, v] of all) if (v > bs) { bs = v; best = t; }
  if (MAIN_TIE && best) { const key = keyThreads(pool), close = all.filter(([t, v]) => v >= bs * (1 - MAIN_TIE.within) && key.has(t)).sort((x, y) => y[1] - x[1]); if (close.length) best = close[0][0]; }
  return bs >= 3 ? best : null; // "established": more than one card's worth
}
// A bundle continues a thread when most of it (two of three cards) feeds it or asks for it; one more copy is enough for a self-named card.
export function continuesThread(cards, t) { return cards.filter((c) => contributes(c, t) || c.requires.includes(t)).length >= (t.startsWith("card:") ? 1 : 2); }
// What a card must not be offered without: its partner, another copy of itself, or (for a build-around) what its gap rests on.
export function mustHave(c) {
  if (c.pairWith) return [c.pairWith];
  if (c.copies) return c.requires.filter((t) => t.startsWith("card:"));
  const gap = c.ps > c.pu && !isLight(c) ? (c.gapNeeds || c.requires).filter((t) => !GENERIC.has(t)) : [];
  // A card a reader says is clearly worse without something is treated the same, whatever its scores say.
  return USE_STRONG && c.strong ? [...new Set([...gap, ...c.strong.filter((t) => !GENERIC.has(t) && !t.startsWith("devotion-"))])] : gap;
}
let USE_STRONG = false;
// Cards the pool has nothing for yet. `alone` are the ones whose bundle has nothing for them either
// (Perimeter Enforcer without another Detective): cards nobody wants to take.
export function lonelyNeedy(cards, pp) {
  const fresh = cards.filter((c) => mustNow(c).length && mustNow(c).every((t) => supportFor(t, pp) === 0));
  return { fresh, alone: fresh.filter((c) => !cards.some((m) => m !== c && mustNow(c).some((t) => contributes(m, t)))) };
}
// The needs that decide whether a card is alone. A card that asks for a creature type, a named card or an exact property
// is alone until one of those is met: spells in the pool do not make a Shrine payoff worth taking (critic C01, cycle 004).
const isSpecific = (t) => t.startsWith("tribe-") || t.startsWith("card:") || t.startsWith("has:");
function mustNow(c) {
  const m = mustHave(c);
  if (!SPECIFIC_FIRST) return m;
  const sp = m.filter(isSpecific);
  return sp.length ? sp : m;
}
let SPECIFIC_FIRST = false;
// What a card makes the player look for: needs and wants that nothing else in the pool supplies yet.
export function lookingFor(c, pool) {
  return c.requires.filter((t) => !GENERIC.has(t) && !t.startsWith("devotion-") && !pool.some((x) => x !== c && contributes(x, t)));
}
export function supplies(c, t) { return contributes(c, t); }
export function needyUnsupported(cards, pool, cfg = DEFAULT_CONFIG, pp = profile(pool)) {
  return cards.filter((c) => c.ps - c.pu >= cfg.needyGap && supportFraction(c, pp) < 0.5
    && !cards.some((m) => m !== c && c.requires.some((t) => contributes(m, t))));
}

// ---------- draft state ----------

// recent: optional Set of card ids this player saw in their last few drafts (browser storage on the site).
export function createDraft(cards, seed, config = {}, recent = new Set()) {
  if (cards.length && !cards[0].enables) cards = prepareCards(cards);
  const cfg = { ...DEFAULT_CONFIG, ...config };
  return { cards, cfg, seed, r: rng(seed), pick: 0, pool: [], bench: new Set(), seen: new Set(), recent, offers: [], history: [] };
}

// The cards the drafter is building with: the pool without what they moved to the sideboard (Alex, 18 Dec 2026: "picks
// being based on what's in the mainboard"). `state.bench` is a set of card ids the site fills before it asks for an offer;
// the offer then reads colors, threads, needs, curve and counts from the main deck only. Everything drafted still counts
// as seen, so a benched card is never offered again. With nothing benched this is the pool itself and offers are unchanged.
export function mainDeck(state) { return state.bench && state.bench.size ? state.pool.filter((c) => !state.bench.has(c.id)) : state.pool; }
const deckOf = (state) => state.main || state.pool;

export function pickBundle(state, index) {
  const offer = state.offers[state.offers.length - 1];
  const bundle = offer.bundles[index];
  state.pool.push(...bundle.cards);
  state.main = null;
  state.history.push({ pick: state.pick, offer, chosen: index });
  state.pick++;
  return bundle;
}

export function isDone(state) { return state.pick >= state.cfg.picks; }

// ---------- sampling weights ----------

function needWeight(c, p, pick, cfg) {
  if (p.n === 0) return 1;
  const nb = cfg.needBoost;
  let b = 0;
  if (c.roles.includes("fixing") && p.active.length >= 3) b += nb.fixing * (p.active.length - 2);
  // Fed before asked again (experiment 019; critics C02, C04 and C05, cycle 008: "the graveyard theme is built from payoffs,
  // not enablers", 40 offered cards that wanted mill and 4 that milled). A need the pool asks for more often than it feeds is
  // hungry: a card that feeds it gets more, and a card that only asks for it again gets nothing for sharing the need.
  const hungry = cfg.hungryFirst ? (t) => (p.hungry[t] ??= (p.payoffs[t] || 0) >= 1 && supportFor(t, p) < (p.payoffs[t] || 0)) : () => false;
  // Experiment 029: with pickyLinks, feeding a need counts for as much as the link is specific (a noncreature spell
  // for a card that wants noncreature spells is a faint reason; a sacrifice outlet for a card that wants one is a real one).
  const pk = cfg.pickyLinks && p.ix ? cfg.pickyLinks : null;
  for (const t of c.enables) { const sw = supplyWeight(c, t, cfg) * (pk ? Math.max(pk.floor, specOf(p.ix, t)) : 1); if (p.demand[t]) b += nb.enabler * Math.min(1, p.demand[t] / 4) * sw; if (hungry(t)) b += cfg.hungryFirst * sw; }
  for (const t of c.requires) if (supportFor(t, p) >= threshold(t, DEFAULT_CONFIG, c) * 0.5) b += nb.payoff;
  if (pick >= 5 && c.creature && c.cmc <= 2 && p.cheap < 4) b += nb.cheap;
  if (pick >= 5 && c.roles.includes("removal") && !c.paperRem && p.removal < 3) b += nb.removal;
  // Removal in the pool's colors early (experiment 020; critics in cycles 006 and 008: "UR saw only bounce from pick 2 to 5").
  // A pool that has none yet leans toward a removal spell it can cast from the second pick on.
  if (cfg.removalEarly && pick >= cfg.removalEarly.from && pick < 5 && c.roles.includes("removal") && !c.paperRem && p.removal < 1) b += cfg.removalEarly.boost;
  // Like with like, and cards that share a need with something already drafted.
  for (const t in cfg.likeWithLike) {
    const n = t === "ramp" ? p.ramp : p.enablers[t] || 0;
    if (n >= 1 && n < cfg.likeWithLike[t] && (c.enables.includes(t) || c.roles.includes(t))) b += nb.like;
  }
  for (const t of c.requires) if (!GENERIC.has(t) && p.payoffs[t] && !hungry(t)) b += nb.like;
  // Ramp and expensive cards want each other (computed from mana value).
  if (c.roles.includes("ramp") && p.topEnd >= 2 && p.ramp < 3) b += nb.rampForTop;
  if (!c.land && c.cmc >= cfg.topEndMv && p.ramp >= 2) b += nb.topForRamp;
  // Bridging: cards touching the pool's live themes, extra for touching two at once.
  // Broad computed sources (any noncreature spell, any token as fodder, any ramp) don't count as bridging.
  const touches = new Set([...c.enables.filter((t) => !isBroad(t, cfg)), ...c.requires.filter((t) => !hungry(t))].filter((t) => p.themes.has(t))).size;
  // Touching more than two themes doesn't make a card better; without the cap, cards with many tags crowd out the rest.
  let m = 1 + nb.bridge * Math.min(touches, 2) + (touches >= 2 ? nb.bridge2 : 0);
  // ... and a card tied into the pool more than one way is preferred (capped, so cards with many tags do not crowd out the rest).
  if (pk) {
    const ls = linkScore(c, p, cfg, p.ix);
    m *= 1 + pk.multi * clamp(ls - 1, 0, pk.cap ?? 2);
    // ... and a card with no real tie to the pool and nothing of its own to start counts for less (experiment 030; Alex,
    // 10 Dec 2026: "can stand to be a little pickier about synergy with individual card choices"). Lands and removal are
    // deck shape, not synergy, and a card that looks for something could open a thread ("totally okay", he said).
    if (pk.loose && pick >= 4 && ls < 0.5 && !c.land && !c.roles.includes("removal") && !c.requires.some((t) => !GENERIC.has(t) && !t.startsWith("devotion-"))) m *= pk.loose;
  }
  // Curve, creature count and rares, for cards in the player's colors.
  if (pick >= 3 && p.top.length === 2 && !c.land && fits(c, p.top)) {
    const prog = (pick / cfg.picks) * 1.3;
    const bucket = clamp(Math.round(c.cmc), 1, 6);
    m *= clamp(1 + 0.2 * (cfg.curveTarget[bucket] * prog - p.curve[bucket]), 0.5, 1.8);
    if (c.creature) m *= clamp(1 + (cfg.creatureSlope ?? 0.08) * (cfg.creatureTarget * prog - p.planCreatures), 0.6, cfg.creatureSlope > 0.08 ? 2 : 1.6);
    if (isRare(c)) {
      if (pick >= 7 && p.planRares < cfg.rareTarget[0]) m *= 2;
      // Experiment 036: since the audit of cycle 017 raised rares and mythics, decks drifted past five of them; the brake
      // starts a rare earlier and holds harder at the top of the band.
      if (cfg.rareBrake) { if (p.planRares >= cfg.rareTarget[1] - 1) m *= cfg.rareBrake.hard; else if (p.planRares >= cfg.rareBrake.at) m *= cfg.rareBrake.mult; }
      else if (p.planRares >= cfg.rareTarget[1] - 1) m *= 0.4;
    }
  }
  // Late in the draft a dual land in exactly your colors is a real pick.
  if (pick >= 6 && c.land && p.top.length === 2 && c.colors.length === 2 && fits(c, p.top)) m *= 3;
  return (1 + Math.min(b, cfg.maxNeedBoost)) * m;
}

// Weight that doesn't depend on the player's pool: rarity, color breadth, rough quality, outliers.
export function staticWeight(c, cfg = DEFAULT_CONFIG) {
  let w = (cfg.rarityWeight[c.rarity] ?? 1) * (c.land ? cfg.landWeight : c.offc && cfg.offColor ? ((cfg.colorBreadthWeight[c.colors.length] ?? 1) + (cfg.colorBreadthWeight[Math.min(3, c.colors.length + c.offc.length)] ?? 1)) / 2 : (cfg.colorBreadthWeight[Math.min(3, c.colors.length)] ?? 1));
  if (!c.land) w *= cfg.qualityWeight[clamp(Math.round((c.pu + c.ps) / 2), 1, 4)];
  else if (c.pu <= 2) w *= cfg.qualityWeight[clamp(Math.round(c.pu), 1, 4)]; // a land scored 1 or 2 is not filler for a bundle (critic C01: Sequestered Stash)
  if (c.pu >= cfg.outlierPu) w *= cfg.outlierWeight;
  if (cfg.mvWeight && !c.land) {
    const m = cfg.mvWeight[clamp(Math.round(c.cmc), 0, 7)] ?? 1;
    // A build-around's cost is part of why you build around it: the curve leans on such cards half as hard (experiment 011).
    w *= cfg.mvGapSoften && c.ps - c.pu >= 2 ? Math.sqrt(m) : m;
  }
  if (c.hybrid) w *= cfg.hybridWeight;
  return w;
}

// Weight that depends on the pool: needs, curve, and quality given current support.
function dynamicWeight(c, p, pick, cfg) {
  let w = needWeight(c, p, pick, cfg);
  if (c.offc && cfg.offColor) w *= cfg.offColor.weight + (1 - cfg.offColor.weight) * offHave(c, p);
  if (!c.land) w *= cfg.qualityWeight[clamp(Math.round(effValue(c, p, cfg)), 1, 4)] / cfg.qualityWeight[clamp(Math.round((c.pu + c.ps) / 2), 1, 4)];
  return w;
}

// ---------- indexes (built once per card list and config) ----------

const INDEXES = new WeakMap();
function weightedEntry(list, cfg) {
  const cum = new Float64Array(list.length);
  let t = 0;
  list.forEach((c, i) => { t += staticWeight(c, cfg); cum[i] = t; });
  return { list, cum, total: t, mean: list.length ? t / list.length : 0 };
}

export function buildIndex(allCards, cfg = DEFAULT_CONFIG) {
  let cards = allCards;
  const sig = JSON.stringify([cfg.rarityWeight, cfg.landWeight, cfg.colorBreadthWeight, cfg.qualityWeight, cfg.outlierPu, cfg.outlierWeight, cfg.cullAtOrBelow, cfg.mvWeight, cfg.hybridWeight, cfg.mvGapSoften, cfg.offColor]);
  let byCfg = INDEXES.get(allCards);
  if (!byCfg) { byCfg = new Map(); INDEXES.set(allCards, byCfg); }
  let ix = byCfg.get(sig);
  if (ix) return ix;
  if (cfg.cullAtOrBelow > 0) cards = cards.filter((c) => c.land || c.ps > cfg.cullAtOrBelow);
  const everyCopy = cards;
  cards = cards.filter((c) => !c.copyOf);
  ix = { pair: {}, mono: {}, strong: cards.filter((c) => !c.land && c.pu >= 5), fixers: cards.filter((c) => c.roles.includes("fixing")), theme: {}, sub: {}, changelings: [] };
  for (const pr of pairs) ix.pair[pr.join("")] = weightedEntry(cards.filter((c) => fits(c, pr)), cfg);
  ix.lands = cards.filter((c) => c.land && (c.roles.includes("fixing") || c.pu >= 4));
  ix.removal = cards.filter((c) => !c.land && c.roles.includes("removal") && !c.paperRem);
  ix.soft = cards.filter((c) => !c.land && !c.roles.includes("removal") && c.roles.some((x) => x === "bounce" || x === "tapper" || x === "steal"));
  ix.tri = cards.filter((c) => !c.land && !c.two && c.colors.length === 3);
  for (const k of COLORS) ix.mono[k] = weightedEntry(cards.filter((c) => !c.land && c.colors.length === 1 && c.colors[0] === k), cfg);
  for (const c of cards) {
    // Lands are indexed by subtype too (Gates, Deserts, Caves are what some payoffs look for), but not as theme cards.
    for (const k of new Set([...c.subtypes.map((s) => s.toLowerCase()), ...(c.makes || [])])) (ix.sub[k] ||= []).push(c);
    if (c.changeling) ix.changelings.push(c);
    if (c.land) continue;
    for (const t of new Set([...c.requires, ...c.enables])) (ix.theme[t] ||= []).push(c);
  }
  // Structured needs: index the cards that satisfy each one, so bundles can pair them.
  const structured = new Set(cards.flatMap((c) => c.requires.filter(isStructured)));
  if (structured.size) {
    const byKey = new Map(); // every copy of a named card
    for (const c of everyCopy) { const k = nameKey(c); if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(c); }
    // A named card is looked up now; a has: condition is matched against the pool the first time a bundle asks for it
    // (there are a few hundred of them since cycle 006, and matching them all up front doubled the wait for the first offer).
    for (const t of structured) if (t.startsWith("card:")) (ix.theme[t] ||= []).push(...(byKey.get(t.slice(5)) || []));
  }
  ix.all = cards; ix.hasDone = new Set();
  byCfg.set(sig, ix);
  return ix;
}

// Cards that feed or want a theme (for tribe needs, cards with any listed subtype).
function themeCards(ix, t) {
  if (!MUTED) return themeCardsAll(ix, t);
  // A card in the theme only through the part the deck cannot pay for is not a card of the theme for this deck.
  let v = MUTED_LISTS.get("t:" + t);
  if (!v) { v = themeCardsAll(ix, t).filter((c) => !MUTED.has(c.id) || contributes(c, t) || c.requires.includes(t) || !unmuted(() => contributes(c, t))); MUTED_LISTS.set("t:" + t, v); }
  return v;
}
function themeCardsAll(ix, t) {
  if (t.startsWith("has:") && !ix.hasDone.has(t)) { ix.hasDone.add(t); (ix.theme[t] ||= []).push(...unmuted(() => ix.all.filter((c) => contributes(c, t)))); }
  const base = ix.theme[t] || [];
  if (!t.startsWith("tribe-") || t === "tribe-any") return base;
  const types = t.slice(6).split("|");
  return [...new Set([...base, ...types.flatMap((k) => ix.sub[k] || []), ...(types.some((k) => !NOT_TRIBES.has(k)) ? ix.changelings || [] : [])])];
}
// The cards that supply a tag, kept on the index for every deck; for a deck that mutes some, those are left out.
function supOf(ix, t) { const all = ((ix.sup ||= {})[t] ||= unmuted(() => themeCardsAll(ix, t).filter((c) => contributes(c, t)))); if (!MUTED) return all; let v = MUTED_LISTS.get("s:" + t); if (!v) { v = all.filter((c) => !MUTED.has(c.id) || contributes(c, t)); MUTED_LISTS.set("s:" + t, v); } return v; }

// Weighted draw of up to k unseen cards from an index entry: O(k log n).
function draw(state, ent, k) {
  const { r, cfg } = state;
  const n = ent.list.length;
  if (n <= k * 1.5) return ent.list.filter((c) => !state.seen.has(c.id));
  const out = new Set();
  let tries = 0;
  for (; out.size < k && tries < k * 4; tries++) {
    const x = r() * ent.total;
    let lo = 0, hi = n - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (ent.cum[m] < x) lo = m + 1; else hi = m; }
    const c = ent.list[lo];
    if (state.seen.has(c.id) || (state.recent.has(c.id) && r() > cfg.recentWeight)) continue;
    out.add(c);
  }
  // A drawn card's chance of being picked from the shortlist should equal its chance from the full list,
  // so weight it by static weight / probability it made the shortlist (heavy cards are drawn more than once).
  for (const c of out) {
    const w = staticWeight(c, cfg);
    const incl = 1 - Math.exp(-tries * w / ent.total);
    state.sampled.set(c.id, w / Math.max(incl, 1e-9));
  }
  return [...out];
}

// ---------- bundle builders ----------

function buildBundle(state, kind, p, opts = {}) {
  const { r, cfg } = state;
  const pick = state.pick;
  const plan = p.top.length === 2 ? p.top : null;
  const ix = state.ix;
  p.ix = ix;
  const wcache = state.wcache;
  // Full weight = static part (for drawn cards, corrected for how likely they were to be drawn) x the pool-dependent part.
  const nw = (c) => {
    let v = wcache.get(c.id);
    if (v === undefined) {
      const s = state.sampled.has(c.id) ? state.sampled.get(c.id) : staticWeight(c, cfg) * (state.recent.has(c.id) ? cfg.recentWeight : 1);
      v = s * dynamicWeight(c, p, pick, cfg);
      wcache.set(c.id, v);
    }
    return v;
  };
  const cached = (key, make) => { let v = state.colorCache.get(key); if (!v) { v = make(); state.colorCache.set(key, v); } return v; };
  const unseen = (list) => list.filter((c) => !state.seen.has(c.id));
  const chosen = [];
  let weave = null; // experiment 028: how a woven bundle was put together
  let triSup = null; // experiment 039: the card that supplies what a three-color bundle's lead asks for
  const seats = {}; // which card came through which seat, for explainOffer
  // Favor cards that support synergy cards already in the bundle.
  const add = (list, wf) => {
    const u = needyUnsupported(chosen, null, cfg, p).flatMap((c) => c.requires);
    if (cfg.needyAlways) for (const c of lonelyNeedy(chosen, p).alone) u.push(...mustHave(c));
    const supportW = (c) => (!u.length ? 1 : u.some((t) => contributes(c, t)) ? 6 : 0.5);
    const c = weightedPick(r, list.filter((x) => !chosen.includes(x)), (x) => wf(x) * supportW(x));
    if (c) chosen.push(c);
    return c;
  };
  const key = (cols) => COLORS.filter((x) => cols.includes(x)).join("");
  const inColors = (cols) => cached(key(cols), () => draw(state, ix.pair[key(cols)], cfg.shortlistSize));
  const splashOffs = () => cached("splash:" + key(plan), () => unseen(ix.strong).filter((c) => splashColor(c, plan)));

  let colors, style = kind, splash = null, theme = null;
  if (kind === "thread") colors = opts.colors;
  else if (kind === "open") colors = weightedPick(r, pairs, () => 1);
  else if (kind === "pivot") colors = plan ? weightedPick(r, pairs.filter((pr) => !pr.includes(p.top[0])), () => 1) : weightedPick(r, pairs, () => 1);
  else if (kind === "spike") colors = pick < cfg.pivotUntil || !plan ? weightedPick(r, pairs, (pr) => (plan && pr.some((x) => plan.includes(x)) ? 2 : 1)) : plan;
  else colors = plan || (p.top.length ? weightedPick(r, pairs.filter((pr) => pr.includes(p.top[0])), () => 1) : weightedPick(r, pairs, () => 1));

  // A real third color in the pool gets a bundle of its own now and then: one main color plus the third (experiment 014).
  let third = null, triLead = false;
  if (cfg.thirdColor && kind === "toolkit" && plan && pick >= cfg.pivotUntil) {
    const t = realThird(p, cfg);
    if (t && r() < cfg.thirdColor) { third = t; colors = [weightedPick(r, plan, (x) => p.color[x]), t]; splash = t; }
  }
  if (kind === "open" || kind === "pivot") style = r() < 0.5 ? "spike" : "package";
  // Three-color cards fit no two-color bundle, so they were almost never offered. Early on, an open bundle is now and then
  // one of them with a land that helps cast it (experiment 014).
  if ((kind === "open" || kind === "pivot") && cfg.triOpen && r() < cfg.triOpen) style = "tri";
  if (kind === "plan") style = r() < 0.65 ? "package" : "toolkit";
  if (kind === "thread") style = "package";
  if ((kind === "flex" || kind === "splash") && !plan) style = "package";

  if (style === "tri") {
    const anchor = add(cached("tri", () => unseen(ix.tri).filter((c) => c.pu >= 5)), (c) => nw(c) * (c.pu - 3) * (1 + 2 * c.colors.filter((x) => p.top.includes(x)).length));
    if (!anchor) return null;
    const ac = anchor.colors;
    const land = add(cached("lands", () => unseen(ix.lands)).filter((l) => l.roles.includes("fixing") && (l.colors.length ? l.colors.length >= 2 && l.colors.every((x) => ac.includes(x)) : l.fix === "WUBRG")),
      (l) => (l.colors.length || 1) * (cfg.rarityWeight[l.rarity] ?? 1) * (0.5 + l.pu / 6));
    if (!land) return null;
    // The rest of the bundle is in two of its colors, the pool's own where it has them.
    colors = weightedPick(r, pairs.filter((pr) => pr.every((x) => ac.includes(x))), (pr) => 1 + 3 * pr.filter((x) => p.top.includes(x)).length);
    splash = ac.find((x) => !colors.includes(x));
    const asks = cfg.triSupport ? anchor.requires.filter((t) => !GENERIC.has(t) && !t.startsWith("devotion-") && !t.startsWith("card:")) : [];
    const sup = asks.length ? [...new Set(asks.flatMap((t) => unseen(supOf(ix, t)).filter((c) => !c.land && c !== anchor && c.pu >= 2 && fits(c, colors) && !(c.light || []).includes(t))))] : [];
    const got = sup.length ? add(sup, (c) => nw(c) * (0.5 + c.pu / 5)) : null;
    if (got) triSup = got.id; else add(inColors(colors).filter((c) => !c.land && c.pu >= 3), nw);
  }
  if (style === "splash") {
    // A strong single-pip card from a third color, a way to cast it, and a card in your colors.
    const off = add(splashOffs().filter((c) => c.pu >= cfg.splashMinPu), (c) => nw(c) * (c.pu - 3));
    if (off) {
      splash = splashColor(off, plan);
      const fixer = add(cached("fix:" + key(plan) + splash, () => unseen(ix.fixers).filter((c) => fixesFor(c, splash) && fits(c, [...plan, splash]))), (c) => (c.land ? 3 : 1) * (1 + c.pu / 5));
      if (!fixer) { chosen.length = 0; style = "flex"; }
    } else style = "flex";
    if (style === "splash") add(inColors(plan), nw);
  }
  if (style === "flex") {
    // Two cards in your colors (leaning on your main color) plus one interesting card from outside them.
    const offCols = COLORS.filter((x) => !plan.includes(x));
    // Late in the draft the outside card has to be one a two-color deck could really splash: a single off-color pip.
    const offList = cached("flex:" + key(plan), () => offCols.flatMap((x) => draw(state, ix.mono[x], Math.ceil(cfg.shortlistSize / 3))));
    const off = add(cfg.flexOffSplashable && pick >= cfg.pivotUntil ? offList.filter((c) => splashColor(c, plan)) : offList,
      (c) => nw(c) * Math.pow(c.pu / 4, 2) * (1 + (p.color[c.colors[0]] > 0 ? 0.5 : 0)) * (pick >= cfg.pivotUntil && pipsOf(c, c.colors[0]) > 1 ? 0.3 : 1)); // late, a card with one off-color pip is the one a deck can stretch to (critic C05: Copycrook)
    if (!off) return null;
    splash = off.colors[0];
    for (let i = 0; i < 2; i++) add(inColors(plan), (c) => nw(c) * (c.colors.includes(p.top[0]) ? 1.5 : 1) * (0.4 + c.pu / 5));
  }
  if (style === "spike") {
    const late = pick >= cfg.pivotUntil && plan;
    const anchorOk = (c) => c.pu >= 6 && (fits(c, colors) || (late && splashColor(c, plan)));
    const anchorPool = late ? [...inColors(colors), ...splashOffs()] : inColors(colors);
    const anchor = add(anchorPool.filter(anchorOk), (c) => nw(c) * (c.pu - 4));
    if (!anchor) return null;
    const anchorCols = fits(anchor, colors) ? anchor.colors : [];
    for (let i = 0; i < 2; i++) {
      add(inColors(colors).filter((c) => c.pu >= 2 && c.pu <= 4 && (c.colors.length === 0 || anchorCols.length === 0 || c.colors.some((x) => anchorCols.includes(x)))),
        (c) => nw(c) * (1 + (c.ps - c.pu) * 0.3));
    }
  } else if (style === "package") {
    const pool = inColors(colors);
    const base = cached("themecount:" + key(colors), () => {
      const n = {};
      for (const c of pool) for (const t of c.requires) if (!GENERIC.has(t)) n[t] = (n[t] || 0) + 1;
      return n;
    });
    const themes = { ...base };
    for (const t of Object.keys(p.demand)) if (themes[t]) themes[t] += 3;
    for (const t of p.themes) if (themes[t]) themes[t] += 2;
    // Emergent themes: the pool has the enablers but no payoffs yet.
    for (const [t, n] of Object.entries(p.enablers)) if (n >= 3 && !p.payoffs[t] && themes[t]) themes[t] += 3;
    if (cfg.latePackageLive && plan && pick >= cfg.pivotUntil) for (const t of Object.keys(themes)) if (!liveTheme(t, p)) delete themes[t];
    // Experiment 040: while a thread bundle of this offer follows the pool's main thread, an ordinary package looks elsewhere.
    if (cfg.themeRoom && kind !== "thread" && state.mainFam) for (const t of Object.keys(themes)) if (familyOf(t) === state.mainFam) themes[t] *= cfg.themeRoom.same;
    theme = opts.theme || weightedPick(r, Object.keys(themes), (t) => themes[t]);
    if (!theme) return null;
    const isPayoff = (c) => c.requires.includes(theme) || c.payoffs.includes(theme);
    const isEnabler = (c) => contributes(c, theme);
    // Shortlists can miss a niche theme's cards, so add up to 150 of that theme's cards in these colors.
    const lists = cached("theme:" + theme + ":" + key(colors), () => {
      let extra = unseen(themeCards(ix, theme)).filter((c) => fits(c, colors));
      if (extra.length > 150) extra = shuffle(r, extra).slice(0, 150);
      const ids = new Set(pool.map((c) => c.id));
      const tpool = [...pool, ...extra.filter((c) => !ids.has(c.id))];
      return { payoffs: tpool.filter(isPayoff), enablers: tpool.filter(isEnabler) };
    });
    // A thread bundle is mostly support: the pool already holds the card that asks for it.
    const nPay = kind === "thread" ? (r() < 0.35 ? 1 : 0) : p.demand[theme] ? 1 : (r() < 0.5 ? 1 : 2);
    for (let i = 0; i < nPay; i++) add(lists.payoffs, nw);
    // Cards that feed many themes would otherwise be picked by every theme's bundles.
    const spread = (c) => 1 / Math.sqrt(Math.max(1, c.enables.filter((t) => !isBroad(t, cfg) && !COMPUTED_TYPE_TAGS.has(t)).length));
    // A thread bundle that comes every pick has to be worth taking, so its support leans toward the better cards
    // (experiment 007: without this the power drafter lost 7 points of viable decks).
    const tq = kind === "thread" && cfg.threadByWeight ? (c) => 0.3 + c.pu / 4 : () => 1;
    // A woven bundle (experiment 028; Alex, 10 Dec 2026: "2-3 packs that have 1 or 2 infect cards and then cards that pull
    // at a different synergy thread ... Plague Myr + Myr Battlesphere, or Skithiryx, the Blight Dragon + Caustic Exhale"):
    // one card of the thread, a card that goes with that card for another reason (it supplies something the first asks
    // for, or asks for something the first supplies), and then either a second card of the thread (form W1) or a second
    // card of the other thread (form W2).
    // Bodies when the pool is short of them (experiment 018), in woven bundles too (cycle 015: with nine thread bundles in
    // ten woven, the ones with no creature for a pool short of creatures went past the guardrail).
    const short = cfg.threadBodies && pick >= 3 && p.creatures < cfg.threadBodies.rate * pick;
    const body = short ? (c) => (c.creature ? cfg.threadBodies.boost : 1) : () => 1;
    if (opts.weave && kind === "thread" && !theme.startsWith("card:")) {
      const inTh = (c) => isEnabler(c) || isPayoff(c);
      const okTag = (t) => t !== theme && !GENERIC.has(t) && !t.startsWith("devotion-") && !t.startsWith("card:") && !(cfg.threadFamilies && familyOf(t) === familyOf(theme));
      const bridges = (a) => cached("weave:" + a.id + ":" + theme + ":" + key(colors), () => {
        const out = [];
        const take = (t, dir, list) => { let l = list.filter((c) => c !== a && !c.land && !state.seen.has(c.id) && fits(c, colors) && !inTh(c)); if (l.length > 40) l = shuffle(r, l).slice(0, 40); if (l.length) out.push({ t, dir, list: l }); };
        // What this card asks for besides the thread: cards that supply it.
        for (const t of a.requires) if (okTag(t)) take(t, "asks", supOf(ix, t));
        // What this card supplies besides the thread (its creature types too): cards that ask for it.
        for (const t of new Set([...a.enables, ...(a.creature ? a.subtypes.map((x) => "tribe-" + x.toLowerCase()) : [])])) if (okTag(t) && !isBroad(t, cfg)) take(t, "feeds", ((ix.ask ||= {})[t] ||= (ix.theme[t] || []).filter((c) => c.requires.includes(t) && !(c.riders && c.riders.includes(t)))));
        return out;
      });
      const lead = lists.enablers.concat(lists.payoffs).filter((c) => !c.land && !state.seen.has(c.id));
      for (let tries = 0; tries < 4 && !weave; tries++) {
        const a = weightedPick(r, lead, (c) => nw(c) * tq(c) * body(c) * supplyWeight(c, theme, cfg));
        if (!a) break;
        const br = bridges(a);
        // The other thread: one the pool is already in first, a narrow one (a creature type, a named condition) before a wide one.
        // Critics, cycle 013: a link through a broad tag (any instant, any artifact) reads as strangers in one bundle (C01, C05),
            // and the pool's own second and third threads never got a bundle while the first was woven three ways (C01, C02).
            const ws = cfg.weaveStake, lateW = ws && pick >= ws.from;
            const stake = (t) => (opts.side || []).includes(t) || p.demand[t] > 0 || (!t.startsWith("tribe-") && (p.payoffs[t] > 0 || p.themes.has(t))) || (t.startsWith("tribe-") ? supportFor(t, p) >= (lateW ? 3 : 2) : (p.enablers[t] || 0) >= 2);
            const stakeW = (t) => (!ws ? (p.demand[t] || p.enablers[t] ? 3 : 1) : stake(t) ? 4 : t.startsWith("tribe-") ? (lateW ? 0 : 0.2) : lateW ? 0.1 : 0.6);
            const g = weightedPick(r, br.filter((x) => stakeW(x.t) > 0), (x) => ((state.wovenTags || []).includes(x.t) ? 0.2 : 1) * (isBroad(x.t, cfg) || COMPUTED_TYPE_TAGS.has(x.t) || x.t === "flash" ? 0.15 : 1) * ((opts.side || []).includes(x.t) ? 4 : 1) * stakeW(x.t) * (x.t.startsWith("tribe-") || x.t.startsWith("has:") ? 2 : 1) * Math.min(1, x.list.length / (ws ? 8 : 3)) * (x.dir === "feeds" ? supplyWeight(a, x.t, cfg) : 1)
              // ... and a link through a tag that thousands of cards supply is a faint reason to pair two cards (cycle 015: Purple
              // Dragon Punks, one of the few cards asking for "activated abilities", was the partner of every card that has one
              // and was on offer in 11% of drafts).
              * (cfg.pickyLinks && cfg.pickyLinks.askSpec ? Math.max(0.1, specOf(ix, x.t)) : 1));
        if (!g) continue;
        const b = weightedPick(r, g.list, (c) => nw(c) * tq(c) * (g.dir === "feeds" ? (c.ps > c.pu ? 1.5 : 1) : supplyWeight(c, g.t, cfg)));
        if (!b) continue;
        chosen.length = 0; chosen.push(a, b);
        weave = { form: opts.weave, lead: a.id, with: b.id, tag: g.t, dir: g.dir };
        if (opts.weave === "W2") add(unseen(themeCards(ix, g.t)).filter((c) => !c.land && !inTh(c) && fits(c, colors) && (contributes(c, g.t) || c.requires.includes(g.t))), (c) => nw(c) * tq(c));
        if (chosen.length < 3) add(lists.enablers.filter((c) => !c.land), (c) => nw(c) * spread(c) * tq(c) * supplyWeight(c, theme, cfg) * (chosen.some((x) => x.creature) ? 1 : body(c)));
        if (short && chosen.length === 3 && !chosen.some((c) => c.creature)) {
          // A creature of the thread first, so the bundle still holds two of its cards.
          const cr = weightedPick(r, lead.filter((c) => c.creature && !chosen.includes(c)), (c) => nw(c) * tq(c)) || weightedPick(r, inColors(colors).filter((c) => c.creature && !chosen.includes(c)), (c) => nw(c) * (0.5 + c.pu / 5) * (inTh(c) ? 3 : 1));
          if (cr) chosen[2] = cr;
        }
      }
      // Experiment 043: no second synergy the deck has a stake in. The card of the thread (two of them in the first woven
      // bundle) comes beside cards that are good for this deck for their own reasons.
      if (!weave && cfg.weaveStake) {
        const a = weightedPick(r, lead, (c) => nw(c) * tq(c) * body(c) * supplyWeight(c, theme, cfg));
        if (a) {
          chosen.length = 0; chosen.push(a);
          if (opts.weave === "W1") add(lead.filter((c) => c !== a), (c) => nw(c) * tq(c) * body(c) * supplyWeight(c, theme, cfg));
          const good = inColors(colors).filter((c) => !c.land && !inTh(c) && c.pu >= 4 && !(c.ps > c.pu && supportFraction(c, p) < 0.5));
          while (chosen.length < 3 && add(good, (c) => nw(c) * tq(c) * (chosen.some((x) => x.creature) ? 1 : body(c))));
          if (chosen.length === 3) weave = { form: opts.weave, lead: a.id, with: chosen[2].id, tag: null, plain: true };
        }
      }
      if (!weave && opts.weave === "W2") return null;
    }
    if (weave) { /* built above */ }
    else if (theme.startsWith("card:")) add(lists.enablers, nw); // one more copy (or the card it names); the rest of the bundle is ordinary
    else {
      // A changeling answers every tribe's thread, so without this the same few changelings turn up in a tenth of all drafts.
      const every = theme.startsWith("tribe-") ? (c) => (c.changeling ? 0.4 : 1) : () => 1;
      // One land at most: a Gate payoff got a bundle of two Gates and a ramp spell (critic C04).
      // Bodies when the pool is short of them (experiment 018; critics C03 and C04, cycles 005 and 007: a pool with six
      // creatures at pick 7 was shown theme bundles with none). The theme's creatures come first, and a bundle that still
      // has none gives its last seat to a creature in its colors. Two of its three cards stay on the theme.
      while (chosen.length < 3 && add(lists.enablers.filter((c) => !c.land || !chosen.some((x) => x.land)), (c) => nw(c) * spread(c) * tq(c) * every(c) * body(c) * supplyWeight(c, theme, cfg)));
      if (short && chosen.length === 3 && !chosen.some((c) => c.creature)) {
        const b = weightedPick(r, inColors(colors).filter((c) => c.creature && !chosen.includes(c)), (c) => nw(c) * (0.5 + c.pu / 5) * (c.requires.includes(theme) ? 3 : 1));
        if (b) chosen[2] = b;
      }
    }
  } else if (style === "toolkit") {
    // With a third color, a card of all three colors can lead the bundle.
    if (third && r() < 0.3) triLead = !!add(cached("tri3:" + key([...plan, third]), () => unseen(ix.tri).filter((c) => c.pu >= 5 && fits(c, [...plan, third]))), (c) => nw(c) * (c.pu - 3));
    for (let i = chosen.length; i < 3; i++) add(inColors(colors).filter((c) => !third || !c.land), (c) => nw(c) * nw(c) * (0.5 + c.pu / 10) * (third && c.colors.includes(third) ? 2 : 1));
  }
  while (chosen.length < 3) { if (!add(inColors(colors), nw)) break; }
  if (chosen.length < 3) return null;
  if (cfg.sameName) for (const c of chosen.slice()) {
    // A card that rewards two cards of one name comes with a second copy of a card it can use: one from your deck, or else
    // one of the cards beside it (Pyromancer Ascension, Shock, Shock).
    const need = mustHave(c).find((t) => t.includes("+duplicate"));
    if (!need || supportFor(need, p) > 0 || chosen.some((m) => m !== c && contributes(m, need))) continue;
    const base = dupBase(need), okBase = (x) => x !== c && !x.land && !x.copyOf && !x.copies && contributes(x, base) && !state.pool.some((y) => y.copyOf === x.id);
    const src = weightedPick(r, (state.main || []).filter((x) => okBase(x) && !chosen.includes(x)), (x) => x.pu) || chosen.find(okBase);
    const i = src ? [2, 1, 0].find((k) => chosen[k] !== c && chosen[k] !== src && !mustHave(chosen[k]).length && !(weave && (chosen[k].id === weave.lead || chosen[k].id === weave.with))) : undefined;
    if (i !== undefined) chosen[i] = duplicateOf(src);
  }
  if (cfg.needyAlways) {
    // A build-around the pool has nothing for gets one card that supports it, in place of a filler card (Alex: Perimeter
    // Enforcer should come with a Detective). If no such card can be found, the bundle is not offered.
    for (const c of lonelyNeedy(chosen, p).alone) {
      if (!lonelyNeedy(chosen, p).alone.includes(c)) continue; // an earlier swap may have helped this one too
      const cols = [...new Set([...colors, ...c.colors])];
      const needs = mustNow(c);
      // A named card (a partner, another copy) comes whatever its colors; other support has to fit the bundle.
      const sup = cached("sup:" + needs.join() + ":" + key(cols), () => {
        let l = needs.flatMap((t) => (t.startsWith("devotion-") ? (t === "devotion-any" || colors.includes(t.slice(9)) ? inColors(colors) : draw(state, ix.mono[t.slice(9)], 60)) : unseen(themeCards(ix, t)))
          .filter((x) => !x.land && contributes(x, t) && (t.startsWith("card:") || fits(x, cols))));
        if (l.length > 150) l = shuffle(r, l).slice(0, 150);
        return l;
      });
      const ci = chosen.indexOf(c);
      const swappable = [2, 1].filter((i) => i !== ci && chosen[i].id !== triSup && !((style === "splash" || style === "tri") && i === 1) && !mustHave(chosen[i]).length);
      // A self-named card arrives as a set: up to three copies in the bundle.
      let done = 0;
      for (const i of swappable) {
        if (done >= (c.copies ? 2 : 1)) break;
        // A set of copies that also names another card brings that card first (Alex: "Altanak plus two Say Its Name").
        const others = c.copies && done === 0 && !deckOf(state).some((x) => x.name !== c.name && needs.some((t) => contributes(x, t)))
          ? sup.filter((x) => x.name !== c.name && !chosen.includes(x)) : [];
        const sw = weightedPick(r, others.length ? others : sup.filter((x) => x !== c && !chosen.includes(x)), (x) => nw(x) * (0.4 + x.pu / 5));
        if (!sw) break;
        chosen[i] = sw; done++; (seats.support ||= []).push({ id: sw.id, for: c.id });
      }
      if (!done) return null;
    }
    if (lonelyNeedy(chosen, p).alone.length) return null;
  }
  // A nod (experiment 010): the pool holds a card that points at something it has nothing for yet, so this bundle carries
  // one card that supplies it, in place of a filler card, when one exists in the bundle's colors.
  if (opts.nod && !chosen.some((c) => contributes(c, opts.nod.tag)) && (!opts.nod.cols.length || opts.nod.cols.some((x) => colors.includes(x)))) {
    const t = opts.nod.tag;
    const sup = cached("nod:" + t + ":" + key(colors), () => { let l = unseen(themeCards(ix, t)).filter((x) => !x.land && !x.copyOf && contributes(x, t) && fits(x, colors)); if (l.length > 150) l = shuffle(r, l).slice(0, 150); return l; });
    const sw = weightedPick(r, sup.filter((x) => !chosen.includes(x) && !mustHave(x).some((m) => supportFor(m, p) === 0)), (x) => nw(x) * (0.4 + x.pu / 5) / Math.sqrt(Math.max(1, x.enables.length - 3)) * (x.changeling ? 0.4 : 1));
    if (sw) seats.nod = { id: sw.id, tag: t };
    for (const i of sw ? [2, 1, 0] : []) {
      if (mustHave(chosen[i]).length || (weave && (chosen[i].id === weave.lead || chosen[i].id === weave.with))) continue;
      const was = chosen[i]; chosen[i] = sw;
      if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length && (kind !== "thread" || weave || continuesThread(chosen, theme))) break;
      chosen[i] = was;
    }
  }
  // A "plan" bundle is the player's way to stay where they are, so it holds at least one card of the pool's main color
  // (Alex, issue #3: no blue card on offer after three blue picks). The swap is skipped if it would strand a build-around.
  if (kind === "plan" && cfg.planKeepsColor && p.top[0] && !chosen.some((c) => c.colors.includes(p.top[0]))) {
    const sw = weightedPick(r, inColors(colors).filter((c) => !c.land && c.colors.includes(p.top[0]) && !chosen.includes(c) && !mustHave(c).length), nw);
    if (sw) seats.color = { id: sw.id };
    for (const i of sw ? [2, 1, 0] : []) {
      const was = chosen[i]; chosen[i] = sw;
      if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length) break;
      chosen[i] = was;
    }
  }
  // The removal seat (experiment 023; critics in cycles 006, 008 and 009: green pools went four or five picks with no removal
  // on offer, because a weight cannot bring what a color has little of). While the pool has none, this bundle carries a
  // removal spell the pool's colors can cast in place of its weakest filler; where none is left unseen, the nearest thing
  // (bounce, a tapper, theft).
  const inPair = (c) => weave && (c.id === weave.lead || c.id === weave.with);
  if (opts.removal && (kind !== "thread" || weave)) {
    const two = p.top.slice(0, 2);
    const isRem = (c) => !c.land && c.roles.includes("removal") && !c.paperRem && fits(c, two);
    if (two.length && !chosen.some(isRem)) {
      const rw = (c) => nw(c) * (0.4 + c.pu / 5);
      const rm = weightedPick(r, cached("rem:" + key(two), () => unseen(ix.removal).filter((c) => fits(c, two))).filter((c) => !chosen.includes(c)), rw)
        || weightedPick(r, cached("soft:" + key(two), () => unseen(ix.soft).filter((c) => fits(c, two))).filter((c) => !chosen.includes(c)), rw);
      const fixedR = (i) => chosen[i].id === triSup || inPair(chosen[i]) || mustHave(chosen[i]).length || chosen[i].land || (i === 0 && (style === "spike" || style === "flex" || style === "splash" || style === "tri")) || (i === 1 && (style === "splash" || style === "tri"));
      if (rm) seats.removal = { id: rm.id };
      for (const i of rm ? [0, 1, 2].filter((i) => chosen[i] && !fixedR(i)).sort((a, b) => chosen[a].pu - chosen[b].pu) : []) {
        const was = chosen[i]; chosen[i] = rm;
        if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length
          && (kind !== "plan" || !cfg.planKeepsColor || !p.top[0] || chosen.some((c) => !c.land && c.colors.includes(p.top[0])))) break;
        chosen[i] = was;
      }
    }
  }
  // The third-color seat (experiment 026; critics in cycles 009, 010 and 011: "three red cards and two fixers at pick 6,
  // then one red card in 54"): this bundle carries one card of the pool's third color in place of its weakest filler card,
  // one the deck could cast beside a main color, a single pip of the third color for preference.
  if (opts.third && (kind !== "thread" || weave) && plan && !third) {
    const t = opts.third, isT = (c) => !c.land && c.colors.includes(t);
    if (!chosen.some(isT)) {
      const list = [...new Set([...inColors([plan[0], t]), ...inColors([plan[1], t])])].filter((c) => isT(c) && !state.seen.has(c.id) && !chosen.includes(c));
      const tc = weightedPick(r, list, (c) => nw(c) * Math.pow(c.pu / 4, 2) * (pipsOf(c, t) <= 1 ? 1 : 0.35));
      const fixedT = (i) => chosen[i].id === triSup || inPair(chosen[i]) || mustHave(chosen[i]).length || chosen[i].land || (chosen[i].roles.includes("removal") && opts.removal) || (i === 0 && (style === "spike" || style === "flex" || style === "splash" || style === "tri")) || (i === 1 && (style === "splash" || style === "tri"));
      if (tc) seats.third = { id: tc.id, color: t };
      for (const i of tc ? [0, 1, 2].filter((i) => chosen[i] && !fixedT(i)).sort((a, b) => chosen[a].pu - chosen[b].pu) : []) {
        const was = chosen[i]; chosen[i] = tc;
        if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length
          && (kind !== "plan" || !cfg.planKeepsColor || !p.top[0] || chosen.some((c) => !c.land && c.colors.includes(p.top[0])))) break;
        chosen[i] = was;
      }
    }
  }
  // The land seat (Alex, 4 Dec 2026; experiment 013): this bundle carries a fixing land in place of its weakest filler card.
  // Which land: one for the bundle's own two colors first; one that also makes the bundle's off-color card or a color the
  // pool already has; an any-color land. Early on, when the pool has no colors to speak of, any land that makes a bundle color.
  // A third-color bundle is where a land for that color belongs, so it gets one half the time whether or not this offer has the seat.
  if ((opts.land || (third && cfg.landSeat && (triLead || r() < 0.5))) && (kind !== "thread" || weave) && !chosen.some((c) => c.land)) { // (a spell that makes mana may sit beside the land seat's pick)
    // (Critics, cycle 006: three of five were handed lands that made one of their colors and one they did not play, because
    // any stray card of a color counted as "a color the pool has". The land is now for the deck being built: the pool's two
    // main colors once there are two, with the bundle's off-color card or a real third color as the only other color.)
    const offCol = splash, t3 = plan ? realThird(p, cfg) : null;
    // Experiment 024 (critics C04 and C05, cycle 010: Creosote Heath to a red-black pool at pick 3, a green-blue land to a
    // black one at pick 2): before the pool has two colors the land still has to make the color it has most of.
    const early = cfg.landEarlyOwn && !(plan && pick >= 3) && p.top[0] ? p.top[0] : null;
    const T = plan && pick >= 3 ? plan : early ? [...new Set([early, ...colors])] : colors;
    const offX = typeof opts.land === "string" && opts.land.startsWith("off:") ? opts.land.slice(4) : null, offW = p.offWant || {};
    const lw = (l) => {
      if (opts.land === "own" && !ownLandFor(l, p.top)) return 0; // experiment 054: only a land for both of the deck's colors, or any color
      // Experiment 057: a way to make the off color. A land that makes it beside one of the deck's two colors, or any color.
      if (offX) { if (!fixesFor(l, offX)) return 0; const any = l.fix === "WUBRG", mine = l.colors.some((x) => p.top.includes(x)); if (!any && !mine) return 0;
        return (any ? 1.5 : l.colors.every((x) => p.top.includes(x) || x === offX) ? 4 : 1.5) * (cfg.rarityWeight[l.rarity] ?? 1) * (0.5 + l.pu / 6) * (state.recent.has(l.id) ? cfg.recentWeight : 1); }
      const inT = l.colors.filter((x) => T.includes(x)).length, out = l.colors.filter((x) => !T.includes(x));
      let w;
      if (!l.roles.includes("fixing")) w = l.pu >= 4 && l.colors.length <= 1 && inT === l.colors.length ? 0.15 : 0; // a strong utility land in these colors
      else if (!l.colors.length) w = l.fix === "WUBRG" ? 1.2 : 0;
      else if (early && !l.colors.includes(early)) w = 0;
      else if (!inT) w = 0;
      else if (!out.length) w = l.colors.length >= 2 ? 3 : l.fix === "WUBRG" ? 1.5 : 0.3;
      else if (out.every((x) => x === offCol || x === t3 || offW[x])) w = (inT >= 2 ? 1.5 : 1) * (out.includes(offCol) ? 4 : 2.5);
      else w = !plan || pick < 3 ? 0.6 : 0;
      return w * (cfg.rarityWeight[l.rarity] ?? 1) * (0.5 + l.pu / 6) * (state.recent.has(l.id) ? cfg.recentWeight : 1);
    };
    // In the off-color mode a spell does as well as a land: a creature or artifact that makes the color, a spell that fetches a basic land.
    const land = offX ? weightedPick(r, [...cached("lands", () => unseen(ix.lands)), ...cached("offfix:" + key(p.top) + offX, () => unseen(ix.fixers).filter((c) => !c.land && fixesFor(c, offX) && fits(c, p.top) && c.pu >= 3))], (l) => (l.land ? lw(l) : 1.2 * (cfg.rarityWeight[l.rarity] ?? 1) * (0.5 + l.pu / 6) * (state.recent.has(l.id) ? cfg.recentWeight : 1)))
      : weightedPick(r, cached("lands", () => unseen(ix.lands)), lw);
    const fixed = (i) => chosen[i].id === triSup || inPair(chosen[i]) || mustHave(chosen[i]).length || (i === 0 && (style === "spike" || style === "flex" || style === "splash" || style === "tri")) || (i === 1 && (style === "splash" || style === "tri"));
    if (land) seats.land = { id: land.id, ...(offX ? { off: offX } : {}) };
    for (const i of land ? [0, 1, 2].filter((i) => !fixed(i)).sort((a, b) => chosen[a].pu - chosen[b].pu) : []) {
      const was = chosen[i]; chosen[i] = land;
      if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length
        && (kind !== "plan" || !cfg.planKeepsColor || !p.top[0] || chosen.some((c) => !c.land && c.colors.includes(p.top[0])))) break;
      chosen[i] = was;
    }
  }
  // A woven bundle keeps its pair (checked below) and so always holds a card of the thread; its third card may be a seat's.
  if (kind === "thread" && !weave && !continuesThread(chosen, theme)) return null;
  if (needyUnsupported(chosen, null, cfg, p).length) return null;
  // A woven bundle that is the thread's only bundle this pick has to hold two of its cards after every swap (a seat, a
  // creature for a pool short of them, support for a build-around), or the thread has not been continued (cycle 015: with
  // most thread bundles woven, offers continuing the main thread fell to the 80% guardrail).
  // (Not when the swap was a seat's: when every slot is woven this bundle is where the land or removal spell goes.)
  if (weave && weave.form === "W1" && !opts.extra && theme && !(seats.land || seats.removal || seats.third) && !continuesThread(chosen, theme)) return null;
  // Experiment 033: companions. A companion is offered only while its rule can still be followed. A bundle that holds an
  // open companion, or that this offer builds for a pool that holds one (opts.comp), is made of cards that follow the rule:
  // each card that does not gives its place to one of the same kind, as near in cost as the rule allows and no rarer.
  let compRule = null, compOk = false;
  if (cfg.companions) {
    const fresh = chosen.find((c) => c.companion && !state.pool.includes(c));
    if (fresh && !companionOpen(fresh.companion, deckOf(state), cfg.picks - pick - 1, cfg)) return null;
    compRule = opts.comp ? opts.comp.companion : fresh ? fresh.companion : null;
    if (compRule) {
      const cpool = [...deckOf(state), ...(fresh ? [fresh] : [])];
      const ok = (x, rest) => followsCompanion(compRule, x, [...cpool, ...rest]);
      for (let i = 0; i < chosen.length; i++) {
        const was = chosen[i];
        const rest = chosen.filter((x) => x !== was);
        if (ok(was, rest) || was === fresh) continue;
        const from = was.land ? cached("lands", () => unseen(ix.lands)).filter((l) => l.roles.includes("fixing") === was.roles.includes("fixing") && (!l.colors.length || l.colors.every((x) => colors.includes(x)))) : inColors(colors).filter((x) => !x.land && x.creature === was.creature);
        const list = from.filter((x) => !chosen.includes(x) && !x.companion && (!isRare(x) || isRare(was)) && ok(x, rest)
          && !mustHave(x).some((m) => supportFor(m, p) === 0 && !rest.some((o) => contributes(o, m))));
        const sw = weightedPick(r, list, (x) => (x.land ? 1 : nw(x)) / (1 + Math.abs(x.cmc - was.cmc)));
        if (!sw) continue;
        chosen[i] = sw;
        if (lonelyNeedy(chosen, p).alone.length || needyUnsupported(chosen, null, cfg, p).length || (kind === "thread" && !weave && !continuesThread(chosen, theme))
          || (weave && (was.id === weave.lead || was.id === weave.with))
          || ["land", "removal", "third", "nod"].some((k) => seats[k] && seats[k].id === was.id)) chosen[i] = was;
      }
      compOk = chosen.every((x, i) => ok(x, chosen.filter((y) => y !== x)));
    }
  }
  // Experiment 032: a weak card with nothing that specifically works with it gives its place to a card of the same kind
  // and about the same cost that is either not weak or has such a tie ("a 2 drop with abilities" in place of Grizzly Bears).
  // The card that comes instead is no rarer than the one it replaces: without that the synergy drafter's decks with 2 to 5
  // rares fell from 63% to 57% (300 drafts, guardrail 60%): one swap in eight put a rare in a common's place.
  let bareN = 0;
  if (cfg.weakNeedsReason) {
    const wk = cfg.weakNeedsReason;
    const bare = (c, cards) => bareWeak(c, { cards, seats }, p, cfg, ix, wk);
    for (let i = 0; i < chosen.length; i++) {
      const was = chosen[i];
      if (!bare(was, chosen) || (seats.nod && seats.nod.id === was.id)) continue; // a nod answers what a just-taken card points at: it stays
      const rest = chosen.filter((x) => x !== was);
      const list = inColors(colors).filter((x) => !x.land && !chosen.includes(x) && x.creature === was.creature && Math.abs(x.cmc - was.cmc) <= 1 && (cfg.weakNeedsReason.rarer || !isRare(x) || isRare(was)) && (!compRule || followsCompanion(compRule, x, [...deckOf(state), ...rest])) && !bare(x, [...rest, x])
        && !mustHave(x).some((m) => supportFor(m, p) === 0 && !rest.some((o) => contributes(o, m))));
      const sw = weightedPick(r, list, (x) => nw(x) / (1 + Math.abs(x.cmc - was.cmc)));
      if (sw) {
        chosen[i] = sw;
        if (lonelyNeedy(chosen, p).alone.length || needyUnsupported(chosen, null, cfg, p).length || (kind === "thread" && !weave && !continuesThread(chosen, theme))
          || (weave && (was.id === weave.lead || was.id === weave.with))
          || (kind === "plan" && cfg.planKeepsColor && p.top[0] && !chosen.some((c) => !c.land && c.colors.includes(p.top[0])))) chosen[i] = was;
      }
    }
    bareN = chosen.filter((c) => bare(c, chosen)).length;
  }
  const built = { kind, style, colors, splash, theme, cards: chosen };
  if (cfg.weakNeedsReason) built.bare = bareN;
  if (compRule) built.comp = { rule: compRule, ok: compOk && chosen.every((x) => followsCompanion(compRule, x, [...deckOf(state), ...chosen.filter((y) => y !== x)])) };
  const here = (x) => x && chosen.some((c) => c.id === x.id);
  built.seats = { support: (seats.support || []).filter(here), nod: here(seats.nod) ? seats.nod : null, color: here(seats.color) ? seats.color : null, removal: here(seats.removal) ? seats.removal : null, third: here(seats.third) ? seats.third : null, land: here(seats.land) ? seats.land : null };
  if (weave) { if (!chosen.some((c) => c.id === weave.lead) || !chosen.some((c) => c.id === weave.with)) return null; built.weave = weave; } // a later swap took the pair apart
  return built;
}

export function offColorValue(pick, cfg = DEFAULT_CONFIG) {
  return (cfg.offColorByPick.find((x) => pick < x.until) || cfg.offColorByPick[cfg.offColorByPick.length - 1]).v;
}

export function fitValue(c, plan, cards, pick, cfg = DEFAULT_CONFIG) {
  if (!plan || plan.length < 2 || fits(c, plan)) return 1;
  const off = offColorValue(pick, cfg);
  const sc = splashColor(c, plan);
  if (sc && cards.some((x) => x !== c && fixesFor(x, sc))) return Math.max(off, cfg.splashValue);
  return off;
}

// Model of a typical player's value for a bundle; the balancer evens offers out against it.
// power=true ignores synergy (a raw-power drafter).
export function bundleValue(bundle, pool, pick, cfg = DEFAULT_CONFIG, power = false) {
  const all = pool.concat(bundle.cards);
  const p = profile(all, cfg);
  const plan = pick >= 3 ? profile(pool, cfg).top : [];
  let v = 0;
  for (const c of bundle.cards) v += Math.pow(power ? c.pu : effValue(c, p), cfg.valueExp) * fitValue(c, plan, all, pick, cfg);
  return v;
}

export function nextOffer(state) {
  const { r, cfg } = state;
  const pick = state.pick;
  const phase = cfg.phases.find((ph) => pick < ph.until) || cfg.phases[cfg.phases.length - 1];
  const template = shuffle(r, phase.templates[Math.floor(r() * phase.templates.length)]);
  const main = state.main = mainDeck(state);
  const p = profile(main, cfg, { curated: main.length < state.pool.length });
  state.wcache = new Map();
  state.ix = buildIndex(state.cards, cfg);
  state.colorCache = new Map();
  state.sampled = new Map();
  const fallback = { open: "open", pivot: "open", spike: "plan", plan: "toolkit", toolkit: "plan", flex: "plan", splash: "flex" };
  NO_THREAD = cfg.broadExtra && cfg.broadExtra.length ? new Set(cfg.broadExtra) : null;
  MAIN_TIE = cfg.mainTie || null;
  setMuted(state.offCards ||= state.cards.filter((c) => (c.offc && hasBase(c)) || c.hyBase), p, cfg);
  USE_STRONG = !!cfg.strongNeeds; SPECIFIC_FIRST = !!cfg.specificFirst; LIGHT_GAP = cfg.lightGap ? { pu: cfg.lightGap.pu, gap: cfg.needyGap } : null; SUPPORT_LEVELS = !!cfg.supportLevels; state.mainFam = null;
  // Keep the thread going (Alex): while the pool has a build-around asking for something, one bundle is mostly that thing,
  // and right after the thread starts two bundles are, in different colors, so there is more than one way to follow it.
  const threadPlan = [];
  if (cfg.threadSlot) {
    const plan = p.top.length === 2 ? p.top : null;
    // Experiment 060 (four critics, cycle 025: "an all-red bundle for white-blue at pick 6", "three green cards for white-black"):
    // before the pivot window closes a theme's bundle came in any pair its cards allowed, so a deck already in two colors
    // was dealt a theme bundle it could not cast in two of five offers at picks 5 and 6. A deck is settled when every
    // nonland card of its main deck is castable in its two colors; its theme bundles then come in those colors, as they do
    // from pick 7. One card of another color in the main deck keeps the deck open (Alex, 24 Dec 2026: "less decisive about
    // locking me into only my two colors if I have a third, fourth, or fifth color also in my main deck"). At four in five
    // cards the rule worked as well but fewer decks ended with a third color (45% of late offers to 29%), so it is not that.
    const nonl = main.filter((c) => !c.land), settled = !!(cfg.settledEarly && plan && pick >= cfg.settledEarly.from && pick < cfg.pivotUntil && nonl.length
      && nonl.filter((c) => fits(c, [...plan, ...Object.keys(p.wide || {})])).length >= cfg.settledEarly.share * nonl.length);   // a three-color card's third color, and a color kept on purpose (experiment 059), come by their own seat and do not reopen the deck (critic C05, cycle 026: a white-black deck that kept a white-blue-black card was dealt three blue-black bundles)
    const owners = (t) => deckOf(state).filter((c) => (c.ps > c.pu && (c.gapNeeds || c.requires).includes(t)) || (c.copies && "card:" + nameKey(c) === t) || ((t.startsWith("tribe-") || isTypeWant(t)) && c.requires.includes(t)));
    // After the pivot window a thread whose cards are outside the player's two colors has been left behind.
    const th = [...seatThreads(deckOf(state), cfg, true)].filter((t) => !plan || (pick < cfg.pivotUntil && !settled) || owners(t).some((c) => fits(c, plan)))
      // Experiment 043: late, a creature type keeps a bundle of its own only while a card of the deck is still short of it
      // (a real gap) or the deck holds three creatures of it. A rider ("if it's a Cat, it gains first strike") on a card
      // with equal scores is followed when it is taken and then let go (critics C04, C05 and C06, cycle 020).
      .filter((t) => !cfg.weaveStake || pick < cfg.weaveStake.from || !t.startsWith("tribe-") || p.demand[t] > 0 || supportFor(t, p) >= 3 || !(state.threadsSeen || new Set()).has(t));
    // A thread is fresh when the pool has just started on it, and a tag of a family the pool already follows is not that.
    const seenFam = new Set([...(state.threadsSeen || new Set())].map(familyOf));
    const fresh = th.filter((t) => !(state.threadsSeen || new Set()).has(t) && !(cfg.threadFamilies && seenFam.has(familyOf(t))));
    state.threadsSeen = new Set(th);
    if (th.length) {
      // Give up the slot that does least for the deck being built: an off-plan one first, the on-plan bundle last.
      // (Taking the "plan" slot first cost the power drafter 8 points of viable decks: experiment 004, first way.)
      const give = { pivot: 0, flex: 1, splash: 2, open: 3, spike: 4, toolkit: 5, plan: 6 };
      // Splashes are offered occasionally (Alex, 4 Dec 2026): some of the time the splash bundle keeps its seat and the
      // thread takes the next one. Without this the thread took it every time (one splash bundle in 480 offers, critic C05).
      if (cfg.splashKeep && r() < cfg.splashKeep) give.splash = 5.5;
      if (cfg.flexKeep && r() < cfg.flexKeep) give.flex = 5.2; // the same for a flex bundle (experiment 014)
      const order = template.map((k, i) => i).sort((a, b) => give[template[a]] - give[template[b]]);
      const usedCols = [];
      // By weight: the first slot goes to the thread most of the pool is in; a thread that just started gets the second
      // slot (both slots when it is also the strongest, so there are two ways to follow it).
      const keyT = cfg.mainTie ? keyThreads(deckOf(state)) : null, topS = keyT ? Math.max(0, ...th.map((x) => threadStrength(deckOf(state), x))) : 0;
      let strong = cfg.threadByWeight ? weightedPick(r, th, (x) => { const v = threadStrength(deckOf(state), x); return Math.pow(v, cfg.threadPow || 3) * (keyT && keyT.has(x) && v >= topS * (1 - cfg.mainTie.within) ? cfg.mainTie.boost : 1); }) : null;
      if (cfg.mainNoSkip && strong) {
        const top = th.reduce((a, b) => (threadStrength(deckOf(state), b) > threadStrength(deckOf(state), a) ? b : a));
        if (strong !== top && state.mainSkipped === top) strong = top;
        state.mainSkipped = strong !== top ? top : null;
      }
      // Experiment 046 (critics, cycle 021): late, the deck's second theme gets a bundle of its own some of the time. Only
      // the strongest thread was planned for, by the cube of its strength, so a deck with nine Giants and two Giant payoffs
      // saw a Giant in one late offer in four once "artifacts" had more cards behind it.
      let second = null;
      if (cfg.secondThread && !fresh.length && strong && pick >= cfg.secondThread.from && !strong.startsWith("card:") && r() < cfg.secondThread.rate) {
        const f0 = familyOf(strong), deck = deckOf(state);
        const cand = th.filter((x) => familyOf(x) !== f0 && !x.startsWith("card:")).map((x) => [x, threadStrength(deck, x)]).filter(([, v]) => v >= cfg.secondThread.min).sort((x, y) => y[1] - x[1]);
        // By strength among them, a creature type or card type counting double: every theme the critics saw starved was one
        // (Wurms, Zombies, Giants, Rats, Shrines, Heroes), and it is what a player reads as "my deck".
        if (cand.length) second = weightedPick(r, cand, ([x, v]) => v * ((x.startsWith("tribe-") && x !== "tribe-any") || isTypeWant(x) ? 2 : 1))[0];
      }
      state.lastSecond = second ? [strong, second] : null;
      for (let n = 0; n < (fresh.length || second ? 2 : 1); n++) {
        const t = cfg.threadByWeight ? (n === 0 ? strong : second || weightedPick(r, fresh, (x) => threadStrength(deckOf(state), x)))
          : weightedPick(r, fresh.length ? fresh : th, (x) => (p.demand[x] ? 2 : 1));
        const colorsFor = (t, used) => {
          if (plan && (pick >= cfg.pivotUntil || settled)) return plan;
          const cols = [...new Set(owners(t).flatMap((c) => (cfg.hybridOwn && c.alt && plan && fits(c, plan) ? c.colors.filter((x) => plan.includes(x)) : c.colors)))];   // critic C04, cycle 026: an all-blue bundle for a red-white-green deck off the hybrid symbol of Call the Skybreaker
          const opts = pairs.filter((pr) => (cols.length <= 2 ? cols.every((x) => pr.includes(x)) : pr.every((x) => cols.includes(x))) && !used.includes(pr.join("")));
          // Experiment 025 (critics C03 in cycles 009 and 010: cycling, then venture, continued only in colors the pool was not in).
          return weightedPick(r, opts, (pr) => { const k = pr.filter((x) => p.top.includes(x)).length; return cfg.threadOwnColors && p.top.length ? cfg.threadOwnColors[k] : 1 + 2 * k; });
        };
        const colors = colorsFor(t, usedCols);
        if (!colors) continue;
        usedCols.push(colors.join(""));
        // If no bundle can be built for this thread (a small theme runs out of unseen cards: critic C03 saw no venture
        // card after pick 5 with 13 of 15 cards in it), the seat goes to the pool's next threads, strongest first.
        const others = () => th.filter((x) => x !== t).map((x) => [x, threadStrength(deckOf(state), x)]).sort((a, b) => b[1] - a[1]).slice(0, 3)
          .map(([x]) => ({ theme: x, colors: colorsFor(x, []) })).filter((x) => x.colors);
        threadPlan.push({ slot: order[n], theme: t, colors, others });
      }
      // Experiment 028: some of the time the thread comes woven into two or three bundles, each with one or two of its
      // cards and a second synergy, instead of one bundle of three. Not when the thread has just started (then two bundles
      // of it come anyway) and not for a set of copies.
      if (cfg.threadWeave && threadPlan.length === 1 && !fresh.length && !threadPlan[0].theme.startsWith("card:") && r() < cfg.threadWeave.rate) {
        const tp = threadPlan[0], more = r() < cfg.threadWeave.three ? 2 : 1;
        tp.weave = "W1"; tp.side = th.filter((x) => x !== tp.theme);
        for (let n = 1; n <= more && n < order.length; n++) threadPlan.push({ slot: order[n], theme: tp.theme, colors: tp.colors, others: () => [], weave: n === 1 && r() < (cfg.themeRoom ? cfg.themeRoom.both : cfg.threadWeave.both) ? "W1" : "W2", extra: true, side: tp.side });
      } else if (cfg.threadWeave && cfg.threadWeave.withFresh && threadPlan.length === 2 && threadPlan[0].theme !== threadPlan[1].theme && !fresh.includes(threadPlan[0].theme) && !threadPlan[0].theme.startsWith("card:") && r() < cfg.threadWeave.withFresh) {
        // A thread that has just started still gets a whole bundle of its own, but that no longer stops the pool's main
        // thread from coming woven beside it (cycle 015: half of all offers to a pool with a thread held a newly started
        // one, and in those the main thread always came as a bundle of three; five critics counted six such offers in ten).
        const tp = threadPlan[0];
        tp.weave = "W1"; tp.side = th.filter((x) => x !== tp.theme && x !== threadPlan[1].theme);
      }
      if (second && threadPlan.length === 2 && threadPlan[1].theme === second) {
        // The main thread comes woven beside the second theme's bundle, so the offer still holds at most one bundle that is
        // all one theme; after a whole bundle last offer the second theme comes woven too.
        const [a, b] = threadPlan;
        b.second = true;
        if (!a.weave) { a.weave = "W1"; a.side = th.filter((x) => x !== a.theme && x !== b.theme); }
        if (state.lastWhole && !b.weave) { b.weave = "W1"; b.side = th.filter((x) => x !== a.theme && x !== b.theme); }
      }
      if (cfg.themeRoom && threadPlan.length === 2 && fresh.length) {
        const [a, b] = threadPlan;
        // Two bundles for the thread that just started: one whole, one with a single card of it beside another synergy.
        if (a.theme === b.theme && !a.theme.startsWith("card:")) { b.weave = "W2"; b.extra = true; b.side = th.filter((x) => x !== a.theme);
          if (cfg.wholeRun && !a.weave && r() >= cfg.wholeRun.startRate) { a.weave = "W1"; a.side = th.filter((x) => x !== a.theme); } }
        // A whole bundle last offer: this offer's new thread comes woven too, two of its cards beside a second synergy.
        else {
          if (state.lastWhole && !b.weave && !b.theme.startsWith("card:")) { b.weave = "W1"; b.side = th.filter((x) => x !== a.theme && x !== b.theme); }
          if (cfg.wholeRun && !b.weave && !b.second && !b.theme.startsWith("card:") && r() >= cfg.wholeRun.startRate) { b.weave = "W1"; b.side = th.filter((x) => x !== a.theme && x !== b.theme); }
          // `lead`: beside a new thread's own bundle the pool's main thread comes woven, two of its cards and a second
          // synergy, so one offer holds at most one bundle that is all one theme.
          if (cfg.themeRoom.lead && !a.weave && !a.theme.startsWith("card:")) { a.weave = "W1"; a.side = th.filter((x) => x !== a.theme && x !== b.theme); }
        }
      }
      if (cfg.themeRoom && threadPlan.length === 1 && !threadPlan[0].weave && state.lastWhole && !threadPlan[0].theme.startsWith("card:")) { threadPlan[0].weave = "W1"; threadPlan[0].side = th.filter((x) => x !== threadPlan[0].theme); }
      // Experiment 049: a theme that had a bundle all its own in each of the last two offers comes woven this time.
      if (cfg.wholeRun) { const hist = state.wholeHist || [], ban = hist.length >= 2 ? hist[hist.length - 1].filter((f) => hist[hist.length - 2].includes(f)) : [];
        const anyBan = !!(cfg.wholeRun.any && hist.length >= 2 && hist[hist.length - 1].length && hist[hist.length - 2].length);
        for (const tp of threadPlan) if (!tp.weave && !tp.theme.startsWith("card:") && (anyBan || ban.includes(wholeFam(tp.theme)))) { tp.weave = "W1"; tp.side = th.filter((x) => x !== tp.theme && wholeFam(x) !== wholeFam(tp.theme)); } }
      state.mainFam = cfg.themeRoom && threadPlan.length && !threadPlan[0].theme.startsWith("card:") ? familyOf(threadPlan[0].theme) : null;
    }
  }
  // "Sooner rather than later" (Alex, 4 Dec 2026): a card taken in the last two picks whose text points at something the
  // pool has nothing else for gets a nod, one card that supplies it, in up to two of this offer's ordinary bundles.
  const nods = [];
  if (cfg.wantNod) {
    state.nodded ||= new Set();
    const live = new Set(threadPlan.map((x) => x.theme));
    for (const c of deckOf(state).slice(-6).reverse()) for (const t of c.requires) {
      if (nods.length >= 2) break;
      if (GENERIC.has(t) || t.startsWith("devotion-") || live.has(t) || state.nodded.has(t) || nods.some((n) => n.tag === t)) continue;
      if (deckOf(state).some((x) => x !== c && contributes(x, t))) continue;
      nods.push({ tag: t, cols: c.colors });
    }
  }
  // The land seat: one bundle of this offer, not a thread bundle, carries a fixing land.
  // A slot can carry a seat (land, removal, third color, a nod) unless a full thread bundle has it. When every slot of
  // the offer is woven, the first woven bundle carries seats too (cycle 014: with more weaving, drafts that saw a fixing
  // land in two or fewer offers rose to 8% for one drafter and the removal seat began to miss).
  const anyFree = template.some((k, i) => !threadPlan.some((x) => x.slot === i && !x.extra));
  const seatOk = (i) => (anyFree ? !threadPlan.some((x) => x.slot === i && !x.extra) : threadPlan.some((x) => x.slot === i && x.weave));
  let landSlot = -1;
  // Experiment 027: the seat's chance goes by how long ago a fixing land was last on offer, so lands come evenly.
  // Experiment 034: a pool that holds a card asking for fixing sees the seat more often (Alex, 15 Dec 2026: "add a fixing need").
  const fixAsk = cfg.fixingPull ? deckOf(state).filter((c) => c.requires.includes("fixing")) : [];
  // Experiment 054 (Alex, 23 Dec 2026: "two-color decks should see dual lands or fixing lands in their colors (could be a
  // dual land or something like Evolving Wilds, City of Brass, etc)"). A deck settled in two colors that has seen no land
  // for both of them by offer `first`, or fewer than two by offer `second`, gets the land seat, and the seat brings only
  // such a land. Until then the seat goes on as before.
  const needOwn = !!(cfg.ownLands && p.top.length === 2 && (((state.ownLand | 0) < 1 && pick >= cfg.ownLands.first) || ((state.ownLand | 0) < 2 && pick >= cfg.ownLands.second)));
  const landRoll = cfg.landSeat && pick >= 1 && r() < Math.min(0.95, (cfg.landPace ? cfg.landPace[Math.min(state.sinceLand ?? 1, cfg.landPace.length - 1)] : cfg.landSeat) * (fixAsk.length ? cfg.fixingPull.mult : 1));
  // Experiment 057: while the deck holds a card with an off color and nothing that makes it, the land seat is called for a
  // way to make that color: at `rate` an offer, until `tries` offers have carried one (after that the drafter has said no).
  let offFix = null;
  if (cfg.offColor && cfg.offColor.fix && cfg.landSeat && pick >= 1 && p.top.length === 2 && Object.keys(p.offWant).length) {
    const deck = deckOf(state), want = Object.keys(p.offWant).filter((x) => deck.filter((c) => fixesFor(c, x)).length < (cfg.offColor.fix.sources || 1) && (((state.offFix || {})[x]) | 0) < cfg.offColor.fix.tries); // one land that picks a color is not "the ability to pay" (critic C01, cycle 025: Strangling Soot beside Crossroads Village)
    if (want.length && r() < cfg.offColor.fix.rate) offFix = want.sort((a, b) => p.offWant[b] - p.offWant[a])[0];
  }
  const landMode = offFix ? "off:" + offFix : needOwn ? "own" : true;
  if (landRoll || (needOwn && cfg.landSeat) || offFix) {
    // Once the pool has two colors the land goes in a bundle of those colors, not in the pivot bundle (critic C05: an
    // on-color land came with two off-color cards).
    const earlyOwn = cfg.landEarlyOwn && pick < 3 && p.top.length;
    const lw = { flex: 3, splash: 0, pivot: p.top.length === 2 && pick >= 3 ? 0.2 : 2, open: earlyOwn ? 0.7 : 2, spike: 1.5, toolkit: 2, plan: earlyOwn ? 4 : 2 };
    landSlot = weightedPick(r, template.map((k, i) => i).filter((i) => seatOk(i)), (i) => lw[template[i]] ?? 1) ?? -1;
  }
  // The removal seat (experiment 023): while the pool has no removal, one ordinary bundle carries one it can cast.
  let remSlot = -1;
  if (cfg.removalSeat && p.removal < 1 && p.top.length && pick >= cfg.removalSeat.from && pick <= cfg.removalSeat.until && r() < cfg.removalSeat.rate) {
    const rw = { plan: 3, toolkit: 3, flex: 2, spike: 1, open: 0.5, pivot: 0.1, splash: 0 };
    remSlot = weightedPick(r, template.map((k, i) => i).filter((i) => i !== landSlot && seatOk(i)), (i) => rw[template[i]] ?? 1) ?? -1;
  }
  // The third-color seat (experiment 026): from the pivot window on, a pool with a real third color sees a card of it.
  let thirdSlot = -1;
  const heldOnly = (x) => !!(p.heldBy && p.heldBy[x]) && !(p.wideBy && p.wideBy[x]);
  const wideCols = cfg.wideColors && p.top.length === 2 && pick >= cfg.wideColors.from ? Object.keys(p.wide || {}).filter((x) => !heldOnly(x) || pick >= cfg.heldColors.from) : [];
  const t3o = wideCols.length ? weightedPick(r, wideCols, (x) => p.wide[x] + p.color[x]) : cfg.thirdSeat && p.top.length === 2 && pick >= cfg.pivotUntil ? realThird(p, cfg) : null;
  if (t3o && r() < (wideCols.length ? (heldOnly(t3o) ? cfg.heldColors.seat : cfg.wideColors.rate) : cfg.thirdSeat)) {
    const tw = { plan: 1, toolkit: 3, flex: 3, spike: 2, splash: 0 };
    thirdSlot = weightedPick(r, template.map((k, i) => i).filter((i) => i !== remSlot && seatOk(i)), (i) => tw[template[i]] ?? 1) ?? -1;
  }
  // Companions (experiment 033): while the pool holds a companion whose rule can still be followed, some bundles of the
  // offer are made wholly of cards that follow it, so the drafter can keep to it for the rest of the draft if they want to.
  let comp = null, compSlots = [];
  if (cfg.companions) {
    comp = deckOf(state).find((c) => c.companion && companionOpen(c.companion, deckOf(state), cfg.picks - pick, cfg)) || null;
    if (comp) {
      const cw = { plan: 6, toolkit: 5, spike: 4, flex: 2, open: 1, splash: 0.5, pivot: 0 };
      compSlots = template.map((k, i) => i).sort((a, b) => (cw[template[b]] ?? 1) - (cw[template[a]] ?? 1) || a - b).slice(0, cfg.companions.bundles ?? 2);
    }
  }
  const withComp = (o, slot) => (comp && compSlots.includes(slot) ? { ...o, comp } : o);
  const compHeld = (cands, slot) => { if (!comp || !compSlots.includes(slot)) return cands; const h = cands.filter((b) => b.comp && b.comp.ok); return h.length ? h : cands; };
  const nodFor = (slot) => { const free = template.map((k, i) => i).filter((i) => seatOk(i)); const n = free.indexOf(slot); return n >= 0 && nods[n] ? { nod: nods[n] } : {}; };
  const regular = (kind, slot = -1) => {
    let k = kind;
    const cands = [];
    for (let tries = 0; tries < 3 && !cands.length; tries++, k = fallback[k]) {
      for (let i = 0; i < cfg.maxAttemptsPerSlot && heldCount(cands, slot) < cfg.candidatesPerSlot; i++) {
        const b = buildBundle(state, k, p, withComp({ ...nodFor(slot), land: slot === landSlot ? landMode : false, removal: slot === remSlot, third: slot === thirdSlot ? t3o : null }, slot));
        if (b) { b.value = bundleValue(b, deckOf(state), pick, cfg); cands.push(b); }
      }
    }
    return cands;
  };
  // A seat that fired is kept (experiment 031): the swap that puts the seat's card into a bundle fails for some of the
  // slot's candidates (the card it would replace is holding up a build-around), and the offer used to pick among all of
  // them. When any candidate holds the seat's card, only those stay. (Cycle 014: a fired land seat ended with a fixing
  // land in 69% of ordinary bundles and 56% of woven ones.)
  // ... and a slot with a seat goes on building until it has a full set of candidates that hold it, so the offer is still
  // chosen for balance among as many bundles as any other slot's (without this, lopsided offers rose from 2% to 3%).
  const holdsSeats = (b, slot) => (slot !== landSlot || (b.seats && b.seats.land)) && (slot !== remSlot || (b.seats && b.seats.removal)) && (slot !== thirdSlot || (b.seats && b.seats.third));
  const heldCount = (cands, slot) => (cfg.seatKept && (slot === landSlot || slot === remSlot || slot === thirdSlot) ? cands.filter((b) => holdsSeats(b, slot)).length : cands.length);
  const keepSeats = (cands, slot) => {
    if (!cfg.seatKept) return cands;
    let out = cands;
    for (const [k, sl] of [["land", landSlot], ["removal", remSlot], ["third", thirdSlot]]) if (sl === slot) { const held = out.filter((b) => b.seats && b.seats[k]); if (held.length) out = held; }
    return out;
  };
  const slots = template.map((kind, slot) => {
    const tp = threadPlan.find((x) => x.slot === slot);
    const cands = [];
    for (const alt of tp ? [tp, null] : []) {
      for (const use of alt ? [alt] : tp.others()) {
        for (let i = 0; i < cfg.maxAttemptsPerSlot && heldCount(cands, slot) < cfg.candidatesPerSlot; i++) {
          // A woven bundle that took an ordinary slot still carries that slot's seats: its third card gives way to them.
          const b = buildBundle(state, "thread", p, withComp(use.extra || (use.weave && !anyFree) ? { ...use, ...nodFor(slot), land: slot === landSlot ? landMode : false, removal: slot === remSlot, third: slot === thirdSlot ? t3o : null } : use, slot));
          if (b) { b.value = bundleValue(b, deckOf(state), pick, cfg); cands.push(b); }
        }
        if (cands.length) break;
      }
      if (cands.length) break;
    }
    const kept = keepSeats(cands.length ? cands : regular(kind, slot), slot);
    // Experiment 032: when any candidate has no bare weak card, only those are offered.
    const held = compHeld(kept, slot);
    const clean = cfg.weakNeedsReason ? held.filter((b) => !b.bare) : held;
    return clean.length ? clean : held;
  });
  // Experiment 044: is a bundle three cards of the main thread's family, whatever theme it was built for?
  const mtag = cfg.oneWhole && main.length ? mainThread(main) : null, mfam = mtag ? familyOf(mtag) : null, allMainMemo = new Map();
  const allMain = (x) => { if (!allMainMemo.has(x)) allMainMemo.set(x, x.cards.filter((c) => contributes(c, mtag) || c.requires.some((t) => familyOf(t) === mfam)).length === 3); return allMainMemo.get(x); };
  // Experiment 049: a bundle that is all one theme of the deck's (by what is in it), and the themes that had one in each
  // of the last two offers: a third in a row counts against the offer.
  const wholeMemo = new Map();
  const wholeOf = (x) => { if (!wholeMemo.has(x)) wholeMemo.set(x, wholeFamilies(x.cards, main, cfg)); return wholeMemo.get(x); };
  const hist = state.wholeHist || [], banned = cfg.wholeRun && hist.length >= 2 ? hist[hist.length - 1].filter((f) => hist[hist.length - 2].includes(f)) : [];
  // Experiment 058: with `any`, two offers running that each held a whole bundle ban every family for this one.
  const anyBan = !!(cfg.wholeRun && cfg.wholeRun.any && hist.length >= 2 && hist[hist.length - 1].length && hist[hist.length - 2].length);
  const isBan = (fams) => (anyBan ? fams.length > 0 : fams.some((f) => banned.includes(f)));
  const combine = () => {
    const out = [];
    for (const a of slots[0]) for (const b of slots[1]) for (const c of slots[2]) {
      const ids = new Set([...a.cards, ...b.cards, ...c.cards].map((x) => x.id));
      if (ids.size < 9) continue;
      const vals = [a.value, b.value, c.value];
      const mean = (vals[0] + vals[1] + vals[2]) / 3;
      const spread = (Math.max(...vals) - Math.min(...vals)) / mean;
      const sig = (x) => x.colors.join() + x.style;
      const wsig = (x) => (x.weave ? x.weave.tag : null); // two woven bundles should pull at two different threads
      const same = [a, b, c].filter((x, i, arr) => arr.findIndex((y) => sig(y) === sig(x)) !== i).length + [a, b, c].filter((x, i, arr) => wsig(x) && arr.findIndex((y) => wsig(y) === wsig(x)) !== i).length * 2;
      out.push({ bundles: [a, b, c], spread: spread + same * 0.15 + (cfg.oneWhole && mtag && [a, b, c].filter(allMain).length >= 2 ? cfg.oneWhole : 0) + ((banned.length || anyBan) && [a, b, c].some((x) => isBan(wholeOf(x))) ? cfg.wholeRun.run : 0) });
    }
    return out;
  };
  let combos = combine();
  // Thread bundles draw on a small set of cards and can collide with each other: give the slots back, last first, until an offer exists.
  for (const tp of threadPlan.slice().reverse()) {
    if (combos.length) break;
    slots[tp.slot] = compHeld(keepSeats(regular(template[tp.slot], tp.slot), tp.slot), tp.slot);
    combos = combine();
  }
  if (!combos.length) throw new Error("could not build an offer at pick " + pick);
  // Experiment 049: when another offer exists, one holding a bundle that is all a theme for the third time running is set aside.
  if (banned.length || anyBan) { const clean = combos.filter((x) => !x.bundles.some((b) => isBan(wholeOf(b)))); if (clean.length) combos = clean; }
  combos.sort((x, y) => x.spread - y.spread);
  const ok = combos.filter((x) => x.spread <= combos[0].spread + cfg.balanceTolerance);
  const chosen = ok[Math.floor(r() * ok.length)];
  for (const b of chosen.bundles) for (const c of b.cards) state.seen.add(c.id);
  if (cfg.sameName) {
    const asker = main.find((c) => dupNeed(c)), need = asker && dupNeed(asker);
    if (asker && !chosen.bundles.some((b) => b.cards.some((c) => c.dup)) && r() < cfg.sameName.rate) {
      const base = dupBase(need), src = weightedPick(r, main.filter((x) => x !== asker && !x.land && !x.copyOf && !x.copies && contributes(x, base) && !state.pool.some((y) => y.copyOf === x.id)), (x) => x.pu);
      // In a bundle that is not woven or a thread's own, the least valuable card that holds no seat and that no card beside
      // it leans on gives way.
      const seatIds = (x) => new Set(Object.values(x.seats || {}).flat().filter(Boolean).map((c) => c.id));
      let b = src && !cfg.sameName.any && chosen.bundles.find((x) => !x.weave && x.kind !== "thread" && x.cards.every((c) => !mustHave(c).length) && x.cards.some((c) => !c.land && !seatIds(x).has(c.id)));
      if (b) { const ok = b.cards.map((c, i) => i).filter((i) => !b.cards[i].land && !seatIds(b).has(b.cards[i].id)), k = ok.reduce((m, i) => (effValue(b.cards[i], p, cfg) < effValue(b.cards[m], p, cfg) ? i : m), ok[0]); b.cards[k] = duplicateOf(src); b.dupFor = asker.name; }
      // Experiment 052 (Alex, 21 Dec 2026: "Second copies can probably happen more often yeah"): late in a draft nearly
      // every bundle is a theme's own or woven, and the step above found no place in four offers of five. With `any`, such
      // a bundle can carry the copy too: the least valuable card that holds no seat, is not the bundle's lead, and whose
      // leaving strands no card beside it gives way.
      if (src && cfg.sameName.any) {
        const copy = duplicateOf(src); let best = null;
        // ... in a bundle whose other cards the deck can cast (critic C03, cycle 023: a copy came beside two white cards
        // for a green-blue deck), and in a plain bundle before a theme's own.
        const strays = (x, i) => (p.top.length === 2 ? x.cards.filter((y, j) => j !== i && !y.land && !fits(y, p.top)).length : 0);
        for (const x of chosen.bundles) { const seats = seatIds(x), lead = x.weave && x.weave.lead;
          for (let i = 0; i < x.cards.length; i++) { const c = x.cards[i];
            if (c.land || c.dup || seats.has(c.id) || c.id === lead || mustHave(c).length) continue;
            if (needyUnsupported(x.cards.map((y, j) => (j === i ? copy : y)), state.pool, cfg, p).length) continue;
            const v = effValue(c, p, cfg) + 10 * strays(x, i) + (x.weave || x.kind === "thread" ? 3 : 0); if (!best || v < best.v) best = { x, i, v }; } }
        if (best) { best.x.cards[best.i] = copy; best.x.dupFor = asker.name; }
      }
    }
  }
  // Experiment 049 (Alex, 19 Dec 2026: "Definitely shouldn't have a whole bundle of a theme 3+ picks in a row"): when every
  // offer that could be dealt held one, the bundle is opened up. Its least valuable card that holds no seat, is not the
  // bundle's lead and that no card beside it leans on gives way to the best card from the other candidate bundles that is
  // outside the theme. No random number is drawn here.
  if (banned.length || anyBan) for (const b of chosen.bundles) {
    const bad = wholeFamilies(b.cards, main, cfg).filter((f) => anyBan || banned.includes(f));
    if (!bad.length) continue;
    const used = new Set(chosen.bundles.flatMap((x) => x.cards.map((c) => c.id)));
    const inFam = (c) => bad.some((f) => c.requires.some((t) => wholeFam(t) === f) || c.enables.some((t) => !isBroad(t, cfg) && wholeFam(t) === f) || (f.startsWith("tribe-") && contributes(c, f)));
    const seen = new Set(), spare = [];
    for (const x of combos) for (const y of x.bundles) for (const c of y.cards) {
      if (seen.has(c.id)) continue; seen.add(c.id);
      if (!c.land && !c.dup && !used.has(c.id) && !inFam(c) && !mustHave(c).length && (c.ps - c.pu < cfg.needyGap || supportFraction(c, p) >= 0.5) && (p.top.length < 2 || fits(c, p.top))) spare.push(c);
    }
    if (!spare.length) continue;
    const inCard = spare.reduce((m, c) => (effValue(c, p, cfg) > effValue(m, p, cfg) ? c : m), spare[0]);
    const seatIds = new Set(Object.values(b.seats || {}).flat().filter(Boolean).map((c) => c.id)), lead = b.weave && b.weave.lead;
    const can = b.cards.map((c, i) => i).filter((i) => { const c = b.cards[i]; if (c.land || c.dup || seatIds.has(c.id) || c.id === lead) return false; const after = b.cards.map((x, j) => (j === i ? inCard : x)); return !needyUnsupported(after, state.pool, cfg, p).length; });
    if (!can.length) continue;
    const k = can.reduce((m, i) => (effValue(b.cards[i], p, cfg) < effValue(b.cards[m], p, cfg) ? i : m), can[0]);
    b.cards[k] = inCard; b.opened = { id: inCard.id, family: bad[0] }; state.seen.add(inCard.id);
  }
  for (const n of nods) if (chosen.bundles.some((b) => b.cards.some((c) => contributes(c, n.tag)))) state.nodded.add(n.tag);
  const offer = { pick, template, bundles: chosen.bundles, spread: chosen.spread };
  if (state.bench && state.bench.size) offer.bench = [...state.bench].filter((id) => state.pool.some((c) => c.id === id));
  // What decided this offer, kept for explainOffer (the site's "Why this?").
  offer.why = { threads: threadPlan.map((x) => ({ slot: x.slot, theme: x.theme, weave: x.weave || null, ...(x.second ? { second: true } : {}) })), nods: nods.map((n) => n.tag), landSlot, offFix, remSlot, thirdSlot, third: t3o, combos: combos.length, close: ok.length, companion: comp ? { id: comp.id, name: comp.name, slots: compSlots } : null };
  state.lastWhole = chosen.bundles.some((b) => b.kind === "thread" && !b.weave);
  if (cfg.wholeRun) state.wholeHist = [...(state.wholeHist || []), [...new Set(chosen.bundles.flatMap(wholeOf))]].slice(-3);
  for (const b of chosen.bundles) if (b.weave && b.weave.tag) state.wovenTags = [...(state.wovenTags || []), b.weave.tag].slice(-4); // the last few second threads, so the next woven bundles try others
  state.sinceLand = chosen.bundles.some((b) => b.cards.some((c) => c.land && c.roles.includes("fixing"))) ? 0 : (state.sinceLand ?? 1) + 1;
  // (Only a land for both main colors or any color counts toward the floor: critic C02, cycle 025, whose red-green deck with a
  // five-color ability was shown lands for one of its colors and an off color and never a red-green one.)
  if (p.top.length === 2 && chosen.bundles.some((b) => b.cards.some((c) => ownLandFor(c, p.top)))) state.ownLand = (state.ownLand | 0) + 1;
  if (p.top.length === 2 && Object.keys(p.offWant || {}).length) for (const x of Object.keys(p.offWant)) if (chosen.bundles.some((b) => b.cards.some((c) => fixesFor(c, x)))) (state.offFix ||= {})[x] = ((state.offFix[x]) | 0) + 1;
  state.offers.push(offer);
  return offer;
}

// ---------- explaining an offer ----------
// Plain words for the site's "Why this?" (Alex, 10 Dec 2026). Everything here is read back from what the engine recorded
// when it built the offer and from the cards' own data; nothing is drawn at random, so asking changes no later offer.

const TAG_WORDS = { "cheat-into-play": "ways to put a creature onto the battlefield without casting it", duplicate: "second copies of a card", "graveyard-types": "artifacts, enchantments and lands that put themselves into your graveyard (more card types there)", attackers: "creatures that are attacking early, and cards that make several", "hand-size": "ways to keep a full hand", "opp-draw": "ways to make the opponent draw", learn: "cards that learn", "coin-flip": "cards that flip coins", "cast-from-graveyard": "spells cast from your graveyard", "big-tokens": "big creature tokens",
  "has:card+sac-outlet|blink|kill|artifact-tokens": "ways to make a permanent leave the battlefield each turn (sacrifice, flicker, Treasure, a kill spell)", "has:permanent+gold": "multicolored permanents", blink: "ways to flicker or bounce your own permanents", "has:artifact|legendary|saga": "artifacts, legendary cards and Sagas", kill: "removal that kills", "targets-opponent": "cards that target the opponent or their things (a crime)", "valiant-abilities": "abilities that target your own creatures", "repeatable-ability": "abilities to pour mana into", "has:instant|flash|repeatable-ability": "instants and abilities to spend combat mana on", "five-color": "mana of any color", "graveyard-exile": "cards that exile from your own graveyard", "land-destruction": "land destruction", protection: "protection", "targeted-ability": "permanents with an activated or triggered ability that targets", "taps-own": "ways to tap your own creatures", "pays-life": "cards that cost you life", "self-damage": "ways to damage your own creatures", gold: "multicolored", "discounted-highcost": "big spells that can cost less", freeze: "ways to keep a permanent tapped", "land-creatures": "lands that become creatures", mutate: "mutate cards", fixing: "mana fixing", evasion: "creatures that get past blockers", spells: "instants and sorceries", tokens: "creature tokens", counters: "+1/+1 counters", graveyard: "a stocked graveyard", lifegain: "life gain",
  "sacrifice-fodder": "sacrifice fodder", landfall: "land drops", "big-creatures": "big creatures", "creature-types": "creatures of many different types", etb: "enters-the-battlefield effects", "card-draw": "card draw",
  burn: "direct damage", multicolor: "multicolor cards", snow: "snow permanents", discard: "discarding your own cards", ramp: "extra mana", legendary: "legendary cards",
  poison: "poison counters", venture: "venturing into the dungeon", morph: "face-down creatures", scry: "scrying", adventure: "Adventures", "minus-counters": "-1/-1 counters",
  heroic: "spells that target your own creatures", lessons: "Lessons", "x-spells": "X spells", oil: "oil counters", "second-spell": "two spells in one turn",
  "colorless-mana": "colorless mana", "high-toughness": "high-toughness creatures", mill: "milling yourself", interaction: "removal, counterspells and bounce",
  "tap-ability": "creatures with tap abilities", "attack-trigger": "attack triggers", transform: "transforming cards", crime: "targeting the opponent's things",
  wincon: "a way to win", bounce: "returning permanents to hand", "sac-outlet": "a way to sacrifice your own creatures", "opp-discard": "making the opponent discard",
  saboteur: "creatures that trigger on combat damage", "evasion-granting": "ways to make a creature hard to block", "death-trigger": "creatures with death triggers",
  "opp-exile": "exiling the opponent's cards", food: "Food", steal: "taking the opponent's permanents", "cast-from-exile": "casting from exile", treasure: "Treasure",
  defender: "defenders", colorless: "colorless cards", untap: "untap effects", "activated-ability": "activated abilities", noncreature: "noncreature spells",
  "counter-giver": "ways to put counters on things", "time-counters": "time counters", clues: "Clues", blood: "Blood tokens", "opp-mill": "milling the opponent",
  "mana-sink": "places to spend extra mana", modal: "modal spells", "graveyard-ability": "abilities that work from the graveyard", buff: "pump effects",
  tapper: "ways to tap creatures", ring: "the Ring", "extra-draw": "extra card draw", "empty-hand": "cards that want an empty hand", "charge-counters": "charge counters", "death-payoff": "rewards for creatures dying", "artifact-tokens": "cards that make artifact tokens", "lands-in-graveyard": "ways to put your own lands into the graveyard", "day-night": "day and night cards", "attacks-alone": "rewards for attacking alone", drain: "ways to make the opponent lose life", "top-manipulation": "ways to set up the top of your library", fliers: "fliers", "tribe-any": "creatures of one type" };
const COLOR_WORD = { W: "white", U: "blue", B: "black", R: "red", G: "green" };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const listWords = (a) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
const nameList = (l) => (l.length <= 2 ? l.map((x) => x.name).join(" and ") : l[0].name + ", " + l[1].name + " and " + (l.length - 2) + " more");
const colorWords = (cols) => (cols && cols.length ? cols.map((x) => COLOR_WORD[x] || x).join("-") : "colorless");
export function tagWords(t) {
  if (TAG_WORDS[t]) return TAG_WORDS[t];
  if (t.startsWith("card:")) return "the card " + t.slice(5).replace(/_/g, " ");
  if (t === "devotion-any") return "devotion to one color";
  if (t.startsWith("devotion-")) return "devotion to " + (COLOR_WORD[t.slice(9)] || t.slice(9));
  if (t.startsWith("tribe-")) return t.slice(6).split("|").map((k) => cap(k) + "s").join(" or ");
  if (t.startsWith("has:")) {
    // "has:goblin|goblin_token+sacrifice" reads "Goblins (or cards that make Goblin tokens) that are things to sacrifice":
    // the kind of card first, then every tag it must also carry, then the numbers.
    const f = parseHas(t), cmp = { "<=": " or less", ">=": " or more", "=": "" }, what = { mv: "mana value", pow: "power", tou: "toughness" };
    const isKind = (w) => /^(creature|artifact|enchantment|land|instant|sorcery|planeswalker|battle|legendary|snow|permanent|card|aura|equipment|vehicle|saga|basic|kindred)$/.test(w) || CREATURE_TYPES.has(w) || THING_WORD.test(w) || HAS_COLOR[w] || /^(plains|island|swamp|mountain|forest|gate|desert|cave|room|arcane)$/.test(w) || w.endsWith(" token");
    const word = (w) => (CREATURE_TYPES.has(w) || /^(treasure|food|clues?|blood|plains|island|swamp|mountain|forest)$/.test(w) ? cap(w) : w);
    const terms = f.filter((x) => x.k === "type");
    const tok = terms.filter((x) => x.alts.every((a) => a.w.endsWith(" token")));
    if (tok.length && tok.length === f.length) return "cards that make " + tok.flatMap((x) => x.alts.map((a) => cap(a.w.slice(0, -6)))).join(" or ") + " tokens";
    const kinds = [], tags = [];
    for (const x of terms) {
      if (x.w === "card" && !x.not) continue;
      const plainAlts = x.alts.filter((a) => !a.w.endsWith(" token")), tokAlts = x.alts.filter((a) => a.w.endsWith(" token"));
      if (!x.not && plainAlts.every((a) => isKind(a.w))) {
        const alt = plainAlts.map((a) => word(a.w));
        kinds.push((alt.length > 2 ? alt.slice(0, -1).join(", ") + " or " + alt[alt.length - 1] : alt.join(" or ")) + (tokAlts.length ? " cards (or cards that make " + tokAlts.map((a) => cap(a.w.slice(0, -6))).join(" or ") + " tokens)" : ""));
      } else tags.push((x.not ? "not " : "") + x.alts.map((a) => (isKind(a.w) ? word(a.w) : TAG_WORDS[a.w] || a.w.replace(/-/g, " "))).join(" or "));
    }
    const nums = f.filter((x) => x.k !== "type").map((x) => what[x.k] + " " + x.n + cmp[x.op]);
    if (!kinds.length && !nums.length && tags.length === 1 && terms.filter((x) => x.w !== "card")[0].alts.length > 2) return "any of: " + terms.filter((x) => x.w !== "card")[0].alts.map((a) => TAG_WORDS[a.w] || (a.w === "planeswalker" ? "planeswalkers" : a.w.replace(/-/g, " "))).join(", ");
    const head = kinds.length ? kinds.join(" ") + (/\)$/.test(kinds[kinds.length - 1]) ? "" : " cards") : "cards";
    return head + (tags.length ? " that are also " + tags.join(" and ") : "") + (nums.length ? (tags.length ? ", with " : " with ") + nums.join(" and ") : "");
  }
  return t.replace(/-/g, " ");
}

// A joined need, one condition at a time (Alex, 15 Dec 2026: "make it so there's an easy way to identify what a specific
// card might need using logic"): has:goblin|goblin_token+sacrifice is ["a Goblin card, or a card that makes Goblin tokens",
// "tagged sacrifice (things to sacrifice)"]. A card meets the need when it meets every part. [] for a need that is one tag.
export function needParts(t) {
  if (!t.startsWith("has:")) return [];
  const cmp = { "<=": " or less", ">=": " or more", "=": " exactly" }, what = { mv: "mana value", pow: "power", tou: "toughness" };
  const an = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
  const c0 = { keywords: ["flying", "deathtouch", "haste", "menace", "flash", "daybound", "exert", "surveil", "exhaust", "mutate", "first strike", "double strike", "vigilance", "trample", "lifelink", "reach", "defender", "hexproof", "indestructible", "ward", "morph", "disguise", "cycling", "kicker", "flashback", "convoke", "delve"] };
  const parts = parseHas(t).map((x) => {
    if (x.k !== "type") return what[x.k] + " " + x.n + cmp[x.op];
    const one = (a) => (a.w === "card" ? "any nonland card" : a.w === "permanent" ? "a permanent" : a.w.endsWith(" token") ? "a card that makes " + cap(a.w.slice(0, -6)) + " tokens"
      : HAS_COLOR[a.w] ? an(a.w) + " card" : CREATURE_TYPES.has(a.w) || THING_WORD.test(a.w) ? an(cap(a.w)) + " card"
      : /^(creature|artifact|enchantment|land|instant|sorcery|planeswalker|battle|aura|equipment|vehicle|saga)$/.test(a.w) ? an(a.w) : /^(legendary|snow|basic|kindred|colorless)$/.test(a.w) ? a.w
      : /^(plains|island|swamp|mountain|forest|gate|desert|cave|room|arcane)$/.test(a.w) ? an(cap(a.w))
      : (c0.keywords || []).includes(a.w) ? "with " + a.w : "tagged " + a.w + " (" + (TAG_WORDS[a.w] || a.w.replace(/-/g, " ")) + ")");
    return (x.not ? "not " : "") + x.alts.map(one).join(", or ");
  });
  return parts.length > 1 || /\|/.test(t) ? parts.filter((p) => p !== "any nonland card" || parts.length === 1) : [];
}

// Every point of contact between one card and a pool, in words (Alex, 10 Dec 2026: "the engine notes as many potential
// points of synergy with what's already in the pool as possible ... it should at least be tracked when I click 'why
// this'"). links: what it supplies that pool cards ask for and what it asks for that the pool supplies, most specific
// first, broad ones (any noncreature spell) marked as such. opens: what it asks for that nothing in the pool supplies
// yet, which is a thread it could start.
export function poolLinks(c, pool, p, cfg, ix) {
  const names = nameList;
  const real = (t) => !GENERIC.has(t) && !t.startsWith("devotion-");
  const links = [], opens = [];
  for (const t of new Set(pool.flatMap((x) => x.requires))) {
    if (!real(t) || !contributes(c, t)) continue;
    const askers = pool.filter((x) => x.requires.includes(t)), sp = ix ? specOf(ix, t) : 1, lt = c.light && c.light.includes(t);
    links.push({ t, w: sp < 0.5 ? sp : sp * (lt ? 0.4 : 1) + 1, text: (sp < 0.5 ? "also counts as " + tagWords(t) + " for " + names(askers) + " (a broad link: many cards do)" : "supplies " + tagWords(t) + " for " + names(askers) + (lt ? " (a small or one-off source)" : "")) });
  }
  // A generic want (big creatures, extra mana, legendary cards) is one most decks meet by accident, so it starts no
  // thread; but when a card in the pool is scored on it, a card that meets it is still a point of synergy worth saying.
  for (const t of ["big-creatures", "ramp", "legendary", "burn", "card-draw"]) {
    const askers = pool.filter((x) => x !== c && x.ps > x.pu && (x.gapNeeds || x.requires).includes(t));
    if (askers.length && contributes(c, t)) links.push({ t, w: 0.6, text: "supplies " + tagWords(t) + " for " + names(askers) });
  }
  for (const t of c.requires) {
    if (t.startsWith("devotion-")) continue;
    const have = pool.filter((x) => contributes(x, t)), same = pool.filter((x) => x.requires.includes(t));
    if (t === "tribe-any") {
      // Alex, 17 Dec 2026 (Three Tree City beside an Elephant, a Spirit and a Human Druid): "it identified that I do need
      // creatures of one type and said my pool has three creatures. But note that none of them actually share creature
      // types." What counts is the most creatures of any one type, and the type is named.
      const byType = {};
      for (const x of pool) if (x.creature) for (const k of x.changeling ? ["(any type)"] : x.subtypes) (byType[k] ||= []).push(x);
      const any = byType["(any type)"] || []; delete byType["(any type)"];
      const best = Object.entries(byType).sort((x, y) => y[1].length - x[1].length)[0];
      if (best && best[1].length + any.length >= 2) links.push({ t, w: 0.2 + Math.min(0.8, (best[1].length + any.length) / 5), text: "asks for creatures of one type: your pool has " + (best[1].length + any.length) + " " + best[0] + (best[1].length + any.length === 1 ? "" : "s") + " (" + names([...best[1], ...any]) + ")" });
      else opens.push("asks for several creatures that share a creature type (no two of yours do yet)");
      continue;
    }
    if (GENERIC.has(t)) { if (have.length >= 3 && t !== "lands") links.push({ t, w: 0.2, text: "asks for " + tagWords(t) + ": your pool has " + have.length }); continue; }
    if (have.length) links.push({ t, w: 1 + Math.min(1, have.length / 3), text: "asks for " + tagWords(t) + ": you have " + names(have) });
    else if (same.length) links.push({ t, w: 0.9, text: "asks for " + tagWords(t) + ", as " + names(same) + " " + (same.length === 1 ? "does" : "do") + " (nothing in your pool supplies it yet)" });
    else if (!(t.startsWith("card:") && contributes(c, t))) opens.push("asks for " + tagWords(t));
  }
  for (const t in cfg.likeWithLike) {
    if (t === "ramp" || !c.enables.includes(t) || links.some((l) => l.t === t)) continue;
    const like = pool.filter((x) => x.enables.includes(t));
    if (like.length) links.push({ t, w: 0.8, text: "another of your " + tagWords(t) + " cards, beside " + names(like) });
  }
  links.sort((a, b) => b.w - a.w);
  return { links, opens };
}

// Why one card sits in its bundle: how it got its seat (why), every link it has with the pool (links), and the threads it
// could start (opens).
function cardWhy(c, b, pool, p, pick, cfg, ix) {
  const why = [], sx = b.seats || {}, used = new Set();
  const real = (t) => !GENERIC.has(t) && !t.startsWith("devotion-");
  const names = nameList;
  if (sx.land && sx.land.id === c.id && sx.land.off && p.offBy && p.offBy[sx.land.off]) why.push(p.heldBy && p.heldBy[sx.land.off] && p.heldBy[sx.land.off].includes(p.offBy[sx.land.off][0]) ? "the land seat: you kept " + nameList(p.offBy[sx.land.off].slice(0, 2).map((n) => ({ name: n }))) + " in your main deck, so one bundle carries a way to make " + COLOR_WORD[sx.land.off] + " mana"
    : "the land seat: you hold " + nameList(p.offBy[sx.land.off].slice(0, 2).map((n) => ({ name: n }))) + ", which " + (p.offBy[sx.land.off].length === 1 ? "needs " : "need ") + COLOR_WORD[sx.land.off] + " mana to use in full, so one bundle carries a way to make it");
  else if (sx.land && sx.land.id === c.id) why.push(ownLandFor(c, p.top) ? "the land seat: a land for both of your colors" : "the land seat: one bundle carries a fixing land when none has been on offer for a pick or two");
  if (sx.removal && sx.removal.id === c.id) why.push("the removal seat: your pool has no removal yet, so one bundle carries a removal spell you can cast");
  if (sx.third && sx.third.id === c.id) why.push(p.heldBy && p.heldBy[sx.third.color] && !(p.wideBy && p.wideBy[sx.third.color]) ? "the third-color seat: you kept " + nameList(p.heldBy[sx.third.color].slice(0, 2).map((n) => ({ name: n }))) + " in your main deck, so one bundle carries another " + COLOR_WORD[sx.third.color] + " card"
    : "the third-color seat: your pool already holds " + (p.colorN[sx.third.color] || 0) + " " + COLOR_WORD[sx.third.color] + " cards, so one bundle carries another");
  if (sx.color && sx.color.id === c.id) why.push("swapped in so this bundle has a card of your main color, " + COLOR_WORD[p.top[0]]);
  if (sx.nod && sx.nod.id === c.id) {
    const asker = pool.find((x) => x.requires.includes(sx.nod.tag));
    why.push("brought for " + (asker ? asker.name : "a card you took") + ", which asks for " + tagWords(sx.nod.tag) + " and had nothing for it yet"); used.add(sx.nod.tag);
  }
  for (const s of sx.support || []) if (s.id === c.id) {
    const lead = b.cards.find((x) => x.id === s.for), t = lead && mustHave(lead).find((m) => contributes(c, m));
    if (lead) why.push("comes with " + lead.name + (t ? ", which needs " + tagWords(t) : "") + ": a build-around is never offered alone");
  }
  if (b.weave && b.weave.plain) { if (!(b.theme && real(b.theme) && (contributes(c, b.theme) || c.requires.includes(b.theme)))) why.push("a card that is good for your deck for its own reasons: this bundle carries your theme on " + (b.weave.form === "W1" ? "two cards" : "one card") + " and leaves the rest of it open"); }
  else if (b.weave && b.weave.with === c.id) {
    const lead = b.cards.find((x) => x.id === b.weave.lead);
    why.push(b.weave.dir === "feeds" ? "the second thread of this bundle: " + (lead ? lead.name : "the card beside it") + " supplies " + tagWords(b.weave.tag) + ", which this card asks for"
      : "the second thread of this bundle: it supplies " + tagWords(b.weave.tag) + ", which " + (lead ? lead.name : "the card beside it") + " asks for");
  }
  if (b.theme && real(b.theme) && !(b.weave && b.weave.with === c.id)) {
    const th = tagWords(b.theme), where = b.kind === "thread" ? "your pool's thread" : "this bundle's theme";
    if (b.theme.startsWith("card:")) { if (contributes(c, b.theme)) why.push("another copy for the set you started"); }
    else if (c.requires.includes(b.theme)) { why.push("on " + where + ": it asks for " + th); used.add(b.theme); }
    else if (contributes(c, b.theme)) { why.push("on " + where + ": it supplies " + th); }
  }
  const mates = {};
  for (const x of b.cards) if (x !== c && x.name !== c.name) for (const t of x.requires) if (real(t) && contributes(c, t) && !(b.weave && b.weave.with === c.id && b.weave.tag === t) && t !== b.theme && (!ix || specOf(ix, t) >= 0.5)) (mates[t] ||= []).push(x);
  for (const t in mates) why.push("supplies " + tagWords(t) + " for " + nameList(mates[t]) + " in this bundle");
  for (const t of c.requires) if (real(t) && t !== b.theme && !t.startsWith("card:") && !pool.some((x) => contributes(x, t)) && b.cards.some((x) => x !== c && contributes(x, t))) why.push("asks for " + tagWords(t) + ", which " + names(b.cards.filter((x) => x !== c && contributes(x, t))) + " in this bundle supplies");
  if (c.copies && !(b.theme || "").startsWith("card:")) why.push("a card that wants copies of itself, so it comes as a set");
  // Deck-shape reasons, the same ones that raise a card's weight when the bundle is filled.
  if (pick >= 5 && c.creature && c.cmc <= 2 && p.cheap < 4) why.push("your pool has only " + p.cheap + " cheap creature" + (p.cheap === 1 ? "" : "s"));
  if (pick >= 5 && c.roles.includes("removal") && !c.paperRem && p.removal < 3 && !(sx.removal && sx.removal.id === c.id)) why.push("your pool has only " + p.removal + " removal spell" + (p.removal === 1 ? "" : "s"));
  if (c.roles.includes("ramp") && p.topEnd >= 2 && p.ramp < 3) why.push("mana for your " + p.topEnd + " expensive cards");
  if (pick >= 3 && p.top.length === 2 && c.creature && fits(c, p.top) && p.planCreatures < cfg.creatureTarget * (pick / cfg.picks) * 1.3 - 1) why.push("your deck is short of creatures (" + p.planCreatures + " so far)");
  if (c.land && c.roles.includes("fixing") && !(sx.land && sx.land.id === c.id)) why.push(p.top.length === 2 && c.colors.length === 2 && fits(c, p.top) ? "a land in exactly your two colors" : "a land that helps cast more than one color");
  const off = p.top.length === 2 && !c.land && c.colors.length && !fits(c, p.top);
  if (off && !(sx.third && sx.third.id === c.id)) why.push(b.splash && c.colors.includes(b.splash) ? "the card from outside your colors that this bundle is built to offer" : "outside your two main colors");
  if (c.hyBase && cfg.offColor && cfg.offColor.tags && MUTED && MUTED.has(c.id)) { const x = hyLack(c, p.top, p.wide); if (x) why.push("its " + ({ W: "white", U: "blue", B: "black", R: "red", G: "green" })[x] + " ability is not for this deck, so what that ability does is not counted here"); }
  if (c.offc && cfg.offColor && cfg.offColor.tags && MUTED && MUTED.has(c.id)) { const m = mutedTags(c), w = m ? m.is.filter((t) => TAG_WORDS[t]).slice(0, 3).map((t) => TAG_WORDS[t]) : []; if (w.length) why.push("without that color it does not count here for " + w.join(", ")); }
  if (b.opened && b.opened.id === c.id) why.push("the last two offers each held a bundle that was all " + (TAG_WORDS[b.opened.family] || b.opened.family.replace(/^tribe-/, "").replace(/-/g, " ")) + ", so this card stands in for a third card of it");
  if (c.dup) { const asker = [...pool, ...b.cards].find((x) => x !== c && dupNeed(x)); why.push("a second copy of " + c.name + (asker ? ": " + asker.name + " works with two cards of one name" : "")); }
  if (c.offc && cfg.offColor) { const CN = { W: "white", U: "blue", B: "black", R: "red", G: "green" }, miss = c.offc.filter((x) => p.top.length === 2 && !p.top.includes(x) && !(p.wide && p.wide[x])), names = (xs) => xs.map((x) => CN[x]).join(" and ");
    why.push(miss.length ? "you can cast it " + (c.colors.length ? "with " + names(c.colors) + " alone" : "in any deck") + ", but part of it asks for " + names(miss) + " mana your deck does not have" + (cfg.offColor.value < 1 || cfg.offColor.gap !== false ? ", so it counts for less here" : "") : p.top.length === 2 ? "part of it asks for " + names(c.offc) + " mana, which your deck has" : "part of it asks for " + names(c.offc) + " mana: castable " + (c.colors.length ? "with " + names(c.colors) + " alone" : "in any deck") + ", at its best in a deck with " + (c.colors.length ? "both" : "that color")); }
  // Experiment 032 (Alex, 11 Dec 2026): a weak card is on offer because something specifically works with it. Say what.
  if (cfg.weakNeedsReason && ix && !why.length && isWeak(c, p, cfg)) {
    const wr = weakReason(c, b.cards, p, cfg, ix), lead = "weak on its own (scored " + c.pu + " of 10), so it needs a reason to be here: ";
    if (wr && wr.where === "bundle") why.push(lead + (wr.dir === "feeds" ? wr.name + ", in this bundle, asks for " + tagWords(wr.t) : "it asks for " + tagWords(wr.t) + ", and " + wr.name + " comes with it"));
    else if (wr) { const others = pool.filter((x) => (wr.dir === "feeds" ? x.requires.includes(wr.t) : contributes(x, wr.t))); why.push(lead + (wr.dir === "feeds" ? (others.length ? names(others) : "your pool") + " ask" + (others.length === 1 ? "s" : "") + " for " + tagWords(wr.t) : "it asks for " + tagWords(wr.t) + ", which " + (others.length ? names(others) : "your pool") + " suppl" + (others.length === 1 ? "ies" : "y"))); }
    if (wr) used.add(wr.t);
  }
  const inCol = p.top.length && fits(c, p.top) ? " in your colors" : "";
  // With nothing else to say, the reason is the weight the card drew with: its ties to the pool, or its score.
  const ls = pool.length && ix ? linkScore(c, p, cfg, ix) : 0;
  if (!why.length) why.push(c.pu >= 6 ? "picked on strength: the engine scores it " + c.pu + " of 10" : ls >= 2 ? "picked for its ties to your pool, listed below (scored " + c.pu + " of 10 alone)" : ls >= 1 ? "a fit for your pool, see below (scored " + c.pu + " of 10 alone)"
    : c.pu >= 4 ? "a sound card" + inCol + " (scored " + c.pu + " of 10)" : "fills the last seat" + inCol + " (scored " + c.pu + " of 10)");
  else if (c.pu >= 7) why.push("strong on its own (scored " + c.pu + " of 10)");
  const pl = pool.length ? poolLinks(c, pool, p, cfg, ix) : { links: [], opens: [] };
  const links = pl.links.filter((l) => !used.has(l.t)).map((l) => l.text);
  return { why: why.slice(0, 4), links: links.length > 6 ? links.slice(0, 5).concat((links.length - 5) + " more links") : links, opens: pl.opens.slice(0, 3) };
}

// The first sentence for a bundle: what kind of bundle the engine set out to build, and why that kind.
function bundleLead(b, pool, p, pick, cfg, why) {
  const cols = colorWords(b.colors), mine = p.top.length === 2 ? colorWords(p.top) : p.top.length ? COLOR_WORD[p.top[0]] : null;
  const th = b.theme ? tagWords(b.theme) : null;
  if (b.kind === "thread") {
    const askers = pool.filter((x) => x.requires.includes(b.theme) || (x.copies && "card:" + nameKey(x) === b.theme));
    const who = askers.length ? listWords(askers.slice(0, 3).map((x) => x.name)) + (askers.length > 3 ? " and others" : "") : "your pool";
    const n = b.cards.filter((c) => contributes(c, b.theme) || c.requires.includes(b.theme)).length;
    if (b.weave) {
      const lead = b.cards.find((c) => c.id === b.weave.lead), wth = b.cards.find((c) => c.id === b.weave.with);
      return "A woven bundle. " + cap(who) + " " + (askers.length === 1 ? "asks" : "ask") + " for " + th + ", and this pick that thread is spread over more than one bundle instead of filling one. Here it gets " + n + " card" + (n === 1 ? "" : "s")
        + (b.weave.plain ? ". Nothing else your deck is building toward ties to these cards, so the rest of the bundle is cards that are good for your deck for their own reasons, not the start of a new theme."
          : ", and " + (lead ? lead.name : "one of them") + " opens a second thread with " + (wth ? wth.name : "another card") + " (" + tagWords(b.weave.tag) + ").");
    }
    if (b.theme.startsWith("card:")) return "A thread bundle for a set of copies: you hold " + th.replace(/^the card /, "") + ", which wants more of itself, so one bundle brings another copy.";
    return "A thread bundle. " + cap(who) + " " + (askers.length === 1 ? "asks" : "ask") + " for " + th + ", so one bundle each pick is mostly that, built in " + cols + ". " + n + " of these three cards are on the thread.";
  }
  if (b.style === "tri") return "A three-color card with a land that helps cast it, and one more card in two of its colors. These come now and then early in a draft, because three-color cards fit no two-color bundle.";
  if (b.style === "splash") return "A splash bundle: a strong " + (COLOR_WORD[b.splash] || "off-color") + " card with a single colored pip, a way to cast it, and a card in your colors (" + mine + ").";
  if (b.style === "flex") return "A flex bundle: two cards in your colors (" + mine + ") and one worth a look from outside them (" + (COLOR_WORD[b.splash] || "another color") + ").";
  const open = b.kind === "open" || b.kind === "pivot";
  const where = b.kind === "pivot" ? "A bundle away from your main color, " + cols + ", so you can still change direction (these stop after pick " + cfg.pivotUntil + ")"
    : b.kind === "open" ? "An open bundle in " + cols + (pick === 0 ? ": the first pick shows three different directions" : ": early picks keep other color pairs on the table")
    : b.kind === "spike" && p.top.length === 2 && pick >= cfg.pivotUntil ? "A bundle in your colors, " + cols
    : "A bundle in " + cols + (mine && cols === mine ? ", your colors" : third(b, p) ? ", one of your colors plus " + COLOR_WORD[third(b, p)] + ", which your pool has real cards in" : "");
  if (b.style === "spike") return where + ". Its shape is one strong card with two modest ones beside it.";
  if (b.style === "package") {
    const feeders = pool.filter((x) => contributes(x, b.theme)).length, askers = pool.filter((x) => x.requires.includes(b.theme)).length;
    const because = p.demand[b.theme] ? "a card in your pool asks for it and is short of it" : askers ? "your pool already asks for it" : feeders >= 3 ? "your pool already holds " + feeders + " cards that supply it" : open ? "it is a theme these colors have plenty of" : "it is a theme your colors have plenty of";
    return where + ". Its shape is a small package around " + th + ": " + because + ".";
  }
  return where + ". Its shape is a toolkit: the three best fits for the deck you are building, weighted toward what the pool is short of.";
}
const third = (b, p) => (p.top.length === 2 && b.splash && !p.top.includes(b.splash) && b.colors.includes(b.splash) ? b.splash : null);

// What the pool is asking for, thread by thread: every want a card in the pool states, who states it, and what the pool
// already holds for it (Alex, 10 Dec 2026: "many different potential threads are being tracked simultaneously").
export function poolThreads(pool, p, cfg, ix, given = []) {
  const names = nameList;
  const rows = [];
  for (const t of new Set(pool.flatMap((x) => x.requires))) {
    if (GENERIC.has(t) || t.startsWith("devotion-")) continue;
    const askers = pool.filter((x) => x.requires.includes(t)), have = pool.filter((x) => contributes(x, t) && !(askers.length === 1 && askers[0] === x));
    const sp = ix ? specOf(ix, t) : 1;
    rows.push({ t, w: (given.includes(t) ? 10 : 0) + askers.length * (0.5 + sp) + (askers.some((x) => x.ps > x.pu && (x.gapNeeds || x.requires).includes(t)) ? 1 : 0),
      text: cap(tagWords(t)) + ": asked for by " + names(askers) + "; " + (have.length ? "your pool has " + have.length + " (" + names(have) + ")" : "nothing in your pool yet") + (given.includes(t) ? ". A bundle of this pick follows it" : "") + "." });
  }
  rows.sort((a, b) => b.w - a.w);
  return rows.slice(0, 8).map((x) => x.text).concat(rows.length > 8 ? ["And " + (rows.length - 8) + " smaller ones."] : []);
}

// explainOffer(state): { summary: [sentences about the pick as a whole], threads: [one line per thing the pool asks for],
//   bundles: [{ lead, cards: [{ name, why: [how it got its seat], links: [every link with the pool], opens: [threads it could start] }] }] }
// What a bundle has to do with a companion: it follows the rule of one the pool holds, or it brings one.
const followsAll = (rule, b, pool) => b.cards.every((c) => followsCompanion(rule, c, [...pool, ...b.cards.filter((x) => x !== c)]));
function compLead(b, pool, pick, cfg, why) {
  const held = why.companion ? pool.find((c) => c.id === why.companion.id) : null;
  if (held && followsAll(held.companion, b, pool)) return " Every card in it follows " + held.name + "'s rule (" + companionWords(held.companion) + ").";
  if (!b.comp) return "";
  const fresh = b.cards.find((c) => c.companion === b.comp.rule && !pool.includes(c));
  if (fresh) return " " + fresh.name + " is a companion: " + companionWords(fresh.companion) + ". " + companionFit(fresh.companion, pool) + " of your " + pool.filter((c) => !c.land).length + " cards follow that, and with " + (cfg.picks - pick - 1) + " picks to come a deck that follows it can still be drafted" + (b.comp.ok ? "; the cards beside it follow it too." : ".");
  return "";
}
export function explainOffer(state, offer = state.offers[state.offers.length - 1]) {
  // The deck as the offer saw it: the picks made before it, without what was in the sideboard when it was dealt.
  const pick = offer.pick, benched = new Set(offer.bench || []), all = state.pool.slice(0, pick * 3);
  const cfg = state.cfg, pool = benched.size ? all.filter((c) => !benched.has(c.id)) : all, p = profile(pool, cfg, { curated: benched.size > 0 }), why = offer.why || { threads: [], nods: [] };
  setMuted([...(state.offCards || []), ...pool.filter((c) => c.offc || c.hyBase), ...offer.bundles.flatMap((b) => b.cards).filter((c) => c.offc || c.hyBase)], p, cfg);
  const summary = [];
  if (benched.size) summary.push(`${benched.size} of your cards ${benched.size === 1 ? "was" : "were"} in the sideboard when this was dealt (${all.filter((c) => benched.has(c.id)).map((c) => c.name).join(", ")}), so the offer was built for the other ${pool.length}.`);
  if (!pool.length) summary.push("First pick: nothing is known about your deck yet, so the three bundles are three different color pairs and shapes.");
  else {
    const cols = p.top.length === 2 ? "mostly " + colorWords(p.top) + " (" + p.top.map((x) => (p.colorN[x] || 0) + " " + COLOR_WORD[x]).join(", ") + " cards)" : p.top.length ? "mostly " + COLOR_WORD[p.top[0]] : "colorless so far";
    summary.push("After " + pick + " pick" + (pick === 1 ? "" : "s") + " the engine reads your pool as " + cols + (p.top.length === 2 && pick < cfg.pivotUntil ? "; until pick " + cfg.pivotUntil + " it still shows ways out of those colors." : "."));
    const th = [...new Set(why.threads.map((x) => x.theme))];
    if (th.length) {
      const woven = why.threads.filter((x) => x.weave).length, built = offer.bundles.filter((b) => b.kind === "thread").length;
      summary.push("Your pool has a thread to follow: " + listWords(th.map(tagWords)) + ". " + (why.threads.some((x) => x.second) ? "The first is your main thread and comes woven into a bundle this pick. The other is your deck's second theme: late in the draft it gets a bundle of its own some picks, so a deck with two themes keeps seeing both."
        : th.length > 1 && woven === 1 && why.threads[0].weave ? "The first, your main thread, comes woven into one bundle this pick: one or two of its cards beside a second synergy. The other has just started and gets a bundle of its own."
        : woven && built > 1 ? "This pick it is spread over " + built + " bundles with one or two of its cards each, alongside a second synergy, instead of coming as one full bundle."
        : why.threads.length > 1 && built > 1 ? "A thread that has just started gets two bundles, so there is more than one way to follow it." : built ? "One bundle is given to it." : "No bundle for it could be built from cards you have not seen yet, so this pick has none."));
    } else summary.push("No card in your pool asks for something specific enough to give a bundle to, so all three are ordinary bundles.");
    if (why.nods.length) summary.push("A card you took recently asks for " + listWords(why.nods.map(tagWords)) + " and had nothing for it, so an ordinary bundle carries one card that supplies it where one fits.");
    if (why.remSlot >= 0) summary.push("Your pool has no removal, so one bundle was given a removal spell.");
    if (why.thirdSlot >= 0 && why.third) summary.push(p.heldBy && p.heldBy[why.third] && !(p.wideBy && p.wideBy[why.third]) ? "You kept " + nameList(p.heldBy[why.third].slice(0, 2).map((n) => ({ name: n }))) + " in your main deck, outside your two colors, so one bundle carries a " + COLOR_WORD[why.third] + " card you could play beside " + (p.heldBy[why.third].length === 1 ? "it." : "them.")
      : cfg.wideColors && p.wideBy && p.wideBy[why.third] ? "You hold " + nameList(p.wideBy[why.third].slice(0, 2).map((n) => ({ name: n }))) + ", which " + (p.wideBy[why.third].length === 1 ? "is" : "are") + " partly " + COLOR_WORD[why.third] + ", so one bundle carries a " + COLOR_WORD[why.third] + " card: the engine keeps a way open to a deck of more than two colors while you hold cards of three."
      : "Your pool has real " + COLOR_WORD[why.third] + " cards beside its two main colors, so one bundle carries another.");
    if (why.landSlot >= 0 && why.offFix && p.offBy && p.offBy[why.offFix]) summary.push(p.heldBy && p.heldBy[why.offFix] && p.heldBy[why.offFix].includes(p.offBy[why.offFix][0]) ? "You kept " + nameList(p.offBy[why.offFix].slice(0, 2).map((n) => ({ name: n }))) + " in your main deck, and your two colors cannot cast " + (p.offBy[why.offFix].length === 1 ? "it" : "them") + ", so one bundle carries a way to make " + COLOR_WORD[why.offFix] + " mana."
      : "You hold " + nameList(p.offBy[why.offFix].slice(0, 2).map((n) => ({ name: n }))) + ", which " + (p.offBy[why.offFix].length === 1 ? "needs " : "need ") + COLOR_WORD[why.offFix] + " mana to use in full, so one bundle carries a way to make it.");
    else if (why.landSlot >= 0) { const fa = cfg.fixingPull ? pool.filter((x) => x.requires.includes("fixing")) : []; summary.push("One bundle was given a fixing land; they come every few picks" + (fa.length ? ", and more often while you hold " + nameList(fa.slice(0, 2)) + ", whose cost asks for fixing." : ".")); }
    if (why.companion) {
      const cc = pool.find((x) => x.id === why.companion.id), n = cc ? offer.bundles.filter((b) => followsAll(cc.companion, b, pool)).length : 0;
      if (cc) summary.push("You hold " + cc.name + ", a companion: " + companionWords(cc.companion) + ". " + companionFit(cc.companion, pool) + " of your cards follow that so far. " + (n ? (n === 1 ? "One bundle" : n + " bundles") + " this pick " + (n === 1 ? "is" : "are") + " made only of cards that follow it, so you can keep to it if you want to; the rest go where the pool points." : "No bundle that follows it could be built this pick."));
    }
  }
  summary.push("The engine built several candidates for each of the three slots and offered the three whose overall value sat closest together" + (why.combos ? " (out of " + why.combos + " combinations)" : "") + ", so no bundle is the obvious take.");
  const bundles = offer.bundles.map((b) => ({ lead: bundleLead(b, pool, p, pick, cfg, why) + compLead(b, pool, pick, cfg, why), cards: b.cards.map((c) => ({ name: c.name, ...cardWhy(c, b, pool, p, pick, cfg, state.ix) })) }));
  const given = [...new Set([...offer.bundles.filter((b) => b.kind === "thread").map((b) => b.theme), ...offer.bundles.filter((b) => b.weave && b.weave.tag).map((b) => b.weave.tag)])];
  return { summary, threads: pool.length ? poolThreads(pool, p, cfg, state.ix, given) : [], bundles };
}

// ---------- deckbuilding ----------

// Greedy 23: values adjusted so cheap creatures are favored until there are five, big drops capped at four.
function curvePick(ranked, floor = 0, topCap = 0, lean = 0) {
  const main = [], rest = ranked.slice();
  while (main.length < 23 && rest.length) {
    const twos = main.filter((x) => x.c.creature && x.c.cmc <= 2).length;
    const bigs = main.filter((x) => x.c.cmc >= 6).length;
    const tops = topCap ? main.filter((x) => x.c.cmc >= 5).length : 0;
    const adj = (x) => x.v + (x.c.creature && x.c.cmc <= 2 && twos < 5 ? 0.8 : 0) - (x.c.cmc >= 6 && bigs >= 3 ? 1.5 : 0) - (topCap && x.c.cmc >= 5 && tops >= topCap ? 1 : 0) + lean * (3 - Math.min(x.c.cmc, 7));
    rest.sort((a, b) => adj(b) - adj(a));
    main.push(rest.shift());
  }
  // A deck needs bodies: while it is short of creatures and a playable one sits on the bench, it replaces the weakest noncreature.
  for (let guard = 0; guard < 8 && main.filter((x) => x.c.creature).length < floor; guard++) {
    const inn = rest.filter((x) => x.c.creature && x.v >= 3).sort((a, b) => b.v - a.v)[0];
    const out = main.filter((x) => !x.c.creature).sort((a, b) => a.v - b.v)[0];
    if (!inn || !out || out.v - inn.v > 2.5) break;
    main[main.indexOf(out)] = inn; rest.splice(rest.indexOf(inn), 1);
  }
  return main.sort((a, b) => b.v - a.v);
}

export function buildDeck(pool, cfg = DEFAULT_CONFIG) {
  let best = null;
  for (const pr of pairs) {
    const spells = pool.filter((c) => !c.land && fits(c, pr));
    const p = profile(spells);
    const ranked = spells.map((c) => ({ c, v: effValue(c, p, cfg) })).sort((a, b) => b.v - a.v);
    const main = curvePick(ranked, cfg.deckCreatureFloor, cfg.deckTopCap, cfg.deckLean);
    // On a tie (a one-color pool with hybrids), the pair the pool has most cards of, so the label is not "WG" for a green deck.
    const score = main.reduce((s, x) => s + x.v, 0) - Math.max(0, 23 - main.length) * 3 + 0.001 * pool.filter((c) => !c.land && c.colors.some((x) => pr.includes(x))).length;
    if (!best || score > best.score) best = { colors: pr, main, score, splash: null };
  }
  // Splash: up to two single-pip cards of a third color when at least two drafted cards fix for it.
  const floor = best.main.length ? best.main[best.main.length - 1].v : 0;
  for (const x of COLORS.filter((c) => !best.colors.includes(c))) {
    const fixers = pool.filter((c) => fixesFor(c, x) && fits(c, [...best.colors, x])).length;
    if (fixers < 2) continue;
    // With the fixing for it, the third color holds more than a two-card splash: three cards on three fixers, four on four,
    // and at four a card may ask for two mana of it (experiment 014).
    const room = cfg.deckThird ? Math.min(4, Math.max(2, fixers)) : 2;
    const offOk = (c) => splashColor(c, best.colors) === x || (room >= 4 && !c.two && !fits(c, best.colors) && c.colors.filter((y) => !best.colors.includes(y)).join("") === x && pipsOf(c, x) <= 2); // not a card the deck already casts (critic C03, cycle 023: a hybrid Saheeli was in the deck twice)
    let cands = pool.filter((c) => !c.land && offOk(c) && fits(c, [...best.colors, x]))
      .map((c) => ({ c, v: effValue(c, profile(pool, cfg), cfg) })).filter((s) => s.v >= floor + 1.5).sort((a, b) => b.v - a.v).slice(0, room);
    // Each third-color card has to beat the card it pushes out, weakest first.
    if (cfg.deckThird) { let k = 0; while (k < cands.length && cands[k].v >= (best.main[best.main.length - 1 - k]?.v ?? 0) + 1.5) k++; cands = cands.slice(0, k); }
    if (!cands.length) continue;
    const gain = cands.reduce((s, y) => s + y.v, 0) - best.main.slice(-cands.length).reduce((s, y) => s + y.v, 0);
    if (gain > 2 && (!best.splashGain || gain > best.splashGain)) { best.splashCards = cands; best.splash = x; best.splashGain = gain; }
  }
  let main = best.main;
  if (best.splash) main = [...best.main.slice(0, 23 - best.splashCards.length), ...best.splashCards].sort((a, b) => b.v - a.v);
  const deckColors = best.splash ? [...best.colors, best.splash] : best.colors;
  // Drafted lands that go in: ones that make the deck's colors, any-color lands, and colorless lands worth a slot.
  const lands = pool.filter((c) => c.land && (c.colors.length ? fits(c, deckColors) && c.colors.some((x) => best.colors.includes(x)) : c.fix === "WUBRG" || c.pu >= 4));
  const cards = main.map((x) => x.c);
  const playables = main.filter((x) => x.v >= 3).length;
  return {
    colors: best.colors, splash: best.splash,
    cards, values: main.map((x) => x.v), lands,
    playables,
    creatures: cards.filter((c) => c.creature).length,
    rares: cards.filter(isRare).length,
    viable: playables >= 23 && cards.filter((c) => c.creature).length >= 11,
    score: main.reduce((s, x) => s + x.v, 0),
  };
}
