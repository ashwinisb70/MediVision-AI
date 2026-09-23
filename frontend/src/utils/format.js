import profiles from "../data/diseaseProfiles.json";

/**
 * Spelling fixes for condition labels that come from Training.csv.
 * The raw backend label is always stored; this only changes what is shown.
 */
const DISEASE_DISPLAY = {
  "(vertigo) Paroymsal  Positional Vertigo": "Paroxysmal Positional Vertigo",
  Osteoarthristis: "Osteoarthritis",
  "Peptic ulcer diseae": "Peptic Ulcer Disease",
  "Dimorphic hemmorhoids(piles)": "Hemorrhoids (Piles)",
  "hepatitis A": "Hepatitis A",
  "Paralysis (brain hemorrhage)": "Paralysis (Brain Hemorrhage)",
  "Urinary tract infection": "Urinary Tract Infection",
  "Chicken pox": "Chickenpox",
  "Bronchial Asthma": "Bronchial Asthma",
  "Cervical spondylosis": "Cervical Spondylosis",
  "Chronic cholestasis": "Chronic Cholestasis",
  "Drug Reaction": "Drug Reaction",
  "Fungal infection": "Fungal Infection",
  "Heart attack": "Heart Attack",
  "Alcoholic hepatitis": "Alcoholic Hepatitis",
  "Varicose veins": "Varicose Veins",
};

export function formatDisease(name) {
  if (!name) return "";
  const clean = String(name).trim();
  return DISEASE_DISPLAY[clean] || clean;
}

/** "spotting_ urination" -> "Spotting urination" */
export function formatSymptom(symptom) {
  if (!symptom) return "";
  const text = String(symptom)
    .replace(/\.\d+$/, "")
    .replace(/[_]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[()]/g, "")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Dataset artefacts such as the duplicated "fluid_overload.1" column. */
export function isDuplicateColumn(symptom) {
  return /\.\d+$/.test(symptom);
}

export function getConditionProfile(disease) {
  if (!disease) return null;
  return profiles.conditions[String(disease).trim()] || null;
}

export const DATASET_FACTS = {
  records: profiles.records,
  symptomCount: profiles.symptomCount,
  conditionCount: Object.keys(profiles.conditions).length,
};

export function formatDate(value, withTime = false) {
  if (!value) return "—";
  const date = new Date(value);
  return date.toLocaleString([], withTime
    ? { dateStyle: "medium", timeStyle: "short" }
    : { dateStyle: "medium" });
}

export function formatConfidence(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return null;
  }
  const n = Number(value);
  return `${Number.isInteger(n) ? n : n.toFixed(1)}%`;
}

export function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function firstName(name) {
  return (name || "").trim().split(/\s+/)[0] || "there";
}

export function initials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Tone for a confidence value, used for badges. */
export function confidenceTone(value) {
  if (value === null || value === undefined) return "neutral";
  if (value >= 70) return "success";
  if (value >= 45) return "brand";
  return "warn";
}
