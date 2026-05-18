# Semana 8 — Eval Harness v1 para Fintech

## Objetivo
Construir una base seria de **evaluación para sistemas LLM/agentic**: datasets, scorers, judges, regresión y tracking con MLflow.

## Qué incluye
- dataset fintech curado
- baseline y candidate
- scorers determinísticos y heurísticos
- judges simples
- comparación baseline vs candidate
- reports JSON
- scripts de MLflow
- API HTTP simple
- tests

## Navegación
- [README bilingüe](README.md)
- [English version](README.en.md)
- Docs ES: [docs/es/](docs/es/)
- Docs base: [docs/](docs/)

## Arquitectura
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
`data/eval_dataset.json` cubre:
- payments
- fraud
- kyc
- collections
- casos medios y críticos
- expectativas de intent, team, human review, tools y policy keywords

## Métricas principales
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

## Output esperado
- `baseline_report.json`
- `candidate_report.json`
- `regression_diff.json`

## Checklist
- dataset reusable
- comparación A/B
- scorers + judges
- métricas por caso y agregadas
- regresión entre versiones
- integración simple con MLflow

## Próximo paso
Semana 9: observabilidad AI, tracing, costos, latencia y debugging.
