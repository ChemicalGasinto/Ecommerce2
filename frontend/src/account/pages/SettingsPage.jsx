import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './SettingsPage.module.css';

export default function SettingsPage() {
  const { logout } = useCustomerAuth();
  const navigate = useNavigate();
  const [channels, setChannels] = useState({ email: true, sms: false, push: true });

  const toggleChannel = (key) => setChannels((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Settings</h1>
          <p className={styles.pageSubtitle}>Communication channels and account controls.</p>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Contact Channels</span>
          <p className={styles.panelSubtitle}>Choose how we can reach you.</p>
        </div>
        <div className={pageStyles.toggleList}>
          <label className={pageStyles.toggleRow}>
            <div>
              <p className={pageStyles.toggleTitle}>Email</p>
              <p className={pageStyles.toggleDesc}>Order confirmations, shipping updates, and account activity.</p>
            </div>
            <input type="checkbox" checked={channels.email} onChange={() => toggleChannel('email')} />
          </label>
          <label className={pageStyles.toggleRow}>
            <div>
              <p className={pageStyles.toggleTitle}>SMS</p>
              <p className={pageStyles.toggleDesc}>Text alerts for delivery-day updates.</p>
            </div>
            <input type="checkbox" checked={channels.sms} onChange={() => toggleChannel('sms')} />
          </label>
          <label className={pageStyles.toggleRow}>
            <div>
              <p className={pageStyles.toggleTitle}>Push notifications</p>
              <p className={pageStyles.toggleDesc}>Real-time alerts in the Fernwood app.</p>
            </div>
            <input type="checkbox" checked={channels.push} onChange={() => toggleChannel('push')} />
          </label>
        </div>
      </div>

      <div className={`${styles.panel} ${styles.sectionGap}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Account</span>
        </div>
        <div className={pageStyles.actionsList}>
          <button type="button" className={pageStyles.actionRow} onClick={handleLogout}>
            <span>Log out of this device</span>
            <span className={pageStyles.actionArrow}>→</span>
          </button>
        </div>
      </div>

      <div className={`${styles.panel} ${styles.sectionGap} ${pageStyles.dangerPanel}`}>
        <div className={styles.panelHeader}>
          <span className={pageStyles.dangerTitle}>Danger Zone</span>
        </div>
        <div className={pageStyles.dangerBody}>
          <p>Deleting your account permanently removes your order history, wishlist, and saved details.</p>
          <button type="button" className={pageStyles.dangerBtn}>Delete Account</button>
        </div>
      </div>
    </div>
  );
}
