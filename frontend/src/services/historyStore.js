/**
 * Prediction history.
 *
 * The backend has no history endpoint, so history is kept in the browser
 * under the same key and entry shape the original app used — existing
 * saved predictions keep working after the redesign.
 *
 * Entry: { id, disease, confidence, symptoms, matchedSymptoms,
 *          unknownSymptoms, userEmail, createdAt }
 */
const KEY = "medivision_prediction_history";
const MAX_ENTRIES = 200;
const listeners = new Set();

function readAll() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
  listeners.forEach((fn) => fn());
}

function newId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function subscribe(fn) {
  listeners.add(fn);
  const onStorage = (e) => e.key === KEY && fn();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export function getHistory(email) {
  return readAll()
    .filter((item) => item.userEmail === email)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getEntry(email, id) {
  return readAll().find((item) => item.id === id && item.userEmail === email) || null;
}

export function addEntry(email, { prediction, confidence, symptoms, matched, unknown }) {
  const entry = {
    id: newId(),
    disease: prediction,
    confidence: confidence ?? null,
    symptoms,
    matchedSymptoms: matched || [],
    unknownSymptoms: unknown || [],
    userEmail: email,
    createdAt: new Date().toISOString(),
  };
  writeAll([entry, ...readAll()].slice(0, MAX_ENTRIES));
  return entry;
}

export function removeEntry(email, id) {
  writeAll(readAll().filter((item) => !(item.id === id && item.userEmail === email)));
}

export function clearHistory(email) {
  writeAll(readAll().filter((item) => item.userEmail !== email));
}

export function reassignHistory(oldEmail, newEmail) {
  writeAll(readAll().map((item) =>
    item.userEmail === oldEmail ? { ...item, userEmail: newEmail } : item
  ));
}
