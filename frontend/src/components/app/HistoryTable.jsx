import { ChevronRight, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import {
  confidenceTone,
  formatConfidence,
  formatDate,
  formatDisease,
  formatSymptom,
} from "../../utils/format";

function symptomsText(item, max = 3) {
  const list = item.symptoms || [];
  const shown = list.slice(0, max).map(formatSymptom).join(", ");
  return list.length > max ? `${shown} +${list.length - max}` : shown;
}

function ConfidenceBadge({ value }) {
  const text = formatConfidence(value);
  return text ? <Badge tone={confidenceTone(value)}>{text}</Badge> : <Badge tone="neutral">N/A</Badge>;
}

/** Table on desktop, stacked cards on mobile. */
function HistoryTable({ items, onDelete }) {
  return (
    <>
      {/* Desktop / tablet */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-semibold text-muted">
              <th className="px-5 py-3 font-semibold">Date</th>
              <th className="px-5 py-3 font-semibold">Symptoms</th>
              <th className="px-5 py-3 font-semibold">Result</th>
              <th className="px-5 py-3 font-semibold">Confidence</th>
              <th className="px-5 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-line/70 transition last:border-0 hover:bg-canvas">
                <td className="px-5 py-3.5 whitespace-nowrap text-body">{formatDate(item.createdAt)}</td>
                <td className="max-w-[260px] truncate px-5 py-3.5 text-body" title={(item.symptoms || []).map(formatSymptom).join(", ")}>
                  {symptomsText(item)}
                </td>
                <td className="px-5 py-3.5 font-semibold text-brand-strong dark:text-brand">{formatDisease(item.disease)}</td>
                <td className="px-5 py-3.5"><ConfidenceBadge value={item.confidence} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      to={`/result?id=${item.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-strong transition hover:bg-brand hover:text-white dark:text-brand"
                    >
                      View <ChevronRight size={14} />
                    </Link>
                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
                        className="rounded-lg p-2 text-muted transition hover:bg-danger-soft hover:text-danger"
                        aria-label={`Delete analysis from ${formatDate(item.createdAt)}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-line md:hidden">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 px-4 py-3.5">
            <Link to={`/result?id=${item.id}`} className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[15px] font-semibold text-brand-strong dark:text-brand">
                  {formatDisease(item.disease)}
                </p>
                <ConfidenceBadge value={item.confidence} />
              </div>
              <p className="mt-1 truncate text-[13px] text-body">{symptomsText(item, 3)}</p>
              <p className="mt-0.5 text-xs text-muted">{formatDate(item.createdAt)}</p>
            </Link>
            {onDelete ? (
              <button
                type="button"
                onClick={() => onDelete(item)}
                className="rounded-lg p-2 text-muted hover:bg-danger-soft hover:text-danger"
                aria-label="Delete analysis"
              >
                <Trash2 size={16} />
              </button>
            ) : (
              <ChevronRight size={18} className="shrink-0 text-muted" />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default HistoryTable;
