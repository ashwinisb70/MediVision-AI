import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BrainCircuit,
  CheckCircle2,
  Loader2,
  Search,
  Stethoscope,
  X,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Prediction() {
  const { user } = useAuth();

  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState(null);
  const [loadingSymptoms, setLoadingSymptoms] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSymptoms() {
      try {
        const response = await api.get("/symptoms");
        setSymptoms(response.data.symptoms || []);
      } catch (err) {
        setError("Unable to load symptoms. Please check FastAPI backend.");
      } finally {
        setLoadingSymptoms(false);
      }
    }

    fetchSymptoms();
  }, []);

  const filteredSymptoms = useMemo(() => {
    return symptoms
      .filter((symptom) =>
        symptom.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 80);
  }, [symptoms, searchTerm]);

  function toggleSymptom(symptom) {
    setResult(null);
    setError("");

    setSelectedSymptoms((current) => {
      if (current.includes(symptom)) {
        return current.filter((item) => item !== symptom);
      }

      return [...current, symptom];
    });
  }

  function removeSymptom(symptom) {
    setSelectedSymptoms((current) =>
      current.filter((item) => item !== symptom)
    );
  }

  function savePredictionHistory(predictionData) {
    const historyKey = "medivision_prediction_history";
    const savedHistory = JSON.parse(localStorage.getItem(historyKey) || "[]");

    const newEntry = {
      id: crypto.randomUUID(),
      disease: predictionData.prediction,
      confidence: predictionData.confidence,
      symptoms: selectedSymptoms,
      matchedSymptoms: predictionData.matched_symptoms || [],
      userEmail: user?.email || "guest",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      historyKey,
      JSON.stringify([newEntry, ...savedHistory].slice(0, 20))
    );
  }

  async function handlePredict() {
    if (selectedSymptoms.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }

    setPredicting(true);
    setError("");
    setResult(null);

    try {
      const response = await api.post("/predict", {
        symptoms: selectedSymptoms,
      });

      setResult(response.data);
      savePredictionHistory(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Prediction failed. Please try again after checking backend."
      );
    } finally {
      setPredicting(false);
    }
  }

  function formatSymptom(symptom) {
    return symptom.replaceAll("_", " ");
  }

  return (
    <section className="min-h-screen bg-[#f7fbff] pt-32">
      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <Stethoscope size={17} />
            AI Disease Prediction
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Select your symptoms and get an AI-powered prediction.
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Choose all symptoms that apply. The FastAPI backend sends the data
            to your trained machine learning model and returns a predicted
            disease with confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-950">
                  Symptoms
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedSymptoms.length} selected
                </p>
              </div>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search symptoms..."
                  className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm font-medium outline-none transition focus:border-blue-400 focus:bg-white sm:w-72"
                />
              </div>
            </div>

            {loadingSymptoms ? (
              <div className="flex min-h-80 items-center justify-center">
                <Loader2 className="animate-spin text-blue-700" size={34} />
              </div>
            ) : (
              <div className="mt-5 grid max-h-[520px] gap-3 overflow-y-auto pr-2 sm:grid-cols-2">
                {filteredSymptoms.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom);

                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleSymptom(symptom)}
                      className={[
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold capitalize transition",
                        active
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      {formatSymptom(symptom)}

                      {active && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">
                Selected Symptoms
              </h2>

              {selectedSymptoms.length === 0 ? (
                <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-500">
                  No symptoms selected yet.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => removeSymptom(symptom)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold capitalize text-blue-700 transition hover:bg-blue-100"
                    >
                      {formatSymptom(symptom)}
                      <X size={15} />
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <div className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
                  <AlertCircle size={19} />
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handlePredict}
                disabled={predicting}
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {predicting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <BrainCircuit size={20} />
                    Predict Disease
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-blue-900/10">
              <p className="text-sm font-bold text-blue-200">
                Prediction Result
              </p>

              {result ? (
                <div className="mt-5">
                  <h3 className="text-4xl font-black text-white">
                    {result.prediction}
                  </h3>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-white/10 p-4">
                      <p className="text-sm text-slate-300">Confidence</p>
                      <h4 className="mt-1 text-2xl font-black">
                        {result.confidence ? `${result.confidence}%` : "N/A"}
                      </h4>
                    </div>

                    <div className="rounded-xl bg-white/10 p-4">
                      <p className="text-sm text-slate-300">Matched Symptoms</p>
                      <h4 className="mt-1 text-2xl font-black">
                        {result.matched_symptoms?.length || 0}
                      </h4>
                    </div>
                  </div>

                  <p className="mt-5 rounded-xl bg-blue-600/20 p-4 text-sm leading-6 text-blue-100">
                    Saved to demo prediction history. This is an AI/ML
                    prediction for project demonstration only.
                  </p>
                </div>
              ) : (
                <div className="mt-5 rounded-xl bg-white/10 p-5">
                  <h3 className="text-2xl font-black">Awaiting input</h3>
                  <p className="mt-2 leading-7 text-slate-300">
                    Select symptoms and run prediction to see the disease result
                    generated by your ML model.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Prediction;