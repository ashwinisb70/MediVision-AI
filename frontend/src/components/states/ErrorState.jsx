import { RotateCcw, WifiOff } from "lucide-react";
import Button from "../ui/Button";

function ErrorState({
  title = "Something went wrong",
  description = "Unable to complete the analysis right now.",
  onRetry,
  retryLabel = "Try Again",
  compact = false,
}) {
  return (
    <div className={`flex flex-col items-center text-center ${compact ? "py-8" : "py-14"} px-6`} role="alert">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-danger-soft text-danger">
        <WifiOff size={24} />
      </span>
      <h3 className="mt-4 text-base font-bold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-muted">{description}</p>
      {onRetry && (
        <Button className="mt-5" variant="secondary" icon={RotateCcw} onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
