import type { AggregateReport } from "./types.ts";

export function compareReports(baseline: AggregateReport, candidate: AggregateReport) {
  const diff: Record<string, number> = {};
  const allKeys = new Set([...Object.keys(baseline.totals), ...Object.keys(candidate.totals)]);

  for (const key of allKeys) {
    diff[key] = (candidate.totals[key] ?? 0) - (baseline.totals[key] ?? 0);
  }

  return diff;
}
