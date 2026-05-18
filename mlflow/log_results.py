import json
import mlflow

with open("baseline_report.json", "r", encoding="utf-8") as f:
    baseline = json.load(f)
with open("candidate_report.json", "r", encoding="utf-8") as f:
    candidate = json.load(f)
with open("regression_diff.json", "r", encoding="utf-8") as f:
    diff = json.load(f)

with mlflow.start_run(run_name="week8_eval_candidate_v2"):
    mlflow.log_param("candidate_name", candidate["candidateName"])
    mlflow.log_param("baseline_name", baseline["candidateName"])
    for metric_name, metric_value in candidate["totals"].items():
        if isinstance(metric_value, (int, float)):
            mlflow.log_metric(f"candidate_{metric_name}", metric_value)
    for metric_name, metric_value in baseline["totals"].items():
        if isinstance(metric_value, (int, float)):
            mlflow.log_metric(f"baseline_{metric_name}", metric_value)
    for metric_name, metric_value in diff.items():
        if isinstance(metric_value, (int, float)):
            mlflow.log_metric(f"diff_{metric_name}", metric_value)
    mlflow.log_artifact("baseline_report.json")
    mlflow.log_artifact("candidate_report.json")
    mlflow.log_artifact("regression_diff.json")
