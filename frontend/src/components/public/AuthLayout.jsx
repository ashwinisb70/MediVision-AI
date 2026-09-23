import { motion } from "framer-motion";
import { ArrowLeft, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../brand/Logo";
import HealthVisual from "../brand/HealthVisual";

/** Split auth card: form on the left, brand panel on the right. */
function AuthLayout({ panelTitle, panelText, children }) {
  return (
    <div className="bg-hero-wash flex min-h-screen flex-col bg-canvas">
      <div className="container-page flex h-16 items-center">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft size={16} /> Back to website
        </Link>
      </div>
      <div className="flex flex-1 items-start justify-center px-4 pb-10 sm:items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="card grid w-full max-w-[980px] overflow-hidden lg:grid-cols-2"
        >
          <div className="p-6 sm:p-10">
            <Logo tagline />
            <div className="mt-8">{children}</div>
          </div>

          <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-linear-to-br from-brand-soft via-surface to-brand-soft/60 p-10 text-center lg:flex">
            <Plus size={22} className="absolute top-8 right-10 text-brand/40" />
            <Plus size={16} className="absolute bottom-16 left-10 text-brand-2/40" />
            <span className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full border border-brand/15" />
            <HealthVisual compact />
            <h2 className="mt-4 text-2xl font-bold">{panelTitle}</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">{panelText}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthLayout;
