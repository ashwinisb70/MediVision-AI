import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { clearHistory, reassignHistory } from "../services/historyStore";

/**
 * Authentication.
 *
 * The backend's /api/auth/login and /api/auth/register routes are placeholders
 * (they return "API ready" and don't validate anything), so — exactly like the
 * original app — accounts are stored in the browser.
 *
 * Changes from the original:
 *  - accounts and the active session are stored separately, so logging out no
 *    longer deletes the account (previously you couldn't log back in);
 *  - multiple accounts on one device, duplicate-email check;
 *  - "Remember me" (unchecked = session ends when the browser closes);
 *  - profile update, password change and account deletion.
 *
 * When real backend auth exists, only this file needs to change.
 */

const ACCOUNTS_KEY = "medivision_accounts";
const SESSION_KEY = "medivision_session";
const LEGACY_USER_KEY = "medivision_user";

const AuthContext = createContext(null);

function readAccounts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

function findAccount(email) {
  return readAccounts().find((a) => normalizeEmail(a.email) === normalizeEmail(email)) || null;
}

function setSession(email, remember) {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, email);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

/** Migrate the original single-user record, then restore the session. */
function restoreUser() {
  try {
    const legacy = localStorage.getItem(LEGACY_USER_KEY);
    if (legacy) {
      const user = JSON.parse(legacy);
      if (user?.email && !findAccount(user.email)) {
        writeAccounts([...readAccounts(), user]);
      }
      if (user?.email) setSession(user.email, true);
      localStorage.removeItem(LEGACY_USER_KEY);
    }
  } catch {
    localStorage.removeItem(LEGACY_USER_KEY);
  }

  const email = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  return email ? findAccount(email) : null;
}

/** Never expose the stored password to components. */
function publicUser(account) {
  if (!account) return null;
  const rest = { ...account };
  delete rest.password;
  return rest;
}

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(restoreUser);

  const register = useCallback(({ name, email, password }) => {
    const cleanEmail = String(email).trim();
    if (findAccount(cleanEmail)) {
      throw new Error("An account with this email already exists. Try logging in.");
    }
    const newUser = {
      name: String(name).trim(),
      email: cleanEmail,
      password,
      createdAt: new Date().toISOString(),
    };
    writeAccounts([...readAccounts(), newUser]);
    setSession(newUser.email, true);
    setAccount(newUser);
    return publicUser(newUser);
  }, []);

  const login = useCallback(({ email, password, remember = true }) => {
    const found = findAccount(email);
    if (!found) {
      throw new Error("No account found for this email. Please sign up first.");
    }
    if (found.password !== password) {
      throw new Error("Incorrect email or password.");
    }
    setSession(found.email, remember);
    setAccount(found);
    return publicUser(found);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setAccount(null);
  }, []);

  const updateProfile = useCallback((changes) => {
    if (!account) return null;
    const nextEmail = changes.email !== undefined ? String(changes.email).trim() : account.email;
    const emailChanged = normalizeEmail(nextEmail) !== normalizeEmail(account.email);

    if (emailChanged && findAccount(nextEmail)) {
      throw new Error("That email is already used by another account.");
    }

    const updated = { ...account, ...changes, email: nextEmail };
    if (changes.name !== undefined) updated.name = String(changes.name).trim();

    writeAccounts(readAccounts().map((a) =>
      normalizeEmail(a.email) === normalizeEmail(account.email) ? updated : a
    ));

    if (emailChanged) {
      reassignHistory(account.email, updated.email);
      const remembered = Boolean(localStorage.getItem(SESSION_KEY));
      setSession(updated.email, remembered);
    }
    setAccount(updated);
    return publicUser(updated);
  }, [account]);

  const changePassword = useCallback((currentPassword, newPassword) => {
    if (!account) return;
    if (account.password !== currentPassword) {
      throw new Error("Your current password is incorrect.");
    }
    const updated = { ...account, password: newPassword };
    writeAccounts(readAccounts().map((a) =>
      normalizeEmail(a.email) === normalizeEmail(account.email) ? updated : a
    ));
    setAccount(updated);
  }, [account]);

  const deleteAccount = useCallback((password) => {
    if (!account) return;
    if (account.password !== password) {
      throw new Error("Password is incorrect.");
    }
    clearHistory(account.email);
    writeAccounts(readAccounts().filter(
      (a) => normalizeEmail(a.email) !== normalizeEmail(account.email)
    ));
    clearSession();
    setAccount(null);
  }, [account]);

  const value = useMemo(
    () => ({
      user: publicUser(account),
      isAuthenticated: Boolean(account),
      register,
      login,
      logout,
      updateProfile,
      changePassword,
      deleteAccount,
    }),
    [account, register, login, logout, updateProfile, changePassword, deleteAccount]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
