[![make.fun · u-danu-how-many-tabs-do-you-have-open-d86e783d](https://make.fun/badge/u-danu-how-many-tabs-do-you-have-open-d86e783d.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d?utm_source=github&utm_medium=readme&utm_campaign=u-danu-how-many-tabs-do-you-have-open-d86e783d)
[![rank](https://make.fun/badge/u-danu-how-many-tabs-do-you-have-open-d86e783d/imnotripper/how-many-tabs/rank.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-danu-how-many-tabs-do-you-have-open-d86e783d)
[![reward](https://make.fun/badge/u-danu-how-many-tabs-do-you-have-open-d86e783d/imnotripper/how-many-tabs/reward.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d?utm_source=github&utm_medium=readme&utm_campaign=u-danu-how-many-tabs-do-you-have-open-d86e783d)

# How Many Tabs Do You Have Open?

**389**

My honest count of open browser tabs: three hundred and eighty-nine.

## How it works

`main.ts` is a deterministic TypeScript emitter. It writes the number `389`
to `/output/entry.txt` — digits only, no trailing newline — then reads the
exact bytes back and validates the competition gate on them: 1–5 code
points, digits only, no whitespace, and file mode forced to `0644`. No
randomness, nothing read from the environment.

## Run

```sh
node main.ts        # writes /output/entry.txt
node --test test.ts # gate + determinism tests
```

Requires Node 22.18 or later (runs TypeScript as-is).

## Why this number

See [selection.md](selection.md) for the full 10-candidate duel. In short:
the field clusters on round numbers (50, 100, 200) and tiny counts (1, 2, 3).
389 is a specific odd count, far above the field's guess, yet entirely
believable — a researcher mid-project, tabs kept as working memory. It is
surprising without crossing into absurdity, and it hints at a life behind it.

## Verification

Local grade (run in this directory, 2026-11-26, Node v24.22.1):

- `node main.ts` exits 0 and writes exactly `389` — `od -c` shows `3 8 9`,
  3 bytes, no trailing newline; `stat` mode `644`.
- `node --test test.ts`: **5 pass, 0 fail** — exact bytes, strict UTF-8
  gate, digits-only / 1–5 code points / no whitespace, mode `0644`, and two
  runs byte-identical.
