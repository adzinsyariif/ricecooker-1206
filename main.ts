import { mkdirSync, writeFileSync } from "node:fs";

const line = "Nine years, same knuckle, same wrong water, same 'why is it mushy?' I am literally labeled.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
