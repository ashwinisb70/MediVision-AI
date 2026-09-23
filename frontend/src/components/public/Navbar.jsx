import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "../brand/Logo";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";

const PUBLIC_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  const { pathname } = useLocation();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? "text-brand-strong dark:text-brand" : "text-body hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-surface/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="container-page flex h-[68px] items-center justify-between gap-6">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {PUBLIC_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            {isAuthenticated ? (
              <Button to="/dashboard" pill size="sm" iconRight={ArrowRight} className="h-10 px-5">
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button to="/login" variant="ghost" pill size="sm" className="h-10">Log in</Button>
                <Button to="/register" pill size="sm" iconRight={ArrowRight} className="h-10 px-5">
                  Get Started
                </Button>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="container-page flex flex-col gap-1 pt-2 pb-5">
              {PUBLIC_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-medium ${
                      isActive ? "bg-brand-soft text-brand-strong dark:text-brand" : "text-body"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {isAuthenticated ? (
                  <Button to="/dashboard" className="col-span-2" iconRight={ArrowRight}>Go to Dashboard</Button>
                ) : (
                  <>
                    <Button to="/login" variant="secondary">Log in</Button>
                    <Button to="/register" iconRight={ArrowRight}>Get Started</Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
