import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import ScrollToTop from "./routes/ScrollToTop";
import PublicLayout from "./components/public/PublicLayout";
import AppLayout from "./components/app/AppLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import LoadingState from "./components/states/LoadingState";

// SaaS pages load on demand so the public site stays light.
const Dashboard = lazy(() => import("./pages/app/Dashboard"));
const SymptomChecker = lazy(() => import("./pages/app/SymptomChecker"));
const Result = lazy(() => import("./pages/app/Result"));
const History = lazy(() => import("./pages/app/History"));
const Profile = lazy(() => import("./pages/app/Profile"));
const Settings = lazy(() => import("./pages/app/Settings"));

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LoadingState className="min-h-[60vh]" />}>
      <Routes>
        {/* Public website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
        </Route>

        {/* Auth */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* SaaS application */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/result" element={<Result />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Old URLs from the previous version */}
        <Route path="/prediction" element={<Navigate to="/symptom-checker" replace />} />
        <Route path="/reports" element={<Navigate to="/history" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  );
}

export default App;
