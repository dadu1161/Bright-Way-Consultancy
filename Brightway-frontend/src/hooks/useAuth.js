import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export function useAuth({ redirectTo } = {}) {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("userEmail") || "");

  useEffect(() => {
    const sync = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
      setUserEmail(localStorage.getItem("userEmail") || "");
    };
    window.addEventListener("auth-change", sync);
    return () => window.removeEventListener("auth-change", sync);
  }, []);

  useEffect(() => {
    if (redirectTo && !localStorage.getItem("token")) {
      navigate("/login", {
        state: { from: redirectTo, message: "Please sign in to continue." },
      });
    }
  }, [redirectTo, navigate]);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    window.dispatchEvent(new Event("auth-change"));
    navigate("/");
  }, [navigate]);

  return { isLoggedIn, userEmail, logout };
}
