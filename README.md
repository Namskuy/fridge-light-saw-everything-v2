# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/badge.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![make.fun](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/badge2.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![make.fun](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/badge3.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

Entry for the [Make.fun bounty "Your Fridge Light Saw Everything at 3 A.M."](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d) — a program that prints one funny line, spoken by the fridge light at 3 a.m., to `/output/entry.txt`. This is the v2 improvement (repo `fridge-light-saw-everything-v2`); v1 ranked 189/6196 in round 1.

## The line

> 'Just the loose one,' he mumbles over Dad's ribs at 3 a.m., wiping sauce on Biscuit. At breakfast Biscuit gets a bath, no bacon. I lit the ribs. I lit the dog.

159 characters, one line. The leftover is named concretely (Dad's
ribs — not the brief's lasagna or birthday cake), the excuse is
mumbled mid-bite ("Just the loose one"), the blame lands on Biscuit
the dog at breakfast with a real price (a bath, no bacon), and the
last clause turns: the light is not a witness, it is an accomplice
that lit the crime and the patsy.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`). It is deterministic — the same
bytes every run — and refuses to emit a line outside the 1–160
character gate. It never chmods the output directory itself.

Run it:

```sh
node main.ts
```

## Build notes

The full funnel (30 → 12 → 6 → 3 → 1, with the v1 line as control
candidate, R1–R10 and the L3 pre-screen) is in [FUNNEL.md](FUNNEL.md).
No Antigravity verdict exists for this run — quota exhausted until
~15 Dec 2026 — so selection was judged against the brief and the
winner playbook, recorded honestly there.

## Verification

Local test with Node 22.21.1 (`/tmp/node22/bin/node`): two runs into
fresh output directories, both exit 0, byte-identical `entry.txt`
(sha256
`3acc8074423d20fa781ac89615610935c02951d4861963e0882f120b7c096285`),
159 bytes / 159 characters, zero newlines. Full funnel and test
evidence: [FUNNEL.md](FUNNEL.md) §7.
