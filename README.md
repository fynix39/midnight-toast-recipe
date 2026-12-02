# The Midnight Toast Recipe Contest

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/fynix39/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/fynix39/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

An entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun.

## The recipe

> Midnight Brown-Butter Honey Toast — one thick slice of white bread, browned in a dry pan, drowned in hot nutty brown butter, ribboned with honey, and finished with a crack of flaky sea salt. Crisp, gooey, salty-sweet. Five minutes, one pan, eaten standing up.

The twist: the butter itself is the star — browned until amber and nutty, it turns three pantry staples into something that tastes like a dessert you made on purpose at 2 a.m.

## How it works

`main.ts` (Node 22, standard library only) writes the recipe to `/output/entry.txt`. No input, no randomness, no network, no clock — running it twice produces byte-identical output (497 characters, 1 slice of bread, 3 pantry ingredients).

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the recipe to `/output/entry.txt`.
- `package.json` — `{"type": "module"}`.
- `.makefun/owner.json` — the entry wallet.
- `LICENSE` — MIT.
