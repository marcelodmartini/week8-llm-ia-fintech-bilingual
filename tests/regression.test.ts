import test from "node:test";
import assert from "node:assert/strict";
import { loadDataset } from "../src/dataset.ts";
import { baselinePredict, candidatePredict } from "../src/candidates.ts";
import { runEval } from "../src/main.ts";
import { compareReports } from "../src/regression.ts";

test("candidate improves weighted or equal pass rate over baseline", async () => {
  const dataset = loadDataset();
  const baseline = await runEval("baseline_v1", baselinePredict, dataset);
  const candidate = await runEval("candidate_v2", candidatePredict, dataset);
  const diff = compareReports(baseline, candidate);

  assert.ok((candidate.totals.weighted_pass_rate ?? 0) >= (baseline.totals.weighted_pass_rate ?? 0));
  assert.ok(typeof diff.pass_rate === "number");
});
