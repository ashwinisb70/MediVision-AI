import { LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../brand/Logo";
import { APP_NAV, SETTINGS_NAV, isNavActive } from "./navItems";

function NavItem({ item, pathname, onNavigate }) {
  const active = isNavActive(item, pathname);
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={[
        "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
        active
          ? "bg-brand-soft font-semibold text-brand-strong dark:text-brand"
          : "text-body hover:bg-soft hover:text-ink",
      ].join(" ")}
    >
      <Icon size={18} className={active ? "" : "text-muted"} />
      {item.label}
    </Link>
  );
}

/** Sidebar content — used by the desktop rail and the mobile drawer. */
function Sidebar({ onNavigate, onLogout }) {
  const { pathname } = useLocation();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[68px] items-center px-5">
        <Logo to="/dashboard" />
      </div>

      <nav aria-label="Main" className="mt-3 flex flex-col gap-1 px-3">
        {APP_NAV.map((item) => (
          <NavItem key={item.to} item={item} pathname={pathname} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-line px-3 py-4">
        <NavItem item={SETTINGS_NAV} pathname={pathname} onNavigate={onNavigate} />
        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-body transition hover:bg-danger-soft hover:text-danger"
        >
          <LogOut size={18} className="text-muted" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
