[![make.fun · u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3) [![rank](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/syarifuddin14okt-svg/make-fun-two-hours-late-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/syarifuddin14okt-svg/make-fun-two-hours-late-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)

# Two Hours Late, One Perfect Excuse

A deterministic Node program that writes one short text message to the boss after waking up two hours late, to `entry.txt`.

## The entry

> Boss, I'm sorry: I dreamed my whole morning routine, then woke up two hours late still in bed. Sprinting in now; coffee's on me.

## Why it wins

- **Funny and original:** instead of the stock "alarm didn't go off", the sender dreamed the entire morning routine — got up, got ready, commuted — and woke up still in bed. The betrayal is the joke.
- **Relatable panic:** anyone who has overslept knows that exact double-wake horror, and the message sounds like it was typed while sprinting.
- **Believable as a real text:** apology first, one vivid detail, immediate action ("Sprinting in now"), and a peace offering ("coffee's on me") — exactly how a flustered worker would actually write to a boss.
- **On-brief:** addressed to the boss, explicitly two hours late, 24 words and 128 characters, inside the under-25-words / 180-character gate.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Node 22, standard library only, no network, no randomness. The program validates the 1–180 character and under-25-words gates, writes `entry.txt`, then reads it back and verifies it matches exactly.
