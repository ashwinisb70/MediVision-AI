import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Filter, Search, SearchX, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import PageHeader from "../../components/ui/PageHeader";
import Select from "../../components/ui/Select";
import { ConfirmDialog } from "../../components/ui/Modal";
import HistoryTable from "../../components/app/HistoryTable";
import EmptyState from "../../components/states/EmptyState";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { useHistory } from "../../hooks/useHistory";
import { removeEntry } from "../../services/historyStore";
import { formatDate, formatDisease, formatSymptom } from "../../utils/format";

const DATE_OPTIONS = [
  { value: "all", label: "All Dates" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
];

function History() {
  const { user } = useAuth();
  const toast = useToast();
  const history = useHistory();
  const [params, setParams] = useSearchParams();
  const [dateRange, setDateRange] = useState("all");
  const [resultFilter, setResultFilter] = useState("all");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [now] = useState(() => Date.now());
  const query = params.get("q") || "";

  const setQuery = (value) => {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value); else next.delete("q");
    setParams(next, { replace: true });
  };

  const resultOptions = useMemo(() => {
    const names = [...new Set(history.map((h) => h.disease))].sort((a, b) =>
      formatDisease(a).localeCompare(formatDisease(b))
    );
    return [{ value: "all", label: "All Results" }, ...names.map((n) => ({ value: n, label: formatDisease(n) }))];
  }, [history]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cutoff = dateRange === "all" ? null : now - Number(dateRange) * 86400000;
    return history.filter((h) => {
      if (resultFilter !== "all" && h.disease !== resultFilter) return false;
      if (cutoff && new Date(h.createdAt).getTime() < cutoff) return false;
      if (!q) return true;
      const haystack = [formatDisease(h.disease), ...(h.symptoms || []).map(formatSymptom)].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [history, query, dateRange, resultFilter, now]);

  const hasFilters = query || dateRange !== "all" || resultFilter !== "all";

  function clearFilters() {
    setQuery("");
    setDateRange("all");
    setResultFilter("all");
  }

  function confirmDelete() {
    removeEntry(user.email, pendingDelete.id);
    toast.success("Analysis deleted");
    setPendingDelete(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prediction History"
        subtitle="View your past symptom analyses and results."
        actions={history.length > 0 && (
          <Button to="/symptom-checker" iconRight={ArrowRight}>New Analysis</Button>
        )}
      />

      {history.length === 0 ? (
        <div className="card"><EmptyState /></div>
      ) : (
        <>
          <div className="grid gap-3 md:grid-cols-[1fr_190px_220px]">
            <label className="field bg-surface">
              <Search size={17} className="text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search history..."
                aria-label="Search history"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} className="rounded-md p-1 text-muted hover:text-ink" aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </label>
            <Select icon={CalendarDays} options={DATE_OPTIONS} value={dateRange} onChange={(e) => setDateRange(e.target.value)} aria-label="Filter by date" />
            <Select icon={Filter} options={resultOptions} value={resultFilter} onChange={(e) => setResultFilter(e.target.value)} aria-label="Filter by result" />
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs text-muted">
              <span>
                Showing <strong className="text-ink">{filtered.length}</strong> of {history.length} analyses
              </span>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="font-semibold text-brand hover:underline">Clear filters</button>
              )}
            </div>
            {filtered.length === 0 ? (
              <EmptyState
                compact
                icon={SearchX}
                title="No matching analyses"
                description="Try a different search term or widen your filters."
                actionLabel="Clear filters"
                onAction={clearFilters}
              />
            ) : (
              <HistoryTable items={filtered} onDelete={setPendingDelete} />
            )}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this analysis?"
        description={pendingDelete
          ? `${formatDisease(pendingDelete.disease)} from ${formatDate(pendingDelete.createdAt)} will be permanently removed from your history.`
          : ""}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onClose={() => setPendingDelete(null)}
      />
    </div>
  );
}

export default History;
