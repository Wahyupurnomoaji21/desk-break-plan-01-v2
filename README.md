# Seven-Day Desk-Break Plan — v2

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/Wahyupurnomoaji21/desk-break-plan-01-v2/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/Wahyupurnomoaji21/desk-break-plan-01-v2/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

A make.fun bounty entry (v2): one short seven-day desk-break plan for
office workers — one routine per day, five minutes or less, no equipment,
with clear stretches, eye rest, posture work and a breathing reset.

v2 rebuilds the plan from scratch against the judge's brief, which weighs
safety first, then specificity, then how easily a beginner can follow it
cold. Compared with v1 (rank 1106/2272 @ 51.14% in round 1), v2:

- states the safety rules up front (do days in order, slowly, seated
  unless it says stand; never bounce or force a stretch; stop if anything
  hurts) and ends every day with slow breathing;
- gives every day a clock time, a named focus (neck & eyes, shoulders &
  wrists, spine, eyes & breath, hips & legs, posture, full reset) and
  exact holds/reps for every move, so nothing is left vague;
- adds the missing desk-strain coverage v1 lacked: wrist circles for
  typing strain, ankle circles and knee lifts for sitting legs, the
  20-20-20 eye rule with box breathing, and a Sunday reset that asks the
  reader to note which move helped most.

Each day names the exact moves, how long to hold or repeat them, and when
in the workday to do them, so a beginner can follow it cold at their desk.

Run it with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It writes the complete plan to `$MAKEFUN_OUTPUT_DIR/entry.txt` (997
characters, inside the 1000-character gate) and self-validates the seven
days, clock times, hold/rep counts and required elements before writing.

## License

MIT — see [LICENSE](LICENSE).
