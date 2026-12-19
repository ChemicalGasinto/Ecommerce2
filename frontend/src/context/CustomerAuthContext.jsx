import { createContext, useContext, useCallback, useEffect, useState } from 'react';
import { api } from '../api';

const CustomerAuthContext = createContext(null);

// Demo-only auth for this frontend-only storefront. Any email/password that
// passes basic validation signs the shopper into the mock account below —
// in production this would call a real authentication endpoint, and
// `customer` would come back from that response instead.
const SESSION_KEY = 'fernwood:customer-session';

const DEMO_CUSTOMER = {
  id: 'CUST-1001',
  name: 'Priya Nandakumar',
  email: 'priya.n@example.com',
  phone: '(415) 555-0142',
  memberSince: '2025-11-02',
  defaultAddress: {
    label: 'Home',
    line1: '482 Larkspur Avenue',
    line2: 'Apt 3B',
    city: 'San Francisco',
    state: 'CA',
    zip: '94110',
    country: 'United States',
  },
  notificationPreferences: {
    orderUpdates: true,
    promotions: true,
    priceDrops: false,
    specResponses: true,
  },
};

function readSession() {
  try {
    const stored = window.localStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    if (session) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore storage failures (private browsing, quota, etc.)
  }
}

export function CustomerAuthProvider({ children }) {
  const [customer, setCustomer] = useState(readSession);

  // localStorage is shared across tabs, but a tab that's already open
  // doesn't re-run useState — this listens for logins/logouts that
  // happened in another tab and mirrors them here too.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === SESSION_KEY) setCustomer(readSession());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const startSession = useCallback(async (path, body) => {
    try {
      const { token, user } = await api(path, { body });
      localStorage.setItem('fernwood:token', token);
      // Admins get an admin session only; customers get a customer session
      if (user.role === 'admin') return { success: true, user };
      const session = { ...DEMO_CUSTOMER, ...user, phone: '', defaultAddress: null };
      setCustomer(session);
      writeSession(session);
      return { success: true, user };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const login = useCallback((email, password) => startSession('/auth/login', { email, password }), [startSession]);
  const register = useCallback(
    (name, email, password) => startSession('/auth/register', { name, email, password }),
    [startSession]
  );

  const logout = useCallback(() => {
    setCustomer(null);
    writeSession(null);
    localStorage.removeItem('fernwood:token');
  }, []);

  const updateProfile = useCallback((updates) => {
    setCustomer((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      writeSession(next);
      return next;
    });
  }, []);

  const value = {
    customer,
    isAuthenticated: Boolean(customer),
    login,
    register,
    logout,
    updateProfile,
  };

  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>;
}

export function useCustomerAuth() {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error('useCustomerAuth must be used within a CustomerAuthProvider');
  return ctx;
}
