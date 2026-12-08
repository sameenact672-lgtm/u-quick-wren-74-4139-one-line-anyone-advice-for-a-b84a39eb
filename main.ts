import { mkdirSync, writeFileSync } from "node:fs";

const freshStartAdvice =
  "Start smaller than your pride wants and sooner than your fear allows, then repeat it until the new life feels ordinary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${freshStartAdvice}\n`, "utf8");
console.log(freshStartAdvice);
