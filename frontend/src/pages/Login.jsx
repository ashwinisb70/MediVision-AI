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
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    setError("");
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    try {
      login(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="min-h-screen bg-[#f7fbff] pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <ShieldCheck size={17} />
            Secure Access
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Welcome back to MediVision AI.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Login to access your dashboard, prediction history, and AI-powered
            healthcare tools.
          </p>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-blue-900/10">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700">
                <BrainCircuit size={28} />
              </div>

              <div>
                <p className="text-sm font-bold text-blue-200">
                  AI Engine Status
                </p>
                <h2 className="text-2xl font-black">Online and ready</h2>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Disease prediction",
                "Saved history",
                "Secure account",
                "Dashboard access",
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

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-900/10 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
              <HeartPulse size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">Login</h2>
              <p className="text-sm font-medium text-slate-500">
                Continue to your account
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
                  placeholder="Enter password"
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
              Login
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-slate-500">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-black text-blue-700">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;