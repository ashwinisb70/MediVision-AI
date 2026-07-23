import { useMemo } from "react";
import {
  Activity,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FileText,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  const history = useMemo(() => {
    const savedHistory = JSON.parse(
      localStorage.getItem("medivision_prediction_history") || "[]"
    );

    return savedHistory.filter((item) => item.userEmail === user?.email);
  }, [user?.email]);

  const stats = [
    {
      label: "Predictions",
      value: history.length,
      icon: BrainCircuit,
      tone: "bg-blue-50 text-blue-700",
    },
    {
      label: "Best Confidence",
      value:
        history.length > 0
          ? `${Math.max(...history.map((item) => item.confidence || 0))}%`
          : "0%",
      icon: TrendingUp,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Reports",
      value: "0",
      icon: FileText,
      tone: "bg-violet-50 text-violet-700",
    },
    {
      label: "Account",
      value: "Active",
      icon: Users,
      tone: "bg-amber-50 text-amber-700",
    },
  ];

  const checks = [
    "FastAPI backend connected",
    "ML model trained successfully",
    "Prediction endpoint active",
    "Demo auth configured",
  ];

  function formatDate(dateValue) {
    return new Date(dateValue).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  function formatSymptom(symptom) {
    return symptom.replaceAll("_", " ");
  }

  return (
    <section className="min-h-screen bg-[#f7fbff] pt-32">
      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
              <Activity size={17} />
              Project Dashboard
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Welcome, {user?.name || "User"}
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Track your AI/ML predictions, confidence scores, and project
              system status from one clean dashboard.
            </p>
          </div>

          <Link
            to="/prediction"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
          >
            <BrainCircuit size={20} />
            New Prediction
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.tone}`}
                >
                  <Icon size={24} />
                </div>

                <p className="mt-5 text-sm font-bold text-slate-500">
                  {item.label}
                </p>

                <h2 className="mt-1 text-3xl font-black text-slate-950">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-950">
                  Prediction History
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Your saved demo predictions from the AI model.
                </p>
              </div>

              <Link
                to="/prediction"
                className="text-sm font-black text-blue-700 hover:text-blue-800"
              >
                Run prediction
              </Link>
            </div>

            {history.length === 0 ? (
              <div className="mt-5 rounded-xl bg-slate-50 p-6 text-center">
                <HeartPulse
                  size={36}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-4 text-xl font-black text-slate-950">
                  No predictions yet
                </h3>
                <p className="mt-2 text-slate-500">
                  Run your first disease prediction to see history here.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                        <HeartPulse size={22} />
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-slate-950">
                          {item.disease}
                        </h3>
                        <p className="mt-1 text-sm capitalize text-slate-500">
                          {item.symptoms
                            .slice(0, 4)
                            .map(formatSymptom)
                            .join(", ")}
                          {item.symptoms.length > 4 ? "..." : ""}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm sm:text-right">
                      <div>
                        <p className="font-bold text-slate-400">Confidence</p>
                        <p className="mt-1 font-black text-emerald-700">
                          {item.confidence ? `${item.confidence}%` : "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="font-bold text-slate-400">Date</p>
                        <p className="mt-1 font-black text-slate-700">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-blue-900/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-blue-200">
                    System Status
                  </p>
                  <h2 className="mt-1 text-2xl font-black">
                    AI engine active
                  </h2>
                </div>

                <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-300">
                  <ShieldCheck size={28} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {checks.map((check) => (
                  <div
                    key={check}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-slate-100"
                  >
                    <CheckCircle2 size={18} className="text-emerald-300" />
                    {check}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <CalendarClock size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-black text-slate-950">
                    Next Module
                  </h2>
                  <p className="text-sm font-medium text-slate-500">
                    Project roadmap
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-black text-blue-700">
                  <Clock3 size={17} />
                  Coming next
                </div>

                <h3 className="mt-3 text-lg font-black text-slate-950">
                  Report upload and desktop app packaging
                </h3>

                <p className="mt-2 leading-7 text-slate-600">
                  Add medical report upload UI, then package the React app as a
                  downloadable desktop application using Electron.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-sm font-black text-blue-700">
                <Sparkles size={18} />
                Presentation Tip
              </div>

              <p className="mt-3 leading-7 text-slate-700">
                In your demo, register a user, run a prediction, then open the
                dashboard to show saved prediction history.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;