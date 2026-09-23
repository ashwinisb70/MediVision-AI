/** Keeps the most recent analysis so /result survives a page refresh. */
const KEY = "medivision_last_result";

export function setLastResult(value) {
  try { sessionStorage.setItem(KEY, JSON.stringify(value)); } catch { /* ignore */ }
}

export function getLastResult() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch { return null; }
}

export function clearLastResult() {
  try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
}
