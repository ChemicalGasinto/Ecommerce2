import { useState } from 'react';
import { Check } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './ProfilePage.module.css';

const PREF_LABELS = {
  orderUpdates: 'Order status updates',
  promotions: 'Promotions & discounts',
  priceDrops: 'Price drops on wishlist items',
  specResponses: 'Specification request responses',
};

export default function ProfilePage() {
  const { customer, updateProfile } = useCustomerAuth();
  const [form, setForm] = useState({
    name: customer?.name || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
  });
  const [address, setAddress] = useState(customer?.defaultAddress || {});
  const [prefs, setPrefs] = useState(customer?.notificationPreferences || {});
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [saved, setSaved] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateProfile({ ...form, defaultAddress: address, notificationPreferences: prefs });
    setSaved('profile');
    setTimeout(() => setSaved(''), 2500);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!passwords.next || passwords.next !== passwords.confirm) return;
    setPasswords({ current: '', next: '', confirm: '' });
    setSaved('password');
    setTimeout(() => setSaved(''), 2500);
  };

  const togglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Profile</h1>
          <p className={styles.pageSubtitle}>Manage your personal information and preferences.</p>
        </div>
      </div>

      <div className={`${styles.panel} ${pageStyles.form}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Personal Information</span>
        </div>
        <form onSubmit={handleProfileSubmit} className={pageStyles.formBody}>
          <div className={pageStyles.avatarRow}>
            <span className={pageStyles.avatarLg}>{form.name?.[0] || 'A'}</span>
            <div>
              <button type="button" className="btn btn-outline">Upload photo</button>
              <p className={pageStyles.avatarHint}>JPG or PNG, at least 200×200px.</p>
            </div>
          </div>

          <div className={pageStyles.formGrid}>
            <div className={pageStyles.formRow}>
              <label>Full name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Email address</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Phone number</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>

          <div className={pageStyles.subHeading}>Default Address</div>
          <div className={pageStyles.formGrid}>
            <div className={pageStyles.formRow}>
              <label>Address line 1</label>
              <input value={address.line1 || ''} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Address line 2</label>
              <input value={address.line2 || ''} onChange={(e) => setAddress({ ...address, line2: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>City</label>
              <input value={address.city || ''} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>State</label>
              <input value={address.state || ''} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>ZIP code</label>
              <input value={address.zip || ''} onChange={(e) => setAddress({ ...address, zip: e.target.value })} />
            </div>
          </div>

          <div className={pageStyles.subHeading}>Notification Preferences</div>
          <div className={pageStyles.prefsList}>
            {Object.entries(PREF_LABELS).map(([key, label]) => (
              <label key={key} className={pageStyles.prefRow}>
                <span>{label}</span>
                <input type="checkbox" checked={Boolean(prefs[key])} onChange={() => togglePref(key)} />
              </label>
            ))}
          </div>

          <div className={pageStyles.formActions}>
            <button type="submit" className="btn btn-primary">Save Changes</button>
            {saved === 'profile' && <span className={pageStyles.savedNote}><Check size={14} /> Saved</span>}
          </div>
        </form>
      </div>

      <div className={`${styles.panel} ${styles.sectionGap} ${pageStyles.form}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Password</span>
        </div>
        <form onSubmit={handlePasswordSubmit} className={pageStyles.formBody}>
          <div className={pageStyles.formGrid}>
            <div className={pageStyles.formRow}>
              <label>Current password</label>
              <input type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>New password</label>
              <input type="password" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} />
            </div>
            <div className={pageStyles.formRow}>
              <label>Confirm new password</label>
              <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
            </div>
          </div>
          <div className={pageStyles.formActions}>
            <button type="submit" className="btn btn-primary">Update Password</button>
            {saved === 'password' && <span className={pageStyles.savedNote}><Check size={14} /> Updated</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
