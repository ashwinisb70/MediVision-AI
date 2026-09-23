import { useCallback, useEffect, useState } from "react";
import { fetchSymptoms } from "../services/predictionService";

let cached = null;

/** Loads the model's supported symptoms from GET /api/symptoms (cached). */
export function useSymptoms() {
  const [symptoms, setSymptoms] = useState(cached || []);
  const [status, setStatus] = useState(cached ? "ready" : "loading");

  const request = useCallback(() => {
    return fetchSymptoms()
      .then((list) => {
        cached = list;
        setSymptoms(list);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    if (!cached) request();
  }, [request]);

  const reload = useCallback(() => {
    setStatus("loading");
    request();
  }, [request]);

  return { symptoms, status, reload };
}
