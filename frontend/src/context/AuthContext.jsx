import { createContext, useContext, useState, useCallback } from "react";

// The backend has two entirely separate identities — a "user" (learner)
// and an "admin" — each with its own JWT secret and its own login route.
// There is no single "who am I" endpoint for either, so all we can persist
// client-side is the token plus the email the person typed in when they
// signed in (used only to display "Signed in as ...").

const AuthContext = createContext(null);

function readStored(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStored("cs_user"));
  const [admin, setAdmin] = useState(() => readStored("cs_admin"));

  const loginUser = useCallback((token, email) => {
    const session = { token, email };
    localStorage.setItem("cs_user", JSON.stringify(session));
    setUser(session);
  }, []);

  const logoutUser = useCallback(() => {
    localStorage.removeItem("cs_user");
    setUser(null);
  }, []);

  const loginAdmin = useCallback((token, email) => {
    const session = { token, email };
    localStorage.setItem("cs_admin", JSON.stringify(session));
    setAdmin(session);
  }, []);

  const logoutAdmin = useCallback(() => {
    localStorage.removeItem("cs_admin");
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, admin, loginUser, logoutUser, loginAdmin, logoutAdmin }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
