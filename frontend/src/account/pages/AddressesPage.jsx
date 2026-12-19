import { useState } from 'react';
import { Plus, X, MapPin, Star } from 'lucide-react';
import { savedAddresses } from '../data/customerData';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './AddressesPage.module.css';

const emptyForm = { label: '', line1: '', line2: '', city: '', state: '', zip: '', country: 'United States' };

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(savedAddresses);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const setDefault = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const removeAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAddresses((prev) => [...prev, { ...form, id: `ADDR-${Date.now()}`, isDefault: prev.length === 0 }]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Addresses</h1>
          <p className={styles.pageSubtitle}>Manage the addresses used at checkout.</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-blue" onClick={() => setShowForm((v) => !v)}>
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? 'Cancel' : 'Add Address'}
          </button>
        </div>
      </div>

      {showForm && (
        <form className={`${styles.panel} ${pageStyles.form}`} onSubmit={handleSubmit}>
          <div className={pageStyles.formGrid}>
            <div className={pageStyles.formRow}>
              <label>Label</label>
              <input required placeholder="Home, Office…" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Address line 1</label>
              <input required value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Address line 2 (optional)</label>
              <input value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>City</label>
              <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>State</label>
              <input required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>ZIP code</label>
              <input required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Save Address</button>
        </form>
      )}

      <div className={`${pageStyles.grid} ${showForm ? styles.sectionGap : ''}`}>
        {addresses.map((addr) => (
          <div key={addr.id} className={`${styles.panel} ${pageStyles.card}`}>
            <div className={pageStyles.cardHead}>
              <span className={pageStyles.cardLabel}><MapPin size={15} /> {addr.label}</span>
              {addr.isDefault && <span className={pageStyles.defaultTag}><Star size={11} fill="currentColor" /> Default</span>}
            </div>
            <p className={pageStyles.cardBody}>
              {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}<br />
              {addr.city}, {addr.state} {addr.zip}<br />
              {addr.country}
            </p>
            <div className={pageStyles.cardActions}>
              {!addr.isDefault && (
                <button type="button" className={pageStyles.textBtn} onClick={() => setDefault(addr.id)}>Set as default</button>
              )}
              <button type="button" className={pageStyles.textBtnDanger} onClick={() => removeAddress(addr.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
