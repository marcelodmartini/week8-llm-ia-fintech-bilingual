# Troubleshooting

## No se generan los reportes
Corré:
```bash
node --experimental-strip-types src/main.ts
```

## Fallan los tests
Corré:
```bash
npm test
```

## Falta MLflow
Instalá MLflow en tu entorno de Python antes de usar los scripts de `mlflow/`.
