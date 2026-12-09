# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/1WEIpeng1/makefun-eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/1WEIpeng1/makefun-eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A make.fun bounty entry for **"ETH Tomorrow: Sharpest Price Call Wins"**
(`u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`).

## The call

> ETH bottoms at $1,392 tomorrow as the FOMC rate decision flushes weak longs under the $1,403.92 24h low; dead on a daily close below $1,392.

140 characters (limit 240). One sentence, one coherent thesis: direction down to
a $1,392 low, single catalyst (the FOMC rate decision), exact invalidation (a
daily close below $1,392). Built from the live ETH price at build time —
$1,414.43 on 2026-12-09 06:51 UTC, 24h range $1,403.92–$1,464.40, down 2.66%
on the day — so the $1,392 low is a stop-hunt sweep just under the 24h low,
not a round-number guess.

## How it works

`main.ts` is a pure-Node, deterministic, offline program with no dependencies
and no randomness. It writes the call above to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs) and
verifies the round-trip, the 1–240 character gate, and the one-or-two-sentence
rule before exiting.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-tomorrow-run node --experimental-strip-types main.ts
```

## Competition

- Prize pool: $2.00 USDC (1st $1.30), entry free
- Entries close: 2026-12-10T00:00:00Z
- Judge: pairwise comparison on direction, catalyst, invalidation and sharpness
- Entry: https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4

## License

MIT — see `LICENSE`.
