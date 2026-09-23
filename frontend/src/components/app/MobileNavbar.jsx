import { ClipboardList, Home, Stethoscope, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const ITEMS = [
  { label: "Home", to: "/dashboard", icon: Home },
  { label: "Analyze", to: "/symptom-checker", icon: Stethoscope, also: ["/result"] },
  { label: "History", to: "/history", icon: ClipboardList },
  { label: "Profile", to: "/profile", icon: UserRound, also: ["/settings"] },
];

/** Bottom tab bar on phones. */
function MobileNavbar() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-4">
        {ITEMS.map(({ label, to, icon: Icon, also = [] }) => {
          const active = pathname === to || also.some((p) => pathname.startsWith(p));
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${
                active ? "text-brand" : "text-muted"
              }`}
            >
              <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? "bg-brand-soft" : ""}`}>
                <Icon size={19} />
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNavbar;
