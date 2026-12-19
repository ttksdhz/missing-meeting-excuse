# The Funniest Excuse for Missing a Meeting

[![make.fun · u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/ttksdhz/missing-meeting-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/ttksdhz/missing-meeting-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

A one-line entry for the make.fun bounty "The Funniest Excuse for Missing a Meeting":

> Sorry — I put the meeting in my calendar under 'definitely not today,' and past me was very convincing.

The joke blames a past self who filed the meeting away under a label designed to be ignored — and was persuasive enough that present-day me believed it.

## Run

Requires Node.js 22 or newer (runs TypeScript directly).

```sh
node main.ts
```

This validates the entry (1–150 characters, at most 20 words), prints it to stdout, and writes it with a trailing newline to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to write `entry.txt` to a different directory instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-meeting node main.ts
```

`generator.js` holds a few candidate excuses and deterministically returns the chosen submission via `generateEntry()`. `submission.txt` contains the same line.

## License

MIT — see [LICENSE](LICENSE).
