import { ClipboardList, HeartHandshake, Lightbulb, Stethoscope, Target } from "lucide-react";
import FeatureCard from "../components/public/FeatureCard";
import CtaBanner from "../components/public/CtaBanner";
import { DATASET_FACTS } from "../utils/format";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "AI Symptom Analysis",
    description: `Search and select from ${DATASET_FACTS.symptomCount} recognised symptoms, with quick picks for the most common ones.`,
  },
  {
    icon: Target,
    title: "AI Prediction",
    description: `A trained model matches your symptom pattern against ${DATASET_FACTS.conditionCount} conditions and returns the most likely one with a confidence score.`,
  },
  {
    icon: Lightbulb,
    title: "Health Insights",
    description: "See the symptoms typically linked to the predicted condition and which of yours match.",
  },
  {
    icon: ClipboardList,
    title: "Prediction History",
    description: "Save analyses, search and filter past results, and revisit any report in one tap.",
  },
  {
    icon: HeartHandshake,
    title: "Healthcare Assistance",
    description: "Clear next steps with every result, including when it's time to see a doctor.",
  },
];

function Services() {
  return (
    <>
      <section className="bg-hero-wash">
        <div className="container-page pt-14 pb-12 sm:pt-20">
          <p className="text-sm font-semibold text-brand">Services</p>
          <h1 className="mt-3 max-w-3xl text-[36px] leading-[1.1] font-extrabold sm:text-[48px]">
            Everything you need for a smarter first step.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-body sm:text-[17px]">
            From symptom search to saved reports, MediVision AI brings AI-assisted health
            insights into one simple workspace.
          </p>
        </div>
      </section>
      <section className="container-page pb-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <FeatureCard key={s.title} {...s} className="p-6" />)}
        </div>
      </section>
      <CtaBanner title="Ready when you are." text="Run your first AI symptom analysis in under a minute." />
    </>
  );
}

export default Services;
