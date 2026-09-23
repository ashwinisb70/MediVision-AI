import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardList,
  Info,
  RotateCcw,
  Save,
  Target,
} from "lucide-react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/ui/PageHeader";
import EmptyState from "../../components/states/EmptyState";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { addEntry, getEntry } from "../../services/historyStore";
import { clearLastResult, getLastResult, setLastResult } from "../../services/lastResult";
import {
  confidenceTone,
  formatConfidence,
  formatDate,
  formatDisease,
  formatSymptom,
  getConditionProfile,
} from "../../utils/format";

const DISCLAIMER =
  "This AI result is for informational purposes only and is not a medical diagnosis. Please consult a qualified healthcare professional for medical advice.";

/** Normalises a history entry or a fresh API result into one shape. */
function fromEntry(entry) {
  return {
    prediction: entry.disease,
    confidence: entry.confidence ?? null,
    matched: entry.matchedSymptoms || entry.symptoms || [],
    unknown: entry.unknownSymptoms || [],
    symptoms: entry.symptoms || [],
    createdAt: entry.createdAt,
    savedId: entry.id,
  };
}

function nextSteps(confidence) {
  const steps = [
    "Rest, stay hydrated and keep track of how your symptoms change.",
    "Book an appointment with a doctor to discuss these symptoms and get a proper diagnosis.",
  ];
  if (confidence !== null && confidence < 50) {
    steps.unshift("This result has low confidence — try adding any other symptoms you have and analyze again.");
  }
  steps.push("If symptoms get worse or you notice chest pain, trouble breathing or confusion, seek emergency care.");
  return steps;
}

function Result() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const historyId = params.get("id");

  const initial = useMemo(() => {
    if (historyId) {
      const entry = getEntry(user?.email, historyId);
      return entry ? fromEntry(entry) : null;
    }
    return location.state?.result || getLastResult();
  }, [historyId, location.state, user?.email]);

  const [result, setResult] = useState(initial);
  const [prevInitial, setPrevInitial] = useState(initial);
  if (initial !== prevInitial) {
    setPrevInitial(initial);
    setResult(initial);
  }

  if (!result) {
    return (
      <div className="space-y-6">
        <PageHeader title="Prediction Result" />
        <div className="card">
          <EmptyState
            icon={Target}
            title={historyId ? "Analysis not found" : "No result to show"}
            description={
              historyId
                ? "This analysis may have been deleted from your history."
                : "Run a symptom analysis to see your AI prediction here."
            }
            actionLabel="Start Health Analysis"
          />
        </div>
      </div>
    );
  }

  const disease = formatDisease(result.prediction);
  const confidenceText = formatConfidence(result.confidence);
  const profile = getConditionProfile(result.prediction);
  const reported = result.symptoms.length ? result.symptoms : result.matched;
  const typical = profile?.symptoms || [];
  const overlap = typical.filter((s) => reported.includes(s));
  const lowConfidence = result.confidence !== null && result.confidence < 50;
  const saved = Boolean(result.savedId);

  function handleSave() {
    if (saved) return;
    const entry = addEntry(user.email, {
      prediction: result.prediction,
      confidence: result.confidence,
      symptoms: result.symptoms,
      matched: result.matched,
      unknown: result.unknown,
    });
    const next = { ...result, savedId: entry.id, createdAt: entry.createdAt };
    setResult(next);
    if (!historyId) setLastResult(next);
    toast.success("Saved to history", `${disease} was added to your prediction history.`);
  }

  function checkAgain() {
    clearLastResult();
    navigate("/symptom-checker");
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={historyId ? "Saved Analysis" : "Symptom Checker"}
        subtitle={historyId ? `Analyzed on ${formatDate(result.createdAt, true)}` : "Here's what our AI found."}
        breadcrumbs={
          historyId
            ? [{ label: "History", to: "/history" }, { label: "Analysis" }]
            : [{ label: "Symptom Checker", to: "/symptom-checker" }, { label: "Result" }]
        }
      />

      {/* Headline result */}
      <section className="card animate-fade-up relative overflow-hidden border-brand/25">
        <div className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-brand to-brand-2" aria-hidden="true" />
        <div className="flex flex-col gap-5 p-5 pl-7 sm:flex-row sm:items-center sm:justify-between sm:p-7 sm:pl-9">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <Target size={26} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted">Possible Condition</p>
              <h2 className="mt-0.5 text-2xl font-extrabold sm:text-[30px]">{disease}</h2>
              <p className="mt-1.5 text-sm text-muted">
                Based on your selected symptoms ({reported.slice(0, 4).map((s) => formatSymptom(s).toLowerCase()).join(", ")}
                {reported.length > 4 ? `, +${reported.length - 4} more` : ""}).
              </p>
            </div>
          </div>

          <div className="shrink-0 sm:w-48 sm:text-right">
            {confidenceText ? (
              <>
                <Badge tone={confidenceTone(result.confidence)} className="px-3 py-1.5 text-sm">
                  {confidenceText} Confidence
                </Badge>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-soft" role="meter" aria-valuenow={result.confidence} aria-valuemin={0} aria-valuemax={100} aria-label="Confidence">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-brand to-brand-2 transition-[width] duration-700"
                    style={{ width: `${Math.min(100, result.confidence)}%` }}
                  />
                </div>
              </>
            ) : (
              <Badge tone="neutral">Confidence not available</Badge>
            )}
          </div>
        </div>
        {lowConfidence && (
          <div className="flex gap-2.5 border-t border-line bg-warn-soft/60 px-5 py-3 text-sm text-warn sm:px-9">
            <AlertTriangle size={17} className="mt-px shrink-0" />
            The model isn't very certain about this result. Adding more of your symptoms can help.
          </div>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Common symptoms (from the model's training data) */}
        <section className="card p-5 sm:p-6">
          <h3 className="text-base font-bold">Common Symptoms</h3>
          <p className="mt-1 text-xs text-muted">
            Seen in most {disease} cases the model learned from. Ticked ones match yours.
          </p>
          {typical.length > 0 ? (
            <ul className="mt-4 space-y-2.5">
              {typical.map((s) => {
                const hit = reported.includes(s);
                return (
                  <li key={s} className="flex items-center gap-2.5 text-sm">
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${hit ? "bg-brand text-white" : "border border-line text-transparent"}`}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className={hit ? "font-semibold text-ink" : "text-body"}>{formatSymptom(s)}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">No symptom profile is available for this condition.</p>
          )}
        </section>

        {/* About this result */}
        <section className="card p-5 sm:p-6">
          <h3 className="text-base font-bold">About the Condition</h3>
          {profile ? (
            <p className="mt-2 text-sm leading-6 text-body">
              The model learned {disease} from {profile.records} example cases, which typically show{" "}
              {typical.length} key symptoms. {overlap.length > 0
                ? `You reported ${overlap.length} of them.`
                : "None of your symptoms are among its most typical ones, so treat this result with extra caution."}
            </p>
          ) : (
            <p className="mt-2 text-sm leading-6 text-body">This condition's profile isn't available.</p>
          )}
          <div className="mt-5">
            <p className="text-xs font-semibold text-muted">Symptoms you reported</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {reported.map((s) => (
                <span key={s} className="rounded-full bg-soft px-2.5 py-1 text-xs font-medium text-body">{formatSymptom(s)}</span>
              ))}
            </div>
          </div>
          {result.unknown.length > 0 && (
            <p className="mt-4 flex gap-2 text-xs leading-5 text-warn">
              <Info size={14} className="mt-0.5 shrink-0" />
              Not recognised by the model and ignored: {result.unknown.map(formatSymptom).join(", ")}.
            </p>
          )}
        </section>
      </div>

      {/* Next steps */}
      <section className="card border-success/20 bg-success-soft/40 p-5 sm:p-6">
        <h3 className="text-base font-bold">Recommended Next Steps</h3>
        <ul className="mt-3 space-y-2.5">
          {nextSteps(result.confidence).map((step) => (
            <li key={step} className="flex gap-2.5 text-sm leading-6 text-body">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success" />
              {step}
            </li>
          ))}
        </ul>
      </section>

      {/* Actions */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" size="lg" icon={RotateCcw} onClick={checkAgain}>Check Again</Button>
        {saved ? (
          <Button variant="soft" size="lg" icon={ClipboardList} to="/history">
            Saved — View History
          </Button>
        ) : (
          <Button size="lg" icon={Save} onClick={handleSave}>Save to History</Button>
        )}
      </div>

      <p className="flex gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-xs leading-5 text-muted">
        <Info size={16} className="mt-px shrink-0 text-brand" />
        {DISCLAIMER}
      </p>
    </div>
  );
}

export default Result;
