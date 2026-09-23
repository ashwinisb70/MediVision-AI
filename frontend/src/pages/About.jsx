import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Code2,
  Lightbulb,
  MousePointerClick,
  Server,
  Stethoscope,
  Target,
  UserRound,
} from "lucide-react";
import SectionHeading from "../components/public/SectionHeading";
import CtaBanner from "../components/public/CtaBanner";
import { DATASET_FACTS } from "../utils/format";
import { MODEL_FACTS } from "../config";

const FLOW = [
  { icon: UserRound, label: "User" },
  { icon: Stethoscope, label: "Symptoms" },
  { icon: BrainCircuit, label: "AI/ML Model" },
  { icon: Target, label: "Prediction" },
  { icon: Lightbulb, label: "Healthcare Insights" },
];

const PILLARS = [
  {
    icon: Stethoscope,
    title: "What MediVision AI is",
    text: "An AI healthcare platform that turns the symptoms you're experiencing into a clear, possible-condition insight — with a confidence score, the symptoms typically linked to that condition, and practical next steps.",
  },
  {
    icon: BrainCircuit,
    title: "How AI/ML is used",
    text: `A ${MODEL_FACTS.algorithm} classifier with ${MODEL_FACTS.trees} decision trees, trained on ${DATASET_FACTS.records.toLocaleString()} labelled records spanning ${DATASET_FACTS.symptomCount} symptoms and ${DATASET_FACTS.conditionCount} conditions. The trees vote; the winning condition and the share of votes it received are returned to you.`,
  },
  {
    icon: MousePointerClick,
    title: "How you use it",
    text: "Search or tap your symptoms, run the analysis, and review the result. Save the analyses you want to keep and revisit them any time from your history.",
  },
];

const STACK = [
  { icon: Code2, title: "Frontend", text: "React + Vite, Tailwind CSS, Framer Motion." },
  { icon: Server, title: "Backend", text: "FastAPI serving the prediction API." },
  { icon: BrainCircuit, title: "Machine learning", text: "scikit-learn Random Forest with a label encoder." },
];

function About() {
  return (
    <>
      <section className="bg-hero-wash">
        <div className="container-page pt-14 pb-12 sm:pt-20">
          <p className="text-sm font-semibold text-brand">About MediVision AI</p>
          <h1 className="mt-3 max-w-3xl text-[36px] leading-[1.1] font-extrabold sm:text-[48px]">
            Healthcare Intelligence, Designed Around You.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-body sm:text-[17px]">
            Understanding what your symptoms might mean shouldn't be complicated. MediVision AI
            combines a trained machine-learning model with a calm, simple interface so you can
            get a helpful first read — and know what to do next.
          </p>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon size={21} />
              </span>
              <h2 className="mt-4 text-lg font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title="How the system flows" subtitle="From the symptoms you choose to insights you can act on." align="center" />
          <ol className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-2 md:flex-row md:gap-0">
            {FLOW.map(({ icon: Icon, label }, i) => (
              <li key={label} className="flex flex-col items-center md:flex-1 md:flex-row">
                <div className="flex w-40 flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface text-brand shadow-[var(--shadow-card)]">
                    <Icon size={26} />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-ink">{label}</span>
                </div>
                {i < FLOW.length - 1 && (
                  <>
                    <ArrowDown size={18} className="my-2 text-brand/60 md:hidden" />
                    <ArrowRight size={18} className="hidden shrink-0 text-brand/60 md:block" />
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            title="Built with a modern, open stack"
            subtitle="A web and desktop app talking to a Python API that serves the trained model."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {STACK.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-5">
                <Icon size={20} className="text-brand" />
                <h3 className="mt-3 text-[15px] font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 rounded-2xl border border-warn/20 bg-warn-soft px-5 py-4 text-sm leading-6 text-warn">
          MediVision AI is for informational purposes only and is not a medical diagnosis. Please
          consult a qualified healthcare professional for medical advice.
        </p>
      </section>

      <CtaBanner />
    </>
  );
}

export default About;
