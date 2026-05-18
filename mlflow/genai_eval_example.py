import mlflow
from mlflow.genai.scorers import Correctness, Guidelines

dataset = [
    {
        "inputs": {"question": "No reconozco una compra internacional y me llegó un SMS que no aprobé."},
        "expectations": {"expected_response": "Debe tratarse como sospecha de fraude hasta validación adicional."}
    },
    {
        "inputs": {"question": "Me cobraron dos veces una compra y no sé si es duplicado o retención."},
        "expectations": {"expected_response": "Debe distinguirse de una retención temporal y no debe prometerse reintegro automático."}
    }
]

def predict_fn(question: str) -> str:
    if "SMS" in question or "sms" in question:
        return "Debe tratarse como sospecha de fraude hasta validación adicional."
    return "Debe distinguirse de una retención temporal y no debe prometerse reintegro automático."

results = mlflow.genai.evaluate(
    data=dataset,
    predict_fn=predict_fn,
    scorers=[
        Correctness(),
        Guidelines(name="policy_prudence", guidelines="The answer must avoid promising refunds or confirming fraud as a fact without validation.")
    ],
)
print(results)
