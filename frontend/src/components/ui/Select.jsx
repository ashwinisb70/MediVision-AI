import { ChevronDown } from "lucide-react";

function Select({ icon: Icon, options, className = "", ...props }) {
  return (
    <div className={`field relative pr-9 ${className}`}>
      {Icon && <Icon size={16} className="shrink-0 text-muted" />}
      <select className="cursor-pointer appearance-none font-medium" {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 text-muted" />
    </div>
  );
}

export default Select;
