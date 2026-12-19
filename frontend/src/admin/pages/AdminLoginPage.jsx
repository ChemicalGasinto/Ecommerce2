import { api } from '../../api';
import { useState } from 'react';
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import styles from './AdminLoginPage.module.css';

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const redirectTo = location.state?.from || '/admin';

  // Declarative redirect — safe to render mid-render, unlike calling
  // navigate() directly in the component body (which can silently abort
  // the update when this component re-renders right after a successful
  // login and is about to unmount).
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    let result = { success: false, error: 'Incorrect email or password.' };
    try {
      const { token, user } = await api('/auth/login', { body: { email, password } });
      if (user.role === 'admin') {
        localStorage.setItem('fernwood:token', token);
        login(user);
        result = { success: true };
      }
    } catch (err) {
      result.error = err.message;
    }
    if (result.success) {
      window.location.assign(redirectTo);
    } else {
      setError(result.error);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>F</span>
          <span className={styles.logoText}>Fernwood</span>
        </Link>

        <div className={styles.badge}>
          <ShieldCheck size={14} />
          Admin access
        </div>

        <h1 className={styles.title}>Sign in to the dashboard</h1>
        <p className={styles.subtitle}>Manage products, orders and customers for Fernwood Furniture.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="admin-email">Email address</label>
            <div className={styles.inputWrap}>
              <Mail size={16} />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                placeholder="you@fernwood.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="admin-password">Password</label>
            <div className={styles.inputWrap}>
              <Lock size={16} />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.submitBtn}>
            Log In
          </button>
        </form>

        <p className={styles.backLink}>
          <Link to="/">← Back to storefront</Link>
        </p>
      </div>
    </div>
  );
}
