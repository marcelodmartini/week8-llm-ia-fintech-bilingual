# Arquitectura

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

## Componentes
- cargador de dataset
- funciones candidate/baseline
- scorers
- judges
- agregador
- comparador de regresión
- scripts de MLflow
