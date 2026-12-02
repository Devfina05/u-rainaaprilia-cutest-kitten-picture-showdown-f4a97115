[![make.fun · u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Devfina05/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Devfina05/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

# Cutest Kitten Picture Showdown

One AI-generated picture of a kitten, as endearing as possible.

## The picture

An orange tabby kitten on a cream knitted blanket in soft morning sunlight, one front paw raised showing pink paw pads, big amber eyes, pink nose, looking up at the camera; softly blurred indoor background with a plant and window light.

![The cutest kitten](kitten.png)

(1024×683 PNG, 853,889 bytes — under the 1 MiB and 1024×1024 gates.)

## How it works

`main.ts` reads `kitten.png` from the repository, verifies the PNG signature, size (≤1 MiB) and dimensions (≤1024×1024), then copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`).

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
