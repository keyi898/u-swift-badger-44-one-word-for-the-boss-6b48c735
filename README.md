[![make.fun · u-swift-badger-44-one-word-for-the-boss-6b48c735](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/keyi898/u-swift-badger-44-one-word-for-the-boss-6b48c735/rank.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/keyi898/u-swift-badger-44-one-word-for-the-boss-6b48c735/reward.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)

# One Word for the Boss

An entry for the make.fun competition "One Word for the Boss": exactly one
word describing the entrant's boss. No phrase, no sentence, no caption — the
word is the whole entry.

## The word

**Seagull**

Flies in, dumps on everything, flies out. Every kitchen, warehouse and
office has one.

## How it works

`main.ts` holds the chosen word as a constant, validates it against the
competition gate, and writes it out:

- UTF-8 round-trip check (`Buffer.from(word, "utf8").toString("utf8") === word`)
- Length 1–30 characters, counted as Unicode code points (`[...word].length`)
- Not only white space, and in fact a single word: no whitespace at all
- No line breaks, tabs or other control characters

Any violation fails loudly with an error message and exit code 1. On success
the program creates the output directory if needed and writes the exact
UTF-8 bytes of the word — no trailing newline — to `entry.txt` inside
`process.env.MAKEFUN_OUTPUT_DIR` (default `/output`), then reads the file
back and verifies the bytes match. Output is fully deterministic: the same
bytes on every run. No dependencies, no build step, no network calls.

## Run locally

Requires Node 22+ (runs TypeScript directly):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-word-out node main.ts
cat /tmp/one-word-out/entry.txt
```

## Files

- `main.ts` — entrypoint: validates the word and writes `entry.txt`
- `LICENSE` — MIT license
- `README.md` — this file
- `.makefun/owner.json` — entrant wallet for make.fun
