import fs from "node:fs";
import path from "node:path";
import type { EvalCase } from "./types.ts";

export function loadDataset(datasetPath?: string): EvalCase[] {
  const resolvedPath = datasetPath ?? path.join(process.cwd(), "data", "eval_dataset.json");
  return JSON.parse(fs.readFileSync(resolvedPath, "utf-8")) as EvalCase[];
}
