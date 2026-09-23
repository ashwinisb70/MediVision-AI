import { Activity, BrainCircuit, ShieldCheck, Stethoscope } from "lucide-react";
import HeartPulseMark from "./HeartPulseMark";

function Bubble({ icon: Icon, className }) {
  return (
    <span
      className={`absolute flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface text-brand shadow-[var(--shadow-card)] sm:h-14 sm:w-14 ${className}`}
    >
      <Icon size={22} />
    </span>
  );
}

/**
 * Hero / panel illustration built from the brand mark — no stock imagery.
 * `children` renders extra floating content (e.g. an info card).
 */
function HealthVisual({ className = "", compact = false, children }) {
  return (
    <div className={`relative mx-auto aspect-square w-full ${compact ? "max-w-[300px]" : "max-w-[500px]"} ${className}`}>
      {/* concentric rings */}
      <div className="absolute inset-0 rounded-full bg-radial from-brand/14 via-brand/5 to-transparent" />
      <div className="absolute inset-[9%] rounded-full border border-brand/15" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-brand/20" />
      <div className="pulse-ring absolute inset-[30%] rounded-full bg-brand/15" />

      {/* core */}
      <div className="absolute inset-[30%] flex items-center justify-center rounded-full bg-linear-to-br from-surface to-brand-soft shadow-[var(--shadow-lift)] ring-1 ring-line">
        <HeartPulseMark size={compact ? 72 : 108} strokeWidth={6} animate="once" />
      </div>

      {!compact && (
        <>
          <Bubble icon={Stethoscope} className="top-[12%] left-[14%]" />
          <Bubble icon={BrainCircuit} className="top-[8%] right-[18%]" />
          <Bubble icon={ShieldCheck} className="right-[6%] bottom-[30%]" />
          <Bubble icon={Activity} className="bottom-[12%] left-[10%]" />
        </>
      )}
      {children}
    </div>
  );
}

export default HealthVisual;
