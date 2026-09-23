function FeatureCard({ icon: Icon, title, description, className = "" }) {
  return (
    <div
      className={`card group p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[var(--shadow-lift)] ${className}`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
        <Icon size={21} />
      </span>
      <h3 className="mt-4 text-[15px] font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}

export default FeatureCard;
