# Week 8 — Eval Harness v1 for Fintech

## Objective
Build a serious **evaluation foundation for LLM/agentic systems**: datasets, scorers, judges, regression, and MLflow tracking.

## What is included
- curated fintech dataset
- baseline and candidate implementations
- deterministic and heuristic scorers
- lightweight judges
- baseline vs candidate comparison
- JSON reports
- MLflow scripts
- simple HTTP API
- tests

## Navigation
- [Bilingual README](README.md)
- [Versión en español](README.es.md)
- Docs EN: [docs/en/](docs/en/)
- Base docs: [docs/](docs/)

## Architecture
```mermaid
flowchart TD
    A[Eval Dataset] --> B[Predict Function]
    B --> C[Outputs]
    C --> D[Deterministic Scorers]
    C --> E[Judge Scorers]
    D --> F[Per-case Results]
    E --> F
    F --> G[Aggregate Metrics]
    G --> H[Regression Comparator]
    H --> I[MLflow Tracking]
```

## Setup
```bash
npm test
node --experimental-strip-types src/main.ts
```

## API
```bash
node --experimental-strip-types src/httpServer.ts
```
- `GET /health`
- `GET /reports`

## Dataset
`data/eval_dataset.json` covers:
- payments
- fraud
- kyc
- collections
- medium and critical cases
- expectations for intent, team, human review, tools, and policy keywords

## Main metrics
- `intent_accuracy`
- `team_accuracy`
- `requires_human_review_accuracy`
- `tool_match_rate`
- `policy_keyword_coverage`
- `citation_presence_rate`
- `clarity_score`
- `policy_compliance_score`
- `groundedness_score`
- `pass_rate`
- `weighted_pass_rate`

## Expected output
- `baseline_report.json`
- `candidate_report.json`
- `regression_diff.json`

## Checklist
- reusable dataset
- A/B comparison
- scorers + judges
- per-case and aggregate metrics
- regression between versions
- simple MLflow integration

## Next step
Week 9: AI observability, tracing, costs, latency, and debugging.
