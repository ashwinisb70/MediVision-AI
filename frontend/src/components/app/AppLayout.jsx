import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNavbar from "./MobileNavbar";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

function AppLayout() {
  const [drawer, setDrawer] = useState(false);
  const { logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawer(false);
  }

  const handleLogout = useCallback(() => {
    logout();
    toast.success("Logged out", "See you soon.");
    navigate("/login", { replace: true });
  }, [logout, toast, navigate]);

  return (
    <div className="min-h-screen bg-canvas">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-surface lg:block">
        <Sidebar onLogout={handleLogout} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-ink/30 dark:bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-surface shadow-[var(--shadow-lift)]"
            >
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-soft"
                aria-label="Close navigation"
              >
                <X size={18} />
              </button>
              <Sidebar onNavigate={() => setDrawer(false)} onLogout={handleLogout} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <Topbar onOpenMenu={() => setDrawer(true)} onLogout={handleLogout} />
        <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 md:pb-12 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>

      <MobileNavbar />
    </div>
  );
}

export default AppLayout;
