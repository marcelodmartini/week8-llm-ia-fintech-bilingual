import test from "node:test";
import assert from "node:assert/strict";
import { loadDataset } from "../src/dataset.ts";

test("dataset loads at least 8 cases", () => {
  const dataset = loadDataset();
  assert.ok(dataset.length >= 8);
  assert.equal(dataset[0].id, "pay_001");
});
