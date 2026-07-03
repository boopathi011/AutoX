import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Role = "admin" | "customer";
export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
};

type AuthContextType = {
  user: User | null;
  signIn: (args: { email: string; password: string; role: Role; name?: string }) => Promise<void>;
  signOut: () => void;
  updateUser: (patch: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "psf_auth_user";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { setUser(JSON.parse(raw)); } catch (e) { console.warn("Auth: failed to parse stored user"); }
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const generateUUID = () => {
    // randomUUID is only available in secure contexts; provide a fallback for LAN/dev on mobile
    try {
      if (typeof crypto !== "undefined" && typeof (crypto as any).randomUUID === "function") {
        return (crypto as any).randomUUID();
      }
    } catch {}
    // RFC4122 v4-compatible fallback (non-cryptographic)
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const signIn: AuthContextType["signIn"] = async ({ email, password, role, name }) => {
    // TODO: hook up real backend. For now, accept any non-empty email/password
    if (!email || !password) throw new Error("Email and password are required");
    const mockUser: User = {
      id: generateUUID(),
      name: name || (role === "admin" ? "Admin" : "Customer"),
      email,
      role,
    };
    setUser(mockUser);
  };

  const signOut = () => setUser(null);
  const updateUser = (patch: Partial<User>) => setUser((u) => (u ? { ...u, ...patch } : u));

  const value = useMemo(() => ({ user, signIn, signOut, updateUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
