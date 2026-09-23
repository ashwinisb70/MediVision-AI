import { ArrowRight, CalendarCheck2, ClipboardList, Gauge, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import ShieldVisual from "../../components/brand/ShieldVisual";
import StatCard from "../../components/app/StatCard";
import HistoryTable from "../../components/app/HistoryTable";
import EmptyState from "../../components/states/EmptyState";
import { useAuth } from "../../context/AuthContext";
import { useHistory } from "../../hooks/useHistory";
import { firstName, formatConfidence, formatDate, formatDisease, greeting } from "../../utils/format";

function Dashboard() {
  const { user } = useAuth();
  const history = useHistory();
  const latest = history[0];

  const withConfidence = history.filter((h) => typeof h.confidence === "number");
  const avgConfidence = withConfidence.length
    ? withConfidence.reduce((sum, h) => sum + h.confidence, 0) / withConfidence.length
    : null;

  const stats = [
    { icon: ClipboardList, label: "Total Analyses", value: history.length, tone: "brand" },
    { icon: CalendarCheck2, label: "Last Check", value: latest ? formatDate(latest.createdAt) : "—", tone: "blue" },
    { icon: Stethoscope, label: "Latest Result", value: latest ? formatDisease(latest.disease) : "—", tone: "success" },
    { icon: Gauge, label: "Avg. Confidence", value: formatConfidence(avgConfidence) || "—", tone: "warn" },
  ];

  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold sm:text-[28px]">
          {greeting()}, {firstName(user?.name)}! <span aria-hidden="true">👋</span>
        </h1>
        <p className="mt-1 text-sm text-muted sm:text-[15px]">How can we help you today?</p>
      </div>

      {/* Main AI card */}
      <section className="card relative overflow-hidden bg-linear-to-br from-brand-soft via-surface to-surface">
        <div className="grid items-center gap-2 p-6 sm:p-8 md:grid-cols-[1.3fr_1fr]">
          <div className="relative z-10">
            <h2 className="text-xl font-bold sm:text-[22px]">AI Symptom Checker</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
              Describe what you're experiencing and get instant AI-powered health insights.
            </p>
            <Button to="/symptom-checker" className="mt-6" iconRight={ArrowRight}>
              Start Health Analysis
            </Button>
          </div>
          <ShieldVisual className="mx-auto hidden h-44 w-auto sm:block md:h-48" />
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" aria-label="Your statistics">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </section>

      {/* Recent analyses */}
      <section className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 className="text-base font-bold">Recent Analyses</h2>
          {history.length > 0 && (
            <Link to="/history" className="text-sm font-semibold text-brand hover:underline">View all</Link>
          )}
        </div>
        {history.length === 0 ? (
          <EmptyState compact />
        ) : (
          <HistoryTable items={history.slice(0, 5)} />
        )}
      </section>
    </div>
  );
}

export default Dashboard;
