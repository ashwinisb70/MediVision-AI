import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  const stats = [
    { icon: Target, value: "98%", label: "Model Accuracy" },
    { icon: Users, value: "10K+", label: "Demo Users" },
    { icon: BrainCircuit, value: "40+", label: "Disease Classes" },
  ];

  const features = [
    {
      icon: BrainCircuit,
      title: "AI Disease Prediction",
      text: "Select symptoms and get ML-powered disease prediction with confidence score.",
    },
    {
      icon: FileText,
      title: "Medical Report Ready",
      text: "Project structure supports future OCR and report analysis modules.",
    },
    {
      icon: ShieldCheck,
      title: "Secure User Flow",
      text: "Prepared for login, register, dashboard, and prediction history.",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#f7fbff]">
      <div className="relative min-h-screen pt-32">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:82px_82px] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-[#f7fbff]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
              <Sparkles size={17} />
              AI/ML Healthcare Project
            </div>

            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Smarter Healthcare
              <span className="block bg-gradient-to-r from-blue-700 via-sky-600 to-teal-500 bg-clip-text text-transparent">
                Powered by AI
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              MediVision AI predicts possible diseases from selected symptoms
              using a trained machine learning model, with a clean dashboard and
              scalable full-stack architecture.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/prediction"
                className="group inline-flex items-center gap-3 rounded-lg bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                Start Prediction
                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-3 rounded-lg border border-slate-300 bg-white px-6 py-4 font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
              >
                View Dashboard
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <Icon size={24} className="text-blue-700" />
                    <h3 className="mt-4 text-3xl font-black text-slate-950">
                      {item.value}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-900/10">
              <div className="rounded-2xl bg-slate-950 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-200">Live AI Analysis</p>
                    <h2 className="mt-1 text-2xl font-black">
                      Disease Prediction
                    </h2>
                  </div>
                  <div className="rounded-xl bg-blue-600 p-3">
                    <BrainCircuit size={28} />
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {["itching", "skin rash", "high fever", "fatigue"].map(
                    (symptom) => (
                      <div
                        key={symptom}
                        className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"
                      >
                        <span className="capitalize text-slate-100">
                          {symptom}
                        </span>
                        <CheckCircle2 size={20} className="text-emerald-400" />
                      </div>
                    )
                  )}
                </div>

                <div className="mt-8 rounded-2xl bg-white p-5 text-slate-950">
                  <p className="text-sm font-bold text-slate-500">
                    Predicted Result
                  </p>
                  <h3 className="mt-2 text-3xl font-black text-blue-700">
                    AI Diagnosis Ready
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Connects directly with your FastAPI machine learning
                    backend.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-wider text-blue-700">
              Features
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
              Built like a real AI healthcare product
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-xl font-black text-slate-950">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;