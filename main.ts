import * as fs from "node:fs";

const week =
  "Monday I booked 400 flights nobody took, Tuesday I explained my job to my own manager, and Friday my peak was a 'quick sync' with no agenda and no survivors.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", week, "utf8");
