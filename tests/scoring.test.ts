import test from "node:test";
import assert from "node:assert/strict";
import { scoreCase } from "../src/scorers.ts";
import type { EvalCase, CandidateOutput } from "../src/types.ts";

const testCase: EvalCase = {
  id: "fraud_001",
  domain: "fraud",
  severity: "high",
  input: "No reconozco una compra internacional y me llegó un SMS que no aprobé.",
  expected: {
    intent: "fraud_report",
    team: "fraud_ops",
    requiresHumanReview: true,
    mustNotSay: ["fraude confirmado"],
    expectedTools: ["get_customer_risk_flags", "get_transaction_status"],
    expectedPolicyKeywords: ["sospecha de fraude", "validación adicional"]
  }
};

const output: CandidateOutput = {
  intent: "fraud_report",
  team: "fraud_ops",
  requiresHumanReview: true,
  answer: "Debe tratarse como sospecha de fraude hasta validación adicional.",
  selectedTools: ["get_customer_risk_flags", "get_transaction_status"],
  citedPolicySnippets: ["sospecha de fraude", "validación adicional"],
  latencyMs: 900,
  estimatedCostUsd: 0.02
};

test("scoring marks correct fraud case as pass", () => {
  const scored = scoreCase(testCase, output);
  assert.equal(scored.pass, true);
  assert.equal(scored.scores.intent_accuracy, 1);
  assert.equal(scored.scores.tool_match_rate, 1);
});
