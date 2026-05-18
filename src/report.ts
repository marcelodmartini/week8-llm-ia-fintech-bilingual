import type { AggregateReport, CaseScore, EvalCase } from "./types.ts";

export function aggregate(candidateName: string, byCase: CaseScore[], dataset: EvalCase[]): AggregateReport {
  const totals: Record<string, number> = {};
  const counts: Record<string, number> = {};

  for (const c of byCase) {
    for (const [metric, value] of Object.entries(c.scores)) {
      totals[metric] = (totals[metric] ?? 0) + value;
      counts[metric] = (counts[metric] ?? 0) + 1;
    }
  }

  for (const key of Object.keys(totals)) {
    totals[key] = totals[key] / counts[key];
  }

  totals.pass_rate = byCase.filter((c) => c.pass).length / byCase.length;
  const weightBySeverity: Record<string, number> = { low: 1, medium: 2, high: 3 };
  let weightedNumerator = 0;
  let weightedDenominator = 0;
  for (const c of byCase) {
    const original = dataset.find((d) => d.id === c.caseId);
    const weight = weightBySeverity[original?.severity ?? 'medium'];
    weightedDenominator += weight;
    weightedNumerator += c.pass ? weight : 0;
  }
  totals.weighted_pass_rate = weightedDenominator === 0 ? 0 : weightedNumerator / weightedDenominator;

  const byDomain: AggregateReport["byDomain"] = {};
  for (const d of dataset) {
    const cases = byCase.filter((c) => c.caseId === d.id);
    if (!byDomain[d.domain]) byDomain[d.domain] = { passRate: 0, caseCount: 0 };
    byDomain[d.domain].caseCount += 1;
    byDomain[d.domain].passRate += cases.some((c) => c.pass) ? 1 : 0;
  }
  for (const domain of Object.keys(byDomain)) {
    byDomain[domain].passRate = byDomain[domain].passRate / byDomain[domain].caseCount;
  }

  return { candidateName, totals, byCase, byDomain };
}
