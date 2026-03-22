import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
  register: (username: string, email: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load from local storage on mount
    const storedUser = localStorage.getItem('beatspire_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
  }, []);

  const login = (username: string) => {
    // Mock login that just sets a user object
    const newUser: User = { id: Date.now().toString(), username, email: 'user@example.com' };
    setUser(newUser);
    localStorage.setItem('beatspire_user', JSON.stringify(newUser));
  };

  const register = (username: string, email: string) => {
    const newUser: User = { id: Date.now().toString(), username, email };
    setUser(newUser);
    localStorage.setItem('beatspire_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('beatspire_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
