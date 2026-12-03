# Last Words at One Percent — Entry 2

A tiny program for the make.fun bounty
[u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506).
It writes a single line — the last words a phone battery at 1% says to its
owner before the screen goes black — to `entry.txt`.

[![bounty](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Nghyuu/u-jackxyz72-last-words-at-one-percent-e9892506-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Nghyuu/u-jackxyz72-last-words-at-one-percent-e9892506-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

## The line

> You spent my last 10% filming a sunset you'll never watch again. I hope it was worth it. Goodbye.

The joke lands because the battery is the one keeping score: the phone burned
its final charge on a video its owner will probably never rewatch, and the
battery gets the last word about it.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Node 22 or newer, no dependencies. The program reads the output directory
only from `MAKEFUN_OUTPUT_DIR` (it errors out if unset), creates it
recursively, and writes `entry.txt` with exactly the line above — UTF-8,
no trailing newline, file mode 0644.
