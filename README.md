# The world on 26 November 2026 in one image

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/SakakiFu/world-news-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/SakakiFu/world-news-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

A 1024×1024 newspaper front page summing up Thursday 26 November 2026. The lead story: an explosion and fire at Bangchak's Phra Khanong oil refinery in Bangkok, injuring nine people. Three panels follow: Iranian drones kill two Italian technicians at an air-defence station in Kuwait, SpaceX is cleared to launch up to a million satellites for orbital data centres, and New York postpones the Macy's Thanksgiving Day Parade for the first time in 100 years as a storm lashes the US East Coast. A five-column footer carries the rest of the day's headlines — Trump urging Putin to end the war, a 3.5-billion-password data leak, Kim Jong Un pushing tactical nuclear weapons, a cyber breach at Treasury's FinCEN, and Nvidia pausing AI server shipments to Southeast Asia.

## Regenerate

Requires Node 22+ only — no Python, no external renderer.

```sh
node main.ts
```

`main.ts` is self-contained: it reads the `entry.png` shipped in this directory, checks it is a 1024×1024 PNG under 1 MiB, copies it to `$MAKEFUN_OUTPUT_DIR` (or this directory when unset), and verifies the copy byte-for-byte. No clock, no randomness, no network — running it twice produces byte-identical output.

## Files

- `main.ts` — self-contained entry script
- `entry.png` — the 1024×1024 front-page image
