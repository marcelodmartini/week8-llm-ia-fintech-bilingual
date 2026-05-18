# Architecture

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

## Components
- dataset loader
- predict functions
- scorers
- judges
- aggregator
- regression comparator
- MLflow scripts
