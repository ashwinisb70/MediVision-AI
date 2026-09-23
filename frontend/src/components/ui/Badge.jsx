const TONES = {
  brand: "bg-brand-soft text-brand-strong dark:text-brand",
  success: "bg-success-soft text-success",
  warn: "bg-warn-soft text-warn",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-soft text-muted",
};

function Badge({ tone = "brand", icon: Icon, className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {Icon && <Icon size={13} />}
      {children}
    </span>
  );
}

export default Badge;
