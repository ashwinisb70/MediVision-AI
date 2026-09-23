import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";
import HeartPulseMark from "../components/brand/HeartPulseMark";
import { useAuth } from "../context/AuthContext";

function NotFound() {
  const { isAuthenticated } = useAuth();
  return (
    <section className="bg-hero-wash flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <HeartPulseMark size={72} className="mx-auto" strokeWidth={6} />
        <p className="mt-6 text-sm font-semibold text-brand">404</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">This page doesn't exist</h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">The link may be broken, or the page may have moved.</p>
        <Button to={isAuthenticated ? "/dashboard" : "/"} className="mt-8" pill icon={ArrowLeft}>
          {isAuthenticated ? "Back to Dashboard" : "Back to Home"}
        </Button>
      </div>
    </section>
  );
}

export default NotFound;
