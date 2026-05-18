# Diseño de Dataset

Un buen dataset de evaluación no es solo una lista de prompts. Es un activo curado.

## Qué incluir
- caminos de negocio críticos
- edge cases
- inputs ambiguos
- casos de refusal/escalamiento
- casos sensibles a policy
- expectativas must-not
- tools o recursos esperados

## Buen balance para fintech
- payments
- fraud
- kyc
- collections
- al menos algunos casos críticos con severity alta

## Best practice
Cada falla de producción importante debería convertirse en un nuevo eval case.
