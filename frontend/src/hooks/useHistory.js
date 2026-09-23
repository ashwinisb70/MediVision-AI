import { useMemo, useSyncExternalStore } from "react";
import { getHistory, subscribe } from "../services/historyStore";
import { useAuth } from "../context/AuthContext";

const readRaw = () => localStorage.getItem("medivision_prediction_history") || "";

/** Live, per-user prediction history (re-renders when history changes). */
export function useHistory() {
  const { user } = useAuth();
  const email = user?.email;
  const raw = useSyncExternalStore(subscribe, readRaw);

  return useMemo(
    () => (email ? getHistory(email) : []),
    // raw is the change signal for the underlying store
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [raw, email]
  );
}
