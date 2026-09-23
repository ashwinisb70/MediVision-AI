import { ArrowRight, ClipboardList } from "lucide-react";
import Button from "../ui/Button";

function EmptyState({
  icon: Icon = ClipboardList,
  title = "No analyses yet",
  description = "Your previous AI health analyses will appear here.",
  actionLabel = "Start Your First Analysis",
  actionTo = "/symptom-checker",
  onAction,
  compact = false,
}) {
  return (
    <div className={`flex flex-col items-center text-center ${compact ? "py-8" : "py-14"} px-6`}>
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
        <Icon size={26} />
      </span>
      <h3 className="mt-4 text-base font-bold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-muted">{description}</p>
      {actionLabel && (
        <Button
          className="mt-5"
          to={onAction ? undefined : actionTo}
          onClick={onAction}
          iconRight={ArrowRight}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
