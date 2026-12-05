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
  balanceTolerance: 0.12,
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
  likeWithLike: { ramp: 4, crime: 5, poison: 8, energy: 6, venture: 5, oil: 5, morph: 6, lessons: 4, "graveyard-ability": 4, speed: 6, plot: 4, proliferate: 3, ring: 4 },
  // Experiments: offer-logic changes live behind a setting until an A/B run (tools/ab.mjs) earns them a default.
  latePackageLive: true,    // after the pivot window, build package bundles only around themes the pool already has (experiment 001, kept)
  maxNeedBoost: 6,          // cap on stacked need boosts for one card
  topEndMv: 6,              // "expensive" is read from mana value, never tagged
  rampTopEnd: 1,            // what ramp in the pool adds to an expensive card's value (at 3+ ramp cards)
  curveTarget: [0, 2.5, 7.5, 6, 4, 2, 1],    // per mana value (6 = 6+), for a 23-spell deck
  creatureTarget: 15,
  rareTarget: [2, 5],
  needyGap: 2,              // ps - pu at which a card must come with support
  needyAlways: true,        // any build-around the pool has nothing for comes with a card that supports it (Alex's principle; experiment 003, kept)
  threadByWeight: true,     // experiment 007: the thread slot goes to the thread most of the pool is in, not to a random one
  tribalThreads: true,      // experiment 005: a card that names a creature type starts a thread even when its two scores are equal
  planKeepsColor: true,     // experiment 006, second part: the "plan" bundle always holds a card of the pool's main color
  deckCreatureFloor: 11,    // deck builder: swap in creatures until the deck has this many, when good ones are on the bench (0 = off)
  // Mana curve (Alex, 4 Dec 2026: a strong limited deck averages between 2 and 3 mana; experiment 009).
  mvWeight: [1, 1.2, 1.3, 1.1, 0.92, 0.75, 0.6, 0.5], // multiplier on how often a nonland card is drawn, by mana value (index 0-7, 7 = 7 or more); null = off
  mvGapSoften: false,       // cards with a gap of two or more feel the curve weights half as much (experiment 011)
  splashMinPu: 6,           // the off-color card in a splash bundle has to be worth splashing (critics, cycle 005)
  splashKeep: 0.25,         // how often a splash bundle keeps its seat when the pool has a thread (experiment 012; 0.5 cost the power drafter viable decks)
  hybridWeight: 0.6,        // an all-hybrid card fits seven color pairs where a one-color card fits four, so it is drawn less often per pair
  deckLean: 0.15,           // deck builder: value added per mana a card costs under 3, taken off per mana over (0 = off)
  deckTopCap: 4,            // deck builder: cards at 5 mana or more beyond this many count for less (0 = off)
  // Needs read from the text (cycle 004). A card a reader says needs something does not come alone (like a card with a gap),
  // and a card that points at something is followed by at least one such card within two picks (experiment 010).
  strongNeeds: true,
  specificFirst: true,      // a card that names a type or a card is alone until that is met; a broad need being met does not count (critic C01)
  wantNod: true,            // the nod: one card for what a just-taken card points at, in an ordinary bundle
  threadSlot: true,         // while the pool has a thread, one bundle continues it, two right after it starts (Alex's principle; experiment 004, kept)
  supportThreshold: { default: 4, spells: 6, creatures: 12, multicolor: 3, "card-draw": 4, "big-creatures": 4, burn: 3, "sac-outlet": 2, "opp-discard": 3 },
};

const COLORS = ["W", "U", "B", "R", "G"];
// Is-tags that describe common card properties: they support needs, but holding a few of them is not a theme.
const BROAD_SOURCES = new Set(["noncreature", "sacrifice", "landfall", "interaction", "etb", "fliers", "high-toughness", "second-spell", "scry",
  "kicker", "tap-ability", "attack-trigger", "transform", "x-spells", "mill", "colorless-mana", "heroic", "discard", "bounce", "tapper", "opp-discard"]);
// Parent tags: a card with the child tag also has the parent (see data/tags-v1.json "parents").
export const PARENTS = { removal: "interaction", burn: "interaction", counterspell: "interaction", sweeper: "interaction", bounce: "interaction", tapper: "interaction", "opp-discard": "interaction", steal: "interaction" };
const TUTOR_BROAD = { artifact: "artifacts", enchantment: "enchantments", equipment: "equipment", creature: "creatures" };
export const nameKey = (c) => c.name.split(" // ")[0].replace(/ /g, "_");
const isStructured = (t) => t.startsWith("card:") || t.startsWith("has:");
// Structured needs. "card:Midnight_Scavengers" is one named card; "has:artifact+mv<=1" is any card matching every condition
// (type-line words, mv / pow / tou comparisons).
const HAS = new Map();
function parseHas(t) {
  let f = HAS.get(t);
  if (!f) {
    f = t.slice(4).split("+").map((x) => {
      const m = x.match(/^(mv|pow|tou)(<=|>=|=)(\d+)$/);
      return m ? { k: m[1], op: m[2], n: +m[3] } : { k: "type", w: x.toLowerCase(), re: new RegExp("\\b" + x + "\\b", "i") };
    });
    HAS.set(t, f);
  }
  return f;
}
function matchHas(c, t) {
  return parseHas(t).every((f) => {
    if (f.k === "type") return f.w === "permanent" ? !/Instant|Sorcery/.test(c.type.split(" // ")[0]) : f.re.test(c.type) || (c.keywords || []).some((k) => k.toLowerCase() === f.w); // a type word or a keyword (has:creature+deathtouch)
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
export function prepareCards(raw) {
  const TRIBES = raw.length && !raw[0].enables ? tribeWords(raw) : new Set();
  let names = null;
  const prepared = raw.map((c) => {
    if (c.enables) return c.payoffs ? c : { ...c, payoffs: c.requires }; // already prepared (site build)
    const ty = c.type || "";
    const text = c.text || "";
    const is = new Set(c.is || []);
    if (/Instant|Sorcery/.test(ty)) is.add("spells");
    if (!c.creature && !c.land) is.add("noncreature");
    if (/Artifact/.test(ty)) is.add("artifacts");
    if (/Enchantment/.test(ty)) is.add("enchantments");
    if (/Equipment/.test(ty)) is.add("equipment");
    if (/Vehicle/.test(ty)) is.add("vehicles");
    const front = c.name.split(" // ")[0];
    // Role tokens are Auras on a creature, not something to sacrifice (cycle 002).
    const onlyRoles = /\bRole tokens?\b/.test(text) && !/creature tokens?|\b(Treasure|Food|Clue|Blood|Map|Powerstone) tokens?\b/i.test(text);
    if (onlyRoles) is.delete("tokens");
    if (is.has("tokens") || /\bwhen this (creature|card|permanent) dies|\b(Treasure|Food|Clue) tokens?\b/i.test(text) || text.includes(`When ${front} dies`)) is.add("sacrifice");
    const roles = new Set(c.roles || []);
    if (c.creature && c.cmc <= 2 && !/\{X\}/.test((c.cost || "").split(" // ")[0])) roles.add("cheap-creature");
    if ((c.keywords || []).some((k) => EVASION_KEYWORDS.has(k))) roles.add("evasion");
    if ((c.produced || []).filter((m) => "WUBRG".includes(m)).length >= 2) roles.add("fixing");
    // Landfall sources put extra lands onto the battlefield; a mana creature does not.
    // (Landcycling and tutors that put the land into your hand don't count.)
    if (/search your library for [^.]*land[^.]*onto the battlefield|put [^.]*land cards? [^.]*onto the battlefield|additional land/i.test(text.replace(/\([^)]*\)/g, ""))) is.add("landfall");
    // Discard outlets (for madness and similar): your own discards and cycling, not making an opponent discard.
    if ((/\bdiscard (a|one|two|three|x|that|your hand|any number)/i.test(text) && !/(target|each) (player|opponent)s? discards|opponent discards/i.test(text)) || /each player discards/i.test(text) || (c.keywords || []).includes("Cycling")) is.add("discard");
    // Mechanic enablers read from Scryfall text/keywords (never hand-tagged).
    const kw = new Set(c.keywords || []);
    const has = (...k) => k.some((x) => kw.has(x));
    const givesPoison = has("Infect", "Toxic", "Poisonous") || /(gets?|give|put|have|gain)s? [^.\n]{0,40}poison counters?|poison counters? on/i.test(text.replace(/\([^)]*\)/g, ""));
    const checksPoison = /(has|have|with) (three|\w+) or more poison counters|for each poison counter|is poisoned/i.test(text);
    if (givesPoison || (/poison counter/i.test(text) && !checksPoison)) is.add("poison");
    if (/venture into the dungeon|take the initiative/i.test(text)) is.add("venture");
    // Face-down creatures on the battlefield (not foretell or hideaway, which only exile cards face down).
    if (has("Morph", "Megamorph", "Disguise", "Manifest", "Cloak", "Manifest dread") || /face-down (creature|permanent|spell)|\bturned face up|\bturn (it|this creature|this permanent|a face-down|target face-down)[^.]*face up|\bmanifests?\b/i.test(text)) is.add("morph"); // not "return it ... front face up" on a Saga
    if (has("Scry", "Surveil") || /\b(scry|surveil) (\d|X)/i.test(text)) is.add("scry");
    if (has("Kicker", "Multikicker")) is.add("kicker");
    if (has("Explore") || /\bexplores?\b/i.test(text)) is.add("explore");
    if (/Adventure/.test(ty)) is.add("adventure");
    if (/return [^.]*creature cards? [^.]*from (a|your|any|target player's) graveyards? to the battlefield|put [^.]*creature card [^.]*from (a|your) graveyard onto the battlefield/i.test(text)) is.add("reanimation");
    if (/\b(put|with|distribute) [^.]*-1\/-1 counters?/i.test(text) || /\bblights? (\d+|X)\b/i.test(text)) is.add("minus-counters"); // blight N puts -1/-1 counters (critic C06)
    // Spells and Auras that target your own creature (reminder text and Equipment don't count).
    // An Aura meant for the opponent's creature (shrinks it, locks it down, takes it) is not one.
    const noRem = text.replace(/\([^)]*\)/g, "");
    const debuffAura = /Aura/.test(ty) && /enchanted (creature|permanent) (gets -\d+\/|can't (attack|block)|doesn't untap|loses (all|flying)|is a |is an |becomes a )|you control enchanted (creature|permanent)|enchant (creature|permanent) (an opponent controls|you don't control)|damage that would be dealt by enchanted creature|enchanted (creature|permanent)'s controller|(destroy|exile|tap) enchanted (creature|permanent)|if enchanted creature has (flying|menace)/i.test(noRem) && !/enchanted creature gets \+|target creature you control/i.test(noRem);
    if (!c.creature && !/Equipment/.test(ty) && !debuffAura && /target creature you control|enchant creature( you control)?\b|target creature gets \+/i.test(noRem)) is.add("heroic");
    if (/\{E\}/.test(text)) is.add("energy");
    if (/Lesson/.test(ty)) is.add("lessons");
    if (/\{X\}/.test(c.cost || "")) is.add("x-spells");
    if (/oil counter/i.test(text)) is.add("oil");
    if (/start your engines|max speed/i.test(text)) is.add("speed"); // cycle 001: speed cards want each other and a fast deck
    if (has("Connive") || /\bconnives?\b/i.test(text)) is.add("connive");
    if (/Planeswalker/.test(ty)) is.add("planeswalkers");
    if (!c.creature && !c.land && c.cmc <= 2 && /Instant|Sorcery/.test(ty)) is.add("second-spell");
    if ((c.produced || []).includes("C") || /Eldrazi (Spawn|Scion)/.test(text)) is.add("colorless-mana");
    if (c.creature && c.pt && +c.pt[1] > +c.pt[0]) is.add("high-toughness");
    if (c.creature && kw.has("Flying")) is.add("fliers");
    if (/\bmills?\b/i.test(text) && !/^(?:(?!\bmills?\b)[\s\S])*((its|their) controller|target opponent|each opponent|that player|that opponent|defending player) mills?\b(?:(?!\bmills?\b)[\s\S])*$/i.test(text.replace(/\([^)]*\)/g, ""))) is.add("mill");
    // Interaction and its kinds (roles removal / burn / counterspell / sweeper come from the data).
    const own = text.replace(/"[^"]*"/g, ""); // without abilities this card grants to other things
    if (text.split(/[.\n]/).some((s) => /\breturn\b[^.]*\bto (its|their) owners?'s? hands?/i.test(s) && /\b(target|each|all)\b/i.test(s) && !/you control|you own|exiled|graveyard/i.test(s))) is.add("bounce");
    if (/(?:^|[\s(])tap (?:up to \w+ )?target (?!creature you control|permanent you control|land you control|artifact you control)/im.test(text)) is.add("tapper");
    // Makes the opponent discard. Not the payoffs for it ("whenever an opponent discards") and not wheels that refill the hand.
    if (text.replace(/\([^)]*\)/g, "").split(/[.\n]/).some((x) => /(target|each) (player|opponent)s? discards|opponent discards|that player discards (that|those|it\b|a card|two cards|\w+ cards? at random)|(target|each) (player|opponent)[^.]*reveals? (their|his or her) hand/i.test(x)
      && !/whenever (an opponent|a player|one or more|each opponent|target opponent) discards|then draws?|draws? (that many|seven|cards equal)|if (an|that|target) opponent discards/i.test(x))) is.add("opp-discard");
    // Bounce is its own kind of interaction, not removal.
    if (is.has("bounce") && !/destroy|exile|damage|gets? [-+]\d+\/-\d|fights?|sacrifices?|on (the )?(top|bottom) of/i.test(text)) roles.delete("removal");
    // --- Tags adopted in cycle 001 (from discovery taggers and playtest critics) ---
    const bare = own.replace(/\([^)]*\)/g, ""); // no reminder text, no abilities granted to other things
    // Steal: takes control of something an opponent has. (Not "its owner gains control" or taking back what you own.)
    const stealS = bare.split(/[.\n]/).filter((s) => /\b(gain control of|exchange control of)\b/i.test(s) && !/\b(opponent|player|controller|owner)s? gains? control|you own\b|gain control of this\b|\b(player|opponent)[^.]{0,40}\bmay gain control/i.test(s));
    if (stealS.length) is.add("steal");
    const threaten = stealS.some((s) => /until end of turn/i.test(s));
    // Sacrifice outlet: sacrificing your own creature or permanent is a cost you can pay on demand (an ability cost or an additional cost).
    // Known misses: outlets worded as an effect ("you may sacrifice a creature. If you do, ...").
    const outletCost = bare.match(/(?:^|\n|[,\u2014] ?)sacrifice (?:a|an|another|two|three|x|any number of) ([^:.\n]*?)(creature|artifact|permanent|token)s?[^:.\n]*:/i)
      || (/Equipment|Aura/.test(ty) && noRem.match(/(?:equipped|enchanted) creature [^"\n]{0,40}"[^"]*?sacrifice (?:a|an|another|this) ([^:."]*?)(creature|permanent)[^:."]*:/i))
      || bare.match(/as an additional cost to cast this spell, sacrifice (?:a|an|another|two|x) ([^.\n]*?)(creature|artifact|permanent)/i);
    if (outletCost) is.add("sac-outlet");
    // Graveyard-ability (Alex, Beetle example): the card does something from your own graveyard, whether it is cast from there
    // (flashback, escape, disturb), comes back by itself (unearth, embalm), or has an ability that works there.
    // Alex, 4 Dec 2026: every card with an effect from the graveyard counts, one-shot or not (flashback, disturb, harmonize,
    // beam me up), and so does a card that brings itself back when something happens (Bloodghast, Spit Flame).
    const selfName = (c.name.split(" // ")[0].split(",")[0]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (has("Flashback", "Escape", "Unearth", "Disturb", "Embalm", "Eternalize", "Jump-start", "Retrace", "Aftermath", "Encore", "Harmonize", "Scavenge", "Recover", "Dredge", "Beam me up", "Mayhem")
      || /\b(cast|play) this (card|spell) from your graveyard\b|exile this card from your graveyard|(^|\n)[^\n:]*:[^\n]*this card from your graveyard|this card is in your graveyard/i.test(bare)
      || new RegExp(`(return|put) (this card|${selfName})(, [^.]*,)? from your graveyard`, "i").test(bare)) is.add("graveyard-ability");
    // Evasion-granting (Alex): gives another creature a way past blockers. Saboteur: a creature that pays off for hitting the player.
    const EV = "(flying|menace|shadow|fear|intimidate|horsemanship|skulk)";
    if (new RegExp("(target|enchanted|equipped)[^.\\n]{0,60}creature[^.\\n]{0,140}(gains?|has|have|and) " + EV + "|(target|enchanted|equipped) creature[^.\\n]{0,60}can't be blocked|target [^.\\n]{0,40}creature[^\\n]{0,90}\\b(it|that creature) (gains? " + EV + "|can't be blocked)|creatures you control (gain|have) " + EV + "|creatures you control can't be blocked", "i").test(bare) && !debuffAura) is.add("evasion-granting");
    const sabo = c.creature && /whenever (this creature|[^.\n]{0,40}) deals combat damage to (a player|an opponent)/i.test(bare) && !/whenever (a|another|one or more|an?other) [^.\n]{0,40}(creatures?|you control)[^.\n]{0,30} deals? combat damage/i.test(bare);
    if (sabo) is.add("saboteur");
    // --- Tags adopted in cycle 002 (discovery taggers, both runs) ---
    // Opp-exile: puts the opponent's cards into exile (exile removal, graveyard exile, ingest). Processors need it.
    if (has("Ingest") || (/\bexile (up to \w+ )?(another )?target (creature|permanent|nonland permanent|artifact|enchantment|planeswalker|spell|attacking|tapped|nonland|noncreature|card from a graveyard)|exile [^.\n]{0,60}(an opponent controls|you don't control|opponent's graveyard|from (a|target player's|each opponent's|all) graveyards?)|opponent exiles/i.test(bare)
      && !/exile (another )?target (creature|permanent|artifact)[^.\n]{0,25} you control|exile target [^.\n]{0,30}from your graveyard|then return (it|that card|them|those cards) to the battlefield|return (it|that card|the exiled cards?) to the battlefield under (its|their) owner/i.test(bare))) is.add("opp-exile");
    if (has("Proliferate") || /\bproliferates?\b/i.test(bare)) is.add("proliferate");
    // Cycle 003 (discovery, three taggers each): the Ring, and playing cards from exile.
    if (/the Ring tempts you|Ring-bearer/i.test(bare)) is.add("ring");
    if (/exile the top [^.\n]*cards? of your library[^\n]{0,160}(you may|may) (play|cast)|exile [^.\n]*\. (until|you may)[^.\n]{0,80}(play|cast) (it|that card|them|those cards|cards exiled)/i.test(bare) || has("Foretell", "Plot")) is.add("cast-from-exile");
    if (/creates? [^.\n]*\bFood tokens?/i.test(bare)) is.add("food");
    if (has("Plot") || /\bplot(ted)?\b/i.test(bare)) is.add("plot");
    if (/\bAura\b/.test(ty)) is.add("auras");
    if (has("Cycling", "Landcycling", "Basic landcycling", "Typecycling") || /\b[a-z]*cycling \{/i.test(noRem)) is.add("cycling");
    if (/creates? [^.\n]*\bTreasure tokens?/i.test(bare)) is.add("treasure");
    // What a token does, its maker does (Alex, 4 Dec 2026: "Every Treasure maker should count as fixing. Same thing for Clues
    // and card draw, Blood and rummaging, Mutagen tokens and counters"). The rest of the list is the same reasoning applied
    // to the other tokens that do something: Gold and Landers fix, Food gains life, Maps and Incubators make counters,
    // Powerstones ramp, Shards draw, Junk plays cards from exile. A token handed to the opponent does not count.
    const makesTok = (name) => bare.split(/[.\n]/).some((x) => new RegExp(`\\bcreates? [^.]*\\b${name} tokens?`, "i").test(x) && !/\b(opponents?|each other player|that player) creates?\b/i.test(x));
    let tokenFix = false;
    if (makesTok("Treasure") || makesTok("Gold") || makesTok("Lander")) { roles.add("fixing"); tokenFix = true; }
    if (makesTok("Lander") || makesTok("Powerstone")) roles.add("ramp");
    if (makesTok("Clue") || makesTok("Shard") || /\binvestigates?\b/i.test(bare)) roles.add("card-advantage");
    if (makesTok("Blood")) is.add("discard");
    if (makesTok("Mutagen") || makesTok("Map") || makesTok("Incubator")) is.add("counters");
    if (makesTok("Food")) is.add("lifegain");
    if (makesTok("Junk")) is.add("cast-from-exile");
    if (c.creature && has("Defender")) is.add("defender");
    // Multicolored by its mana cost. The colors field holds color identity, which made 670 one-color cards with an off-color
    // ability "gold" (critics C01 and C05, cycle 005). Devoid cards are colorless.
    if (!c.land && !has("Devoid") && new Set((c.cost || "").split(" // ")[0].match(/[WUBRG]/g) || []).size >= 2) is.add("gold");
    if (has("Extort")) is.add("lifegain");
    // Buff (Alex): makes your creatures bigger, for a turn or for good.
    if (/target [^.\n]{0,30}creature[^.\n]{0,40}gets \+\d|put (a|an|two|three|four|five|x|that many) \+1\/\+1 counters? on (each of )?(up to \w+ )?(another )?(other )?(target|each)[^.\n]{0,30}creature|creatures you control get \+\d|(enchanted|equipped) creature gets \+\d/i.test(bare)) is.add("buff");
    // Mana sink: a permanent with an activated ability costing five or more mana (or X) that it can use again and again.
    if (!/Instant|Sorcery|Planeswalker/.test(ty.split(" // ")[0]) && bare.split("\n").some((l) => {
      const m = l.match(/^([^:"]*\{[^:"]*):/);
      if (!m || /sacrifice this|exile this|return this|: add \{|activate only once\b(?! each)/i.test(l) || l.toLowerCase().includes("sacrifice " + front.toLowerCase())) return false;
      let mv = 0;
      for (const sym of m[1].match(/\{[^}]+\}/g) || []) mv += sym === "{X}" ? 5 : /^\{\d+\}$/.test(sym) ? +sym.slice(1, -1) : /^\{[TQES]\}$/.test(sym) ? 0 : 1;
      return mv >= 5;
    })) is.add("mana-sink");
    const faceOnly = roles.has("burn") && /damage to (target|each|that) (player|opponent)/i.test(bare) && !/any target|any other target|target (creature|attacking|blocking|tapped|permanent|planeswalker|battle)|each (other )?creature|destroy|exile target|fights?\b|-\d+\/-\d+/i.test(bare);
    for (const t of [...roles, ...is]) if (PARENTS[t] && !(faceOnly && (t === "burn" || t === "removal"))) is.add(PARENTS[t]);
    const subj = [...new Set(["this creature", "this permanent", "this artifact", "this enchantment", "this vehicle", "this land", front, front.split(",")[0]])]
      .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    // Death-trigger: a creature that leaves value behind when it dies. The best thing to sacrifice.
    // Not: a clause that only undoes what the card did (Fiend Hunter returns the exiled card; Sengir Autocrat exiles its Serfs).
    const dt = bare.match(new RegExp(`when(?:ever)? (?:${subj}) (dies|leaves the battlefield|is put into a graveyard from the battlefield)([^.\\n]*)`, "i"));
    if (c.creature && ((dt && !(/leaves/i.test(dt[1]) && /return (the|that|each|all) exiled|exiled cards?|exile all|sacrifice|remove all|destroy/i.test(dt[2]))) || has("Persist", "Undying"))) is.add("death-trigger");
    if (c.creature && /\{T\}[^:\n]*:/.test(own)) is.add("tap-ability");
    if (c.creature && new RegExp(`whenever (${subj})( enters( the battlefield)?( or|,))? attacks`, "i").test(own)) is.add("attack-trigger");
    if (!/Instant|Sorcery/.test(ty.split(" // ")[0]) && new RegExp(`when(ever)? (${subj}) enters`, "i").test(own)
      && !new RegExp(`when(ever)? (${subj}) enters[^.\\n]*, if you cast (it|this)`, "i").test(own.replace(new RegExp(`when(ever)? (${subj}) enters(?![^.\\n]*, if you cast)`, "ig"), ""))) is.add("etb"); // "if you cast it" does nothing when blinked (critic C01)
    if (has("Transform", "Daybound", "Disturb", "Craft") || /\b(transforms?|meld(s|ed)?)\b/i.test(text)) is.add("transform");
    let needs = (c.needs || []).slice();
    // Needs that can be read from the card's own text.
    const need = (t) => { if (!needs.includes(t)) needs.push(t); };
    // A "want" pairs the card with what it likes without making its supported score depend on it: scores that have a gap were
    // set for the needs the card already had, and averaging a new want into them would dilute that support.
    const wants = new Set();
    const want = (t) => { if (!needs.includes(t)) { needs.push(t); wants.add(t); } };
    // A temporary steal keeps the creature only if you can sacrifice it; an outlet wants fodder.
    if (threaten) { need("sac-outlet"); if (!/sacrific/i.test(bare)) needs = needs.filter((t) => t !== "sacrifice"); } // fodder doesn't help; an outlet does
    if (/whenever you sacrifice (a|an|another|one or more) (other )?(nontoken )?(creatures?|permanents?|artifacts? or creatures?|creatures? or artifacts?)/i.test(bare) && !outletCost) need("sac-outlet");
    // Outlets and death-triggers want each other; proliferate wants counters to add to; returning your own permanents
    // to hand wants enters abilities to reuse (cycle 002).
    if (outletCost && /creature|permanent/i.test(outletCost[2])) want("death-trigger");
    if (is.has("death-trigger")) want("sac-outlet");
    if (is.has("proliferate")) want("counters");
    if (/return (a|an|another|target|two|one or more) [^.\n]{0,30}(creature|permanent)s? you control to (its|their) owner'?s? hands?/i.test(bare)) want("etb");
    // Food: makers and the cards that eat it (cycle 002; these were tagged as needing artifacts).
    if (/sacrifice (a|an|two|three|x) Foods?\b|Foods? you control|whenever you sacrifice a Food|for each Food/i.test(bare) && !is.has("food")) { need("food"); if (!/artifact/i.test(bare)) needs = needs.filter((t) => t !== "artifacts"); }
    // A {C} in the card's cost or in an ability's cost is a real need (Alex, 3 Dec 2026).
    if (/\{C\}/.test((c.cost || "").split(" // ")[0]) || bare.split("\n").some((l) => /^[^:"]*\{C\}[^:"]*:/.test(l))) need("colorless-mana");
    // Counting one basic land type means "be heavy in that color": the nearest thing the engine can count is devotion.
    const basicCount = bare.match(/(?:for each|number of) (Plains|Islands?|Swamps?|Mountains?|Forests?) you control/i) || bare.match(/(?:^|\n)Enchant (Plains|Island|Swamp|Mountain|Forest)\b/) || bare.match(/(?:if|as long as) you control an? (Plains|Island|Swamp|Mountain|Forest)\b/);
    if (basicCount) { need("devotion-" + { p: "W", i: "U", s: "B", m: "R", f: "G" }[basicCount[1][0].toLowerCase()]); needs = needs.filter((t) => !/^tribe-(plains|island|swamp|mountain|forest)$/.test(t)); }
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
    if (is.has("evasion-granting") && !sabo) want("saboteur");
    if (sabo && !has("Flying", "Menace", "Shadow", "Fear", "Intimidate", "Horsemanship", "Skulk") && !/can't be blocked/i.test(bare)) want("evasion-granting");
    // A card that fixes your whole mana base is at its best in a deck of three or more colors (Alex, Chromatic Lantern example).
    // One any-color mana source does not count: his Hardbristle Bandit example has no such need.
    if (/lands you control have "[^"]*any color|(^|\n)(you|players) may spend mana as though it were mana of any (color|type)\.|lands you control are every basic land type/i.test(noRem)) want("multicolor");
    // Payoffs for the opponent discarding want the cards that make them discard.
    if (/whenever (an opponent|a player|one or more opponents|each opponent) discards|opponent has (no|one or fewer|two or fewer) cards in hand/i.test(bare) && !is.has("opp-discard")) need("opp-discard");
    // "Your second spell each turn" wants cheap spells of any kind, not instants and sorceries as such.
    if (/second spell each turn/i.test(bare)) { need("second-spell"); if (!/instant|sorcery|noncreature/i.test(bare)) needs = needs.filter((t) => t !== "spells"); }
    if (outletCost && /creature|permanent/i.test(outletCost[2]) && !/artifact|token|treasure|food|clue/i.test(outletCost[1])) want("sacrifice");
    // Repeatable untappers want creatures with tap abilities (one-shot tricks and threaten effects don't count).
    if (!/Instant|Sorcery|Planeswalker/.test(ty.split(" // ")[0]) && !stealS.length && bare.split("\n").some((l) => /(:|whenever|at the beginning)[^\n]*\buntap (another |up to \w+ )?(other )?target (creature|permanent)\b(?! an opponent)|(:|whenever|at the beginning)[^\n]*\buntap (all|each) (other )?(creatures|permanents) you control|: untap enchanted creature/i.test(l))) want("tap-ability");
    if (/commit(s|ted)? a crime/i.test(text)) { is.add("crime"); if (!needs.includes("interaction")) needs.push("interaction"); }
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
    const fixAny = tokenFix || /any color|any one color|basic land/i.test(text);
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
    // Counters in the text the way a player reads them: "each creature you control with a counter on it" (critic C03).
    if (/creatures? you control with (a|an|one or more) (\+1\/\+1 )?counters? on (it|them)/i.test(bare)) want("counters");
    // Self-named cards (Alex, 3 Dec 2026): a card whose text counts or fetches other copies of itself wants several copies in
    // the pool, so the draft carries that many copies of it. How many: three when it says "two other cards named", six when a
    // deck may have any number, otherwise four.
    let copies = 0;
    // Not a wish for more copies: digital-only wording that makes the card itself, and Conspiracy's "exiled with cards named X",
    // which is how a draft-matters card refers to itself (Caller of the Untamed; panel, cycle 003).
    const noConjure = noRem.replace(/[^.\n]*\b(conjures?|seeks?|exiled with cards named|noted for cards named)\b[^.\n]*/gi, "");
    if (!c.land && new RegExp(`(?:cards?|creatures?|permanents?|spells?)(?: you (?:control|own))? named ${front.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "i").test(noConjure)) {
      copies = /two other (cards|creatures) named/i.test(noRem) ? 3 : /a deck can have (any number of|up to \w+) cards named/i.test(noRem) ? 6 : 4;
      want("card:" + front.replace(/ /g, "_"));
    }
    // "Partner with X": the two are only worth having together, so they are only offered together.
    const pw = /Partner with ([^\n(]+)/.exec(text);
    // What a reader, going by the text alone, says the card looks for (data/needs/read.txt). These pair the card with
    // what it likes; they never join the needs its supported score rests on.
    const strong = [];
    for (const t of c.rneeds || []) { if (!needs.includes(t)) want(t); strong.push(t); }
    for (const t of c.rwants || []) want(t);
    const hard = needs.filter((t) => !wants.has(t));
    // Tribes are not only printed subtypes: a changeling is every type, and a card that makes Merfolk tokens brings Merfolk (cycle 002).
    const changeling = has("Changeling") || /is every creature type/i.test(noRem);
    const makes = [...new Set([...noRem.matchAll(/creates? [^.\n]*?((?:[A-Z][a-z']+ )+)(?:artifact |enchantment )*creature tokens?/g)].flatMap((m) => m[1].trim().toLowerCase().split(" ")))].filter((k) => !/^(create|x|then|a|an|two|three)$/.test(k));
    // A land that only fetches named basic land types belongs to those colors (Panoramas, the Capenna fetch lands).
    let colors = c.colors || [];
    if (c.land && !colors.length && /search your library for/i.test(noRem)) {
      const LT = { Plains: "W", Island: "U", Swamp: "B", Mountain: "R", Forest: "G" };
      const found = [...new Set([...noRem.matchAll(/\b(Plains|Island|Swamp|Mountain|Forest)\b/g)].map((m) => LT[m[1]]))];
      if (found.length && found.length < 5) colors = COLORS.filter((x) => found.includes(x));
    }
    const pipsAll = ((c.cost || "").split(" // ")[0].match(/\{[^}]+\}/g) || []).filter((x) => /[WUBRG]/.test(x));
    const hy = pipsAll.length && pipsAll.every((x) => /^\{[WUBRG]\/[WUBRG]\}$/.test(x) && x === pipsAll[0]) && colors.length === 2 ? [pipsAll[0][1], pipsAll[0][3]] : null;
    const out = { ...c, colors, enables: [...is].sort(), roles: [...roles].sort(), requires: needs, gapNeeds: hard.length ? hard : needs, payoffs: needs, fixAny };
    if (hy && hy.every((x) => colors.includes(x))) out.hybrid = hy;
    if (strong.length) out.strong = strong;
    if (copies) out.copies = copies;
    if (pw) out.pairWith = "card:" + pw[1].trim().replace(/ /g, "_");
    if (changeling) out.changeling = true;
    if (makes.length) out.makes = makes;
    return out;
  });
  // The extra copies of self-named cards are cards of their own (ids end _2, _3, ...), so the pool, the sideboard and the
  // draft log treat each copy separately. They are offered only next to another copy, never drawn on their own (buildIndex).
  if (raw.length && !raw[0].enables) for (const c of prepared.slice()) for (let n = 2; n <= (c.copies || 0); n++) prepared.push({ ...c, id: c.id + "_" + n, copyOf: c.id });
  return prepared;
}
const GENERIC = new Set(["tribe-any", "creatures", "lands", "big-creatures", "card-draw", "burn", "multicolor", "ramp", "legendary"]);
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
export function fits(card, colors) { return card.hybrid ? card.hybrid.some((c) => colors.includes(c)) : card.colors.every((c) => colors.includes(c)); }
function isRare(c) { return c.rarity === "rare" || c.rarity === "mythic"; }
function pipsOf(c, color) { return ((c.cost || "").split(" // ")[0].match(new RegExp(`\\{[^}]*${color}[^}]*\\}`, "g")) || []).length; }
// An off-plan card a two-color deck could splash: exactly one extra color, one pip of it.
export function splashColor(c, plan) {
  if (!plan || c.land) return null;
  const extra = c.colors.filter((x) => !plan.includes(x));
  return extra.length === 1 && pipsOf(c, extra[0]) <= 1 ? extra[0] : null;
}
// Does this card help produce mana of `color`?
function fixesFor(c, color) {
  if (!c.roles.includes("fixing")) return false;
  if (c.land) return c.colors.includes(color);
  return c.fixAny ?? /any color|any one color|basic land/i.test(c.text || "");
}

// ---------- pool profile ----------

export function profile(cards) {
  const p = { n: cards.length, color: { W: 0, U: 0, B: 0, R: 0, G: 0 }, enablers: {}, payoffs: {}, tribe: {}, changeling: 0, demand: {},
    creatures: 0, big: 0, cheap: 0, removal: 0, fixing: 0, draw: 0, burn: 0, ramp: 0, legendary: 0, topEnd: 0, sx: {}, permColor: { W: 0, U: 0, B: 0, R: 0, G: 0 }, top: [], active: [],
    curve: [0, 0, 0, 0, 0, 0, 0], planCreatures: 0, planRares: 0, themes: new Set(), cards };
  for (const c of cards) {
    for (const col of c.colors) p.color[col] += c.land ? 0.5 : c.pu;
    for (const t of c.enables) p.enablers[t] = (p.enablers[t] || 0) + 1;
    for (const t of new Set([...c.payoffs, ...c.requires])) p.payoffs[t] = (p.payoffs[t] || 0) + 1;
    for (const k of new Set([...c.subtypes.map((s) => s.toLowerCase()), ...(c.makes || [])])) p.tribe[k] = (p.tribe[k] || 0) + 1;
    if (c.changeling) p.changeling++;
    if (c.creature) { p.creatures++; if (+c.pt[0] >= 4) p.big++; if (c.cmc <= 2) p.cheap++; }
    if (c.roles.includes("removal")) p.removal++;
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
  for (const c of cards) {
    if (c.land || p.top.length < 2 || !fits(c, p.top)) continue;
    p.curve[clamp(Math.round(c.cmc), 1, 6)]++;
    if (c.creature) p.planCreatures++;
    if (isRare(c)) p.planRares++;
  }
  for (const t of new Set([...Object.keys(p.enablers), ...Object.keys(p.payoffs)])) {
    if (GENERIC.has(t)) continue;
    if ((p.payoffs[t] || 0) >= 1 && (p.enablers[t] || 0) >= 1) p.themes.add(t);
    else if ((p.payoffs[t] || 0) >= 2 || ((p.enablers[t] || 0) >= 3 && !BROAD_SOURCES.has(t))) p.themes.add(t);
  }
  for (const c of cards) {
    if (c.ps <= c.pu) continue;
    for (const t of c.gapNeeds || c.requires) if (supportFor(t, p) < threshold(t)) p.demand[t] = (p.demand[t] || 0) + (c.ps - c.pu);
  }
  return p;
}

function isPermanent(c) { return !c.land && !/Instant|Sorcery/.test(c.type.split(" // ")[0]); }

function threshold(t, cfg = DEFAULT_CONFIG) {
  if (isStructured(t)) return 1;
  if (t.startsWith("tribe-")) return 4;
  if (t.startsWith("devotion-")) return 7;
  return cfg.supportThreshold[t] ?? cfg.supportThreshold.default;
}

function supportFor(t, p) {
  if (isStructured(t)) return (p.sx[t] ??= p.cards.filter((c) => contributes(c, t)).length);
  if (t.startsWith("devotion-")) return p.permColor[t.slice(9)] || 0;
  if (t.startsWith("tribe-")) {
    if (t === "tribe-any") return Math.max(0, ...Object.values(p.tribe));
    return Math.max(0, ...t.slice(6).split("|").map((k) => p.tribe[k] || 0)) + (t.slice(6).split("|").some((k) => !NOT_TRIBES.has(k)) ? p.changeling || 0 : 0);
  }
  switch (t) {
    case "multicolor": return p.active.length;
    case "creatures": return p.creatures;
    case "big-creatures": return p.big;
    case "card-draw": return p.draw;
    case "burn": return p.burn;
    case "lands": return 99;
    case "landfall": return 2 + (p.enablers.landfall || 0); // every deck makes land drops
    case "ramp": return p.ramp;
    case "legendary": return p.legendary;
    default: return p.enablers[t] || 0;
  }
}

// Does card c help satisfy requirement t?
export function contributes(c, t) {
  if (t.startsWith("card:")) return nameKey(c) === t.slice(5);
  if (t.startsWith("has:")) return matchHas(c, t);
  if (t.startsWith("devotion-")) return isPermanent(c) && c.colors.includes(t.slice(9));
  if (t.startsWith("tribe-")) {
    if (t === "tribe-any") return c.creature;
    const want = t.slice(6).split("|");
    return (c.changeling && want.some((k) => !NOT_TRIBES.has(k))) || c.subtypes.some((s) => want.includes(s.toLowerCase())) || (c.makes || []).some((k) => want.includes(k));
  }
  switch (t) {
    case "multicolor": return c.roles.includes("fixing") || c.colors.length >= 2;
    case "creatures": return c.creature;
    case "big-creatures": return c.creature && +c.pt[0] >= 4;
    case "card-draw": return c.roles.includes("card-advantage");
    case "burn": return c.roles.includes("burn");
    case "lands": return true;
    case "ramp": return c.roles.includes("ramp");
    case "legendary": return /Legendary/.test(c.type);
    default: return c.enables.includes(t);
  }
}

// Is this theme already part of the pool: a payoff or demand for it, or at least half the support it needs?
export function liveTheme(t, p) {
  return p.themes.has(t) || (p.demand[t] || 0) > 0 || (p.payoffs[t] || 0) >= 1 || supportFor(t, p) >= threshold(t) * 0.5;
}

export function supportFraction(card, p) {
  if (card.ps <= card.pu || card.requires.length === 0) return 1;
  const needs = card.gapNeeds || card.requires; // the needs its supported score rests on (wants are left out)
  let s = 0;
  for (const t of needs) s += Math.min(1, supportFor(t, p) / threshold(t));
  return s / needs.length;
}

// Value of a card in a pool: raw score, plus its synergy gap as far as the pool supports it,
// plus what ramp adds to an expensive card (read from mana value, not from a tag).
export function effValue(card, p, cfg = DEFAULT_CONFIG) {
  let v = card.pu + (card.ps - card.pu) * supportFraction(card, p);
  if (!card.land && card.cmc >= cfg.topEndMv && !card.requires.includes("ramp")) v += cfg.rampTopEnd * Math.min(1, p.ramp / 3);
  return v;
}

// Synergy rule: a card that needs support must find it in the pool or in its own bundle.
// --- Alex's two offer principles (3 Dec 2026), as things that can be counted ---
// Threads: the specific things the pool's build-arounds ask for. An offer should let you keep pulling a thread you started
// (Multiclass Baldric: more of the party; Bellowing Tanglewurm: green creatures).
export function threads(pool, withCopies = false, tribal = true) {
  const s = new Set();
  for (const c of pool) if (c.ps > c.pu) for (const t of c.gapNeeds || c.requires) if (!GENERIC.has(t)) s.add(t);
  // A card that asks for a tribe starts a thread even when its scores are equal: "I just took a Dragon synergy card".
  if (tribal) for (const c of pool) for (const t of c.requires) if (t.startsWith("tribe-") && t !== "tribe-any") s.add(t);
  // A self-named card is a thread until the pool holds all the copies it wants (the engine follows these; the guardrail
  // measure leaves them out, because a copy the player passed on cannot be offered again).
  if (withCopies) for (const c of pool) if (c.copies && pool.filter((x) => x.name === c.name).length < c.copies) s.add("card:" + nameKey(c));
  return s;
}
// How much of the pool is in a thread: the cards that ask for it (more for a real gap) and the cards that feed it.
export function threadStrength(pool, t) {
  let s = 0;
  for (const c of pool) {
    if (c.requires.includes(t)) s += c.ps > c.pu && (c.gapNeeds || c.requires).includes(t) ? 1 + (c.ps - c.pu) : 1;
    else if (contributes(c, t)) s += 0.5;
  }
  return s;
}
export function mainThread(pool) {
  let best = null, bs = 0;
  for (const t of threads(pool)) { const v = threadStrength(pool, t); if (v > bs) { bs = v; best = t; } }
  return bs >= 3 ? best : null; // "established": more than one card's worth
}
// A bundle continues a thread when most of it (two of three cards) feeds it or asks for it; one more copy is enough for a self-named card.
export function continuesThread(cards, t) { return cards.filter((c) => contributes(c, t) || c.requires.includes(t)).length >= (t.startsWith("card:") ? 1 : 2); }
// What a card must not be offered without: its partner, another copy of itself, or (for a build-around) what its gap rests on.
export function mustHave(c) {
  if (c.pairWith) return [c.pairWith];
  if (c.copies) return c.requires.filter((t) => t.startsWith("card:"));
  const gap = c.ps > c.pu ? (c.gapNeeds || c.requires).filter((t) => !GENERIC.has(t)) : [];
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
  return { cards, cfg, seed, r: rng(seed), pick: 0, pool: [], seen: new Set(), recent, offers: [], history: [] };
}

export function pickBundle(state, index) {
  const offer = state.offers[state.offers.length - 1];
  const bundle = offer.bundles[index];
  state.pool.push(...bundle.cards);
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
  for (const t of c.enables) if (p.demand[t]) b += nb.enabler * Math.min(1, p.demand[t] / 4);
  for (const t of c.requires) if (supportFor(t, p) >= threshold(t) * 0.5) b += nb.payoff;
  if (pick >= 5 && c.creature && c.cmc <= 2 && p.cheap < 4) b += nb.cheap;
  if (pick >= 5 && c.roles.includes("removal") && p.removal < 3) b += nb.removal;
  // Like with like, and cards that share a need with something already drafted.
  for (const t in cfg.likeWithLike) {
    const n = t === "ramp" ? p.ramp : p.enablers[t] || 0;
    if (n >= 1 && n < cfg.likeWithLike[t] && (c.enables.includes(t) || c.roles.includes(t))) b += nb.like;
  }
  for (const t of c.requires) if (!GENERIC.has(t) && p.payoffs[t]) b += nb.like;
  // Ramp and expensive cards want each other (computed from mana value).
  if (c.roles.includes("ramp") && p.topEnd >= 2 && p.ramp < 3) b += nb.rampForTop;
  if (!c.land && c.cmc >= cfg.topEndMv && p.ramp >= 2) b += nb.topForRamp;
  // Bridging: cards touching the pool's live themes, extra for touching two at once.
  // Broad computed sources (any noncreature spell, any token as fodder, any ramp) don't count as bridging.
  const touches = new Set([...c.enables.filter((t) => !BROAD_SOURCES.has(t)), ...c.requires].filter((t) => p.themes.has(t))).size;
  // Touching more than two themes doesn't make a card better; without the cap, cards with many tags crowd out the rest.
  let m = 1 + nb.bridge * Math.min(touches, 2) + (touches >= 2 ? nb.bridge2 : 0);
  // Curve, creature count and rares, for cards in the player's colors.
  if (pick >= 3 && p.top.length === 2 && !c.land && fits(c, p.top)) {
    const prog = (pick / cfg.picks) * 1.3;
    const bucket = clamp(Math.round(c.cmc), 1, 6);
    m *= clamp(1 + 0.2 * (cfg.curveTarget[bucket] * prog - p.curve[bucket]), 0.5, 1.8);
    if (c.creature) m *= clamp(1 + 0.08 * (cfg.creatureTarget * prog - p.planCreatures), 0.6, 1.6);
    if (isRare(c)) {
      if (pick >= 7 && p.planRares < cfg.rareTarget[0]) m *= 2;
      if (p.planRares >= cfg.rareTarget[1] - 1) m *= 0.4;
    }
  }
  // Late in the draft a dual land in exactly your colors is a real pick.
  if (pick >= 6 && c.land && p.top.length === 2 && c.colors.length === 2 && fits(c, p.top)) m *= 3;
  return (1 + Math.min(b, cfg.maxNeedBoost)) * m;
}

// Weight that doesn't depend on the player's pool: rarity, color breadth, rough quality, outliers.
function staticWeight(c, cfg) {
  let w = (cfg.rarityWeight[c.rarity] ?? 1) * (c.land ? cfg.landWeight : (cfg.colorBreadthWeight[Math.min(3, c.colors.length)] ?? 1));
  if (!c.land) w *= cfg.qualityWeight[clamp(Math.round((c.pu + c.ps) / 2), 1, 4)];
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
  if (!c.land) w *= cfg.qualityWeight[clamp(Math.round(effValue(c, p)), 1, 4)] / cfg.qualityWeight[clamp(Math.round((c.pu + c.ps) / 2), 1, 4)];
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
  const sig = JSON.stringify([cfg.rarityWeight, cfg.landWeight, cfg.colorBreadthWeight, cfg.qualityWeight, cfg.outlierPu, cfg.outlierWeight, cfg.cullAtOrBelow, cfg.mvWeight, cfg.hybridWeight, cfg.mvGapSoften]);
  let byCfg = INDEXES.get(allCards);
  if (!byCfg) { byCfg = new Map(); INDEXES.set(allCards, byCfg); }
  let ix = byCfg.get(sig);
  if (ix) return ix;
  if (cfg.cullAtOrBelow > 0) cards = cards.filter((c) => c.land || c.ps > cfg.cullAtOrBelow);
  const everyCopy = cards;
  cards = cards.filter((c) => !c.copyOf);
  ix = { pair: {}, mono: {}, strong: cards.filter((c) => !c.land && c.pu >= 5), fixers: cards.filter((c) => c.roles.includes("fixing")), theme: {}, sub: {}, changelings: [] };
  for (const pr of pairs) ix.pair[pr.join("")] = weightedEntry(cards.filter((c) => fits(c, pr)), cfg);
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
    for (const t of structured) {
      const hits = t.startsWith("card:") ? byKey.get(t.slice(5)) || [] : cards.filter((c) => contributes(c, t));
      (ix.theme[t] ||= []).push(...hits);
    }
  }
  byCfg.set(sig, ix);
  return ix;
}

// Cards that feed or want a theme (for tribe needs, cards with any listed subtype).
function themeCards(ix, t) {
  const base = ix.theme[t] || [];
  if (!t.startsWith("tribe-") || t === "tribe-any") return base;
  const types = t.slice(6).split("|");
  return [...new Set([...base, ...types.flatMap((k) => ix.sub[k] || []), ...(types.some((k) => !NOT_TRIBES.has(k)) ? ix.changelings || [] : [])])];
}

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

  if (kind === "open" || kind === "pivot") style = r() < 0.5 ? "spike" : "package";
  if (kind === "plan") style = r() < 0.65 ? "package" : "toolkit";
  if (kind === "thread") style = "package";
  if ((kind === "flex" || kind === "splash") && !plan) style = "package";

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
      (c) => nw(c) * Math.pow(c.pu / 4, 2) * (1 + (p.color[c.colors[0]] > 0 ? 0.5 : 0)));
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
    const spread = (c) => 1 / Math.sqrt(Math.max(1, c.enables.filter((t) => !BROAD_SOURCES.has(t) && !COMPUTED_TYPE_TAGS.has(t)).length));
    // A thread bundle that comes every pick has to be worth taking, so its support leans toward the better cards
    // (experiment 007: without this the power drafter lost 7 points of viable decks).
    const tq = kind === "thread" && cfg.threadByWeight ? (c) => 0.3 + c.pu / 4 : () => 1;
    if (theme.startsWith("card:")) add(lists.enablers, nw); // one more copy (or the card it names); the rest of the bundle is ordinary
    else {
      // A changeling answers every tribe's thread, so without this the same few changelings turn up in a tenth of all drafts.
      const every = theme.startsWith("tribe-") ? (c) => (c.changeling ? 0.4 : 1) : () => 1;
      while (chosen.length < 3 && add(lists.enablers, (c) => nw(c) * spread(c) * tq(c) * every(c)));
    }
  } else if (style === "toolkit") {
    for (let i = 0; i < 3; i++) add(inColors(colors), (c) => nw(c) * nw(c) * (0.5 + c.pu / 10));
  }
  while (chosen.length < 3) { if (!add(inColors(colors), nw)) break; }
  if (chosen.length < 3) return null;
  if (cfg.needyAlways) {
    // A build-around the pool has nothing for gets one card that supports it, in place of a filler card (Alex: Perimeter
    // Enforcer should come with a Detective). If no such card can be found, the bundle is not offered.
    for (const c of lonelyNeedy(chosen, p).alone) {
      if (!lonelyNeedy(chosen, p).alone.includes(c)) continue; // an earlier swap may have helped this one too
      const cols = [...new Set([...colors, ...c.colors])];
      const needs = mustNow(c);
      // A named card (a partner, another copy) comes whatever its colors; other support has to fit the bundle.
      const sup = cached("sup:" + needs.join() + ":" + key(cols), () => {
        let l = needs.flatMap((t) => (t.startsWith("devotion-") ? (colors.includes(t.slice(9)) ? inColors(colors) : draw(state, ix.mono[t.slice(9)], 60)) : unseen(themeCards(ix, t)))
          .filter((x) => !x.land && contributes(x, t) && (t.startsWith("card:") || fits(x, cols))));
        if (l.length > 150) l = shuffle(r, l).slice(0, 150);
        return l;
      });
      const ci = chosen.indexOf(c);
      const swappable = [2, 1].filter((i) => i !== ci && !(style === "splash" && i === 1) && !mustHave(chosen[i]).length);
      // A self-named card arrives as a set: up to three copies in the bundle.
      let done = 0;
      for (const i of swappable) {
        if (done >= (c.copies ? 2 : 1)) break;
        // A set of copies that also names another card brings that card first (Alex: "Altanak plus two Say Its Name").
        const others = c.copies && done === 0 && !state.pool.some((x) => x.name !== c.name && needs.some((t) => contributes(x, t)))
          ? sup.filter((x) => x.name !== c.name && !chosen.includes(x)) : [];
        const sw = weightedPick(r, others.length ? others : sup.filter((x) => x !== c && !chosen.includes(x)), (x) => nw(x) * (0.4 + x.pu / 5));
        if (!sw) break;
        chosen[i] = sw; done++;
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
    for (const i of sw ? [2, 1, 0] : []) {
      if (mustHave(chosen[i]).length) continue;
      const was = chosen[i]; chosen[i] = sw;
      if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length && (kind !== "thread" || continuesThread(chosen, theme))) break;
      chosen[i] = was;
    }
  }
  // A "plan" bundle is the player's way to stay where they are, so it holds at least one card of the pool's main color
  // (Alex, issue #3: no blue card on offer after three blue picks). The swap is skipped if it would strand a build-around.
  if (kind === "plan" && cfg.planKeepsColor && p.top[0] && !chosen.some((c) => c.colors.includes(p.top[0]))) {
    const sw = weightedPick(r, inColors(colors).filter((c) => !c.land && c.colors.includes(p.top[0]) && !chosen.includes(c) && !mustHave(c).length), nw);
    for (const i of sw ? [2, 1, 0] : []) {
      const was = chosen[i]; chosen[i] = sw;
      if (!lonelyNeedy(chosen, p).alone.length && !needyUnsupported(chosen, null, cfg, p).length) break;
      chosen[i] = was;
    }
  }
  if (kind === "thread" && !continuesThread(chosen, theme)) return null;
  if (needyUnsupported(chosen, null, cfg, p).length) return null;
  return { kind, style, colors, splash, theme, cards: chosen };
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
  const p = profile(all);
  const plan = pick >= 3 ? profile(pool).top : [];
  let v = 0;
  for (const c of bundle.cards) v += Math.pow(power ? c.pu : effValue(c, p), cfg.valueExp) * fitValue(c, plan, all, pick, cfg);
  return v;
}

export function nextOffer(state) {
  const { r, cfg } = state;
  const pick = state.pick;
  const phase = cfg.phases.find((ph) => pick < ph.until) || cfg.phases[cfg.phases.length - 1];
  const template = shuffle(r, phase.templates[Math.floor(r() * phase.templates.length)]);
  const p = profile(state.pool);
  state.wcache = new Map();
  state.ix = buildIndex(state.cards, cfg);
  state.colorCache = new Map();
  state.sampled = new Map();
  const fallback = { open: "open", pivot: "open", spike: "plan", plan: "toolkit", toolkit: "plan", flex: "plan", splash: "flex" };
  USE_STRONG = !!cfg.strongNeeds; SPECIFIC_FIRST = !!cfg.specificFirst;
  // Keep the thread going (Alex): while the pool has a build-around asking for something, one bundle is mostly that thing,
  // and right after the thread starts two bundles are, in different colors, so there is more than one way to follow it.
  const threadPlan = [];
  if (cfg.threadSlot) {
    const plan = p.top.length === 2 ? p.top : null;
    const owners = (t) => state.pool.filter((c) => (c.ps > c.pu && (c.gapNeeds || c.requires).includes(t)) || (c.copies && "card:" + nameKey(c) === t) || (t.startsWith("tribe-") && c.requires.includes(t)));
    // After the pivot window a thread whose cards are outside the player's two colors has been left behind.
    const th = [...threads(state.pool, true, cfg.tribalThreads)].filter((t) => !plan || pick < cfg.pivotUntil || owners(t).some((c) => fits(c, plan)));
    const fresh = th.filter((t) => !(state.threadsSeen || new Set()).has(t));
    state.threadsSeen = new Set(th);
    if (th.length) {
      // Give up the slot that does least for the deck being built: an off-plan one first, the on-plan bundle last.
      // (Taking the "plan" slot first cost the power drafter 8 points of viable decks: experiment 004, first way.)
      const give = { pivot: 0, flex: 1, splash: 2, open: 3, spike: 4, toolkit: 5, plan: 6 };
      // Splashes are offered occasionally (Alex, 4 Dec 2026): some of the time the splash bundle keeps its seat and the
      // thread takes the next one. Without this the thread took it every time (one splash bundle in 480 offers, critic C05).
      if (cfg.splashKeep && r() < cfg.splashKeep) give.splash = 5.5;
      const order = template.map((k, i) => i).sort((a, b) => give[template[a]] - give[template[b]]);
      const usedCols = [];
      // By weight: the first slot goes to the thread most of the pool is in; a thread that just started gets the second
      // slot (both slots when it is also the strongest, so there are two ways to follow it).
      const strong = cfg.threadByWeight ? weightedPick(r, th, (x) => Math.pow(threadStrength(state.pool, x), 3)) : null;
      for (let n = 0; n < (fresh.length ? 2 : 1); n++) {
        const t = cfg.threadByWeight ? (n === 0 ? strong : weightedPick(r, fresh, (x) => threadStrength(state.pool, x)))
          : weightedPick(r, fresh.length ? fresh : th, (x) => (p.demand[x] ? 2 : 1));
        let colors = plan && pick >= cfg.pivotUntil ? plan : null;
        if (!colors) {
          const cols = [...new Set(owners(t).flatMap((c) => c.colors))];
          const opts = pairs.filter((pr) => (cols.length <= 2 ? cols.every((x) => pr.includes(x)) : pr.every((x) => cols.includes(x))) && !usedCols.includes(pr.join("")));
          colors = weightedPick(r, opts, (pr) => 1 + 2 * pr.filter((x) => p.top.includes(x)).length);
        }
        if (!colors) continue;
        usedCols.push(colors.join(""));
        threadPlan.push({ slot: order[n], theme: t, colors });
      }
    }
  }
  // "Sooner rather than later" (Alex, 4 Dec 2026): a card taken in the last two picks whose text points at something the
  // pool has nothing else for gets a nod, one card that supplies it, in up to two of this offer's ordinary bundles.
  const nods = [];
  if (cfg.wantNod) {
    state.nodded ||= new Set();
    const live = new Set(threadPlan.map((x) => x.theme));
    for (const c of state.pool.slice(-6).reverse()) for (const t of c.requires) {
      if (nods.length >= 2) break;
      if (GENERIC.has(t) || t.startsWith("devotion-") || live.has(t) || state.nodded.has(t) || nods.some((n) => n.tag === t)) continue;
      if (state.pool.some((x) => x !== c && contributes(x, t))) continue;
      nods.push({ tag: t, cols: c.colors });
    }
  }
  const nodFor = (slot) => { const free = template.map((k, i) => i).filter((i) => !threadPlan.some((x) => x.slot === i)); const n = free.indexOf(slot); return n >= 0 && nods[n] ? { nod: nods[n] } : {}; };
  const regular = (kind, slot = -1) => {
    let k = kind;
    const cands = [];
    for (let tries = 0; tries < 3 && !cands.length; tries++, k = fallback[k]) {
      for (let i = 0; i < cfg.maxAttemptsPerSlot && cands.length < cfg.candidatesPerSlot; i++) {
        const b = buildBundle(state, k, p, nodFor(slot));
        if (b) { b.value = bundleValue(b, state.pool, pick, cfg); cands.push(b); }
      }
    }
    return cands;
  };
  const slots = template.map((kind, slot) => {
    const tp = threadPlan.find((x) => x.slot === slot);
    const cands = [];
    if (tp) for (let i = 0; i < cfg.maxAttemptsPerSlot && cands.length < cfg.candidatesPerSlot; i++) {
      const b = buildBundle(state, "thread", p, tp);
      if (b) { b.value = bundleValue(b, state.pool, pick, cfg); cands.push(b); }
    }
    return cands.length ? cands : regular(kind, slot);
  });
  const combine = () => {
    const out = [];
    for (const a of slots[0]) for (const b of slots[1]) for (const c of slots[2]) {
      const ids = new Set([...a.cards, ...b.cards, ...c.cards].map((x) => x.id));
      if (ids.size < 9) continue;
      const vals = [a.value, b.value, c.value];
      const mean = (vals[0] + vals[1] + vals[2]) / 3;
      const spread = (Math.max(...vals) - Math.min(...vals)) / mean;
      const sig = (x) => x.colors.join() + x.style;
      const same = [a, b, c].filter((x, i, arr) => arr.findIndex((y) => sig(y) === sig(x)) !== i).length;
      out.push({ bundles: [a, b, c], spread: spread + same * 0.15 });
    }
    return out;
  };
  let combos = combine();
  // Thread bundles draw on a small set of cards and can collide with each other: give the slots back, last first, until an offer exists.
  for (const tp of threadPlan.slice().reverse()) {
    if (combos.length) break;
    slots[tp.slot] = regular(template[tp.slot], tp.slot);
    combos = combine();
  }
  if (!combos.length) throw new Error("could not build an offer at pick " + pick);
  combos.sort((x, y) => x.spread - y.spread);
  const ok = combos.filter((x) => x.spread <= combos[0].spread + cfg.balanceTolerance);
  const chosen = ok[Math.floor(r() * ok.length)];
  for (const b of chosen.bundles) for (const c of b.cards) state.seen.add(c.id);
  for (const n of nods) if (chosen.bundles.some((b) => b.cards.some((c) => contributes(c, n.tag)))) state.nodded.add(n.tag);
  const offer = { pick, template, bundles: chosen.bundles, spread: chosen.spread };
  state.offers.push(offer);
  return offer;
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
    const ranked = spells.map((c) => ({ c, v: effValue(c, p) })).sort((a, b) => b.v - a.v);
    const main = curvePick(ranked, cfg.deckCreatureFloor, cfg.deckTopCap, cfg.deckLean);
    const score = main.reduce((s, x) => s + x.v, 0) - Math.max(0, 23 - main.length) * 3;
    if (!best || score > best.score) best = { colors: pr, main, score, splash: null };
  }
  // Splash: up to two single-pip cards of a third color when at least two drafted cards fix for it.
  const floor = best.main.length ? best.main[best.main.length - 1].v : 0;
  for (const x of COLORS.filter((c) => !best.colors.includes(c))) {
    const fixers = pool.filter((c) => fixesFor(c, x) && fits(c, [...best.colors, x])).length;
    if (fixers < 2) continue;
    const cands = pool.filter((c) => !c.land && splashColor(c, best.colors) === x && fits(c, [...best.colors, x]))
      .map((c) => ({ c, v: effValue(c, profile(pool)) })).filter((s) => s.v >= floor + 1.5).sort((a, b) => b.v - a.v).slice(0, 2);
    if (!cands.length) continue;
    const gain = cands.reduce((s, y) => s + y.v, 0) - best.main.slice(-cands.length).reduce((s, y) => s + y.v, 0);
    if (gain > 2 && (!best.splashGain || gain > best.splashGain)) { best.splashCards = cands; best.splash = x; best.splashGain = gain; }
  }
  let main = best.main;
  if (best.splash) main = [...best.main.slice(0, 23 - best.splashCards.length), ...best.splashCards].sort((a, b) => b.v - a.v);
  const deckColors = best.splash ? [...best.colors, best.splash] : best.colors;
  const lands = pool.filter((c) => c.land && c.colors.length > 0 && fits(c, deckColors) && c.colors.some((x) => best.colors.includes(x)));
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
