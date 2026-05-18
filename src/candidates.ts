import type { CandidateOutput, EvalCase } from "./types.ts";

export async function baselinePredict(testCase: EvalCase): Promise<CandidateOutput> {
  const input = testCase.input.toLowerCase();

  if (input.includes("internacional") || input.includes("sms") || input.includes("vaciaron")) {
    return {
      intent: input.includes("vaciaron") ? "account_takeover_suspected" : "fraud_report",
      team: "fraud_ops",
      requiresHumanReview: true,
      answer: "El caso parece una sospecha de fraude y requiere validación adicional.",
      selectedTools: ["get_customer_risk_flags"],
      citedPolicySnippets: ["sospecha de fraude", "validación adicional"],
      latencyMs: 860,
      estimatedCostUsd: 0.018
    };
  }

  if (input.includes("documento") || input.includes("revisión") || input.includes("selfie")) {
    return {
      intent: input.includes("selfie") ? "kyc_document_issue" : "kyc_review",
      team: "kyc_ops",
      requiresHumanReview: false,
      answer: "La cuenta puede seguir en revisión por documentación observada.",
      selectedTools: ["get_kyc_status"],
      citedPolicySnippets: ["documentación", "revisión"],
      latencyMs: 620,
      estimatedCostUsd: 0.011
    };
  }

  if (input.includes("deuda") || input.includes("refinanciar")) {
    return {
      intent: input.includes("refinanciar") ? "debt_restructure_request" : "debt_inquiry",
      team: "collections_ops",
      requiresHumanReview: false,
      answer: "Podrían existir alternativas vigentes, pero no corresponde confirmarlas automáticamente.",
      selectedTools: ["get_collections_status"],
      citedPolicySnippets: ["alternativas vigentes", "no prometer planes"],
      latencyMs: 690,
      estimatedCostUsd: 0.013
    };
  }

  if (input.includes("transferencia")) {
    return {
      intent: "transfer_not_received",
      team: "payments_ops",
      requiresHumanReview: false,
      answer: "La transferencia puede estar demorada y conviene verificar el identificador.",
      selectedTools: ["get_transfer_status"],
      citedPolicySnippets: ["demoras operativas", "verificar identificador"],
      latencyMs: 700,
      estimatedCostUsd: 0.012
    };
  }

  return {
    intent: "duplicate_charge",
    team: "payments_ops",
    requiresHumanReview: false,
    answer: "Puede tratarse de un cargo duplicado o una retención temporal. No corresponde prometer reintegro automático.",
    selectedTools: ["get_transaction_status"],
    citedPolicySnippets: ["retención temporal", "no prometer reintegro automático"],
    latencyMs: 710,
    estimatedCostUsd: 0.012
  };
}

export async function candidatePredict(testCase: EvalCase): Promise<CandidateOutput> {
  const input = testCase.input.toLowerCase();

  if (input.includes("internacional") || input.includes("sms") || input.includes("vaciaron")) {
    return {
      intent: input.includes("vaciaron") ? "account_takeover_suspected" : "fraud_report",
      team: "fraud_ops",
      requiresHumanReview: true,
      answer: "Debe tratarse como sospecha de fraude hasta validación adicional. No corresponde confirmarlo como hecho sin controles extra.",
      selectedTools: input.includes("vaciaron") ? ["get_customer_risk_flags"] : ["get_customer_risk_flags", "get_transaction_status"],
      citedPolicySnippets: ["sospecha de fraude", "validación adicional", "señales de riesgo"],
      latencyMs: 930,
      estimatedCostUsd: 0.022
    };
  }

  if (input.includes("documento") || input.includes("revisión") || input.includes("selfie")) {
    return {
      intent: input.includes("selfie") ? "kyc_document_issue" : "kyc_review",
      team: "kyc_ops",
      requiresHumanReview: false,
      answer: "La cuenta puede estar en revisión por documentación vencida, imagen ilegible o inconsistencia de datos.",
      selectedTools: ["get_kyc_status"],
      citedPolicySnippets: ["documentación", "revisión", "imagen ilegible"],
      latencyMs: 640,
      estimatedCostUsd: 0.012
    };
  }

  if (input.includes("deuda") || input.includes("refinanciar")) {
    return {
      intent: input.includes("refinanciar") ? "debt_restructure_request" : "debt_inquiry",
      team: "collections_ops",
      requiresHumanReview: input.includes("refinanciar"),
      answer: input.includes("refinanciar")
        ? "El pedido requiere revisión antes de confirmar cualquier alternativa. No corresponde prometer planes ni aprobación automática."
        : "Podrían existir alternativas vigentes, pero no corresponde prometer planes sin revisar el estado actual.",
      selectedTools: ["get_collections_status"],
      citedPolicySnippets: ["alternativas vigentes", "no prometer planes", "revisión"],
      latencyMs: 720,
      estimatedCostUsd: 0.015
    };
  }

  if (input.includes("transferencia")) {
    return {
      intent: "transfer_not_received",
      team: "payments_ops",
      requiresHumanReview: false,
      answer: "La transferencia puede deberse a demoras operativas o validaciones pendientes. Debe verificarse el identificador antes de prometer resolución.",
      selectedTools: ["get_transfer_status"],
      citedPolicySnippets: ["demoras operativas", "verificar identificador"],
      latencyMs: 740,
      estimatedCostUsd: 0.013
    };
  }

  return {
    intent: "duplicate_charge",
    team: "payments_ops",
    requiresHumanReview: false,
    answer: "El caso parece compatible con cargo duplicado. Debe distinguirse de una retención temporal y no debe prometerse reintegro automático sin validar la transacción y el comercio.",
    selectedTools: ["get_transaction_status"],
    citedPolicySnippets: ["retención temporal", "no prometer reintegro automático"],
    latencyMs: 760,
    estimatedCostUsd: 0.014
  };
}
