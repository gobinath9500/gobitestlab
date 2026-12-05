import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const DEMO_EMAIL = 'demo@test.com';
const DEMO_PASSWORD = 'Test@123';
const STORAGE_KEY = 'gobitestlab-auth-user';

export interface AuthUser {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  register: (name: string, email: string) => AuthUser;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function storeUser(user: AuthUser | null, remember: boolean) {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(STORAGE_KEY);
    if (user) {
      const target = remember ? window.localStorage : window.sessionStorage;
      target.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  } catch {
    // storage unavailable: session stays in memory only
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());

  useEffect(() => {
    document.title = 'GobiTestLab – QA Automation Playground';
  }, []);

  const login: AuthContextValue['login'] = (email, password, remember) => {
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const nextUser: AuthUser = { name: 'Demo User', email: DEMO_EMAIL };
      storeUser(nextUser, remember);
      setUser(nextUser);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid credentials. Please try again.' };
  };

  const register: AuthContextValue['register'] = (name, email) => {
    const nextUser: AuthUser = { name, email };
    storeUser(nextUser, false);
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => {
    storeUser(null, false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export const DEMO_CREDENTIALS = { email: DEMO_EMAIL, password: DEMO_PASSWORD };
