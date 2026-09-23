import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import { PreferencesProvider } from "./context/PreferencesContext.jsx";
import "./index.css";
import App from "./App.jsx";

// HashRouter is kept so the Electron desktop build (file://) keeps working.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <PreferencesProvider>
        <ToastProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ToastProvider>
      </PreferencesProvider>
    </HashRouter>
  </StrictMode>
);
