import HeartPulseMark from "../brand/HeartPulseMark";

function LoadingState({ label = "Loading…", className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-16 ${className}`} role="status">
      <HeartPulseMark size={44} animate="loop" strokeWidth={8} />
      <p className="text-sm font-medium text-muted">{label}</p>
    </div>
  );
}

export default LoadingState;
