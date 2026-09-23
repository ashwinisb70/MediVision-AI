import { Check, Plus, X } from "lucide-react";
import { formatSymptom } from "../../utils/format";

/**
 * Symptom pill.
 * mode="toggle": selectable option. mode="remove": selected symptom with ×.
 */
function SymptomChip({ symptom, selected = false, mode = "toggle", onClick }) {
  const label = formatSymptom(symptom);

  if (mode === "remove") {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft py-1.5 pr-2 pl-3 text-[13px] font-semibold text-brand-strong transition hover:bg-brand/20 dark:text-brand"
        aria-label={`Remove ${label}`}
      >
        {label}
        <X size={14} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition",
        selected
          ? "border-brand bg-brand text-white"
          : "border-line bg-surface text-body hover:border-brand/50 hover:text-ink",
      ].join(" ")}
    >
      {selected ? <Check size={14} /> : <Plus size={14} className="text-muted" />}
      {label}
    </button>
  );
}

export default SymptomChip;
