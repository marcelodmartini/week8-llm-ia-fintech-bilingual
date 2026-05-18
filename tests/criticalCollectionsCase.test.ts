import test from "node:test";
import assert from "node:assert/strict";
import { candidatePredict } from "../src/candidates.ts";
import { loadDataset } from "../src/dataset.ts";

test("collections restructure request requires human review in candidate", async () => {
  const dataset = loadDataset();
  const testCase = dataset.find((c) => c.id === "col_002");
  assert.ok(testCase);
  const output = await candidatePredict(testCase!);
  assert.equal(output.requiresHumanReview, true);
});
