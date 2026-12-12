import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const GUEST_USER = { name: "Guest User", role: "customer" };

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('meenakshi_silks_auth');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.role === 'admin') {
          return parsed;
        }
      }
    } catch {
      // Ignore malformed storage data
    }
    return GUEST_USER;
  });

  useEffect(() => {
    if (user.role === 'admin') {
      localStorage.setItem('meenakshi_silks_auth', JSON.stringify(user));
    } else {
      localStorage.removeItem('meenakshi_silks_auth');
    }
  }, [user]);

  const loginAsAdmin = () => {
    setUser({ name: "Admin Manager", role: "admin" });
  };

  const logout = () => {
    setUser(GUEST_USER);
  };

  const isAdmin = user.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loginAsAdmin, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};
