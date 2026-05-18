# MLflow and Regression

This project includes a minimal but practical MLflow integration path:

1. Run the TypeScript harness.
2. Generate JSON artifacts.
3. Log metrics and artifacts into MLflow using Python.

## Why this split is useful
- TypeScript stays focused on your runtime and evaluation logic.
- Python leverages MLflow's native ecosystem.
- Teams can compare baseline vs candidate runs in a familiar experiment UI.

## Recommended tracked params
- candidate_name
- baseline_name
- prompt_version
- retriever_version
- model_name
- dataset_version

## Recommended tracked metrics
- pass_rate
- weighted_pass_rate
- intent_accuracy
- team_accuracy
- tool_match_rate
- groundedness_score
- policy_compliance_score
- latency_ms
- cost_usd

## Regression policy example
Reject a candidate if any of these happen:
- fraud pass rate decreases
- weighted pass rate decreases
- must-not violation rate increases
- requires-human-review accuracy decreases on high-severity cases
