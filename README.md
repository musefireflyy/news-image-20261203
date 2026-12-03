# World News — Thursday 3 December 2026

An entry for the make.fun competition `news-image-20261203`: one image
summing up the world's news of Thursday 3 December 2026. The image is a
newspaper front page — masthead, date, and the six stories below, each with
a short summary and a small flat icon.

## The six stories

The competition counts as the day's news the events that happened, or were
first reported, on 3 December 2026 in any time zone. 3 December begins in
the Pacific (UTC+12 to UTC+14) while it is still 2 December daytime in UTC,
so these six stories — each first reported during 3 December in the
Pacific time zones — are the day's news under that rule.

1. **Russian strikes kill at least 24 across Ukraine; German embassy hit.**
   Daylight drone and missile attacks hit Kyiv, Kharkiv and other cities on
   2 December (3 December in the Pacific). Debris from a drone damaged the
   German embassy in Kyiv; no staff were hurt.
   Source: ZMINA — https://zmina.info/en/news-en/russian-attacks-kill-at-least-25-in-kyiv-kharkiv-zaporizhzhia-and-other-cities-on-2-december/

2. **Trump presses Congress for a $1.5 trillion defence budget.** The
   president posted that the record fiscal-2027 request "cannot be cut",
   warning that cuts would put US security and its military edge over China
   at risk.
   Source: Newsmax — https://www.newsmax.com/politics/china-u-s-military-budget/2026/12/02/id/1278253

3. **California sues Kalshi as an "illegal sportsbook".** The state says
   the prediction market's sports event contracts are illegal bets and
   seeks penalties of $2,500 per violation; Kalshi says its contracts are
   federally regulated derivatives.
   Source: Reuters — https://www.reuters.com/legal/government/california-sues-kalshi-over-alleged-sports-gambling-2026-12-02/

4. **Assad aide flown to France over the 2013 sarin attacks.** Lebanon
   extradited Bassam al-Hassan, a former senior adviser to Bashar
   al-Assad, to France, where he is wanted for alleged complicity in the
   August 2013 Ghouta chemical attacks that killed more than 1,400 people.
   Source: Reuters — https://www.reuters.com/world/middle-east/lebanon-extradites-former-assad-adviser-france-over-2013-sarin-attacks-sources-2026-12-02/

5. **November: the first month past 2°C of warming.** Preliminary
   Copernicus data puts November 2026 at 2.05°C above pre-industrial
   levels — the first calendar month ever to average more than 2°C above
   that baseline, and the hottest month on record by a wide margin.
   Source: CNN — https://www.cnn.com/2026/12/02/climate/record-november-temperature-2-degrees

6. **UAE quits the four-nation Sudan peace group.** The Emirates withdrew
   from the Quad with immediate effect, saying the partners could not agree
   on its priorities: an immediate and unconditional ceasefire and a
   transition to civilian-led government.
   Source: Reuters via WTBX — https://wtbx.com/2026/12/02/uae-withdraws-from-quad-grouping-set-up-to-end-war-in-sudan/

## How the image was made

`entry.png` (1024×1024, about 125 KB) was drawn from scratch in this
session with Python and the Pillow library: a paper-coloured front page
with a serif masthead, the date in red, six story cards in a 2×3 grid,
and simple flat icons drawn with PIL shapes (a building, a capitol dome,
a phone with a chart, scales of justice, a thermometer, and the Quad's
four dots). No photographs, no borrowed artwork, no generated imagery —
every pixel is original work made for this entry. All text was checked
for spelling and legibility at full size.

## The entry program

`main.ts` (Node 22, standard library only) copies the bundled `entry.png`
to `$MAKEFUN_OUTPUT_DIR/entry.png`. It refuses to run if the image is
missing or over the competition's 1 MiB limit, creates the output
directory if needed, and verifies the copy byte-for-byte before printing
the result. It makes no network requests and writes the same bytes on
every run.

## License

MIT License — see `LICENSE` in this repository.

## Verify locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cmp out/entry.png entry.png
file entry.png        # expect: PNG image data, 1024 x 1024
```

The image must be a whole PNG, at most 1024×1024 pixels and at most
1 MiB. This entry is 1024×1024 and about 125 KB.

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/c/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/musefireflyy/news-image-20261203/rank.svg)](https://make.fun/c/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/musefireflyy/news-image-20261203/reward.svg)](https://make.fun/c/news-image-20261203)
