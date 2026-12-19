import { createContext, useContext, useCallback, useEffect, useState } from 'react';

const AdminAuthContext = createContext(null);

const SESSION_KEY = 'fernwood:admin-session';

const readSession = () => {
  try {
    const stored = window.localStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(readSession);

  // localStorage is shared across tabs, but a tab that's already open
  // doesn't re-run useState — this listens for logins/logouts that
  // happened in another tab and mirrors them here too.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === SESSION_KEY) setAdmin(readSession());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Called with the user the server returned; the server checks the role on every admin request
  const login = useCallback((user) => {
    const session = { email: user.email, name: user.name, role: 'Administrator' };
    setAdmin(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }, []);

  const logout = useCallback(() => {
    setAdmin(null);
    localStorage.removeItem('fernwood:token');
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <AdminAuthContext.Provider value={{ admin, isAuthenticated: Boolean(admin), login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  return ctx;
}
