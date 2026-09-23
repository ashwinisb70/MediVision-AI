import { useEffect, useState } from "react";
import { Download, KeyRound, Lock, Moon, ShieldAlert, Trash2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";
import PageHeader from "../../components/ui/PageHeader";
import Toggle from "../../components/ui/Toggle";
import { ConfirmDialog } from "../../components/ui/Modal";
import { useAuth } from "../../context/AuthContext";
import { usePreferences } from "../../context/PreferencesContext";
import { useToast } from "../../context/ToastContext";
import { useHistory } from "../../hooks/useHistory";
import { clearHistory } from "../../services/historyStore";

function Section({ id, icon: Icon, title, description, children, tone }) {
  return (
    <section id={id} className={`card scroll-mt-24 p-5 sm:p-6 ${tone === "danger" ? "border-danger/25" : ""}`}>
      <div className="flex items-start gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone === "danger" ? "bg-danger-soft text-danger" : "bg-brand-soft text-brand"}`}>
          <Icon size={19} />
        </span>
        <div>
          <h2 className="text-base font-bold">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Settings() {
  const { user, changePassword, deleteAccount } = useAuth();
  const { isDark, toggleTheme } = usePreferences();
  const toast = useToast();
  const history = useHistory();
  const navigate = useNavigate();
  const { hash } = useLocation();

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState({});
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState("");

  // Links like /settings#security scroll to that section.
  useEffect(() => {
    const target = hash?.replace("#", "");
    if (!target) return undefined;
    const t = setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }), 60);
    return () => clearTimeout(t);
  }, [hash]);

  const updatePw = (e) => {
    setPwErrors((x) => ({ ...x, [e.target.name]: undefined }));
    setPw((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  function submitPassword(e) {
    e.preventDefault();
    const next = {};
    if (!pw.current) next.current = "Enter your current password.";
    if (pw.next.length < 6) next.next = "New password must be at least 6 characters.";
    if (pw.confirm !== pw.next) next.confirm = "Passwords don't match.";
    setPwErrors(next);
    if (Object.keys(next).length) return;
    try {
      changePassword(pw.current, pw.next);
      setPw({ current: "", next: "", confirm: "" });
      toast.success("Password updated");
    } catch (err) {
      setPwErrors({ current: err.message });
    }
  }

  function exportHistory() {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medivision-history-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("History exported", `${history.length} analyses downloaded.`);
  }

  function doClear() {
    clearHistory(user.email);
    setConfirmClear(false);
    toast.success("History cleared");
  }

  function doDelete() {
    try {
      deleteAccount(deletePassword);
      toast.success("Account deleted", "Your account and history were removed from this device.");
      navigate("/", { replace: true });
    } catch (err) {
      setDeleteError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Security, data and display options for your account."
        breadcrumbs={[{ label: "Profile", to: "/profile" }, { label: "Settings" }]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Section id="security" icon={KeyRound} title="Change Password" description="Use at least 6 characters.">
          <form onSubmit={submitPassword} noValidate className="space-y-4">
            <Field label="Current password" name="current" type="password" icon={Lock} value={pw.current} onChange={updatePw} error={pwErrors.current} autoComplete="current-password" />
            <Field label="New password" name="next" type="password" icon={Lock} value={pw.next} onChange={updatePw} error={pwErrors.next} autoComplete="new-password" />
            <Field label="Confirm new password" name="confirm" type="password" icon={Lock} value={pw.confirm} onChange={updatePw} error={pwErrors.confirm} autoComplete="new-password" />
            <Button type="submit">Update Password</Button>
          </form>
        </Section>

        <div className="space-y-5">
          <Section icon={Moon} title="Appearance">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-ink">Dark Mode</span>
              <Toggle checked={isDark} onChange={toggleTheme} label="Dark mode" />
            </div>
          </Section>

          <Section icon={Download} title="Your Data" description={`${history.length} saved ${history.length === 1 ? "analysis" : "analyses"} on this device.`}>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="secondary" icon={Download} onClick={exportHistory} disabled={history.length === 0}>Export History</Button>
              <Button variant="danger-soft" icon={Trash2} onClick={() => setConfirmClear(true)} disabled={history.length === 0}>Clear History</Button>
            </div>
          </Section>
        </div>
      </div>

      <Section id="danger" icon={ShieldAlert} title="Delete Account" description="Permanently remove your account and all saved analyses from this device." tone="danger">
        <Button variant="danger" icon={Trash2} onClick={() => { setConfirmDelete(true); setDeletePassword(""); setDeleteError(""); }}>
          Delete Account
        </Button>
      </Section>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all history?"
        description={`All ${history.length} saved analyses will be permanently deleted. This can't be undone.`}
        confirmLabel="Clear History"
        onConfirm={doClear}
        onClose={() => setConfirmClear(false)}
      />

      <ConfirmDialog
        open={confirmDelete}
        title="Delete your account?"
        description="Your account and every saved analysis will be permanently removed. Enter your password to confirm."
        confirmLabel="Delete Account"
        onConfirm={doDelete}
        onClose={() => setConfirmDelete(false)}
      >
        <Field
          label="Password"
          type="password"
          icon={Lock}
          value={deletePassword}
          onChange={(e) => { setDeletePassword(e.target.value); setDeleteError(""); }}
          error={deleteError}
          autoComplete="current-password"
        />
      </ConfirmDialog>
    </div>
  );
}

export default Settings;
