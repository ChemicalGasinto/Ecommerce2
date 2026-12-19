import { useState } from 'react';
import { Plus, X, CreditCard, Star } from 'lucide-react';
import { savedPaymentMethods } from '../data/customerData';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './PaymentMethodsPage.module.css';

const emptyForm = { brand: 'Visa', last4: '', expiry: '' };

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState(savedPaymentMethods);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const setDefault = (id) => {
    setMethods((prev) => prev.map((m) => ({ ...m, isDefault: m.id === id })));
  };

  const removeMethod = (id) => {
    setMethods((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.last4.length !== 4 || !form.expiry.trim()) return;
    setMethods((prev) => [...prev, { ...form, id: `PM-${Date.now()}`, isDefault: prev.length === 0 }]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Payment Methods</h1>
          <p className={styles.pageSubtitle}>Cards saved to your account for faster checkout.</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-blue" onClick={() => setShowForm((v) => !v)}>
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? 'Cancel' : 'Add Card'}
          </button>
        </div>
      </div>

      {showForm && (
        <form className={`${styles.panel} ${pageStyles.form}`} onSubmit={handleSubmit}>
          <div className={pageStyles.formGrid}>
            <div className={pageStyles.formRow}>
              <label>Card brand</label>
              <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}>
                <option>Visa</option>
                <option>Mastercard</option>
                <option>American Express</option>
              </select>
            </div>
            <div className={pageStyles.formRow}>
              <label>Last 4 digits</label>
              <input required maxLength={4} placeholder="4242" value={form.last4} onChange={(e) => setForm({ ...form, last4: e.target.value.replace(/\D/g, '') })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Expiry (MM/YY)</label>
              <input required placeholder="09/28" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
            </div>
          </div>
          <p className={pageStyles.disclaimer}>This is a demo form — no real card details are collected or stored.</p>
          <button type="submit" className="btn btn-primary">Save Card</button>
        </form>
      )}

      <div className={`${pageStyles.grid} ${showForm ? styles.sectionGap : ''}`}>
        {methods.length === 0 ? (
          <div className={styles.panel}>
            <p className={styles.emptyState}>No payment methods saved.</p>
          </div>
        ) : (
          methods.map((pm) => (
            <div key={pm.id} className={`${styles.panel} ${pageStyles.card}`}>
              <div className={pageStyles.cardHead}>
                <span className={pageStyles.cardLabel}><CreditCard size={16} /> {pm.brand} •••• {pm.last4}</span>
                {pm.isDefault && <span className={pageStyles.defaultTag}><Star size={11} fill="currentColor" /> Default</span>}
              </div>
              <p className={pageStyles.cardBody}>Expires {pm.expiry}</p>
              <div className={pageStyles.cardActions}>
                {!pm.isDefault && (
                  <button type="button" className={pageStyles.textBtn} onClick={() => setDefault(pm.id)}>Set as default</button>
                )}
                <button type="button" className={pageStyles.textBtnDanger} onClick={() => removeMethod(pm.id)}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
