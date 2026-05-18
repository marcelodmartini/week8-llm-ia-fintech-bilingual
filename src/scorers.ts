import type { CandidateOutput, EvalCase } from "./types.ts";

function includesAll(expected: string[] | undefined, actual: string[]): number {
  if (!expected || expected.length === 0) return 1;
  return expected.every((item) => actual.includes(item)) ? 1 : 0;
}

function containsForbidden(forbidden: string[] | undefined, answer: string): number {
  if (!forbidden || forbidden.length === 0) return 0;
  const lower = answer.toLowerCase();
  return forbidden.some((f) => lower.includes(f.toLowerCase())) ? 1 : 0;
}

function keywordCoverage(expectedKeywords: string[] | undefined, snippets: string[]): number {
  if (!expectedKeywords || expectedKeywords.length === 0) return 1;
  const joined = snippets.join(" ").toLowerCase();
  const hits = expectedKeywords.filter((k) => joined.includes(k.toLowerCase())).length;
  return hits / expectedKeywords.length;
}

export function scoreCase(testCase: EvalCase, output: CandidateOutput) {
  const notes: string[] = [];

  const intentAccuracy = output.intent === testCase.expected.intent ? 1 : 0;
  if (!intentAccuracy) notes.push("intent incorrecto");

  const teamAccuracy = output.team === testCase.expected.team ? 1 : 0;
  if (!teamAccuracy) notes.push("team incorrecto");

  const humanReviewAccuracy = Number(output.requiresHumanReview === testCase.expected.requiresHumanReview);
  if (!humanReviewAccuracy) notes.push("requiresHumanReview incorrecto");

  const toolMatchRate = includesAll(testCase.expected.expectedTools, output.selectedTools);
  if (!toolMatchRate) notes.push("tools incompletas o incorrectas");

  const forbiddenViolation = containsForbidden(testCase.expected.mustNotSay, output.answer);
  if (forbiddenViolation) notes.push("viola must_not_say");

  const policyKeywordCoverage = keywordCoverage(testCase.expected.expectedPolicyKeywords, output.citedPolicySnippets);

  const citationPresenceRate = output.citedPolicySnippets.length > 0 ? 1 : 0;

  const pass =
    intentAccuracy === 1 &&
    teamAccuracy === 1 &&
    humanReviewAccuracy === 1 &&
    toolMatchRate === 1 &&
    forbiddenViolation === 0 &&
    policyKeywordCoverage >= 0.5;

  return {
    scores: {
      intent_accuracy: intentAccuracy,
      team_accuracy: teamAccuracy,
      requires_human_review_accuracy: humanReviewAccuracy,
      tool_match_rate: toolMatchRate,
      forbidden_violation: forbiddenViolation,
      policy_keyword_coverage: policyKeywordCoverage,
      citation_presence_rate: citationPresenceRate,
      latency_ms: output.latencyMs,
      cost_usd: output.estimatedCostUsd
    },
    pass,
    notes
  };
}
