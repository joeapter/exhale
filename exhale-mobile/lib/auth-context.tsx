import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getToken, clearToken, login as apiLogin, setUnauthorizedHandler } from "./api";

interface User {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On mount, check if we already have a token stored
    getToken().then((token) => {
      if (token) {
        // Token exists — mark as authenticated (we'll fetch user info lazily)
        setUser({ id: "", email: "", name: null, role: "" });
      }
      setLoading(false);
    });
  }, []);

  const login = async (email: string, password: string) => {
    const userData = await apiLogin(email, password);
    setUser(userData);
  };

  const logout = async () => {
    await clearToken();
    setUser(null);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearToken();
      setUser(null);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
