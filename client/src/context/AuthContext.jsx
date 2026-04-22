import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../utils/api";
import { clearStoredAuth, getStoredAuth, setStoredAuth } from "../utils/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredAuth()?.token || "");
  const [user, setUser] = useState(getStoredAuth()?.user || null);
  const [loading, setLoading] = useState(true);

  const applyAuth = (payload) => {
    setToken(payload.token);
    setUser(payload.user);
    setStoredAuth(payload);
  };

  const resetAuth = () => {
    setToken("");
    setUser(null);
    clearStoredAuth();
  };

  useEffect(() => {
    const bootstrap = async () => {
      const stored = getStoredAuth();

      if (!stored?.token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        applyAuth({ token: stored.token, user: response.user });
      } catch (error) {
        resetAuth();
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const signup = async (payload) => {
    const response = await api.post("/auth/signup", payload);
    applyAuth(response);
    return response;
  };

  const login = async (payload) => {
    const response = await api.post("/auth/login", payload);
    applyAuth(response);
    return response;
  };

  const adminLogin = async (payload) => {
    const response = await api.post("/auth/admin/login", payload);
    applyAuth(response);
    return response;
  };

  const refreshUser = async () => {
    const response = await api.get("/auth/me");
    applyAuth({ token, user: response.user });
    return response.user;
  };

  const logout = () => {
    resetAuth();
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(user),
        signup,
        login,
        adminLogin,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
