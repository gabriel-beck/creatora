"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getStoredUser,
  getToken,
  login as doLogin,
  logout as doLogout,
} from "@/lib/auth";
import type { AuthUser } from "@/lib/types";

type Status = "loading" | "authenticated" | "anonymous";

interface AuthContextValue {
  user: AuthUser | null;
  status: Status;
  login: (email: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface State {
  user: AuthUser | null;
  status: Status;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Start as "loading" on both server and client so the first client render
  // matches the SSR output; we hydrate from storage in an effect on mount.
  const [{ user, status }, setState] = useState<State>({
    user: null,
    status: "loading",
  });

  useEffect(() => {
    const token = getToken();
    const stored = getStoredUser();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing auth from localStorage on mount
    setState(
      token && stored
        ? { user: stored, status: "authenticated" }
        : { user: null, status: "anonymous" },
    );
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const u = await doLogin(email, password);
    setState({ user: u, status: "authenticated" });
    return u;
  }, []);

  const logout = useCallback(async () => {
    await doLogout();
    setState({ user: null, status: "anonymous" });
  }, []);

  const setUser = useCallback(
    (u: AuthUser) => setState({ user: u, status: "authenticated" }),
    [],
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, logout, setUser }),
    [user, status, login, logout, setUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
