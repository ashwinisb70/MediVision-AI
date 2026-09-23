import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

/** Labelled input with optional leading icon and password reveal. */
function Field({ label, icon: Icon, type = "text", hint, error, className = "", ...props }) {
  const id = useId();
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-ink">
          {label}
        </label>
      )}
      <div className={`field ${error ? "!border-danger" : ""}`}>
        {Icon && <Icon size={17} className="shrink-0 text-muted" />}
        <input
          id={id}
          type={isPassword && reveal ? "text" : type}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            className="shrink-0 rounded-md p-1 text-muted hover:text-ink"
            aria-label={reveal ? "Hide password" : "Show password"}
          >
            {reveal ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export default Field;
