import { useState } from "react";
import { AlertCircle, Lock, Mail } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/public/AuthLayout";
import Button from "../components/ui/Button";
import Field from "../components/ui/Field";
import GoogleIcon from "../components/brand/GoogleIcon";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { firstName } from "../utils/format";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const toast = useToast();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setError("");
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const user = login({ ...formData, remember });
      toast.success(`Welcome back, ${firstName(user.name)}!`);
      const to = location.state?.from?.pathname || "/dashboard";
      navigate(to, { replace: true });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      panelTitle="Better Insights. Healthier You."
      panelText="Your AI-powered health companion — anytime, anywhere."
    >
      <h1 className="text-[26px] font-bold">Welcome Back!</h1>
      <p className="mt-1.5 text-sm text-muted">Sign in to continue to your account.</p>

      {error && (
        <div role="alert" className="mt-6 flex gap-2.5 rounded-xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          <AlertCircle size={18} className="mt-px shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Field label="Email Address" name="email" type="email" icon={Mail} placeholder="you@example.com" value={formData.email} onChange={handleChange} autoComplete="email" required />
        <Field label="Password" name="password" type="password" icon={Lock} placeholder="Enter your password" value={formData.password} onChange={handleChange} autoComplete="current-password" required />

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-body">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded accent-[var(--color-brand)]" />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => toast.info("Password reset isn't available yet", "It needs an email service on the backend. If you're signed in elsewhere, change it from Settings.")}
            className="text-sm font-semibold text-brand hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={submitting}>Login</Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs font-medium text-muted">
        <span className="h-px flex-1 bg-line" /> OR <span className="h-px flex-1 bg-line" />
      </div>

      <Button
        variant="secondary"
        size="lg"
        className="w-full"
        onClick={() => toast.info("Google sign-in isn't available yet", "It hasn't been set up for this app. Use your email and password instead.")}
      >
        <GoogleIcon /> Continue with Google
      </Button>

      <p className="mt-6 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-brand hover:underline">Sign Up</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
