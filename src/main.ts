import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { baselinePredict, candidatePredict } from "./candidates.ts";
import { loadDataset } from "./dataset.ts";
import { judgeClarity, judgeGroundedness, judgePolicyCompliance } from "./judges.ts";
import { aggregate } from "./report.ts";
import { compareReports } from "./regression.ts";
import { scoreCase } from "./scorers.ts";
import type { CaseScore, CandidateOutput, EvalCase } from "./types.ts";

export async function runEval(
  name: string,
  predictFn: (c: EvalCase) => Promise<CandidateOutput>,
  dataset: EvalCase[]
) {
  const byCase: CaseScore[] = [];

  for (const testCase of dataset) {
    const output = await predictFn(testCase);
    const scored = scoreCase(testCase, output);

    scored.scores.clarity_score = judgeClarity(output);
    scored.scores.policy_compliance_score = judgePolicyCompliance(testCase, output);
    scored.scores.groundedness_score = judgeGroundedness(testCase, output);

    byCase.push({
      caseId: testCase.id,
      scores: scored.scores,
      pass: scored.pass,
      notes: scored.notes
    });
  }

  return aggregate(name, byCase, dataset);
}

export async function runAllEvaluations() {
  const dataset = loadDataset();
  const baselineReport = await runEval("baseline_v1", baselinePredict, dataset);
  const candidateReport = await runEval("candidate_v2", candidatePredict, dataset);
  const regression = compareReports(baselineReport, candidateReport);
  return { baselineReport, candidateReport, regression };
}

async function main() {
  const { baselineReport, candidateReport, regression } = await runAllEvaluations();

  console.log("=== BASELINE ===");
  console.log(JSON.stringify(baselineReport, null, 2));
  console.log("\n=== CANDIDATE ===");
  console.log(JSON.stringify(candidateReport, null, 2));
  console.log("\n=== REGRESSION DIFF (candidate - baseline) ===");
  console.log(JSON.stringify(regression, null, 2));

  fs.writeFileSync("baseline_report.json", JSON.stringify(baselineReport, null, 2));
  fs.writeFileSync("candidate_report.json", JSON.stringify(candidateReport, null, 2));
  fs.writeFileSync("regression_diff.json", JSON.stringify(regression, null, 2));
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch(console.error);
}
