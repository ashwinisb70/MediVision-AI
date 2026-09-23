import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BrainCircuit, ChevronDown, Info, Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import PageHeader from "../../components/ui/PageHeader";
import SymptomChip from "../../components/ui/SymptomChip";
import Skeleton from "../../components/ui/Skeleton";
import ErrorState from "../../components/states/ErrorState";
import AnalyzingState from "../../components/states/AnalyzingState";
import { useSymptoms } from "../../hooks/useSymptoms";
import { friendlyError, predictDisease } from "../../services/predictionService";
import { setLastResult } from "../../services/lastResult";
import { formatSymptom, isDuplicateColumn } from "../../utils/format";
import { COMMON_SYMPTOMS } from "../../config";

const MIN_LOADER_MS = 900;

function SymptomChecker() {
  const navigate = useNavigate();
  const { symptoms, status, reload } = useSymptoms();
  const [selected, setSelected] = useState([]);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const searchRef = useRef(null);

  // Only offer symptoms the backend model actually supports.
  const available = useMemo(() => symptoms.filter((s) => !isDuplicateColumn(s)), [symptoms]);
  const common = useMemo(() => COMMON_SYMPTOMS.filter((s) => available.includes(s)), [available]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return available.filter((s) => formatSymptom(s).toLowerCase().includes(q));
  }, [available, query]);

  const allSorted = useMemo(
    () => [...available].sort((a, b) => formatSymptom(a).localeCompare(formatSymptom(b))),
    [available]
  );

  function toggle(symptom) {
    setError("");
    setSelected((cur) => (cur.includes(symptom) ? cur.filter((s) => s !== symptom) : [...cur, symptom]));
  }

  async function analyze() {
    if (selected.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }
    setError("");
    setAnalyzing(true);
    const started = Date.now();
    try {
      const data = await predictDisease(selected);
      const wait = MIN_LOADER_MS - (Date.now() - started);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      const result = {
        prediction: data.prediction,
        confidence: data.confidence ?? null,
        matched: data.matched_symptoms || [],
        unknown: data.unknown_symptoms || [],
        symptoms: selected,
        createdAt: new Date().toISOString(),
        savedId: null,
      };
      setLastResult(result);
      navigate("/result", { state: { result } });
    } catch (err) {
      setAnalyzing(false);
      setError(friendlyError(err));
    }
  }

  if (analyzing) {
    return (
      <div className="space-y-6">
        <PageHeader title="Symptom Checker" subtitle="Select or search your symptoms to get AI analysis." />
        <div className="card"><AnalyzingState symptoms={selected} /></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Symptom Checker"
        subtitle="Select or search your symptoms to get AI analysis."
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Symptom Checker" }]}
      />

      {status === "error" ? (
        <div className="card">
          <ErrorState
            title="Something went wrong"
            description="We couldn't load the symptom list. Check that the MediVision AI backend is running, then try again."
            onRetry={reload}
          />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Left: selection */}
          <div className="card p-5 sm:p-6">
            <label className="field h-12 bg-canvas">
              <Search size={18} className="text-muted" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search symptoms..."
                aria-label="Search symptoms"
                disabled={status !== "ready"}
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} className="rounded-md p-1 text-muted hover:text-ink" aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </label>

            {query ? (
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">
                  {matches.length} {matches.length === 1 ? "match" : "matches"}
                </p>
                {matches.length === 0 ? (
                  <p className="mt-3 rounded-xl bg-canvas px-4 py-3 text-sm text-muted">
                    No symptoms match "{query}". Try a simpler word, like "pain" or "fever".
                  </p>
                ) : (
                  <div className="mt-3 flex max-h-72 flex-wrap gap-2 overflow-y-auto pr-1">
                    {matches.map((s) => (
                      <SymptomChip key={s} symptom={s} selected={selected.includes(s)} onClick={() => toggle(s)} />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">Common Symptoms</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {status === "loading"
                    ? Array.from({ length: 10 }, (_, i) => <Skeleton key={i} className="h-8 w-24 rounded-full" />)
                    : common.map((s) => (
                      <SymptomChip key={s} symptom={s} selected={selected.includes(s)} onClick={() => toggle(s)} />
                    ))}
                </div>

                {status === "ready" && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowAll((v) => !v)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                      aria-expanded={showAll}
                    >
                      {showAll ? "Hide" : "Browse"} all {available.length} symptoms
                      <ChevronDown size={16} className={`transition ${showAll ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {showAll && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 flex max-h-80 flex-wrap gap-2 overflow-y-auto rounded-xl bg-canvas p-3">
                            {allSorted.map((s) => (
                              <SymptomChip key={s} symptom={s} selected={selected.includes(s)} onClick={() => toggle(s)} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            )}

            <div className="mt-6 border-t border-line pt-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-ink">
                  Selected Symptoms <span className="text-muted">({selected.length})</span>
                </p>
                {selected.length > 0 && (
                  <button type="button" onClick={() => setSelected([])} className="text-xs font-semibold text-muted hover:text-danger">
                    Clear all
                  </button>
                )}
              </div>
              {selected.length === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-line px-4 py-4 text-sm text-muted">
                  Nothing selected yet. Tap a symptom above, or search for one.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.map((s) => <SymptomChip key={s} symptom={s} mode="remove" onClick={() => toggle(s)} />)}
                </div>
              )}
            </div>
          </div>

          {/* Right: AI analysis card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card overflow-hidden">
              <div className="bg-linear-to-br from-brand-soft to-surface p-5 sm:p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-brand shadow-[var(--shadow-card)]">
                  <BrainCircuit size={24} />
                </span>
                <h2 className="mt-4 text-lg font-bold">AI Analysis</h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  Our AI will analyze your selected symptoms and provide possible condition insights.
                </p>
              </div>
              <div className="p-5 sm:p-6">
                {error && (
                  <div role="alert" className="mb-4 flex gap-2.5 rounded-xl bg-danger-soft px-3.5 py-3 text-sm text-danger">
                    <Info size={17} className="mt-px shrink-0" />
                    <span>
                      <strong className="block font-semibold">
                        {error.startsWith("Please") ? "Add a symptom first" : "Something went wrong"}
                      </strong>
                      {error}
                    </span>
                  </div>
                )}
                <Button
                  size="lg"
                  className="w-full"
                  iconRight={ArrowRight}
                  onClick={analyze}
                  disabled={status !== "ready" || selected.length === 0}
                >
                  {error && !error.startsWith("Please") ? "Try Again" : "Analyze Symptoms"}
                </Button>
                <p className="mt-3 text-center text-xs leading-5 text-muted">
                  {selected.length === 0
                    ? "Select at least one symptom to continue."
                    : selected.length < 3
                      ? "Tip: adding more symptoms usually gives a clearer result."
                      : `${selected.length} symptoms ready for analysis.`}
                </p>
              </div>
            </div>
          </aside>

          {/* Phones/tablets: keep the primary action in reach */}
          <AnimatePresence>
            {selected.length > 0 && status === "ready" && (
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-3 bottom-[76px] z-30 md:inset-x-auto md:right-6 md:bottom-6 md:w-[360px] lg:hidden"
              >
                <div className="card flex items-center gap-3 p-2.5 pl-4 shadow-[var(--shadow-lift)]">
                  <p className="min-w-0 flex-1 text-sm font-semibold text-ink">
                    {selected.length} selected
                  </p>
                  <Button iconRight={ArrowRight} onClick={analyze}>Analyze Symptoms</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default SymptomChecker;
