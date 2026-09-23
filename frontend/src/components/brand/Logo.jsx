import { Link } from "react-router-dom";
import HeartPulseMark from "./HeartPulseMark";

function Logo({ to = "/", tagline = false, className = "" }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2.5 ${className}`} aria-label="MediVision AI home">
      <HeartPulseMark size={30} strokeWidth={9} />
      <span className="leading-none">
        <span className="block text-[17px] font-bold tracking-tight whitespace-nowrap text-ink">
          MediVision <span className="text-brand">AI</span>
        </span>
        {tagline && (
          <span className="mt-1 block text-[10.5px] font-medium text-muted">
            Smarter Healthcare. Healthier Tomorrow.
          </span>
        )}
      </span>
    </Link>
  );
}

export default Logo;
