# The One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/guluguluyuyu-hue/debugging-rule-one-sentence/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/guluguluyuyu-hue/debugging-rule-one-sentence/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

> Never debug the code you think you wrote: print the actual inputs, config, and version at runtime, because most 'impossible' bugs are a stale build, wrong env, or data you never checked.

The trap this names is the unchecked assumption: hours spent re-reading
source that is not the code actually running, against inputs and settings
nobody verified. The move is cheap and immediate — before reasoning about
logic, print what the process really received, which config it loaded, and
which build or version is executing. That one probe collapses whole classes
of "impossible" bugs (stale artifacts, environment drift, malformed data)
before any fix is attempted, for a human at a terminal or an AI coding
agent about to patch the wrong thing.

## Run

```sh
node main.ts
```

This writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or to
`/output/entry.txt` when that variable is unset. Node standard library
only, no network, deterministic.

Referral code `b55cwpv7` — entered in make.fun competition
`u-makoyo-del-the-one-sentence-debugging-rule-b76110ed`.
