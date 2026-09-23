import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  ClipboardList,
  Clock,
  Database,
  GitBranch,
  Lightbulb,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Zap,
} from "lucide-react";
import Button from "../components/ui/Button";
import HealthVisual from "../components/brand/HealthVisual";
import HeartPulseMark from "../components/brand/HeartPulseMark";
import FeatureCard from "../components/public/FeatureCard";
import SectionHeading from "../components/public/SectionHeading";
import FAQ from "../components/public/FAQ";
import { useAuth } from "../context/AuthContext";
import { useSymptoms } from "../hooks/useSymptoms";
import { DATASET_FACTS } from "../utils/format";
import { MODEL_FACTS } from "../config";

const FEATURES = [
  { icon: BrainCircuit, title: "AI-Powered", description: "Advanced machine learning for intelligent analysis." },
  { icon: Zap, title: "Fast Analysis", description: "Get AI-powered results in seconds." },
  { icon: ShieldCheck, title: "Secure & Private", description: "Your analyses stay on your account and device." },
  { icon: Clock, title: "24/7 Assistance", description: "Access healthcare AI assistance whenever you need it." },
];

const STEPS = [
  { icon: Stethoscope, title: "Enter Symptoms", text: "Describe what you're feeling." },
  { icon: BrainCircuit, title: "AI Analysis", text: "Our AI processes your information." },
  { icon: Target, title: "Get Results", text: "Receive AI-generated prediction insights." },
  { icon: ListChecks, title: "Take Action", text: "Review the suggested next steps." },
];

const FLOW = [
  { icon: Stethoscope, label: "Symptoms" },
  { icon: BrainCircuit, label: "AI Analysis" },
  { icon: Target, label: "Prediction" },
  { icon: Lightbulb, label: "Insights" },
];

const FAQS = [
  {
    q: "How does MediVision AI work?",
    a: "You select the symptoms you're experiencing. MediVision AI sends them to a trained machine-learning model, which returns the condition that best matches your symptom pattern, along with a confidence score and suggested next steps.",
  },
  {
    q: "What symptoms can I enter?",
    a: `You can choose from the ${DATASET_FACTS.symptomCount} symptoms the model was trained on — from common ones like headache, cough and fatigue to more specific signs. Search by name or pick from the common symptoms list.`,
  },
  {
    q: "How does the AI prediction work?",
    a: `Each symptom becomes a yes/no input. A ${MODEL_FACTS.algorithm} model — ${MODEL_FACTS.trees} decision trees trained on ${DATASET_FACTS.records.toLocaleString()} labelled symptom records covering ${DATASET_FACTS.conditionCount} conditions — votes on the most likely condition. The share of trees that agree is shown as the confidence score.`,
  },
  {
    q: "Is MediVision AI a replacement for a doctor?",
    a: "No. MediVision AI gives informational insights only and is not a medical diagnosis. Always consult a qualified healthcare professional, and seek emergency care for severe symptoms such as chest pain or difficulty breathing.",
  },
  {
    q: "How is my data handled?",
    a: "Your selected symptoms are sent to the MediVision AI analysis service only to generate a prediction. Your account and the analyses you choose to save are stored locally on this device — you can export or delete them anytime from Settings.",
  },
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Home() {
  const { isAuthenticated } = useAuth();
  const { symptoms, status } = useSymptoms();
  const startTo = isAuthenticated ? "/symptom-checker" : "/register";

  const stats = [
    {
      icon: Stethoscope,
      value: status === "ready" ? symptoms.length : DATASET_FACTS.symptomCount,
      label: "Symptoms recognised",
      live: status === "ready",
    },
    { icon: ClipboardList, value: DATASET_FACTS.conditionCount, label: "Conditions covered" },
    { icon: Database, value: DATASET_FACTS.records.toLocaleString(), label: "Training records" },
    { icon: GitBranch, value: MODEL_FACTS.trees, label: "Decision trees in the model" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-hero-wash relative overflow-hidden">
        <div className="container-page grid items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-4 lg:pt-16 lg:pb-20">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.span
              variants={rise}
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand-strong dark:text-brand"
            >
              <Sparkles size={14} />
              AI-Powered Healthcare Technology
            </motion.span>
            <motion.h1
              variants={rise}
              className="mt-6 text-[38px] leading-[1.08] font-extrabold sm:text-[50px] lg:text-[48px] xl:text-[56px]"
            >
              AI-Powered Healthcare,
              <span className="block bg-linear-to-r from-brand to-brand-2 bg-clip-text pb-1 text-transparent">
                Made Simpler.
              </span>
            </motion.h1>
            <motion.p variants={rise} className="mt-5 max-w-[34rem] text-base leading-7 text-body sm:text-[17px] sm:leading-8">
              Get intelligent symptom analysis, personalized insights and reliable healthcare
              assistance — all powered by advanced AI technology.
            </motion.p>
            <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
              <Button to={startTo} pill size="lg" iconRight={ArrowRight}>Get Started</Button>
              <Button variant="secondary" pill size="lg" onClick={() => scrollToId("how-it-works")}>
                Learn More
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <HealthVisual>
              <div className="card absolute right-0 bottom-[6%] flex items-center gap-3 px-4 py-3 sm:right-[2%]">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-success-soft text-success">
                  <BrainCircuit size={18} />
                </span>
                <div>
                  <p className="text-xs text-muted">Trained model</p>
                  <p className="text-sm font-bold text-ink">{DATASET_FACTS.conditionCount} conditions</p>
                </div>
              </div>
            </HealthVisual>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-page -mt-2 pb-16 sm:pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-20 bg-canvas py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title="How It Works" subtitle="Get your health insights in four simple steps." />
          <ol className="relative mt-10 grid gap-4 md:grid-cols-4 md:gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="card relative flex gap-4 p-5 md:flex-col md:border-0 md:bg-transparent md:p-0 md:shadow-none">
                  {i < STEPS.length - 1 && (
                    <span className="absolute top-7 -right-3 left-[4.75rem] hidden border-t-2 border-dashed border-brand/25 md:block" aria-hidden="true" />
                  )}
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-brand shadow-[var(--shadow-card)]">
                    <Icon size={24} />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-brand to-brand-2 text-[11px] font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* AI TECHNOLOGY + STATS */}
      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h2 className="text-[22px] font-bold sm:text-[26px]">AI-Powered Healthcare Technology</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
              MediVision AI uses a {MODEL_FACTS.algorithm} machine-learning model trained on{" "}
              {DATASET_FACTS.records.toLocaleString()} labelled symptom records. Your selected symptoms
              become inputs, {MODEL_FACTS.trees} decision trees vote on the most likely condition, and
              the level of agreement becomes your confidence score.
            </p>
            <ol className="relative mt-8 grid gap-3 sm:grid-cols-4 sm:gap-2">
              <span className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-brand/20 via-brand/50 to-brand/20 sm:block" aria-hidden="true" />
              <span className="absolute top-7 bottom-7 left-7 w-px bg-linear-to-b from-brand/20 via-brand/50 to-brand/20 sm:hidden" aria-hidden="true" />
              {FLOW.map(({ icon: Icon, label }) => (
                <li key={label} className="relative flex items-center gap-4 sm:flex-col sm:gap-2.5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand/25 bg-surface text-brand shadow-[var(--shadow-card)]">
                    <Icon size={22} />
                  </span>
                  <span className="text-sm font-semibold text-ink">{label}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="text-[22px] font-bold sm:text-[26px]">The model at a glance</h2>
            <p className="mt-2 text-sm text-muted">Figures come from the trained model and its dataset.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="rounded-2xl bg-canvas p-4">
                    <Icon size={18} className="text-brand" />
                    <p className="mt-3 text-2xl font-extrabold text-ink sm:text-[28px]">{s.value}</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted">
                      {s.label}
                      {s.live && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-success align-middle" title="Live from the API" />}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <SectionHeading title="Frequently Asked Questions" />
            <div className="mt-8">
              <FAQ items={FAQS} />
            </div>
          </div>
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-linear-to-br from-brand-soft to-surface p-8 lg:mt-[76px]">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand/10" aria-hidden="true" />
            <HeartPulseMark size={64} strokeWidth={6} className="relative" />
            <div className="relative mt-10">
              <h3 className="text-2xl font-bold">Better Insights. Healthier You.</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                MediVision AI is for information only and is not a medical diagnosis. Please consult a
                qualified healthcare professional for medical advice.
              </p>
              <Button to={startTo} className="mt-6" pill iconRight={ArrowRight}>
                {isAuthenticated ? "Start Health Analysis" : "Get Started"}
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default Home;
