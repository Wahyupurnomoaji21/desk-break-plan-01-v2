import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

type DayPlan = {
  weekday: string;
  clock: string;
  focus: string;
  moves: string[];
};

const HEADER =
  "7-DAY DESK-BREAK PLAN \u2014 5 min/day, no equipment, at your desk. " +
  "Do days in order, slowly, seated unless it says stand. " +
  "Never bounce or force a stretch; stop if anything hurts. " +
  "End each day: 3 slow breaths (in 4, out 6).";

const WEEK: DayPlan[] = [
  {
    weekday: "Mon",
    clock: "09:30",
    focus: "Neck & eyes",
    moves: [
      "ear-to-shoulder hold 15s each side \u00d72",
      "chin tucks \u00d710",
      "window gaze 20s",
    ],
  },
  {
    weekday: "Tue",
    clock: "10:30",
    focus: "Shoulders & wrists",
    moves: [
      "roll shoulders back \u00d710",
      "blade squeeze hold 5s \u00d78",
      "wrist circles \u00d710 each way",
    ],
  },
  {
    weekday: "Wed",
    clock: "13:00",
    focus: "Spine",
    moves: [
      "seated twist hold 20s each side \u00d72",
      "chair cat-cow \u00d76",
      "stand, hands on desk, stretch back 15s",
    ],
  },
  {
    weekday: "Thu",
    clock: "11:00",
    focus: "Eyes & breath",
    moves: [
      "20-20-20 \u2014 every 20 min, look 20 ft away 20s",
      "slow blinks \u00d710",
      "box breathing 4-4-4-4 \u00d74",
    ],
  },
  {
    weekday: "Fri",
    clock: "15:00",
    focus: "Hips & legs",
    moves: [
      "stand, march in place 30s",
      "calf raises \u00d712",
      "ankle circles \u00d710 each foot",
      "knee lifts \u00d710 each leg",
    ],
  },
  {
    weekday: "Sat",
    clock: "10:00",
    focus: "Posture",
    moves: [
      "sit tall 30s, feet flat, shoulders down",
      "wall angels \u00d78",
      "chin tucks \u00d78",
      "blade squeeze hold 5s \u00d76",
    ],
  },
  {
    weekday: "Sun",
    clock: "16:00",
    focus: "Full reset",
    moves: [
      "favourite move of each day, 30s each",
      "slow breathing 1 min",
      "note best move",
    ],
  },
];

function renderDay(day: DayPlan): string {
  return `${day.weekday} ${day.clock} \u2014 ${day.focus}: ${day.moves.join("; ")}.`;
}

function fail(message: string): never {
  throw new Error(message);
}

const EXPECTED_WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
if (WEEK.length !== 7) {
  fail(`plan must cover 7 days, found ${WEEK.length}`);
}
WEEK.forEach((day, index) => {
  if (day.weekday !== EXPECTED_WEEKDAYS[index]) {
    fail(`day ${index + 1} should be ${EXPECTED_WEEKDAYS[index]}, found ${day.weekday}`);
  }
  if (!/^\d{2}:\d{2}$/.test(day.clock)) {
    fail(`${day.weekday} has no workday clock time: ${day.clock}`);
  }
  if (day.moves.length < 3) {
    fail(`${day.weekday} lists fewer than 3 moves — too vague`);
  }
  const counted = day.moves.filter((move) => /\d/.test(move)).length;
  if (counted < 2) {
    fail(`${day.weekday} has only ${counted} moves with hold/rep counts — too vague`);
  }
});

const dayLines = WEEK.map(renderDay);
for (const line of dayLines) {
  if (line.length > 200) {
    fail(`day line too long (${line.length} chars): ${line}`);
  }
}

const entry = [HEADER, ...dayLines].join("\n");

const requiredCues = [
  "breath",
  "Eyes",
  "Posture",
  "stop if anything hurts",
  "20-20-20",
  "5 min/day",
  "no equipment",
];
for (const cue of requiredCues) {
  if (!entry.includes(cue)) {
    fail(`missing required element: ${cue}`);
  }
}

if (entry.trim().length === 0) {
  fail("entry is empty");
}
if (entry.length > 1000) {
  fail(`entry too long: ${entry.length} characters (gate limit 1000)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

console.log(`wrote ${entryPath} (${entry.length} characters, run from ${here})`);
