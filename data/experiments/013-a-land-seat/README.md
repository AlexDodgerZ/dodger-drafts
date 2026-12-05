# Experiment 013: a land seat

**Problem.** Alex, 4 Dec 2026: "I notice that I basically never get offered lands. Can we up the offering rate for lands,
particularly fixing lands? That's important too." Measured: a fixing land in 3% of offers, 0.4 offered per draft, 0.1 played.
Lands were drawn like any other card at a third of the weight, and a bundle of three spells nearly always beat them to the seat.

**Change.** `landSeat` 0.4: from the second pick on, four offers in ten have one bundle (never the theme bundle) that carries a
fixing land in place of its weakest filler card. Which land, in this order of preference: one that also makes the bundle's
off-color card castable (a flex bundle's outside card gets its land); a dual land for the bundle's own two colors; a land that
adds a color the pool already has; an any-color land. Rarity weighs as for other cards, so gain lands and Guildgates come more
often than fetch lands. A utility land in the bundle's colors can come now and then.

With it, two fixes to what counts as fixing: a Signet or Keyrune fixes for the two colors it makes (before, a nonland card
fixed only if it made any color), and a colorless any-color land such as Evolving Wilds fixes at all (before, for nothing).
The suggested deck now plays drafted any-color lands and strong colorless lands, not only lands of its colors.

**Measures (new in the sim).** Offers with a fixing land; lands taken per draft; drafted lands in the suggested deck.

## Result (150 drafts per drafter, same seeds; `off-150.txt`, `on-150.txt`)

| Measure (power / synergy / loyal / random drafter) | Off | On |
| --- | --- | --- |
| Offers with a fixing land | 3-5% | 28-30% |
| Fixing lands offered per draft | 0.4-0.6 | 3.6-3.7 |
| Lands taken per draft | 0.2-0.3 | 0.9-1.4 |
| Drafted lands in the suggested deck | 0.1-0.3 | 0.75-0.83 |
| Viable decks | 93 / 97 / 100 / 97% | 90 / 98 / 99 / 97% |
| Deck score | 117.4 / 119.7 / 119.9 / 117.0 | 116.5 / 118.7 / 118.8 / 115.7 |

**Kept.** A fixing land is on offer about every third pick. The price is about one point of deck score in 118: a land taken
is a spell not taken, and four in ten of the lands taken end up outside the deck's colors. All guardrails hold. A guardrail
was added: a fixing land in 20% or more of offers. `landSeat` is the dial.

**After the critics (same cycle).** Three of five critics were handed lands that made one of their colors and one they did not
play (Simic and Izzet Guildgates to a UB pool at pick 10). Any stray card of a color had counted as "a color the pool has".
The land is now chosen for the deck being built: from pick 4 on, the pool's two main colors, with the bundle's off-color card
or a real third color as the only other color a land may make. Early, any land that makes a color of its bundle. A third-color
bundle carries a land half the time whether or not the offer has the seat. Weak lands (scored 1 or 2) are no longer drawn as
filler either. On the cycle's final build: a fixing land in 34-36% of offers, every one from pick 4 on in colors the pool is in,
1.4-1.7 lands taken per draft and 1.1-1.4 played. Not playtested again after this fix.
