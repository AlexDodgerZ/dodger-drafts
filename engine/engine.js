// Bucket Draft offer engine v1 (card schema v1: judgment tags in data, computed tags derived here).
// Pure ES module: runs unchanged in the browser and in Node simulations.

export const DEFAULT_CONFIG = {
  picks: 12,
  options: 3,
  perBundle: 3,
  rarityWeight: { common: 1, uncommon: 0.75, rare: 0.4, mythic: 0.18 },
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
  maxAttemptsPerSlot: 40,
  balanceTolerance: 0.12,
  // An off-plan card's worth to the player: players stay flexible early and commit later.
  offColorByPick: [{ until: 6, v: 0.7 }, { until: 9, v: 0.5 }, { until: 12, v: 0.4 }],
  splashValue: 0.75,        // a splashable off-color card when fixing for it exists
  pivotUntil: 6,            // picks 1-6 may offer full pivots; later only flex/splash
  phases: [
    { until: 3, templates: [["open", "open", "open"]] },
    { until: 6, templates: [["plan", "spike", "pivot"], ["plan", "toolkit", "pivot"], ["toolkit", "spike", "pivot"]] },
    { until: 9, templates: [["plan", "spike", "flex"], ["plan", "toolkit", "flex"], ["plan", "spike", "splash"]] },
    { until: 12, templates: [["toolkit", "plan", "splash"], ["toolkit", "plan", "flex"], ["toolkit", "plan", "spike"]] },
  ],
  needBoost: { fixing: 3, enabler: 2, payoff: 1, cheap: 1.5, removal: 1.5, bridge: 0.6, bridge2: 0.5 },
  curveTarget: [0, 1.5, 5.5, 4.5, 4, 2.5, 2], // per mana value (6 = 6+), for a 23-spell deck
  creatureTarget: 15,
  rareTarget: [2, 5],
  needyGap: 2,              // ps - pu at which a card must come with support
  supportThreshold: { default: 4, spells: 6, creatures: 12, multicolor: 3, "card-draw": 4, etb: 8, "big-creatures": 4, burn: 3 },
};

const COLORS = ["W", "U", "B", "R", "G"];
const BROAD_SOURCES = new Set(["noncreature", "sacrifice", "landfall"]);
const COMPUTED_TYPE_TAGS = new Set(["spells", "artifacts", "enchantments", "equipment", "vehicles"]);
const EVASION_KEYWORDS = new Set(["Flying", "Menace", "Shadow", "Fear", "Intimidate", "Horsemanship", "Skulk"]);

// Turn schema-v1 card data into engine cards: add the tags that are computed from Scryfall facts
// (see data/tags-v1.json "computed"). Call once after loading cards.json.
export function prepareCards(raw) {
  return raw.map((c) => {
    if (c.enables) return c; // already prepared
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
    if (is.has("tokens") || /\bwhen this (creature|card|permanent) dies|\b(Treasure|Food|Clue) tokens?\b/i.test(text) || text.includes(`When ${front} dies`)) is.add("sacrifice");
    const roles = new Set(c.roles || []);
    if (c.creature && c.cmc <= 2) roles.add("cheap-creature");
    if ((c.keywords || []).some((k) => EVASION_KEYWORDS.has(k))) roles.add("evasion");
    if (c.land && (c.produced || []).filter((m) => "WUBRG".includes(m)).length >= 2) roles.add("fixing");
    if (roles.has("ramp") || /search your library for [^.]*land/i.test(text)) is.add("landfall");
    const needs = c.needs || [];
    return { ...c, enables: [...is].sort(), roles: [...roles].sort(), requires: needs, payoffs: needs };
  });
}
const GENERIC = new Set(["tribe-any", "creatures", "etb", "lands", "big-creatures", "card-draw", "burn", "multicolor"]);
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

export function fits(card, colors) { return card.colors.every((c) => colors.includes(c)); }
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
  return /any color|any one color|basic land/i.test(c.text);
}

// ---------- pool profile ----------

export function profile(cards) {
  const p = { n: cards.length, color: { W: 0, U: 0, B: 0, R: 0, G: 0 }, enablers: {}, payoffs: {}, tribe: {}, demand: {},
    creatures: 0, big: 0, cheap: 0, removal: 0, fixing: 0, draw: 0, burn: 0, top: [], active: [],
    curve: [0, 0, 0, 0, 0, 0, 0], planCreatures: 0, planRares: 0, themes: new Set(), cards };
  for (const c of cards) {
    for (const col of c.colors) p.color[col] += c.land ? 0.5 : c.pu;
    for (const t of c.enables) p.enablers[t] = (p.enablers[t] || 0) + 1;
    for (const t of new Set([...c.payoffs, ...c.requires])) p.payoffs[t] = (p.payoffs[t] || 0) + 1;
    for (const s of c.subtypes) { const k = s.toLowerCase(); p.tribe[k] = (p.tribe[k] || 0) + 1; }
    if (c.creature) { p.creatures++; if (+c.pt[0] >= 4) p.big++; if (c.cmc <= 2) p.cheap++; }
    if (c.roles.includes("removal")) p.removal++;
    if (c.roles.includes("fixing")) p.fixing++;
    if (c.roles.includes("card-advantage")) p.draw++;
    if (c.roles.includes("burn")) p.burn++;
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
    else if ((p.payoffs[t] || 0) >= 2 || (p.enablers[t] || 0) >= 3) p.themes.add(t);
  }
  for (const c of cards) {
    if (c.ps <= c.pu) continue;
    for (const t of c.requires) if (supportFor(t, p) < threshold(t)) p.demand[t] = (p.demand[t] || 0) + (c.ps - c.pu);
  }
  return p;
}

function threshold(t, cfg = DEFAULT_CONFIG) {
  if (t.startsWith("tribe-")) return 4;
  return cfg.supportThreshold[t] ?? cfg.supportThreshold.default;
}

function supportFor(t, p) {
  if (t.startsWith("tribe-")) {
    if (t === "tribe-any") return Math.max(0, ...Object.values(p.tribe));
    return Math.max(0, ...t.slice(6).split("|").map((k) => p.tribe[k] || 0));
  }
  switch (t) {
    case "multicolor": return p.active.length;
    case "creatures": case "etb": return p.creatures;
    case "big-creatures": return p.big;
    case "card-draw": return p.draw;
    case "burn": return p.burn;
    case "lands": return 99;
    case "landfall": return 2 + (p.enablers.landfall || 0); // every deck makes land drops
    default: return p.enablers[t] || 0;
  }
}

// Does card c help satisfy requirement t?
export function contributes(c, t) {
  if (t.startsWith("tribe-")) {
    if (t === "tribe-any") return c.creature;
    const want = t.slice(6).split("|");
    return c.subtypes.some((s) => want.includes(s.toLowerCase()));
  }
  switch (t) {
    case "multicolor": return c.roles.includes("fixing") || c.colors.length >= 2;
    case "creatures": case "etb": return c.creature;
    case "big-creatures": return c.creature && +c.pt[0] >= 4;
    case "card-draw": return c.roles.includes("card-advantage");
    case "burn": return c.roles.includes("burn");
    case "lands": return true;
    default: return c.enables.includes(t);
  }
}

export function supportFraction(card, p) {
  if (card.ps <= card.pu || card.requires.length === 0) return 1;
  let s = 0;
  for (const t of card.requires) s += Math.min(1, supportFor(t, p) / threshold(t));
  return s / card.requires.length;
}

export function effValue(card, p) { return card.pu + (card.ps - card.pu) * supportFraction(card, p); }

// Synergy rule: a card that needs support must find it in the pool or in its own bundle.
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
  // Bridging: cards touching the pool's live themes, extra for touching two at once.
  // Broad computed sources (any noncreature spell, any token as fodder, any ramp) don't count as bridging.
  const touches = new Set([...c.enables.filter((t) => !BROAD_SOURCES.has(t)), ...c.requires].filter((t) => p.themes.has(t))).size;
  let m = 1 + nb.bridge * touches + (touches >= 2 ? nb.bridge2 : 0);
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
  return (1 + b) * m;
}

function weight(state, c, p) {
  const cfg = state.cfg;
  let w = (cfg.rarityWeight[c.rarity] ?? 1) * (c.land ? cfg.landWeight : (cfg.colorBreadthWeight[Math.min(3, c.colors.length)] ?? 1));
  if (!c.land) w *= cfg.qualityWeight[clamp(Math.round(effValue(c, p)), 1, 4)];
  if (c.pu >= cfg.outlierPu) w *= cfg.outlierWeight;
  if (state.recent.has(c.id)) w *= cfg.recentWeight;
  return w * needWeight(c, p, state.pick, cfg);
}

// ---------- bundle builders ----------

function buildBundle(state, kind, p) {
  const { r, cfg } = state;
  const pick = state.pick;
  const plan = p.top.length === 2 ? p.top : null;
  const avail = state.avail;
  const wcache = state.wcache;
  const nw = (c) => { let v = wcache.get(c.id); if (v === undefined) { v = weight(state, c, p); wcache.set(c.id, v); } return v; };
  const chosen = [];
  // Favor cards that support synergy cards already in the bundle.
  const add = (list, wf) => {
    const u = needyUnsupported(chosen, null, cfg, p).flatMap((c) => c.requires);
    const supportW = (c) => (!u.length ? 1 : u.some((t) => contributes(c, t)) ? 6 : 0.5);
    const c = weightedPick(r, list.filter((x) => !chosen.includes(x)), (x) => wf(x) * supportW(x));
    if (c) chosen.push(c);
    return c;
  };
  const inColors = (cols) => { const k = cols.join(""); let v = state.colorCache.get(k); if (!v) { v = avail.filter((c) => fits(c, cols)); state.colorCache.set(k, v); } return v; };

  let colors, style = kind, splash = null, theme = null;
  if (kind === "open") colors = weightedPick(r, pairs, () => 1);
  else if (kind === "pivot") colors = plan ? weightedPick(r, pairs.filter((pr) => !pr.includes(p.top[0])), () => 1) : weightedPick(r, pairs, () => 1);
  else if (kind === "spike") colors = pick < cfg.pivotUntil || !plan ? weightedPick(r, pairs, (pr) => (plan && pr.some((x) => plan.includes(x)) ? 2 : 1)) : plan;
  else colors = plan || (p.top.length ? weightedPick(r, pairs.filter((pr) => pr.includes(p.top[0])), () => 1) : weightedPick(r, pairs, () => 1));

  if (kind === "open" || kind === "pivot") style = r() < 0.5 ? "spike" : "package";
  if (kind === "plan") style = r() < 0.65 ? "package" : "toolkit";
  if ((kind === "flex" || kind === "splash") && !plan) style = "package";

  if (style === "splash") {
    // A strong single-pip card from a third color, a way to cast it, and a card in your colors.
    const off = add(avail.filter((c) => c.pu >= 5 && splashColor(c, plan)), (c) => nw(c) * (c.pu - 3));
    if (off) {
      splash = splashColor(off, plan);
      const fixer = add(avail.filter((c) => fixesFor(c, splash) && fits(c, [...plan, splash])), (c) => (c.land ? 3 : 1) * (1 + c.pu / 5));
      if (!fixer) { chosen.length = 0; style = "flex"; }
    } else style = "flex";
    if (style === "splash") add(inColors(plan), nw);
  }
  if (style === "flex") {
    // Two cards in your colors (leaning on your main color) plus one interesting card from outside them.
    const offCols = COLORS.filter((x) => !plan.includes(x));
    const off = add(avail.filter((c) => !c.land && c.colors.length === 1 && offCols.includes(c.colors[0])),
      (c) => nw(c) * Math.pow(c.pu / 4, 2) * (1 + (p.color[c.colors[0]] > 0 ? 0.5 : 0)));
    if (!off) return null;
    splash = off.colors[0];
    for (let i = 0; i < 2; i++) add(inColors(plan), (c) => nw(c) * (c.colors.includes(p.top[0]) ? 1.5 : 1) * (0.4 + c.pu / 5));
  }
  if (style === "spike") {
    const late = pick >= cfg.pivotUntil && plan;
    const anchorOk = (c) => c.pu >= 6 && (fits(c, colors) || (late && splashColor(c, plan)));
    const anchor = add(avail.filter(anchorOk), (c) => nw(c) * (c.pu - 4));
    if (!anchor) return null;
    const anchorCols = fits(anchor, colors) ? anchor.colors : [];
    for (let i = 0; i < 2; i++) {
      add(inColors(colors).filter((c) => c.pu >= 2 && c.pu <= 4 && (c.colors.length === 0 || anchorCols.length === 0 || c.colors.some((x) => anchorCols.includes(x)))),
        (c) => nw(c) * (1 + (c.ps - c.pu) * 0.3));
    }
  } else if (style === "package") {
    const pool = inColors(colors);
    const themes = {};
    for (const c of pool) for (const t of c.requires) if (!GENERIC.has(t) || t.startsWith("tribe-") && t !== "tribe-any") themes[t] = (themes[t] || 0) + 1;
    for (const t of Object.keys(p.demand)) if (themes[t]) themes[t] += 3;
    for (const t of p.themes) if (themes[t]) themes[t] += 2;
    // Emergent themes: the pool has the enablers but no payoffs yet.
    for (const [t, n] of Object.entries(p.enablers)) if (n >= 3 && !p.payoffs[t] && themes[t]) themes[t] += 3;
    theme = weightedPick(r, Object.keys(themes), (t) => themes[t]);
    if (!theme) return null;
    const isPayoff = (c) => c.requires.includes(theme) || c.payoffs.includes(theme);
    const isEnabler = (c) => contributes(c, theme);
    const nPay = p.demand[theme] ? 1 : (r() < 0.5 ? 1 : 2);
    for (let i = 0; i < nPay; i++) add(pool.filter(isPayoff), nw);
    // Cards that feed many themes would otherwise be picked by every theme's bundles.
    const spread = (c) => 1 / Math.sqrt(Math.max(1, c.enables.filter((t) => !BROAD_SOURCES.has(t) && !COMPUTED_TYPE_TAGS.has(t)).length));
    while (chosen.length < 3 && add(pool.filter(isEnabler), (c) => nw(c) * spread(c)));
  } else if (style === "toolkit") {
    for (let i = 0; i < 3; i++) add(inColors(colors), (c) => nw(c) * nw(c) * (0.5 + c.pu / 10));
  }
  while (chosen.length < 3) { if (!add(inColors(colors), nw)) break; }
  if (chosen.length < 3) return null;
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
  state.avail = state.cards.filter((c) => !state.seen.has(c.id));
  state.colorCache = new Map();
  const fallback = { open: "open", pivot: "open", spike: "plan", plan: "toolkit", toolkit: "plan", flex: "plan", splash: "flex" };
  const slots = template.map((kind) => {
    let k = kind;
    const cands = [];
    for (let tries = 0; tries < 3 && !cands.length; tries++, k = fallback[k]) {
      for (let i = 0; i < cfg.maxAttemptsPerSlot && cands.length < cfg.candidatesPerSlot; i++) {
        const b = buildBundle(state, k, p);
        if (b) { b.value = bundleValue(b, state.pool, pick, cfg); cands.push(b); }
      }
    }
    return cands;
  });
  const combos = [];
  for (const a of slots[0]) for (const b of slots[1]) for (const c of slots[2]) {
    const ids = new Set([...a.cards, ...b.cards, ...c.cards].map((x) => x.id));
    if (ids.size < 9) continue;
    const vals = [a.value, b.value, c.value];
    const mean = (vals[0] + vals[1] + vals[2]) / 3;
    const spread = (Math.max(...vals) - Math.min(...vals)) / mean;
    const sig = (x) => x.colors.join() + x.style;
    const same = [a, b, c].filter((x, i, arr) => arr.findIndex((y) => sig(y) === sig(x)) !== i).length;
    combos.push({ bundles: [a, b, c], spread: spread + same * 0.15 });
  }
  if (!combos.length) throw new Error("could not build an offer at pick " + pick);
  combos.sort((x, y) => x.spread - y.spread);
  const ok = combos.filter((x) => x.spread <= combos[0].spread + cfg.balanceTolerance);
  const chosen = ok[Math.floor(r() * ok.length)];
  for (const b of chosen.bundles) for (const c of b.cards) state.seen.add(c.id);
  const offer = { pick, template, bundles: chosen.bundles, spread: chosen.spread };
  state.offers.push(offer);
  return offer;
}

// ---------- deckbuilding ----------

// Greedy 23: values adjusted so cheap creatures are favored until there are five, big drops capped at four.
function curvePick(ranked) {
  const main = [], rest = ranked.slice();
  while (main.length < 23 && rest.length) {
    const twos = main.filter((x) => x.c.creature && x.c.cmc <= 2).length;
    const bigs = main.filter((x) => x.c.cmc >= 6).length;
    const adj = (x) => x.v + (x.c.creature && x.c.cmc <= 2 && twos < 5 ? 0.8 : 0) - (x.c.cmc >= 6 && bigs >= 3 ? 1.5 : 0);
    rest.sort((a, b) => adj(b) - adj(a));
    main.push(rest.shift());
  }
  return main.sort((a, b) => b.v - a.v);
}

export function buildDeck(pool, cfg = DEFAULT_CONFIG) {
  let best = null;
  for (const pr of pairs) {
    const spells = pool.filter((c) => !c.land && fits(c, pr));
    const p = profile(spells);
    const ranked = spells.map((c) => ({ c, v: effValue(c, p) })).sort((a, b) => b.v - a.v);
    const main = curvePick(ranked);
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
