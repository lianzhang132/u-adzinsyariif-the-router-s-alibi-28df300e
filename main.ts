import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a WiFi router gives for dropping the connection at the worst
// possible moment: 19 words, about 122 characters, under the 140 cap.
// Router's voice, with the blame shifted to the microwave.
const entry =
  "I didn't drop you. I was buffering dramatically for effect. You were mid-sentence, I was mid-legend. Blame the microwave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
