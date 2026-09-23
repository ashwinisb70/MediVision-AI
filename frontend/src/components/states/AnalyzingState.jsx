import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeartPulseMark from "../brand/HeartPulseMark";
import { formatSymptom } from "../../utils/format";

const STEPS = [
  "Matching your symptoms to the model",
  "Running the Random Forest model",
  "Preparing your insights",
];

/** Full-card loader shown while POST /api/predict is running. */
function AnalyzingState({ symptoms = [] }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 700);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col items-center px-6 py-14 text-center" role="status" aria-live="polite">
      <div className="relative flex h-32 w-32 items-center justify-center">
        <span className="pulse-ring absolute inset-0 rounded-full bg-brand/20" />
        <span className="absolute inset-3 rounded-full bg-linear-to-br from-surface to-brand-soft ring-1 ring-line" />
        <HeartPulseMark size={64} animate="loop" strokeWidth={7} className="relative" />
      </div>
      <h2 className="mt-6 text-xl font-bold">Analyzing symptoms…</h2>
      <div className="mt-2 h-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-sm text-muted"
          >
            {STEPS[step]}
          </motion.p>
        </AnimatePresence>
      </div>
      {symptoms.length > 0 && (
        <p className="mt-5 max-w-md text-xs leading-5 text-muted">
          {symptoms.slice(0, 6).map(formatSymptom).join(", ")}
          {symptoms.length > 6 ? ` +${symptoms.length - 6} more` : ""}
        </p>
      )}
    </div>
  );
}

export default AnalyzingState;
