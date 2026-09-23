import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

const VARIANTS = {
  primary:
    "text-white bg-linear-to-r from-brand to-brand-2 shadow-[var(--shadow-brand)] hover:brightness-[1.06] hover:-translate-y-px active:translate-y-0",
  secondary:
    "bg-surface text-ink border border-line hover:border-brand/40 hover:text-brand-strong dark:hover:text-brand",
  soft: "bg-brand-soft text-brand-strong hover:bg-brand/15 dark:text-brand",
  ghost: "text-body hover:bg-soft hover:text-ink",
  danger: "bg-danger text-white hover:brightness-110",
  "danger-soft": "bg-danger-soft text-danger hover:brightness-95",
};

const SIZES = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-13 px-6 text-[15px] gap-2.5",
};

/**
 * Button / link-button.
 * Pass `to` for an internal route, `href` for an external link.
 */
function Button({
  variant = "primary",
  size = "md",
  pill = false,
  to,
  href,
  icon: Icon,
  iconRight: IconRight,
  loading = false,
  className = "",
  children,
  ...props
}) {
  const classes = [
    "group inline-flex shrink-0 select-none items-center justify-center font-semibold whitespace-nowrap transition duration-200 disabled:pointer-events-none disabled:opacity-55",
    pill ? "rounded-full" : "rounded-xl",
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(" ");

  const content = (
    <>
      {loading ? <Loader2 size={17} className="animate-spin" /> : Icon && <Icon size={17} />}
      {children}
      {IconRight && !loading && (
        <IconRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{content}</a>;
  return (
    <button type="button" className={classes} {...props} disabled={loading || props.disabled}>
      {content}
    </button>
  );
}

export default Button;
