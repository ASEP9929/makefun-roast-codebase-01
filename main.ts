import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your README promises microservices, but the entire product lives in one 4,000-line utils.js that nobody has dared to touch since the Friday deploy that broke prod.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
