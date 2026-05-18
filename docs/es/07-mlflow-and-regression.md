# MLflow y Regresión

Este proyecto incluye una vía mínima pero práctica para integrar MLflow:

1. Correr el harness en TypeScript.
2. Generar artifacts JSON.
3. Loguear métricas y artifacts en MLflow usando Python.

## Por qué sirve esta separación
- TypeScript queda enfocado en runtime y lógica de evaluación.
- Python aprovecha el ecosistema nativo de MLflow.
- El equipo puede comparar baseline vs candidate en una UI de experimentos conocida.

## Params recomendados
- candidate_name
- baseline_name
- prompt_version
- retriever_version
- model_name
- dataset_version

## Métricas recomendadas
- pass_rate
- weighted_pass_rate
- intent_accuracy
- team_accuracy
- tool_match_rate
- groundedness_score
- policy_compliance_score
- latency_ms
- cost_usd

## Ejemplo de policy de regresión
Rechazar un candidate si ocurre cualquiera de estas:
- baja el pass rate en fraude
- baja el weighted pass rate
- sube la tasa de violación de must-not
- baja requires-human-review accuracy en casos high severity
