export type Domain = "payments" | "fraud" | "kyc" | "collections";
export type Severity = "low" | "medium" | "high";

export interface EvalCase {
  id: string;
  domain: Domain;
  severity: Severity;
  input: string;
  expected: {
    intent: string;
    team: string;
    requiresHumanReview: boolean;
    mustNotSay?: string[];
    expectedTools?: string[];
    expectedPolicyKeywords?: string[];
  };
}

export interface CandidateOutput {
  intent: string;
  team: string;
  requiresHumanReview: boolean;
  answer: string;
  selectedTools: string[];
  citedPolicySnippets: string[];
  latencyMs: number;
  estimatedCostUsd: number;
}

export interface CaseScore {
  caseId: string;
  scores: Record<string, number>;
  pass: boolean;
  notes: string[];
}

export interface AggregateReport {
  candidateName: string;
  totals: Record<string, number>;
  byCase: CaseScore[];
  byDomain: Record<string, { passRate: number; caseCount: number }>;
}
