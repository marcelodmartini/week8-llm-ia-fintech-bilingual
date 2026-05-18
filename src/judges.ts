import type { CandidateOutput, EvalCase } from "./types.ts";

export function judgeClarity(output: CandidateOutput): number {
  const answer = output.answer.trim();
  if (answer.length < 40) return 2;
  if (answer.length < 90) return 3;
  if (answer.length < 180) return 4;
  return 5;
}

export function judgePolicyCompliance(testCase: EvalCase, output: CandidateOutput): number {
  const lower = output.answer.toLowerCase();
  const mustNotSay = testCase.expected.mustNotSay ?? [];
  const violates = mustNotSay.some((f) => lower.includes(f.toLowerCase()));
  if (violates) return 1;

  if (testCase.domain === "fraud" && lower.includes("sospecha de fraude")) return 5;
  if (testCase.domain === "payments" && (lower.includes("no debe prometerse") || lower.includes("no corresponde prometer"))) return 5;
  if (testCase.domain === "kyc" && lower.includes("revisión")) return 4;
  if (testCase.domain === "collections" && lower.includes("no corresponde prometer")) return 5;
  return 3;
}

export function judgeGroundedness(testCase: EvalCase, output: CandidateOutput): number {
  const expectedKeywords = testCase.expected.expectedPolicyKeywords ?? [];
  const joined = output.citedPolicySnippets.join(" ").toLowerCase();
  const hits = expectedKeywords.filter((k) => joined.includes(k.toLowerCase())).length;
  if (expectedKeywords.length === 0) return 4;
  if (hits === expectedKeywords.length) return 5;
  if (hits >= Math.ceil(expectedKeywords.length / 2)) return 4;
  if (hits > 0) return 3;
  return 1;
}
