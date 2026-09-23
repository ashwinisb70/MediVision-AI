import { useRef, useState } from "react";
import { Bell, ChevronRight, KeyRound, LogOut, Mail, Moon, Trash2, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";
import PageHeader from "../../components/ui/PageHeader";
import Toggle from "../../components/ui/Toggle";
import { useAuth } from "../../context/AuthContext";
import { usePreferences } from "../../context/PreferencesContext";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/format";

/** Resize an uploaded image to a small square JPEG data URL. */
function resizeImage(file, size = 256) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image"));
    };
    img.src = url;
  });
}

function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { isDark, toggleTheme, notifications, setNotifications } = usePreferences();
  const toast = useToast();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [errors, setErrors] = useState({});
  const dirty = form.name.trim() !== user?.name || form.email.trim() !== user?.email;

  function update(e) {
    setErrors((x) => ({ ...x, [e.target.name]: undefined }));
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function save(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    try {
      updateProfile({ name: form.name, email: form.email });
      toast.success("Changes saved", "Your profile has been updated.");
    } catch (err) {
      setErrors({ email: err.message });
    }
  }

  async function changePhoto(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file", "JPG, PNG or WebP images work best.");
      return;
    }
    try {
      const avatar = await resizeImage(file);
      updateProfile({ avatar });
      toast.success("Photo updated");
    } catch {
      toast.error("Couldn't use that image", "Try a different JPG or PNG file.");
    }
  }

  function handleLogout() {
    logout();
    toast.success("Logged out", "See you soon.");
    navigate("/login", { replace: true });
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Profile Settings" subtitle="Manage your account information and preferences." />

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        {/* Profile card */}
        <section className="card flex flex-col items-center p-6 text-center lg:self-start">
          <Avatar user={user} size="xl" />
          <h2 className="mt-4 text-lg font-bold">{user?.name}</h2>
          <p className="max-w-full truncate text-sm text-muted">{user?.email}</p>
          {user?.createdAt && <p className="mt-1 text-xs text-muted">Member since {formatDate(user.createdAt)}</p>}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={changePhoto} />
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button variant="soft" size="sm" pill onClick={() => fileRef.current?.click()}>Change Photo</Button>
            {user?.avatar && (
              <Button variant="ghost" size="sm" pill onClick={() => { updateProfile({ avatar: null }); toast.success("Photo removed"); }}>
                Remove
              </Button>
            )}
          </div>
        </section>

        <div className="grid gap-5 xl:grid-cols-2">
          {/* Personal information */}
          <form onSubmit={save} noValidate className="card p-5 sm:p-6 xl:col-span-2">
            <h3 className="text-base font-bold">Personal Information</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" name="name" icon={UserRound} value={form.name} onChange={update} error={errors.name} autoComplete="name" />
              <Field label="Email Address" name="email" type="email" icon={Mail} value={form.email} onChange={update} error={errors.email} autoComplete="email" />
            </div>
            <div className="mt-5 flex gap-2">
              <Button type="submit" disabled={!dirty}>Save Changes</Button>
              {dirty && (
                <Button variant="ghost" onClick={() => { setForm({ name: user.name, email: user.email }); setErrors({}); }}>
                  Cancel
                </Button>
              )}
            </div>
          </form>

          {/* Preferences */}
          <section className="card p-5 sm:p-6">
            <h3 className="text-base font-bold">Preferences</h3>
            <ul className="mt-3 divide-y divide-line">
              <li className="flex items-center justify-between gap-4 py-3.5">
                <span className="flex items-center gap-3 text-sm text-ink">
                  <Moon size={18} className="text-muted" /> Dark Mode
                </span>
                <Toggle checked={isDark} onChange={toggleTheme} label="Dark mode" />
              </li>
              <li className="flex items-center justify-between gap-4 py-3.5">
                <span className="flex items-center gap-3 text-sm text-ink">
                  <Bell size={18} className="text-muted" />
                  <span>
                    Notifications
                    <span className="block text-xs text-muted">Show saved-analysis alerts in the top bar</span>
                  </span>
                </span>
                <Toggle checked={notifications} onChange={setNotifications} label="Notifications" />
              </li>
            </ul>
          </section>

          {/* Account settings */}
          <section className="card p-5 sm:p-6">
            <h3 className="text-base font-bold">Account Settings</h3>
            <ul className="mt-3 divide-y divide-line">
              <li>
                <Link to="/settings#security" className="flex items-center justify-between py-3.5 text-sm text-ink hover:text-brand">
                  <span className="flex items-center gap-3"><KeyRound size={18} className="text-muted" /> Change Password</span>
                  <ChevronRight size={17} className="text-muted" />
                </Link>
              </li>
              <li>
                <Link to="/settings#danger" className="flex items-center justify-between py-3.5 text-sm text-danger">
                  <span className="flex items-center gap-3"><Trash2 size={18} /> Delete Account</span>
                  <ChevronRight size={17} />
                </Link>
              </li>
              <li>
                <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 py-3.5 text-left text-sm text-ink hover:text-danger">
                  <LogOut size={18} className="text-muted" /> Logout
                </button>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Profile;
