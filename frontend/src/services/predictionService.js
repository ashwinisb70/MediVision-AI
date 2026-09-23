import api from "../api/axios";

/**
 * Thin wrapper around the existing FastAPI endpoints:
 *   GET  /api/symptoms  -> { status, count, symptoms: string[] }
 *   POST /api/predict   -> { status, prediction, confidence, matched_symptoms, unknown_symptoms }
 */
export async function fetchSymptoms() {
  const { data } = await api.get("/symptoms");
  return data.symptoms || [];
}

export async function predictDisease(symptoms) {
  const { data } = await api.post("/predict", { symptoms });
  return data;
}

/** User-facing message; never exposes raw backend errors. */
export function friendlyError(error) {
  if (!error?.response) {
    return "We couldn't reach the analysis service. Check that the backend is running, then try again.";
  }
  if (error.response.status === 400) {
    return "Please select at least one symptom.";
  }
  return "Unable to complete the analysis right now.";
}
