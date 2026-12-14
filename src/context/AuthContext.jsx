import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext();

const GUEST_USER = { name: 'Guest User', role: 'customer' };
const ADMIN_STORAGE_KEY = 'meenakshi_silks_auth';
const REDIRECT_STORAGE_KEY = 'meenakshi_auth_redirect';

const loadStoredAdmin = () => {
  try {
    const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.role === 'admin') {
        return parsed;
      }
    }
  } catch {
    // Ignore malformed storage data
  }
  return null;
};

const sanitizeRedirectPath = (path) => {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) {
    return '/account';
  }
  return path;
};

const formatCustomerUser = (supabaseUser) => {
  if (!supabaseUser) return null;

  const fullName =
    supabaseUser.user_metadata?.full_name ||
    supabaseUser.user_metadata?.name ||
    '';
  const fallbackName = supabaseUser.email
    ? supabaseUser.email.split('@')[0]
    : 'Valued Customer';

  return {
    id: supabaseUser.id,
    email: supabaseUser.email,
    name: fullName.trim() || fallbackName,
    role: 'customer',
    createdAt: supabaseUser.created_at,
    lastSignInAt: supabaseUser.last_sign_in_at,
    emailConfirmedAt: supabaseUser.email_confirmed_at || supabaseUser.confirmed_at,
    userMetadata: supabaseUser.user_metadata || {},
  };
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // Admin authentication remains strictly separate in localStorage
  const [adminUser, setAdminUser] = useState(loadStoredAdmin);

  // Customer authentication is managed by Supabase Auth
  const [customerSession, setCustomerSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (adminUser?.role === 'admin') {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminUser));
    } else {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
    }
  }, [adminUser]);

  useEffect(() => {
    let isMounted = true;

    const hydrateCustomerSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!error && isMounted) {
          setCustomerSession(data?.session ?? null);
        }
      } finally {
        if (isMounted) {
          setAuthLoading(false);
        }
      }
    };

    hydrateCustomerSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (isMounted) {
        setCustomerSession(nextSession ?? null);
        setAuthLoading(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loginAsAdmin = () => {
    setAdminUser({ name: 'Admin Manager', role: 'admin' });
  };

  const sendMagicLink = async (email, redirectPath = '/account') => {
    const normalizedEmail = email.trim().toLowerCase();
    const safeRedirectPath = sanitizeRedirectPath(redirectPath);

    try {
      sessionStorage.setItem(REDIRECT_STORAGE_KEY, safeRedirectPath);
    } catch {
      // Ignore storage errors in restricted browser contexts
    }

    const emailRedirectTo = `${window.location.origin}/auth/callback`;
    const { data, error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        shouldCreateUser: true,
        emailRedirectTo,
      },
    });
    if (error) throw error;
    return data;
  };

  const consumeAuthRedirect = useCallback((explicitNext) => {
    let storedPath = null;
    try {
      storedPath = sessionStorage.getItem(REDIRECT_STORAGE_KEY);
      sessionStorage.removeItem(REDIRECT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    return sanitizeRedirectPath(explicitNext || storedPath || '/account');
  }, []);

  const updateCustomerProfile = async ({ fullName }) => {
    const trimmedName = fullName.trim();
    const { data, error } = await supabase.auth.updateUser({
      data: { full_name: trimmedName },
    });
    if (error) throw error;

    if (data?.user) {
      setCustomerSession((prev) =>
        prev ? { ...prev, user: data.user } : prev
      );
    }
    return data?.user ?? null;
  };

  const logoutCustomer = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      // Fall back to local sign-out if network/global revocation fails
      await supabase.auth.signOut({ scope: 'local' });
    }
    setCustomerSession(null);
  };

  const logout = async () => {
    if (adminUser?.role === 'admin') {
      setAdminUser(null);
      return;
    }
    if (customerSession) {
      await logoutCustomer();
    }
  };

  const isAdmin = adminUser?.role === 'admin';
  const customerUser = formatCustomerUser(customerSession?.user ?? null);
  const isCustomer = Boolean(customerUser);
  const user = isAdmin ? adminUser : customerUser || GUEST_USER;

  return (
    <AuthContext.Provider
      value={{
        user,
        customerUser,
        customerSession,
        authLoading,
        isAdmin,
        isCustomer,
        loginAsAdmin,
        sendMagicLink,
        consumeAuthRedirect,
        updateCustomerProfile,
        logoutCustomer,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
