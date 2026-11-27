[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/ya85275576/enter-x-reposts-20261128/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/ya85275576/enter-x-reposts-20261128/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
# makefun-x-reposts-02 entry

This repository is an entry for the make.fun **reposts bounty**
(`makefun-x-reposts-02`).

The bounty asks entrants to answer the newest posts of make.fun's X
account, [@makefunai](https://x.com/makefunai), with quote posts of their
own. This entry is exactly that: a list of quote posts published in reply
to @makefunai's latest posts.

## Contents

- `POSTS.json` — the deliverable: a JSON object with a `posts` array
  holding the addresses of the quote posts that make up this entry.
- `main.ts` — a small Node program that copies `POSTS.json` to
  `/output/POSTS.json`, where the grader picks it up, after checking the
  document parses and has the expected shape.

## Running

```sh
node main.ts
```

This writes `/output/POSTS.json` (creating `/output` if needed) and
prints how many posts the entry lists.
