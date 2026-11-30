import { mkdirSync, writeFileSync } from "node:fs";

const line = "The red badge is just my last commit blushing because I called it 'final' at midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
