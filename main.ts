import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, at most 280 characters: exactly what the last $100 buys, and why.
const line =
  "My last $100 buys a $63 one-way bus ticket to my mother's house, $27 of rice, eggs and coffee so I don't arrive empty-handed, and a $10 phone call: 'Put the kettle on. I'm coming home broke, but I'm coming home.'";

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
console.log(line);
