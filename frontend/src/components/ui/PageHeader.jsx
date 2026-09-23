import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

/** App page title with optional breadcrumbs and actions. */
function PageHeader({ title, subtitle, breadcrumbs, actions }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-xs font-medium text-muted">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1">
                {i > 0 && <ChevronRight size={13} />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-brand">{crumb.label}</Link>
                ) : (
                  <span className="text-body">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-2xl font-bold sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted sm:text-[15px]">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}

export default PageHeader;
