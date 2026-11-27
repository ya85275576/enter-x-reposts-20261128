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
