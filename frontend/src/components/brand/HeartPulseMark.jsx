import { useId } from "react";

const HEART =
  "M60 102C22 76 7 56 7 35 7 18 19 7 34 7c11 0 20 6 26 16 6-10 15-16 26-16 15 0 27 11 27 28 0 21-15 41-53 67z";
const ECG = "M2 58h30l7-15 10 30 11-42 9 34 6-7h43";

/**
 * MediVision's signature mark: a heart with a heartbeat trace.
 * animate: "loop" (loader), "once" (hero reveal) or false (static).
 */
function HeartPulseMark({ size = 40, animate = false, strokeWidth = 7, className = "" }) {
  const gid = `hp${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const traceClass = animate === "loop" ? "ecg-trace" : animate === "once" ? "ecg-trace-once" : "";

  return (
    <svg
      width={size}
      height={size * 0.92}
      viewBox="0 0 120 110"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="120" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22c1ee" />
          <stop offset="1" stopColor="#2f6fed" />
        </linearGradient>
      </defs>
      <path d={HEART} stroke={`url(#${gid})`} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path
        d={ECG}
        className={traceClass}
        stroke={`url(#${gid})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="220"
      />
    </svg>
  );
}

export default HeartPulseMark;
