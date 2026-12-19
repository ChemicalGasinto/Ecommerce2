import { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useToast } from '../components/Toast/ToastContext';
import { adminActivityLog } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './SettingsAdminPage.module.css';

const TABS = ['Profile', 'Store', 'Activity Log'];

export default function SettingsAdminPage() {
  const { admin } = useAdminAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState('Profile');
  const [storeName, setStoreName] = useState('Fernwood Furniture');
  const [supportEmail, setSupportEmail] = useState('support@fernwood.com');

  const handleSave = (e) => {
    e.preventDefault();
    notify('Settings saved.');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Settings</h1>
          <p className={styles.pageSubtitle}>Manage your admin profile and store configuration</p>
        </div>
      </div>

      <div className={pageStyles.tabs}>
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            className={tab === t ? pageStyles.tabActive : ''}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Profile' && (
        <form className={styles.panel} onSubmit={handleSave}>
          <div className={pageStyles.formBody}>
            <div className={pageStyles.field}>
              <label>Name</label>
              <input defaultValue={admin?.name} />
            </div>
            <div className={pageStyles.field}>
              <label>Email address</label>
              <input defaultValue={admin?.email} disabled />
            </div>
            <div className={pageStyles.field}>
              <label>Role</label>
              <input defaultValue={admin?.role} disabled />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: 6 }}>
              Save Changes
            </button>
          </div>
        </form>
      )}

      {tab === 'Store' && (
        <form className={styles.panel} onSubmit={handleSave}>
          <div className={pageStyles.formBody}>
            <div className={pageStyles.field}>
              <label>Store name</label>
              <input value={storeName} onChange={(e) => setStoreName(e.target.value)} />
            </div>
            <div className={pageStyles.field}>
              <label>Support email</label>
              <input value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} />
            </div>
            <div className={pageStyles.field}>
              <label>Low stock threshold</label>
              <input type="number" defaultValue={15} min="0" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: 6 }}>
              Save Changes
            </button>
          </div>
        </form>
      )}

      {tab === 'Activity Log' && (
        <div className={styles.panel}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Admin</th>
                  <th>Action</th>
                  <th>Target</th>
                  <th>Date</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {adminActivityLog.map((log) => (
                  <tr key={log.id}>
                    <td className={styles.cellPrimary}>{log.admin}</td>
                    <td>{log.action}</td>
                    <td className={styles.cellMuted}>{log.target}</td>
                    <td className={styles.cellMuted}>{log.date}</td>
                    <td className={styles.cellMono}>{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
