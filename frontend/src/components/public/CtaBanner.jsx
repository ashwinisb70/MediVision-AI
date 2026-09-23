import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import HeartPulseMark from "../brand/HeartPulseMark";
import { useAuth } from "../../context/AuthContext";

function CtaBanner({ title = "Better insights. Healthier you.", text = "Create a free account and run your first symptom analysis in under a minute." }) {
  const { isAuthenticated } = useAuth();
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-2 px-6 py-12 text-center sm:px-12">
        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="relative">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
            <HeartPulseMark size={32} strokeWidth={9} />
          </span>
          <h2 className="mt-5 text-2xl font-bold !text-white sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-7 text-white/85">{text}</p>
          <Button
            to={isAuthenticated ? "/symptom-checker" : "/register"}
            variant="secondary"
            pill
            size="lg"
            iconRight={ArrowRight}
            className="mt-7 !border-white !bg-white !text-brand-strong"
          >
            {isAuthenticated ? "Start Health Analysis" : "Get Started"}
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
