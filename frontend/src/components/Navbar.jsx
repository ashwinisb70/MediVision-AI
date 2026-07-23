import { HeartPulse, LogOut, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  const navItems = [
  { label: "Home", path: "/" },
  { label: "Prediction", path: "/prediction" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Reports", path: "/reports" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
 ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="flex h-[72px] items-center justify-between rounded-2xl border border-slate-200 bg-white/95 px-5 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-700/25">
              <HeartPulse size={24} />
            </div>

            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              MediVision
              <span className="text-blue-700">AI</span>
            </h2>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  [
                    "rounded-lg px-4 py-2 text-[15px] font-semibold transition-all duration-200",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-bold text-slate-400">Signed in</p>
                  <p className="max-w-32 truncate text-sm font-black text-slate-800">
                    {user?.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="hidden rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 sm:inline-flex"
              >
                Login
              </Link>
            )}

            <button
              type="button"
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              <Menu size={23} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;