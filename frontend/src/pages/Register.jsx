import { useState } from "react";
import { AlertCircle, Lock, Mail, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/public/AuthLayout";
import Button from "../components/ui/Button";
import Field from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { firstName } from "../utils/format";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const toast = useToast();

  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setError("");
    setErrors((x) => ({ ...x, [event.target.name]: undefined }));
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!formData.name.trim()) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) next.email = "Enter a valid email address.";
    if (formData.password.length < 6) next.password = "Password must be at least 6 characters.";
    if (formData.confirm !== formData.password) next.confirm = "Passwords don't match.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      const user = register({ name: formData.name, email: formData.email, password: formData.password });
      toast.success(`Welcome to MediVision AI, ${firstName(user.name)}!`, "Your account is ready.");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      panelTitle="Healthier Together"
      panelText="Join MediVision AI for smarter health insights and care."
    >
      <h1 className="text-[26px] font-bold">Create Your Account</h1>
      <p className="mt-1.5 text-sm text-muted">Join MediVision AI and start your healthcare journey.</p>

      {error && (
        <div role="alert" className="mt-6 flex gap-2.5 rounded-xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          <AlertCircle size={18} className="mt-px shrink-0" />
          <span>
            {error}{" "}
            {error.includes("already exists") && <Link to="/login" className="font-semibold underline">Log in</Link>}
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <Field label="Full Name" name="name" icon={UserRound} placeholder="Enter your full name" value={formData.name} onChange={handleChange} error={errors.name} autoComplete="name" required />
        <Field label="Email Address" name="email" type="email" icon={Mail} placeholder="you@example.com" value={formData.email} onChange={handleChange} error={errors.email} autoComplete="email" required />
        <Field label="Password" name="password" type="password" icon={Lock} placeholder="Create a password" value={formData.password} onChange={handleChange} error={errors.password} hint="At least 6 characters." autoComplete="new-password" required />
        <Field label="Confirm Password" name="confirm" type="password" icon={Lock} placeholder="Confirm your password" value={formData.confirm} onChange={handleChange} error={errors.confirm} autoComplete="new-password" required />
        <Button type="submit" size="lg" className="w-full" loading={submitting}>Register</Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand hover:underline">Login</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
