import { useState } from 'react';
import { Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address to subscribe.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className={styles.section}>
      <div className={`${styles.card} container`}>
        <div className={styles.iconWrap}>
          <Mail size={22} />
        </div>
        <h2 className={styles.title}>Get first access to new arrivals and deals</h2>
        <p className={styles.subtitle}>
          Join our list for weekly picks, early sale access and restock alerts. No spam, ever.
        </p>

        {submitted ? (
          <p className={styles.success}>
            <CheckCircle2 size={18} />
            You&apos;re subscribed — check your inbox to confirm.
          </p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              className={styles.input}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'newsletter-error' : undefined}
            />
            <button type="submit" className={styles.submitBtn}>
              Subscribe
            </button>
          </form>
        )}
        {error && (
          <p id="newsletter-error" className={styles.errorText}>
            {error}
          </p>
        )}

        <p className={styles.privacy}>
          <ShieldCheck size={14} />
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
