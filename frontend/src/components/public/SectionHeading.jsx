function SectionHeading({ title, subtitle, align = "left", className = "" }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <h2 className="text-[26px] font-bold leading-tight sm:text-[32px]">{title}</h2>
      {subtitle && <p className="mt-3 text-[15px] leading-7 text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
