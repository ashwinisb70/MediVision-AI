import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BrainCircuit,
  Eye,
  EyeOff,
  HeartPulse,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(event) {
    setError("");
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="min-h-screen bg-[#f7fbff] pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-900/10 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
              <HeartPulse size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Create Account
              </h2>
              <p className="text-sm font-medium text-slate-500">
                Join MediVision AI
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-bold text-slate-700">
                Full name
              </label>

              <div className="mt-2 flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-400 focus-within:bg-white">
                <User size={19} className="text-slate-400" />
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your name"
                  className="h-full w-full bg-transparent text-sm font-semibold outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Email address
              </label>

              <div className="mt-2 flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-400 focus-within:bg-white">
                <Mail size={19} className="text-slate-400" />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="you@example.com"
                  className="h-full w-full bg-transparent text-sm font-semibold outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700">
                Password
              </label>

              <div className="mt-2 flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-400 focus-within:bg-white">
                <Lock size={19} className="text-slate-400" />
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  className="h-full w-full bg-transparent text-sm font-semibold outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              Create Account
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-black text-blue-700">
              Login
            </Link>
          </p>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <ShieldCheck size={17} />
            Smart Health Account
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Build your personal AI health dashboard.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Register to save predictions, manage reports, and track your
            healthcare insights in one full-stack AI/ML application.
          </p>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-blue-900/10">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700">
                <BrainCircuit size={28} />
              </div>

              <div>
                <p className="text-sm font-bold text-blue-200">
                  Account Benefits
                </p>
                <h2 className="text-2xl font-black">Project-ready features</h2>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                "Demo authentication enabled",
                "Dashboard route protected",
                "Prediction history ready",
                "Desktop app deployment ready",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;