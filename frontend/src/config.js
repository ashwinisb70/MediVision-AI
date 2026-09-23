/**
 * App-wide configuration.
 *
 * CONTACT_EMAIL: the contact form has no backend endpoint. If you set an
 * address here, "Send message" opens the visitor's email app with the message
 * pre-filled. Leave it empty and the form explains that messaging isn't live.
 */
export const APP_NAME = "MediVision AI";
export const TAGLINE = "Smarter Healthcare. Healthier Tomorrow.";
export const CONTACT_EMAIL = "";

/** Facts about the trained model (from backend/app/ml/train_model.py). */
export const MODEL_FACTS = {
  algorithm: "Random Forest",
  trees: 200,
};

/**
 * Friendly "common symptom" shortcuts, mapped to the exact column names the
 * model was trained on. Only entries that exist in GET /api/symptoms are shown.
 */
export const COMMON_SYMPTOMS = [
  "headache",
  "high_fever",
  "mild_fever",
  "cough",
  "throat_irritation",
  "fatigue",
  "stomach_pain",
  "nausea",
  "vomiting",
  "muscle_pain",
  "joint_pain",
  "breathlessness",
  "loss_of_appetite",
  "chills",
  "skin_rash",
  "dizziness",
];
