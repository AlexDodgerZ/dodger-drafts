// Headless simulation harness for the bucket draft engine.
// Usage: node sim.mjs CARDS.json [draftsPerBot=500] [configOverrides.json]
import fs from "node:fs";
import { bareWeak, isWeak, WEAK, familyOf, linkScore, createDraft, nextOffer, pickBundle, isDone, profile, effValue, fits, buildDeck, rng, DEFAULT_CONFIG, needyUnsupported, bundleValue, prepareCards, liveTheme, splashColor, threads, continuesThread, lonelyNeedy, mainThread, lookingFor, supplies, realThird, seatThreads, threadStrength, contributes, supportAtOwnLevel, wholeFamilies, keyThreads, offOnlyTie, ownLandFor, reachColors, offHave } from "./engine.js";


const N = +(process.argv[3] || 500);
const overrides = process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4], "utf8")) : {};
const cfg = { ...DEFAULT_CONFIG, ...overrides };
const cards = prepareCards(JSON.parse(fs.readFileSync(process.argv[2], "utf8")), cfg);


// ---------- drafter personalities ----------
// Each returns a score per bundle; the bot takes the highest.
// Power and synergy drafters use the same player model as the engine (power ignores synergy);
// loyal commits hard to its first two colors; random clicks.
const BOTS = {
  power: (b, pool, pick) => bundleValue(b, pool, pick, cfg, true),
  synergy: (b, pool, pick) => bundleValue(b, pool, pick, cfg),
  loyal: (b, pool, pick) => { const p = profile(pool.concat(b.cards)); const plan = pick >= 2 ? profile(pool).top : [];
    return b.cards.reduce((s, c) => s + Math.pow(effValue(c, p), 1.5) * (plan.length < 2 || fits(c, plan) ? 1 : 0.05), 0); },
  random: () => 0,
};

// Reference "typical player" used for choice balance: synergy-aware, soft pick.
function choiceProbs(offer, pool, pick) {
  const vals = offer.bundles.map((b) => BOTS.synergy(b, pool, pick));
  const tau = 4; // value units; ~ one solid card's worth of difference
  const mx = Math.max(...vals);
  const e = vals.map((v) => Math.exp((v - mx) / tau));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / s);
}

const GENERIC_T = new Set(["tribe-any", "creatures", "lands", "big-creatures", "card-draw", "burn", "multicolor", "ramp", "legendary"]);
const inThread = (c, t) => contributes(c, t) || c.requires.includes(t);
// Two cards of a bundle hooked together by something other than the pool's main thread: one asks for a thing the other supplies.
const secondLink = (cards, mt) => cards.some((x) => x.requires.some((t) => t !== mt && !GENERIC_T.has(t) && !t.startsWith("devotion-") && cards.some((y) => y !== x && contributes(y, t))));
const results = {};
const offerCount = new Map();
const deckCount = new Map();
let draftTotal = 0;
for (const bot of Object.keys(BOTS)) {
  const R = { viable: 0, playables: 0, weakInDeck: 0, deckCards: 0, synergyRealized: 0, famB: [0, 0, 0, 0], famCards: 0, wideOffers: 0, wideReach: 0, wideCards: 0, wideLand: 0, triAsk: 0, triFed: 0, gapN: {}, gapSum: {}, gapMet: {}, maxShare: [], lopsided: 0, offers: 0,
    disagree: 0, colors: {}, offColorPicks: 0, picks: 0, multiTheme: 0, score: 0, failed: 0, spread: 0, strong: 0, lateBundles: 0, latePivot: 0, lateOneOff: 0, latePkg: 0, latePkgLive: 0, lateOff: 0, lateOffHard: 0, colorOffers: 0, colorKept: 0, colorNone: 0, mainOffers: 0, mainKept: 0, threadOffers: 0, threadKept: 0, freshOffers: 0, freshKept: 0, needyFresh: 0, needyAlone: 0, needyBad: 0, bundles: 0, rares: 0, rareOk: 0, lookFor: 0, lookMet: 0, splashB: 0, flexB: 0, deckMv: 0, curveOk: 0, poolMv: 0, offerMvSum: 0, offerMvN: 0, cheap: 0, top: 0, twoDrops: 0, creatures: 0, splash: 0, deckLands: 0, fixingOffered: 0 };
  // Lands and colors (Alex, 4 Dec 2026: "I basically never get offered lands"; "might be pigeonholing into 2-color strategies").
  Object.assign(R, { landsOff: 0, fixLandsOff: 0, usableFixLandsOff: 0, landBundles: 0, landsTaken: 0, fixLandsTaken: 0, colorChange: 0, colorChangeN: 0, latePivot3: 0, themeB: 0, minorSeat: 0, hungryAsk: 0, hungryGive: 0, giveLight: 0, pairLandsOff: 0, pairLandNone: 0, earlyLands: 0, earlyLandsOff: 0, threadB2: 0, threadOff: 0, dryOffers: 0, dryNone: 0, dryRun4: 0, lowRemoval: 0, askOnlyB: 0, hungryOffers: 0, shortTheme: 0, shortThemeBare: 0, deckUnder11: 0, poolCre: 0, poolUnder13: 0, fixLate: 0, fixLateOn: 0, triB: 0, thirdB: 0, poolThird: 0, poolThirdN: 0, deck3: 0, thirdCards: 0, offersWithFixLand: 0, lateThird: 0, lateCards: 0, invOffers: 0, invNone: 0, invCards: 0, invReal: 0, invDrafts: 0, fewLands: 0, landRun3: 0, landGap5: 0, mixFull: 0, mixSpread: 0, mixCards: 0, mixPart: 0, mixLinked: 0, mixTaken: 0, mixTakenLinked: 0 });
  const memory = []; // seen-card sets from this simulated player's last 3 drafts
  for (let d = 0; d < N; d++) {
    const seed = 1000 * (Object.keys(BOTS).indexOf(bot) + 1) + d;
    const st = createDraft(cards, seed, overrides, new Set(memory.flatMap((s) => [...s])));
    const pr = rng(seed ^ 0x5eed);
    try {
      let prevThreads = new Set(), pending = [];
      while (!isDone(st)) {
        const offer = nextOffer(st);
        // Themes by stage of the draft (Alex, 18 Dec 2026: "tribal themes are getting offered quite often... I'll have one or two
        // small tribal subthemes and then get offered a few more tribal packages of different kinds, when I don't have many
        // creatures with that type later on in the draft... later on in the draft, slightly fewer new themes being suggested and
        // more of a focus on existing themes"). A bundle is tribal when one of its cards asks for a creature type and another of
        // its cards has or asks for the same type; it is thin when the deck holds fewer than three creatures of that type. A
        // themed bundle is new when the deck had no thread of its theme's family, no card asking for it and no payoff for it.
        {
          const T = (R.th ||= { n: [0, 0], tribal: [0, 0], thin: [0, 0], themed: [0, 0], fresh: [0, 0], offers: [0, 0], thinOffers: [0, 0], freshOffers: [0, 0], two: [0, 0] });
          const k = st.pick >= 6 ? 1 : 0, deckNow = st.pool, pp = profile(deckNow, cfg);
          const fams = new Set([...threads(deckNow)].map(familyOf));
          const asks = (c) => (c.requires || []).filter((t) => t.startsWith("tribe-") && t !== "tribe-any").map((t) => t.slice(6));
          const isA = (c, x) => c.creature && (c.changeling || (c.subtypes || []).some((s) => s.toLowerCase().replace(/ /g, "-") === x));
          let thinHere = 0, freshHere = 0, whole = 0;
          const mt = st.pool.length ? mainThread(st.pool) : null, mf = mt ? familyOf(mt) : null;
          // Cycle 022 (Alex, 19 Dec 2026): off-color cards on offer; the key card's thread; runs of whole bundles; second copies.
          { const X = (R.x22 ||= { cards: 0, off: 0, keyN: 0, keyKept: 0, offers: 0, whole: 0, run3: 0, drafts: 0, askOff: 0, dupOff: 0 });
            X.offers++; for (const b of offer.bundles) for (const c of b.cards) { X.cards++; if (c.offc) X.off++; if (c.dup) X.dupOff++; if (c.requires.some((t) => t.includes("+duplicate"))) X.askOff++; }
            const kt = keyThreads(deckNow); if (kt.size && k === 1) { X.keyN++; if (offer.bundles.some((b) => [...kt].some((t) => b.cards.filter((c) => contributes(c, t) || c.requires.includes(t)).length >= 2))) X.keyKept++; }
            const wf = new Set(offer.bundles.flatMap((b) => wholeFamilies(b.cards, deckNow, cfg))); if (wf.size) X.whole++;
            // Cycle 023 (experiment 053): off-color cards offered to a deck without the color, in a theme's bundle, and those tied to the theme only by the part the deck cannot pay.
            if (pp.top.length === 2) for (const b of offer.bundles) if (b.kind === "thread" && b.theme && !b.theme.startsWith("card:")) for (const c of b.cards) if (c.offc && !c.offc.every((x) => pp.top.includes(x) || (pp.wide && pp.wide[x]))) { X.offLack = (X.offLack || 0) + 1; if (offOnlyTie(c, b.theme)) X.offTie = (X.offTie || 0) + 1; }
            if (!st.x22) { st.x22 = { hist: [], run: false }; X.drafts++; }
            // Cycle 024 (experiment 054): offers holding a land for both colors of a deck settled in two.
            if (pp.top.length === 2 && offer.bundles.some((b) => b.cards.some((c) => ownLandFor(c, pp.top)))) { st.x22.own = (st.x22.own || 0) + 1; X.ownOffers = (X.ownOffers || 0) + 1; if (st.x22.own === 1) X.own1 = (X.own1 || 0) + 1; if (st.x22.own === 2) X.own2 = (X.own2 || 0) + 1; }
            // Cycle 025. (a) Alex, 23 Dec 2026, on an off-color card in a deck without the color: "the engine can read 'hey, I should
            // give them the ability to pay the off color cost'". While a two-color deck holds such a card and nothing that makes
            // the color: offers holding a card that makes it. (b) Three offers running that each hold a bundle wholly of one of the
            // deck's themes, whichever theme (critics C04 and C06, cycle 024: graveyard, Zombies, graveyard).
            if (pp.top.length === 2) { const fx = (c, x) => c.roles.includes("fixing") && (c.fix !== undefined ? c.fix.includes(x) : c.land ? c.colors.includes(x) : (c.fixAny ?? /any color|any one color|basic land/i.test(c.text || "")));
              const want = [...new Set(deckNow.filter((c) => !c.land && c.offc).flatMap((c) => c.offc))].filter((x) => !pp.top.includes(x) && !deckNow.some((c) => fx(c, x)));
              if (want.length) { X.offAsk = (X.offAsk || 0) + 1; if (!st.x22.offAsk) { st.x22.offAsk = 1; X.offAskD = (X.offAskD || 0) + 1; }
                if (offer.bundles.some((b) => b.cards.some((c) => want.some((x) => fx(c, x))))) { X.offFed = (X.offFed || 0) + 1; if (!st.x22.offFed) { st.x22.offFed = 1; X.offFedD = (X.offFedD || 0) + 1; } } }
              else if (st.x22.offAsk && !st.x22.offGot && [...new Set(deckNow.filter((c) => !c.land && c.offc).flatMap((c) => c.offc))].some((x) => !pp.top.includes(x))) { st.x22.offGot = 1; X.offGotD = (X.offGotD || 0) + 1; } }
            st.x22.anyRun = wf.size ? (st.x22.anyRun || 0) + 1 : 0; if (st.x22.anyRun >= 3 && !st.x22.anyRun3) { st.x22.anyRun3 = true; X.run3any = (X.run3any || 0) + 1; }
            st.x22.hist.push(wf); const h = st.x22.hist; if (!st.x22.run && h.length >= 3 && [...wf].some((f) => h[h.length - 2].has(f) && h[h.length - 3].has(f))) { st.x22.run = true; X.run3d = (X.run3d || 0) + 1; } }
          // The deck's other themes late (critics, cycle 021: nine Giants and two Giant payoffs, then no Giant in five offers
          // because "artifacts" had become the main thread). Second thread: the strongest thread of another family than the
          // main one, once it is worth 5. Staked tribe: a creature type the deck holds five creatures of and a card asking for it.
          if (k === 1 && mt) {
            const sec = [...threads(deckNow)].filter((t) => familyOf(t) !== mf && !t.startsWith("card:")).map((t) => [t, threadStrength(deckNow, t)]).sort((x, y) => y[1] - x[1])[0];
            if (sec && sec[1] >= 5) { const of2 = (c) => contributes(c, sec[0]) || c.requires.includes(sec[0]);
              T.secN = (T.secN || 0) + 1; if (offer.bundles.some((b) => b.cards.some(of2))) T.secSeen = (T.secSeen || 0) + 1; if (offer.bundles.some((b) => b.cards.filter(of2).length >= 2)) T.secKept = (T.secKept || 0) + 1; }
            const types = [...new Set(deckNow.flatMap(asks))].filter((x) => deckNow.filter((c) => isA(c, x)).length >= 5);
            for (const x of types) { T.trN = (T.trN || 0) + 1; if (offer.bundles.some((b) => b.cards.some((c) => isA(c, x) || asks(c).includes(x)))) T.trSeen = (T.trSeen || 0) + 1; }
          }
          for (const b of offer.bundles) {
            T.n[k]++;
            const xs = new Set([...b.cards.flatMap(asks), ...(b.theme && b.theme.startsWith("tribe-") ? [b.theme.slice(6)] : [])]);
            const tribes = [...xs].filter((x) => b.cards.filter((c) => asks(c).includes(x) || isA(c, x)).length >= 2);
            if (tribes.length) { T.tribal[k]++; if (Math.max(...tribes.map((x) => deckNow.filter((c) => isA(c, x)).length)) < 3) { T.thin[k]++; thinHere++; } }
            if (b.theme && !b.theme.startsWith("card:")) { T.themed[k]++; if (!fams.has(familyOf(b.theme)) && !pp.themes.has(b.theme) && !pp.demand[b.theme] && !(pp.payoffs[b.theme] > 0)) { T.fresh[k]++; freshHere++; } }
            if (mf && b.cards.filter((c) => contributes(c, mt) || (c.requires || []).some((t) => familyOf(t) === mf)).length === 3) whole++;
          }
          T.offers[k]++; if (thinHere) T.thinOffers[k]++; if (freshHere) T.freshOffers[k]++; if (whole >= 2) T.two[k]++;
        }
        // The main deck steers offers (Alex, 18 Dec 2026). From pick 4, of the nonland cards on offer, the share castable in
        // the pool's two main colors; with SIM_BENCH=1 the drafter moves every card outside those two colors to the sideboard
        // after each pick, the way a player who has settled on a deck tidies it.
        if (st.pick >= 3) { const top2 = profile(st.pool, cfg).top; if (top2.length === 2) for (const b of offer.bundles) for (const c of b.cards) if (!c.land) { R.inTwoN = (R.inTwoN || 0) + 1; if (c.colors.every((x) => top2.includes(x))) R.inTwo = (R.inTwo || 0) + 1; } }
        for (const b of offer.bundles) for (const c of b.cards) offerCount.set(c.id, (offerCount.get(c.id) || 0) + 1);
        for (const b of offer.bundles) for (const c of b.cards) if (!c.land) { R.offerMvSum += c.cmc; R.offerMvN++; }
        for (const b of offer.bundles) { if (b.kind === "splash" && b.splash) R.splashB++; if (b.kind === "flex") R.flexB++; }
        // "Sooner rather than later" (Alex, 4 Dec 2026): what a card just taken points at should be on offer within two picks.
        pending = pending.filter((w) => {
          if (offer.bundles.some((b) => b.cards.some((c) => supplies(c, w.t)))) { R.lookFor++; R.lookMet++; return false; }
          if (st.pick - w.at >= 1) { R.lookFor++; return false; }
          return true;
        });
        const poolProfile = profile(st.pool, cfg);
        // Cycle 026. (a) Critics, cycle 025: bundles a settled two-color deck cannot cast. At picks 5 and 6, a deck is settled when
        // every nonland card of its main deck is castable in its two colors; count its offers that hold a bundle with two or
        // more nonland cards outside those colors. (b) Alex, site note of 24 Dec 2026 (Deathleaper
        // kept in a red-white main deck): with SIM_BENCH=keep the drafter benches every off-color card but the best one; while
        // it is kept, offers holding a way to make its color / a card of its color the deck could then cast.
        { const md = st.bench && st.bench.size ? st.pool.filter((c) => !st.bench.has(c.id)) : st.pool, mp = md === st.pool ? poolProfile : profile(md, cfg), t2 = mp.top, nl = md.filter((c) => !c.land), X = (R.x26 ||= { set: 0, setBad: 0, setB: 0, setBadB: 0, kOffers: 0, kSrc: 0, kCol: 0, kEither: 0, kCards: 0, kDrafts: 0 });
          if (t2.length === 2 && st.pick >= 4 && st.pick <= 5 && nl.length && nl.every((c) => fits(c, t2))) {
            X.set++; let bad = 0; for (const b of offer.bundles) { X.setB++; if (b.cards.filter((c) => !c.land && !fits(c, t2)).length >= 2) { bad++; X.setBadB++; } } if (bad) X.setBad++; }
          if (st.keeper && t2.length === 2 && md.includes(st.keeper) && !fits(st.keeper, t2)) { const kx = st.keeper.colors.filter((x) => !t2.includes(x)), all = offer.bundles.flatMap((b) => b.cards);
            const fxk = (c, x) => c.roles.includes("fixing") && (c.fix !== undefined ? c.fix.includes(x) : c.land ? c.colors.includes(x) : !!c.fixAny);
            const src = all.some((c) => kx.some((x) => fxk(c, x))), col = all.filter((c) => !c.land && c.colors.some((x) => kx.includes(x)) && fits(c, [...t2, ...kx])).length;
            X.kOffers++; if (src) X.kSrc++; if (col) X.kCol++; if (src || col) X.kEither++; X.kCards += col; if (!st.keptSeen) { st.keptSeen = 1; X.kDrafts++; } } }
        // Fed before asked again (experiment 019): the needs the pool asks for more often than it feeds, and what the offer does about them.
        if (st.pick >= 3) {
          const H = Object.keys(poolProfile.payoffs).filter((t) => !GENERIC_T.has(t) && !t.startsWith("devotion-") && st.pool.filter((c) => supplies(c, t)).length < poolProfile.payoffs[t]);
          if (H.length) { R.hungryOffers++; for (const b of offer.bundles) { let ask = 0, give = 0; for (const c of b.cards) { if (H.some((t) => supplies(c, t))) { give++; if (H.filter((t) => supplies(c, t)).every((t) => (c.light || []).includes(t))) R.giveLight++; } else if (H.some((t) => c.requires.includes(t))) ask++; } R.hungryAsk += ask; R.hungryGive += give; if (ask === 3) R.askOnlyB++; } }
        }
        // Alex's principles: does some bundle continue a thread the pool has, and the thread the last pick started?
        const th = seatThreads(st.pool, cfg), fresh = [...th].filter((t) => !prevThreads.has(t));
        const keeps = (ts) => offer.bundles.some((b) => ts.some((t) => continuesThread(b.cards, t)));
        if (th.size) { R.threadOffers++; if (keeps([...th])) R.threadKept++; }
        if (fresh.length) { R.freshOffers++; if (keeps(fresh)) R.freshKept++; }
        prevThreads = th;
        // Alex, 17 Dec 2026 (seeds 295969 and 364048): "I think it should give me options to branch out across more colors
        // especially if I've picked strong cards of multiple colors (I got multiple three color cards early on)"; "It should
        // identify when I might want to build a three color deck (for instance, one or more three color cards being picked
        // is a good indicator)". For a pool that holds a card of three or more colors: does the offer hold a nonland card
        // in one of that card's colors outside the pool's two main colors, and how many such cards.
        { const wide = st.pool.filter((c) => !c.land && c.colors.length >= 3), two = poolProfile.top.slice(0, 2);
          const reach = new Set(wide.flatMap((c) => c.colors).filter((x) => !two.includes(x)));
          if (wide.length && two.length === 2 && reach.size && st.pick >= 3) {
            const k = offer.bundles.flatMap((b) => b.cards).filter((c) => !c.land && c.colors.some((x) => reach.has(x))).length;
            R.wideOffers++; if (k) R.wideReach++; R.wideCards += k;
            if (offer.bundles.some((b) => b.cards.some((c) => c.land && c.roles.includes("fixing") && (c.fixAny || c.colors.some((x) => reach.has(x)))))) R.wideLand++;
          } }
        // Alex, 17 Dec 2026 (seed 52669): "Cloud coming with a fixing land is good, but it should also come with an Equipment
        // since it calls that out in its text." A three-color bundle whose three-color card asks for something specific:
        // does another card of the bundle supply it?
        for (const b of offer.bundles) if (b.style === "tri") {
          const an = b.cards.find((c) => !c.land && c.colors.length >= 3), asks = an ? an.requires.filter((t) => !GENERIC_T.has(t) && t !== "fixing" && !t.startsWith("devotion-")) : [];
          if (asks.length) { R.triAsk++; if (b.cards.some((c) => c !== an && asks.some((t) => contributes(c, t)))) R.triFed++; }
        }
        const mt = mainThread(st.pool);
        if (mt) { R.mainOffers++; if (offer.bundles.some((b) => continuesThread(b.cards, mt))) R.mainKept++; }
        // Alex, 10 Dec 2026: "basically every set of offerings is one pack that has three infect cards and two others that
        // focus on different things. What I want is sometimes 2-3 packs that have 1 or 2 infect cards and then cards that pull
        // at a different synergy thread." Where the main thread's cards sit in the offer: all three in one bundle, or spread
        // over two or three bundles; and whether a bundle with one or two of them holds a second synergy of its own.
        if (mt) {
          const tc = offer.bundles.map((b) => b.cards.filter((c) => inThread(c, mt)).length);
          // The same by family (critics, cycle 014): a bundle of three sacrifice cards is one thread to a player whichever of its tags each card carries.
          const famTags = [...new Set([...st.pool.flatMap((c) => c.requires), ...st.pool.flatMap((c) => c.enables)])].filter((t) => familyOf(t) === familyOf(mt));
          const fc = offer.bundles.map((b) => b.cards.filter((c) => famTags.some((t) => inThread(c, t))).length);
          R.famOffers = (R.famOffers || 0) + 1; if (fc.some((n) => n >= 3)) R.famFull = (R.famFull || 0) + 1; if (fc.filter((n) => n >= 3).length >= 2) R.famFull2 = (R.famFull2 || 0) + 1; if (fc.every((n) => n >= 3)) R.famAll = (R.famAll || 0) + 1;
          // Alex, 17 Dec 2026 (seed 364048): "there's a pattern of continuously offering me packs that have all three cards
          // related to a continuing theme... We should get more packs that are like 1 dungeon card, and two other cards that
          // might be following different synergy threads or are just generically good." How many of the main thread's
          // family each bundle holds, and how many the whole offer holds.
          for (const n of fc) R.famB[Math.min(3, n)]++;
          R.famCards += fc[0] + fc[1] + fc[2];
          if (tc.some((n) => n === 3)) R.mixFull++; else if (tc.filter((n) => n > 0).length >= 2) R.mixSpread++;
          R.mixCards += tc[0] + tc[1] + tc[2];
          offer.bundles.forEach((b, i) => { if (tc[i] === 1 || tc[i] === 2) { R.mixPart++; b.mixLinked = secondLink(b.cards, mt); if (b.mixLinked) R.mixLinked++; } });
          st.mixMt = mt;
        } else st.mixMt = null;
        // Alex, flag issue #3: after taking cards of a color, some bundle should have that color.
        const mainCol = poolProfile.top[0];
        // Removal in the pool's colors early (experiment 020): a pool with none yet, offers 3 to 6, and the longest run without any on offer.
        if (mainCol && st.pick >= 2 && st.pick <= 8) {
          const two = poolProfile.top.slice(0, 2), can = offer.bundles.some((b) => b.cards.some((c) => !c.land && c.roles.includes("removal") && !c.paperRem && fits(c, two)));
          if (st.pick >= 3 && st.pick <= 6 && poolProfile.removal === 0) { R.dryOffers++; if (!can) R.dryNone++; }
          st.dry = can ? 0 : (st.dry || 0) + 1; st.dryMax = Math.max(st.dryMax || 0, st.dry);
        }
        if (mainCol) { R.colorOffers++; if (offer.bundles.some((b) => b.cards.filter((c) => !c.land && c.colors.includes(mainCol)).length >= 2)) R.colorKept++; if (!offer.bundles.some((b) => b.cards.some((c) => c.colors.includes(mainCol)))) R.colorNone++; }
        for (const b of offer.bundles) { const l = lonelyNeedy(b.cards, poolProfile); R.needyFresh += l.fresh.length; R.needyAlone += l.alone.length; }
        // Alex, 10 Dec 2026: "can we have the decisionmaking be a little bit more picky about what offers to make? ... 'Noncreature
        // spell for X'. Well there are a lot of noncreature spells, so potentially we could up the percentage of cards that ought
        // to be multi-threaded." How each offered card is tied to the pool, from the fourth offer on: two or more real links,
        // one, only a faint one (a broad tag such as any noncreature spell), or none.
        // Alex, 11 Dec 2026 (experiment 032): "Weak cards can get offered, but ONLY when the synergy within a bucket or with the
        // existing deck is high." Counted on every offer with one fixed yardstick (WEAK: worth 3 or less to the pool; a tie
        // through a named type, card or condition, or a tag of specificity 0.25 or more), whatever the engine's own setting.
        for (const b of offer.bundles) { let nb = 0; for (const c of b.cards) if (!c.land) {
          R.offN = (R.offN || 0) + 1;
          if (isWeak(c, poolProfile, st.cfg, WEAK)) { R.weakN = (R.weakN || 0) + 1; if (bareWeak(c, b, poolProfile, st.cfg, st.ix, WEAK)) { R.bareN = (R.bareN || 0) + 1; nb++; } }
          if (c.pu <= 2 && bareWeak(c, b, poolProfile, st.cfg, st.ix, { at: 2, spec: WEAK.spec })) R.bare2 = (R.bare2 || 0) + 1;
        } R.bundN = (R.bundN || 0) + 1; if (nb) R.bundBare = (R.bundBare || 0) + 1; }
        if (st.pick >= 3) for (const b of offer.bundles) for (const c of b.cards) if (!c.land) {
          const ls = linkScore(c, poolProfile, st.cfg, st.ix, false);
          R.linkN = (R.linkN || 0) + 1; R.linkSum = (R.linkSum || 0) + ls;
          if (ls >= 2) R.link2 = (R.link2 || 0) + 1; else if (ls >= 1) R.link1 = (R.link1 || 0) + 1; else if (ls > 0) R.linkFaint = (R.linkFaint || 0) + 1; else R.link0 = (R.link0 || 0) + 1;
          // The same count with the asking side weighed by how specific the tag is (cycle 015).
          const lss = linkScore(c, poolProfile, st.cfg, st.ix, true);
          R.linkSumS = (R.linkSumS || 0) + lss;
          if (lss >= 2) R.link2s = (R.link2s || 0) + 1; else if (lss >= 1) R.link1s = (R.link1s || 0) + 1; else if (lss > 0) R.linkFaintS = (R.linkFaintS || 0) + 1;
        }
        const plan = poolProfile.top;
        const isFixLand = (c) => c.land && c.roles.includes("fixing");
        if (offer.bundles.some((b) => b.cards.some(isFixLand))) R.offersWithFixLand++;
        // Experiment 034: offers made to a pool that holds a card asking for fixing, and how many of them hold a fixing land.
        if (st.pool.some((c) => c.requires.includes("fixing"))) { R.fixAskOffers = (R.fixAskOffers || 0) + 1; if (offer.bundles.some((b) => b.cards.some(isFixLand))) R.fixAskLand = (R.fixAskLand || 0) + 1; }
        if (st.pick === 6 && plan.length === 2) st.planAt6 = plan.slice().sort().join("");
        if (st.pick >= 6 && plan.length === 2) { R.poolThirdN++; if (realThird(poolProfile, cfg)) R.poolThird++; }
        // A third color the player is in (critics, cycles 009 to 011: "three red cards and two fixers at pick 6, then one red
        // card in 54"): three or more nonland cards of one color outside the pool's two, from pick 7 on. Is that color still on
        // offer, and does the engine still call it the pool's third color?
        if (st.pick >= 6 && plan.length === 2) {
          const inv = ["W", "U", "B", "R", "G"].filter((x) => !plan.includes(x) && poolProfile.colorN[x] >= 3).sort((a, b) => poolProfile.color[b] - poolProfile.color[a])[0];
          if (inv) { const n = offer.bundles.flatMap((b) => b.cards).filter((c) => !c.land && c.colors.includes(inv) && fits(c, [...plan, inv])).length; R.invOffers++; R.invCards += n; if (!n) R.invNone++; if (realThird(poolProfile, cfg) === inv) R.invReal++; st.inv = 1; }
        }
        if (offer.bundles.some((b) => b.cards.some(isFixLand))) { st.fixOffers = (st.fixOffers || 0) + 1; st.lrun = (st.lrun || 0) + 1; st.lrunMax = Math.max(st.lrunMax || 0, st.lrun); st.lgap = 0; }
        else { st.lrun = 0; st.lgap = (st.lgap || 0) + 1; st.lgapMax = Math.max(st.lgapMax || 0, st.lgap); }
        // Early lands (critics C04 and C05, cycle 010): a colored fixing land at picks 2 and 3 that does not make the pool's main color.
        if (mainCol && st.pick >= 1 && st.pick <= 2) for (const c of offer.bundles.flatMap((b) => b.cards)) if (isFixLand(c) && c.colors.length) { R.earlyLands++; if (!c.colors.includes(mainCol)) R.earlyLandsOff++; }
        // A land for the pool's own pair (critics C01 and C03, cycle 009): a fixing land that makes both of the pool's two main colors.
        if (st.pick >= 3 && plan.length === 2) { const n = offer.bundles.flatMap((b) => b.cards).filter((c) => isFixLand(c) && (c.colors.length ? plan.every((x) => c.colors.includes(x)) : c.fix === "WUBRG")).length; R.pairLandsOff += n; st.pairLands = (st.pairLands || 0) + n; }
        for (const b of offer.bundles) {
          const ls = b.cards.filter((c) => c.land);
          R.landsOff += ls.length; if (ls.length) R.landBundles++;
          R.fixLandsOff += ls.filter(isFixLand).length;
          // A fixing land the pool could use: it makes at least one of the pool's two main colors (or any color).
          R.usableFixLandsOff += ls.filter((c) => isFixLand(c) && (!plan.length || !c.colors.length || c.colors.some((x) => plan.includes(x)))).length;
          if (st.pick >= 6 && plan.length === 2) for (const c of b.cards) if (!c.land) { R.lateCards++; if (!fits(c, plan)) R.lateThird++; }
          // Is the land one this pool can use in full: every color it makes is one of the pool's two main colors, a real third
          // color, or the color of an off-color card in the same bundle (critics, cycle 006: "half-on-color Guildgates")?
          if (st.pick >= 3 && plan.length === 2) { const t3 = realThird(poolProfile, cfg); const ok = [...plan, t3, ...b.cards.filter((c) => !c.land).flatMap((c) => c.colors)]; for (const c of ls.filter(isFixLand)) { R.fixLate++; if (c.colors.every((x) => ok.includes(x))) R.fixLateOn++; } }
          // A late pivot, read with the third color in mind: two or more cards outside the pool's colors, where a real third color counts as the pool's.
          if (st.pick >= 6 && plan.length === 2) { const t3 = realThird(poolProfile, cfg); if (b.cards.filter((c) => !c.land && !fits(c, t3 ? [...plan, t3] : plan)).length >= 2) R.latePivot3++; }
          if (b.style === "tri") R.triB++;
          // A theme bundle spent on a want the pool barely holds (strength under 2.5: one card with a one-point gap or none, and nothing feeding it).
          if (b.kind === "thread" && b.theme) { R.themeB++; if (!b.theme.startsWith("card:") && threadStrength(st.pool, b.theme) < 2.5) R.minorSeat++; }
          // Bodies (experiment 018): when the pool is short of creatures (fewer than 1.1 a pick), a theme bundle with none.
          if (b.kind === "thread" && b.theme && st.pick >= 3 && poolProfile.creatures < 1.1 * st.pick) { R.shortTheme++; if (!b.cards.some((c) => c.creature)) R.shortThemeBare++; }
          if (b.kind === "thread" && b.theme && st.pick >= 2 && poolProfile.top.length === 2) { R.threadB2++; if (b.cards.filter((c) => !c.land && fits(c, poolProfile.top.slice(0, 2))).length < 2) R.threadOff++; }
          if (b.kind === "toolkit" && b.splash) R.thirdB++;
          R.bundles++;
          R.needyBad += needyUnsupported(b.cards, st.pool, cfg, poolProfile).length;   // judged with the run's own settings (cycle 022: an experiment run counted a card the engine had supported through an off color)
          R.fixingOffered += b.cards.filter((c) => c.roles.includes("fixing")).length;
          if (st.pick >= 6 && plan.length === 2) {
            const off = b.cards.filter((c) => !c.land && !fits(c, plan)).length;
            R.lateBundles++; if (off >= 2) R.latePivot++; if (off === 1) R.lateOneOff++;
            for (const c of b.cards) if (!c.land && !fits(c, plan)) { R.lateOff++; if (!splashColor(c, plan)) R.lateOffHard++; }
            if (b.style === "package") { R.latePkg++; if (liveTheme(b.theme, poolProfile)) R.latePkgLive++; }
          }
        }
        const probs = choiceProbs(offer, st.pool, st.pick);
        const ms = Math.max(...probs);
        R.maxShare.push(ms); if (ms > 0.6) R.lopsided++; R.offers++; R.spread += offer.spread;
        const pw = offer.bundles.map((b) => BOTS.power(b, st.pool, st.pick));
        const sy = offer.bundles.map((b) => BOTS.synergy(b, st.pool, st.pick));
        if (pw.indexOf(Math.max(...pw)) !== sy.indexOf(Math.max(...sy))) R.disagree++;
        const scores = offer.bundles.map((b) => BOTS[bot](b, st.pool, st.pick));
        const idx = bot === "random" ? Math.floor(pr() * 3) : scores.indexOf(Math.max(...scores));
        const took = offer.bundles[idx].cards;
        pickBundle(st, idx);
        if (process.env.SIM_BENCH === "keep" && st.pick >= 3) { const top2 = profile(st.pool, cfg).top; if (top2.length === 2) { const off = st.pool.filter((c) => !c.land && !fits(c, top2));
            if (!st.keeper || fits(st.keeper, top2)) st.keeper = off.filter((c) => c.ps >= 5 && c.colors.length < 3).sort((x, y) => y.ps - x.ps)[0] || null;
            st.bench = new Set(off.filter((c) => c !== st.keeper).map((c) => c.id)); } R.benched = (R.benched || 0) + (isDone(st) ? st.bench.size : 0); }
        else if (process.env.SIM_BENCH && st.pick >= 3) { const top2 = profile(st.pool, cfg).top; st.bench = new Set(top2.length === 2 ? st.pool.filter((c) => !c.land && !c.colors.every((x) => top2.includes(x))).map((c) => c.id) : []); R.benched = (R.benched || 0) + (isDone(st) ? st.bench.size : 0); }
        R.landsTaken += took.filter((c) => c.land).length; R.fixLandsTaken += took.filter(isFixLand).length;
        for (const c of took) for (const t of lookingFor(c, st.pool)) if (!pending.some((w) => w.t === t)) pending.push({ t, at: st.pick });
      }
    } catch (e) { R.failed++; continue; }
    draftTotal++;
    memory.push(st.seen); if (memory.length > 3) memory.shift();
    const deck = buildDeck(st.pool, cfg);
    if (deck.viable) R.viable++;
    if (deck.values.filter((v) => v >= 4.5).length >= 18) R.strong++;
    R.playables += deck.playables;
    R.rares += deck.rares; if (deck.rares >= 2 && deck.rares <= 5) R.rareOk++;
    R.twoDrops += deck.cards.filter((c) => c.creature && c.cmc <= 2).length;
    if (!st.pairLands) R.pairLandNone++;
    if (st.inv) R.invDrafts++; if ((st.fixOffers || 0) <= 2) R.fewLands++; if ((st.lrunMax || 0) >= 3) R.landRun3++; if ((st.lgapMax || 0) >= 5) R.landGap5++;
    if ((st.dryMax || 0) >= 4) R.dryRun4++; if (st.pool.filter((c) => c.roles.includes("removal") && !c.paperRem).length <= 1) R.lowRemoval++;
    R.creatures += deck.creatures; if (deck.creatures < 11) R.deckUnder11++; { const pc = st.pool.filter((c) => c.creature).length; R.poolCre += pc; if (pc < 13) R.poolUnder13++; } if (deck.splash) R.splash++; R.deckLands += deck.lands.length;
    R.score += deck.score;
    // Mana curve (Alex, 4 Dec 2026: a really good limited deck averages between 2 and 3).
    const mean = (l) => l.reduce((a, c) => a + c.cmc, 0) / Math.max(1, l.length);
    const dm = mean(deck.cards); R.deckMv += dm; if (dm >= 2 && dm <= 3) R.curveOk++;
    R.poolMv += mean(st.pool.filter((c) => !c.land));
    R.cheap += deck.cards.filter((c) => c.cmc <= 2).length; R.top += deck.cards.filter((c) => c.cmc >= 5).length;
    if (st.planAt6) { R.colorChangeN++; if (st.planAt6 !== deck.colors.slice().sort().join("")) R.colorChange++; }
    const third = deck.cards.filter((c) => !fits(c, deck.colors)).length;
    R.thirdCards += third; if (third >= 3) R.deck3++;
    const key = deck.colors.join("");
    R.colors[key] = (R.colors[key] || 0) + 1;
    const dp = profile(deck.cards);
    deck.cards.forEach((c, i) => {
      R.deckCards++;
      if (c.pu <= 3) R.weakInDeck++;
      if (deck.values[i] >= c.pu + 1.5) R.synergyRealized++;
      if (c.ps - c.pu >= 2) { const f = supportAtOwnLevel(c, dp); if (f != null) { const k = c.supn || 0; R.gapN[k] = (R.gapN[k] || 0) + 1; R.gapSum[k] = (R.gapSum[k] || 0) + f; if (f >= 0.999) R.gapMet[k] = (R.gapMet[k] || 0) + 1; } }
      deckCount.set(c.id, (deckCount.get(c.id) || 0) + 1);
    });
    for (const c of st.pool) { R.picks++; if (!c.land && !fits(c, deck.colors)) R.offColorPicks++; }
  }
  results[bot] = R;
}

const pct = (a, b) => (100 * a / Math.max(1, b)).toFixed(1) + "%";
console.log(`Cards in pool: ${cards.length}   drafts per bot: ${N}`);
console.log("bot      viable  deck-score  strong(18+@4.5)  avg-playables  weak(pu<=3)-in-deck  synergy-realized  lopsided-offers  mean-max-share  power≠synergy-best  off-color-picks  failed");
for (const [bot, R] of Object.entries(results)) {
  const n = N - R.failed;
  console.log(bot.padEnd(8),
    pct(R.viable, n).padStart(6),
    (R.score / n).toFixed(1).padStart(11),
    pct(R.strong, n).padStart(14),
    (R.playables / n).toFixed(1).padStart(14),
    pct(R.weakInDeck, R.deckCards).padStart(20),
    pct(R.synergyRealized, R.deckCards).padStart(17),
    pct(R.lopsided, R.offers).padStart(16),
    (R.maxShare.reduce((a, b) => a + b, 0) / R.maxShare.length).toFixed(2).padStart(15),
    pct(R.disagree, R.offers).padStart(19),
    pct(R.offColorPicks, R.picks).padStart(16),
    String(R.failed).padStart(7));
}
console.log("\nbot      late-bundles:pivot(2+ off)  flex(1 off)  unsupported-synergy  rares/deck  rares-in-2-5  2-drop-creatures  creatures  splash  drafted-lands-played  fixing-offered/draft");
for (const [bot, R] of Object.entries(results)) {
  const n = N - R.failed;
  console.log(bot.padEnd(8), pct(R.latePivot, R.lateBundles).padStart(26), pct(R.lateOneOff, R.lateBundles).padStart(12), String(R.needyBad).padStart(20),
    (R.rares / n).toFixed(1).padStart(11), pct(R.rareOk, n).padStart(13), (R.twoDrops / n).toFixed(1).padStart(17), (R.creatures / n).toFixed(1).padStart(10),
    pct(R.splash, n).padStart(7), (R.deckLands / n).toFixed(1).padStart(21), (R.fixingOffered / n).toFixed(1).padStart(21));
}
const offered = [...offerCount.values()];
console.log(`\nVariety: ${offerCount.size}/${cards.length} cards offered at least once; ${deckCount.size}/${cards.length} made at least one deck.`);
const perDraft = offered.map((v) => v / draftTotal).sort((a, b) => b - a);
console.log(`Most-offered card appears in ${(100 * perDraft[0]).toFixed(1)}% of drafts; median card ${(100 * perDraft[Math.floor(perDraft.length / 2)]).toFixed(1)}%. Expected if uniform: ${(100 * 108 / cards.length).toFixed(1)}%.`);
const top = [...offerCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, v]) => `${cards.find((c) => c.id === id).name} (${(100 * v / draftTotal).toFixed(0)}%)`);
console.log("Most offered:", top.join(", "));
const byPu = {};
for (const c of cards) { const k = c.pu; byPu[k] ??= { n: 0, deck: 0 }; byPu[k].n++; byPu[k].deck += deckCount.get(c.id) || 0; }
console.log("Deck appearances per card, by raw power:", Object.entries(byPu).map(([k, v]) => `${k}:${(v.deck / v.n / draftTotal * 100).toFixed(1)}%`).join("  "));
console.log("Synergy deck colors:", Object.entries(results.synergy.colors).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + " " + v).join(", "));

console.log("\nWhat a card points at, on offer within two picks:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.lookMet, R.lookFor)} of ${(R.lookFor / Math.max(1, N - R.failed)).toFixed(1)} per draft`).join("   "));
console.log("\nSplash bundles per draft:  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.splashB / Math.max(1, N - R.failed)).toFixed(2)} (flex ${(R.flexB / Math.max(1, N - R.failed)).toFixed(2)})`).join("   "));
console.log("\nLands and colors:");
console.log("bot       lands offered/draft   fixing lands   usable fixing lands   offers with a fixing land   lands taken   fixing lands taken   lands in deck   late cards outside the two main colors   color pair changed after pick 6   decks with 3+ cards of a third color");
for (const [bot, R] of Object.entries(results)) { const n = N - R.failed; console.log(bot.padEnd(8), (R.landsOff / n).toFixed(1).padStart(18), (R.fixLandsOff / n).toFixed(1).padStart(14), (R.usableFixLandsOff / n).toFixed(1).padStart(21), pct(R.offersWithFixLand, R.offers).padStart(27), (R.landsTaken / n).toFixed(2).padStart(13), (R.fixLandsTaken / n).toFixed(2).padStart(20), (R.deckLands / n).toFixed(2).padStart(15), pct(R.lateThird, R.lateCards).padStart(40), pct(R.colorChange, R.colorChangeN).padStart(33), pct(R.deck3, n).padStart(38)); }
console.log("Three-color bundles per draft (early):  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.triB / Math.max(1, N - R.failed)).toFixed(2)}`).join("   ") + "\nThird-color bundles per draft (late):  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.thirdB / Math.max(1, N - R.failed)).toFixed(2)}`).join("   ")
  + "\nFixing lands offered from pick 4 on that make only colors the pool is in:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.fixLateOn, R.fixLate)}`).join("   ")
  + "\nPool short of creatures: theme bundles then, and those with no creature; pools under 13 creatures; decks under 11:  " + Object.entries(results).map(([bot, R]) => `${bot} ${R.shortTheme} / ${pct(R.shortThemeBare, Math.max(1, R.shortTheme))}; ${pct(R.poolUnder13, Math.max(1, N - R.failed))}; ${pct(R.deckUnder11, Math.max(1, N - R.failed))}`).join("   ")
  + "\nNeeds the pool asks for more than it feeds: offered cards that only ask again, per card that feeds one; bundles of three askers per draft:  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.hungryAsk / Math.max(1, R.hungryGive)).toFixed(2)} / ${(R.askOnlyB / Math.max(1, N - R.failed)).toFixed(2)}`).join("   ")
  + "\nLands that make both of the pool's two colors, offered per draft from pick 4; drafts that saw none:  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.pairLandsOff / Math.max(1, N - R.failed)).toFixed(1)} / ${pct(R.pairLandNone, Math.max(1, N - R.failed))}`).join("   ")
  + "\nRemoval: offers 3-6 to a pool with none that hold none it can cast; drafts with four such offers running (2-8); pools ending with one or none:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.dryNone, Math.max(1, R.dryOffers))} / ${pct(R.dryRun4, Math.max(1, N - R.failed))} / ${pct(R.lowRemoval, Math.max(1, N - R.failed))}`).join("   ")
  + "\nLight suppliers (one small mill, one loot, one token) among the cards that feed a need the pool is short of:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.giveLight, Math.max(1, R.hungryGive))}`).join("   ")
  + "\nTheme bundles per draft, and those spent on a want the pool barely holds:  " + Object.entries(results).map(([bot, R]) => `${bot} ${(R.themeB / Math.max(1, N - R.failed)).toFixed(1)} / ${(R.minorSeat / Math.max(1, N - R.failed)).toFixed(2)}`).join("   ")
  + "\nLate offers where the pool has a real third color:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.poolThird, R.poolThirdN)}`).join("   ")
  + "\nA third color with three or more cards in the pool (late offers): drafts with one; offers then with no card of it; cards of it per offer; offers where the engine counts it as the third color:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.invDrafts, Math.max(1, N - R.failed))} / ${pct(R.invNone, Math.max(1, R.invOffers))} / ${(R.invCards / Math.max(1, R.invOffers)).toFixed(2)} / ${pct(R.invReal, Math.max(1, R.invOffers))}`).join("   ")
  + "\nDrafts with two or fewer offers holding a fixing land; with five offers running that hold none; with three running that hold one:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.fewLands, Math.max(1, N - R.failed))} / ${pct(R.landGap5, Math.max(1, N - R.failed))} / ${pct(R.landRun3, Math.max(1, N - R.failed))}`).join("   ")
  + "\nLate bundles with two or more cards outside the pool's colors (third color counted):  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.latePivot3, R.lateBundles)}`).join("   "));
console.log("\nMana curve:");
console.log("bot       deck avg mana value   decks averaging 2-3   pool avg   offered avg   cards at 2 or less   cards at 5 or more");
for (const [bot, R] of Object.entries(results)) { const n = N - R.failed; console.log(bot.padEnd(8), (R.deckMv / n).toFixed(2).padStart(18), pct(R.curveOk, n).padStart(21), (R.poolMv / n).toFixed(2).padStart(10), (R.offerMvSum / Math.max(1, R.offerMvN)).toFixed(2).padStart(13), (R.cheap / n).toFixed(1).padStart(20), (R.top / n).toFixed(1).padStart(20)); }
console.log("\nAlex's offer principles (guardrails since cycle 002):");
console.log("bot       offers continuing a pool thread   offers continuing the thread just started   new build-arounds offered with nothing for them   (per draft)");
for (const [bot, R] of Object.entries(results)) console.log(bot.padEnd(8), pct(R.threadKept, R.threadOffers).padStart(22), pct(R.freshKept, R.freshOffers).padStart(38), pct(R.needyAlone, R.needyFresh).padStart(44), (R.needyAlone / Math.max(1, N - R.failed)).toFixed(1).padStart(18));
console.log("Where the main thread's cards sit (Alex, 10 Dec 2026): offers with a bundle of three of them / offers with them spread over two or three bundles and no bundle of three / cards of it per offer / bundles with one or two of them that hold a second synergy:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.mixFull, Math.max(1, R.mainOffers))} / ${pct(R.mixSpread, Math.max(1, R.mainOffers))} / ${(R.mixCards / Math.max(1, R.mainOffers)).toFixed(2)} / ${pct(R.mixLinked, Math.max(1, R.mixPart))}`).join("   "));
console.log("Fixing for cards that ask for it (Alex, 15 Dec 2026): offers to a pool holding a gold card with three or more colored symbols that hold a fixing land: " + Object.entries(results).map(([b, R]) => b + " " + pct(R.fixAskLand || 0, R.fixAskOffers || 1) + " of " + (R.fixAskOffers || 0)).join(", "));
console.log("Main thread per bundle (Alex, 17 Dec 2026): bundles holding 3 / 2 / 1 / 0 cards of the main thread's family; family cards per offer: " + Object.entries(results).map(([b, R]) => { const t = R.famB.reduce((x, y) => x + y, 0); return `${b} ${pct(R.famB[3], t)} / ${pct(R.famB[2], t)} / ${pct(R.famB[1], t)} / ${pct(R.famB[0], t)}; ${(R.famCards / Math.max(1, R.famOffers || 0)).toFixed(2)}`; }).join("   "));
console.log("Themes by stage (Alex, 18 Dec 2026), picks 1-6 then 7-12. Bundles that are tribal / tribal for a type the deck has fewer than three creatures of / themed around something the deck had no stake in; offers with a thin tribal bundle / with a new theme / with two bundles all feeding the main thread:");
for (const [b, R] of Object.entries(results)) { const T = R.th, f = (a, n, k) => (100 * a[k] / Math.max(1, n[k])).toFixed(1); console.log(`  ${b}: ` + [0, 1].map((k) => `${f(T.tribal, T.n, k)}% / ${f(T.thin, T.n, k)}% / ${f(T.fresh, T.n, k)}%; offers ${f(T.thinOffers, T.offers, k)}% / ${f(T.freshOffers, T.offers, k)}% / ${f(T.two, T.offers, k)}%`).join("   then   ")); }
console.log("Cycle 025 (Alex, 23 Dec 2026). Drafts where a two-color deck held an off-color card and nothing making its color / of those, offered a card that makes it / took one / such offers holding one / drafts with a whole bundle of any of the deck's themes three offers running:  " + Object.entries(results).map(([b, R]) => { const X = R.x22 || {}; return `${b} ${pct(X.offAskD || 0, X.drafts || 1)} / ${pct(X.offFedD || 0, X.offAskD || 1)} / ${pct(X.offGotD || 0, X.offAskD || 1)} / ${pct(X.offFed || 0, X.offAsk || 1)} / ${pct(X.run3any || 0, X.drafts || 1)}`; }).join("   "));
console.log("Cycle 022 (Alex, 19 Dec 2026). Offered cards with an off color / late offers with a bundle continuing the key card's thread / offers with a bundle that is all one theme / drafts with such a bundle three offers running / offered cards that are second copies (per 1,000) / that ask for one (per 1,000):  " + Object.entries(results).map(([b, R]) => { const X = R.x22 || {}; return `${b} ${pct(X.off || 0, X.cards || 1)} / ${pct(X.keyKept || 0, X.keyN || 1)} / ${pct(X.whole || 0, X.offers || 1)} / ${pct(X.run3d || 0, X.drafts || 1)} / ${(1000 * (X.dupOff || 0) / (X.cards || 1)).toFixed(1)} / ${(1000 * (X.askOff || 0) / (X.cards || 1)).toFixed(1)}`; }).join("   "));
console.log("The deck's other themes late (critics, cycle 021), picks 7-12. Offers with a card of the deck's second thread / with a bundle continuing it (two of three cards) / share of late offers where the deck has one; a creature type the deck has five of and a card asking for: offers with a card of it:  " + Object.entries(results).map(([b, R]) => `${b} ${pct(R.th.secSeen || 0, R.th.secN || 1)} / ${pct(R.th.secKept || 0, R.th.secN || 1)} / ${pct(R.th.secN || 0, R.th.offers[1] || 1)}; ${pct(R.th.trSeen || 0, R.th.trN || 1)}`).join("   "));
console.log("Cycle 026. Picks 5 and 6, a deck with every nonland card castable in its two colors: share of those picks' offers / of them, holding a bundle with two or more cards outside its colors / such bundles: " + Object.entries(results).map(([b, R]) => `${b} ${pct(R.x26.set, 2 * (N - R.failed))} / ${pct(R.x26.setBad, R.x26.set)} / ${pct(R.x26.setBadB, R.x26.setB)}`).join("   ")
  + (process.env.SIM_BENCH === "keep" ? "\nA drafter who benches every off-color card but one (Alex, 24 Dec 2026): drafts with a kept card / offers while it is kept holding a way to make its color / a card of its color / either / such cards per offer: " + Object.entries(results).map(([b, R]) => `${b} ${pct(R.x26.kDrafts, N - R.failed)} / ${pct(R.x26.kSrc, R.x26.kOffers)} / ${pct(R.x26.kCol, R.x26.kOffers)} / ${pct(R.x26.kEither, R.x26.kOffers)} / ${(R.x26.kCards / Math.max(1, R.x26.kOffers)).toFixed(2)}`).join("   ") : ""));
console.log("The main deck steers offers (Alex, 18 Dec 2026): from pick 4, nonland cards on offer castable in the pool's two main colors" + (process.env.SIM_BENCH ? " (drafters bench their off-color cards after each pick; cards in the sideboard at the end, per draft: " + Object.entries(results).map(([b, R]) => `${b} ${((R.benched || 0) / Math.max(1, N - R.failed)).toFixed(1)}`).join(", ") + ")" : "") + ": " + Object.entries(results).map(([b, R]) => `${b} ${(100 * (R.inTwo || 0) / Math.max(1, R.inTwoN || 0)).toFixed(1)}%`).join(", "));
console.log("Three-color cards in the pool (Alex, 17 Dec 2026): offers holding a card in one of their colors outside the two main ones / such cards per offer / offers with a land for it: " + Object.entries(results).map(([b, R]) => `${b} ${pct(R.wideReach, R.wideOffers)} / ${(R.wideCards / Math.max(1, R.wideOffers)).toFixed(2)} / ${pct(R.wideLand, R.wideOffers)} (of ${(R.wideOffers / (N - R.failed)).toFixed(1)} offers a draft)`).join("   "));
console.log("Three-color bundles whose three-color card asks for something: another card of the bundle supplies it (Alex, 17 Dec 2026): " + Object.entries(results).map(([b, R]) => `${b} ${pct(R.triFed, R.triAsk)} of ${(R.triAsk / (N - R.failed)).toFixed(2)} a draft`).join("   "));
console.log("Supported, card by card (Alex, 16 Dec 2026): deck cards with a gap of 2 or more, per deck / those whose needs the deck meets in full at the card's own level / average share met; then by level (fetch 1, one at a time 3, several 5, steady flow 7, none): " + Object.entries(results).map(([b, R]) => { const n = N - R.failed, t = (o) => Object.values(o).reduce((x, y) => x + y, 0); return `${b} ${(t(R.gapN) / n).toFixed(1)} / ${pct(t(R.gapMet), t(R.gapN))} / ${pct(t(R.gapSum), t(R.gapN))} [` + [1, 3, 5, 7, 0].map((k) => `${k || "-"}: ${pct(R.gapMet[k] || 0, R.gapN[k] || 0)} of ${((R.gapN[k] || 0) / n).toFixed(1)}`).join(", ") + "]"; }).join("   "));
console.log("Weak cards on offer (Alex, 11 Dec 2026): offered cards worth 3 or less to the pool / of all offered cards, weak with nothing that specifically works with them / the same for cards at 2 or less / bundles holding such a card:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.weakN || 0, R.offN || 1)} / ${pct(R.bareN || 0, R.offN || 1)} / ${pct(R.bare2 || 0, R.offN || 1)} / ${pct(R.bundBare || 0, R.bundN || 1)}`).join("   "));
console.log("How offered cards are tied to the pool, from the fourth offer on (Alex, 10 Dec 2026): two or more real links / one / only a faint link / none / average link score:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.link2 || 0, R.linkN || 1)} / ${pct(R.link1 || 0, R.linkN || 1)} / ${pct(R.linkFaint || 0, R.linkN || 1)} / ${pct(R.link0 || 0, R.linkN || 1)} / ${((R.linkSum || 0) / (R.linkN || 1)).toFixed(2)}`).join("   "));
console.log("The same with the asking side weighed by how specific the tag is (cycle 015): two or more / only a faint link / average:  " + Object.entries(results).map(([bot, R]) => `${bot} ${pct(R.link2s || 0, R.linkN || 1)} / ${pct(R.linkFaintS || 0, R.linkN || 1)} / ${((R.linkSumS || 0) / (R.linkN || 1)).toFixed(2)}`).join("   "));
console.log("bot       offers continuing the pool's main thread   offers with a bundle in the pool's main color   offers with no card in that color");
for (const [bot, R] of Object.entries(results)) console.log(bot.padEnd(8), pct(R.mainKept, R.mainOffers).padStart(30), pct(R.colorKept, R.colorOffers).padStart(44), pct(R.colorNone, R.colorOffers).padStart(38));
// Guardrails: the limits every change has to stay inside. Set SIM_JSON=path to also write the numbers; exit code 1 if any limit is broken.
const tot = (o) => Object.values(o).reduce((x, y) => x + y, 0);
const g = (bot) => { const R = results[bot], n = N - R.failed; return { fixAskLand: (R.fixAskLand || 0) / (R.fixAskOffers || 1), fixAskOffers: (R.fixAskOffers || 0) / (n * 12), famFull: (R.famFull || 0) / (R.famOffers || 1), famFull2: (R.famFull2 || 0) / (R.famOffers || 1), famAll: (R.famAll || 0) / (R.famOffers || 1), weak: (R.weakN || 0) / (R.offN || 1), bare: (R.bareN || 0) / (R.offN || 1), bare2: (R.bare2 || 0) / (R.offN || 1), bundBare: (R.bundBare || 0) / (R.bundN || 1), link2: (R.link2 || 0) / (R.linkN || 1), link2s: (R.link2s || 0) / (R.linkN || 1), link1s: (R.link1s || 0) / (R.linkN || 1), linkFaintS: (R.linkFaintS || 0) / (R.linkN || 1), linkAvgS: (R.linkSumS || 0) / (R.linkN || 1), link1: (R.link1 || 0) / (R.linkN || 1), linkFaint: (R.linkFaint || 0) / (R.linkN || 1), link0: (R.link0 || 0) / (R.linkN || 1), linkAvg: (R.linkSum || 0) / (R.linkN || 1), invDrafts: R.invDrafts / n, invNone: R.invNone / Math.max(1, R.invOffers), invCards: R.invCards / Math.max(1, R.invOffers), invReal: R.invReal / Math.max(1, R.invOffers), mixFull: R.mixFull / Math.max(1, R.mainOffers), mixSpread: R.mixSpread / Math.max(1, R.mainOffers), mixCards: R.mixCards / Math.max(1, R.mainOffers), mixLinked: R.mixLinked / Math.max(1, R.mixPart), fewLands: R.fewLands / n, landGap5: R.landGap5 / n, landRun3: R.landRun3 / n, threadOff: R.threadOff / Math.max(1, R.threadB2), earlyLandsOff: R.earlyLandsOff / Math.max(1, R.earlyLands), earlyLandsPerDraft: R.earlyLands / n, pairLandsOff: R.pairLandsOff / n, pairLandNone: R.pairLandNone / n, viable: R.viable / n, score: R.score / n, landsOff: R.landsOff / n, fixLandsOff: R.fixLandsOff / n, usableFixLandsOff: R.usableFixLandsOff / n, offersWithFixLand: R.offersWithFixLand / R.offers, landsTaken: R.landsTaken / n, fixLandsTaken: R.fixLandsTaken / n, deckLands: R.deckLands / n, lateThird: R.lateThird / Math.max(1, R.lateCards), colorChange: R.colorChange / Math.max(1, R.colorChangeN), deck3: R.deck3 / n, themePerDraft: R.themeB / n, dryNone: R.dryNone / Math.max(1, R.dryOffers), dryRun4: R.dryRun4 / n, lowRemoval: R.lowRemoval / n, lightShare: R.giveLight / Math.max(1, R.hungryGive), askPerGive: R.hungryAsk / Math.max(1, R.hungryGive), askOnlyPerDraft: R.askOnlyB / n, givePerOffer: R.hungryGive / Math.max(1, R.hungryOffers), shortThemeBare: R.shortThemeBare / Math.max(1, R.shortTheme), shortTheme: R.shortTheme / n, poolUnder13: R.poolUnder13 / n, deckUnder11: R.deckUnder11 / n, poolCreatures: R.poolCre / n, minorSeatPerDraft: R.minorSeat / n, fixLateOn: R.fixLateOn / Math.max(1, R.fixLate), latePivot3: R.latePivot3 / Math.max(1, R.lateBundles), triPerDraft: R.triB / n, thirdPerDraft: R.thirdB / n, poolThird: R.poolThird / Math.max(1, R.poolThirdN), splashDecks: R.splash / n, splashPerDraft: R.splashB / n, flexPerDraft: R.flexB / n, lookMet: R.lookMet / Math.max(1, R.lookFor), lookPerDraft: R.lookFor / n, deckMv: R.deckMv / n, curveOk: R.curveOk / n, poolMv: R.poolMv / n, offerMv: R.offerMvSum / Math.max(1, R.offerMvN), cheap: R.cheap / n, top: R.top / n, raresOk: R.rareOk / n, rares: R.rares / n, needyBad: R.needyBad, failed: R.failed, lopsided: R.lopsided / R.offers, latePivot: R.latePivot / Math.max(1, R.lateBundles), latePkgLive: R.latePkgLive / Math.max(1, R.latePkg), lateOffHard: R.lateOffHard / Math.max(1, R.lateOff), mainKept: R.mainKept / Math.max(1, R.mainOffers), colorKept: R.colorKept / Math.max(1, R.colorOffers), colorNone: R.colorNone / Math.max(1, R.colorOffers), threadKept: R.threadKept / Math.max(1, R.threadOffers), freshKept: R.freshKept / Math.max(1, R.freshOffers), needyAlone: R.needyAlone / Math.max(1, R.needyFresh), needyAlonePerDraft: R.needyAlone / Math.max(1, n), synergyRealized: R.synergyRealized / R.deckCards, fam3: R.famB[3] / Math.max(1, R.famB.reduce((x, y) => x + y, 0)), fam2: R.famB[2] / Math.max(1, R.famB.reduce((x, y) => x + y, 0)), fam1: R.famB[1] / Math.max(1, R.famB.reduce((x, y) => x + y, 0)), famCards: R.famCards / Math.max(1, R.famOffers || 0), tribalEarly: R.th.tribal[0] / Math.max(1, R.th.n[0]), tribalLate: R.th.tribal[1] / Math.max(1, R.th.n[1]), thinEarly: R.th.thin[0] / Math.max(1, R.th.n[0]), thinLate: R.th.thin[1] / Math.max(1, R.th.n[1]),
      freshEarly: R.th.fresh[0] / Math.max(1, R.th.n[0]), freshLate: R.th.fresh[1] / Math.max(1, R.th.n[1]), thinOffersLate: R.th.thinOffers[1] / Math.max(1, R.th.offers[1]), freshOffersLate: R.th.freshOffers[1] / Math.max(1, R.th.offers[1]),
      offOffered: (R.x22 ? R.x22.off / Math.max(1, R.x22.cards) : 0), keyKept: (R.x22 ? R.x22.keyKept / Math.max(1, R.x22.keyN) : 0), wholeAny: (R.x22 ? R.x22.whole / Math.max(1, R.x22.offers) : 0), wholeRun3: (R.x22 ? (R.x22.run3d || 0) / Math.max(1, R.x22.drafts) : 0), offFixOffers: (R.x22 ? (R.x22.offFed || 0) / Math.max(1, R.x22.offAsk || 0) : 0), offFixDrafts: (R.x22 ? (R.x22.offFedD || 0) / Math.max(1, R.x22.offAskD || 0) : 0), offAskDrafts: (R.x22 ? (R.x22.offAskD || 0) / Math.max(1, R.x22.drafts) : 0), offGotDrafts: (R.x22 ? (R.x22.offGotD || 0) / Math.max(1, R.x22.offAskD || 0) : 0), wholeRun3any: (R.x22 ? (R.x22.run3any || 0) / Math.max(1, R.x22.drafts) : 0), own1: (R.x22 ? (R.x22.own1 || 0) / Math.max(1, R.x22.drafts) : 0), own2: (R.x22 ? (R.x22.own2 || 0) / Math.max(1, R.x22.drafts) : 0), ownMean: (R.x22 ? (R.x22.ownOffers || 0) / Math.max(1, R.x22.drafts) : 0), offLack: (R.x22 ? (R.x22.offLack || 0) / Math.max(1, R.x22.cards) : 0), offTie: (R.x22 ? (R.x22.offTie || 0) / Math.max(1, R.x22.offLack || 1) : 0), offTieN: (R.x22 ? (R.x22.offTie || 0) : 0), dupOffered: (R.x22 ? R.x22.dupOff / Math.max(1, R.x22.cards) : 0), dupAsked: (R.x22 ? R.x22.askOff / Math.max(1, R.x22.cards) : 0),
      secondSeen: (R.th.secSeen || 0) / Math.max(1, R.th.secN || 0), secondKept: (R.th.secKept || 0) / Math.max(1, R.th.secN || 0), secondHas: (R.th.secN || 0) / Math.max(1, R.th.offers[1]), tribeSeen: (R.th.trSeen || 0) / Math.max(1, R.th.trN || 0),
      twoWholeEarly: R.th.two[0] / Math.max(1, R.th.offers[0]), twoWholeLate: R.th.two[1] / Math.max(1, R.th.offers[1]),
      invOffersN: R.invOffers || 0, settledBad: R.x26 ? R.x26.setBad / Math.max(1, R.x26.set) : 0, settledBadBundles: R.x26 ? R.x26.setBadB / Math.max(1, R.x26.setB) : 0, settledOffers: R.x26 ? R.x26.set / Math.max(1, n * 2) : 0, keptOffers: R.x26 ? R.x26.kOffers : 0, keptDrafts: R.x26 ? R.x26.kDrafts / n : 0, keptSrc: R.x26 ? R.x26.kSrc / Math.max(1, R.x26.kOffers) : 0, keptCol: R.x26 ? R.x26.kCol / Math.max(1, R.x26.kOffers) : 0, keptEither: R.x26 ? R.x26.kEither / Math.max(1, R.x26.kOffers) : 0, keptCards: R.x26 ? R.x26.kCards / Math.max(1, R.x26.kOffers) : 0,
      inTwo: (R.inTwo || 0) / Math.max(1, R.inTwoN || 0), benched: (R.benched || 0) / n, wideReach: R.wideReach / Math.max(1, R.wideOffers), wideCards: R.wideCards / Math.max(1, R.wideOffers), wideLand: R.wideLand / Math.max(1, R.wideOffers), triFed: R.triFed / Math.max(1, R.triAsk), ownMet: tot(R.gapMet) / Math.max(1, tot(R.gapN)), ownFrac: tot(R.gapSum) / Math.max(1, tot(R.gapN)), ownPerDeck: tot(R.gapN) / n, ownByLevel: Object.fromEntries([0, 1, 3, 5, 7].map((k) => [k, { n: (R.gapN[k] || 0) / n, met: (R.gapMet[k] || 0) / Math.max(1, R.gapN[k] || 0), frac: (R.gapSum[k] || 0) / Math.max(1, R.gapN[k] || 0) }])) }; };
const summary = { cards: cards.length, draftsPerBot: N, bots: Object.fromEntries(Object.keys(results).map((b) => [b, g(b)])), mostOffered: perDraft[0], offeredShare: offerCount.size / cards.length };
const limits = [
  ["no synergy card offered without support", Object.values(summary.bots).every((b) => b.needyBad === 0)],
  ["no failed offers", Object.values(summary.bots).every((b) => b.failed === 0)],
  ["synergy drafter gets a viable deck in 85%+ of drafts", summary.bots.synergy.viable >= 0.85],
  ["loyal drafter gets a viable deck in 90%+ of drafts", summary.bots.loyal.viable >= 0.9],
  ["2-5 rares in 60%+ of synergy decks", summary.bots.synergy.raresOk >= 0.6],
  ["lopsided offers under 3%", summary.bots.synergy.lopsided < 0.03],
  ["late pivots under 5%", summary.bots.synergy.latePivot < 0.05],
  ["most-offered card in under 10% of drafts", summary.mostOffered < 0.1],
  // Alex, 23 Dec 2026: "two-color decks should see dual lands or fixing lands in their colors". A guardrail since cycle 024 (experiment 054).
  ["a two-color draft is offered a land for both its colors in 97%+ of drafts", Object.values(summary.bots).every((b) => b.own1 >= 0.97)],
  // Alex, 23 Dec 2026: "the engine can read 'hey, I should give them the ability to pay the off color cost'". A guardrail since cycle 025 (experiment 057; 38-46% before it, 68-84% after).
  ["a deck holding an off-color card and nothing for its color is shown a way to make it in 55%+ of its offers", Object.values(summary.bots).every((b) => b.offFixOffers >= 0.55)],
  ["a deck with every card in its two colors is dealt a bundle it cannot cast in under 10% of its offers at picks 5 and 6", Object.values(summary.bots).every((b) => b.settledBad < 0.10)],
  // Alex's offer principles, guardrails since cycle 002 (experiments 003 and 004).
  ["under 5% of new build-arounds offered with nothing for them", Object.values(summary.bots).every((b) => b.needyAlone < 0.05)],
  ["95%+ of offers continue a thread the pool has", Object.values(summary.bots).every((b) => b.threadKept >= 0.95)],
  ["90%+ of offers continue the thread just started", Object.values(summary.bots).every((b) => b.freshKept >= 0.9)],
  // Added in cycle 003 (experiments 006 and 007).
  ["80%+ of offers continue the pool's main thread", Object.values(summary.bots).every((b) => b.mainKept >= 0.8)],
  ["under 3% of offers have no card in the pool's main color", Object.values(summary.bots).every((b) => b.colorNone < 0.03)],
  // Added in cycle 004 (experiments 009 and 010).
  ["75%+ of what a just-taken card points at is on offer within two picks", Object.values(summary.bots).every((b) => b.lookMet >= 0.75)],
  ["suggested decks average 3.2 mana or less", Object.values(summary.bots).every((b) => b.deckMv <= 3.2)],
  // Added in cycle 005: this number slid for two cycles with nothing watching it.
  ["17%+ of the synergy and loyal drafters' deck cards are supported synergy cards", summary.bots.synergy.synergyRealized >= 0.17 && summary.bots.loyal.synergyRealized >= 0.17],
  // Added in cycle 006 (Alex, 4 Dec 2026: "I basically never get offered lands"; experiment 013).
  ["a fixing land in 20%+ of offers", Object.values(summary.bots).every((b) => b.offersWithFixLand >= 0.2)],
  // Added in cycle 008 (experiments 018 and 019).
  ["a theme bundle holds a creature when the pool is short of them (under 5% without)", Object.values(summary.bots).every((b) => b.shortThemeBare < 0.05)],
  ["a need the pool is short of is fed more often than asked for again (under 0.7 askers per giver)", Object.values(summary.bots).every((b) => b.askPerGive < 0.7)],
  // Added in cycle 009 (experiment 021).
  ["under 19% of the cards that feed a need the pool is short of are light suppliers", Object.values(summary.bots).every((b) => b.lightShare < 0.19)],
  // Added in cycle 010 (experiment 023).
  ["under 25% of offers 3 to 6 shown to a pool with no removal hold none it can cast", Object.values(summary.bots).every((b) => b.dryNone < 0.25)],
  // Added in cycle 012 (experiment 026).
  // Judged only for a drafter with 30 or more such offers (cycle 026: the loyal drafter, who rarely holds a third color, had 9 such offers from 3 drafts of 300, and 5 of them tipped the limit).
  ["a third color the pool holds three cards of is on offer in 45%+ of late offers (under 55% with none; drafters with 30 or more such offers)", Object.values(summary.bots).every((b) => b.invOffersN < 30 || b.invNone < 0.55)],
  // Added in cycle 012 (experiment 027).
  ["under 6% of drafts see a fixing land in two or fewer offers", Object.values(summary.bots).every((b) => b.fewLands < 0.06)],
  // Alex, 10 Dec 2026 (experiment 028): the thread's cards are not always one bundle of three.
  ["the main thread comes spread over two or three bundles in 40%+ of its offers, and as a bundle of three in under 40% (Alex's 60-40; tightened in cycle 015)", Object.values(summary.bots).every((b) => b.mixSpread >= 0.4 && b.mixFull < 0.4)],
  // Alex, 10 Dec 2026 (experiment 029): offers are picky about why a card is there.
  ["45%+ of offered cards tie into the pool two ways or more, and under 19% only by a faint link", Object.values(summary.bots).every((b) => b.link2 >= 0.45 && b.linkFaint < 0.19)],
  // Alex, 11 Dec 2026 (experiment 032): a weak card is on offer only when something specifically works with it.
  ["under 1% of offered cards are weak with nothing that specifically works with them", Object.values(summary.bots).every((b) => b.bare < 0.01)],
];
summary.broken = limits.filter(([, ok]) => !ok).map(([name]) => name);
console.log("\nGuardrails: " + (summary.broken.length ? "BROKEN — " + summary.broken.join("; ") : "all " + limits.length + " hold"));
if (process.env.SIM_JSON) fs.writeFileSync(process.env.SIM_JSON, JSON.stringify(summary, null, 1));
if (summary.broken.length) process.exitCode = 1;
