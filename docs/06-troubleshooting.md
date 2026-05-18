# Troubleshooting

## Reports are not generated
Run:
```bash
node --experimental-strip-types src/main.ts
```

## Tests fail
Run:
```bash
npm test
```

## MLflow is missing
Install MLflow in your Python environment before running scripts under `mlflow/`.
