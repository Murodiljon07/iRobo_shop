"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type User = {
  phone: string; // +998901234567 formatida
  name: string;
};

const STORAGE_KEY = "irobotshop-user";

// Demo rejim: haqiqiy SMS o'rniga shu kod ishlaydi. Production'da o'chiring.
const DEMO_CODE = "1234";

type AuthContextValue = {
  user: User | null;
  hydrated: boolean;
  sendCode: (phone: string) => Promise<void>;
  verifyCode: (phone: string, code: string) => Promise<boolean>;
  updateName: (name: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      // Buzilgan ma'lumot bo'lsa, e'tibor bermaymiz
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage mavjud bo'lmasa jim o'tamiz
    }
  }, [user, hydrated]);

  // Production: bu yerda SMS yuborish API'si chaqiriladi
  const sendCode = useCallback(async (_phone: string) => {
    await new Promise((r) => setTimeout(r, 600));
  }, []);

  // Production: bu yerda kodni serverda tekshirish chaqiriladi
  const verifyCode = useCallback(async (phone: string, code: string) => {
    await new Promise((r) => setTimeout(r, 600));
    if (code !== DEMO_CODE) return false;
    setUser((prev) => ({
      phone,
      name: prev?.phone === phone ? prev.name : "",
    }));
    return true;
  }, []);

  const updateName = useCallback((name: string) => {
    setUser((prev) => (prev ? { ...prev, name: name.trim() } : prev));
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ user, hydrated, sendCode, verifyCode, updateName, logout }),
    [user, hydrated, sendCode, verifyCode, updateName, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx)
    throw new Error("useAuth faqat AuthProvider ichida ishlatilishi kerak");
  return ctx;
}
