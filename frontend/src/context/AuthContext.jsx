import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

function getSavedUser() {
  const savedUser = localStorage.getItem("medivision_user");

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  function register({ name, email, password }) {
    const newUser = {
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("medivision_user", JSON.stringify(newUser));
    setUser(newUser);

    return newUser;
  }

  function login({ email, password }) {
    const savedUser = getSavedUser();

    if (!savedUser) {
      throw new Error("No account found. Please register first.");
    }

    if (savedUser.email !== email || savedUser.password !== password) {
      throw new Error("Invalid email or password.");
    }

    setUser(savedUser);
    return savedUser;
  }

  function logout() {
    localStorage.removeItem("medivision_user");
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}