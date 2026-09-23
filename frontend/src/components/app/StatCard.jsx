function StatCard({ icon: Icon, label, value, hint, tone = "brand" }) {
  const tones = {
    brand: "bg-brand-soft text-brand",
    success: "bg-success-soft text-success",
    blue: "bg-brand-2/10 text-brand-2",
    warn: "bg-warn-soft text-warn",
  };
  return (
    <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className={`mt-0.5 truncate font-bold text-ink ${String(value).length > 14 ? "text-[15px]" : "text-lg"}`} title={typeof value === "string" ? value : undefined}>
          {value}
        </p>
        {hint && <p className="truncate text-xs text-muted">{hint}</p>}
      </div>
    </div>
  );
}

export default StatCard;
