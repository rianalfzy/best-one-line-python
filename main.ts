// Deterministic entry: one fixed Python line merging overlapping intervals.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "from functools import reduce;print(reduce(lambda a,x:a[:-1]+[(a[-1][0],max(a[-1][1],x[1]))]if a and x[0]<=a[-1][1]else a+[x],sorted([(8,10),(1,3),(2,6),(9,12)]),[]))";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
