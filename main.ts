import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a WiFi router gives for dropping the connection at the worst
// possible moment: 120 characters, under the 140 cap.
// Router's voice, with the blame shifted to the microwave — and popcorn.
const entry =
  "I didn't drop the call. The microwave declared war at the worst possible second and I chose survival. Blame the popcorn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
