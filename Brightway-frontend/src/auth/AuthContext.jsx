import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { EMAIL_KEY, TOKEN_KEY } from "../api/client";
import * as authApi from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [email, setEmail] = useState(() => localStorage.getItem(EMAIL_KEY) || "");
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    const onExpired = () => {
      setToken(null);
      setEmail("");
      setSessionExpired(true);
    };
    window.addEventListener("bw-session-expired", onExpired);
    return () => window.removeEventListener("bw-session-expired", onExpired);
  }, []);

  const signIn = useCallback(async ({ email: address, password }) => {
    const newToken = await authApi.login({ email: address, password });
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(EMAIL_KEY, address);
    setToken(newToken);
    setEmail(address);
    setSessionExpired(false);
  }, []);

  // Register, then sign in straight away so the student lands in their portal.
  const signUp = useCallback(
    async ({ username, email: address, password }) => {
      await authApi.register({ username, email: address, password });
      await signIn({ email: address, password });
    },
    [signIn]
  );

  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
    setToken(null);
    setEmail("");
  }, []);

  const value = useMemo(
    () => ({ isSignedIn: !!token, email, sessionExpired, signIn, signUp, signOut }),
    [token, email, sessionExpired, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
